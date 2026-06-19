import { useState } from 'react'
import { useResume } from '../../context/ResumeContext'
import { rewriteExperience } from '../../api/deepseek'
import DiffCard from './DiffCard'

export default function AiRewriteButton({ originalText, expIndex }) {
  const { state, dispatch } = useResume()
  const [loading, setLoading] = useState(false)
  const [showDiff, setShowDiff] = useState(false)
  const [suggestion, setSuggestion] = useState('')
  const [error, setError] = useState('')

  const handleRewrite = async () => {
    if (!state.ui.isPro && state.aiUsageCount >= 5) {
      dispatch({ type: 'TOGGLE_UI', key: 'showPaywall', value: true })
      return
    }
    setLoading(true); setError(''); setShowDiff(true)
    try { const r = await rewriteExperience(originalText); setSuggestion(r); dispatch({ type: 'INCREMENT_AI_USAGE' }) }
    catch (e) { setError(e.message || '请求失败') }
    setLoading(false)
  }

  return (
    <>
      <button onClick={handleRewrite}
        className="flex items-center gap-1 px-2 py-1 text-xs rounded-md bg-accent-light text-accent hover:bg-blue-100 transition-colors font-medium">
        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
        AI 改写
      </button>

      {showDiff && (
        <div className="fixed inset-0 z-40 bg-black/20 flex items-start justify-center pt-20 px-4" onClick={() => setShowDiff(false)}>
          <div className="w-full max-w-lg" onClick={e => e.stopPropagation()}>
            <DiffCard
              original={originalText}
              suggestion={suggestion || error || '加载中...'}
              loading={loading}
              onAccept={suggestion && !error ? () => {
                dispatch({ type: 'UPDATE_EXP', index: expIndex, field: 'desc', value: suggestion })
                setShowDiff(false); setSuggestion('')
              } : undefined}
              onReject={() => { setShowDiff(false); setSuggestion('') }}
            />
          </div>
        </div>
      )}
    </>
  )
}
