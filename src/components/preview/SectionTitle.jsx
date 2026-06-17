export default function SectionTitle({ label, t }) {
  const titleColor = t.primaryColor === '#000000' ? '#222' : t.primaryColor

  switch (t.sectionTitleStyle) {
    case 'capsOnly':
      return <h3 style={{ fontSize: '11px', fontWeight: 700, color: titleColor, textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '7px' }}>{label}</h3>
    case 'barLeft':
      return <h3 style={{ fontSize: '13px', fontWeight: 700, color: t.primaryColor, paddingLeft: '10px', borderLeft: `3px solid ${t.accentColor}`, marginBottom: '7px' }}>{label}</h3>
    case 'filled':
      return <h3 style={{ fontSize: '12px', fontWeight: 700, color: '#fff', backgroundColor: t.primaryColor, padding: '4px 10px', marginBottom: '7px', display: 'inline-block' }}>{label}</h3>
    case 'doubleLine':
      return <div style={{ marginBottom: '7px' }}><h3 style={{ fontSize: '13px', fontWeight: 700, color: t.primaryColor, marginBottom: '3px' }}>{label}</h3><div style={{ height: '1px', backgroundColor: t.lineColor }} /><div style={{ height: '3px', backgroundColor: t.accentColor, width: '32px', marginTop: '2px' }} /></div>
    default:
      return <div style={{ marginBottom: '7px' }}><h3 style={{ fontSize: '13px', fontWeight: 700, color: t.primaryColor, marginBottom: '3px' }}>{label}</h3><div style={{ height: '1.5px', backgroundColor: t.lineColor }} /></div>
  }
}
