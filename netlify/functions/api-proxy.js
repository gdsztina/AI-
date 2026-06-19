/**
 * Netlify Serverless Function — API Proxy
 *
 * 将 /api/* 请求代理到 DeepSeek API。
 * API Key 从 Netlify 环境变量中读取，不暴露到前端。
 */

export default async function handler(req) {
  // 只允许 POST
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: '只接受 POST 请求' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json' },
    })
  }

  const apiKey = process.env.DEEPSEEK_API_KEY
  if (!apiKey) {
    return new Response(JSON.stringify({ error: '服务端未配置 DEEPSEEK_API_KEY 环境变量' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    })
  }

  // 从 URL 提取 DeepSeek API 路径
  // /api/chat/completions → /chat/completions
  const url = new URL(req.url)
  const apiPath = url.pathname.replace(/^\/api/, '')

  try {
    const response = await fetch(`https://api.deepseek.com${apiPath}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify(await req.json()),
    })

    const data = await response.json()

    return new Response(JSON.stringify(data), {
      status: response.ok ? 200 : response.status,
      headers: { 'Content-Type': 'application/json' },
    })
  } catch (error) {
    return new Response(JSON.stringify({ error: 'API 代理请求失败: ' + error.message }), {
      status: 502,
      headers: { 'Content-Type': 'application/json' },
    })
  }
}
