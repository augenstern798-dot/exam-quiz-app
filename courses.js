// 多科目注册表：以后每新增一门课程，只需在此数组追加一项并引入对应的题库 JS 即可！
// 例：
// {
//   id: "accounting",
//   icon: "📊",
//   title: "会计学原理",
//   subtitle: "经管院必修 · 借贷记账/报表",
//   desc: "覆盖会计恒等式、凭证账簿、财务报表核心考点",
//   topics: ACCOUNTING_TOPICS,
//   questions: ACCOUNTING_QUESTIONS,
//   examPapers: ACCOUNTING_PAPERS
// }

const COURSES = [
  {
    id: "db",
    icon: "💻",
    title: "数据库原理及应用",
    subtitle: "经管院期末 · Review + 01–09 章",
    desc: "含三级模式、关系代数、SQL、DAC/MAC、完整性、范式 STJ、E-R 设计与恢复并发控制",
    topics: TOPICS,
    questions: QUESTIONS,
    examPapers: EXAM_PAPERS
  }
];
