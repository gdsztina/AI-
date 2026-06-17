import { useResume } from '../../context/ResumeContext'
import FieldBlock from './FieldBlock'
import Textarea from '../common/Textarea'
import AiSummaryGen from '../ai/AiSummaryGen'

export default function SummarySection() {
  const { state, dispatch } = useResume()
  const { resume } = state

  return (
    <FieldBlock title="自我评价" field="summary">
      <label className="block text-xs font-medium text-ink-secondary mb-1">用 2-3 句话介绍自己</label>
      <Textarea
        rows={4}
        placeholder="计算机专业应届毕业生，独立完成 2 个 React 全栈项目。熟悉 TypeScript，希望在前端方向深入发展。"
        value={resume.summary}
        onChange={e => dispatch({ type: 'UPDATE_FIELD', field: 'summary', value: e.target.value })}
      />
      <div className="flex justify-between items-center mt-1.5">
        <div className="flex items-center gap-2">
          <span className={`text-xs ${resume.summary.length > 200 ? 'text-red-400' : 'text-ink-tertiary'}`}>
            {resume.summary.length} 字
          </span>
          <span className="text-xs text-ink-tertiary">建议 60-200 字</span>
        </div>
        <AiSummaryGen />
      </div>
    </FieldBlock>
  )
}
