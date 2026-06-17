/**
 * DeepSeek API 封装
 *
 * 前端通过 Vite proxy (/api → api.deepseek.com) 调用，
 * API Key 在服务端注入，前端代码不可见。
 *
 * 提示词设计原则：
 * 1. 保留用户的所有事实和数字——只重组，不编造
 * 2. 输出必须自然，读起来像人写的
 * 3. 给出具体可操作的建议，不说"优化你的简历"这种废话
 */

const API_BASE = '/api'

async function chat(messages, { temperature = 0.7, maxTokens = 2048 } = {}) {
  const res = await fetch(`${API_BASE}/chat/completions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'deepseek-chat',
      messages,
      temperature,
      max_tokens: maxTokens,
    }),
  })

  if (!res.ok) {
    const err = await res.text()
    throw new Error(`AI 请求失败 (${res.status}): ${err}`)
  }

  const data = await res.json()
  return data.choices?.[0]?.message?.content || ''
}

/* ═══════════════════════════════════════════
   AI 改写经历
   ═══════════════════════════════════════════ */

const REWRITE_SYSTEM = `你是一名简历顾问。你的任务是把经历描述改得更清晰、更有说服力。

严格规则：
- 绝对不添加用户没提到的事实、数字、技术或成果
- 绝对不删除用户提到的具体数字
- 用"动作→方法→结果"的结构重组
- 把"负责""参与""协助"换成具体动作：主导、完成、优化、搭建、设计、实现
- 如果原句本身已经不错，只做小幅调整
- 输出为一段完整流畅的中文段落，禁止任何换行，禁止列表格式，所有句子连在一起
- 控制在60-120字
- 只输出改写结果，不要解释、不要前缀`

export async function rewriteExperience(originalText) {
  const messages = [
    { role: 'system', content: REWRITE_SYSTEM },
    { role: 'user', content: originalText },
  ]
  const result = await chat(messages, { temperature: 0.5, maxTokens: 600 })
  // 清洗：把 AI 输出的零散换行合并成连贯段落
  const cleaned = result
    .replace(/\r\n/g, '\n')           // 统一换行符
    .replace(/\n{2,}/g, '__PARA__')   // 保护段落间距
    .replace(/\n/g, '')               // 去掉段落内换行
    .replace(/__PARA__/g, '\n\n')     // 恢复段落间距
    .replace(/[ \t]{2,}/g, ' ')       // 合并多余空格
    .trim()
  console.log('AI原始:', JSON.stringify(result))
  console.log('AI清洗:', JSON.stringify(cleaned))
  return cleaned
}

/* ═══════════════════════════════════════════
   AI 生成自我评价
   ═══════════════════════════════════════════ */

const SUMMARY_SYSTEM = `你是简历顾问。根据用户填写的信息，生成3个不同侧重点的自我评价。

背景信息来源：用户填写的学校、专业、技能、经历、求职意向。

规则：
- 每个选项不超过100字
- 每个选项的侧重点不同：一个侧重技能、一个侧重项目成果、一个侧重职业规划
- 只使用用户已提供的信息，不编造
- 绝对不用"性格开朗""吃苦耐劳""学习能力强"等空洞词汇
- 用具体名词和数字替代形容词

输出格式（严格按此格式）：
【选项一】侧重技能
[内容]
【选项二】侧重成果
[内容]
【选项三】侧重规划
[内容]`

export async function generateSummary(resumeData) {
  const context = [
    resumeData.targetJob ? `求职意向：${resumeData.targetJob}` : '',
    resumeData.targetCompany ? `目标公司：${resumeData.targetCompany}` : '',
    resumeData.university ? `学校：${resumeData.university}` : '',
    resumeData.major ? `专业：${resumeData.major}` : '',
    resumeData.skills ? `技能：${resumeData.skills}` : '',
    resumeData.experiences?.filter(e => e.company || e.desc).map(e =>
      [e.company, e.role, e.desc].filter(Boolean).join(' | ')
    ).join('\n') || '',
    resumeData.summary ? `当前自我评价：${resumeData.summary}` : '',
  ].filter(Boolean).join('\n')

  if (!context.trim() || context.length < 20) {
    return '【提示】请先在左侧填写基本信息、技能和经历，AI 才能基于真实信息生成有针对性的自我评价。空空的状态下生成的会是模板文字，对谁都没用。'
  }

  const messages = [
    { role: 'system', content: SUMMARY_SYSTEM },
    { role: 'user', content: `用户的简历信息：\n${context}` },
  ]
  return chat(messages, { temperature: 0.7, maxTokens: 800 })
}

/* ═══════════════════════════════════════════
   JD 匹配
   ═══════════════════════════════════════════ */

const JD_SYSTEM = `你是招聘专家。分析职位描述(JD)和简历的匹配度。

规则：
- 匹配度评分要实事求是，不要动不动就80分以上
- 匹配关键词：JD中出现且简历中也有的技能/经验
- 缺失关键词：JD中明确要求但简历中没体现的
- 建议：要具体可操作——不是"增加相关经验"，而是"你的经历里提到了A项目，如果A项目中用到了JD要求的B技术，请把这句加进去"

输出纯JSON（不要markdown代码块）：
{"score": 0-100的数字, "matchedKeywords": ["关键词"], "missingKeywords": ["关键词"], "suggestions": ["具体的修改建议"]}`

export async function matchJD(jd, resumeData) {
  const resumeText = [
    resumeData.targetJob ? `求职意向：${resumeData.targetJob}` : '',
    resumeData.summary ? `自我评价：${resumeData.summary}` : '',
    resumeData.skills ? `技能：${resumeData.skills}` : '',
    ...resumeData.experiences.map(e =>
      [e.company, e.role, e.desc].filter(Boolean).join(' - ')
    ),
    resumeData.university ? `教育：${resumeData.university} ${resumeData.major}` : '',
  ].filter(Boolean).join('\n')

  const messages = [
    { role: 'system', content: JD_SYSTEM },
    { role: 'user', content: `职位描述：\n${jd}\n\n我的简历：\n${resumeText}` },
  ]

  const result = await chat(messages, { temperature: 0.2, maxTokens: 1200 })
  try {
    const jsonStr = result.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim()
    return JSON.parse(jsonStr)
  } catch {
    return { score: 0, matchedKeywords: [], missingKeywords: [], suggestions: [result], raw: true }
  }
}

/* ═══════════════════════════════════════════
   AI 简历诊断
   ═══════════════════════════════════════════ */

const DIAGNOSE_SYSTEM = `你是资深招聘经理。诊断这份简历，从以下维度给出具体、可操作的反馈：

1. 自我评价：有没有具体信息？还是空洞形容词？
2. 经历描述：每条经历有没有用"动作→方法→结果"的结构？有没有数字？
3. 技能匹配：技能列和求职意向匹配吗？
4. 致命问题：有没有明显的减分项（错别字、格式混乱、信息缺失）？

输出要求：
- 每条诊断后面跟一句具体的"怎么改"
- 不要泛泛而谈"增加量化数据"——指出哪句话可以怎么加数字
- 如果某个部分已经不错，就说不错，不要硬找问题
- 语气直接但友善，像同事帮你改简历`

export async function diagnoseResume(resumeData) {
  const resumeText = JSON.stringify(resumeData, null, 2)
  const messages = [
    { role: 'system', content: DIAGNOSE_SYSTEM },
    { role: 'user', content: `请诊断这份简历：\n${resumeText}` },
  ]
  return chat(messages, { temperature: 0.4, maxTokens: 1200 })
}
