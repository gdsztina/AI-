import { createContext, useContext, useReducer, useEffect, useCallback } from 'react'

/* ═══════════════════════════════════════════
   全局简历状态管理
   useReducer + Context，纯 React 内置，零依赖
   ═══════════════════════════════════════════ */

const STORAGE_KEY = 'resume-builder-state'
const MAX_HISTORY = 50
const FREE_AI_LIMIT = 5

// ── 初始状态 ──
const initialState = {
  resume: {
    name: '',
    phone: '',
    email: '',
    targetJob: '',
    targetCompany: '',
    university: '',
    major: '',
    eduYear: '',
    gpa: '',
    experiences: [{ type: 'internship', organization: '', role: '', duration: '', desc: '' }],
    skills: '',
    summary: '',
  },
  template: 'ocean',
  // 用于实现撤销/重做的历史栈
  past: [],
  future: [],
  // 用量追踪
  aiUsageCount: 0,
  // UI 状态
  ui: {
    activeTab: 'edit',
    showTemplatePicker: false,
    showPaywall: false,
    isPro: false,
    showAiPanel: false,
  },
}

// ── 从 localStorage 恢复状态 ──
function loadState() {
  try {
    // 某些移动浏览器（微信内置浏览器、无痕模式等）可能限制 localStorage
    let storage = null
    try { storage = window.localStorage } catch { /* 不可用 */ }
    if (!storage) return initialState

    const saved = storage.getItem(STORAGE_KEY)
    if (saved) {
      const parsed = JSON.parse(saved)
      // 数据迁移：旧版 company → 新版 organization，补齐 type
      if (parsed.resume?.experiences) {
        parsed.resume.experiences = parsed.resume.experiences.map(exp => ({
          type: exp.type || 'internship',
          organization: exp.organization || exp.company || '',
          role: exp.role || '',
          duration: exp.duration || '',
          desc: exp.desc || '',
        }))
      }
      // 合并默认值，防止新版本字段缺失
      return {
        ...initialState,
        ...parsed,
        resume: { ...initialState.resume, ...parsed.resume },
        ui: { ...initialState.ui, ...parsed.ui },
        aiUsageCount: parsed.aiUsageCount || 0,
        // 历史栈不恢复（刷新后撤销链意义不大）
        past: [],
        future: [],
      }
    }
  } catch { /* 解析失败就用默认值 */ }
  return initialState
}

// ── Reducer ──
function reducer(state, action) {
  switch (action.type) {
    /* ═══ 简历字段更新 ═══ */
    case 'UPDATE_FIELD': {
      const prev = state.resume
      return pushHistory({
        ...state,
        future: [],
        resume: { ...prev, [action.field]: action.value },
      })
    }

    case 'UPDATE_EXP': {
      const exps = [...state.resume.experiences]
      exps[action.index] = { ...exps[action.index], [action.field]: action.value }
      return pushHistory({
        ...state,
        future: [],
        resume: { ...state.resume, experiences: exps },
      })
    }

    case 'ADD_EXP':
      return pushHistory({
        ...state,
        future: [],
        resume: {
          ...state.resume,
          experiences: [...state.resume.experiences, { type: 'internship', organization: '', role: '', duration: '', desc: '' }],
        },
      })

    case 'REMOVE_EXP': {
      return pushHistory({
        ...state,
        future: [],
        resume: {
          ...state.resume,
          experiences: state.resume.experiences.filter((_, i) => i !== action.index),
        },
      })
    }

    case 'MOVE_EXP': {
      const exps = [...state.resume.experiences]
      const [item] = exps.splice(action.from, 1)
      exps.splice(action.to, 0, item)
      return pushHistory({
        ...state,
        future: [],
        resume: { ...state.resume, experiences: exps },
      })
    }

    /* ═══ 模板 ═══ */
    case 'SET_TEMPLATE':
      return { ...state, future: [], template: action.id }

    /* ═══ 撤销/重做 ═══ */
    case 'UNDO': {
      if (state.past.length === 0) return state
      const past = [...state.past]
      const previous = past.pop()
      return {
        ...state,
        resume: previous.resume,
        template: previous.template,
        past,
        future: [{ resume: state.resume, template: state.template }, ...state.future],
      }
    }

    case 'REDO': {
      if (state.future.length === 0) return state
      const future = [...state.future]
      const next = future.shift()
      return {
        ...state,
        resume: next.resume,
        template: next.template,
        past: [...state.past, { resume: state.resume, template: state.template }],
        future,
      }
    }

    /* ═══ AI 用量 ═══ */
    case 'INCREMENT_AI_USAGE':
      return { ...state, aiUsageCount: state.aiUsageCount + 1 }

    /* ═══ UI ═══ */
    case 'TOGGLE_UI':
      return {
        ...state,
        ui: { ...state.ui, [action.key]: action.value },
      }

    /* ═══ 恢复状态（从localStorage加载） ═══ */
    case 'LOAD_STATE':
      return { ...action.state, past: [], future: [] }

    /* ═══ AI 建议批量应用 ═══ */
    case 'AI_APPLY':
      return pushHistory({
        ...state,
        future: [],
        resume: { ...state.resume, ...action.changes },
      })

    /* ═══ 重置 ═══ */
    case 'RESET':
      return initialState

    default:
      return state
  }
}

// 每次会改变 resume 的操作前，先保存快照到 past
function pushHistory(state) {
  const snapshot = { resume: state.resume, template: state.template }
  const past = [...state.past, snapshot]
  if (past.length > MAX_HISTORY) past.shift()
  return { ...state, past }
}

// ── Context ──
const ResumeContext = createContext(null)

export function ResumeProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, null, loadState)

  // 自动保存到 localStorage（1秒防抖）
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        let storage = null
        try { storage = window.localStorage } catch { return }
        if (!storage) return
        storage.setItem(STORAGE_KEY, JSON.stringify({
          resume: state.resume,
          template: state.template,
          ui: state.ui,
          aiUsageCount: state.aiUsageCount,
        }))
      } catch { /* quota exceeded，忽略 */ }
    }, 1000)
    return () => clearTimeout(timer)
  }, [state.resume, state.template, state.ui])

  // 键盘快捷键
  useEffect(() => {
    const handler = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'z' && !e.shiftKey) {
        e.preventDefault()
        dispatch({ type: 'UNDO' })
      }
      if ((e.ctrlKey || e.metaKey) && (e.key === 'y' || (e.key === 'z' && e.shiftKey))) {
        e.preventDefault()
        dispatch({ type: 'REDO' })
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  return (
    <ResumeContext.Provider value={{ state, dispatch }}>
      {children}
    </ResumeContext.Provider>
  )
}

// ── 消费 Hook ──
export function useResume() {
  const ctx = useContext(ResumeContext)
  if (!ctx) throw new Error('useResume must be used within ResumeProvider')
  return ctx
}
