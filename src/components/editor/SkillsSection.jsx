import { useResume } from '../../context/ResumeContext'
import FieldBlock from './FieldBlock'
import Textarea from '../common/Textarea'

export default function SkillsSection() {
  const { state, dispatch } = useResume()
  const { resume } = state

  return (
    <FieldBlock title="专业技能" field="skills">
      <label className="block text-xs font-medium text-ink-secondary mb-1">按熟练度从高到低排列，不超过 8 项</label>
      <Textarea
        rows={2}
        placeholder="React · TypeScript · Python · SQL · Git · Figma"
        value={resume.skills}
        onChange={e => dispatch({ type: 'UPDATE_FIELD', field: 'skills', value: e.target.value })}
      />
    </FieldBlock>
  )
}
