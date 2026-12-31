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
  {
    id: 'q-m7-1', subject: 'math', chapterId: 'm7', level: '基础', tag: '等差数列',
    stem: '在等差数列 {aₙ} 中，a₃=7，a₈=17，则 aₙ=（　）。',
    options: ['2n−1', '2n+1', '2n+3', '3n−2'], answer: 1,
    explain: '公差 d=(17−7)/(8−3)=2；a₁=7−2×2=3，所以 aₙ=3+(n−1)×2=2n+1。',
  },
  {
    id: 'q-m7-2', subject: 'math', chapterId: 'm7', level: '中档', tag: '前 n 项和',
    stem: '已知数列 {aₙ} 的前 n 项和 Sₙ=n²+2n，则 aₙ=（　）。',
    options: ['2n+1', '2n−1', '2n+3', 'n²+2n'], answer: 0,
    explain: 'a₁=S₁=3；n≥2 时 aₙ=Sₙ−Sₙ₋₁=n²+2n−[(n−1)²+2(n−1)]=2n+1；n=1 时也满足。',
  },
  {
    id: 'q-m8-1', subject: 'math', chapterId: 'm8', level: '基础', tag: '复数除法',
    stem: '复数 (1+2i)/(2−i) 化简的结果是（　）。',
    options: ['i', '−i', '1', '−1'], answer: 0,
    explain: '分子分母同乘 2+i，得 [(1+2i)(2+i)]/5=(5i)/5=i。',
  },
  {
    id: 'q-m8-2', subject: 'math', chapterId: 'm8', level: '基础', tag: '复数的模',
    stem: '复数 z=3+4i 的模是（　）。',
    options: ['5', '7', '25', '√7'], answer: 0,
    explain: '|z|=√(3²+4²)=√25=5。',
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
  {
    id: 'q-e6-1', subject: 'english', chapterId: 'e6', level: '基础', tag: '形容词',
    stem: 'The ______ (care) driver was praised for stopping in time. 用括号内单词的正确形式填空。',
    options: ['care', 'careful', 'carefully', 'carelessness'], answer: 1,
    explain: 'driver 是名词，前面需要形容词修饰；care 的形容词是 careful。',
  },
  {
    id: 'q-e6-2', subject: 'english', chapterId: 'e6', level: '基础', tag: '副词',
    stem: 'She spoke ______ (polite) to the new student. 用括号内单词的正确形式填空。',
    options: ['polite', 'politely', 'politeness', 'impolite'], answer: 1,
    explain: 'spoke 是实义动词，需要用副词修饰；polite 的副词是 politely。',
  },
  {
    id: 'q-e7-1', subject: 'english', chapterId: 'e7', level: '中档', tag: '伏笔回扣',
    stem: '读后续写中，原文反复出现“a broken watch”，续写时最合理的处理是（　）。',
    options: ['完全忽略，另写一个新物件', '只把它当作无关背景，不再提及', '在情节中回应它，让它成为人物情感或主题的回扣', '结尾突然出现，解释它的来历但前文没有任何铺垫'], answer: 2,
    explain: '原文反复出现的物件通常是伏笔；续写应回应它，而不是另起炉灶或只在结尾硬加解释。',
  },
  {
    id: 'q-e7-2', subject: 'english', chapterId: 'e7', level: '中档', tag: '描写',
    stem: '下列续写句中，最能体现“show, don’t tell”的是（　）。',
    options: ['He felt very nervous.', 'His hands shook as he reached for the door handle.', 'He was nervous and did not know what to do.', 'Nervousness filled his heart.'], answer: 1,
    explain: '通过“手发抖、伸手去够门把”的动作表现紧张，属于 show；其余选项直接说明情绪，属于 tell。',
  },
  {
    id: 'q-e8-1', subject: 'english', chapterId: 'e8', level: '基础', tag: '阅读方法',
    stem: '做英语阅读理解时，下列做法最合理的一项是（　）。',
    options: ['先通读全文并记住每个单词，再开始看题', '先看题干、圈关键词，再回原文定位', '只凭生活常识判断，不必回原文', '选项里出现原文原词越多，越可能是答案'], answer: 1,
    explain: '阅读理解应先看题干、圈关键词，再回原文定位；原词复现可能是陷阱，必须核对语境、范围和逻辑关系。',
  },
  {
    id: 'q-e8-2', subject: 'english', chapterId: 'e8', level: '基础', tag: '主旨大意',
    stem: '题目问 What is the text mainly about? 时，最应该优先关注（　）。',
    options: ['文章中的个别数字', '首尾段、段落主题句和反复出现的词', '只读第一句', '作者使用的某个生僻词'], answer: 1,
    explain: '主旨题要覆盖全文中心，优先看首尾段、各段主题句和反复出现的核心词；只读第一句或抓个别细节容易以偏概全。',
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
  { id: 'f-m7-1', subject: 'math', chapterId: 'm7', front: '由 Sₙ 求 aₙ 时，为什么要单独检验 n=1？', back: 'aₙ=Sₙ−Sₙ₋₁ 只对 n≥2 成立；a₁ 必须用 S₁ 求，再检验通项在 n=1 是否成立。' },
  { id: 'f-m7-2', subject: 'math', chapterId: 'm7', front: '等比数列求和为什么要讨论 q=1？', back: 'q=1 时 Sₙ=na₁；q≠1 时用 a₁(1−qⁿ)/(1−q)，直接套公式会分母为 0。' },
  { id: 'f-m8-1', subject: 'math', chapterId: 'm8', front: '复数除法如何把分母实数化？', back: '分子分母同乘分母的共轭复数 c−di，得到 [(a+bi)(c−di)]/(c²+d²)。' },
  { id: 'f-m8-2', subject: 'math', chapterId: 'm8', front: '|z|² 与 z² 有什么区别？', back: '|z|²=z·z̄=a²+b² 是实数；z²=(a²−b²)+2abi，通常是复数。' },
  { id: 'f-e6-1', subject: 'english', chapterId: 'e6', front: '语法填空先判断什么？', back: '先划分句子主干，判断空格作什么成分，再确定词性；最后看时态、语态、单复数或比较级等形式。' },
  { id: 'f-e6-2', subject: 'english', chapterId: 'e6', front: '系动词后用形容词还是副词？', back: '系动词（be, look, sound, feel, become, get 等）后通常用形容词作表语；修饰实义动词、形容词或副词时用副词。' },
  { id: 'f-e7-1', subject: 'english', chapterId: 'e7', front: '读后续写如何做到不跑题？', back: '抓住原文人物、冲突、伏笔和两段首句，只解决原文留下的问题，不另起人物和背景。' },
  { id: 'f-e7-2', subject: 'english', chapterId: 'e7', front: '读后续写中怎样做到 show, don’t tell？', back: '用动作、神态、语言和环境细节表现情绪，少用“他很紧张”“他很害怕”这类直接判断。' },
  { id: 'f-e8-1', subject: 'english', chapterId: 'e8', front: '细节理解题如何避免被原词复现误导？', back: '回原文核对题干关键词，注意同义替换以及范围、时间、因果、主体是否被偷换；原词照搬不一定是答案。' },
  { id: 'f-e8-2', subject: 'english', chapterId: 'e8', front: 'What is the text mainly about? 这类题看哪里？', back: '优先看首尾段、各段主题句和反复出现的核心词；标题要覆盖全文，不能只概括一段。' },
];

QUESTIONS.push(...NEW_QUESTIONS);
FLASHCARDS.push(...NEW_FLASHCARDS);
