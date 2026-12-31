/* 格物计划 · 英语一级学科 · 首批 5 个知识模块
 * 依据普通高中英语课程标准、人教版/外研版教材与写作资料整理。
 */

const ENGLISH_CHAPTERS = [
  {
    id: 'e1',
    subject: 'english',
    no: 1,
    stages: ['g1'],
    title: '时态、语态与主谓一致',
    tag: '句子先写对',
    subtitle: '先问时间，再问主语，最后问主动还是被动。',
    summary: '梳理高中核心时态的用法、被动语态的构成和主谓一致的常见情形，把“动词形式”放回语境判断。',
    keywords: ['一般时', '完成时', '进行时', '被动语态', '主谓一致'],
    concepts: [
      {
        t: '一般时与进行时',
        d: '一般现在时表示习惯、事实和按计划安排的动作；一般过去时表示过去发生的动作或状态。进行时强调某个时间点正在发生，或按计划将要发生。时间状语和上下文是判断时态的第一依据。',
      },
      {
        t: '完成时',
        f: 'have/has + done；had + done',
        d: '现在完成时连接过去与现在，常与 already、yet、since、for、so far 连用；过去完成时表示“过去的过去”。瞬间动词的完成时不能与一段时间状语直接连用，要换成延续性表达。',
      },
      {
        t: '被动语态',
        f: 'be + done',
        d: '被动语态由“be + 过去分词”构成，be 随时态和主语变化。不及物动词没有被动语态；感官动词、使役动词和短语动词变被动时，要保留原来的介词或结构。',
      },
      {
        t: '主谓一致',
        d: '主谓一致看真正的主语，不看介词短语中的名词。集合名词、不定代词、there be 句型、并列主语和“the number of / a number of”都有固定规则；先找主语中心词再判断单复数。',
      },
    ],
    traps: [
      '只凭中文意思判断时态，忽略时间状语和上下文。',
      '瞬间动词用完成时与 for/since 一段时间连用。',
      '被动语态漏掉 be 或过去分词写错。',
      '主谓一致只看紧挨着动词的名词，没有找真正主语。',
    ],
    example: {
      q: 'Correct the sentence: He has bought the bike for three years.',
      steps: [
        'bought 是瞬间动词，不能与 for three years 连用。',
        '表示“拥有”的状态持续，应用 have had。',
        'Correct: He has had the bike for three years.',
      ],
      a: 'He has had the bike for three years.',
    },
    memory: '时态看时间，语态看主语动作关系，主谓一致找中心词。',
    source: '人教版《英语》必修第一至三册；普通高中英语课程标准',
  },
  {
    id: 'e2',
    subject: 'english',
    no: 2,
    stages: ['g1', 'g2'],
    title: '非谓语动词与三大从句',
    tag: '连接与修饰',
    subtitle: '一个句子只能有一个谓语，其他动词要想办法“降级”。',
    summary: '掌握不定式、动名词和分词的句法功能，再连接名词性从句、定语从句和状语从句，做到长句中主干清楚、关系明确。',
    keywords: ['非谓语', '名词性从句', '定语从句', '状语从句'],
    concepts: [
      {
        t: '非谓语动词',
        d: '一个简单句一般只有一个谓语。to do 表目的、将来或不定动作；doing 表主动、进行或名词性功能；done 表被动、完成。判断非谓语先看它和逻辑主语的关系，再看它在句中的成分。',
      },
      {
        t: '名词性从句',
        d: '主语从句、宾语从句、表语从句和同位语从句都属于名词性从句。连接词 that、whether/if、what、who、which、when、where、why、how 要根据从句缺什么成分和句意选择；注意语序用陈述语序。',
      },
      {
        t: '定语从句',
        d: '定语从句修饰名词或代词。关系代词 that/which/who/whom/whose 在从句中作主语、宾语或定语；关系副词 when/where/why 作状语。介词提前时，指物用 which，指人用 whom。',
      },
      {
        t: '状语从句',
        d: '时间、条件、原因、让步、结果、目的和方式状语从句用相应的连词。注意“主将从现”、since 的不同含义，以及 although/though 与 but 不能同时使用。',
      },
    ],
    traps: [
      '一个句子中出现两个谓语，却没有连词。',
      '非谓语逻辑主语判断错误，主动和被动混用。',
      '定语从句关系词在从句中作宾语还在作状语分不清。',
      '名词性从句仍用疑问语序，或 that/whether 漏用。',
    ],
    example: {
      q: 'Combine: The book is written by a teacher. It is popular with students. (用非谓语改写)',
      steps: [
        'The book 与 write 是被动关系，用过去分词。',
        'The book written by a teacher is popular with students.',
      ],
      a: 'The book written by a teacher is popular with students.',
    },
    memory: '先找谓语，再判断非谓语；从句看缺什么成分，再看句意。',
    source: '人教版《英语》必修与选择性必修；普通高中英语课程标准',
  },
  {
    id: 'e3',
    subject: 'english',
    no: 3,
    stages: ['g2', 'g3'],
    title: '特殊句式',
    tag: '突出与变化',
    subtitle: '不是多写难句，而是在需要强调时换一种说法。',
    summary: '学习倒装、强调、虚拟语气和省略，让写作在表达重点、语气和逻辑时更有层次，同时避免为了炫技而堆砌。',
    keywords: ['倒装', '强调句', '虚拟语气', '省略'],
    concepts: [
      {
        t: '倒装',
        d: '否定词或“only + 状语”置于句首时用部分倒装；so/such...that 结构可倒装；as/though 引导让步状语从句时可倒装。倒装的目的通常是强调，不是改变时态。',
      },
      {
        t: '强调句',
        f: 'It is/was + 被强调部分 + that/who + 其他',
        d: '强调句去掉 It is/was 和 that/who 后，剩余成分仍能组成完整句子。强调人时可用 who，强调其他成分用 that；不要与定语从句混淆。',
      },
      {
        t: '虚拟语气',
        d: '与现在、过去、将来事实相反的条件句分别用不同的动词形式；wish、would rather、as if 等后的虚拟需要掌握。if 条件句可省略 if 并倒装（were/had/should 提前）。',
      },
      {
        t: '省略与替代',
        d: '状语从句中主语与主句一致且含 be 动词时，可省略“主语 + be”。so/neither/nor 用于表示“也/也不”，注意助动词和主语顺序；替代词 one/that/those 要与先行词保持一致。',
      },
    ],
    traps: [
      '倒装句只倒装助动词，没有把实义动词还原。',
      '强调句与定语从句混淆，去掉框架后句子不完整。',
      '虚拟语气时态套错，或 if 省略后没有倒装。',
      '省略句把不该省的主语或谓语省掉，造成歧义。',
    ],
    example: {
      q: 'Rewrite with emphasis: I met Tom in the library yesterday.',
      steps: [
        '强调地点：It was in the library that I met Tom yesterday.',
        '强调时间：It was yesterday that I met Tom in the library.',
        '强调人：It was Tom that/who I met in the library yesterday.',
      ],
      a: 'It was in the library that I met Tom yesterday.',
    },
    memory: '特殊句式是强调工具，不是难度标签；先保证句子完整，再谈变化。',
    source: '人教版《英语》必修与选择性必修；普通高中英语课程标准',
  },
  {
    id: 'e4',
    subject: 'english',
    no: 4,
    stages: ['g1', 'g2', 'g3'],
    title: '应用文写作',
    tag: '把信息写清楚',
    subtitle: '先完成任务，再谈高级；格式、要点和语气缺一不可。',
    summary: '覆盖书信、邮件、通知、演讲稿、介绍和建议信等常见应用文，训练审题、要点覆盖、段落展开和礼貌得体的语言。',
    keywords: ['格式', '要点', '语气', '书信', '演讲稿'],
    concepts: [
      {
        t: '审题与结构',
        d: '先确定文体、读者、目的和要点；应用文一般分三段：开头点明身份和目的，中间按要点展开，结尾表达期待或感谢。不要漏掉题目中的时间、地点、对象和任务。',
      },
      {
        t: '常见开头与结尾',
        d: '开头可用“I am writing to...”说明目的；结尾可根据场景用“I would appreciate it if...”“I am looking forward to...”等。语气要符合对象：给朋友自然，给学校或机构正式。',
      },
      {
        t: '要点展开',
        d: '每个要点至少写一至两句，用“要点 + 具体信息 + 目的/效果”展开。不要只罗列短句，也不要用与任务无关的复杂句堆砌。连接词让段落有层次，但不要机械套用。',
      },
      {
        t: '语言准确性',
        d: '先保证时态、主谓一致、搭配和拼写正确，再用恰当的连接、非谓语和从句提升表达。高级表达必须服务于内容，不能为了“高级”牺牲清晰和得体。',
      },
    ],
    traps: [
      '遗漏题目要求或要点，只写开头结尾。',
      '格式错误：书信没有称呼或落款，通知时间地点不明确。',
      '语气不得体：给老师的信使用过于随意的口语。',
      '堆砌长难句，导致语法错误和意思不清。',
    ],
    example: {
      q: 'Write a short email to your teacher asking for help with a math problem.',
      steps: [
        'Opening: I am writing to ask for your help with a math problem.',
        'Body: state the problem, what you have tried, and what you need.',
        'Closing: thank the teacher and ask when he/she is available.',
        'Use a formal, polite tone and include a subject line.',
      ],
      a: 'Subject: Request for help with a math problem. Use a polite three-paragraph structure and cover all task points clearly.',
    },
    memory: '应用文先审题列点，再写成三段；准确和得体优先于“高级”。',
    source: '人教版《英语》必修与选择性必修；《【英语34】高中英语写作：15个经典句型+50句黄金句子》',
  },
  {
    id: 'e5',
    subject: 'english',
    no: 5,
    stages: ['g2', 'g3'],
    title: '读后续写',
    tag: '把故事接顺',
    subtitle: '不是续写情节，而是承接人物、冲突和情感。',
    summary: '从读懂原文、确定人物和冲突开始，规划情节走向、情绪变化和结尾回扣，用具体动作、语言、心理和环境描写完成续写。',
    keywords: ['原文理解', '情节', '情绪', '动作描写', '结尾回扣'],
    concepts: [
      {
        t: '读懂原文与人物',
        d: '读后续写先抓人物关系、核心冲突、故事背景和已知结尾。续写不能改变原文设定，也不能突然引入无关人物；每段首句是重要线索，必须顺着写。',
      },
      {
        t: '两段情节规划',
        d: '第一段通常解决眼前冲突或推进关键行动，第二段收束情绪和主题。两段之间要有因果或时间衔接，不要把情节写成流水账，也不要留下未解决的悬念。',
      },
      {
        t: '情绪变化与细节描写',
        d: '用动作、语言、心理和环境描写表现情绪，而不是只写“he was very happy”。情绪变化要自然：害怕→犹豫→鼓起勇气→释然，每一层都要有触发事件。',
      },
      {
        t: '结尾与语言',
        d: '结尾要回扣原文人物、主题或首段线索，避免空泛说教。语言先求准确、连贯，再用非谓语、从句和具体动词提升画面感；每段结尾尽量不要突然结束。',
      },
    ],
    traps: [
      '脱离原文人物关系和冲突，另起炉灶。',
      '两段之间没有过渡，或第一段把情节全部解决，第二段无话可写。',
      '只叙述情节，缺少动作、语言和心理细节。',
      '结尾强行升华，与故事本身没有关系。',
    ],
    example: {
      q: '续写时，原文的冲突是“男孩不敢在班级演讲”，第一段首句是“The next morning, he stood at the classroom door.” 请写出第一段的走向。',
      steps: [
        '承接首句：他站在教室门口，紧张、犹豫。',
        '触发事件：朋友的鼓励或老师的提醒。',
        '行动：他深呼吸，走进教室。',
        '结尾留钩子：站上讲台的那一刻，仍然紧张。',
      ],
      a: '第一段围绕“门口犹豫—得到鼓励—走进教室—站上讲台”展开，第二段再解决演讲过程与情绪转变。',
    },
    memory: '读后续写：先接人物，再接冲突；两段有因果，细节有动作，结尾有回扣。',
    source: '普通高中英语课程标准；人教版《英语》选择性必修；高考英语读后续写公开试题与写作资料',
  },
];

CHAPTERS.push(...ENGLISH_CHAPTERS);
