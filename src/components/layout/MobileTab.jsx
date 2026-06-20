export default function MobileTab({ activeTab, onTabChange, extraTabs = [] }) {
  const tabs = [
    { key: 'edit', label: '填写' },
    { key: 'preview', label: '预览' },
    ...extraTabs,
  ]

  return (
    <div className="md:hidden flex bg-white border-b border-border shrink-0">
      {tabs.map(t => {
        const isAi = t.key === 'ai'
        return (
        <button key={t.key} onClick={() => onTabChange(t.key)}
          className={`flex-1 py-3 text-sm font-medium border-b-2 transition-colors relative ${
            activeTab === t.key
              ? 'border-ink text-ink'
              : 'border-transparent text-ink-tertiary hover:text-ink-secondary'
          }`}>
          {isAi ? <span>🤖 {t.label}</span> : t.label}
          {isAi && activeTab !== t.key && (
            <span className="absolute top-2 right-1/3 w-1.5 h-1.5 bg-accent rounded-full" />
          )}
        </button>
        )
      })}
    </div>
  )
}
