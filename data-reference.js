/* 格物计划 · 公式速查、语数外补给与资料底座 */

const FORMULAS = [
  /* 物理 */
  { id: 'fm-p1', subject: 'physics', group: '运动学', name: '匀变速速度公式', expr: 'v = v₀ + at', note: '适用于加速度恒定的直线运动；减速时 a 取负值。' },
  { id: 'fm-p2', subject: 'physics', group: '运动学', name: '匀变速位移公式', expr: 'x = v₀t + ½at²', note: '先定正方向；刹车类问题要先判断物体何时停止。' },
  { id: 'fm-p3', subject: 'physics', group: '运动学', name: '速度—位移公式', expr: 'v² − v₀² = 2ax', note: '不含时间 t，适合求位移或末速度。' },
  { id: 'fm-p4', subject: 'physics', group: '运动学', name: '逐差法', expr: 'Δx = aT²', note: '连续相等时间间隔 T 内的位移之差。' },
  { id: 'fm-p5', subject: 'physics', group: '牛顿定律', name: '牛顿第二定律', expr: 'F合 = ma', note: '加速度方向与合力方向相同。' },
  { id: 'fm-p6', subject: 'physics', group: '牛顿定律', name: '滑动摩擦力', expr: 'f = μN', note: 'N 是正压力，不一定等于重力。' },
  { id: 'fm-p7', subject: 'physics', group: '抛体运动', name: '平抛运动', expr: 'x = v₀t，y = ½gt²', note: '水平匀速，竖直自由落体；飞行时间 t = √(2y/g)。' },
  { id: 'fm-p8', subject: 'physics', group: '圆周运动', name: '向心加速度', expr: 'a = v²/r = ω²r = (2π/T)²r', note: '向心力是效果力，由实际受力的合力提供。' },
  { id: 'fm-p9', subject: 'physics', group: '万有引力', name: '万有引力提供向心力', expr: 'GMm/r² = mv²/r = mω²r = m(2π/T)²r', note: '“高轨低速长周期”。' },
  { id: 'fm-p10', subject: 'physics', group: '能量', name: '动能定理', expr: 'W合 = ½mv² − ½mv₀²', note: '合外力做的总功等于动能变化。' },
  { id: 'fm-p11', subject: 'physics', group: '动量', name: '动量守恒', expr: 'm₁v₁ + m₂v₂ = m₁v₁′ + m₂v₂′', note: '系统合外力为零；动量是矢量，先规定正方向。' },
  { id: 'fm-p12', subject: 'physics', group: '电路', name: '闭合电路欧姆定律', expr: 'I = E/(R + r)，U = E − Ir', note: '外电阻增大，总电流减小，路端电压增大。' },
  { id: 'fm-p13', subject: 'physics', group: '磁场', name: '安培力', expr: 'F = BIL', note: 'B⊥I 时成立；方向用左手定则。' },
  { id: 'fm-p14', subject: 'physics', group: '磁场', name: '洛伦兹力与圆周运动', expr: 'f = qvB，r = mv/(qB)，T = 2πm/(qB)', note: 'v⊥B 时成立；洛伦兹力不做功。' },
  { id: 'fm-p15', subject: 'physics', group: '电磁感应', name: '法拉第电磁感应定律', expr: 'E = nΔΦ/Δt；E = BLv', note: '导体棒垂直切割磁感线时可用 E = BLv。' },
  { id: 'fm-p16', subject: 'physics', group: '交变电流', name: '有效值与变压器', expr: 'U = Uₘ/√2，I = Iₘ/√2；U₁/U₂ = n₁/n₂', note: '正弦交变电流；理想变压器 P入 = P出。' },
  { id: 'fm-p17', subject: 'physics', group: '热学', name: '热力学第一定律', expr: 'ΔU = Q + W', note: '吸热 Q > 0，外界对系统做功 W > 0。' },
  { id: 'fm-p18', subject: 'physics', group: '近代物理', name: '光电效应方程', expr: 'Ekmax = hν − W₀', note: '频率决定最大初动能；光强决定饱和光电流。' },

  /* 化学 */
  { id: 'fm-c1', subject: 'chemistry', group: '基本计算', name: '物质的量转化', expr: 'n = N/N_A = m/M = V/Vₘ = cV', note: 'Vₘ = 22.4 L/mol 只适用于标准状况下的气体。' },
  { id: 'fm-c2', subject: 'chemistry', group: '基本计算', name: '物质的量浓度', expr: 'c = n/V', note: 'V 是溶液体积，不是溶剂体积。' },
  { id: 'fm-c3', subject: 'chemistry', group: '基本计算', name: '稀释定律', expr: 'c₁V₁ = c₂V₂', note: '稀释前后溶质的物质的量不变。' },
  { id: 'fm-c4', subject: 'chemistry', group: '基本计算', name: '理想气体状态方程', expr: 'pV = nRT', note: '同温同压下，气体体积之比等于物质的量之比。' },
  { id: 'fm-c5', subject: 'chemistry', group: '反应速率', name: '化学反应速率', expr: 'v = Δc/Δt', note: '不同物质表示的速率之比等于化学计量数之比。' },
  { id: 'fm-c6', subject: 'chemistry', group: '反应热', name: '焓变', expr: 'ΔH = 生成物总能量 − 反应物总能量', note: '也可用键能：ΔH = 反应物总键能 − 生成物总键能。' },
  { id: 'fm-c7', subject: 'chemistry', group: '化学平衡', name: '化学平衡常数', expr: 'K = c^c(C)·c^d(D) / (c^a(A)·c^b(B))', note: '对应 aA + bB ⇌ cC + dD；纯固体、纯液体不写入；K 只随温度变化。' },
  { id: 'fm-c8', subject: 'chemistry', group: '水溶液', name: '水的离子积', expr: 'Kw = c(H⁺)·c(OH⁻)', note: '常温下 Kw ≈ 1.0×10⁻¹⁴，只随温度变化。' },
  { id: 'fm-c9', subject: 'chemistry', group: '水溶液', name: 'pH', expr: 'pH = −lg c(H⁺)', note: '25℃时中性溶液 pH = 7。' },
  { id: 'fm-c10', subject: 'chemistry', group: '水溶液', name: '溶度积（AB 型）', expr: 'Ksp = c(M⁺)·c(X⁻)', note: 'Ksp 只随温度变化；同类型沉淀可比较溶解度。' },
  { id: 'fm-c11', subject: 'chemistry', group: '氧化还原', name: '电子守恒', expr: '还原剂失电子总数 = 氧化剂得电子总数', note: '配平和计算的突破口。' },

  /* 生物 */
  { id: 'fm-b1', subject: 'biology', group: '种群', name: '“J”形增长', expr: 'Nₜ = N₀λᵗ', note: 'λ 是该种群数量是一年前的倍数；λ > 1 时种群增长。' },
  { id: 'fm-b2', subject: 'biology', group: '种群', name: '标记重捕法', expr: 'N = M × n / m', note: 'M 为初次标记数，n 为重捕数，m 为重捕中带标记个体数。' },
  { id: 'fm-b3', subject: 'biology', group: '分子基础', name: '碱基互补配对', expr: 'A = T，G = C；A + G = T + C', note: '适用于双链 DNA；单链 RNA 不适用。' },
  { id: 'fm-b4', subject: 'biology', group: '遗传', name: '基因频率', expr: '基因频率 = 该基因的数目 / 该基因的全部等位基因总数 × 100%', note: '种群基因频率改变是生物进化的实质。' },
  { id: 'fm-b5', subject: 'biology', group: '分子基础', name: '肽键与脱水', expr: '肽键数 = 氨基酸数 − 肽链数；脱水数 = 氨基酸数 − 肽链数', note: '环状肽需要另行分析。' },
  { id: 'fm-b6', subject: 'biology', group: '生态系统', name: '能量传递效率', expr: '能量传递效率 = 下一营养级同化量 / 上一营养级同化量 × 100%', note: '相邻营养级间一般为 10%～20%。' },
  { id: 'fm-b7', subject: 'biology', group: '光合作用', name: '净光合速率', expr: '净光合速率 = 总光合速率 − 呼吸速率', note: '密闭装置中 CO₂ 浓度下降，说明净光合速率 > 0。' },
  { id: 'fm-b8', subject: 'biology', group: '遗传', name: '常见遗传比例', expr: 'Aa × Aa → 3:1；AaBb × AaBb → 9:3:3:1', note: '后一比例需满足自由组合和完全显性等条件。' },
];

