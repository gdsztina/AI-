import { useState } from 'react'
import { useResume } from '../../context/ResumeContext'
import { diagnoseResume } from '../../api/deepseek'
import JdMatcher from './JdMatcher'

export default function AiAssistant() {
  const { state, dispatch } = useResume()
  const [activeTab, setActiveTab] = useState('diagnose')
  const [diagnosis, setDiagnosis] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleDiagnose = async () => {
    if (!state.ui.isPro && state.aiUsageCount >= 5) {
      dispatch({ type: 'TOGGLE_UI', key: 'showPaywall', value: true })
      return
    }
    setLoading(true); setError('')
    try { const r = await diagnoseResume(state.resume); setDiagnosis(r); dispatch({ type: 'INCREMENT_AI_USAGE' }) }
    catch (e) { setError(e.message || '诊断失败') }
    setLoading(false)
  }

  const tabs = [
    { key: 'diagnose', label: '简历诊断' },
    { key: 'jd', label: 'JD 匹配' },
  ]

  return (
    <div className="h-full flex flex-col bg-white">
      {/* 标题 */}
      <div className="px-4 py-3.5 border-b border-border shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-ink flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <div>
            <p className="text-sm font-semibold text-ink">AI 助手</p>
            <p className="text-[10px] text-ink-tertiary">帮你写得更准确</p>
          </div>
        </div>
      </div>

      {/* Tab */}
      <div className="flex mx-3 mt-3 bg-neutral-100 rounded-lg p-0.5 shrink-0">
        {tabs.map(t => (
          <button key={t.key} onClick={() => setActiveTab(t.key)}
            className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-colors ${
              activeTab === t.key ? 'bg-white text-ink shadow-sm' : 'text-ink-tertiary hover:text-ink-secondary'
            }`}>{t.label}</button>
        ))}
      </div>

      {/* 内容 */}
      <div className="flex-1 overflow-y-auto p-4">
        {activeTab === 'diagnose' && (
          <div className="space-y-4">
            <p className="text-xs text-ink-secondary leading-relaxed">从结构、STAR法则、量化数据、ATS友好度四个维度诊断。</p>
            <button onClick={handleDiagnose} disabled={loading}
              className="w-full py-2.5 bg-ink text-white text-sm rounded-lg hover:bg-neutral-800 disabled:opacity-50 transition-colors font-medium">
              {loading ? '诊断中...' : '开始诊断'}
            </button>
            {error && <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-600">{error}</div>}
            {diagnosis && <div className="p-4 bg-neutral-50 rounded-lg text-sm text-ink leading-relaxed whitespace-pre-line">{diagnosis}</div>}
            {!diagnosis && !loading && (
              <div className="text-center py-10">
                <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-neutral-100 flex items-center justify-center">
                  <svg className="w-6 h-6 text-ink-tertiary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <p className="text-xs text-ink-tertiary">先填简历，再点诊断</p>
              </div>
            )}
          </div>
        )}
        {activeTab === 'jd' && <JdMatcher />}
      </div>

      <div className="px-4 py-2 border-t border-border shrink-0 space-y-0.5">
        {!state.ui.isPro && (
          <p className="text-[10px] text-ink-tertiary text-center">
            剩余 AI 次数：<span className={state.aiUsageCount >= 5 ? 'text-red-500 font-semibold' : 'font-semibold text-ink'}>{5 - state.aiUsageCount}</span> / 5
            {state.aiUsageCount >= 5 && <span className="block">· 升级专业版无限次 ·</span>}
          </p>
        )}
        <p className="text-[10px] text-ink-tertiary text-center">Powered by DeepSeek</p>
      </div>
    </div>
  )
}
