/* 格物计划 · 原创练习 30 题 + 主动回忆卡 42 张
 * 题目为基于知识模块的原创演练题，不是高考真题。
 */

const QUESTIONS = [
  /* 物理 10 题 */
  {
    id: 'q-p1-1', subject: 'physics', chapterId: 'p1', level: '基础', tag: '匀变速',
    stem: '物体做匀加速直线运动，初速度为 2 m/s，加速度为 2 m/s²，则 3 s 末的速度为（　）。',
    options: ['6 m/s', '8 m/s', '10 m/s', '12 m/s'], answer: 1,
    explain: '由 v = v₀ + at，得 v = 2 + 2×3 = 8 m/s。',
  },
  {
    id: 'q-p1-2', subject: 'physics', chapterId: 'p1', level: '进阶', tag: '刹车问题',
    stem: '汽车以 10 m/s 的速度行驶，刹车时加速度大小为 2 m/s²。刹车后 6 s 内的位移为（　）。',
    options: ['24 m', '25 m', '30 m', '36 m'], answer: 1,
    explain: '先求停止时间 t停 = v₀/a = 5 s。6 s 时汽车已停止，位移 x = v₀²/(2a) = 25 m。直接代时间会错算成 24 m。',
  },
  {
    id: 'q-p2-3', subject: 'physics', chapterId: 'p2', level: '基础', tag: '牛顿第二定律',
    stem: '质量为 2 kg 的物体放在水平面上，受到 6 N 的水平拉力，物体与水平面间的滑动摩擦力为 2 N。物体的加速度大小为（　）。',
    options: ['1 m/s²', '2 m/s²', '3 m/s²', '4 m/s²'], answer: 1,
    explain: '合力 F合 = 6 − 2 = 4 N，由 F合 = ma 得 a = 4/2 = 2 m/s²。',
  },
  {
    id: 'q-p2-4', subject: 'physics', chapterId: 'p2', level: '基础', tag: '超重失重',
    stem: '某人站在电梯里，电梯正在减速上升。此时人对电梯地板的压力与其重力相比（　）。',
    options: ['大于重力', '等于重力', '小于重力', '无法判断'], answer: 2,
    explain: '电梯减速上升，加速度方向向下，属于失重状态，人对地板的压力小于重力。注意判断超重、失重看加速度方向，不看速度方向。',
  },
  {
    id: 'q-p3-5', subject: 'physics', chapterId: 'p3', level: '基础', tag: '平抛运动',
    stem: '从高 20 m 处以 10 m/s 的速度水平抛出一小球，不计空气阻力，g 取 10 m/s²。小球在空中运动的时间为（　）。',
    options: ['1 s', '2 s', '3 s', '4 s'], answer: 1,
    explain: '平抛运动的竖直分运动为自由落体运动：h = ½gt²，t = √(2h/g) = √(40/10) = 2 s。时间与水平初速度无关。',
  },
  {
    id: 'q-p3-6', subject: 'physics', chapterId: 'p3', level: '基础', tag: '卫星运动',
    stem: '地球同步卫星与绕地球做匀速圆周运动的近地卫星相比，同步卫星的（　）。',
    options: ['线速度更大', '角速度更大', '周期更长', '向心加速度更大'], answer: 2,
    explain: '同步卫星的轨道半径远大于近地卫星。由“高轨低速长周期”可知，其线速度、角速度、向心加速度较小，周期较长。',
  },
  {
    id: 'q-p4-7', subject: 'physics', chapterId: 'p4', level: '基础', tag: '重力做功',
    stem: '质量为 2 kg 的物体从静止开始自由下落，不计空气阻力，g 取 10 m/s²。下落 2 s 内重力做的功为（　）。',
    options: ['200 J', '400 J', '800 J', '0 J'], answer: 1,
    explain: '下落高度 h = ½gt² = ½×10×4 = 20 m，重力做功 W = mgh = 2×10×20 = 400 J。',
  },
  {
    id: 'q-p5-8', subject: 'physics', chapterId: 'p5', level: '进阶', tag: '电容器',
    stem: '平行板电容器与电源保持连接。若将两极板间距离增大，其他条件不变，则（　）。',
    options: ['电容器的电容增大', '极板间电场强度增大', '极板上的电荷量减小', '极板间电压增大'], answer: 2,
    explain: '与电源保持连接时电压 U 不变。板间距 d 增大，由 C ∝ S/d 知电容 C 减小，Q = CU 减小；E = U/d 减小。故只有“极板上的电荷量减小”正确。',
  },
  {
    id: 'q-p6-9', subject: 'physics', chapterId: 'p6', level: '基础', tag: '楞次定律',
    stem: '关于楞次定律，下列说法正确的是（　）。',
    options: [
      '感应电流的磁场总是与原磁场方向相反',
      '感应电流的磁场总要阻碍引起它的磁通量变化',
      '磁通量越大，感应电动势越大',
      '磁通量变化越慢，感应电动势越大',
    ],
    answer: 1,
    explain: '楞次定律可概括为“增反减同”：感应电流的磁场总要阻碍引起它的磁通量变化，不是总与原磁场反向。感应电动势大小由磁通量变化率决定（E = nΔΦ/Δt），与磁通量大小无关。',
  },
  {
    id: 'q-p7-10', subject: 'physics', chapterId: 'p7', level: '基础', tag: '光电效应',
    stem: '用频率为 ν 的光照射某金属，恰好发生光电效应。若保持光强不变，增大入射光的频率，则（　）。',
    options: ['光电子的最大初动能增大', '光电子的最大初动能减小', '仍不能发生光电效应', '饱和光电流一定增大'], answer: 0,
    explain: '发生光电效应的条件是入射光频率大于极限频率。由 Ekmax = hν − W₀，增大频率 ν 时最大初动能增大。保持光强不变，频率增大时光子数减少，饱和光电流不一定增大。',
  },

  /* 化学 10 题 */
  {
    id: 'q-c1-1', subject: 'chemistry', chapterId: 'c1', level: '基础', tag: '气体摩尔体积',
    stem: '标准状况下，2.24 L O₂ 的物质的量为（　）。',
    options: ['0.05 mol', '0.10 mol', '0.50 mol', '1.00 mol'], answer: 1,
    explain: '标准状况下气体摩尔体积约为 22.4 L/mol，n = V/Vₘ = 2.24/22.4 = 0.10 mol。',
  },
  {
    id: 'q-c1-2', subject: 'chemistry', chapterId: 'c1', level: '基础', tag: '物质的量浓度',
    stem: '0.1 mol/L Na₂SO₄ 溶液中，Na⁺ 的物质的量浓度为（　）。',
    options: ['0.05 mol/L', '0.1 mol/L', '0.2 mol/L', '0.4 mol/L'], answer: 2,
    explain: '每 1 mol Na₂SO₄ 电离出 2 mol Na⁺，所以 c(Na⁺) = 2 × 0.1 = 0.2 mol/L。注意不要漏掉化学式中的离子个数。',
  },
  {
    id: 'q-c2-3', subject: 'chemistry', chapterId: 'c2', level: '基础', tag: '过氧化钠',
    stem: 'Na₂O₂ 中阴、阳离子的个数比为（　）。',
    options: ['1:1', '1:2', '2:1', '1:3'], answer: 1,
    explain: 'Na₂O₂ 由 Na⁺ 和 O₂²⁻ 构成，阴离子为 1 个 O₂²⁻，阳离子为 2 个 Na⁺，所以阴、阳离子个数比为 1:2。不要误写成 Na⁺ 与 O²⁻ 的组合。',
  },
  {
    id: 'q-c3-4', subject: 'chemistry', chapterId: 'c3', level: '基础', tag: '元素周期律',
    stem: '下列关于元素周期律的说法正确的是（　）。',
    options: [
      'Na、Mg、Al 的原子半径依次增大',
      '同周期主族元素从左到右，金属性逐渐增强',
      'Na、Mg、Al 的原子半径依次减小',
      '同主族元素从上到下，非金属性逐渐增强',
    ],
    answer: 2,
    explain: 'Na、Mg、Al 同周期，从左到右核电荷数增多，原子半径依次减小；同周期金属性减弱，同主族从上到下金属性增强、非金属性减弱。',
  },
  {
    id: 'q-c4-5', subject: 'chemistry', chapterId: 'c4', level: '基础', tag: '原电池',
    stem: '关于锌铜原电池（电解质为稀硫酸），下列说法正确的是（　）。',
    options: ['锌片是正极', '铜片上有氢气产生', '电子由铜片经导线流向锌片', '溶液中 H⁺ 向负极移动'],
    answer: 1,
    explain: '锌比铜活泼，锌为负极、铜为正极；负极 Zn 失电子，正极上 H⁺ 得电子生成 H₂，所以铜片上产生氢气。电子由锌经导线流向铜，H⁺ 向正极移动。',
  },
  {
    id: 'q-c5-6', subject: 'chemistry', chapterId: 'c5', level: '基础', tag: '平衡移动',
    stem: '对于反应 N₂(g) + 3H₂(g) ⇌ 2NH₃(g) ΔH < 0，下列措施能使平衡向正反应方向移动的是（　）。',
    options: ['升高温度', '加入催化剂', '增大压强', '减小 N₂ 的浓度'], answer: 2,
    explain: '该反应正反应气体分子数减少，增大压强平衡向气体分子数减少的方向（正向）移动。正反应放热，升温平衡逆向移动；催化剂不改变平衡；减小 N₂ 浓度平衡逆向移动。',
  },
  {
    id: 'q-c5-7', subject: 'chemistry', chapterId: 'c5', level: '进阶', tag: '弱酸稀释',
    stem: '常温下，将 0.1 mol/L 的醋酸溶液加水稀释 10 倍，下列判断正确的是（　）。',
    options: ['c(H⁺) 变为原来的 1/10', 'pH 增大 1', '醋酸的电离程度增大', 'c(OH⁻) 减小'],
    answer: 2,
    explain: '醋酸是弱酸，稀释促进电离，电离程度增大。但 H⁺ 的物质的量增加，c(H⁺) 减小不到原来的 1/10，pH 增大不到 1；温度不变，Kw 不变，c(OH⁻) 增大。',
  },
  {
    id: 'q-c6-8', subject: 'chemistry', chapterId: 'c6', level: '基础', tag: '酯化反应',
    stem: '乙酸与乙醇在浓硫酸、加热条件下生成乙酸乙酯，该反应的类型是（　）。',
    options: ['取代反应', '加成反应', '消去反应', '加聚反应'], answer: 0,
    explain: '乙酸与乙醇的酯化反应是“酸脱羟基、醇脱氢”，生成酯和水，属于取代反应。',
  },
  {
    id: 'q-c7-9', subject: 'chemistry', chapterId: 'c7', level: '基础', tag: '误差分析',
    stem: '配制一定物质的量浓度的 NaOH 溶液时，定容时俯视容量瓶刻度线，则所配溶液的浓度（　）。',
    options: ['偏高', '偏低', '不变', '无法判断'], answer: 0,
    explain: '俯视刻度线时，实际液面低于刻度线，溶液体积偏小。溶质的物质的量不变，由 c = n/V 可知浓度偏高。',
  },
  {
    id: 'q-c7-10', subject: 'chemistry', chapterId: 'c7', level: '基础', tag: '分液',
    stem: '用分液漏斗分离互不相溶的两种液体时，下列操作正确的是（　）。',
    options: [
      '上层液体从下口放出，下层液体从上口倒出',
      '下层液体从下口放出，上层液体从上口倒出',
      '两层液体都从下口放出',
      '振荡后静置，两层液体一起倒出',
    ],
    answer: 1,
    explain: '分液时，下层液体从分液漏斗下口放出，上层液体从上口倒出，避免上层液体被下口残留的液体污染。',
  },

  /* 生物 10 题 */
  {
    id: 'q-b1-1', subject: 'biology', chapterId: 'b1', level: '基础', tag: '原核与真核',
    stem: '真核细胞与原核细胞最主要的区别是（　）。',
    options: ['有无细胞壁', '有无以核膜为界限的细胞核', '有无核糖体', '有无 DNA'], answer: 1,
    explain: '真核细胞有以核膜为界限的细胞核，原核细胞没有；两者都有细胞膜、细胞质、核糖体和 DNA。',
  },
  {
    id: 'q-b1-2', subject: 'biology', chapterId: 'b1', level: '基础', tag: '主动运输',
    stem: '下列关于主动运输的叙述，正确的是（　）。',
    options: [
      '物质顺浓度梯度运输',
      '需要载体蛋白，但不消耗能量',
      '物质逆浓度梯度运输，需要载体蛋白并消耗能量',
      '只能运输大分子物质',
    ],
    answer: 2,
    explain: '主动运输的特点是逆浓度梯度、需要载体蛋白、消耗能量。顺浓度梯度且需要载体但不耗能的是协助扩散；大分子物质通过胞吞、胞吐运输。',
  },
  {
    id: 'q-b2-3', subject: 'biology', chapterId: 'b2', level: '基础', tag: '有氧呼吸',
    stem: '有氧呼吸过程中，产生 CO₂ 的阶段和场所分别是（　）。',
    options: ['第一阶段、细胞质基质', '第二阶段、线粒体基质', '第三阶段、线粒体内膜', '第二阶段、细胞质基质'], answer: 1,
    explain: '有氧呼吸第二阶段在线粒体基质中进行，丙酮酸和水分解产生 CO₂ 和 NADH；第三阶段在线粒体内膜上产生水，不是 CO₂。',
  },
  {
    id: 'q-b2-4', subject: 'biology', chapterId: 'b2', level: '基础', tag: '光合作用',
    stem: '光合作用光反应发生的场所和产物是（　）。',
    options: [
      '类囊体薄膜上；ATP、NADPH 和 O₂',
      '叶绿体基质中；ATP、NADPH 和 O₂',
      '类囊体薄膜上；糖类和 H₂O',
      '叶绿体基质中；糖类和 CO₂',
    ],
    answer: 0,
    explain: '光反应在类囊体薄膜上进行，水的光解产生 O₂ 和 NADPH，同时合成 ATP；暗反应在叶绿体基质中进行，固定 CO₂ 生成糖类。',
  },
  {
    id: 'q-b3-5', subject: 'biology', chapterId: 'b3', level: '基础', tag: '分离定律',
    stem: '基因分离定律的实质是（　）。',
    options: [
      '减数第一次分裂后期，等位基因随同源染色体分开而分离',
      '减数第二次分裂后期，相同基因随姐妹染色单体分开而分离',
      '有丝分裂后期，等位基因分离',
      '受精作用时，雌雄配子随机结合',
    ],
    answer: 0,
    explain: '分离定律的实质是减数第一次分裂后期，等位基因随同源染色体的分开而分离，分别进入两个配子中。',
  },
  {
    id: 'q-b3-6', subject: 'biology', chapterId: 'b3', level: '基础', tag: '碱基计算',
    stem: '某双链 DNA 分子中，腺嘌呤 A 占全部碱基的 30%，则鸟嘌呤 G 占全部碱基的（　）。',
    options: ['10%', '20%', '30%', '40%'], answer: 1,
    explain: '双链 DNA 中 A = T = 30%，所以 A + T = 60%，G + C = 40%；又 G = C，所以 G = 20%。',
  },
  {
    id: 'q-b4-7', subject: 'biology', chapterId: 'b4', level: '基础', tag: '变异与进化',
    stem: '关于生物变异与进化，下列说法正确的是（　）。',
    options: [
      '基因突变一定改变生物性状',
      '基因重组能产生新的基因',
      '基因突变是产生新基因的途径',
      '自然选择决定变异的方向',
    ],
    answer: 2,
    explain: '基因突变是产生新基因的途径，但不一定改变性状（如密码子简并、隐性突变）；基因重组不产生新基因；自然选择决定生物进化的方向，变异是不定向的。',
  },
  {
    id: 'q-b5-8', subject: 'biology', chapterId: 'b5', level: '基础', tag: '突触传递',
    stem: '兴奋在突触处只能单向传递，原因是（　）。',
    options: [
      '突触前膜释放神经递质需要能量',
      '神经递质只能由突触前膜释放，作用于突触后膜上的受体',
      '突触后膜不能产生电位变化',
      '兴奋在神经纤维上只能单向传导',
    ],
    answer: 1,
    explain: '神经递质储存在突触前膜内的小泡中，只能由突触前膜释放并作用于突触后膜上的受体，因此兴奋在突触处只能单向传递。',
  },
  {
    id: 'q-b6-9', subject: 'biology', chapterId: 'b6', level: '基础', tag: '能量流动',
    stem: '生态系统中能量流动的特点是（　）。',
    options: ['单向流动、逐级递减', '单向流动、循环利用', '双向流动、逐级递减', '循环流动、逐级递增'], answer: 0,
    explain: '能量流动是单向的，且逐级递减，相邻营养级间的能量传递效率约为 10%～20%；物质循环具有全球性和反复利用的特点。',
  },
  {
    id: 'q-b7-10', subject: 'biology', chapterId: 'b7', level: '基础', tag: '基因工程',
    stem: '基因工程的核心步骤是（　）。',
    options: ['获取目的基因', '构建基因表达载体', '将目的基因导入受体细胞', '目的基因的检测与鉴定'], answer: 1,
    explain: '基因工程的核心是构建基因表达载体，使目的基因能够在受体细胞中稳定存在、表达并遗传给下一代。',
  },
];

