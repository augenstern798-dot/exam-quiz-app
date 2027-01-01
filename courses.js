// 合并原库 204 题（162 客观 + 42 主观）+ 5 套全新模拟卷 215 题 + 关系代数与 SQL 代码专题 100 题 = 共 519 题
const DB_TOPICS = [
  ...TOPICS,
  {
    id: "10",
    title: "关系代数与 SQL 代码简答专题",
    short: "关系代数与SQL专题",
    desc: "100 道全类型实战大题：关系代数 50 题（8 大子类）+ SQL 代码编写 50 题（9 大子类）"
  }
];

const DB_ALL_QUESTIONS = [
  ...QUESTIONS,
  ...EXTRA_QUESTIONS,
  ...DB_MOCK_QUESTIONS,
  ...DB_RA_SQL_QUESTIONS
];

// 保留原有 3 套历史试卷（ID 稳定不破坏本机历史进度），置顶 5 套全新 43 题标准期末模拟卷
const DB_LEGACY_PAPERS = [
  {
    id: "paper_real_1",
    title: "经典模拟卷 A｜原库标准期末卷",
    subtitle: "43 题完整题型 · 选择 15 + 判断 15 + 关系代数 5 + SQL 5 + 简答 2 + 设计 1",
    desc: "原基础题库精选组合卷：客观题交卷自动判分，主观题交卷后对照标准答案与踩分关键词自评。",
    badge: "经典原卷",
    minutes: 90,
    questionIds: [
      // 选择 15
      "q01_1","q01_4","q02_4","q02_6","q03_1","q03_4","q03_5","q04_3","q04_4","q04_5","q05_1","q05_4","q06_4","q07_4","q09_4",
      // 判断 15
      "q01_2","q01_6","q02_2","q02_5","q02_8","q03_2","q03_6","q04_2","q04_6","q05_2","q05_6","q06_2","q07_2","q08_2","q09_6",
      // 关系代数 5
      "ra_1","ra_4","ra_5","ra_7","ra_8",
      // SQL 5
      "sql_1","sql_4","sql_5","sql_6","sql_9",
      // 简答 2
      "sh_2","sh_12",
      // 数据库设计 1
      "ds_1"
    ]
  },
  {
    id: "paper_real_2",
    title: "经典模拟卷 B｜高频陷阱冲刺卷",
    subtitle: "25 题精选 · 覆盖全部 6 大题型易错点（建议 50 分钟）",
    desc: "专门针对最容易丢分的坑：集合差、除法、ON vs WHERE、双重 NOT EXISTS、授权链收回、STJ 范式与 1:n 主码下划线。",
    badge: "冲刺拔高",
    minutes: 50,
    questionIds: [
      // 选择 8
      "q01_7","q02_7","q03_8","q04_7","q05_7","q06_7","q07_7","q08_7",
      // 判断 6
      "q01_17","q04_15","q05_14","q06_14","q07_14","q09_8",
      // 关系代数 4
      "ra_5","ra_6","ra_9","ra_10",
      // SQL 4
      "sql_2","sql_5","sql_8","sql_10",
      // 简答 2
      "sh_8","sh_10",
      // 设计 1
      "ds_5"
    ]
  },
  {
    id: "paper_real_3",
    title: "快速自测卷 C｜基础通关卷",
    subtitle: "22 题轻量练习 · 选择 8 + 判断 6 + 关系代数 3 + SQL 2 + 简答 2 + 设计 1",
    desc: "适合复习初期或考前快速过一遍 6 大题型的手感，25 分钟轻松完成。",
    badge: "基础轻量",
    minutes: 25,
    questionIds: [
      "q01_1","q02_1","q03_1","q04_1","q05_1","q06_1","q07_1","q08_1",
      "q01_11","q02_10","q03_11","q04_11","q06_10","q09_2",
      "ra_1","ra_3","ra_4",
      "sql_1","sql_3",
      "sh_1","sh_7",
      "ds_2"
    ]
  }
];

const DB_FULL_PAPERS = [...DB_MOCK_PAPERS, ...DB_LEGACY_PAPERS];

const COURSES = [
  {
    id: "db",
    icon: "DB",
    title: "数据库原理及应用",
    subtitle: "经管院期末 · 6 大题型 · 01–09 章 + 关系代数/SQL 专题",
    desc: "含 5 套全新 43 题全真期末卷、100 道关系代数与 SQL 代码简答专题及全书基础题库，共 519 题",
    topics: DB_TOPICS,
    questions: DB_ALL_QUESTIONS,
    examPapers: DB_FULL_PAPERS,
    quizMeta: { title: "关系代数 & SQL 代码专题特训" },
    quizPapers: DB_RA_SQL_QUIZ_PAPERS
  },
  FA_COURSE,
  BDG_COURSE,
  MARX_COURSE
];
