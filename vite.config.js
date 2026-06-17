import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode }) => {
  // 加载 .env 文件中的环境变量
  const env = loadEnv(mode, process.cwd(), '')
  const apiKey = env.DEEPSEEK_API_KEY

  if (!apiKey || apiKey === 'your_deepseek_api_key_here') {
    console.warn('⚠️  未配置 DEEPSEEK_API_KEY，AI 功能不可用。请在 .env 文件中设置。')
  } else {
    console.log('✅ DeepSeek API Key 已加载')
  }

  return {
    plugins: [react(), tailwindcss()],
    server: {
      proxy: {
        '/api': {
          target: 'https://api.deepseek.com',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, ''),
          configure: (proxy) => {
            proxy.on('proxyReq', (proxyReq) => {
              if (apiKey) {
                proxyReq.setHeader('Authorization', `Bearer ${apiKey}`)
              }
            })
            proxy.on('error', (err) => {
              console.error('API 代理错误:', err.message)
            })
          },
        },
      },
    },
  }
})
