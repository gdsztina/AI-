import { useRef } from 'react'
import { useResume } from '../../context/ResumeContext'
import FieldBlock from './FieldBlock'
import Input from '../common/Input'
import Textarea from '../common/Textarea'
import AiRewriteButton from '../ai/AiRewriteButton'

/* ═══════════════════════════════════════════
   经历类型定义
   不同类型对应不同的标签和占位文字
   ═══════════════════════════════════════════ */

const EXP_TYPES = {
  internship: {
    label: '实习',
    orgLabel: '公司名称',
    orgPlaceholder: '如：字节跳动',
    roleLabel: '实习岗位',
    rolePlaceholder: '如：前端开发实习生',
  },
  project: {
    label: '项目',
    orgLabel: '项目名称',
    orgPlaceholder: '如：校园二手交易小程序',
    roleLabel: '你的角色',
    rolePlaceholder: '如：前端开发 · 项目发起人',
  },
  campus: {
    label: '校园',
    orgLabel: '组织 / 社团',
    orgPlaceholder: '如：校学生会外联部',
    roleLabel: '你的角色',
    rolePlaceholder: '如：外联部副部长',
  },
  parttime: {
    label: '兼职',
    orgLabel: '工作地点',
    orgPlaceholder: '如：XX 奶茶店',
    roleLabel: '岗位',
    rolePlaceholder: '如：店员',
  },
  competition: {
    label: '竞赛',
    orgLabel: '竞赛名称',
    orgPlaceholder: '如：全国大学生数学建模竞赛',
    roleLabel: '奖项 / 名次',
    rolePlaceholder: '如：省一等奖 · 队长',
  },
  other: {
    label: '其他',
    orgLabel: '名称',
    orgPlaceholder: '组织 / 项目 / 活动名称',
    roleLabel: '你的角色',
    rolePlaceholder: '你在其中做了什么',
  },
}

