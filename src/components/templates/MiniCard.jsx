export default function MiniCard({ t }) {
  return (
    <div className="rounded p-1.5" style={{ backgroundColor: t.bgColor, border: `1px solid ${t.lineColor || '#e5e5e5'}` }}>
      <div className="rounded-sm mb-0.5" style={{ height: '4px', width: '55%', backgroundColor: t.primaryColor, opacity: 0.8 }} />
      <div className="rounded-sm mb-1" style={{ height: '2px', width: '35%', backgroundColor: t.accentColor, opacity: 0.4 }} />
      <div className="flex gap-0.5">
        <div className="rounded-sm flex-1" style={{ height: '1.5px', backgroundColor: t.accentColor, opacity: 0.2 }} />
        <div className="rounded-sm flex-1" style={{ height: '1.5px', backgroundColor: t.accentColor, opacity: 0.2 }} />
      </div>
    </div>
  )
}
