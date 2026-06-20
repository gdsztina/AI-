import { useResume } from '../../context/ResumeContext'
import TEMPLATES from '../../data/templates'
import MiniCard from './MiniCard'

const FAMILIES = ['简约系', '专业系', '现代系', '个性系']

export default function TemplatePicker() {
  const { state, dispatch } = useResume()
  const theme = TEMPLATES[state.template] || TEMPLATES.ocean

  const all = Object.values(TEMPLATES)

  return (
    <div className="relative">
      <button
        onClick={() => dispatch({ type: 'TOGGLE_UI', key: 'showTemplatePicker', value: !state.ui.showTemplatePicker })}
        className="flex items-center gap-1.5 px-2 py-1.5 text-sm rounded-lg hover:bg-neutral-100 transition-colors">
        <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: theme.primaryColor }} />
        <span className="font-medium text-ink">{theme.name}</span>
        <span className="text-ink-tertiary text-xs hidden sm:inline">· {theme.family}</span>
        <svg className="w-3.5 h-3.5 text-ink-tertiary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {state.ui.showTemplatePicker && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => dispatch({ type: 'TOGGLE_UI', key: 'showTemplatePicker', value: false })} />
          <div className="absolute top-full left-0 mt-2 bg-white border border-border rounded-xl shadow-xl z-20 w-[calc(100vw-2rem)] max-w-[500px] max-h-[520px] overflow-y-auto p-4">
            <div className="flex items-center justify-between mb-3 px-1">
              <p className="text-xs text-ink-tertiary">
                12 套模板 · 4 大风格系列
              </p>
              <button onClick={() => dispatch({ type: 'TOGGLE_UI', key: 'showTemplatePicker', value: false })}
                className="p-1 rounded hover:bg-neutral-100 text-ink-tertiary hover:text-ink transition-colors">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>

            {FAMILIES.map(family => {
              const templates = all.filter(t => t.family === family)
              if (!templates.length) return null
              return (
                <div key={family} className="mb-3 last:mb-0">
                  <p className="text-[10px] font-semibold text-ink-tertiary uppercase tracking-wider mb-2 px-1">{family}</p>
                  <div className="grid grid-cols-3 gap-2">
                    {templates.map(t => {
                      const locked = !state.ui.isPro && !t.isFree
                      return (
                      <button key={t.id}
                        onClick={() => {
                          if (locked) { dispatch({ type: 'TOGGLE_UI', key: 'showPaywall', value: true }); return }
                          dispatch({ type: 'SET_TEMPLATE', id: t.id }); dispatch({ type: 'TOGGLE_UI', key: 'showTemplatePicker', value: false })
                        }}
                        className={`p-2.5 rounded-lg text-left transition-all border-2 relative ${
                          state.template === t.id ? 'border-ink bg-neutral-50' : 'border-transparent hover:bg-neutral-50'
                        } ${locked ? 'opacity-50' : ''}`}>
                        {locked && <span className="absolute top-1.5 right-1.5 text-[9px] bg-ink text-white px-1.5 py-0.5 rounded-full">PRO</span>}
                        <MiniCard t={t} />
                        <p className="text-[11px] font-semibold text-ink mt-2">{t.name}</p>
                        <p className="text-[9px] text-ink-tertiary leading-tight mt-0.5">{t.forWho.split(' / ').slice(0, 2).join(' / ')}</p>
                      </button>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </div>
        </>
      )}
    </div>
  )
}
