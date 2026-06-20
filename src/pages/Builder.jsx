import { useRef, useCallback, useState } from 'react'
import { useResume } from '../context/ResumeContext'
import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'

import Header from '../components/layout/Header'
import MobileTab from '../components/layout/MobileTab'
import EditorPanel from '../components/editor/EditorPanel'
import ResumePreview from '../components/preview/ResumePreview'
import AiAssistant from '../components/ai/AiAssistant'
import PaywallModal from '../components/paywall/PaywallModal'

export default function Builder() {
  const { state, dispatch } = useResume()
  const previewRef = useRef(null)
  const [exporting, setExporting] = useState(false)

  const handleExport = useCallback(async () => {
    if (!previewRef.current) return
    setExporting(true)
    try {
      // 手机端：先切换到预览 tab，确保预览区可见
      const isMobile = window.innerWidth < 768
      if (isMobile && state.ui.activeTab !== 'preview') {
        dispatch({ type: 'TOGGLE_UI', key: 'activeTab', value: 'preview' })
        await new Promise(r => setTimeout(r, 300))
      }

      // 超时保护：30 秒没完成就报错
      const el = previewRef.current
      const scale = isMobile ? 2 : 3
      const canvas = await Promise.race([
        html2canvas(el, { scale, useCORS: true, backgroundColor: '#ffffff', logging: false }),
        new Promise((_, reject) => setTimeout(() => reject(new Error('截图超时')), 30000)),
      ])

      const imgData = canvas.toDataURL('image/jpeg', 0.95)
      const pdf = new jsPDF('p', 'mm', 'a4')
      const pageW = 210, pageH = 297
      const imgW = pageW
      const imgH = (canvas.height * imgW) / canvas.width

      let remaining = imgH, position = 0
      while (remaining > 0) {
        if (position < 0) pdf.addPage()
        pdf.addImage(imgData, 'JPEG', 0, position, imgW, imgH)
        remaining -= pageH
        position -= pageH
      }

      const blob = pdf.output('blob')
      const url = URL.createObjectURL(blob)

      if (isMobile) {
        // 手机浏览器不允许自动下载，改成新标签页打开，用户自己保存
        window.open(url, '_blank')
      } else {
        // 桌面端直接下载
        const a = document.createElement('a')
        a.href = url
        a.download = `${state.resume.name || '简历'}.pdf`
        document.body.appendChild(a)
        a.click()
        document.body.removeChild(a)
        URL.revokeObjectURL(url)
      }
    } catch (e) { alert('导出失败，请重试'); console.error(e) }
    setExporting(false)
  }, [state.resume.name, state.ui.activeTab, dispatch])

  const showAi = state.ui.showAiPanel

  return (
    <div className="min-h-screen bg-surface flex flex-col h-screen overflow-hidden">
      <Header exporting={exporting} onExport={handleExport} />

      {/* 小屏 Tab 切换 */}
      <MobileTab
        activeTab={state.ui.activeTab}
        onTabChange={tab => dispatch({ type: 'TOGGLE_UI', key: 'activeTab', value: tab })}
        extraTabs={[{ key: 'ai', label: 'AI助手' }]} />

      {/* 主体：双栏(md+) / 单栏(小屏) */}
      <div className="flex-1 flex overflow-hidden min-h-0">
        {/* 左：编辑 */}
        <div className={`w-full md:w-[380px] md:min-w-[380px] bg-white border-r border-border overflow-y-auto shrink-0 ${
          state.ui.activeTab !== 'edit' ? 'hidden md:block' : ''
        }`}>
          <EditorPanel />
        </div>

        {/* 右：预览 */}
        <div className={`flex-1 overflow-y-auto bg-neutral-200/50 flex justify-center ${
          state.ui.activeTab !== 'preview' ? 'hidden md:flex' : 'flex'
        }`}>
          <div className="w-full max-w-[210mm] my-5 mx-3 max-md:my-2 max-md:mx-2">
            <div ref={previewRef} className="bg-white shadow-lg max-md:shadow-sm" style={{ minHeight: '297mm', padding: '17mm 19mm' }}>
              <ResumePreview />
            </div>
          </div>
        </div>

        {/* AI 助手（桌面侧栏） */}
        {showAi && (
          <div className={`hidden md:block w-[320px] min-w-[320px] shrink-0 border-l border-border overflow-hidden ${
            state.ui.activeTab !== 'edit' ? 'md:hidden' : ''
          }`}>
            <AiAssistant />
          </div>
        )}

        {/* AI 助手（小屏） */}
        <div className={`w-full overflow-y-auto md:hidden ${
          state.ui.activeTab !== 'ai' ? 'hidden' : ''
        }`}>
          <AiAssistant />
        </div>
      </div>

      {state.ui.showPaywall && <PaywallModal />}
    </div>
  )
}
