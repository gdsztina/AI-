import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import TEMPLATES, { getTemplateList } from '../data/templates'

const FAMILIES = ['简约系', '专业系', '现代系', '个性系']

export default function Home() {
  const navigate = useNavigate()
  const [previewTemplate, setPreviewTemplate] = useState('air')
  const templateList = getTemplateList()

  return (
    <div className="min-h-screen bg-surface">
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 py-4 max-w-6xl mx-auto">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-md bg-ink flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <span className="text-lg font-semibold text-ink tracking-tight">简历助手</span>
        </div>
        <button onClick={() => navigate('/builder')}
          className="px-5 py-2.5 text-sm rounded-lg bg-ink text-white hover:bg-neutral-800 transition-colors font-medium">
          免费开始制作
        </button>
      </nav>

      {/* Hero */}
      <section className="max-w-3xl mx-auto text-center px-6 pt-14 pb-8">
        <h1 className="text-4xl font-bold text-ink leading-tight mb-4 tracking-tight">
          写一份 HR 愿意读完的简历
        </h1>
        <p className="text-ink-secondary leading-relaxed mb-8 max-w-lg mx-auto">
          12 套专业排版模板，AI 改写经历描述，JD 智能匹配。
          每个栏位配有写作提示——告诉你 HR 想看什么、多数人怎么写错的。
        </p>
        <button onClick={() => navigate('/builder')}
          className="px-8 py-3.5 bg-ink text-white rounded-xl font-medium text-base hover:bg-neutral-800 transition-colors">
          开始制作简历 →
        </button>
      </section>

      {/* 模板画廊 */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold text-ink mb-2">12 套模板 · 4 大系列</h2>
          <p className="text-ink-secondary text-sm">不同行业、不同岗位、不同性格——总有一套适合你</p>
        </div>

        {/* 大预览 */}
        <div className="bg-neutral-100 rounded-2xl border border-border p-6 mb-10">
          <div className="bg-white shadow-md mx-auto rounded overflow-hidden" style={{ maxWidth: '420px' }}>
            <TemplateMiniPreview templateId={previewTemplate} />
          </div>
        </div>

        {/* 按系列分组 */}
        {FAMILIES.map(family => {
          const templates = templateList.filter(t => t.family === family)
          if (!templates.length) return null
          return (
            <div key={family} className="mb-8">
              <h3 className="text-sm font-semibold text-ink-tertiary mb-3">{family}</h3>
              <div className="grid grid-cols-3 gap-3">
                {templates.map(t => (
                  <button key={t.id} onClick={() => setPreviewTemplate(t.id)}
                    className={`text-left p-3.5 rounded-xl border-2 transition-colors ${
                      previewTemplate === t.id ? 'border-ink bg-neutral-50' : 'border-border hover:border-neutral-400'
                    }`}>
                    <div className="rounded-lg p-2 mb-2.5" style={{ backgroundColor: t.bgColor, border: '1px solid #eee' }}>
                      <div className="flex flex-col gap-1">
                        <div className="rounded-sm" style={{ height: '6px', width: '50%', backgroundColor: t.primaryColor, opacity: 0.8 }} />
                        <div className="rounded-sm" style={{ height: '3px', width: '35%', backgroundColor: t.accentColor, opacity: 0.4 }} />
                        <div className="flex gap-1 mt-0.5">
                          <div className="rounded-sm flex-1" style={{ height: '2px', backgroundColor: t.accentColor, opacity: 0.2 }} />
                          <div className="rounded-sm flex-1" style={{ height: '2px', backgroundColor: t.accentColor, opacity: 0.2 }} />
                        </div>
                        <div className="rounded-sm w-3/4" style={{ height: '2px', backgroundColor: t.accentColor, opacity: 0.15 }} />
                      </div>
                    </div>
                    <p className="text-xs font-semibold text-ink">{t.name}</p>
                    <p className="text-[10px] text-ink-tertiary mt-0.5 leading-tight">{t.forWho.split(' / ').slice(0, 2).join(' / ')}</p>
                  </button>
                ))}
              </div>
            </div>
          )
        })}
      </section>

      {/* 功能说明 */}
      <section className="border-t border-border">
        <div className="max-w-3xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-8">
          {[
            { icon: '✏️', title: '写作提示', desc: '每个栏位都有 HR 视角的指导——不是教你怎么编，而是告诉你什么不该写。附真实正反案例，把"负责XX"变成"通过XX达到YY"。' },
            { icon: '🤖', title: 'AI 辅助', desc: '经历描述一键 AI 改写，保留你的事实和数字，只优化结构和表达。粘贴 JD 秒出匹配度分析，告诉你漏了什么关键词。' },
            { icon: '📄', title: 'PDF 导出', desc: '中文完美排版，所见即所得。A4 纸什么样子，PDF 就是什么样子。免费版可预览全部模板和 AI 功能，导出只需 ¥39.9 永久。' },
          ].map((f, i) => (
            <div key={i}>
              <div className="text-2xl mb-3">{f.icon}</div>
              <h3 className="text-sm font-semibold text-ink mb-1.5">{f.title}</h3>
              <p className="text-xs text-ink-secondary leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 定价 */}
      <section className="border-t border-border">
        <div className="max-w-3xl mx-auto px-6 py-16 text-center">
          <h2 className="text-xl font-bold text-ink mb-2">定价</h2>
          <p className="text-sm text-ink-tertiary mb-8">一次购买，永久使用，后续更新免费</p>

          <div className="grid md:grid-cols-2 gap-4 max-w-lg mx-auto">
            <div className="bg-white border border-border rounded-xl p-6 text-left">
              <div className="text-xs text-ink-tertiary mb-1 uppercase tracking-wide">免费版</div>
              <div className="text-2xl font-bold text-ink mb-4">¥0</div>
              <ul className="space-y-1.5 text-sm text-ink-secondary">
                <li>· 在线编辑 & 实时预览</li>
                <li>· 4 套模板（每系列1套）</li>
                <li>· 写作提示</li>
                <li>· 5 次 AI 改写</li>
                <li className="text-ink-tertiary line-through">· PDF 导出</li>
                <li className="text-ink-tertiary line-through">· 全部 12 套模板</li>
              </ul>
              <button onClick={() => navigate('/builder')}
                className="w-full mt-5 py-2.5 border border-border rounded-lg text-sm text-ink hover:bg-neutral-50 transition-colors">
                免费使用
              </button>
            </div>

            <div className="bg-ink rounded-xl p-6 text-left relative">
              <span className="absolute -top-2.5 right-4 bg-white text-ink text-xs px-2.5 py-0.5 rounded-full font-medium border border-border">推荐</span>
              <div className="text-xs text-neutral-400 mb-1 uppercase tracking-wide">专业版</div>
              <div className="text-2xl font-bold text-white mb-4">¥39.9 <span className="text-sm font-normal text-neutral-400">/ 永久</span></div>
              <ul className="space-y-1.5 text-sm text-neutral-300">
                <li>· 免费版全部功能</li>
                <li>· PDF 高清导出</li>
                <li>· 全部 12 套模板</li>
                <li>· 无限 AI + JD 匹配</li>
                <li>· 后续更新免费</li>
              </ul>
              <button onClick={() => navigate('/builder?upgrade=true')}
                className="w-full mt-5 py-2.5 bg-white text-ink rounded-lg text-sm font-medium hover:bg-neutral-100 transition-colors">
                升级 ¥39.9
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 text-center text-xs text-ink-tertiary">
        简历助手 · 好好写简历，不编造经历
      </footer>
    </div>
  )
}

/* ── 模板迷你预览（保留不变） ── */
function TemplateMiniPreview({ templateId }) {
  const t = TEMPLATES[templateId]
  if (!t) return null
  const isSerif = t.fontFamily.toLowerCase().includes('serif') || t.fontFamily.includes('STSong') || t.fontFamily.includes('Noto Serif')
  return (
    <div style={{ backgroundColor: t.bgColor, padding: t.headerLayout === 'heroLeft' ? '28px 24px 24px' : '24px', fontFamily: isSerif ? 'Georgia, "Noto Serif SC", serif' : '"PingFang SC", "Microsoft YaHei", sans-serif', minHeight: '320px' }}>
      {t.headerLayout === 'heroLeft' ? (
        <div style={{ backgroundColor: t.primaryColor, margin: '-28px -24px 20px', padding: '24px', color: '#fff' }}><div style={{ fontSize: '18px', fontWeight: 700, marginBottom: '6px' }}>张同学</div><div style={{ fontSize: '10px', opacity: 0.8 }}>138xxxxxxx | your@email.com | 求职意向：前端开发</div></div>
      ) : t.headerLayout === 'left' ? (
        <div style={{ marginBottom: '18px' }}><div style={{ fontSize: '18px', fontWeight: 700, color: t.primaryColor, marginBottom: '4px' }}>张同学</div><div style={{ fontSize: '10px', color: t.metaColor }}>138xxxxxxx | your@email.com | 求职意向：前端开发</div></div>
      ) : (
        <div style={{ textAlign: 'center', marginBottom: '18px' }}><div style={{ fontSize: '18px', fontWeight: 700, color: t.primaryColor, marginBottom: '4px' }}>张同学</div><div style={{ fontSize: '10px', color: t.metaColor }}>138xxxxxxx | your@email.com | 求职意向：前端开发</div></div>
      )}
      {(() => {
        const S = Math.round((t.sectionGap || 16) * 0.6), tc = t.primaryColor, bc = t.primaryColor === '#000000' || t.primaryColor === '#1a1a1a' || t.primaryColor === '#111111' ? '#444' : t.metaColor
        const ST = ({ label }) => { switch (t.sectionTitleStyle) { case 'capsOnly': return <div style={{ fontSize: '10px', fontWeight: 700, color: tc, textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '5px' }}>{label}</div>; case 'barLeft': return <div style={{ fontSize: '10px', fontWeight: 700, color: tc, marginBottom: '5px', paddingLeft: '8px', borderLeft: `3px solid ${t.accentColor}` }}>{label}</div>; case 'filled': return <div style={{ fontSize: '10px', fontWeight: 700, color: '#fff', backgroundColor: tc, padding: '3px 8px', marginBottom: '5px', display: 'inline-block' }}>{label}</div>; case 'doubleLine': return <div style={{ marginBottom: '5px' }}><div style={{ fontSize: '10px', fontWeight: 700, color: tc }}>{label}</div><div style={{ height: '1px', backgroundColor: t.lineColor, marginTop: '2px' }} /><div style={{ height: '3px', backgroundColor: t.accentColor, width: '30px', marginTop: '1px' }} /></div>; default: return <div style={{ marginBottom: '5px' }}><div style={{ fontSize: '10px', fontWeight: 700, color: tc }}>{label}</div><div style={{ height: '1.5px', backgroundColor: t.lineColor, marginTop: '2px' }} /></div> } }
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: S+'px' }}>
            <div><ST label="自我评价" /><div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}><div style={{ height: '2px', backgroundColor: bc, opacity: 0.4, borderRadius: '1px', width: '100%' }} /><div style={{ height: '2px', backgroundColor: bc, opacity: 0.4, borderRadius: '1px', width: '85%' }} /><div style={{ height: '2px', backgroundColor: bc, opacity: 0.3, borderRadius: '1px', width: '70%' }} /></div></div>
            <div><ST label="教育背景" /><div style={{ display: 'flex', justifyContent: 'space-between' }}><div><div style={{ height: '2px', backgroundColor: bc, opacity: 0.5, borderRadius: '1px', width: '80px', marginBottom: '2px' }} /><div style={{ height: '2px', backgroundColor: bc, opacity: 0.3, borderRadius: '1px', width: '60px' }} /></div><div style={{ height: '2px', backgroundColor: bc, opacity: 0.25, borderRadius: '1px', width: '50px', marginTop: '1px' }} /></div></div>
            <div><ST label="经历" /><div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '3px' }}><div><div style={{ height: '2px', backgroundColor: bc, opacity: 0.5, borderRadius: '1px', width: '70px', marginBottom: '2px' }} /><div style={{ height: '2px', backgroundColor: bc, opacity: 0.3, borderRadius: '1px', width: '50px' }} /></div><div style={{ height: '2px', backgroundColor: bc, opacity: 0.25, borderRadius: '1px', width: '45px', marginTop: '1px' }} /></div><div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}><div style={{ height: '2px', backgroundColor: bc, opacity: 0.35, borderRadius: '1px', width: '95%' }} /><div style={{ height: '2px', backgroundColor: bc, opacity: 0.3, borderRadius: '1px', width: '80%' }} /></div></div>
            <div><ST label="专业技能" /><div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>{['Python','SQL','React','TS','Git'].map(s => <span key={s} style={{ fontSize: '8px', padding: '1px 6px', borderRadius: '3px', backgroundColor: t.bgColor==='#ffffff'?'#f3f4f6':'#fff', color: t.primaryColor, border: `1px solid ${t.lineColor}` }}>{s}</span>)}</div></div>
          </div>
        )
      })()}
    </div>
  )
}
