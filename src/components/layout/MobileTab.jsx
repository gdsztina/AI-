export default function MobileTab({ activeTab, onTabChange, extraTabs = [] }) {
  const tabs = [
    { key: 'edit', label: '填写' },
    { key: 'preview', label: '预览' },
    ...extraTabs,
  ]

  return (
    <div className="md:hidden flex bg-white border-b border-border shrink-0">
      {tabs.map(t => (
        <button key={t.key} onClick={() => onTabChange(t.key)}
          className={`flex-1 py-3 text-sm font-medium border-b-2 transition-colors ${
            activeTab === t.key
              ? 'border-ink text-ink'
              : 'border-transparent text-ink-tertiary hover:text-ink-secondary'
          }`}>
          {t.label}
        </button>
      ))}
    </div>
  )
}
