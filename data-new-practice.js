/* 格物计划 · 新增一级学科的首批原创演练与回忆卡
 * 真题批次在 data-exam.js 中单独维护；这里只做章节对应练习的骨架。
 */

const NEW_QUESTIONS = [
  /* 数学 */
  {
    id: 'q-m1-1', subject: 'math', chapterId: 'm1', level: '基础', tag: '集合与函数',
    stem: '已知集合 A={1,2,3}，B={2,3,4}，则 A∩B=（　）。',
    options: ['{1}', '{2,3}', '{2,3,4}', '{1,2,3,4}'], answer: 1,
    explain: '交集只保留同时属于 A 和 B 的元素，因此 A∩B={2,3}。',
  },
  {
    id: 'q-m2-1', subject: 'math', chapterId: 'm2', level: '基础', tag: '导数几何意义',
    stem: '曲线 y=x² 在 x=1 处的切线斜率为（　）。',
    options: ['0', '1', '2', '3'], answer: 2,
    explain: 'y′=2x，所以 x=1 时切线斜率 k=2。',
  },
  {
    id: 'q-m3-1', subject: 'math', chapterId: 'm3', level: '基础', tag: '解三角形',
    stem: '在 △ABC 中，a=3，b=4，C=60°，则 c²=（　）。',
    options: ['7', '13', '19', '25'], answer: 1,
    explain: '由余弦定理 c²=3²+4²−2×3×4×cos60°=9+16−12=13。',
  },
  {
    id: 'q-m4-1', subject: 'math', chapterId: 'm4', level: '基础', tag: '向量垂直',
    stem: '已知向量 a=(1,2)，b=(x,−1)。若 a⊥b，则 x=（　）。',
    options: ['−2', '−1', '1', '2'], answer: 3,
    explain: '两向量垂直的条件是数量积为 0：1·x+2·(−1)=0，得 x=2。',
  },
  {
    id: 'q-m5-1', subject: 'math', chapterId: 'm5', level: '基础', tag: '双曲线',
    stem: '双曲线 x²/9−y²/16=1 的焦距为（　）。',
    options: ['5', '8', '10', '16'], answer: 2,
    explain: 'a²=9，b²=16，所以 c²=a²+b²=25，c=5；焦距为 2c=10。',
  },
  {
    id: 'q-m6-1', subject: 'math', chapterId: 'm6', level: '基础', tag: '古典概型',
    stem: '从装有 3 个红球、2 个白球的袋中不放回地任取 2 个球，取到 1 红 1 白的概率为（　）。',
    options: ['1/5', '2/5', '3/5', '4/5'], answer: 2,
    explain: '总取法 C₅²=10，满足条件的取法 C₃¹C₂¹=6，概率为 6/10=3/5。',
  },

  /* 语文 */
  {
    id: 'q-z1-1', subject: 'chinese', chapterId: 'z1', level: '基础', tag: '文言虚词',
    stem: '下列句子中，“于”表示比较的一项是（　）。',
    options: ['青，取之于蓝', '而青于蓝', '不拘于时', '月出于东山之上'], answer: 1,
    explain: '“而青于蓝”中的“于”表示比较，相当于“比”；其余分别表示“从”“被”“从”。',
  },
  {
    id: 'q-z2-1', subject: 'chinese', chapterId: 'z2', level: '基础', tag: '诗歌意境',
    stem: '“大漠孤烟直，长河落日圆”主要营造的意境是（　）。',
    options: ['清冷幽静', '雄浑壮阔', '婉约缠绵', '萧瑟凄凉'], answer: 1,
    explain: '大漠、孤烟、长河、落日构成开阔画面，整体意境雄浑壮阔。',
  },
  {
    id: 'q-z3-1', subject: 'chinese', chapterId: 'z3', level: '基础', tag: '环境描写',
    stem: '小说开头用一段环境描写，最主要的作用通常是（　）。',
    options: ['只交代故事发生的时间', '营造氛围，并为人物出场和情节发展作铺垫', '直接揭示作者生平', '代替人物对话'], answer: 1,
    explain: '环境描写的作用通常包括交代背景、营造氛围、烘托人物、推动情节和铺垫主题，不能只停留在时间层面。',
  },
  {
    id: 'q-z4-1', subject: 'chinese', chapterId: 'z4', level: '基础', tag: '修辞效果',
    stem: '“他像一只被雨淋湿的鸟，缩在屋檐下”这句话使用的主要修辞手法是（　）。',
    options: ['比喻', '夸张', '排比', '设问'], answer: 0,
    explain: '把“他”比作“被雨淋湿的鸟”，本体和喻体之间有相似点，属于比喻。',
  },
  {
    id: 'q-z5-1', subject: 'chinese', chapterId: 'z5', level: '基础', tag: '审题立意',
    stem: '材料围绕“慢下来才能看清”展开。下列最贴合材料且适合作为议论文中心论点的一项是（　）。',
    options: ['慢下来就是停步不前', '慢下来是为了更快', '慢下来不是停滞，而是给判断和积累留出空间', '只要慢下来，就一定能看清'], answer: 2,
    explain: '中心论点必须同时扣住“慢”和“看清”，C 项既承认慢的价值，也避免绝对化和逻辑跳跃。',
  },
  {
    id: 'q-z6-1', subject: 'chinese', chapterId: 'z6', level: '基础', tag: '默写',
    type: 'fill', answers: ['上食埃土，下饮黄泉'],
    stem: '《荀子·劝学》中，蚯蚓虽然身体柔弱，却能“______，______”，是用心专一的缘故。',
    explain: '对应原句为“上食埃土，下饮黄泉”。注意“埃”“泉”的字形。',
  },
  {
    id: 'q-z6-2', subject: 'chinese', chapterId: 'z6', level: '基础', tag: '默写',
    type: 'fill', answers: ['月出于东山之上，徘徊于斗牛之间'],
    stem: '苏轼《赤壁赋》中描写明月初升的句子是“______，______”。',
    explain: '对应原句为“月出于东山之上，徘徊于斗牛之间”。注意“徘徊”的写法。',
  },
  {
    id: 'q-z6-3', subject: 'chinese', chapterId: 'z6', level: '基础', tag: '默写',
    type: 'fill', answers: ['地崩山摧壮士死，然后天梯石栈相钩连'],
    stem: '李白《蜀道难》中回顾“五丁开山”传说的两句是“______，______”。',
    explain: '对应原句为“地崩山摧壮士死，然后天梯石栈相钩连”。注意“摧”“钩”的字形。',
  },

  /* 英语 */
  {
    id: 'q-e1-1', subject: 'english', chapterId: 'e1', level: '基础', tag: '现在完成时',
    stem: 'He ______ the bike for three years.',
    options: ['has bought', 'bought', 'has had', 'buys'], answer: 2,
    explain: 'buy 是瞬间动词，不能与 for three years 连用；表示“拥有”的状态用 have，与一段时间连用用现在完成时。',
  },
  {
    id: 'q-e2-1', subject: 'english', chapterId: 'e2', level: '基础', tag: '非谓语',
    stem: 'The book ______ by a teacher is popular with students.',
    options: ['writes', 'writing', 'written', 'wrote'], answer: 2,
    explain: 'book 与 write 是被动关系，用过去分词作后置定语。',
  },
  {
    id: 'q-e3-1', subject: 'english', chapterId: 'e3', level: '基础', tag: '强调句',
    stem: 'It was in the library ______ I met Tom yesterday.',
    options: ['that', 'where', 'which', 'when'], answer: 0,
    explain: '这是强调句 It was ... that ... 的结构，强调地点状语 in the library，用 that。',
  },
  {
    id: 'q-e4-1', subject: 'english', chapterId: 'e4', level: '基础', tag: '应用文结构',
    stem: '写一封给老师的求助邮件时，下列做法最合适的一项是（　）。',
    options: ['只写一句话说明问题', '标题随意，省略称呼和落款', '说明身份和目的，交代已经尝试的方法，并礼貌询问时间', '大量堆砌长难句和生僻词'], answer: 2,
    explain: '应用文要完成任务并保持得体：说清目的、交代背景、提出请求，并保持礼貌。',
  },
  {
    id: 'q-e5-1', subject: 'english', chapterId: 'e5', level: '基础', tag: '读后续写',
    stem: '读后续写时，最应优先保证的是（　）。',
    options: ['使用尽可能多的生僻词', '与原文人物、冲突和首句保持连贯', '另起一个新故事', '两段各自结束不再关联'], answer: 1,
    explain: '续写必须承接原文的人物、冲突和首句线索，先连贯，再追求语言变化。',
  },
];

