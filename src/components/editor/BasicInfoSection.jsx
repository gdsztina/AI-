import { useResume } from '../../context/ResumeContext'
import FieldBlock from './FieldBlock'
import Input from '../common/Input'

function Label({ children }) {
  return <label className="block text-xs font-medium text-ink-secondary mb-1">{children}</label>
}

export default function BasicInfoSection() {
  const { state, dispatch } = useResume()
  const { resume } = state
  const update = (field, value) => dispatch({ type: 'UPDATE_FIELD', field, value })

  return (
    <FieldBlock title="基本信息" field="basic">
      <div className="grid grid-cols-2 gap-3">
        <div><Label>姓名</Label><Input placeholder="张同学" value={resume.name} onChange={e => update('name', e.target.value)} /></div>
        <div><Label>手机</Label><Input placeholder="138xxxxxxx" value={resume.phone} onChange={e => update('phone', e.target.value)} /></div>
        <div className="col-span-2"><Label>邮箱</Label><Input placeholder="zhangsan@outlook.com" value={resume.email} onChange={e => update('email', e.target.value)} /></div>
        <div><Label>求职意向</Label><Input placeholder="如：前端开发工程师" value={resume.targetJob} onChange={e => update('targetJob', e.target.value)} /></div>
        <div><Label>目标公司（选填）</Label><Input placeholder="如：字节跳动" value={resume.targetCompany} onChange={e => update('targetCompany', e.target.value)} /></div>
      </div>
    </FieldBlock>
  )
}
