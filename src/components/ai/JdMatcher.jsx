import { useState } from 'react'
import { useResume } from '../../context/ResumeContext'
import { matchJD } from '../../api/deepseek'
import Textarea from '../common/Textarea'

export default function JdMatcher() {
  const { state, dispatch } = useResume()
  const [jd, setJd] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  const handleAnalyze = async () => {
    if (!state.ui.isPro) { dispatch({ type: 'TOGGLE_UI', key: 'showPaywall', value: true }); return }
    if (!jd.trim()) return
    setLoading(true); setError(''); setResult(null)
    try { setResult(await matchJD(jd, state.resume)) }
    catch (e) { setError(e.message || '分析失败') }
    setLoading(false)
  }

  const sc = s => s >= 70 ? 'text-green-600' : s >= 40 ? 'text-amber-600' : 'text-red-500'

  return (
    <div className="space-y-4">
      <div>
        <label className="text-xs font-semibold text-ink mb-1.5 block">粘贴职位描述（JD）</label>
        <Textarea rows={5} placeholder="把招聘网站的职位描述粘贴到这里..." value={jd} onChange={e => setJd(e.target.value)} />
        {!state.ui.isPro && <p className="text-[10px] text-ink-tertiary mt-1">专业版功能 · <button onClick={() => dispatch({ type: 'TOGGLE_UI', key: 'showPaywall', value: true })} className="underline hover:text-ink">升级 ¥29.9</button></p>}
        <button onClick={handleAnalyze} disabled={!jd.trim() || loading}
          className="mt-2.5 w-full py-2.5 bg-ink text-white text-sm rounded-lg hover:bg-neutral-800 disabled:opacity-40 transition-colors font-medium">
          {loading ? '分析中...' : '分析匹配度'}
        </button>
      </div>

      {error && <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-600">{error}</div>}

      {result && (
        <div className="space-y-3">
          <div className="text-center p-5 bg-white border border-border rounded-xl">
            <div className="text-xs text-ink-tertiary mb-2">匹配度</div>
            <span className={`text-4xl font-bold ${sc(result.score)}`}>{result.score}</span>
            <span className="text-ink-tertiary text-sm"> / 100</span>
            <div className="mt-3 h-1.5 bg-neutral-100 rounded-full overflow-hidden">
              <div className="h-full bg-ink rounded-full transition-all duration-500" style={{ width: `${result.score}%` }} />
            </div>
          </div>

          {result.matchedKeywords?.length > 0 && (
            <div className="p-3 bg-white border border-border rounded-xl">
              <p className="text-xs font-semibold text-green-700 mb-2">匹配的关键词</p>
              <div className="flex flex-wrap gap-1.5">
                {result.matchedKeywords.map((k, i) => <span key={i} className="px-2 py-0.5 bg-green-50 text-green-700 text-xs rounded-md">{k}</span>)}
              </div>
            </div>
          )}

          {result.missingKeywords?.length > 0 && (
            <div className="p-3 bg-white border border-border rounded-xl">
              <p className="text-xs font-semibold text-red-600 mb-2">缺失的关键词</p>
              <div className="flex flex-wrap gap-1.5">
                {result.missingKeywords.map((k, i) => <span key={i} className="px-2 py-0.5 bg-red-50 text-red-600 text-xs rounded-md">{k}</span>)}
              </div>
            </div>
          )}

          {result.suggestions?.length > 0 && (
            <div className="p-3 bg-white border border-border rounded-xl">
              <p className="text-xs font-semibold text-ink mb-2">改进建议</p>
              <ul className="space-y-2">
                {result.suggestions.map((s, i) => <li key={i} className="flex items-start gap-1.5 text-xs text-ink-secondary leading-relaxed"><span className="text-ink-tertiary mt-0.5">{i+1}.</span><span>{s}</span></li>)}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
