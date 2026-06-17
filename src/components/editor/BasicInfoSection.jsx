import { useResume } from '../../context/ResumeContext'
import FieldBlock from './FieldBlock'
import Input from '../common/Input'

export default function BasicInfoSection() {
  const { state, dispatch } = useResume()
  const { resume } = state

  const update = (field, value) => dispatch({ type: 'UPDATE_FIELD', field, value })

  return (
    <FieldBlock title="基本信息" field="basic">
      <div className="grid grid-cols-2 gap-2.5">
        <Input placeholder="姓名" value={resume.name} onChange={e => update('name', e.target.value)} />
        <Input placeholder="手机" value={resume.phone} onChange={e => update('phone', e.target.value)} />
        <Input
          className="col-span-2"
          placeholder="邮箱（如 zhangxx@outlook.com）"
          value={resume.email}
          onChange={e => update('email', e.target.value)}
        />
        <Input placeholder="求职意向（如 前端开发）" value={resume.targetJob} onChange={e => update('targetJob', e.target.value)} />
        <Input placeholder="目标公司（选填）" value={resume.targetCompany} onChange={e => update('targetCompany', e.target.value)} />
      </div>
    </FieldBlock>
  )
}
