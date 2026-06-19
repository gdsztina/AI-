/**
 * 简历模板 · 12 套 × 4 系列
 *
 * 每套模板为一种人设计——不同的布局策略、配色、字体、信息层级。
 *
 * 四大系列：
 *   简约系 — 少即是多，靠留白和排版说话
 *   专业系 — 稳重可信，传统行业的默认选择
 *   现代系 — 设计感强，技术和创意行业首选
 *   个性系 — 一眼记住，需要脱颖而出的岗位
 */

const TEMPLATES = {
  /* ═══════════════════════════════════════════
     简约系 · 极简主义
     特点：大量留白、细线分隔、无装饰
     ═══════════════════════════════════════════ */

  // ── 1. 素白 ──────────────────────────
  air: {
    id: 'air',
    name: '素白',
    isFree: true,
    family: '简约系',
    description: '极简白底 + 细灰线，信息自己会说话',
    forWho: '不想让设计抢内容风头的人 / 学术 / 公务员',

    headerLayout: 'centered',
    contactLayout: 'inline',
    sectionTitleStyle: 'underline',
    skillDisplay: 'list',
    sectionOrder: ['summary', 'experience', 'education', 'skills'],
    hasPhotoSlot: false,

    primaryColor: '#1a1a1a',
    accentColor: '#6b6b6b',
    metaColor: '#737373',
    lineColor: '#e0e0e0',
    bgColor: '#ffffff',
    fontFamily: "'PingFang SC', 'Microsoft YaHei', -apple-system, sans-serif",
    headerSize: '20px',
    sectionGap: 18,
  },

  // ── 2. 岩灰 ──────────────────────────
  stone: {
    id: 'stone',
    name: '岩灰',
    family: '简约系',
    description: '暖灰底色 + 左对齐，平静可靠',
    forWho: '产品经理 / 运营 / 行政 / 追求低调的人',

    headerLayout: 'left',
    contactLayout: 'stacked',
    sectionTitleStyle: 'barLeft',
    skillDisplay: 'tags',
    sectionOrder: ['summary', 'experience', 'education', 'skills'],
    hasPhotoSlot: false,

    primaryColor: '#2d2d2d',
    accentColor: '#78716c',
    metaColor: '#8c8c8c',
    lineColor: '#e7e5e4',
    bgColor: '#fafaf9',
    fontFamily: "'PingFang SC', 'Microsoft YaHei', -apple-system, sans-serif",
    headerSize: '20px',
    sectionGap: 16,
  },

  // ── 3. 亚麻 ──────────────────────────
  linen: {
    id: 'linen',
    name: '亚麻',
    family: '简约系',
    description: '暖白底色 + 浅棕文字，像一本好书的排版',
    forWho: '教育 / 写作 / 编辑 / 内容创作者',

    headerLayout: 'centered',
    contactLayout: 'inline',
    sectionTitleStyle: 'capsOnly',
    skillDisplay: 'list',
    sectionOrder: ['summary', 'education', 'experience', 'skills'],
    hasPhotoSlot: false,

    primaryColor: '#3d322b',
    accentColor: '#8b7355',
    metaColor: '#8c8078',
    lineColor: '#dcd5ce',
    bgColor: '#fdfbf8',
    fontFamily: "'Noto Serif SC', 'STSong', Georgia, serif",
    headerSize: '22px',
    sectionGap: 22,
  },

  /* ═══════════════════════════════════════════
     专业系 · 稳重可靠
     特点：传统结构、深色主调、权威感
     ═══════════════════════════════════════════ */

  // ── 4. 墨蓝 ──────────────────────────
  navy: {
    id: 'navy',
    name: '墨蓝',
    isFree: true,
    family: '专业系',
    description: '深靛蓝 + 暖金点缀，投行的默认皮肤',
    forWho: '金融 / 银行 / 咨询 / 律师 / 四大',

    headerLayout: 'centered',
    contactLayout: 'inline',
    sectionTitleStyle: 'underline',
    skillDisplay: 'tags',
    sectionOrder: ['summary', 'education', 'experience', 'skills'],
    hasPhotoSlot: false,

    primaryColor: '#1a1f36',
    accentColor: '#b8944b',
    metaColor: '#5a6070',
    lineColor: '#d0d4dc',
    bgColor: '#ffffff',
    fontFamily: "'Noto Serif SC', 'STSong', Georgia, serif",
    headerSize: '22px',
    sectionGap: 22,
  },

  // ── 5. 橡木 ──────────────────────────
  oak: {
    id: 'oak',
    name: '橡木',
    family: '专业系',
    description: '深棕 + 米白底，温暖但有分量',
    forWho: '人力资源 / 教育培训 / NGO / 医疗',

    headerLayout: 'centered',
    contactLayout: 'stacked',
    sectionTitleStyle: 'doubleLine',
    skillDisplay: 'tags',
    sectionOrder: ['summary', 'education', 'experience', 'skills'],
    hasPhotoSlot: true,
    photoShape: 'square',

    primaryColor: '#3d2e23',
    accentColor: '#8b6914',
    metaColor: '#7a7268',
    lineColor: '#d9d3ca',
    bgColor: '#fdfaf5',
    photoBg: '#e8ddd0',
    fontFamily: "'PingFang SC', 'Microsoft YaHei', -apple-system, sans-serif",
    headerSize: '21px',
    sectionGap: 20,
  },

  // ── 6. 信笺 ──────────────────────────
  letter: {
    id: 'letter',
    name: '信笺',
    family: '专业系',
    description: '传统信纸布局 + 衬线体，像一封认真写的信',
    forWho: '政府 / 事业单位 / 国企 / 研究机构',

    headerLayout: 'left',
    contactLayout: 'inline',
    sectionTitleStyle: 'capsOnly',
    skillDisplay: 'list',
    sectionOrder: ['summary', 'education', 'experience', 'skills'],
    hasPhotoSlot: true,
    photoShape: 'square',

    primaryColor: '#1c1c1c',
    accentColor: '#505050',
    metaColor: '#666666',
    lineColor: '#cccccc',
    bgColor: '#ffffff',
    photoBg: '#e8e8e8',
    fontFamily: "'Noto Serif SC', 'STSong', Georgia, serif",
    headerSize: '20px',
    sectionGap: 16,
  },

  /* ═══════════════════════════════════════
     现代系 · 设计驱动
     特点：大胆配色、醒目布局、一眼记住
     ═══════════════════════════════════════ */

  // ── 7. 深海 ──────────────────────────
  ocean: {
    id: 'ocean',
    name: '深海',
    isFree: true,
    family: '现代系',
    description: '深蓝 + 亮青点缀，技术岗标准答案',
    forWho: '软件开发 / 数据科学 / DevOps / 技术岗',

    headerLayout: 'left',
    contactLayout: 'inline',
    sectionTitleStyle: 'barLeft',
    skillDisplay: 'tags',
    sectionOrder: ['experience', 'skills', 'education', 'summary'],
    hasPhotoSlot: false,

    primaryColor: '#0b2b44',
    accentColor: '#0ea5a0',
    metaColor: '#5a768c',
    lineColor: '#c5d5e0',
    bgColor: '#ffffff',
    fontFamily: "'Inter', 'SF Pro Display', -apple-system, 'PingFang SC', 'Microsoft YaHei', sans-serif",
    headerSize: '22px',
    sectionGap: 15,
  },

  // ── 8. 乌金 ──────────────────────────
  onyx: {
    id: 'onyx',
    name: '乌金',
    family: '现代系',
    description: '纯黑头部块 + 暗金标题，看起来就很贵',
    forWho: '市场 / 销售 / BD / 管理 / 创业',

    headerLayout: 'heroLeft',
    contactLayout: 'inline',
    sectionTitleStyle: 'filled',
    skillDisplay: 'twoColumn',
    sectionOrder: ['summary', 'experience', 'skills', 'education'],
    hasPhotoSlot: false,

    primaryColor: '#111111',
    accentColor: '#c8a45a',
    metaColor: '#999999',
    lineColor: '#d4d4d4',
    bgColor: '#ffffff',
    fontFamily: "'PingFang SC', 'Microsoft YaHei', 'Helvetica Neue', sans-serif",
    headerSize: '24px',
    sectionGap: 16,
  },

  // ── 9. 珊瑚 ──────────────────────────
  coral: {
    id: 'coral',
    name: '珊瑚',
    family: '现代系',
    description: '暖橘点缀 + 圆润头像位，活力但不幼稚',
    forWho: '应届生 / 校招 / 实习 / 社招新人',

    headerLayout: 'centered',
    contactLayout: 'inline',
    sectionTitleStyle: 'underline',
    skillDisplay: 'tags',
    sectionOrder: ['education', 'experience', 'skills', 'summary'],
    hasPhotoSlot: true,
    photoShape: 'circle',

    primaryColor: '#1e293b',
    accentColor: '#e8734a',
    metaColor: '#7a8a9a',
    lineColor: '#dde3ea',
    bgColor: '#ffffff',
    photoBg: '#fef3ee',
    fontFamily: "'PingFang SC', 'Microsoft YaHei', -apple-system, sans-serif",
    headerSize: '21px',
    sectionGap: 17,
  },

  /* ═══════════════════════════════════════════
     个性系 · 一眼记住
     特点：非常规配色、独特字体、有风险但回报高
     ═══════════════════════════════════════════ */

  // ── 10. 勃艮第 ────────────────────────
  wine: {
    id: 'wine',
    name: '勃艮第',
    isFree: true,
    family: '个性系',
    description: '深酒红 + 铜色细节，优雅不张扬',
    forWho: '设计 / 品牌 / 时尚 / 艺术 / 策展',

    headerLayout: 'centered',
    contactLayout: 'stacked',
    sectionTitleStyle: 'doubleLine',
    skillDisplay: 'tags',
    sectionOrder: ['summary', 'experience', 'education', 'skills'],
    hasPhotoSlot: false,

    primaryColor: '#4a1e2b',
    accentColor: '#b8675a',
    metaColor: '#8c7e7a',
    lineColor: '#dcd5d2',
    bgColor: '#fefcf9',
    fontFamily: "'Noto Serif SC', 'STSong', Georgia, serif",
    headerSize: '24px',
    sectionGap: 26,
  },

  // ── 11. 墨绿 ──────────────────────────
  forest: {
    id: 'forest',
    name: '墨绿',
    family: '个性系',
    description: '深绿 + 铜色点缀，沉稳但有性格',
    forWho: '建筑 / 环境 / 可持续 / 农业科技',

    headerLayout: 'left',
    contactLayout: 'inline',
    sectionTitleStyle: 'barLeft',
    skillDisplay: 'twoColumn',
    sectionOrder: ['experience', 'skills', 'education', 'summary'],
    hasPhotoSlot: false,

    primaryColor: '#1a2f1d',
    accentColor: '#8b7355',
    metaColor: '#6b7a6e',
    lineColor: '#c8d4ca',
    bgColor: '#fafcfa',
    fontFamily: "'PingFang SC', 'Microsoft YaHei', -apple-system, sans-serif",
    headerSize: '22px',
    sectionGap: 18,
  },

  // ── 12. 暗紫 ──────────────────────────
  violet: {
    id: 'violet',
    name: '暗紫',
    family: '个性系',
    description: '深紫 + 银灰，站出来但不喊出来',
    forWho: '游戏 / 娱乐 / Web3 / 创意科技 / 自由职业',

    headerLayout: 'heroLeft',
    contactLayout: 'inline',
    sectionTitleStyle: 'filled',
    skillDisplay: 'tags',
    sectionOrder: ['summary', 'skills', 'experience', 'education'],
    hasPhotoSlot: true,
    photoShape: 'circle',

    primaryColor: '#2d1b4e',
    accentColor: '#a0a0b8',
    metaColor: '#8c8ca0',
    lineColor: '#d4d0e0',
    bgColor: '#ffffff',
    photoBg: '#f0ecf8',
    fontFamily: "'PingFang SC', 'Microsoft YaHei', 'Helvetica Neue', sans-serif",
    headerSize: '24px',
    sectionGap: 16,
  },
}

export default TEMPLATES

export function getTemplateList() {
  return Object.values(TEMPLATES).map(t => ({
    id: t.id,
    name: t.name,
    family: t.family,
    description: t.description,
    forWho: t.forWho,
    primaryColor: t.primaryColor,
    accentColor: t.accentColor,
    bgColor: t.bgColor,
  }))
}
