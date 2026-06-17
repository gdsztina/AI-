export default function DiffCard({ original, suggestion, onAccept, onReject, loading }) {
  if (loading) {
    return (
      <div className="border border-border rounded-xl p-4 bg-neutral-50 animate-pulse">
        <div className="space-y-2">
          <div className="h-10 bg-neutral-200 rounded-lg" />
          <div className="h-10 bg-neutral-100 rounded-lg" />
        </div>
      </div>
    )
  }

  return (
    <div className="border border-border rounded-xl overflow-hidden bg-white mt-2">
      <div className="px-4 py-2.5 bg-neutral-50 border-b border-border flex items-center gap-2">
        <svg className="w-4 h-4 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
        <span className="text-xs font-semibold text-ink">AI 改写建议</span>
      </div>

      <div className="p-4 space-y-3">
        <div>
          <span className="text-[10px] text-ink-tertiary bg-neutral-100 px-2 py-0.5 rounded">原文</span>
          <p className="text-sm text-ink-secondary leading-relaxed mt-1.5 bg-neutral-50 rounded-lg p-3">{original}</p>
        </div>
        <div className="flex justify-center">
          <svg className="w-4 h-4 text-ink-tertiary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
        <div>
          <span className="text-[10px] text-accent bg-accent-light px-2 py-0.5 rounded">AI 建议</span>
          <p className="text-sm text-ink leading-relaxed mt-1.5 bg-accent-light/30 rounded-lg p-3">{suggestion}</p>
        </div>
      </div>

      <div className="flex border-t border-border">
        <button onClick={onReject} className="flex-1 py-2.5 text-sm text-ink-secondary hover:bg-neutral-50 transition-colors">放弃</button>
        <div className="w-px bg-border" />
        <button onClick={onAccept} className="flex-1 py-2.5 text-sm font-semibold text-accent hover:bg-accent-light transition-colors">采纳</button>
      </div>
    </div>
  )
}
