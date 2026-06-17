import BasicInfoSection from './BasicInfoSection'
import SummarySection from './SummarySection'
import EducationSection from './EducationSection'
import ExperienceSection from './ExperienceSection'
import SkillsSection from './SkillsSection'

export default function EditorPanel() {
  return (
    <div className="p-5 space-y-7 pb-24">
      {/* 引导条 */}
      <div className="flex items-start gap-2 px-3 py-2.5 bg-blue-50/50 border border-blue-100 rounded-lg text-xs text-ink-secondary leading-relaxed">
        <span className="mt-0.5 shrink-0">💡</span>
        <div>
          <p><strong>从上到下填写</strong>，右侧实时预览效果。</p>
          <p className="mt-1">每个栏位右上角有 <strong>💡 写作提示</strong>——HR 想看到什么，多数人怎么写错的。</p>
          <p>经历描述旁的 <strong>✨ AI 改写</strong> 会自动优化表达。<strong>⋮⋮ 拖拽</strong> 可调整经历顺序。</p>
        </div>
      </div>

      <BasicInfoSection />
      <SummarySection />
      <EducationSection />
      <ExperienceSection />
      <SkillsSection />
    </div>
  )
}
