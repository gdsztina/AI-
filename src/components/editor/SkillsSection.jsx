import { useResume } from '../../context/ResumeContext'
import FieldBlock from './FieldBlock'
import Textarea from '../common/Textarea'

export default function SkillsSection() {
  const { state, dispatch } = useResume()
  const { resume } = state

  const update = (value) => dispatch({ type: 'UPDATE_FIELD', field: 'skills', value })

  return (
    <FieldBlock title="专业技能" field="skills">
      <Textarea
        rows={2}
        placeholder="Python · SQL · React · TypeScript · Git · Figma（按熟练度排序，不超过8项）"
        value={resume.skills}
        onChange={e => update(e.target.value)}
      />
    </FieldBlock>
  )
}
