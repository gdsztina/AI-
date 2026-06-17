import { useResume } from '../../context/ResumeContext'
import Modal from '../common/Modal'

export default function PaywallModal() {
  const { dispatch } = useResume()

  return (
    <Modal onClose={() => dispatch({ type: 'TOGGLE_UI', key: 'showPaywall', value: false })}>
      <div className="w-14 h-14 rounded-full bg-neutral-100 flex items-center justify-center mx-auto mb-5">
        <svg className="w-7 h-7 text-ink-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
        </svg>
      </div>

      <h3 className="text-lg font-bold text-ink mb-2">导出 PDF</h3>
      <p className="text-ink-secondary text-sm mb-6">中文完美排版，所见即所得。</p>

      <div className="bg-neutral-50 rounded-xl p-4 mb-6 text-left">
        <div className="flex justify-between items-center mb-3">
          <span className="text-sm font-medium text-ink">专业版</span>
          <span className="text-xs text-ink-tertiary">一次购买 · 永久使用</span>
        </div>
        <ul className="space-y-1.5 text-sm text-ink-secondary">
          <li>· PDF 高清导出</li>
          <li>· 全部 12 套模板</li>
          <li>· 无限 AI 改写 & JD 匹配</li>
          <li>· 后续更新免费</li>
        </ul>
        <div className="mt-3 pt-3 border-t border-border flex justify-between items-center">
          <span className="text-ink-secondary text-sm">价格</span>
          <span className="text-xl font-bold text-ink">¥39.9</span>
        </div>
      </div>

      <button
        onClick={() => { dispatch({ type: 'TOGGLE_UI', key: 'isPro', value: true }); dispatch({ type: 'TOGGLE_UI', key: 'showPaywall', value: false }) }}
        className="w-full py-3 bg-ink text-white rounded-xl font-medium hover:bg-neutral-800 transition-colors mb-3">
        升级并导出
      </button>
      <button onClick={() => dispatch({ type: 'TOGGLE_UI', key: 'showPaywall', value: false })}
        className="text-sm text-ink-tertiary hover:text-ink-secondary transition-colors">
        继续编辑
      </button>
    </Modal>
  )
}
