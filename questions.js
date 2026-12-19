// 西电经管院《数据库原理及应用》期末在线刷题题库
// 严格对齐 Review Materials + 01–09 章课件难度（不超纲计科院底层数学证明）
// 共 9 大专题 × 8 题 = 72 题（每专题：简单 3 + 中档 3 + 挑战 2）

const TOPICS = [
  { id: "01", title: "数据库概论与核心架构", short: "概论与三级模式", desc: "DBS 组成、数据模型分类、三级模式与两级独立性" },
  { id: "02", title: "关系模型基础", short: "关系模型与码", desc: "基本关系六性质、候选码/主码/外码、完整性概念" },
  { id: "03", title: "关系代数", short: "关系代数运算", desc: "选择、投影、集合运算、连接家族与除法直觉" },
  { id: "04", title: "SQL 语言全解", short: "SQL 查询与视图", desc: "单表筛选、GROUP BY/HAVING、LEFT JOIN、视图与索引" },
  { id: "05", title: "数据库安全性", short: "安全性 DAC/MAC", desc: "五道防线、GRANT/REVOKE 级联、角色与 MAC 下读上写" },
  { id: "06", title: "数据库完整性", short: "完整性与触发器", desc: "实体/参照/用户定义约束、CHECK 陷阱、断言与触发器" },
  { id: "07", title: "关系数据理论", short: "范式与候选码", desc: "函数依赖、候选码求法、1NF–BCNF 判定与 STJ 原题" },
  { id: "08", title: "数据库设计", short: "设计六阶段与E-R", desc: "六阶段、需求分析、E-R 冲突与冗余、6 条转换规则" },
  { id: "09", title: "恢复与并发控制", short: "事务/恢复/锁", desc: "ACID、三类并发异常、日志与镜像恢复、S/X 锁矩阵" }
];

