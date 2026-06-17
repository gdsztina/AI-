import { useState } from 'react'
import TIPS from '../../data/tips'

export default function FieldBlock({ title, field, children }) {
  const [showTip, setShowTip] = useState(false)
  const tip = TIPS[field]

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-ink">{title}</h3>
        {tip && (
          <button
            onClick={() => setShowTip(!showTip)}
            className={`text-xs transition-colors ${showTip ? 'text-accent font-medium' : 'text-ink-tertiary hover:text-ink-secondary'}`}>
            💡 {showTip ? '收起提示' : '写作提示'}
          </button>
        )}
      </div>

      {showTip && tip && (
        <div className="mb-4 p-4 bg-amber-50 border border-amber-200/50 rounded-xl text-xs leading-relaxed">
          <p className="text-amber-900 font-medium mb-2.5 whitespace-pre-line">{tip.tip}</p>
          {tip.commonMistakes?.length > 0 && (
            <div className="space-y-2">
              {tip.commonMistakes.map((m, i) => (
                <div key={i} className="bg-white rounded-lg p-3 border border-amber-100/60">
                  <div className="flex items-start gap-1.5 mb-1">
                    <span className="text-red-400 shrink-0 mt-0.5">✗</span>
                    <span className="text-red-600 line-through text-xs">{m.bad}</span>
                  </div>
                  <div className="flex items-start gap-1.5">
                    <span className="text-green-500 shrink-0 mt-0.5">✓</span>
                    <span className="text-green-700 text-xs">{m.good}</span>
                  </div>
                  <p className="text-ink-tertiary mt-1.5 ml-4 text-[11px]">— {m.reason}</p>
                </div>
              ))}
            </div>
          )}
          {tip.wordLimit && (
            <p className="mt-2 text-amber-600 text-[11px]">建议 {tip.wordLimit.min}-{tip.wordLimit.max} 字</p>
          )}
          {tip.starExample && (
            <p className="mt-2 text-amber-800 text-[11px] whitespace-pre-line leading-relaxed border-t border-amber-200/40 pt-2">{tip.starExample}</p>
          )}
        </div>
      )}

      {children}
    </div>
  )
}
