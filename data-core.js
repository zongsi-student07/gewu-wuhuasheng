/* 格物计划 · 物化生高考学习台
 * 站点元信息与三科基础数据
 * 内容基于用户提供的《高中九科知识点》资料重新编排，仅作学习参考。
 */

const SITE_META = {
  name: '格物计划',
  english: 'GEWU PROJECT',
  tagline: '物化生 + 语数英 · 高考学习台',
  description: '为选择「物化生」的高中生准备的六科学习台：可按高一、高二、高三切换学段，六科知识库、章节对应练习、错题按单元整理、72篇必背古诗文阅读库、回忆卡、公式速查和复习计划。',
  sourceCount: 30,
  sourcePages: 2402,
  subjectCount: 6,
  library: {
    subjects: 9,
    files: 36,
    pages: 2480,
    focusSubjects: 6,
    focusFiles: 30,
    focusPages: 2402,
    duplicateFiles: 1,
  },
  version: '2.7.0',
  updated: '2026-12-31',
  repo: 'gewu-wuhuasheng',
  repoOwner: 'zongsi-student07',
  siteUrl: 'https://zongsi-student07.github.io/gewu-wuhuasheng/',
};

/* 学段：首次进入必须选择；学段会保存在本机浏览器中。
 * 选择高二时包含高一内容，选择高三时包含全量复习内容。 */
const STAGES = [
  {
    key: 'g1', label: '高一', order: '01', en: 'GRADE 10',
    headline: '先把地基打稳',
    detail: '显示高一内容，按必修与基础专题展开。',
  },
  {
    key: 'g2', label: '高二', order: '02', en: 'GRADE 11',
    headline: '同步推进，也回看高一',
    detail: '显示高一 + 高二内容，适合同步学习与阶段复习。',
  },
  {
    key: 'g3', label: '高三', order: '03', en: 'GRADE 12',
    headline: '全量复习，进入综合冲刺',
    detail: '显示高一、高二、高三全部内容，按高考复习节奏使用。',
  },
];

const STAGE_KEYS = STAGES.map((stage) => stage.key);

const SUBJECTS = {
  physics: {
    key: 'physics',
    name: '物理',
    en: 'PHYSICS',
    char: '物',
    code: 'P',
    order: '01',
    color: '#3156d8',
    soft: '#e8ecff',
    deep: '#1f3aa8',
    headline: '读懂过程，再谈公式',
    blurb: '从受力分析到能量守恒，把物理题拆成可判断的步骤。',
    tags: ['力学', '电磁学', '热光原'],
    modules: 7,
  },
  chemistry: {
    key: 'chemistry',
    name: '化学',
    en: 'CHEMISTRY',
    char: '化',
    code: 'C',
    order: '02',
    color: '#d9741f',
    soft: '#fcebdc',
    deep: '#a9530e',
    headline: '从微粒到反应，建立守恒观',
    blurb: '把性质、方程式和实验现象，串成一条反应链。',
    tags: ['物质', '反应原理', '实验'],
    modules: 7,
  },
  biology: {
    key: 'biology',
    name: '生物',
    en: 'BIOLOGY',
    char: '生',
    code: 'B',
    order: '03',
    color: '#1f855d',
    soft: '#e2f3ea',
    deep: '#146646',
    headline: '看见结构，也看见逻辑',
    blurb: '从细胞到生态系统，把零散知识放回生命的过程中。',
    tags: ['细胞', '遗传', '稳态与环境'],
    modules: 7,
  },
  math: {
    key: 'math',
    name: '数学',
    en: 'MATH',
    char: '数',
    code: 'M',
    order: '04',
    color: '#6d4bd8',
    soft: '#eee8ff',
    deep: '#4930a8',
    headline: '把条件翻译成关系',
    blurb: '函数、三角、数列、几何与概率，用同一套“条件—模型—运算”流程处理。',
    tags: ['函数', '几何与代数', '概率统计'],
    modules: 8,
  },
  chinese: {
    key: 'chinese',
    name: '语文',
    en: 'CHINESE',
    char: '语',
    code: 'Z',
    order: '05',
    color: '#b3453f',
    soft: '#fbe9e6',
    deep: '#8a2c27',
    headline: '读懂文本，也读懂设问',
    blurb: '古诗文、阅读、语用与写作，把“会背”推进到“会答、会写”。',
    tags: ['古诗文', '阅读', '写作'],
    modules: 6,
  },
  english: {
    key: 'english',
    name: '英语',
    en: 'ENGLISH',
    char: '英',
    code: 'E',
    order: '06',
    color: '#117a85',
    soft: '#e3f5f6',
    deep: '#0b5a62',
    headline: '先写对，再写好看',
    blurb: '语法、应用文与读后续写，把句子写正确，再把文章写出变化。',
    tags: ['语法', '阅读', '写作', '读后续写'],
    modules: 8,
  },
};

const SUBJECT_ORDER = ['physics', 'chemistry', 'biology', 'math', 'chinese', 'english'];
const SUBJECT_KEYS = SUBJECT_ORDER;

/* 全站唯一的主导航清单：桌面导航、移动端导航条、页脚共用同一 set。 */
const NAV_ITEMS = [
  { key: 'home', href: '#/', label: '首页' },
  { key: 'knowledge', href: '#/knowledge', label: '知识库' },
  { key: 'recite', href: '#/recite', label: '必背篇目' },
  { key: 'practice', href: '#/practice', label: '刷题' },
  { key: 'cards', href: '#/cards', label: '回忆卡' },
  { key: 'formulas', href: '#/formulas', label: '公式速查' },
  { key: 'plan', href: '#/plan', label: '复习计划' },
  { key: 'extras', href: '#/extras', label: '补给站' },
];

/* 今日路线的三种学习动作 */
const ROUTE_TYPES = {
  read: {
    label: '精读',
    meta: '4 张知识卡',
    time: '15 min',
    action: 'knowledge',
  },
  practice: {
    label: '练习',
    meta: '5 道练习',
    time: '15 min',
    action: 'practice',
  },
  cards: {
    label: '回忆',
    meta: '一组主动回忆卡',
    time: '10 min',
    action: 'cards',
  },
};
