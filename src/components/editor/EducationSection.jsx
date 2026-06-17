import { useResume } from '../../context/ResumeContext'
import FieldBlock from './FieldBlock'
import Input from '../common/Input'

export default function EducationSection() {
  const { state, dispatch } = useResume()
  const { resume } = state

  const update = (field, value) => dispatch({ type: 'UPDATE_FIELD', field, value })

  return (
    <FieldBlock title="教育背景" field="education">
      <div className="grid grid-cols-2 gap-2.5">
        <Input
          className="col-span-2"
          placeholder="学校"
          value={resume.university}
          onChange={e => update('university', e.target.value)}
        />
        <Input placeholder="专业" value={resume.major} onChange={e => update('major', e.target.value)} />
        <Input placeholder="在读时间（如 2023-2027）" value={resume.eduYear} onChange={e => update('eduYear', e.target.value)} />
        <Input placeholder="GPA（选填，3.5+再写）" value={resume.gpa} onChange={e => update('gpa', e.target.value)} />
      </div>
    </FieldBlock>
  )
}
