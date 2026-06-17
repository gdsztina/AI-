import { useState } from 'react'
import { useResume } from '../../context/ResumeContext'
import { generateSummary } from '../../api/deepseek'

export default function AiSummaryGen() {
  const { state, dispatch } = useResume()
  const [loading, setLoading] = useState(false)
  const [options, setOptions] = useState([])
  const [selected, setSelected] = useState(-1)
  const [showPanel, setShowPanel] = useState(false)
  const [error, setError] = useState('')

  const handleGenerate = async () => {
    setLoading(true); setError(''); setOptions([]); setSelected(-1); setShowPanel(true)
    try { const r = await generateSummary(state.resume); setOptions(parseOptions(r)) }
    catch (e) { setError(e.message || '生成失败') }
    setLoading(false)
  }

  return (
    <div>
      <button onClick={handleGenerate}
        className="flex items-center gap-1 px-2 py-1 text-xs rounded-md bg-accent-light text-accent hover:bg-blue-100 transition-colors font-medium">
        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
        AI 生成
      </button>

      {showPanel && (
        <div className="mt-3 border border-border rounded-xl overflow-hidden bg-white">
          <div className="px-4 py-2.5 bg-neutral-50 border-b border-border flex items-center justify-between">
            <span className="text-xs font-semibold text-ink">选择一种风格</span>
            <button onClick={() => setShowPanel(false)} className="text-xs text-ink-tertiary hover:text-ink-secondary">收起</button>
          </div>
          <div className="p-3 space-y-2">
            {loading && <div className="space-y-2 animate-pulse">{['','',''].map((_,i) => <div key={i} className="h-12 bg-neutral-100 rounded-lg" />)}</div>}
            {error && <p className="text-sm text-red-500 p-2">{error}</p>}
            {options.map((opt, i) => (
              <button key={i} onClick={() => setSelected(i)}
                className={`w-full text-left p-3 rounded-lg text-sm leading-relaxed transition-colors border ${
                  selected === i ? 'border-accent bg-accent-light/50' : 'border-border hover:bg-neutral-50'
                }`}>
                <span className="text-[10px] text-accent font-semibold mr-2">选项 {i+1}</span>
                <span className="text-ink">{opt}</span>
                {selected === i && <span className="ml-2 text-accent">✓</span>}
              </button>
            ))}
          </div>
          {options.length > 0 && (
            <div className="flex border-t border-border">
              <button onClick={() => setShowPanel(false)} className="flex-1 py-2.5 text-sm text-ink-secondary hover:bg-neutral-50 transition-colors">取消</button>
              <div className="w-px bg-border" />
              <button onClick={() => { if (selected >= 0 && options[selected]) { dispatch({ type: 'UPDATE_FIELD', field: 'summary', value: options[selected] }); setShowPanel(false); } }}
                disabled={selected < 0}
                className="flex-1 py-2.5 text-sm font-semibold text-accent hover:bg-accent-light disabled:opacity-25 transition-colors">填入简历</button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

function parseOptions(t) {
  if (typeof t !== 'string') return []
  const re = /【选项[一二三]】[^\n]*\n([\s\S]*?)(?=【选项[一二三]】|$)/g
  const m = [...t.matchAll(re)]
  if (m.length === 3) return m.map(x => x[1].trim())
  const parts = t.split(/\n{2,}/).filter(p => p.trim())
  return parts.length >= 2 ? parts.slice(0, 3).map(p => p.trim()) : [t.trim()]
}
