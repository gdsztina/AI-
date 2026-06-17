import { useResume } from '../../context/ResumeContext'
import FieldBlock from './FieldBlock'
import Input from '../common/Input'

function Label({ children }) {
  return <label className="block text-xs font-medium text-ink-secondary mb-1">{children}</label>
}

export default function EducationSection() {
  const { state, dispatch } = useResume()
  const { resume } = state
  const update = (field, value) => dispatch({ type: 'UPDATE_FIELD', field, value })

  return (
    <FieldBlock title="教育背景" field="education">
      <div className="grid grid-cols-2 gap-3">
        <div className="col-span-2"><Label>学校</Label><Input placeholder="如：北京大学" value={resume.university} onChange={e => update('university', e.target.value)} /></div>
        <div><Label>专业</Label><Input placeholder="如：计算机科学与技术" value={resume.major} onChange={e => update('major', e.target.value)} /></div>
        <div><Label>在读时间</Label><Input placeholder="如：2023 - 2027" value={resume.eduYear} onChange={e => update('eduYear', e.target.value)} /></div>
        <div className="col-span-2"><Label>GPA（选填，3.5 以上再写）</Label><Input placeholder="如：3.8 / 4.0" value={resume.gpa} onChange={e => update('gpa', e.target.value)} /></div>
      </div>
    </FieldBlock>
  )
}