const FLASHCARDS = [
  /* 物理 */
  { id: 'f-p1-1', subject: 'physics', chapterId: 'p1', front: '匀变速直线运动三式，各缺少哪个量？', back: 'v = v₀ + at（缺 x）；x = v₀t + ½at²（缺 v）；v² − v₀² = 2ax（缺 t）。' },
  { id: 'f-p1-2', subject: 'physics', chapterId: 'p1', front: '处理刹车问题，第一步做什么？', back: '先求停止时间 t停 = v₀/a，判断题目所给时间是否超过停止时间，再选公式。' },
  { id: 'f-p2-1', subject: 'physics', chapterId: 'p2', front: '整体法与隔离法各求什么？', back: '整体法求系统加速度；隔离法求物体之间的内力。' },
  { id: 'f-p2-2', subject: 'physics', chapterId: 'p2', front: '超重和失重如何判断？', back: '看加速度方向：加速度向上超重，加速度向下失重；不由速度方向判断。' },
  { id: 'f-p3-1', subject: 'physics', chapterId: 'p3', front: '平抛运动的时间由什么决定？', back: '由下落高度决定，t = √(2h/g)，与水平初速度无关。' },
  { id: 'f-p3-2', subject: 'physics', chapterId: 'p3', front: '“高轨低速长周期”怎么用？', back: '卫星轨道半径越大，线速度、角速度、向心加速度越小，周期越长。' },
  { id: 'f-p4-1', subject: 'physics', chapterId: 'p4', front: '动能定理的表达式和适用特点？', back: 'W合 = ½mv² − ½mv₀²；只关心初末动能，适合变力、曲线和分段过程。' },
  { id: 'f-p4-2', subject: 'physics', chapterId: 'p4', front: '碰撞问题要同时检查什么？', back: '动量守恒、动能不增加、速度协调（后面的物体不能穿过前面的物体）。' },
  { id: 'f-p5-1', subject: 'physics', chapterId: 'p5', front: 'E = F/q 与 E = kQ/r² 有什么区别？', back: '前者是电场强度的定义式，后者是点电荷场强的决定式。' },
  { id: 'f-p5-2', subject: 'physics', chapterId: 'p5', front: '测电源电动势和内阻的 U-I 图像怎么读？', back: '纵截距为电动势 E，斜率绝对值为内阻 r。' },
  { id: 'f-p6-1', subject: 'physics', chapterId: 'p6', front: '安培力、洛伦兹力和感应电流的方向，各用什么定则？', back: '安培力和洛伦兹力用左手定则；感应电流方向用右手定则。' },
  { id: 'f-p6-2', subject: 'physics', chapterId: 'p6', front: '产生感应电流的条件是什么？', back: '穿过闭合回路的磁通量发生变化；磁通量很大但不变，没有感应电流。' },
  { id: 'f-p7-1', subject: 'physics', chapterId: 'p7', front: '光电效应方程是什么？', back: 'Ekmax = hν − W₀；频率决定最大初动能，光强决定饱和光电流。' },
  { id: 'f-p7-2', subject: 'physics', chapterId: 'p7', front: '全反射的条件是什么？', back: '光从光密介质射向光疏介质，且入射角不小于临界角，sinC = 1/n。' },

  /* 化学 */
  { id: 'f-c1-1', subject: 'chemistry', chapterId: 'c1', front: '使用 22.4 L/mol 的两个前提？', back: '标准状况；该物质在标准状况下是气体。' },
  { id: 'f-c1-2', subject: 'chemistry', chapterId: 'c1', front: '氧化还原反应配平的突破口？', back: '先根据得失电子守恒，再配电荷和质量。' },
  { id: 'f-c2-1', subject: 'chemistry', chapterId: 'c2', front: 'Na₂O₂ 与水、CO₂ 反应的共同产物？', back: '都生成 O₂；Na₂O₂ 可作供氧剂。' },
  { id: 'f-c2-2', subject: 'chemistry', chapterId: 'c2', front: 'Fe²⁺ 和 Fe³⁺ 如何检验？', back: 'Fe³⁺ 用 KSCN 溶液变红；Fe²⁺ 先加 KSCN 不变红，再加氯水变红。' },
  { id: 'f-c3-1', subject: 'chemistry', chapterId: 'c3', front: '同周期主族元素从左到右有什么递变？', back: '原子半径减小，金属性减弱，非金属性增强。' },
  { id: 'f-c3-2', subject: 'chemistry', chapterId: 'c3', front: '氢键是化学键吗？', back: '不是；氢键属于分子间作用力，会影响熔沸点等物理性质。' },
  { id: 'f-c4-1', subject: 'chemistry', chapterId: 'c4', front: '原电池与电解池的电极反应类型？', back: '原电池：负极氧化、正极还原；电解池：阳极氧化、阴极还原。' },
  { id: 'f-c4-2', subject: 'chemistry', chapterId: 'c4', front: '钢铁吸氧腐蚀和析氢腐蚀的条件？', back: '酸性较强时以析氢腐蚀为主；弱酸性或中性时以吸氧腐蚀为主。' },
  { id: 'f-c5-1', subject: 'chemistry', chapterId: 'c5', front: '平衡常数 K 受哪些因素影响？', back: '只受温度影响；浓度、压强、催化剂通常不改变 K。' },
  { id: 'f-c5-2', subject: 'chemistry', chapterId: 'c5', front: '盐类水解的实质是什么？', back: '弱离子结合水电离出的 H⁺ 或 OH⁻，促进水的电离。' },
  { id: 'f-c6-1', subject: 'chemistry', chapterId: 'c6', front: '苯能使溴水褪色吗？', back: '苯能萃取溴水中的溴，使水层褪色，但不是因为发生加成反应。' },
  { id: 'f-c6-2', subject: 'chemistry', chapterId: 'c6', front: '检验碳碳双键优先用什么试剂？', back: '溴水（或溴的四氯化碳溶液）；酸性 KMnO₄ 会受醛、醇等干扰。' },
  { id: 'f-c7-1', subject: 'chemistry', chapterId: 'c7', front: '容量瓶能用来溶解固体吗？', back: '不能；容量瓶只用于配制溶液，不能溶解、稀释或长期储存溶液。' },
  { id: 'f-c7-2', subject: 'chemistry', chapterId: 'c7', front: '检验 SO₄²⁻ 的正确顺序？', back: '先加足量稀盐酸排除干扰，再加 BaCl₂ 溶液。' },

  /* 生物 */
  { id: 'f-b1-1', subject: 'biology', chapterId: 'b1', front: '真核细胞与原核细胞最主要的区别？', back: '有无以核膜为界限的细胞核。' },
  { id: 'f-b1-2', subject: 'biology', chapterId: 'b1', front: '主动运输的三个关键词？', back: '逆浓度梯度、需要载体蛋白、消耗能量。' },
  { id: 'f-b2-1', subject: 'biology', chapterId: 'b2', front: '有氧呼吸三个阶段的场所？', back: '细胞质基质、线粒体基质、线粒体内膜。' },
  { id: 'f-b2-2', subject: 'biology', chapterId: 'b2', front: '光反应与暗反应的场所和物质联系？', back: '光反应在类囊体薄膜，产生 ATP 和 NADPH；暗反应在叶绿体基质，消耗 ATP 和 NADPH 还原 CO₂。' },
  { id: 'f-b3-1', subject: 'biology', chapterId: 'b3', front: '分离定律和自由组合定律发生在什么时候？', back: '减数第一次分裂后期。' },
  { id: 'f-b3-2', subject: 'biology', chapterId: 'b3', front: 'DNA 复制为什么能准确进行？', back: '双螺旋结构提供精确模板，碱基互补配对保证复制准确。' },
  { id: 'f-b4-1', subject: 'biology', chapterId: 'b4', front: '基因突变和基因重组，哪个产生新基因？', back: '基因突变产生新基因；基因重组只是重新组合已有基因。' },
  { id: 'f-b4-2', subject: 'biology', chapterId: 'b4', front: '新物种形成的标志是什么？', back: '生殖隔离。' },
  { id: 'f-b5-1', subject: 'biology', chapterId: 'b5', front: '兴奋在突触处为什么单向传递？', back: '神经递质只能由突触前膜释放，作用于突触后膜上的受体。' },
  { id: 'f-b5-2', subject: 'biology', chapterId: 'b5', front: '生长素作用的两重性指什么？', back: '低浓度促进生长，高浓度抑制生长；不同器官敏感程度不同：根 > 芽 > 茎。' },
  { id: 'f-b6-1', subject: 'biology', chapterId: 'b6', front: '能量在相邻营养级间的传递效率是多少？', back: '一般为 10%～20%；能量流动单向、逐级递减。' },
  { id: 'f-b6-2', subject: 'biology', chapterId: 'b6', front: '生态系统自我调节能力的基础是什么？', back: '负反馈调节。' },
  { id: 'f-b7-1', subject: 'biology', chapterId: 'b7', front: '基因工程的核心步骤是什么？', back: '构建基因表达载体。' },
  { id: 'f-b7-2', subject: 'biology', chapterId: 'b7', front: '植物组织培养的原理是什么？', back: '植物细胞的全能性。' },
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { QUESTIONS, FLASHCARDS };
}
