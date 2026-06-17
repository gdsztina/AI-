import { useResume } from '../../context/ResumeContext'
import FieldBlock from './FieldBlock'
import Textarea from '../common/Textarea'
import AiSummaryGen from '../ai/AiSummaryGen'

export default function SummarySection() {
  const { state, dispatch } = useResume()
  const { resume } = state

  const update = (value) => dispatch({ type: 'UPDATE_FIELD', field: 'summary', value })

  return (
    <FieldBlock title="自我评价" field="summary">
      <Textarea
        rows={4}
        placeholder="计算机科学与技术专业应届毕业生，熟悉 React 全栈开发，独立完成过 2 个上线项目。希望在前端工程化方向深入发展。"
        value={resume.summary}
        onChange={e => update(e.target.value)}
      />
      <div className="flex justify-between items-center mt-1.5">
        <div className="flex items-center gap-2">
          <span className={`text-xs ${resume.summary.length > 200 ? 'text-red-400' : 'text-neutral-400'}`}>
            {resume.summary.length} 字
          </span>
          <span className="text-xs text-neutral-300">|</span>
          <span className="text-xs text-neutral-400">建议 60-200 字</span>
        </div>
        <AiSummaryGen />
      </div>
    </FieldBlock>
  )
}
