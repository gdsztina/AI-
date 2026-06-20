import { useNavigate } from 'react-router-dom'
import { useResume } from '../../context/ResumeContext'
import TemplatePicker from '../templates/TemplatePicker'

export default function Header({ exporting, onExport }) {
  const navigate = useNavigate()
  const { state, dispatch } = useResume()

  const canUndo = state.past.length > 0
  const canRedo = state.future.length > 0

  return (
    <header className="bg-white border-b border-border px-4 md:px-6 py-3 shrink-0">
      <div className="max-w-full mx-auto flex items-center justify-between gap-4">
        {/* 左侧 */}
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/')}
            className="text-sm text-ink-secondary hover:text-ink transition-colors shrink-0">
            ← 首页
          </button>
          <span className="w-px h-4 bg-border hidden sm:block" />
          <TemplatePicker />
          <span className="w-px h-4 bg-border hidden sm:block" />
          <div className="hidden sm:flex items-center gap-1">
            <div className="relative group/btn">
              <button onClick={() => dispatch({ type: 'UNDO' })}
                disabled={!canUndo}
                className="p-1.5 rounded hover:bg-neutral-100 disabled:opacity-20 disabled:cursor-default transition-colors">
                <svg className="w-4 h-4 text-ink-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
                </svg>
              </button>
              <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-ink text-white text-[10px] px-2 py-1 rounded whitespace-nowrap opacity-0 group-hover/btn:opacity-100 transition-opacity pointer-events-none z-10">
                撤销 Ctrl+Z
              </span>
            </div>
            <div className="relative group/btn">
              <button onClick={() => dispatch({ type: 'REDO' })}
                disabled={!canRedo}
                className="p-1.5 rounded hover:bg-neutral-100 disabled:opacity-20 disabled:cursor-default transition-colors">
                <svg className="w-4 h-4 text-ink-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 10H11a8 8 0 00-8 8v2m18-10l-6 6m6-6l-6-6" />
                </svg>
              </button>
              <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-ink text-white text-[10px] px-2 py-1 rounded whitespace-nowrap opacity-0 group-hover/btn:opacity-100 transition-opacity pointer-events-none z-10">
                重做 Ctrl+Y
              </span>
            </div>
          </div>
        </div>

        {/* 右侧 */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => dispatch({ type: 'TOGGLE_UI', key: 'showAiPanel', value: !state.ui.showAiPanel })}
            className={`hidden md:flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-lg transition-colors ${
              state.ui.showAiPanel
                ? 'bg-accent-light text-accent font-medium'
                : 'text-ink-secondary hover:bg-neutral-100'
            }`}
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            AI 助手
          </button>

          {!state.ui.isPro && (
            <button onClick={() => dispatch({ type: 'TOGGLE_UI', key: 'showPaywall', value: true })}
              className="text-xs text-ink-secondary hover:text-ink font-medium shrink-0">
              <span className="hidden sm:inline">升级专业版 ¥29.9</span>
              <span className="sm:hidden">升级 ¥29.9</span>
            </button>
          )}

          <button onClick={onExport} disabled={exporting}
            className="px-4 py-2 bg-ink text-white text-sm rounded-lg hover:bg-neutral-800 disabled:opacity-50 transition-colors font-medium">
            {exporting ? '导出中...' : '导出 PDF'}
          </button>
        </div>
      </div>
    </header>
  )
}
