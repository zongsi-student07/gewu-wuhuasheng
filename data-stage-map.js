/* 格物计划 · 学段与来源字段补齐
 * 现有学科模块按“新课标 + 人教/统编常见进度”标注学段；
 * 高二包含高一，高三包含全量，供第一轮学段筛选使用。
 */

const CHAPTER_STAGE_MAP = {
  p1: ['g1'],
  p2: ['g1'],
  p3: ['g1'],
  p4: ['g1', 'g2'],
  p5: ['g2'],
  p6: ['g2'],
  p7: ['g3'],
  c1: ['g1'],
  c2: ['g1'],
  c3: ['g1', 'g2'],
  c4: ['g1', 'g2'],
  c5: ['g2'],
  c6: ['g2', 'g3'],
  c7: ['g1', 'g2', 'g3'],
  b1: ['g1'],
  b2: ['g1'],
  b3: ['g1'],
  b4: ['g1'],
  b5: ['g2'],
  b6: ['g2'],
  b7: ['g2', 'g3'],
};

const FORMULA_GROUP_STAGE_MAP = {
  physics: {
    运动学: ['g1'],
    牛顿定律: ['g1'],
    抛体运动: ['g1'],
    圆周运动: ['g1'],
    万有引力: ['g1'],
    能量: ['g1'],
    动量: ['g2'],
    电路: ['g2'],
    磁场: ['g2'],
    电磁感应: ['g2'],
    交变电流: ['g2'],
    热学: ['g3'],
    近代物理: ['g3'],
  },
  chemistry: {
    基本计算: ['g1'],
    氧化还原: ['g1'],
    反应速率: ['g2'],
    反应热: ['g2'],
    化学平衡: ['g2'],
    水溶液: ['g2'],
  },
  biology: {
    分子基础: ['g1'],
    光合作用: ['g1'],
    遗传: ['g1'],
    种群: ['g2'],
    生态系统: ['g2'],
  },
  math: {
    集合与逻辑: ['g1'],
    函数: ['g1', 'g2'],
    三角函数: ['g1'],
    解三角形: ['g1'],
    平面向量: ['g1'],
    复数: ['g1'],
    不等式: ['g1'],
    立体几何: ['g1', 'g2'],
    解析几何: ['g2'],
    数列: ['g2'],
    导数: ['g2', 'g3'],
    概率统计: ['g1', 'g2'],
    计数原理: ['g2', 'g3'],
  },
};

CHAPTERS.forEach((chapter) => {
  if (!Array.isArray(chapter.stages) || !chapter.stages.length) {
    chapter.stages = chapter.stage
      ? [chapter.stage]
      : (CHAPTER_STAGE_MAP[chapter.id] || ['g1', 'g2', 'g3']);
  }
});

FORMULAS.forEach((formula) => {
  if (!Array.isArray(formula.stages) || !formula.stages.length) {
    formula.stages = formula.stage
      ? [formula.stage]
      : ((FORMULA_GROUP_STAGE_MAP[formula.subject] || {})[formula.group] || ['g1', 'g2', 'g3']);
  }
});

/* 旧题默认保留为原创演练；新真题需要显式写 kind: 'exam' 与来源。 */
QUESTIONS.forEach((question) => {
  if (!question.kind) question.kind = 'original';
  if (!question.type) question.type = 'single';
  if (question.kind === 'original' && !question.source) question.source = '格物计划原创演练';
});