const QUESTIONS = [
  // ================= 01 数据库概论与核心架构 =================
  {
    id: "q01_1", topic: "01", diff: "easy", type: "single",
    stem: "下列关于数据库系统（DBS）组成的表达式中，正确的是（  ）。",
    options: ["DBS = DB + DBMS", "DBS = DB + DBMS + APPLICATION + DBA（+USER）", "DBS = DBMS + 操作系统 + 硬盘", "DBS = DB + SQL + 用户"],
    answer: 1,
    explain: "DBS（数据库系统）是一个完整的大系统，由 DB（数据库）、DBMS（数据库管理系统）、APPLICATION（应用系统）、DBA（数据库管理员）以及终端用户共同组成。",
    source: "01｜Review R3 / 课件 Ch.1"
  },
  {
    id: "q01_2", topic: "01", diff: "easy", type: "judge",
    stem: "一个数据库系统中，可以有多个外模式（External Schema），但通常只有一个模式（Schema）和一个内模式（Internal Schema）。",
    options: ["正确（√）", "错误（×）"],
    answer: 0,
    explain: "正确！三级模式结构中：面向不同用户群的外模式可以有多个；描述全体数据全局逻辑结构的模式只有 1 个；描述物理存储结构的内模式也只有 1 个。",
    source: "01｜Review R7–10"
  },
  {
    id: "q01_3", topic: "01", diff: "easy", type: "single",
    stem: "数据库管理技术发展的三个阶段按时间先后顺序是（  ）。",
    options: ["文件系统 → 人工管理 → 数据库系统", "人工管理 → 文件系统 → 数据库系统", "人工管理 → 数据库系统 → 文件系统", "数据库系统 → 文件系统 → 人工管理"],
    answer: 1,
    explain: "数据管理技术依次经历了“人工管理阶段 → 文件系统阶段 → 数据库系统阶段”，数据共享度越来越高、冗余越来越低、独立性越来越强。",
    source: "01｜Review R4"
  },
  {
    id: "q01_4", topic: "01", diff: "medium", type: "single",
    stem: "在数据库的三级模式两级映像结构中，当数据库的物理存储结构（如把普通索引换成聚集索引）发生变化时，通过修改哪一级映像可以保持应用程序不用改动？（  ）",
    options: ["外模式 / 模式映像", "模式 / 内模式映像", "外模式 / 内模式映像", "概念模型 / 逻辑模型映像"],
    answer: 1,
    explain: "物理结构变化属于“内模式”变动。只需调整【模式 / 内模式映像】，就能让上层的模式保持不变，从而保证【数据的物理独立性】，应用程序不用修改。",
    source: "01｜Review R11–12"
  },
  {
    id: "q01_5", topic: "01", diff: "medium", type: "single",
    stem: "E-R（实体-联系）模型属于数据模型中的哪一类？（  ）",
    options: ["物理数据模型", "逻辑数据模型", "概念数据模型", "网状数据模型"],
    answer: 2,
    explain: "数据模型分三层：概念模型（面向现实世界与用户沟通，代表是 E-R 模型）、逻辑模型（面向 DBMS，包括层次、网状、关系模型）、物理模型（面向磁盘存储）。",
    source: "01｜课件 Ch.2"
  },
  {
    id: "q01_6", topic: "01", diff: "medium", type: "judge",
    stem: "在三大传统逻辑数据模型中，关系模型使用“二维表”来表示实体及实体之间的联系，层次模型用“树结构”，网状模型用“图结构”。",
    options: ["正确（√）", "错误（×）"],
    answer: 0,
    explain: "完全正确！层次模型 = 树（1:n 为主）；网状模型 = 有向图（可表达 m:n）；关系模型 = 二维表（用外码关联实体，最易理解和使用）。",
    source: "01｜课件 Ch.2"
  },
  {
    id: "q01_7", topic: "01", diff: "hard", type: "single",
    stem: "在某高校系统中，教务处将一张大表拆分成两张小表后，通过建立同名连接视图让原有选课程序无需修改代码即可正常运行。这主要体现了（  ）。",
    options: ["数据的物理独立性（靠模式/内模式映像）", "数据的逻辑独立性（靠外模式/模式映像）", "数据的冗余完全消除", "视图自动加快磁盘读写速度"],
    answer: 1,
    explain: "拆表改变了“全局逻辑结构（模式）”，而视图对应“外模式”。通过调整外模式/模式映像（即建同名视图拼回原表接口），让应用程序无需改动，体现的是【数据的逻辑独立性】。",
    source: "01｜Review R11–12 & 04｜R35–36"
  },
  {
    id: "q01_8", topic: "01", diff: "hard", type: "judge",
    stem: "数据模型通常由数据结构、数据操作和数据的完整性约束条件三要素组成，其中“数据结构”刻画系统的静态特征，“数据操作”刻画系统的动态特征。",
    options: ["正确（√）", "错误（×）"],
    answer: 0,
    explain: "正确！数据结构 = 静态特征（数据长什么样、怎么组织）；数据操作 = 动态特征（对数据做哪些查询和更新）；完整性约束 = 正确性规则。",
    source: "01｜课件 Ch.2"
  },

  // ================= 02 关系模型基础 =================
  {
    id: "q02_1", topic: "02", diff: "easy", type: "single",
    stem: "在关系模型中，一个“元组（Tuple）”对应二维表中的（  ）。",
    options: ["一列（字段）", "一行（记录）", "一张表", "一个单元格"],
    answer: 1,
    explain: "术语一一对应：关系 = 二维表；元组 = 表中的一行（记录）；属性 = 表中的一列（字段）；域 = 某列的合法取值范围；分量 = 某个具体单元格的值。",
    source: "02｜课件 Ch.3"
  },
  {
    id: "q02_2", topic: "02", diff: "easy", type: "judge",
    stem: "基本关系（二维表）中，任意两个元组的全部属性值不能完全相同，且每个分量必须是不可再分的数据项。",
    options: ["正确（√）", "错误（×）"],
    answer: 0,
    explain: "正确！这就是基本关系六大性质中的两条核心要求：① 关系是集合，没有完全重复的行；② 分量必须原子化（不可表中有表，满足 1NF）。",
    source: "02｜Review R16–18"
  },
  {
    id: "q02_3", topic: "02", diff: "easy", type: "single",
    stem: "如果一个关系有多个候选码（Candidate Key），则数据库设计时应从中选定多少个作为主码（Primary Key）？（  ）",
    options: ["至少 2 个", "只能选定 1 个", "全部都要设为主码", "最多 3 个"],
    answer: 1,
    explain: "一张关系表可以有多个候选码，但只能从中挑选【1 个】作为主码（Primary Key），用来唯一标识每一行。",
    source: "02｜课件 Ch.3"
  },
  {
    id: "q02_4", topic: "02", diff: "medium", type: "single",
    stem: "关系 R 有 3 个域 D1（2 个值）、D2（3 个值）、D3（2 个值），则笛卡尔积 D1 × D2 × D3 最多包含多少个元组？（  ）",
    options: ["7 个", "10 个", "12 个", "18 个"],
    answer: 2,
    explain: "笛卡尔积的元组总个数等于各域基数（元素个数）的乘积：2 × 3 × 2 = 12 个元组，每个元组有 3 个分量（称为 3 目关系）。",
    source: "02｜Review R14–15"
  },
  {
    id: "q02_5", topic: "02", diff: "medium", type: "judge",
    stem: "关系模型要求“行的顺序”和“列的顺序”都可以任意交换，不会改变关系的语义。",
    options: ["正确（√）", "错误（×）"],
    answer: 0,
    explain: "正确！基本关系六大性质明确指出：列（属性）的顺序无关紧要，行（元组）的顺序也无关紧要，因为关系在数学上是集合。",
    source: "02｜Review R16"
  },
  {
    id: "q02_6", topic: "02", diff: "medium", type: "single",
    stem: "在关系模式 SC(Sno, Cno, Grade) 中，Sno 和 Cno 既是主码的组成部分，又分别参照 Student(Sno) 和 Course(Cno)。这里 Sno、Cno 在 SC 表中扮演的角色是（  ）。",
    options: ["仅为候选码，不是外码", "既是主码分量，又是外码", "既不是主码也不是外码", "仅为普通非主属性"],
    answer: 1,
    explain: "在 SC 表中，(Sno, Cno) 是联合主码；同时 Sno 参照学生表主码、Cno 参照课程表主码，所以它们各自又是外码（因此不能取 NULL，也不能填父表中不存在的值）。",
    source: "02｜Review R5–6 & Ch.3"
  },
  {
    id: "q02_7", topic: "02", diff: "hard", type: "single",
    stem: "授课表 Teach(Tno, Cno, Class) 记录“某位教师、某门课程、某个班级”的对应关系，且任意两列都可能重复。关于其码的说法正确的是（  ）。",
    options: ["Tno 是唯一候选码", "(Tno, Cno) 是候选码", "候选码是全部三个属性 (Tno, Cno, Class)，称为“全码”", "该表没有候选码"],
    answer: 2,
    explain: "因为任意一列或两列的组合都无法唯一确定一行，只有将全部属性 (Tno, Cno, Class) 组合起来才能作为候选码，这种情况称为【全码（All-key）】。",
    source: "02｜课件 Ch.3 p.12–14"
  },
  {
    id: "q02_8", topic: "02", diff: "hard", type: "judge",
    stem: "外码（Foreign Key）的取值一定不能为 NULL（空值）。",
    options: ["正确（√）", "错误（×）"],
    answer: 1,
    explain: "错误！参照完整性规定外码要么取父表某主码值，要么取 NULL。只有当该外码同时也是子表主码的分量时（如 SC 表中的 Sno），受实体完整性限制才不能为 NULL。",
    source: "02｜Review R5–6"
  },

  // ================= 03 关系代数 =================
  {
    id: "q03_1", topic: "03", diff: "easy", type: "single",
    stem: "在关系代数中，用于从关系中“按条件筛选行（元组）”的运算符是（  ）。",
    options: ["投影 π", "选择 σ", "连接 ⋈", "除法 ÷"],
    answer: 1,
    explain: "记住两个核心方向：【选择 σ】从“行”的角度挑满足条件的记录；【投影 π】从“列”的角度挑需要的属性（并自动去重）。",
    source: "03｜Review R21 / Ch.4"
  },
  {
    id: "q03_2", topic: "03", diff: "easy", type: "judge",
    stem: "对学生表 Student 执行投影运算 π_Sdept(Student) 后，结果中不会出现重复的院系名称。",
    options: ["正确（√）", "错误（×）"],
    answer: 0,
    explain: "正确！关系代数中的关系是严格集合，投影运算 π 会自动去掉重复的行（而 SQL 的 SELECT 默认不去重，除非写 DISTINCT）。",
    source: "03｜课件 Ch.4"
  },
  {
    id: "q03_3", topic: "03", diff: "easy", type: "single",
    stem: "要对两个关系 R 和 S 执行并（∪）、差（−）、交（∩）运算，必须满足的前提是（  ）。",
    options: ["R 和 S 必须有相同的主码", "R 和 S 必须具有相同的目（列数）且对应属性取自同一域（相容）", "R 的行数必须等于 S 的行数", "R 和 S 必须至少有一个同名属性"],
    answer: 1,
    explain: "传统集合运算（并、差、交）要求 R 和 S 是“并相容”的：列数（目）相同，且对应列的数据类型/域相同。",
    source: "03｜课件 Ch.4"
  },
  {
    id: "q03_4", topic: "03", diff: "medium", type: "single",
    stem: "“自然连接（Natural Join）”与“等值连接（Equijoin）”最主要的区别是（  ）。",
    options: ["自然连接只能用于两张行数相同的表", "自然连接要求同名公共属性相等，并且会自动去掉结果中重复的同名列", "等值连接会自动去掉重复列", "自然连接不需要任何相等条件"],
    answer: 1,
    explain: "自然连接是一种特殊的等值连接：它固定在两表所有同名公共属性上做相等比较，并且在结果中【自动去掉重复的公共列】。",
    source: "03｜课件 Ch.4"
  },
  {
    id: "q03_5", topic: "03", diff: "medium", type: "single",
    stem: "已知选课投影 P = π_{Sno, Cno}(SC)，全部课程 K = π_{Cno}(Course)。表达式 P ÷ K 的结果包含哪一列、代表什么含义？（  ）",
    options: ["包含 Cno 列，代表有人选修过的课程", "包含 Sno 列，代表选修了全部课程的学生学号", "包含 (Sno, Cno) 两列，代表所有选课记录", "包含 Sno 列，代表至少选了一门课的学生学号"],
    answer: 1,
    explain: "像“约分”一样看除法：(Sno, Cno) ÷ (Cno) 消去公共列 Cno，结果只剩 Sno 列！其含义是“选修了 K 中【全部】课程的学生学号”。",
    source: "03｜Review R21–22 / Ch.4"
  },
  {
    id: "q03_6", topic: "03", diff: "medium", type: "judge",
    stem: "在关系代数中，左外连接（Left Outer Join）会保留左表中所有元组；若右表没有匹配行，则右表对应列填 NULL。",
    options: ["正确（√）", "错误（×）"],
    answer: 0,
    explain: "正确！左外连接“保左不保右”，没选课的学生在普通自然连接里会消失，在左外连接里会被完整保留、右侧补 NULL。",
    source: "03｜课件 Ch.4"
  },
  {
    id: "q03_7", topic: "03", diff: "hard", type: "single",
    stem: "设关系 R 有 4 行 3 列，关系 S 有 5 行 2 列，则它们的笛卡尔积 R × S 有（  ）。",
    options: ["9 行 5 列", "20 行 5 列", "20 行 6 列", "9 行 6 列"],
    answer: 1,
    explain: "笛卡尔积规律：行数相乘（4 × 5 = 20 行），列数相加（3 + 2 = 5 列）！千万别把行和列的算法搞反。",
    source: "03｜课件 Ch.4"
  },
  {
    id: "q03_8", topic: "03", diff: "hard", type: "single",
    stem: "查询“没有选修 2 号课程的学生学号”，下面关系代数表达式正确的是（  ）。",
    options: [
      "π_{Sno}(σ_{Cno ≠ '2'}(SC))",
      "π_{Sno}(Student) − π_{Sno}(σ_{Cno = '2'}(SC))",
      "π_{Sno}(σ_{Cno = '2'}(Student ⋈ SC))",
      "π_{Sno}(Student) ∩ π_{Sno}(σ_{Cno ≠ '2'}(SC))"
    ],
    answer: 1,
    explain: "经典高频陷阱！选项 A 会漏掉“一门课都没选的学生”，还会误抓“同时选了 1 号和 2 号课的学生”。正确做法一定是【集合差】：全体学生 − 选了 2 号课的学生！",
    source: "03｜Review R21–22"
  },

  // ================= 04 SQL 语言全解 =================
  {
    id: "q04_1", topic: "04", diff: "easy", type: "single",
    stem: "在 SQL 九个核心动词中，属于数据定义语言（DDL）的是（  ）。",
    options: ["SELECT、INSERT、UPDATE", "CREATE、ALTER、DROP", "GRANT、REVOKE", "WHERE、GROUP BY、HAVING"],
    answer: 1,
    explain: "记住 9 大动词三分法：DDL（CREATE/ALTER/DROP，建改删结构）；DML（SELECT/INSERT/UPDATE/DELETE，查增改删数据）；DCL（GRANT/REVOKE，权限控制）。WHERE 等只是子句。",
    source: "04｜Review R24–30"
  },
  {
    id: "q04_2", topic: "04", diff: "easy", type: "judge",
    stem: "在 SQL 中，判断某条选课记录的成绩是否为空（未出分），应该写 WHERE Grade = NULL。",
    options: ["正确（√）", "错误（×）"],
    answer: 1,
    explain: "错误！NULL 表示未知值，不能用 = 或 <> 比较（会得到 UNKNOWN 而查不到任何行）。判空必须写【IS NULL】或【IS NOT NULL】。",
    source: "04｜课件 Ch.5"
  },
  {
    id: "q04_3", topic: "04", diff: "easy", type: "single",
    stem: "下列关于 SELECT 语句执行顺序的描述，正确的是（  ）。",
    options: [
      "SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY",
      "FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY",
      "FROM → GROUP BY → WHERE → SELECT → HAVING → ORDER BY",
      "WHERE → FROM → SELECT → ORDER BY → GROUP BY → HAVING"
    ],
    answer: 1,
    explain: "书写顺序以 SELECT 开头，但数据库真实执行顺序是：① FROM 搬表 → ② WHERE 逐行筛选 → ③ GROUP BY 分桶 → ④ HAVING 筛桶 → ⑤ SELECT 取列起别名 → ⑥ ORDER BY 排序。",
    source: "04｜4.0 & 4.3"
  },
  {
    id: "q04_4", topic: "04", diff: "medium", type: "single",
    stem: "表 Score_Test(Sno, Grade) 有 5 行成绩分别为：80、90、70、80、NULL。执行 SELECT COUNT(*), COUNT(Grade), AVG(Grade) FROM Score_Test; 的结果是（  ）。",
    options: ["5, 5, 64", "5, 4, 80", "4, 4, 80", "5, 4, 64"],
    answer: 1,
    explain: "COUNT(*) 统计总行数（含 NULL，得 5）；COUNT(Grade) 跳过 NULL（得 4）；AVG(Grade) 用非空总和 320 除以 4（不是 5！）得 80。",
    source: "04｜课件 Ch.5"
  },
  {
    id: "q04_5", topic: "04", diff: "medium", type: "single",
    stem: "关于一张基本表上可以建立的索引数量，下列说法正确的是（  ）。",
    options: ["最多建 1 个聚集索引，但可以建多个唯一值索引", "最多建 1 个唯一值索引，但可以建多个聚集索引", "聚集索引和唯一值索引都只能建 1 个", "聚集索引和唯一值索引都可以建多个"],
    answer: 0,
    explain: "聚集索引要求表记录在磁盘上的【物理存放顺序】与索引顺序完全一致，一份数据只能按一种顺序摆放在磁盘里，所以一张表最多只能有【1 个聚集索引】。",
    source: "04｜Review R31–33"
  },
  {
    id: "q04_6", topic: "04", diff: "medium", type: "judge",
    stem: "执行 DROP VIEW IS_Student; 删除视图后，基表 Student 中信息系（IS）学生的数据也会被一并删除。",
    options: ["正确（√）", "错误（×）"],
    answer: 1,
    explain: "错误！视图是虚表，数据字典里只存它的 SELECT 查询定义，不存真实数据。删除视图只删定义，绝不会删除基表中的任何数据。",
    source: "04｜Review R34 / Ch.7"
  },
  {
    id: "q04_7", topic: "04", diff: "hard", type: "single",
    stem: "想统计“全校每一位学生（包含没选任何课的学生）选修 2 号课的门数（未选显示 0）”，下面哪条 SQL 正确？（  ）",
    options: [
      "SELECT s.Sno, COUNT(*) FROM Student s LEFT JOIN SC x ON s.Sno=x.Sno WHERE x.Cno='2' GROUP BY s.Sno;",
      "SELECT s.Sno, COUNT(x.Cno) FROM Student s LEFT JOIN SC x ON s.Sno=x.Sno AND x.Cno='2' GROUP BY s.Sno;",
      "SELECT s.Sno, COUNT(x.Cno) FROM Student s JOIN SC x ON s.Sno=x.Sno AND x.Cno='2' GROUP BY s.Sno;",
      "SELECT s.Sno, COUNT(*) FROM Student s LEFT JOIN SC x ON s.Sno=x.Sno AND x.Cno='2' GROUP BY s.Sno;"
    ],
    answer: 1,
    explain: "两处经典大坑：① 右表筛选条件 x.Cno='2' 必须放进 ON（放 WHERE 会把补 NULL 的未选课学生全删光）；② 必须写 COUNT(x.Cno) 跳过 NULL 才能正确得到 0（写 COUNT(*) 会把 NULL 行错数成 1）！",
    source: "04｜4.4 ② & 4.7"
  },
  {
    id: "q04_8", topic: "04", diff: "hard", type: "single",
    stem: "以下关于视图可更新性的说法，通常【不可直接更新】的是（  ）。",
    options: [
      "单表行列子集视图 IS_Student(Sno, Sname, Sage)（含主码）",
      "包含 GROUP BY 和 AVG(Grade) 的分组统计视图 S_G(Sno, Gavg)",
      "只隐藏了敏感列的单表视图（含主码）",
      "带 WITH CHECK OPTION 的单表条件视图"
    ],
    answer: 1,
    explain: "若把分组视图 S_G 的平均分从 85 改成 90，DBMS 根本不知道该给哪一门课加分（无法唯一无歧义地反推到基表），因此含 GROUP BY / 聚集函数 / DISTINCT 的视图通常不可更新。",
    source: "04｜Review R34 / Ch.7"
  },

  // ================= 05 数据库安全性 =================
  {
    id: "q05_1", topic: "05", diff: "easy", type: "single",
    stem: "数据库安全控制五法中，回答“你是谁？”这一事前第一道关卡的是（  ）。",
    options: ["审计（Audit）", "用户标识与鉴别", "视图机制", "数据加密"],
    answer: 1,
    explain: "五道防线分工：用户标识与鉴别（事前：你是谁）→ 存取控制（事中：能做什么）→ 视图机制（事中：能看哪几行列）→ 审计（事后追责）→ 数据加密（底层兜底）。",
    source: "05｜Review R39"
  },
  {
    id: "q05_2", topic: "05", diff: "easy", type: "judge",
    stem: "执行 GRANT ALL PRIVILEGES ON TABLE Student TO U2; 后，U2 就自动拥有了把权限再转授给 U3 的资格。",
    options: ["正确（√）", "错误（×）"],
    answer: 1,
    explain: "错误！ALL PRIVILEGES 包含增删改查等全部操作权，但【绝不包含转授权】。想要允许 U2 继续转授，必须在末尾显式加上 WITH GRANT OPTION。",
    source: "05｜Review R43 / Ch.8"
  },
  {
    id: "q05_3", topic: "05", diff: "easy", type: "single",
    stem: "在 TCSEC/TDI 安全评价标准中，开始要求系统“必须具备审计能力”的最低等级是（  ）。",
    options: ["D 级", "C1 级", "C2 级", "B1 级"],
    answer: 2,
    explain: "两个必记分水岭：C2 级（受控存取保护）开始要求具备【审计能力】；B1 级（标记安全保护）开始引入【MAC 强制存取控制】。",
    source: "05｜课件 Ch.8"
  },
  {
    id: "q05_4", topic: "05", diff: "medium", type: "single",
    stem: "强制存取控制（MAC）的密级由高到低为：绝密(TS) > 机密(S) > 秘密(C) > 公开(U)。若某用户的许可证级别为“机密(S)”，则他可以（  ）。",
    options: [
      "读绝密(TS)文件，写公开(U)文件",
      "读公开(U)和秘密(C)文件，写机密(S)和绝密(TS)文件",
      "读写所有 4 级文件",
      "只能读机密(S)文件，不能写任何文件"
    ],
    answer: 1,
    explain: "记住 MAC 铁律【下读上写】：主体级别 ≥ 客体密级才能读（所以 S 能读 S/C/U，不能读 TS）；主体级别 ≤ 客体密级才能写（所以 S 能写 S/TS，绝不能往下写 C/U 防泄密！）。",
    source: "05｜Review R46–48"
  },
  {
    id: "q05_5", topic: "05", diff: "medium", type: "single",
    stem: "授权链为 DBA → U5（可转授）→ U6（可转授）→ U7（仅使用）。若 DBA 执行 REVOKE ... FROM U5 RESTRICT;，最终结果是（  ）。",
    options: ["U5、U6、U7 全部失去权限", "只有 U5 失去权限", "下游有依赖，DBA 的收回命令被拒绝，三人均保留权限", "U5 和 U6 失去，U7 保留"],
    answer: 2,
    explain: "区分两个关键关键字：【RESTRICT】= 有下游就拒绝收回（三人全保留）；【CASCADE】= 级联连根拔（无其他独立来源时，顺链全收回）。",
    source: "05｜Review R43–44"
  },
  {
    id: "q05_6", topic: "05", diff: "medium", type: "judge",
    stem: "在自主存取控制（DAC）中，关键字 PUBLIC 代表数据库中的全体用户，写 SQL 时不需要给它加单引号。",
    options: ["正确（√）", "错误（×）"],
    answer: 0,
    explain: "正确！如 GRANT SELECT ON TABLE SC TO PUBLIC; 中 PUBLIC 是 SQL 内置关键字，不能写成 'PUBLIC'。",
    source: "05｜课件 Ch.8"
  },
  {
    id: "q05_7", topic: "05", diff: "hard", type: "single",
    stem: "在授权链 DBA → U5（可转授）→ U6（可转授）→ U7（仅使用）的基础上，DBA 又【单独】给 U6 授了一次普通使用权（不带 WITH GRANT OPTION）。随后 DBA 执行 REVOKE ... FROM U5 CASCADE;，最终谁留谁丢？（  ）",
    options: [
      "三人全部失去权限",
      "U5 失去，U6 保留使用权（但失去转授权），U7 失去",
      "U5 失去，U6 和 U7 都保留",
      "三人都保留"
    ],
    answer: 1,
    explain: "U6 有 DBA 另授的保底来源，所以 U6 能留住【使用权】；但因为那条保底来源【没有转授权】，U6 无法再撑起 U7，因此 U5 和 U7 失去权限！",
    source: "05｜Review R43–44 原题"
  },
  {
    id: "q05_8", topic: "05", diff: "hard", type: "single",
    stem: "高安全级别系统（B1 级及以上）通常同时启用 DAC 和 MAC。当用户发起一次查询请求时，系统的检查顺序是（  ）。",
    options: ["只检查 MAC，忽略 DAC", "先通过 DAC 检查，再通过 MAC 检查，两关全过才放行", "只需通过 DAC 或 MAC 其中之一即可", "先通过审计检查，再通过加密检查"],
    answer: 1,
    explain: "B1 级及以上系统是“双重安检”：必须先通过 DAC 自主权限检查，再通过 MAC 强制密级检查（下读上写），两关全通过才能访问数据。",
    source: "05｜Review R46–48"
  },

  // ================= 06 数据库完整性 =================
  {
    id: "q06_1", topic: "06", diff: "easy", type: "single",
    stem: "关于数据库“安全性”与“完整性”的区别，下列说法最准确的是（  ）。",
    options: [
      "安全性防好人输错数据，完整性防黑客入侵",
      "安全性防非法越权与恶意破坏，完整性防数据不符合现实语义（正确性/有效性）",
      "两者完全是一回事",
      "完整性只能靠人工检查，DBMS 不提供支持"
    ],
    answer: 1,
    explain: "一句秒记：安全性防“坏人/越权”；完整性防“好人手滑输错”（如成绩输成 150、主码留空、学号查无此人）。",
    source: "06｜Review R5–6"
  },
  {
    id: "q06_2", topic: "06", diff: "easy", type: "judge",
    stem: "在 CREATE TABLE 建表语句中，联合主码 PRIMARY KEY (Sno, Cno) 必须写成表级约束，不能写成列级约束。",
    options: ["正确（√）", "错误（×）"],
    answer: 0,
    explain: "正确！若在 Sno 和 Cno 后面各写一次 PRIMARY KEY，SQL 会误以为你想给同一张表设两个独立主码而报错；联合主码只能在列定义全部结束后用表级写法 PRIMARY KEY (Sno, Cno)。",
    source: "06｜6.2 ① / Ch.9"
  },
  {
    id: "q06_3", topic: "06", diff: "easy", type: "single",
    stem: "若成绩列定义如下：Grade SMALLINT CHECK (Grade BETWEEN 0 AND 100)，则往该列插入什么值会被 CHECK 约束【放行】？（  ）",
    options: ["-10", "150", "NULL", "都会被拒绝"],
    answer: 2,
    explain: "高频大坑！CHECK 约束只拒绝条件求值为 FALSE 的行；遇 NULL 时表达式求值为 UNKNOWN，所以 NULL 会被放行！想禁空必须额外加 NOT NULL。",
    source: "06｜6.2 ③ / Ch.9"
  },
  {
    id: "q06_4", topic: "06", diff: "medium", type: "single",
    stem: "Student（父表）与 SC（子表）存在外码参照关系。当删除 Student 中某位退学学生时，希望 SC 中该生的所有选课记录自动一并删除，应在外码上定义（  ）。",
    options: ["ON DELETE NO ACTION", "ON DELETE CASCADE", "ON DELETE SET NULL", "ON UPDATE RESTRICT"],
    answer: 1,
    explain: "ON DELETE CASCADE 表示“父表删行时，子表引用它的行自动跟着级联删除”；NO ACTION 为直接拒绝；SET NULL 为置空（且 SC 中 Sno 是主码分量，禁用 SET NULL）。",
    source: "06｜6.2 ② / Ch.9"
  },
  {
    id: "q06_5", topic: "06", diff: "medium", type: "single",
    stem: "一条 UPDATE 语句一次性修改了 Teacher 表中的 500 行记录，则该表上的行级触发器（FOR EACH ROW）和语句级触发器（FOR EACH STATEMENT）分别会触发多少次？（  ）",
    options: ["各 1 次", "各 500 次", "行级 500 次，语句级 1 次", "行级 1 次，语句级 500 次"],
    answer: 2,
    explain: "FOR EACH ROW（行级）每改 1 行就跑 1 次 → 500 次；FOR EACH STATEMENT（语句级）无论影响多少行，整条 SQL 只跑 1 次！",
    source: "06｜6.3 ② / Ch.9"
  },
  {
    id: "q06_6", topic: "06", diff: "medium", type: "judge",
    stem: "在 SQL 中，要修改一个已命名的 CHECK 约束 C3（如把年龄上限从 30 改为 40），只能先 DROP CONSTRAINT C3，再 ADD CONSTRAINT C3。",
    options: ["正确（√）", "错误（×）"],
    answer: 0,
    explain: "正确！标准 SQL 没有“直接修改约束”的命令，必须用 ALTER TABLE ... DROP CONSTRAINT 删旧约束，再用 ADD CONSTRAINT 加新约束。",
    source: "06｜6.2 ③ / Ch.9"
  },
  {
    id: "q06_7", topic: "06", diff: "hard", type: "single",
    stem: "在触发器中，如果想在“教授工资低于 4000 时，在数据真正入库之前自动把它改成 4000”，触发时机必须选用（  ）。",
    options: ["AFTER INSERT", "BEFORE INSERT", "AFTER DELETE", "FOR EACH STATEMENT"],
    answer: 1,
    explain: "要修改即将写入的 NEW.Sal，必须在数据正式落盘【之前】拦截，所以必须用 BEFORE 行级触发器；若误写为 AFTER，数据已写进磁盘再改 NEW 值会直接报错。",
    source: "06｜6.3 ② / Ch.9"
  },
  {
    id: "q06_8", topic: "06", diff: "hard", type: "single",
    stem: "全局断言语句 CREATE ASSERTION ASSE_SC_CNUM CHECK (60 >= ALL (SELECT COUNT(*) FROM SC GROUP BY Cno)); 的含义是（  ）。",
    options: [
      "所有课程的总选课人数不超过 60 人",
      "只要有一门课人数不超过 60 人就合法",
      "每一门课程的选课人数都不能超过 60 人",
      "每个学生最多只能选 60 门课"
    ],
    answer: 2,
    explain: "GROUP BY Cno 先算出每门课的人数清单；“60 >= ALL (清单)”表示 60 必须大于等于清单中的【每一个数】，即每一门课都不超过 60 人！",
    source: "06｜6.3 ① / Ch.9"
  },

  // ================= 07 关系数据理论 =================
  {
    id: "q07_1", topic: "07", diff: "easy", type: "single",
    stem: "关系模式存在“数据冗余大、更新异常、插入异常、删除异常”的根本原因是（  ）。",
    options: ["使用了 SQL 语言", "表中存在不良的数据依赖（如部分依赖、传递依赖）", "表中行数太多", "没有给表建立索引"],
    answer: 1,
    explain: "四大异常的根源是不良数据依赖把本该分开的对象硬塞在一张表里（如 S-L-C 中 Sdept 只靠 Sno、Sloc 又靠 Sdept）。通过规范化拆表即可消除。",
    source: "07｜Review R50"
  },
  {
    id: "q07_2", topic: "07", diff: "easy", type: "judge",
    stem: "只要一个关系模式满足 1NF，并且它的候选码是【单属性】（只有 1 列），那么它就天然满足 2NF。",
    options: ["正确（√）", "错误（×）"],
    answer: 0,
    explain: "正确！2NF 消除的是“非主属性对联合候选码的部分函数依赖”。单属性码没有真子集，不可能出现部分依赖，所以天然达到 2NF。",
    source: "07｜7.3 / Ch.10"
  },
  {
    id: "q07_3", topic: "07", diff: "easy", type: "single",
    stem: "第一范式（1NF）对关系模式提出的最低要求是（  ）。",
    options: ["每个非主属性完全依赖于码", "每个分量都是不可再分的原子值", "没有传递函数依赖", "所有决定因素都含候选码"],
    answer: 1,
    explain: "1NF 是关系数据库的最低门槛：表格里的每个单元格只能放 1 个不可再分的原子值，不允许“格子里塞数组/表中有表”。",
    source: "07｜Review R51"
  },
  {
    id: "q07_4", topic: "07", diff: "medium", type: "single",
    stem: "已知关系模式 S-L-C(Sno, Cno, Sdept, Sloc, Grade)，主码为 (Sno, Cno)，存在 Sno → Sdept、Sdept → Sloc、(Sno, Cno) → Grade。该模式最高属于第几范式？（  ）",
    options: ["1NF", "2NF", "3NF", "BCNF"],
    answer: 0,
    explain: "非主属性 Sdept 只靠联合主码 (Sno, Cno) 中的一部分 Sno 就能决定，存在【部分函数依赖】，违反 2NF！因此 S-L-C 最高只属于 1NF。",
    source: "07｜Review R50–51"
  },
  {
    id: "q07_5", topic: "07", diff: "medium", type: "single",
    stem: "设关系 R(A, B, C, D)，函数依赖集 F = {A → B, B → C}。用 L/R/N/LR 法求出的唯一候选码是（  ）。",
    options: ["(A)", "(A, B)", "(A, D)", "(B, D)"],
    answer: 2,
    explain: "分类：A 只在左（L 类）、D 左右都不现（N 类）→ 必在候选码里；C 只在右（R 类）→ 必踢出；B 为 LR 类。算 {A, D}^+ = {A, D, B, C} = U，故唯一候选码是 (A, D)！",
    source: "07｜7.2 ③ / Ch.10"
  },
  {
    id: "q07_6", topic: "07", diff: "medium", type: "judge",
    stem: "如果一个关系模式的所有属性都是主属性（没有任何非主属性），那么它一定属于 3NF。",
    options: ["正确（√）", "错误（×）"],
    answer: 0,
    explain: "正确！3NF 只防“非主属性”对码的部分/传递依赖；全主属性表连一个非主属性都没有，所以【一定属于 3NF】（但未必属于 BCNF，见 STJ 反例！）。",
    source: "07｜Review R52–53"
  },
  {
    id: "q07_7", topic: "07", diff: "hard", type: "single",
    stem: "经典原题 STJ(S, T, J) 满足 T → J（每师只教 1 课）与 (S, J) → T（每生每课只跟 1 师）。它的最高范式级别是（  ）。",
    options: ["1NF", "2NF", "3NF（但不属于 BCNF）", "BCNF"],
    answer: 2,
    explain: "候选码为 (S, J) 和 (S, T)，全表 3 列全为主属性 → ∈ 3NF ✅；但检查原始规则 T → J 时，左部 T 的闭包 T^+ = {T, J} 缺了 S，T 不是超码 → ∉ BCNF ❌！",
    source: "07｜Review R52–53 原题"
  },
  {
    id: "q07_8", topic: "07", diff: "hard", type: "single",
    stem: "把 STJ(S, T, J) 按违规依赖 T → J 拆成 R1(S, T) 和 R2(T, J) 后，下列验收结论正确的是（  ）。",
    options: [
      "既无损连接，又保持函数依赖",
      "无损连接，但不保持函数依赖",
      "有损连接，但保持函数依赖",
      "既不无损，也不保依赖"
    ],
    answer: 1,
    explain: "公共属性 T 决定 R2 的另一列 J（T → J）→ 无损连接 ✅；但原依赖 (S, J) → T 的三列被拆散到了两张表里 → 不保持函数依赖 ❌！",
    source: "07｜Review R52–53 原题"
  },

  // ================= 08 数据库设计 =================
  {
    id: "q08_1", topic: "08", diff: "easy", type: "single",
    stem: "数据库设计的六个阶段中，哪两个阶段完全独立于具体的 DBMS（数据库管理系统）？（  ）",
    options: [
      "逻辑结构设计与物理结构设计",
      "需求分析与概念结构设计",
      "物理结构设计与数据库实施",
      "概念结构设计与逻辑结构设计"
    ],
    answer: 1,
    explain: "需求分析（搞清业务）和概念结构设计（画 E-R 图）只面向现实世界与人类沟通，不挑软件（独立于 DBMS）；从逻辑设计和物理设计开始才依赖具体 DBMS。",
    source: "08｜Review R55 / 课件 p.7"
  },
  {
    id: "q08_2", topic: "08", diff: "easy", type: "judge",
    stem: "E-R 图中，矩形表示实体型，椭圆形表示属性，菱形表示实体之间的联系，且“联系”本身也可以拥有属性。",
    options: ["正确（√）", "错误（×）"],
    answer: 0,
    explain: "正确！如学生与课程之间“选课”菱形上就挂着“成绩 Grade”属性，仓库与零件之间“存放”菱形上挂着“库存数量 Quantity”。",
    source: "08｜课件 p.33–34"
  },
  {
    id: "q08_3", topic: "08", diff: "easy", type: "single",
    stem: "需求分析阶段最核心的产出物、用来描述数据库中数据的“元数据（不是数据本身）”的是（  ）。",
    options: ["E-R 图", "数据字典（Data Dictionary）", "SQL 建表脚本", "聚集索引"],
    answer: 1,
    explain: "数据字典是对数据的描述（元数据），包括 5 项内容：数据项、数据结构、数据流、数据存储、处理过程。",
    source: "08｜课件 p.20–21"
  },
  {
    id: "q08_4", topic: "08", diff: "medium", type: "single",
    stem: "合并两张局部 E-R 图时，分图 A 把“系”叫 Department，分图 B 把同一个东西叫 Unit。这属于哪一类冲突？（  ）",
    options: ["属性冲突（属性域冲突）", "命名冲突（异名同义）", "结构冲突（抽象不同）", "结构冲突（基数不同）"],
    answer: 1,
    explain: "同一个含义起了两个不同名字（Department vs Unit），属于命名冲突里的【异名同义】；解决方案是协商统一命名为 Department。",
    source: "08｜Review R58–64 / 课件 p.53"
  },
  {
    id: "q08_5", topic: "08", diff: "medium", type: "single",
    stem: "将 E-R 图转换为关系模式时，一个 m:n（多对多）联系必须转换为（  ）。",
    options: [
      "并入 m 端实体的关系模式",
      "并入 n 端实体的关系模式",
      "一个独立的关系模式，其主码为两端实体主码的组合（联合主码）",
      "直接删除忽略"
    ],
    answer: 2,
    explain: "m:n 联系无法并入任何一端（会破坏 1NF），必须独立建表，属性包括两端主码及联系自身属性，主码为【两端实体主码的组合】。",
    source: "08｜Review R65–73"
  },
  {
    id: "q08_6", topic: "08", diff: "medium", type: "judge",
    stem: "数据库“重组织（Reorganization）”是指不改变逻辑模式和内模式，只整理磁盘存储碎片、重排物理空间以提升性能。",
    options: ["正确（√）", "错误（×）"],
    answer: 0,
    explain: "正确！区分：重组织 = 收拾整理不砸墙（不改模式）；重构造 = 业务剧变修改模式或内模式（增删列、拆表）。",
    source: "08｜8.4 / 课件 p.88"
  },
  {
    id: "q08_7", topic: "08", diff: "hard", type: "single",
    stem: "1:n 联系“仓库(1) — 工作 — 员工(n)”如果选择【独立建表】为 Work(Eno, Wno)，则该表的主码应该是（  ）。",
    options: ["仓库号 Wno", "员工号 Eno（n 端主码）", "联合主码 (Eno, Wno)", "不需要设主码"],
    answer: 1,
    explain: "高频必错坑！独立建表时主码【只能取 n 端（员工 Eno）的主码】。若误画成联合主码 (Eno, Wno)，就会允许同一个员工在两个仓库工作，把 1:n 破坏成 m:n！",
    source: "08｜Review R65–76 原题"
  },
  {
    id: "q08_8", topic: "08", diff: "hard", type: "single",
    stem: "在课件“简单教务管理系统”合并后的初步 E-R 图中，哪一项【不是】需要删除的冗余？（  ）",
    options: [
      "Course 实体中的 Teacher ID 属性",
      "Student 实体中的 Average score（平均分）属性",
      "Department — Starting the course — Course 联系",
      "Selecting the course（选课）联系上的 Grade 属性"
    ],
    answer: 3,
    explain: "Course.Teacher ID 可由“任课”推出，Student.Average score 可由 Grade 算出，“系-开课-课”可由“归属+任课”推出，都是冗余；而选课联系上的 Grade 是原始核心数据，绝不能删！",
    source: "08｜课件 p.57–58"
  },

  // ================= 09 恢复与并发控制 =================
  {
    id: "q09_1", topic: "09", diff: "easy", type: "single",
    stem: "事务的 ACID 四大特性中，保证“事务中包含的操作要么全做、要么全不做”的是（  ）。",
    options: ["一致性（Consistency）", "原子性（Atomicity）", "隔离性（Isolation）", "持久性（Durability）"],
    answer: 1,
    explain: "ACID：A 原子性（全做或全不做）、C 一致性（从一致态到一致态）、I 隔离性（并发互不干扰）、D 持久性（提交后永久生效）。",
    source: "09｜Review R78–84"
  },
  {
    id: "q09_2", topic: "09", diff: "easy", type: "judge",
    stem: "事务不仅是数据库恢复的基本单位，也是数据库并发控制的基本单位。",
    options: ["正确（√）", "错误（×）"],
    answer: 0,
    explain: "正确！这是课件 p.4 与 p.47 明确标红的原话：Transactions are the basic unit of recovery and concurrency control。",
    source: "09｜课件 p.4 / p.47"
  },
  {
    id: "q09_3", topic: "09", diff: "easy", type: "single",
    stem: "在封锁相容矩阵中，如果事务 T1 已经对数据 A 加了共享锁（S 锁），那么事务 T2 还可以对 A 加什么锁？（  ）",
    options: ["可以加 S 锁，不能加 X 锁", "可以加 X 锁，不能加 S 锁", "S 锁和 X 锁都可以加", "S 锁和 X 锁都不能加"],
    answer: 0,
    explain: "记住 3×3 相容矩阵铁律：带锁的 4 种组合中，【只有 S + S = Y 相容】，其余（X+X、X+S、S+X）全部冲突阻塞！",
    source: "09｜Review R87–90 / 课件 p.63"
  },
  {
    id: "q09_4", topic: "09", diff: "medium", type: "single",
    stem: "机票余票 A=16：T1 读 A=16，T2 也读 A=16；随后 T1 把 A 减 1 写入 15，T2 把 A 减 3 写入 13，覆盖了 T1 的售票结果。这种并发异常属于（  ）。",
    options: ["读脏数据", "不可重复读", "丢失修改（Lost Update）", "幻读"],
    answer: 2,
    explain: "两个写事务读了同一份旧值，后写的 T2 覆盖破坏了先写的 T1 的修改，属于典型的【丢失修改】（课件 p.52 原例！）。",
    source: "09｜Review R85–86 / 课件 p.52"
  },
  {
    id: "q09_5", topic: "09", diff: "medium", type: "single",
    stem: "事务 T1 把数据 C 从 100 改成 200 后，事务 T2 读走了 200；随后 T1 因故障执行 ROLLBACK 把 C 恢复为 100。T2 读到的 200 属于（  ）。",
    options: ["丢失修改", "读“脏”数据（Dirty Read）", "不可重复读", "死锁"],
    answer: 1,
    explain: "只要看到“读了别人【未提交】且随后【ROLLBACK】的无效数据”，秒选【读脏数据】（课件 p.57 原例！）。",
    source: "09｜Review R85–86 / 课件 p.57"
  },
  {
    id: "q09_6", topic: "09", diff: "medium", type: "judge",
    stem: "登记日志文件必须遵循“先写日志文件，后写数据库（WAL）”的原则。",
    options: ["正确（√）", "错误（×）"],
    answer: 0,
    explain: "正确！若脏数据先落盘而日志没落盘就断电，重启时没有修改前的旧值，就彻底无法 UNDO 撤销未提交的修改了。",
    source: "09｜课件 p.36"
  },
  {
    id: "q09_7", topic: "09", diff: "hard", type: "single",
    stem: "发生“系统故障（软故障，如突然停电，磁盘完好但内存丢失）”重启恢复时，DBMS 对两类事务的处理方式是（  ）。",
    options: [
      "只需重装后备副本，无需日志",
      "对未提交的事务做 UNDO（反向撤销），对已提交的事务做 REDO（正向重做）",
      "只做 UNDO，不做 REDO",
      "必须由 DBA 手动介入敲命令修复"
    ],
    answer: 1,
    explain: "系统故障由 DBMS 重启时自动完成（无需 DBA 介入）：正扫日志建 REDO/UNDO 队列 → 对未提交事务反向 UNDO → 对已提交事务正向 REDO（课件 p.40–41）！",
    source: "09｜课件 p.40–41"
  },
  {
    id: "q09_8", topic: "09", diff: "hard", type: "judge",
    stem: "数据库镜像（Database Mirror）在无故障时可以用于并发读（主写镜读），在介质故障时可自动切镜像恢复，因此它可以完全替代定期的数据转储备份。",
    options: ["正确（√）", "错误（×）"],
    answer: 1,
    explain: "错误！镜像会实时同步主库的所有操作——如果人为误删了整张表，镜像库里也会瞬间被删光！因此镜像【不能】替代定期的历史转储备份。",
    source: "09｜课件 p.44–45"
  },

  // ================= 专题扩充题库（+90 题：每章新增 10 题，共 162 题！） =================

  // ---- 01 概论与核心架构 (+10) ----
  {
    id: "q01_9", topic: "01", diff: "easy", type: "single",
    stem: "数据库（DB）是长期存储在计算机内、有组织的、可共享的（  ）数据的集合。",
    options: ["大量", "少量", "临时", "无结构"],
    answer: 0,
    explain: "DB 的经典定义：长期存储在计算机内、有组织的、可共享的【大量】数据的集合。",
    source: "01｜Review R3 / Ch.1"
  },
  {
    id: "q01_10", topic: "01", diff: "easy", type: "single",
    stem: "数据库系统中负责全面管理和控制数据库、监控性能与备份恢复的专门人员称为（  ）。",
    options: ["终端用户", "程序员", "数据库管理员（DBA）", "系统架构师"],
    answer: 2,
    explain: "DBA（Database Administrator）负责定义数据库各级模式、制定安全与完整性规则、监督运行性能以及转储与恢复。",
    source: "01｜课件 Ch.1"
  },
  {
    id: "q01_11", topic: "01", diff: "easy", type: "judge",
    stem: "与文件系统相比，数据库系统最突出的优势之一是能够显著降低数据冗余并提高数据共享度。",
    options: ["正确（√）", "错误（×）"],
    answer: 0,
    explain: "正确！文件系统面向单一应用、数据冗余大、共享性差；数据库系统面向全局组织数据，数据共享性高、冗余度低且易扩充。",
    source: "01｜Review R4"
  },
  {
    id: "q01_12", topic: "01", diff: "medium", type: "single",
    stem: "在数据管理技术的人工管理阶段，下列说法正确的是（  ）。",
    options: ["数据可以长期保存", "数据面向多个应用高度共享", "数据不保存、不共享，完全由应用程序自己管理", "已经出现了 DBMS 软件"],
    answer: 2,
    explain: "人工管理阶段（20世纪50年代中期前）：没有磁盘等大容量存储设备，数据随程序运行临时产生、不保存、不共享，程序与数据一一对应。",
    source: "01｜Review R4 / Ch.1"
  },
  {
    id: "q01_13", topic: "01", diff: "medium", type: "single",
    stem: "在概念模型（信息世界）中，客观存在并可相互区别的事物称为（  ）。",
    options: ["属性", "实体（Entity）", "码", "域"],
    answer: 1,
    explain: "概念模型 7 个基础术语：实体（客观存在可区分的事物）、属性（实体的某一特征）、码（唯一标识实体的属性集）、实体型、实体集、联系。",
    source: "01｜课件 Ch.2"
  },
  {
    id: "q01_14", topic: "01", diff: "medium", type: "judge",
    stem: "数据库管理系统（DBMS）位于用户与操作系统之间，是一种系统软件。",
    options: ["正确（√）", "错误（×）"],
    answer: 0,
    explain: "正确！DBMS 是运行在操作系统之上的大型系统软件，负责数据定义、组织存储、操纵查询以及事务运行管理。",
    source: "01｜课件 Ch.1"
  },
  {
    id: "q01_15", topic: "01", diff: "medium", type: "single",
    stem: "在三级模式结构中，描述数据库中全体数据的全局逻辑结构和特征的是（  ）。",
    options: ["外模式（子模式）", "模式（逻辑模式）", "内模式（存储模式）", "物理模式"],
    answer: 1,
    explain: "外模式 = 用户局部视图（多个）；模式 = 全局逻辑结构（1个）；内模式 = 物理存储方式与存取路径（1个）。",
    source: "01｜Review R7–10"
  },
  {
    id: "q01_16", topic: "01", diff: "hard", type: "single",
    stem: "若某应用程序只关心 Student 表中的学号和姓名两列，后来管理员在 Student 表末尾新增了一列 Email，原应用程序无需改动即可继续运行。这体现了（  ）。",
    options: ["物理独立性", "逻辑独立性", "结构冗余性", "事务原子性"],
    answer: 1,
    explain: "增删表的列改变了全局逻辑结构（模式），而原程序依赖的外模式（只取 Sno、Sname）保持不变，靠【外模式/模式映像】保障的是逻辑独立性。",
    source: "01｜Review R11–12"
  },
  {
    id: "q01_17", topic: "01", diff: "hard", type: "judge",
    stem: "当数据库的逻辑结构（模式）改变时，只需改变“模式/内模式映像”，就能保证应用程序不受影响。",
    options: ["正确（√）", "错误（×）"],
    answer: 1,
    explain: "错误！逻辑结构（模式）改变时，要改变的是【外模式/模式映像】来保证逻辑独立性；【模式/内模式映像】只在物理存储（内模式）变化时才改。",
    source: "01｜Review R11–12"
  },
  {
    id: "q01_18", topic: "01", diff: "hard", type: "single",
    stem: "在层次模型和网状模型中，实体之间的联系主要通过什么方式实现？（  ）",
    options: ["二维表中的公共属性（外码）", "指针（Pointer）", "SQL 视图", "哈希函数"],
    answer: 1,
    explain: "层次和网状模型都属于格式化非关系模型，靠【指针】连接记录；关系模型则完全用二维表中的【外码】表达联系，数据结构更简洁。",
    source: "01｜课件 Ch.2"
  },

  // ---- 02 关系模型基础 (+10) ----
  {
    id: "q02_9", topic: "02", diff: "easy", type: "single",
    stem: "关系模型中，用来描述“二维表的一列（字段）的合法取值范围”的术语是（  ）。",
    options: ["元组", "域（Domain）", "基数", "候选码"],
    answer: 1,
    explain: "域（Domain）是一组具有相同数据类型的值的集合，如性别的域为 {'男','女'}。",
    source: "02｜Review R14 / Ch.3"
  },
  {
    id: "q02_10", topic: "02", diff: "easy", type: "judge",
    stem: "关系模型中，“关系模式”描述的是表的结构（型），是静态且相对稳定的；“关系”描述的是表中具体的数据行（值），会随增删改动态变化。",
    options: ["正确（√）", "错误（×）"],
    answer: 0,
    explain: "正确！关系模式 = 表头/骨架（型）；关系 = 某一时刻的整张数据表内容（值）。",
    source: "02｜课件 Ch.3"
  },
  {
    id: "q02_11", topic: "02", diff: "easy", type: "single",
    stem: "如果一个关系表有 5 个属性（列）和 100 个元组（行），则该关系的“目（度，Degree）”是（  ）。",
    options: ["5", "100", "500", "105"],
    answer: 0,
    explain: "目/度（Degree）指列数（属性个数）= 5；基数（Cardinality）指行数（元组个数）= 100。",
    source: "02｜课件 Ch.3"
  },
  {
    id: "q02_12", topic: "02", diff: "medium", type: "single",
    stem: "基本表、查询表、视图表三类关系中，实际存储在数据库磁盘中、拥有真实数据的是（  ）。",
    options: ["仅视图表", "仅基本表", "仅查询表", "三类全都实际存储数据"],
    answer: 1,
    explain: "只有【基本表】实际存储数据；视图表是虚表（只存定义）；查询表是执行查询时临时生成的结果表。",
    source: "02｜课件 Ch.3"
  },
  {
    id: "q02_13", topic: "02", diff: "medium", type: "single",
    stem: "不包含在任何一个候选码中的属性称为（  ）。",
    options: ["主属性", "非主属性（非码属性）", "超码", "外码"],
    answer: 1,
    explain: "包含在【任意一个】候选码中的属性都叫主属性；不在任何候选码中的属性叫非主属性（非码属性）。",
    source: "02｜课件 Ch.3"
  },
  {
    id: "q02_14", topic: "02", diff: "medium", type: "judge",
    stem: "同一个关系表中，任意两个不同列（属性）的列名称可以相同，只要它们的数据类型不同即可。",
    options: ["正确（√）", "错误（×）"],
    answer: 1,
    explain: "错误！基本关系的六条性质之一明确规定：同一个关系中，属性名必须互不相同（哪怕源自同一个域也要取不同名字）。",
    source: "02｜Review R16"
  },
  {
    id: "q02_15", topic: "02", diff: "medium", type: "single",
    stem: "若 Student 表中有 Sno（学号，唯一）和 IDCard（身份证号，唯一）两个属性，下列属于“超码”但【不是】“候选码”的是（  ）。",
    options: ["(Sno)", "(IDCard)", "(Sno, Sname)", "以上都是候选码"],
    answer: 2,
    explain: "候选码要求【最小性】——去掉任一属性就不能唯一标识行。(Sno, Sname) 能唯一标识行所以是超码，但去掉 Sname 后单靠 Sno 依然唯一，所以它不是候选码！",
    source: "02｜课件 Ch.3 p.12–14"
  },
  {
    id: "q02_16", topic: "02", diff: "hard", type: "single",
    stem: "在关系数据语言中，以“集合运算（选择、投影、连接、除等）”为核心、偏过程化的查询语言是（  ）。",
    options: ["关系代数", "元组关系演算", "域关系演算", "SQL 的 DDL 部分"],
    answer: 0,
    explain: "关系数据语言分三类：关系代数（用集合运算符一步步指定怎么求）、关系演算（元组/域演算，只说明要什么，非过程化）、兼有两者特点的 SQL。",
    source: "02｜课件 Ch.3"
  },
  {
    id: "q02_17", topic: "02", diff: "hard", type: "judge",
    stem: "某关系表的某个属性如果允许“表中有表”（即某个单元格里再嵌套一张小表），则可以通过拆分把多值拉平来满足第一范式（1NF）。",
    options: ["正确（√）", "错误（×）"],
    answer: 0,
    explain: "正确！Review R17–18 原题就是把含子表/多值列的表格拆平为原子值二维表，使之满足关系模型的基本要求。",
    source: "02｜Review R17–18"
  },
  {
    id: "q02_18", topic: "02", diff: "hard", type: "single",
    stem: "设表 R 的外码 F 参照表 S 的主码 P。下列说法【错误】的是（  ）。",
    options: [
      "F 和 P 的列名可以不同，但必须定义在相同的域上",
      "R 和 S 可以是同一张表（自参照）",
      "R 中的外码 F 必须也是 R 的主码",
      "若 F 不是 R 的主码分量，则 F 可以取 NULL"
    ],
    answer: 2,
    explain: "外码不一定是本表的主码！例如 Student(Sno, Sname, Dno) 中 Dno 参照 Dept(Dno)，Dno 是外码但只是普通列、不是 Student 的主码。",
    source: "02｜Review R5–6 / Ch.3"
  },

  // ---- 03 关系代数 (+10) ----
  {
    id: "q03_9", topic: "03", diff: "easy", type: "single",
    stem: "在关系代数中，用于从关系中“挑选需要的列（属性）”的运算符是（  ）。",
    options: ["选择 σ", "投影 π", "连接 ⋈", "差 −"],
    answer: 1,
    explain: "投影 π 按列裁剪（垂直方向）并自动去重；选择 σ 按行筛选（水平方向）。",
    source: "03｜Review R21 / Ch.4"
  },
  {
    id: "q03_10", topic: "03", diff: "easy", type: "single",
    stem: "下列 4 种关系代数运算中，属于“传统集合运算”的是（  ）。",
    options: ["选择 σ", "投影 π", "并 ∪、差 −、交 ∩、笛卡尔积 ×", "除法 ÷"],
    answer: 2,
    explain: "8 种运算分两大家族：传统集合运算（∪、−、∩、×）；专门关系运算（σ、π、⋈、÷）。",
    source: "03｜课件 Ch.4"
  },
  {
    id: "q03_11", topic: "03", diff: "easy", type: "judge",
    stem: "关系代数中，并（∪）、交（∩）和自然连接（⋈）都是满足交换律的，但差（−）不满足交换律。",
    options: ["正确（√）", "错误（×）"],
    answer: 0,
    explain: "正确！R − S 表示“在 R 中但不在 S 中”，与 S − R 结果完全不同，顺序绝对不能颠倒。",
    source: "03｜课件 Ch.4"
  },
  {
    id: "q03_12", topic: "03", diff: "medium", type: "single",
    stem: "执行表达式 π_{Sname}(σ_{Sdept='CS'}(Student)) 的语义是（  ）。",
    options: ["查询 CS 系全部学生的全部信息", "查询 CS 系全部学生的姓名", "查询所有学生的院系", "查询不是 CS 系的学生姓名"],
    answer: 1,
    explain: "从里往外读：先 σ_{Sdept='CS'} 挑出 CS 系的行，再 π_{Sname} 只保留姓名列。",
    source: "03｜Review R21 / Ch.4"
  },
  {
    id: "q03_13", topic: "03", diff: "medium", type: "single",
    stem: "表 R 有 3 行，表 S 有 3 行，其中有 2 行在 R 和 S 中完全相同。则 R ∪ S 和 R ∩ S 的行数分别是（  ）。",
    options: ["6 行，2 行", "4 行，2 行", "4 行，1 行", "3 行，2 行"],
    answer: 1,
    explain: "并集自动去重：3 + 3 − 2 = 4 行；交集是两边共有的行 = 2 行。",
    source: "03｜课件 Ch.4"
  },
  {
    id: "q03_14", topic: "03", diff: "medium", type: "judge",
    stem: "在做等值连接时，如果参与连接的两张表有同名的公共属性，结果中会保留这两列；而自然连接会自动去掉其中重复的一列。",
    options: ["正确（√）", "错误（×）"],
    answer: 0,
    explain: "正确！这是等值连接与自然连接最直观的区别（也常在选择题里考察列数计算）。",
    source: "03｜课件 Ch.4"
  },
  {
    id: "q03_15", topic: "03", diff: "medium", type: "single",
    stem: "做关系代数除法 R(X, Y) ÷ S(Y, Z) 时，必须满足的前提条件是（  ）。",
    options: ["R 和 S 列数必须完全相同", "R 和 S 必须有公共属性组 Y（Y 非空且同域），且 R 中还有非空属性组 X", "Z 必须非空", "R 的行数必须少于 S"],
    answer: 1,
    explain: "除法 3 大前提：① 公共列 Y 非空且取自相同域；② R 的剩余列 X 非空（最终结果列就是 X）；③ S 的独有列 Z 可有可无（除法时直接忽略）。",
    source: "03｜3.3 ③ / Ch.4"
  },
  {
    id: "q03_16", topic: "03", diff: "hard", type: "single",
    stem: "“悬浮元组（Dangling Tuple）”是指在自然连接过程中被（  ）的元组。",
    options: ["重复输出", "因为另一张表找不到匹配项而被舍弃", "自动补 NULL 输出", "用来当主码"],
    answer: 1,
    explain: "普通自然连接会把配不上的行（悬浮元组）直接扔掉；而【外连接（左/右/全外连接）】正是为了把这些悬浮元组保留下来并补 NULL 而诞生的。",
    source: "03｜课件 Ch.4"
  },
  {
    id: "q03_17", topic: "03", diff: "hard", type: "single",
    stem: "关系代数查询优化时，一条最核心的等价变换原则是（  ）。",
    options: ["尽可能先做笛卡尔积，最后再做选择", "尽可能先做选择 σ（把不需要的行提前过滤掉），再做连接 ⋈", "禁止使用投影 π", "把所有自然连接改成外连接"],
    answer: 1,
    explain: "“选择下推”是关系代数优化第一铁律：先用 σ 砍掉大量无关行，可以成百上千倍缩小连接中间表的体积！",
    source: "03｜Review R22 / 查询优化"
  },
  {
    id: "q03_18", topic: "03", diff: "hard", type: "single",
    stem: "已知 5 种基本关系代数运算是“并、差、笛卡尔积、选择、投影”。交（∩）运算可以用哪种基本运算组合等价表示？（  ）",
    options: ["R ∪ S", "R − (R − S)", "(R − S) ∪ (S − R)", "R × S"],
    answer: 1,
    explain: "从 R 里剔除“只在 R 而不在 S 的部分（R − S）”，剩下的恰好就是 R 和 S 共同拥有的交集 R ∩ S！",
    source: "03｜课件 Ch.4"
  },

  // ---- 04 SQL 语言全解 (+10) ----
  {
    id: "q04_9", topic: "04", diff: "easy", type: "single",
    stem: "在 SQL 中，用于给查询结果“去除重复行”的关键字是（  ）。",
    options: ["UNIQUE", "DISTINCT", "GROUP", "ONLY"],
    answer: 1,
    explain: "SELECT 默认保留重复行（ALL），加上 DISTINCT（如 SELECT DISTINCT Sdept FROM Student;）才去掉完全重复的行。",
    source: "04｜4.0 & 4.3"
  },
  {
    id: "q04_10", topic: "04", diff: "easy", type: "single",
    stem: "查询年龄在 18 到 20 岁之间（含 18 岁和 20 岁）的学生，使用 BETWEEN 应写为（  ）。",
    options: ["WHERE Sage BETWEEN 18 TO 20", "WHERE Sage BETWEEN 18 AND 20", "WHERE Sage BETWEEN (18, 20)", "WHERE Sage IN (18, 20)"],
    answer: 1,
    explain: "BETWEEN a AND b 是闭区间，包含两头 a 和 b；注意连接词必须是 AND 而不是 TO。",
    source: "04｜4.3"
  },
  {
    id: "q04_11", topic: "04", diff: "easy", type: "judge",
    stem: "SQL 中的通配符“%”匹配任意长度（0 个或多个）的字符，“_”匹配恰好 1 个任意字符。",
    options: ["正确（√）", "错误（×）"],
    answer: 0,
    explain: "正确！如 '张%' 可匹配 '张'、'张三'、'张三丰'；'张_' 只匹配恰好 2 个字的姓张姓名。",
    source: "04｜4.3"
  },
  {
    id: "q04_12", topic: "04", diff: "medium", type: "single",
    stem: "下列关于 WHERE 与 HAVING 的区别，说法正确的是（  ）。",
    options: [
      "WHERE 可以包含 AVG/COUNT 等聚集函数",
      "HAVING 在分组之前对每一行筛选",
      "WHERE 在分组前逐行筛选（严禁聚集函数），HAVING 在 GROUP BY 后按组统计指标筛选",
      "两者完全等价，可以随便互换"
    ],
    answer: 2,
    explain: "执行顺序是 FROM → WHERE（单行安检，禁聚集）→ GROUP BY（分桶）→ HAVING（整桶筛选，常用 AVG/COUNT）。",
    source: "04｜4.3"
  },
  {
    id: "q04_13", topic: "04", diff: "medium", type: "single",
    stem: "若课程名中本身包含真正的下划线“_”（如 'DB_Design'），想查询以 'DB_' 开头的课程，应写成（  ）。",
    options: ["WHERE Cname LIKE 'DB_%'", "WHERE Cname LIKE 'DB!_%' ESCAPE '!'", "WHERE Cname = 'DB_%'", "WHERE Cname LIKE 'DB__%'"],
    answer: 1,
    explain: "必须用 ESCAPE 指定转义符（如 '!'），紧跟在 '!' 后面的 '_' 才取消通配魔法、被当成字面下划线本身。",
    source: "04｜4.3"
  },
  {
    id: "q04_14", topic: "04", diff: "medium", type: "single",
    stem: "建立视图时，以下哪种情况【必须】显式写出视图的括号列名清单？（  ）",
    options: [
      "只要建视图就必须写",
      "视图的某列是聚集函数（如 AVG(Grade)）或算术表达式，或存在多表重名列时",
      "视图里只有 1 列时",
      "带 WHERE 子句时"
    ],
    answer: 1,
    explain: "聚集函数/表达式列没有天然列名、多表连接易重名，所以必须显式写 CREATE VIEW S_G(Sno, Gavg) AS ...。",
    source: "04｜4.6"
  },
  {
    id: "q04_15", topic: "04", diff: "medium", type: "judge",
    stem: "执行 DELETE FROM SC; 会把 SC 表的表结构定义和数据一并彻底销毁。",
    options: ["正确（√）", "错误（×）"],
    answer: 1,
    explain: "错误！DELETE 只删除表里的行数据、保留表壳结构；彻底销毁表结构和数据要用【DROP TABLE SC;】。",
    source: "04｜4.1 & 4.5"
  },
  {
    id: "q04_16", topic: "04", diff: "hard", type: "single",
    stem: "在 SC 表上建立了复合索引 ix_sc ON SC(Cno ASC, Grade DESC)。按最左前缀原则，下面哪条查询【用不上】该索引？（  ）",
    options: [
      "WHERE Cno = '1'",
      "WHERE Cno = '1' AND Grade >= 90",
      "WHERE Grade = 90",
      "WHERE Cno = '2' ORDER BY Grade DESC"
    ],
    answer: 2,
    explain: "最左前缀原则：查询跳过了最左列 Cno、只单独查 Grade = 90 时，无法命中复合索引 (Cno, Grade)，会退化为全表扫描。",
    source: "04｜Review R31–33"
  },
  {
    id: "q04_17", topic: "04", diff: "hard", type: "single",
    stem: "在 SQL 中，想表达“查询选修了 1 号课【同时】又选修了 2 号课的学生学号”，下面写法【错误】的是（  ）。",
    options: [
      "SELECT Sno FROM SC WHERE Cno='1' INTERSECT SELECT Sno FROM SC WHERE Cno='2';",
      "SELECT Sno FROM SC WHERE Cno IN ('1','2') GROUP BY Sno HAVING COUNT(DISTINCT Cno)=2;",
      "SELECT Sno FROM SC WHERE Cno='1' AND Cno='2';",
      "SELECT a.Sno FROM SC a JOIN SC b ON a.Sno=b.Sno WHERE a.Cno='1' AND b.Cno='2';"
    ],
    answer: 2,
    explain: "WHERE 是逐行安检的，同一行里 Cno 不可能同时等于 '1' 又等于 '2'，所以 C 永远返回空集！",
    source: "04｜4.4 ③"
  },
  {
    id: "q04_18", topic: "04", diff: "hard", type: "single",
    stem: "建表时使用“Course a JOIN Course b ON a.Cpno = b.Cno”查询间接先行课，这里的 a 和 b 是（  ）。",
    options: [
      "必须事先 CREATE TABLE 建好的两张新表",
      "仅在当前这一句查询运行期间给 Course 起的临时别名（表外号）",
      "永久保存在数据字典里的视图",
      "索引名称"
    ],
    answer: 1,
    explain: "自身连接只需要一张原表 Course！a 和 b 只是当前查询的临时别名，用来区分“当前课”和“先修课”两个角色，查询一结束就自动消失。",
    source: "04｜4.4 ①"
  },

  // ---- 05 数据库安全性 (+10) ----
  {
    id: "q05_9", topic: "05", diff: "easy", type: "single",
    stem: "在 SQL 中，用于向用户授予操作权限的动词是（  ），用于收回权限的动词是（  ）。",
    options: ["CREATE / DROP", "GRANT / REVOKE", "ALLOW / DENY", "GIVE / TAKE"],
    answer: 1,
    explain: "DCL（数据控制语言）的两大核心动词就是 GRANT（授权）和 REVOKE（收回权限）。",
    source: "05｜Review R43"
  },
  {
    id: "q05_10", topic: "05", diff: "easy", type: "judge",
    stem: "视图机制可以通过“隐藏敏感列并仅授予视图查询权而不授予基表权限”，起到一定的安全保护作用。",
    options: ["正确（√）", "错误（×）"],
    answer: 0,
    explain: "正确！这是数据库安全控制五法之一，能把敏感列（如身份证号、工资）或非本部门行从源头屏蔽。",
    source: "05｜Review R39"
  },
  {
    id: "q05_11", topic: "05", diff: "easy", type: "single",
    stem: "把用户对数据库的登录、增删改查及越权尝试自动记录到日志中以便事后追责的技术称为（  ）。",
    options: ["鉴别", "视图", "审计（Audit）", "加密"],
    answer: 2,
    explain: "审计是“事后追责”防线，记录谁、何时、从何 IP、做了什么操作、是否成功。",
    source: "05｜Review R39 / Ch.8"
  },
  {
    id: "q05_12", topic: "05", diff: "medium", type: "single",
    stem: "下列权限中，【不能】精确授予到某个属性列（只能表级授予）的是（  ）。",
    options: ["SELECT", "UPDATE", "REFERENCES", "DELETE"],
    answer: 3,
    explain: "DELETE 是删除整行记录，没有“只删某一列的值”的操作，因此不存在列级 DELETE 权限！",
    source: "05｜5.2 / Ch.8"
  },
  {
    id: "q05_13", topic: "05", diff: "medium", type: "single",
    stem: "使用数据库“角色（ROLE）”管理 200 名辅导员权限的最大好处是（  ）。",
    options: [
      "加快 SQL 查询速度",
      "批量统一授权与收权，只需修改角色权限即可同步生效到全部成员",
      "完全代替密码登录",
      "可以自动修复硬盘故障"
    ],
    answer: 1,
    explain: "角色是权限的命名集合。给角色加/收权限一次操作，所有拥有该角色的 200 名用户瞬间同步生效，极大降低管理成本与漏改风险。",
    source: "05｜5.2 / Ch.8"
  },
  {
    id: "q05_14", topic: "05", diff: "medium", type: "judge",
    stem: "C2 级安全系统要求“必须具备审计能力”，所以管理员必须默认把所有用户的所有查询操作都永久开启审计。",
    options: ["正确（√）", "错误（×）"],
    answer: 1,
    explain: "错误！审计极度消耗 CPU 和磁盘空间，因此 C2 级只要求系统【具备可开关的审计能力】，由 DBA 按需对核心敏感对象开启。",
    source: "05｜5.1 / Ch.8"
  },
  {
    id: "q05_15", topic: "05", diff: "medium", type: "single",
    stem: "计算机系统的三大类安全性问题通常包括（  ）。",
    options: [
      "技术安全类、管理安全类、政策法律类",
      "实体安全、参照安全、用户定义安全",
      "事务安全、系统安全、介质安全",
      "硬件安全、网络带宽、数据库索引"
    ],
    answer: 0,
    explain: "课件 Ch.8 p.4–8：技术安全类（软硬件防入侵）、管理安全类（制度与人员管理）、政策法律类（法规与道德）。",
    source: "05｜课件 Ch.8"
  },
  {
    id: "q05_16", topic: "05", diff: "hard", type: "single",
    stem: "系统禁止查询单个人的工资，但允许查询人数 ≥ 50 的总工资。黑客先查全校 100 人工资总和，再查“非校长”的 99 人工资总和，相减得出校长工资。这属于（  ）。",
    options: ["SQL 注入", "统计数据库推断攻击", "死锁攻击", "MAC 越权"],
    answer: 1,
    explain: "通过组合多次合法的统计查询（SUM/COUNT）反推出个体机密数值，称为【推断攻击】。",
    source: "05｜5.1 / Ch.8"
  },
  {
    id: "q05_17", topic: "05", diff: "hard", type: "judge",
    stem: "MAC（强制存取控制）之所以禁止高密级主体往低密级客体中写入数据（No Write Down），是为了防止高密级信息被泄露到低级别文件中。",
    options: ["正确（√）", "错误（×）"],
    answer: 0,
    explain: "正确！如果绝密用户把脑子里的绝密信息抄进“公开”文件，低级别用户就能读到了，因此 MAC 必须严格执行“下读上写”。",
    source: "05｜Review R46–48"
  },
  {
    id: "q05_18", topic: "05", diff: "hard", type: "single",
    stem: "在 TCSEC/TDI 标准中，首次引入强制存取控制（MAC）和密级标记的安全等级是（  ）。",
    options: ["C1", "C2", "B1", "A1"],
    answer: 2,
    explain: "C2 = 精细 DAC + 审计；【B1（标记安全保护）】= 引入 MAC 与密级标记，是自主保护与强制保护的分水岭！",
    source: "05｜课件 Ch.8"
  },

  // ---- 06 数据库完整性 (+10) ----
  {
    id: "q06_9", topic: "06", diff: "easy", type: "single",
    stem: "关系模型的三大类完整性约束分别是（  ）。",
    options: [
      "实体完整性、参照完整性、用户定义完整性",
      "安全完整性、审计完整性、加密完整性",
      "主码完整性、索引完整性、视图完整性",
      "原子性、一致性、隔离性"
    ],
    answer: 0,
    explain: "实体完整性管主码（唯一非空），参照完整性管外码（父子一致），用户定义完整性管业务语义红线（NOT NULL/UNIQUE/CHECK 等）。",
    source: "06｜Review R5–6"
  },
  {
    id: "q06_10", topic: "06", diff: "easy", type: "judge",
    stem: "实体完整性要求主码值必须唯一，且联合主码中的【任何一个】分量都不能取 NULL（空值）。",
    options: ["正确（√）", "错误（×）"],
    answer: 0,
    explain: "正确！哪怕只有其中一个分量为空（如 (95001, NULL)），也会违反实体完整性而被拒绝。",
    source: "06｜6.2 ①"
  },
  {
    id: "q06_11", topic: "06", diff: "easy", type: "single",
    stem: "在建表时，限制“学生姓名不能为空”的关键字是（  ）。",
    options: ["UNIQUE", "NOT NULL", "PRIMARY KEY", "CASCADE"],
    answer: 1,
    explain: "NOT NULL 约束该列必填，绝不允许为 NULL（通常只能写在列级）。",
    source: "06｜6.2 ③"
  },
  {
    id: "q06_12", topic: "06", diff: "medium", type: "single",
    stem: "以下 4 种操作中，不会直接破坏“参照完整性”的是（  ）。",
    options: [
      "子表 INSERT 一条父表中不存在外码值的记录",
      "父表 DELETE 一条正被子表引用的记录",
      "父表 UPDATE 修改一条正被子表引用的主码",
      "子表执行一次普通的 SELECT 查询"
    ],
    answer: 3,
    explain: "只有增、删、改（共 4 种：子表插/改外码、父表删/改主码）可能打破参照完整性；只读 SELECT 绝不会破坏数据完整性。",
    source: "06｜6.2 ②"
  },
  {
    id: "q06_13", topic: "06", diff: "medium", type: "single",
    stem: "某部门表 Dept 与员工表 Emp(Eno, Ename, Dno) 中，Dno 是外码（不是 Emp 主码）。撤销部门时希望保留员工记录、只把其 Dno 改成空值待分配，应定义（  ）。",
    options: ["ON DELETE NO ACTION", "ON DELETE CASCADE", "ON DELETE SET NULL", "ON DELETE CHECK"],
    answer: 2,
    explain: "外码非主码分量且业务允许留空时，使用 ON DELETE SET NULL 最合适。",
    source: "06｜6.2 ②"
  },
  {
    id: "q06_14", topic: "06", diff: "medium", type: "judge",
    stem: "在触发器中，INSERT 事件触发的行级触发器只能引用 NEW，不能引用 OLD；DELETE 事件只能引用 OLD，不能引用 NEW。",
    options: ["正确（√）", "错误（×）"],
    answer: 0,
    explain: "正确！插入之前还没有旧行，所以 INSERT 只有 NEW；删除之后没有新行，所以 DELETE 只有 OLD；只有 UPDATE 既有 OLD 又有 NEW。",
    source: "06｜6.3 ②"
  },
  {
    id: "q06_15", topic: "06", diff: "medium", type: "single",
    stem: "给表加“约束名”（如 CONSTRAINT C3 CHECK (Sage < 30)）的主要目的是（  ）。",
    options: [
      "让查询速度更快",
      "方便日后业务变更时按名字精准删除或替换该约束",
      "允许插入 NULL 值",
      "把列变成主码"
    ],
    answer: 1,
    explain: "SQL 没有直接修改约束的命令，只有提前用 CONSTRAINT 起好名字，日后才能 ALTER TABLE DROP CONSTRAINT C3 再 ADD 新规则。",
    source: "06｜6.2 ③"
  },
  {
    id: "q06_16", topic: "06", diff: "hard", type: "single",
    stem: "两张表存在“循环外码”（院系表参照院长工号，教师表又参照所属院系号）。新建院系并同时任命首任院长时，必须依赖 DBMS 的哪种检查方式？（  ）",
    options: ["立即检查（Immediate）", "延迟检查（Deferred，到 COMMIT 前统一核验）", "跳过检查", "手工检查"],
    answer: 1,
    explain: "立即检查会导致先插哪个都报错（鸡生蛋蛋生鸡）；开启延迟检查后，两条都写完在 COMMIT 前一起核验即可顺利通过！",
    source: "06｜6.1 / Ch.9"
  },
  {
    id: "q06_17", topic: "06", diff: "hard", type: "single",
    stem: "在元组级约束 CHECK (Ssex = 'Female' OR Sname NOT LIKE 'Ms.%') 中，若尝试插入 ('Male', 'Ms. Zhang')，结果是（  ）。",
    options: ["放行（TRUE）", "拦截（FALSE）", "变成 NULL 放行", "随机决定"],
    answer: 1,
    explain: "左边 'Male'='Female' 为 FALSE，右边 'Ms. Zhang' NOT LIKE 'Ms.%' 也为 FALSE，FALSE OR FALSE = FALSE → 被 CHECK 当场拦截！",
    source: "06｜6.2 ③ / Ch.9"
  },
  {
    id: "q06_18", topic: "06", diff: "hard", type: "single",
    stem: "DBMS 维护触发器的完整执行顺序是（  ）。",
    options: [
      "SQL 本体 → BEFORE 触发器 → AFTER 触发器",
      "BEFORE 语句级 → BEFORE 行级 → 执行 SQL 本体与完整性检查 → AFTER 行级 → AFTER 语句级",
      "AFTER 行级 → BEFORE 行级 → SQL 本体",
      "BEFORE 行级 → BEFORE 语句级 → SQL 本体 → AFTER 语句级 → AFTER 行级"
    ],
    answer: 1,
    explain: "先外后内执行 BEFORE（语句级→行级）→ 跑 SQL 本体和完整性检查 → 再内后外执行 AFTER（行级→语句级）。",
    source: "06｜6.3 ② / Ch.9"
  },

  // ---- 07 关系数据理论 (+10) ----
  {
    id: "q07_9", topic: "07", diff: "easy", type: "single",
    stem: "如果 Y ⊆ X，则 X → Y 必然成立，这种函数依赖被称为（  ）。",
    options: ["非平凡函数依赖", "平凡函数依赖", "传递函数依赖", "多值依赖"],
    answer: 1,
    explain: "如 (Sno, Cno) → Sno 就是平凡函数依赖（等于说“知道学号和课号就能知道学号”，是废话）；范式判定只关注非平凡函数依赖。",
    source: "07｜7.2 ① / Ch.10"
  },
  {
    id: "q07_10", topic: "07", diff: "easy", type: "judge",
    stem: "在 S-L-C 表中，“新设 AI 学院但还没有学生选课，因此学院办公楼信息插不进表”属于插入异常。",
    options: ["正确（√）", "错误（×）"],
    answer: 0,
    explain: "正确！因为主码是 (Sno, Cno)，没有学生选课主码为空，导致合法的学院信息无法独立插入。",
    source: "07｜Review R50"
  },
  {
    id: "q07_11", topic: "07", diff: "easy", type: "single",
    stem: "3NF 相比于 2NF，重点消除的是非主属性对候选码的（  ）。",
    options: ["原子值问题", "部分函数依赖", "传递函数依赖", "多值依赖"],
    answer: 2,
    explain: "记住升级阶梯：1NF 原子化 → 2NF 消部分依赖 → 3NF 消传递依赖（二传手） → BCNF 消主属性违规 → 4NF 消非平凡多值依赖。",
    source: "07｜7.3 / Review R51"
  },
  {
    id: "q07_12", topic: "07", diff: "medium", type: "single",
    stem: "用 L/R/N/LR 四类属性法求候选码时，下列哪两类属性【一定出现在每一个候选码中】？（  ）",
    options: ["R 类和 LR 类", "L 类（只在左）和 N 类（左右都不现）", "R 类和 N 类", "只有 LR 类"],
    answer: 1,
    explain: "因为没有任何箭头指向 L 类和 N 类，别人推不出它们，所以每个候选码都必须包含它们！而 R 类只在右边，绝不会出现在候选码里。",
    source: "07｜7.2 ③ / Ch.10"
  },
  {
    id: "q07_13", topic: "07", diff: "medium", type: "single",
    stem: "已知表 S-D-L(Sno, Sdept, Sloc)，主码为 Sno，且 Sno → Sdept、Sdept → Sloc（Sdept ⇸ Sno）。该表最高属于（  ）。",
    options: ["1NF", "2NF（但不属于 3NF）", "3NF", "BCNF"],
    answer: 1,
    explain: "单属性码天然满足 2NF ✅；但非主属性 Sloc 通过“二传手”Sdept 传递依赖于 Sno，违反 3NF ❌！因此最高只属于 2NF。",
    source: "07｜Review R50–51"
  },
  {
    id: "q07_14", topic: "07", diff: "medium", type: "judge",
    stem: "函数依赖 X → Y 是多值依赖 X ↠ Y 的特例，但反过来多值依赖不一定是函数依赖。",
    options: ["正确（√）", "错误（×）"],
    answer: 0,
    explain: "正确！多值依赖允许一个 X 对应一组无关的 Y 值集合；当集合大小固定为 1 时，就是普通函数依赖。",
    source: "07｜课件 Ch.10"
  },
  {
    id: "q07_15", topic: "07", diff: "medium", type: "single",
    stem: "根据 Armstrong 公理系统，若已知 X → Y 和 Y → Z，则可以推出 X → Z，这被称为（  ）。",
    options: ["自反律", "增广律", "传递律", "合并规则"],
    answer: 2,
    explain: "三条基本公理：自反律、增广律、传递律；三条推论：合并规则、伪传递规则、分解规则。",
    source: "07｜7.2 ② / Ch.10"
  },
  {
    id: "q07_16", topic: "07", diff: "hard", type: "single",
    stem: "把 R(A, B, C) 错误地按公共列 B 拆成 R1(A, B) 和 R2(B, C) 后再自然连接，行数从 2 行变成了 4 行（多出 2 行虚假记录）。这称为（  ）。",
    options: ["无损连接", "有损连接（Lossy Join）", "保持函数依赖", "传递依赖"],
    answer: 1,
    explain: "虽然行数“变多”了，但真实配对信息反而丢失了（分不清哪条是原行、哪条是假拼出来的），所以称为【有损连接】。",
    source: "07｜7.3 / Ch.10"
  },
  {
    id: "q07_17", topic: "07", diff: "hard", type: "single",
    stem: "下列关于规范化分解目标的说法，正确的是（  ）。",
    options: [
      "分解到 BCNF 一定同时满足无损连接和保持函数依赖",
      "分解到 3NF 总能同时满足无损连接和保持函数依赖；分解到 BCNF 必能无损连接，但不一定保持函数依赖",
      "规范化级别越高查询速度一定越快",
      "有损连接分解在实际设计中是被推荐的"
    ],
    answer: 1,
    explain: "非常经典的期末选择考点！STJ 原题就是最好的证明：拆到 BCNF 无损连接 ✅，但不保持 (S,J)→T ❌。",
    source: "07｜7.3 / Review R52–53"
  },
  {
    id: "q07_18", topic: "07", diff: "hard", type: "single",
    stem: "最小函数依赖集（正则覆盖）求解时，第一步通常是（  ）。",
    options: ["删掉所有属性", "把每条依赖的右部拆成单属性（右部单属性化）", "求全表笛卡尔积", "把左部合并"],
    answer: 1,
    explain: "最小依赖集三步法：① 右部单属性化（如 A→BC 拆为 A→B, A→C）→ ② 去多余依赖 → ③ 去左部多余属性。",
    source: "07｜7.2 ② / Ch.10"
  },

  // ---- 08 数据库设计 (+10) ----
  {
    id: "q08_9", topic: "08", diff: "easy", type: "single",
    stem: "数据库设计六个阶段中，整个设计的起点、也是最耗时最困难的一步是（  ）。",
    options: ["物理结构设计", "需求分析", "数据库实施", "运行与维护"],
    answer: 1,
    explain: "需求分析直接决定后续所有阶段的成败，是最基础、最耗时也最容易产生理解偏差的阶段。",
    source: "08｜课件 p.8 & p.13"
  },
  {
    id: "q08_10", topic: "08", diff: "easy", type: "judge",
    stem: "大型信息系统数据库设计常采用“自顶向下进行需求分析，自底向上进行概念结构设计（先画分 E-R 图再合并）”的策略。",
    options: ["正确（√）", "错误（×）"],
    answer: 0,
    explain: "正确！这是课件 p.38 明确强调的标准工程策略。",
    source: "08｜课件 p.38"
  },
  {
    id: "q08_11", topic: "08", diff: "easy", type: "single",
    stem: "在 E-R 图向关系模式转换的 6 条准则中，每一个“实体型”应该转换成（  ）。",
    options: ["一个属性", "一个独立的关系模式（表）", "一个视图", "一个触发器"],
    answer: 1,
    explain: "准则 ①：每个实体型转成一张关系表，实体的简单属性作列，实体的码原样作表主码。",
    source: "08｜Review R65 / 课件 p.63"
  },
  {
    id: "q08_12", topic: "08", diff: "medium", type: "single",
    stem: "需求分析调查方法中，“设计者亲自参与用户业务工作，了解最准确但最耗时”的方法是（  ）。",
    options: ["查阅记录", "开调查会", "跟班作业", "发调查表"],
    answer: 2,
    explain: "6 种调查方法：跟班作业（最准最耗时）、开调查会、请专人介绍、询问、设计调查表、查阅记录。",
    source: "08｜课件 p.17–18"
  },
  {
    id: "q08_13", topic: "08", diff: "medium", type: "single",
    stem: "合并分 E-R 图时，仓库用 kg 记录零件重量，采购部用 g 记录零件重量。这属于（  ）。",
    options: ["命名冲突", "属性取值单位冲突（属性冲突）", "结构冲突", "冗余联系"],
    answer: 1,
    explain: "属性冲突包含两类：属性域冲突（如 INT vs CHAR）与属性取值单位冲突（如 kg vs g）。",
    source: "08｜Review R58–64 / 课件 p.46"
  },
  {
    id: "q08_14", topic: "08", diff: "medium", type: "judge",
    stem: "为了简化 E-R 图，能当“属性”处理的对象尽量当属性，但该对象必须不可再分且不能与其他实体发生独立联系。",
    options: ["正确（√）", "错误（×）"],
    answer: 0,
    explain: "正确！这就是实体 vs 属性划分的两条黄金准则（课件 p.37）。",
    source: "08｜课件 p.36–37"
  },
  {
    id: "q08_15", topic: "08", diff: "medium", type: "single",
    stem: "一个 1:n 联系最推荐转换为关系模式的方式是（  ）。",
    options: [
      "把 n 端的主码放进 1 端表中",
      "把 1 端的主码和联系属性并入 n 端关系模式中作外码（n 端主码不变）",
      "删除 1 端表",
      "必须新建一张独立表且设为联合主码"
    ],
    answer: 1,
    explain: "若强行塞进 1 端（比如一个班级一行塞 50 个学号）会违反 1NF；并入 n 端最清爽且少产生表连接。",
    source: "08｜Review R66–68"
  },
  {
    id: "q08_16", topic: "08", diff: "hard", type: "single",
    stem: "如果把 1:1 联系合并到其中一端（如 Employee 领 Card），或者独立建表，必须格外注意什么才能避免破坏 1:1？（  ）",
    options: [
      "不需要任何约束",
      "给外码加上 UNIQUE 唯一约束（确保两端都唯一）",
      "把两列合并成一个字符串",
      "删掉原表主码"
    ],
    answer: 1,
    explain: "如果不加 UNIQUE，同一张卡可能被发给多名员工，1:1 就被破坏成 1:n 了！",
    source: "08｜8.3 / 准则 ④"
  },
  {
    id: "q08_17", topic: "08", diff: "hard", type: "single",
    stem: "物理设计阶段定量评价不同候选物理方案时，主要权衡的 3 项指标是（  ）。",
    options: [
      "美观度、字体大小、颜色",
      "存储空间、存取时间、维护代价",
      "实体数、属性数、联系数",
      "用户数、课程数、教师数"
    ],
    answer: 1,
    explain: "课件 p.82：定量估算并比较各方案的【存储空间、存取时间、维护代价】，择优确定最终物理结构。",
    source: "08｜课件 p.82"
  },
  {
    id: "q08_18", topic: "08", diff: "hard", type: "judge",
    stem: "三元联系 SPJ(SNO, PNO, JNO, QTY) 在转换成关系模式时，可以随意拆成三张二元关系表而不影响语义。",
    options: ["正确（√）", "错误（×）"],
    answer: 1,
    explain: "错误！三元及以上多元联系必须独立建表（主码为三端主码组合），若拆成三张二元表，自然连接会拼出从未发生过的虚假供应记录！",
    source: "08｜8.3 / 准则 ⑤"
  },

  // ---- 09 恢复与并发控制 (+10) ----
  {
    id: "q09_9", topic: "09", diff: "easy", type: "single",
    stem: "在 SQL 显式定义事务时，表示“事务全部操作成功，永久提交修改”的关键字是（  ）。",
    options: ["BEGIN TRANSACTION", "COMMIT", "ROLLBACK", "SAVE"],
    answer: 1,
    explain: "BEGIN TRANSACTION 开启事务；COMMIT 正式提交（修改永久生效）；ROLLBACK 异常回滚（撤销全部修改）。",
    source: "09｜课件 p.5"
  },
  {
    id: "q09_10", topic: "09", diff: "easy", type: "single",
    stem: "事务一旦 COMMIT（提交），它对数据库的修改就是永久性的，即使随后断电也不会丢失。这体现了事务的（  ）。",
    options: ["原子性（A）", "一致性（C）", "隔离性（I）", "持久性/持续性（D）"],
    answer: 3,
    explain: "D = Durability（持久性/持续性），靠日志和恢复子系统保障。",
    source: "09｜Review R78–84 / 课件 p.10"
  },
  {
    id: "q09_11", topic: "09", diff: "easy", type: "judge",
    stem: "如果事务 T1 对数据 A 加了排它锁（X 锁），在 T1 释放锁之前，其他事务既不能对 A 加 X 锁，也不能对 A 加 S 锁。",
    options: ["正确（√）", "错误（×）"],
    answer: 0,
    explain: "正确！X 锁又称写锁，具有完全独占性：持有者可读可写，阻塞其他一切 S 锁和 X 锁。",
    source: "09｜Review R87–90 / 课件 p.62"
  },
  {
    id: "q09_12", topic: "09", diff: "medium", type: "single",
    stem: "T1 先读 A=50、B=100 算出 Sum=150；期间 T2 把 B 翻倍改为 200 并提交；T1 再次读取得到 A=50、B=200、Sum=250。这属于（  ）。",
    options: ["丢失修改", "不可重复读（Non-repeatable Read）", "读脏数据", "介质故障"],
    answer: 1,
    explain: "同一事务前后两次读到不一样的结果（中间插进了已提交的修改），属于典型的【不可重复读】（课件 p.56 原例！）。",
    source: "09｜Review R85–86 / 课件 p.56"
  },
  {
    id: "q09_13", topic: "09", diff: "medium", type: "single",
    stem: "数据库恢复的基本原理是（  ）。",
    options: [
      "定期重启电脑",
      "利用存储在系统别处的冗余数据（后备副本、日志文件、镜像）来重建被破坏的数据",
      "禁止所有用户写入",
      "删除旧日志"
    ],
    answer: 1,
    explain: "课件 p.27 原话：Use redundant data stored elsewhere in the system to reconstruct the corrupted or incorrect database.",
    source: "09｜课件 p.27"
  },
  {
    id: "q09_14", topic: "09", diff: "medium", type: "judge",
    stem: "“静态转储”期间不允许任何用户访问或修改数据库，优点是实现简单且副本绝对一致，缺点是降低了数据库可用性。",
    options: ["正确（√）", "错误（×）"],
    answer: 0,
    explain: "正确！而“动态转储”允许边运行业务边备份（可用性高），但必须配合日志文件才能保证恢复一致。",
    source: "09｜课件 p.29–30"
  },
  {
    id: "q09_15", topic: "09", diff: "medium", type: "single",
    stem: "只把“自上一次转储以来发生变化（更新）的数据”复制备份出来的转储方式称为（  ）。",
    options: ["海量转储（Full dump）", "增量转储（Incremental dump）", "静态转储", "数据库镜像"],
    answer: 1,
    explain: "按转储范围分：海量转储（每次全库）vs 增量转储（仅上次以来更新的数据，大库更高效）。",
    source: "09｜课件 p.31–33"
  },
  {
    id: "q09_16", topic: "09", diff: "hard", type: "single",
    stem: "发生“事务内部故障”（如运算溢出或余额不足被中断）时，DBMS 的标准自动恢复步骤是（  ）。",
    options: [
      "正向扫描日志并 REDO",
      "反向扫描日志，逐条执行该事务更新操作的逆操作（写回更新前旧值），直到读到 BEGIN TRANSACTION 为止",
      "重装数据库备份副本",
      "必须由 DBA 手工恢复"
    ],
    answer: 1,
    explain: "课件 p.39 明确给出事务故障恢复 4 步：反向扫描日志 → 执行逆操作（写回旧值） → 继续反扫 → 读到 BEGIN TRANSACTION 结束。",
    source: "09｜课件 p.38–39"
  },
  {
    id: "q09_17", topic: "09", diff: "hard", type: "single",
    stem: "硬盘磁头划伤导致数据库文件物理损坏（介质故障 / 硬故障）时，正确的恢复方式是（  ）。",
    options: [
      "只需重启电脑即可自动恢复",
      "由 DBA 介入重装最近一次后备副本及日志，再由 DBMS 重做（REDO）已完成的事务",
      "只需反向 UNDO 即可",
      "重新建视图"
    ],
    answer: 1,
    explain: "介质故障破坏了磁盘文件本身，必须 DBA 介入【重装副本 + 重做已提交事务】（课件 p.42）。",
    source: "09｜课件 p.42"
  },
  {
    id: "q09_18", topic: "09", diff: "hard", type: "single",
    stem: "DBMS 在日志中定期设置“检查点（Checkpoint）”的核心作用是（  ）。",
    options: [
      "防止黑客攻击",
      "强制把缓冲区的修改与磁盘保持一致，大幅缩短系统崩溃重启时扫描日志的范围",
      "自动给所有表加 X 锁",
      "把关系模式升级到 BCNF"
    ],
    answer: 1,
    explain: "在检查点之前已 COMMIT 的事务数据页已落盘，崩溃重启时直接跳过无需再处理，极大提升恢复速度。",
    source: "09｜课件 p.18–19"
  }
];