export default function ExperienceSection() {
  const { state, dispatch } = useResume()
  const { experiences } = state.resume
  const dragIndex = useRef(null)

  const updateExp = (i, field, value) => dispatch({ type: 'UPDATE_EXP', index: i, field, value })
  const addExp = () => dispatch({ type: 'ADD_EXP' })
  const removeExp = (i) => dispatch({ type: 'REMOVE_EXP', index: i })

  const handleDragStart = (e, i) => { dragIndex.current = i; e.currentTarget.classList.add('opacity-40') }
  const handleDragEnd = (e) => { e.currentTarget.classList.remove('opacity-40') }
  const handleDragOver = (e) => { e.preventDefault() }
  const handleDrop = (e, toIndex) => {
    e.preventDefault()
    if (dragIndex.current != null && dragIndex.current !== toIndex) {
      dispatch({ type: 'MOVE_EXP', from: dragIndex.current, to: toIndex })
    }
    dragIndex.current = null
  }

  return (
    <FieldBlock title="经历" field="experience">
      {/* 引导提示 */}
      <div className="mb-3 p-2.5 bg-blue-50/50 border border-blue-100/50 rounded-lg text-xs text-ink-secondary leading-relaxed">
        没有工作经历？<strong className="text-ink">项目、校园活动、竞赛、兼职</strong>都可以写。
        HR 看的是你做了什么、怎么做、结果如何——不在乎经历的类型标签。
      </div>

      {experiences.map((exp, i) => {
        const t = EXP_TYPES[exp.type] || EXP_TYPES.other
        return (
          <div key={i}
            onDragOver={handleDragOver} onDrop={e => handleDrop(e, i)}
            className="group border border-border rounded-xl p-4 mb-3 bg-white hover:border-neutral-300 transition-colors">

            {/* 顶部：类型选择 + 拖拽 + 删除 */}
            <div className="flex justify-between items-center mb-3">
              <div className="flex items-center gap-2">
                {/* 桌面端：拖拽手柄 */}
                <span
                  draggable
                  onDragStart={e => handleDragStart(e, i)} onDragEnd={handleDragEnd}
                  className="hidden md:block group/drag text-ink-tertiary/40 cursor-grab active:cursor-grabbing hover:text-ink-tertiary transition-colors p-0.5 relative" title="拖拽排序">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M7 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM13 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM7 8a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM13 8a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM7 14a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM13 14a2 2 0 1 0 0 4 2 2 0 0 0 0-4z" />
                  </svg>
                  <span className="absolute -top-7 left-1/2 -translate-x-1/2 bg-ink text-white text-[10px] px-2 py-1 rounded whitespace-nowrap opacity-0 group-hover/drag:opacity-100 transition-opacity pointer-events-none">
                    拖拽排序
                  </span>
                </span>

                {/* 手机端：上下移动按钮 */}
                <div className="flex flex-col md:hidden gap-px">
                  <button onClick={() => { if (i > 0) dispatch({ type: 'MOVE_EXP', from: i, to: i - 1 }) }}
                    disabled={i === 0}
                    className="text-ink-tertiary disabled:opacity-20 hover:text-ink p-0.5 leading-none transition-colors">
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" /></svg>
                  </button>
                  <button onClick={() => { if (i < experiences.length - 1) dispatch({ type: 'MOVE_EXP', from: i, to: i + 1 }) }}
                    disabled={i === experiences.length - 1}
                    className="text-ink-tertiary disabled:opacity-20 hover:text-ink p-0.5 leading-none transition-colors">
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                  </button>
                </div>

                {/* 桌面端：类型选择按钮组 */}
                <div className="hidden md:flex items-center gap-0.5 bg-neutral-100 rounded-lg p-0.5">
                  {Object.entries(EXP_TYPES).map(([key, val]) => (
                    <button key={key}
                      onClick={() => updateExp(i, 'type', key)}
                      className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors ${
                        exp.type === key
                          ? 'bg-white text-ink shadow-sm'
                          : 'text-ink-tertiary hover:text-ink-secondary'
                      }`}>
                      {val.label}
                    </button>
                  ))}
                </div>

                {/* 手机端：类型选择下拉 */}
                <select value={exp.type || 'internship'}
                  onChange={e => updateExp(i, 'type', e.target.value)}
                  className="md:hidden text-xs px-2 py-1 rounded-lg border border-border bg-white text-ink font-medium focus:outline-none focus:border-ink">
                  {Object.entries(EXP_TYPES).map(([key, val]) => (
                    <option key={key} value={key}>{val.label}</option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-2">
                {exp.desc && <AiRewriteButton originalText={exp.desc} expIndex={i} />}
                {(experiences.length > 1 || exp.organization || exp.role || exp.desc) && (
                  <button onClick={() => removeExp(i)} className="text-xs text-red-500 hover:text-red-700 transition-colors">删除</button>
                )}
              </div>
            </div>

            {/* 表单 */}
            <div className="space-y-2.5">
              <div>
                <label className="block text-xs font-medium text-ink-secondary mb-1">{t.orgLabel}</label>
                <Input placeholder={t.orgPlaceholder} value={exp.organization || ''}
                  onChange={e => updateExp(i, 'organization', e.target.value)} />
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-medium text-ink-secondary mb-1">{t.roleLabel}</label>
                  <Input placeholder={t.rolePlaceholder} value={exp.role || ''}
                    onChange={e => updateExp(i, 'role', e.target.value)} />
                </div>
                <div>
                  <label className="block text-xs font-medium text-ink-secondary mb-1">时间段</label>
                  <Input placeholder="如：2024.06 - 09" value={exp.duration || ''}
                    onChange={e => updateExp(i, 'duration', e.target.value)} />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-ink-secondary mb-1">具体做了什么、结果如何</label>
                <Textarea rows={3}
                  placeholder="你做了什么 + 结果是什么。&#10;例：独立完成前端页面开发，上线后日均访问 2000+。"
                  value={exp.desc || ''}
                  onChange={e => updateExp(i, 'desc', e.target.value)} />
              </div>
            </div>
          </div>
        )
      })}

      <button onClick={addExp}
        className="w-full py-2.5 border-2 border-dashed border-border rounded-lg text-sm text-ink-tertiary hover:border-neutral-400 hover:text-ink-secondary transition-colors font-medium">
        + 添加一段经历
      </button>
    </FieldBlock>
  )
}