const EXTRA_META = {
  math: {
    key: 'math', name: '数学', en: 'MATH', color: '#6d4bd8', soft: '#eee8ff',
    headline: '先抓三条主线：函数、几何、概率。',
    blurb: '物化生之外，数学是拉分最直接的战场。这里放一些看一眼就能用的结论。',
  },
  chinese: {
    key: 'chinese', name: '语文', en: 'CHINESE', color: '#b3453f', soft: '#fbe9e6',
    headline: '把必背篇目，放进零碎时间里。',
    blurb: '早读前 10 分钟、睡前 5 分钟，分块回忆比整篇硬背更稳。',
  },
  english: {
    key: 'english', name: '英语', en: 'ENGLISH', color: '#117a85', soft: '#e3f5f6',
    headline: '十五个句型，够撑起一篇作文的骨架。',
    blurb: '先保证用对，再追求用难；每篇文章挑 3～4 个句型就够。',
  },
  resources: {
    key: 'resources', name: '资料底座', en: 'SOURCES', color: '#4b4b45', soft: '#efede6',
    headline: '30 份资料，2,402 页，<br>最后被整理成 21 个模块。',
    blurb: '原始 PDF 保存在本地资料库，本站只呈现重新编排后的知识卡与练习。',
  },
};

const EXTRAS = {
  math: {
    source: '《【数学04】高中数学公式结论汇总》《【数学46】149个解题方法技巧汇总》',
    cards: [
      { t: '集合与逻辑', f: 'A⊆B ⇔ A∩B=A ⇔ A∪B=B', d: '含 n 个元素的集合有 2ⁿ 个子集、2ⁿ−1 个非空子集。判断充分必要条件时，先判断“谁能推出谁”。' },
      { t: '函数', d: '奇函数满足 f(−x)=−f(x)，偶函数满足 f(−x)=f(x)，定义域必须关于原点对称。复合函数单调性看“同增异减”。', f: 'f′(x) > 0（在定义区间内）⇒ f(x) 单调递增' },
      { t: '三角与解三角形', f: 'a/sinA = b/sinB = c/sinC = 2R；a² = b² + c² − 2bc·cosA', d: '正弦定理适合“边角混合”，余弦定理适合已知两边夹角或三边。' },
      { t: '数列', f: 'aₙ = a₁ + (n−1)d；Sₙ = n(a₁+aₙ)/2；aₙ = a₁qⁿ⁻¹', d: '先判断是等差还是等比，再选择通项公式或求和公式；注意公比 q=1 的分类讨论。' },
      { t: '导数', f: 'k = f′(x₀)', d: 'f′(x₀) 是曲线在点 (x₀, f(x₀)) 处切线的斜率；极值点要满足导数为 0 且左右两侧导数变号。' },
      { t: '解析几何', f: '圆：(x−a)²+(y−b)²=r²；椭圆：c²=a²−b²', d: '直线与圆锥曲线联立，常设而不求，用韦达定理处理弦长、中点与斜率。' },
      { t: '概率统计', f: 'P(A∪B)=P(A)+P(B)−P(A∩B)；P(AB)=P(A)P(B)（独立）', d: '古典概型先数样本点；条件概率注意缩小样本空间。' },
      { t: '立体几何', f: '线面平行判定：l⊄α，m⊂α，l∥m ⇒ l∥α', d: '证明平行、垂直要写全依据；求角优先考虑空间向量，注意二面角的范围。' },
    ],
  },
  chinese: {
    source: '《高中语文必背篇目》',
    note: '以下为资料中的篇目清单。不同地区、不同版本教材篇目会调整，请以本校教材和当年默写范围为准。',
    groups: [
      { title: '必修上', items: ['沁园春·长沙', '沁园春·长沙（毛泽东）', '芣苢（《诗经·周南》）', '插秧歌（杨万里）', '短歌行（曹操）归园田居（其一)（陶渊明）', '梦游天姥吟留别（李白）', '登高（杜甫）', '琵琶行并序（白居易）', '念奴娇·赤壁怀古（苏轼）', '永遇乐·京口北固亭怀古（辛弃疾）', '声声慢（寻寻觅觅）（李清照）', '劝学（节选）（《荀子》）', '师说（韩愈）', '赤壁赋（苏轼）', '登泰山记（姚鼐）', '静女（《诗经·邶风》）', '涉江采芙蓉（《古诗十九首》）', '虞美人（春花秋月何时了）（李煜）', '鹊桥仙（纤云弄巧）（秦观）'] },
      { title: '必修下', items: ['子路、曾皙、冉有、公西华侍坐（《论语》)', '谏逐客书（李斯）', '谏太宗十思疏（魏征）', '答司马谏议书（王安石）', '阿房宫赋（杜牧）', '六国论（苏洵）', '登岳阳楼（杜甫）', '桂枝香·金陵怀古（王安石）', '念奴娇·过洞庭（张孝祥)'] },
      { title: '选择性必修上', items: ['《论语》十二章', '大学之道（《礼记》）', '人皆有不忍人之心（《孟子》）', '《老子》四章', '五石之瓠（《庄子》）', '兼爱（《墨子》）', '无衣（《诗经·秦风》）', '春江花月夜（张若虚）', '将进酒（李白）', '江城子·乙卯正月二十日夜记梦（苏轼）'] },
      { title: '选择性必修中', items: ['屈原列传（节选）（司马迁）', '过秦论（贾谊)', '五代史伶官传序（欧阳修）', '燕歌行并序（高适）', '李凭箜篌引（李贺）', '锦瑟（李商隐）', '书愤（陆游）'] },
      { title: '选择性必修下', items: ['氓（《诗经·卫风》）', '离骚（节选）（屈原）', '蜀道难（李白）', '蜀相（杜甫)', '望海潮（东南形胜）（柳永）', '扬州慢（淮左名都）（姜夔）', '陈情表（李密）', '项脊轩志（归有光）', '兰亭集序（王羲之）', '归去来兮辞并序（陶渊明）', '种树郭橐驼传（柳宗元）', '石钟山记（苏轼）', '拟行路难（其四）（鲍照）', '客至（杜甫）', '登快阁（黄庭坚）', '临安春雨初霁（陆游）'] },
    ],
  },
  english: {
    source: '《【英语34】高中英语写作：15个经典句型+50句黄金句子》',
    patterns: [
      { p: 'Nothing is + 比较级 + than to do', e: 'Nothing is more important than to receive education.', t: '没有比接受教育更重要的事。' },
      { p: 'cannot emphasize the importance of ... too much', e: 'We cannot emphasize the importance of protecting our eyes too much.', t: '我们再怎么强调保护眼睛的重要性也不为过。' },
      { p: 'There is no denying that + 句子', e: 'There is no denying that the qualities of our living have gone from bad to worse.', t: '不可否认，我们的生活品质已经每况愈下。' },
      { p: 'It is universally acknowledged that + 句子', e: 'It is universally acknowledged that trees are indispensable to us.', t: '众所周知，树木对我们不可或缺。' },
      { p: 'There is no doubt that + 句子', e: 'There is no doubt that our educational system leaves something to be desired.', t: '毫无疑问，我们的教育制度还有令人不满意之处。' },
      { p: 'An advantage of ... is that + 句子', e: 'An advantage of using solar energy is that it will not create any pollution.', t: '使用太阳能的一个优点是它不会造成污染。' },
      { p: 'The reason why + 句子 is that + 句子', e: 'The reason why we have to grow trees is that they can supply fresh air for us.', t: '我们必须种树的原因是它们能为我们提供新鲜空气。' },
      { p: 'So + 形容词 + be + 主语 + that ...', e: 'So precious is time that we cannot afford to waste it.', t: '时间是如此珍贵，我们经不起浪费。' },
      { p: '形容词 + as + 主语 + be，主句 ...', e: 'Rich as our country is, the qualities of our living are by no means satisfactory.', t: '虽然国家富有，我们的生活品质却远不能令人满意。' },
      { p: 'The + 比较级，the + 比较级', e: 'The harder you work, the more progress you make.', t: '你越努力，进步越大。' },
      { p: 'On no account can we ...', e: 'On no account can we ignore the value of knowledge.', t: '我们绝不能忽视知识的价值。' },
      { p: 'It is conceivable that + 句子', e: 'It is conceivable that knowledge plays an important role in our life.', t: '可想而知，知识在我们生活中扮演着重要角色。' },
      { p: 'Since + 从句（过去式），主句（现在完成式）', e: 'Since he went to senior high school, he has worked very hard.', t: '自从上高中以来，他一直很用功。' },
      { p: 'For the past + 时间，主语 + 现在完成式', e: 'For the past two years, I have been busy preparing for the examination.', t: '过去两年来，我一直忙着准备考试。' },
      { p: 'It is time + 主语 + 过去式', e: 'It is time the authorities concerned took proper steps to solve the traffic problems.', t: '该是有关部门采取适当措施解决交通问题的时候了。' },
    ],
  },
};