// 3 套仿真整卷练习（完全符合经管院期末难度配比，交卷后统一出分与解析）
const EXAM_PAPERS = [
  {
    id: "paper_a",
    title: "套卷 A｜基础通关卷",
    subtitle: "20 题 · 满分 100 分 · 建议 20 分钟",
    desc: "侧重基础概念与简单判断，覆盖全 9 章核心送分点，适合首轮复习检验是否打牢地基。",
    badge: "🟢 基础偏易",
    minutes: 20,
    questionIds: [
      "q01_1", "q01_2", "q01_3",
      "q02_1", "q02_2", "q02_3",
      "q03_1", "q03_2", "q03_3",
      "q04_1", "q04_2",
      "q05_1", "q05_2",
      "q06_1", "q06_2",
      "q07_1", "q07_2",
      "q08_1", "q08_2",
      "q09_1"
    ]
  },
  {
    id: "paper_b",
    title: "套卷 B｜经管期末仿真卷",
    subtitle: "25 题 · 满分 100 分 · 建议 30 分钟",
    desc: "严格按经管院期末难度配比（简单 40% + 中档 45% + 挑战 15%），涵盖三级模式、SQL、DAC/MAC、STJ 与锁矩阵。",
    badge: "🟡 标准仿真",
    minutes: 30,
    questionIds: [
      "q01_1", "q01_4", "q01_5",
      "q02_1", "q02_4", "q02_6",
      "q03_1", "q03_4", "q03_5",
      "q04_3", "q04_4", "q04_5", "q04_6",
      "q05_3", "q05_4", "q05_5",
      "q06_3", "q06_4", "q06_5",
      "q07_4", "q07_5", "q07_7",
      "q08_4", "q08_5",
      "q09_4"
    ]
  },
  {
    id: "paper_c",
    title: "套卷 C｜考前易错冲刺卷",
    subtitle: "25 题 · 满分 100 分 · 建议 30 分钟",
    desc: "专攻历年最容易丢分的高频陷阱：集合差、ON vs WHERE、授权链收回、CHECK 遇 NULL、BCNF 拆分、软故障恢复。",
    badge: "🔴 冲刺提分",
    minutes: 30,
    questionIds: [
      "q01_7", "q01_8",
      "q02_7", "q02_8",
      "q03_5", "q03_7", "q03_8",
      "q04_4", "q04_7", "q04_8",
      "q05_4", "q05_7", "q05_8",
      "q06_3", "q06_7", "q06_8",
      "q07_6", "q07_7", "q07_8",
      "q08_6", "q08_7", "q08_8",
      "q09_5", "q09_7", "q09_8"
    ]
  }
];
