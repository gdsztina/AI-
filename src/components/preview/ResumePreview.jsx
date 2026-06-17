import { forwardRef } from 'react'
import { useResume } from '../../context/ResumeContext'
import TEMPLATES from '../../data/templates'
import SectionTitle from './SectionTitle'

const ResumePreview = forwardRef(function ResumePreview(props, ref) {
  const { state } = useResume()
  const { resume: data, template: tid } = state
  const t = TEMPLATES[tid] || TEMPLATES.ocean

  const isSerif = t.fontFamily.includes('serif') || t.fontFamily.includes('Song') || t.fontFamily.includes('Noto Serif')
  const fontStack = isSerif
    ? '"Noto Serif SC", "STSong", "SimSun", Georgia, serif'
    : '"PingFang SC", "Microsoft YaHei", "Helvetica Neue", Arial, sans-serif'

  const hasContent = data.summary || data.university || data.experiences.some(e => e.organization || e.company) || data.skills
  const nameDisplay = data.name || '张同学'
  const bodyColor = t.primaryColor === '#000000' || t.primaryColor === '#1a1a1a' || t.primaryColor === '#111111' ? '#3a3a3a' : t.metaColor

  const sections = []
  for (const key of t.sectionOrder) {
    if (key === 'summary' && data.summary) sections.push({ key: 'summary', title: t.sectionLabels?.summary || '自我评价' })
    if (key === 'education' && data.university) sections.push({ key: 'education', title: t.sectionLabels?.education || '教育背景' })
    if (key === 'experience' && data.experiences.some(e => e.organization || e.company)) sections.push({ key: 'experience', title: t.sectionLabels?.experience || '经历' })
    if (key === 'skills' && data.skills) sections.push({ key: 'skills', title: t.sectionLabels?.skills || '专业技能' })
  }

  // ── 联系人信息渲染 ──
  const renderContact = (inline = true) => {
    const items = []
    if (data.phone) items.push(data.phone)
    if (data.email) items.push(data.email)
    if (data.targetJob) items.push(`求职意向：${data.targetJob}`)
    if (!items.length) items.push('138xxxxxxx', 'your@email.com', '求职意向')

    if (inline) {
      return (
        <div style={{ fontSize: '11px', color: t.metaColor, display: 'flex', flexWrap: 'wrap', gap: '0 14px', justifyContent: t.headerLayout === 'centered' ? 'center' : 'flex-start' }}>
          {items.map((item, i) => <span key={i}>{item}</span>)}
        </div>
      )
    }
    // stacked
    return (
      <div style={{ fontSize: '11px', color: t.metaColor, display: 'flex', flexDirection: 'column', gap: '2px' }}>
        {items.map((item, i) => <span key={i}>{item}</span>)}
      </div>
    )
  }

  // ── 空内容 ──
  if (!hasContent) {
    return (
      <div ref={ref} style={{ fontFamily: fontStack, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '500px', color: t.metaColor }}>
        <svg style={{ width: '40px', height: '40px', marginBottom: '12px', opacity: 0.2 }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        <p style={{ fontSize: '13px' }}>在左侧填写信息，这里实时预览</p>
      </div>
    )
  }

  // ── 头像（部分模板有） ──
  const PhotoSlot = t.hasPhotoSlot ? (
    <div style={{
      width: '36px', height: '36px', borderRadius: t.photoShape === 'square' ? '6px' : '50%',
      backgroundColor: t.photoBg || t.accentColor, opacity: 0.15, flexShrink: 0,
    }} />
  ) : null

  // ── 渲染 ──
  return (
    <div ref={ref} style={{ fontFamily: fontStack }}>
      {/* ═══ 头部：heroLeft（深色头部块） ═══ */}
      {t.headerLayout === 'heroLeft' ? (
        <div style={{
          backgroundColor: t.primaryColor, color: '#ffffff',
          margin: '-17mm -19mm 20mm -19mm', padding: '17mm 19mm 14mm 19mm',
        }}>
          <h1 style={{ fontSize: '22px', fontWeight: 700, marginBottom: '6px' }}>{nameDisplay}</h1>
          <div style={{ fontSize: '11px', opacity: 0.85, display: 'flex', flexWrap: 'wrap', gap: '0 16px' }}>
            {[data.phone, data.email, data.targetJob && `求职意向：${data.targetJob}`].filter(Boolean).map((s, i) => <span key={i}>{s}</span>)}
            {!data.phone && !data.email && !data.targetJob && <span>138xxxxxxx | your@email.com | 求职意向</span>}
          </div>
        </div>
      ) : t.headerLayout === 'left' ? (
        /* ═══ 左对齐 + 可选头像 ═══ */
        <div style={{ marginBottom: t.headerGap || '22px', display: 'flex', alignItems: 'center', gap: '14px' }}>
          {PhotoSlot}
          <div>
            <h1 style={{ fontSize: t.headerSize || '22px', fontWeight: 700, color: t.primaryColor, marginBottom: '4px' }}>{nameDisplay}</h1>
            {renderContact(t.contactLayout !== 'stacked')}
          </div>
        </div>
      ) : (
        /* ═══ 居中 ═══ */
        <div style={{ textAlign: 'center', marginBottom: t.headerGap || '24px' }}>
          {PhotoSlot && <div style={{ marginBottom: '10px', display: 'flex', justifyContent: 'center' }}>{PhotoSlot}</div>}
          <h1 style={{ fontSize: t.headerSize || '22px', fontWeight: 700, color: t.primaryColor, marginBottom: '4px' }}>{nameDisplay}</h1>
          {renderContact(t.contactLayout !== 'stacked')}
        </div>
      )}

      {/* ═══ 分区 ═══ */}
      {sections.map((sec, idx) => (
        <div key={sec.key} style={{ marginBottom: idx < sections.length - 1 ? `${t.sectionGap || 18}px` : 0 }}>
          <SectionTitle label={sec.title} t={t} />
          {sec.key === 'summary' && (
            <p style={{ fontSize: '13px', lineHeight: 1.7, color: bodyColor }}>{data.summary}</p>
          )}
          {sec.key === 'education' && (
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <p style={{ fontSize: '13px', fontWeight: 600, color: t.primaryColor }}>{data.university}</p>
                <p style={{ fontSize: '12px', color: t.metaColor, marginTop: '2px' }}>{data.major}{data.gpa ? ` · GPA ${data.gpa}` : ''}</p>
              </div>
              <span style={{ fontSize: '11px', color: t.metaColor, flexShrink: 0, marginLeft: '16px' }}>{data.eduYear}</span>
            </div>
          )}
          {sec.key === 'experience' && data.experiences.filter(e => e.organization || e.company).map((exp, i, arr) => {
            const orgName = exp.organization || exp.company || ''
            const typeLabel = exp.type && exp.type !== 'internship' && exp.type !== 'parttime'
              ? { project: '项目', campus: '校园', competition: '竞赛', other: '' }[exp.type] || ''
              : ''
            return (
            <div key={i} style={{ marginBottom: i < arr.length - 1 ? '14px' : 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <p style={{ fontSize: '13px', fontWeight: 600, color: t.primaryColor }}>
                    {orgName}
                    {typeLabel && <span style={{ fontSize: '10px', fontWeight: 400, color: t.metaColor, marginLeft: '6px' }}>{typeLabel}</span>}
                  </p>
                  <p style={{ fontSize: '12px', color: t.metaColor, marginTop: '2px' }}>{exp.role}</p>
                </div>
                <span style={{ fontSize: '11px', color: t.metaColor, flexShrink: 0, marginLeft: '16px' }}>{exp.duration}</span>
              </div>
              {exp.desc && <p style={{ fontSize: '12px', lineHeight: 1.65, color: bodyColor, marginTop: '6px' }}>{exp.desc}</p>}
            </div>
          )})}
          {sec.key === 'skills' && (() => {
            const items = data.skills.split(/[,，、\s]+/).filter(Boolean)
            if (t.skillDisplay === 'list') return <p style={{ fontSize: '12px', color: bodyColor }}>{items.join('  ·  ')}</p>
            if (t.skillDisplay === 'twoColumn') return <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px 16px' }}>{items.map((s, i) => <div key={i} style={{ fontSize: '12px', color: bodyColor, padding: '3px 0' }}>▸ {s}</div>)}</div>
            return <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>{items.map((s, i) => <span key={i} style={{ fontSize: '11px', padding: '3px 10px', borderRadius: '4px', backgroundColor: t.bgColor === '#ffffff' ? '#f5f5f5' : '#fff', color: t.primaryColor, border: `1px solid ${t.lineColor}` }}>{s}</span>)}</div>
          })()}
        </div>
      ))}
    </div>
  )
})

export default ResumePreview
