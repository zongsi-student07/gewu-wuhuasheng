/* 格物计划 · 物化生高考学习台
 * 站点元信息与三科基础数据
 * 内容基于用户提供的《高中九科知识点》资料重新编排，仅作学习参考。
 */

const SITE_META = {
  name: '格物计划',
  english: 'GEWU PROJECT',
  tagline: '物化生 · 高考理科学习台',
  description: '为选择「物化生」的高中生准备的学习台：21 个核心模块、知识卡、原创练习、公式速查和复习计划，把物理、化学、生物整理成今天就能用的复习路径。',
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
  version: '1.2.0',
  updated: '2026-12-27',
  repo: 'gewu-wuhuasheng',
  repoOwner: 'zongsi-student07',
  siteUrl: 'https://zongsi-student07.github.io/gewu-wuhuasheng/',
};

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
};

const SUBJECT_ORDER = ['physics', 'chemistry', 'biology'];
const SUBJECT_KEYS = SUBJECT_ORDER;

/* 全站唯一的主导航清单：桌面导航、移动端导航条、页脚共用同一 set。 */
const NAV_ITEMS = [
  { key: 'home', href: '#/', label: '首页' },
  { key: 'knowledge', href: '#/knowledge', label: '知识库' },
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
    meta: '5 道原创题',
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