const NEW_FLASHCARDS = [
  { id: 'f-m1-1', subject: 'math', chapterId: 'm1', front: '判断充分必要条件时，第一步做什么？', back: '写成“若 p 则 q”的形式，判断推出方向；p⇒q 时 p 是 q 的充分条件。' },
  { id: 'f-m2-1', subject: 'math', chapterId: 'm2', front: 'f′(x₀)=0 就是极值点吗？', back: '不一定。还要看 x₀ 两侧导数是否变号；只有变号才可能是极值点。' },
  { id: 'f-m3-1', subject: 'math', chapterId: 'm3', front: '正弦定理和余弦定理分别适合什么条件？', back: '正弦定理适合边角互化；余弦定理适合已知两边夹角或三边求角。' },
  { id: 'f-m4-1', subject: 'math', chapterId: 'm4', front: '两向量垂直的充要条件是什么？', back: '数量积为 0：a·b=0。' },
  { id: 'f-m5-1', subject: 'math', chapterId: 'm5', front: '椭圆与双曲线的 c² 与 a²、b² 关系？', back: '椭圆 c²=a²−b²；双曲线 c²=a²+b²。' },
  { id: 'f-m6-1', subject: 'math', chapterId: 'm6', front: '条件概率 P(A|B) 怎么算？', back: 'P(A|B)=P(AB)/P(B)；要缩小样本空间。' },
  { id: 'f-z1-1', subject: 'chinese', chapterId: 'z1', front: '文言翻译的得分点通常有哪些？', back: '关键实词、虚词、特殊句式、省略成分和句意通顺。' },
  { id: 'f-z2-1', subject: 'chinese', chapterId: 'z2', front: '诗歌炼字题的三步是什么？', back: '释含义、描画面、析效果（情感/意境/手法）。' },
  { id: 'f-z3-1', subject: 'chinese', chapterId: 'z3', front: '现代文句子作用题从哪几层答？', back: '内容、结构、主题、表达效果，并结合文本具体分析。' },
  { id: 'f-z4-1', subject: 'chinese', chapterId: 'z4', front: '分析修辞效果不能只写“生动形象”，还应写什么？', back: '结合词句说明本体/喻体或描写对象，再落到情感、意境或表达目的。' },
  { id: 'f-z5-1', subject: 'chinese', chapterId: 'z5', front: '举例论证之后必须补上什么？', back: '分析：说明这个例子为什么能证明当前分论点，把材料接回观点。' },
  { id: 'f-z6-1', subject: 'chinese', chapterId: 'z6', front: '情境式默写怎样快速定位句子？', back: '先看篇名、人物、情感和提示词，再确定段落与上下句，最后检查易错字。' },
  { id: 'f-e1-1', subject: 'english', chapterId: 'e1', front: 'Has he bought the bike for three years. 错在哪里？', back: 'bought 是瞬间动词，不能与 for three years 连用；应改为 has had the bike。' },
  { id: 'f-e2-1', subject: 'english', chapterId: 'e2', front: '非谓语动词如何先判断 doing 还是 done？', back: '看它与逻辑主语的关系：主动/进行用 doing，被动/完成用 done。' },
  { id: 'f-e3-1', subject: 'english', chapterId: 'e3', front: '如何判断 It is ... that ... 是不是强调句？', back: '去掉 It is/was 和 that/who 后，剩下部分仍能组成完整句子。' },
  { id: 'f-e4-1', subject: 'english', chapterId: 'e4', front: '应用文写作的三段结构是什么？', back: '开头点明身份和目的；中间按要点展开；结尾感谢、期待或提出请求。' },
  { id: 'f-e5-1', subject: 'english', chapterId: 'e5', front: '读后续写如何避免脱离原文？', back: '抓住原文人物、冲突和两段首句，不凭空改设定；结尾回扣原文主题。' },
];

QUESTIONS.push(...NEW_QUESTIONS);
FLASHCARDS.push(...NEW_FLASHCARDS);
