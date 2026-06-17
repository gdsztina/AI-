/**
 * Vercel Serverless Function — API Proxy
 *
 * 在生产环境中代理 /api/* 请求到 DeepSeek API。
 * API Key 从 Vercel 环境变量中读取，不暴露到前端。
 *
 * 开发环境不使用此文件（由 Vite proxy 处理）。
 */

export default async function handler(req, res) {
  // 只允许 POST
  if (req.method !== 'POST') {
    return res.status(405).json({ error: '只接受 POST 请求' })
  }

  const apiKey = process.env.DEEPSEEK_API_KEY
  if (!apiKey) {
    return res.status(500).json({ error: '服务端未配置 DEEPSEEK_API_KEY 环境变量' })
  }

  // 从 URL 中提取 DeepSeek API 路径
  // /api/chat/completions → /chat/completions
  const apiPath = req.url.replace(/^\/api/, '')

  try {
    const response = await fetch(`https://api.deepseek.com${apiPath}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify(req.body),
    })

    const data = await response.json()

    if (!response.ok) {
      return res.status(response.status).json(data)
    }

    return res.status(200).json(data)
  } catch (error) {
    return res.status(502).json({ error: 'API 代理请求失败: ' + error.message })
  }
}