const RESOURCES = [
  /* 物理 */
  { subject: 'physics', title: '【物理30】高中物理必修1知识点清单', pages: 18, role: '必修一 · 运动、力、牛顿定律', used: true },
  { subject: 'physics', title: '高中3年物理知识清单', pages: 74, role: '三年主干 · 力学/电磁/热光原', used: true },
  { subject: 'physics', title: '【物理】状元笔记', pages: 199, role: '手写笔记 · 拓展', used: false },
  { subject: 'physics', title: '九科思维导图-物理', pages: 1, role: '思维导图 · 框架', used: false },
  /* 化学 */
  { subject: 'chemistry', title: '【化学07】高中化学所有知识点总结', pages: 182, role: '核心考点 · 实验/有机/结构', used: true },
  { subject: 'chemistry', title: '高中化学108基础知识点', pages: 19, role: '基本概念 · 化学用语', used: true },
  { subject: 'chemistry', title: '【化学】状元笔记', pages: 261, role: '手写笔记 · 拓展', used: false },
  { subject: 'chemistry', title: '九科思维导图-化学', pages: 1, role: '思维导图 · 框架', used: false },
  /* 生物 */
  { subject: 'biology', title: '【生物04】高中生物必修知识点浓缩版', pages: 22, role: '必修重点句 · 速记', used: true },
  { subject: 'biology', title: '生物同步知识手册（高一）', pages: 109, role: '同步手册 · 细胞/遗传', used: true },
  { subject: 'biology', title: '生物同步知识手册（高一）(1)', pages: 109, role: '重复副本 · 内容相同', used: false, duplicate: true },
  { subject: 'biology', title: '九科思维导图-生物', pages: 1, role: '思维导图 · 框架', used: false },
  /* 数学 */
  { subject: 'math', title: '【数学04】高中数学公式结论汇总', pages: 22, role: '公式结论 · 速查', used: true },
  { subject: 'math', title: '【数学46】149个解题方法技巧汇总', pages: 46, role: '解题方法 · 专题', used: false },
  { subject: 'math', title: '【高途高中数学】知识通关宝典(1)', pages: 66, role: '知识通关 · 系统梳理', used: false },
  { subject: 'math', title: '高中数学必修函数(45张PPT)', pages: 44, role: '函数专题 · 图像', used: false },
  { subject: 'math', title: '高中数学特殊函数图像', pages: 5, role: '函数图像 · 速查', used: false },
  { subject: 'math', title: '【数学】状元笔记', pages: 276, role: '手写笔记 · 拓展', used: false },
  { subject: 'math', title: '九科思维导图-数学', pages: 1, role: '思维导图 · 框架', used: false },
  /* 语文 */
  { subject: 'chinese', title: '高中语文必背篇目', pages: 20, role: '必背篇目 · 清单', used: true },
  { subject: 'chinese', title: '【语文109】满分攻略——语文(1)', pages: 17, role: '语文方法 · 攻略', used: false },
  { subject: 'chinese', title: '【语文29】高中语文写作技巧：作文构思“建模”八式', pages: 8, role: '作文构思 · 建模', used: false },
  { subject: 'chinese', title: '【语文】状元笔记', pages: 108, role: '手写笔记 · 拓展', used: false },
  { subject: 'chinese', title: '九科思维导图-语文', pages: 1, role: '思维导图 · 框架', used: false },
  /* 英语 */
  { subject: 'english', title: '【英语34】高中英语写作：15个经典句型+50句黄金句子', pages: 9, role: '写作句型 · 黄金句', used: true },
  { subject: 'english', title: '【英语03】高考英语单词3500分类记忆表格', pages: 84, role: '3500 词 · 分类表', used: false },
  { subject: 'english', title: '高中英语-【决胜班】887高频词汇', pages: 132, role: '高频词 · 速记', used: false },
  { subject: 'english', title: '《超级谐音记忆3500词》', pages: 226, role: '3500 词 · 谐音记忆', used: false },
  { subject: 'english', title: '【英语】状元笔记', pages: 340, role: '手写笔记 · 拓展', used: false },
  { subject: 'english', title: '九科思维导图-英语', pages: 1, role: '思维导图 · 框架', used: false },
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { FORMULAS, EXTRA_META, EXTRAS, RESOURCES };
}
