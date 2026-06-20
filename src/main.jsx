import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

const rootEl = document.getElementById('root')
try {
  createRoot(rootEl).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
} catch (e) {
  rootEl.innerHTML = `<div style="padding:40px;text-align:center;font-family:sans-serif;"><h2>加载失败</h2><p style="color:#888;font-size:14px;">请刷新页面重试，或清除浏览器缓存。</p><pre style="text-align:left;background:#f5f5f5;padding:16px;border-radius:8px;margin-top:16px;font-size:12px;overflow:auto;">${e.message}\n${e.stack}</pre></div>`
  console.error(e)
}
