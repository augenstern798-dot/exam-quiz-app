// 扩充四大主观题型（共 42 题）：关系代数 10 + SQL 12 + 简答 12 + 数据库设计 8
// 与 questions.js 的 162 道客观题合并，总题量达到 204 题，完全覆盖期末 6 大题型！

const EXTRA_QUESTIONS = [
  // ================= 关系代数书写题（10 题，topic: 03） =================
  {
    id: "ra_1", topic: "03", diff: "easy", type: "ra",
    stem: "已知 Student(Sno, Sname, Ssex, Sage, Sdept)。写出关系代数表达式：查询信息系（IS）全部学生的学号和姓名。",
    modelAnswer: "π_{Sno, Sname}(σ_{Sdept = 'IS'}(Student))",
    keywords: ["σ_{Sdept='IS'}", "π_{Sno, Sname}", "先选择后投影"],
    explain: "先用选择 σ 筛出 Sdept = 'IS' 的行，再用投影 π 只取 Sno 和 Sname 两列。注意千万不能反过来先投影再选择（投影后 Sdept 列已经没了）。",
    source: "03｜Review R21 / Ch.4"
  },
  {
    id: "ra_2", topic: "03", diff: "easy", type: "ra",
    stem: "已知 Student(Sno, Sname, Sage, Sdept)。写出关系代数表达式：查询年龄小于 20 岁的女生（Female）姓名。",
    modelAnswer: "π_{Sname}(σ_{Sage < 20 ∧ Ssex = 'Female'}(Student))",
    keywords: ["Sage < 20", "Ssex = 'Female'", "∧ 合取", "π_{Sname}"],
    explain: "多条件用逻辑与 ∧ 连接，先选择符合条件的女生行，再投影输出 Sname。",
    source: "03｜课件 Ch.4"
  },
  {
    id: "ra_3", topic: "03", diff: "easy", type: "ra",
    stem: "已知 SC(Sno, Cno, Grade)。写出关系代数表达式：查询选修了 2 号课程的学生学号。",
    modelAnswer: "π_{Sno}(σ_{Cno = '2'}(SC))",
    keywords: ["σ_{Cno='2'}", "π_{Sno}"],
    explain: "基础单表查询：先按课程号 '2' 过滤 SC，再投影 Sno（投影会自动去重）。",
    source: "03｜Review R21 原题"
  },
  {
    id: "ra_4", topic: "03", diff: "medium", type: "ra",
    stem: "已知 Student(Sno, Sname, Sdept)、SC(Sno, Cno, Grade)。写出关系代数表达式：查询选修了 2 号课程的学生姓名。",
    modelAnswer: "π_{Sname}(σ_{Cno = '2'}(SC) ⋈ Student)",
    keywords: ["σ_{Cno='2'}(SC)", "⋈ Student", "π_{Sname}", "选择下推"],
    explain: "优先采用查询优化写法（选择下推）：先从 SC 中筛出 Cno='2' 的行，再与 Student 自然连接，最后投影 Sname。",
    source: "03｜Review R21–22"
  },
  {
    id: "ra_5", topic: "03", diff: "medium", type: "ra",
    stem: "已知 Student(Sno, Sname)、SC(Sno, Cno, Grade)。写出关系代数表达式：查询【没有】选修 2 号课程的学生学号。",
    modelAnswer: "π_{Sno}(Student) − π_{Sno}(σ_{Cno = '2'}(SC))",
    keywords: ["π_{Sno}(Student)", "集合差 −", "σ_{Cno='2'}(SC)"],
    explain: "否定查询绝不能用 Cno ≠ '2'（会漏掉零选课学生并误抓同时选 1、2 号课的学生），必须用全体学生学号减去选了 2 号课的学生学号。",
    source: "03｜3.5 进阶 / Ch.4"
  },
  {
    id: "ra_6", topic: "03", diff: "medium", type: "ra",
    stem: "已知 SC(Sno, Cno, Grade)。写出关系代数表达式：查询同时选修了 1 号课程和 2 号课程的学生学号。",
    modelAnswer: "π_{Sno}(σ_{Cno = '1'}(SC)) ∩ π_{Sno}(σ_{Cno = '2'}(SC))",
    keywords: ["集合交 ∩", "σ_{Cno='1'}", "σ_{Cno='2'}"],
    explain: "绝不能写 σ_{Cno='1' ∧ Cno='2'}（同一行 Cno 不可能同时为 1 和 2）；必须分别求出两拨学号再取交集 ∩。",
    source: "03｜3.5 进阶 / Ch.4"
  },
  {
    id: "ra_7", topic: "03", diff: "medium", type: "ra",
    stem: "已知 Course(Cno, Cname, Cpno)、SC(Sno, Cno, Grade)、Student(Sno, Sname)。查询选修了其直接先行课为 5 号课程的学生学号和姓名。",
    modelAnswer: "π_{Sno, Sname}(σ_{Cpno = '5'}(Course) ⋈ SC ⋈ Student)",
    keywords: ["σ_{Cpno='5'}(Course)", "⋈ SC", "⋈ Student", "π_{Sno, Sname}"],
    explain: "先筛选先行课 Cpno='5' 的课程，再依次自然连接 SC 和 Student（选择下推大幅缩小中间表），最后投影学号和姓名。",
    source: "03｜Review R22 原题"
  },
  {
    id: "ra_8", topic: "03", diff: "hard", type: "ra",
    stem: "已知 SC(Sno, Cno, Grade)、Course(Cno, Cname)。写出关系代数表达式：查询选修了【全部】课程的学生学号。",
    modelAnswer: "π_{Sno, Cno}(SC) ÷ π_{Cno}(Course)",
    keywords: ["π_{Sno, Cno}(SC)", "除法 ÷", "π_{Cno}(Course)"],
    explain: "关键第一步：除法前必须先投影去掉无关列 Grade！再用 (Sno, Cno) 除以 (Cno)，约去公共列 Cno 后即得符合条件的全部 Sno。",
    source: "03｜Review R21–22 / Ch.4"
  },
  {
    id: "ra_9", topic: "03", diff: "hard", type: "ra",
    stem: "已知 Supplier(Sno, Sname)、Part(Pno, Color)、SP(Sno, Pno, Qty)。查询供应了【全部红色零件】的供应商编号 Sno。",
    modelAnswer: "π_{Sno, Pno}(SP) ÷ π_{Pno}(σ_{Color = '红'}(Part))",
    keywords: ["π_{Sno, Pno}(SP)", "÷", "σ_{Color='红'}(Part)", "π_{Pno}"],
    explain: "条件除法经典模板：先用选择 σ_{Color='红'} 造出“必供红色零件清单”，再用 SP 的 (Sno, Pno) 投影除以它。",
    source: "03｜3.5 压轴 5"
  },
  {
    id: "ra_10", topic: "03", diff: "hard", type: "ra",
    stem: "已知 SC(Sno, Cno, Grade)。写出关系代数表达式：查询至少选修了【2 门不同课程】的学生学号（用自身笛卡尔积表示）。",
    modelAnswer: "π_{1}(σ_{1 = 4 ∧ 2 ≠ 5}(SC × SC))",
    keywords: ["SC × SC", "Sno 相等 (1=4)", "Cno 不相等 (2≠5)"],
    explain: "自身笛卡尔积把 SC 的两行拼成一行，条件要求“同一个学号（1=4）”且“两门不同的课（2≠5）”，投影第 1 列即得至少选 2 门课的学号。",
    source: "03｜3.5 压轴 6 / Ch.4"
  },

  // ================= SQL 编写题（12 题，topic: 04） =================
  {
    id: "sql_1", topic: "04", diff: "easy", type: "sql",
    stem: "已知 Student(Sno, Sname, Ssex, Sage, Sdept)。编写 SQL：查询 CS 系年龄在 18 到 20 岁之间（含两头）的学生学号、姓名，按年龄降序排列。",
    modelAnswer: "SELECT Sno, Sname\nFROM Student\nWHERE Sdept = 'CS' AND Sage BETWEEN 18 AND 20\nORDER BY Sage DESC;",
    keywords: ["BETWEEN 18 AND 20", "ORDER BY Sage DESC", "单引号 'CS'"],
    explain: "BETWEEN 为闭区间包含 18 和 20；降序必须显式写 DESC，字符串 'CS' 必须加单引号。",
    source: "04｜4.3 / Ch.5"
  },
  {
    id: "sql_2", topic: "04", diff: "easy", type: "sql",
    stem: "已知 Course(Cno, Cname, Cpno)。编写 SQL：查询所有课程名以“DB_”开头的课程号和课程名。",
    modelAnswer: "SELECT Cno, Cname\nFROM Course\nWHERE Cname LIKE 'DB!_%' ESCAPE '!';",
    keywords: ["LIKE 'DB!_%'", "ESCAPE '!'"],
    explain: "因为 '_' 在 LIKE 中是单字通配符，查字面上的下划线必须用 ESCAPE '!' 转义取消其通配含义。",
    source: "04｜4.3 / Ch.5"
  },
  {
    id: "sql_3", topic: "04", diff: "easy", type: "sql",
    stem: "已知 SC(Sno, Cno, Grade)。编写 SQL：查询所有还没出成绩（Grade 为空）的学号和课号。",
    modelAnswer: "SELECT Sno, Cno\nFROM SC\nWHERE Grade IS NULL;",
    keywords: ["IS NULL", "严禁 = NULL"],
    explain: "判空只能写 IS NULL，写 Grade = NULL 在三值逻辑中得 UNKNOWN，永远查不出结果。",
    source: "04｜4.0 & 4.3"
  },
  {
    id: "sql_4", topic: "04", diff: "medium", type: "sql",
    stem: "已知 SC(Sno, Cno, Grade)。编写 SQL：查询平均分 >= 85 且选课门数 >= 2 的学生学号和平均分（起别名 avg_g）。",
    modelAnswer: "SELECT Sno, AVG(Grade) AS avg_g\nFROM SC\nGROUP BY Sno\nHAVING AVG(Grade) >= 85 AND COUNT(*) >= 2;",
    keywords: ["GROUP BY Sno", "HAVING AVG(Grade) >= 85", "COUNT(*) >= 2"],
    explain: "按每个学生分桶统计用 GROUP BY Sno；对统计指标（AVG、COUNT）设门槛必须写在 HAVING 里，绝不能放 WHERE。",
    source: "04｜4.3 计算实例 4.2"
  },
  {
    id: "sql_5", topic: "04", diff: "medium", type: "sql",
    stem: "已知 Dept(Dno, Dname)、Emp(Eno, Ename, Dno, Sal)。编写 SQL：统计每个部门（含 0 员工部门）工资 >= 12000 的员工人数。",
    modelAnswer: "SELECT d.Dno, d.Dname, COUNT(e.Eno) AS high_cnt\nFROM Dept d\nLEFT JOIN Emp e ON d.Dno = e.Dno AND e.Sal >= 12000\nGROUP BY d.Dno, d.Dname;",
    keywords: ["LEFT JOIN", "e.Sal >= 12000 放 ON", "COUNT(e.Eno)", "GROUP BY d.Dno, d.Dname"],
    explain: "两大必考防坑：① 右表筛选条件放 ON（放 WHERE 会删光 0 员工部门）；② 计数用 COUNT(e.Eno) 跳过 NULL 才能正确显示 0。",
    source: "04｜4.4 ② & 4.7 进阶 3"
  },
  {
    id: "sql_6", topic: "04", diff: "medium", type: "sql",
    stem: "已知 Course(Cno, Cname, Cpno)。编写 SQL：利用自身连接查询每门课的课程号及其间接先行课号。",
    modelAnswer: "SELECT a.Cno, b.Cpno AS 间接先行课号\nFROM Course a JOIN Course b ON a.Cpno = b.Cno;",
    keywords: ["Course a JOIN Course b", "ON a.Cpno = b.Cno", "b.Cpno"],
    explain: "a 和 b 只是本句查询给同一张表 Course 起的临时别名，两跳搭桥（a 的先行课等于 b 的课号）即可取出 b 的先行课作为 a 的间接先行课。",
    source: "04｜4.4 ① / Ch.6"
  },
  {
    id: "sql_7", topic: "04", diff: "medium", type: "sql",
    stem: "已知 SC(Sno, Cno, Grade)。编写 SQL：用相关子查询找出成绩高于【本人】平均分的选课记录。",
    modelAnswer: "SELECT x.Sno, x.Cno, x.Grade\nFROM SC x\nWHERE x.Grade > (\n  SELECT AVG(y.Grade) FROM SC y WHERE y.Sno = x.Sno\n);",
    keywords: ["SC x / SC y", "WHERE y.Sno = x.Sno", "AVG(y.Grade)"],
    explain: "内层必须通过 y.Sno = x.Sno 与外层当前学生关联，否则就变成与全校全局平均分比较。",
    source: "04｜4.4 ③ / Ch.6"
  },
  {
    id: "sql_8", topic: "04", diff: "hard", type: "sql",
    stem: "已知 Student(Sno, Sname)、Course(Cno)、SC(Sno, Cno, Grade)。编写 SQL：用双重 NOT EXISTS 查询选修了全部课程的学生学号和姓名。",
    modelAnswer: "SELECT s.Sno, s.Sname\nFROM Student s\nWHERE NOT EXISTS (\n  SELECT 1 FROM Course c\n  WHERE NOT EXISTS (\n    SELECT 1 FROM SC x WHERE x.Sno = s.Sno AND x.Cno = c.Cno\n  )\n);",
    keywords: ["双重 NOT EXISTS", "FROM Course c", "x.Sno = s.Sno AND x.Cno = c.Cno"],
    explain: "德摩根律翻译：“找不到哪怕一门课 c，是学生 s 在 SC 里没选过的”，三层嵌套模板直接套用。",
    source: "04｜4.4 ③ / Ch.6"
  },
  {
    id: "sql_9", topic: "04", diff: "medium", type: "sql",
    stem: "已知 Student(Sno, Sname, Sage, Sdept)。编写 SQL：创建信息系（IS）学生视图 IS_Student（只含学号、姓名、年龄），并阻止通过该视图把学生改成非 IS 系。",
    modelAnswer: "CREATE VIEW IS_Student AS\nSELECT Sno, Sname, Sage\nFROM Student\nWHERE Sdept = 'IS'\nWITH CHECK OPTION;",
    keywords: ["CREATE VIEW IS_Student AS", "WHERE Sdept = 'IS'", "WITH CHECK OPTION"],
    explain: "WITH CHECK OPTION 相当于给视图配了门卫，拒绝任何会导致新行/修改后行不满足 WHERE Sdept='IS' 的写入操作。",
    source: "04｜4.6 / Review R34"
  },
  {
    id: "sql_10", topic: "04", diff: "hard", type: "sql",
    stem: "已知 SC(Sno, Cno, Grade)。先建视图 VMGRADE(Sno, Mgrade) 求每位学生最高分，再利用该视图查出每位学生最高分对应的课程号。",
    modelAnswer: "CREATE VIEW VMGRADE(Sno, Mgrade) AS\nSELECT Sno, MAX(Grade) FROM SC GROUP BY Sno;\n\nSELECT x.Sno, x.Cno, x.Grade\nFROM SC x JOIN VMGRADE v ON x.Sno = v.Sno AND x.Grade = v.Mgrade;",
    keywords: ["CREATE VIEW VMGRADE(Sno, Mgrade)", "MAX(Grade)", "x.Sno = v.Sno AND x.Grade = v.Mgrade"],
    explain: "经典两步回连法：先分组求极值（视图带聚集列必须显式写列名清单），再按“同一人且分数等于极值”回连原表取课号。",
    source: "04｜4.6 ③ Review R37 原题"
  },
  {
    id: "sql_11", topic: "04", diff: "easy", type: "sql",
    stem: "在 SC(Sno, Cno, Grade) 上建立按课程号 Cno 升序、成绩 Grade 降序的复合索引 ix_sc。",
    modelAnswer: "CREATE INDEX ix_sc ON SC(Cno ASC, Grade DESC);",
    keywords: ["CREATE INDEX ix_sc", "ON SC(Cno ASC, Grade DESC)"],
    explain: "ASC 升序可省略，DESC 降序必须显式写出。",
    source: "04｜Review R31–33"
  },
  {
    id: "sql_12", topic: "04", diff: "medium", type: "sql",
    stem: "使用 DCL 语句：① 允许用户 U5 向 SC 表插入数据且可继续转授；② 级联收回 U5 及下游的该权限。",
    modelAnswer: "GRANT INSERT ON TABLE SC TO U5 WITH GRANT OPTION;\nREVOKE INSERT ON TABLE SC FROM U5 CASCADE;",
    keywords: ["GRANT INSERT", "WITH GRANT OPTION", "REVOKE ... FROM U5 CASCADE"],
    explain: "授权用 TO、收权用 FROM；允许转授必须显式加 WITH GRANT OPTION；级联收回末尾必须写 CASCADE。",
    source: "05｜Review R43–44"
  },

  // ================= 必背简答题（12 题） =================
  {
    id: "sh_1", topic: "01", diff: "easy", type: "short",
    stem: "简述数据库系统（DBS）相对于文件系统的四大主要特点。",
    modelAnswer: "1. 数据结构化（全局整体组织数据）；\n2. 数据共享性高、冗余度低且易扩充；\n3. 数据独立性高（含物理独立性与逻辑独立性）；\n4. 数据由 DBMS 统一管理和控制（安全性、完整性、并发控制、故障恢复）。",
    keywords: ["数据结构化", "共享性高冗余度低", "物理/逻辑独立性", "DBMS 统一管理控制"],
    explain: "Review R4 必背简答，答出这 4 个加粗关键词基本拿满分。",
    source: "01｜Review R4"
  },
  {
    id: "sh_2", topic: "01", diff: "medium", type: "short",
    stem: "简述数据库三级模式结构和两级映像如何保证数据的物理独立性与逻辑独立性。",
    modelAnswer: "三级模式：外模式（多个，用户视图）、模式（1个，全局逻辑结构）、内模式（1个，物理存储结构）。\n两级映像：\n1. 外模式/模式映像 → 当模式改变时，修改该映像使外模式不变，应用程序无需改动，保证【逻辑独立性】；\n2. 模式/内模式映像 → 当内模式（存储/索引）改变时，修改该映像使模式不变，保证【物理独立性】。",
    keywords: ["外模式/模式/内模式", "外模式/模式映像 → 逻辑独立性", "模式/内模式映像 → 物理独立性"],
    explain: "记住口诀：“改内保逻看下层，改模保外看上层”。",
    source: "01｜Review R7–12"
  },
  {
    id: "sh_3", topic: "02", diff: "easy", type: "short",
    stem: "简述基本关系的六条性质。",
    modelAnswer: "1. 列是同质的（每列分量类型相同，来自同一域）；\n2. 不同列可源自同一域，但列名必须不同；\n3. 列的顺序无关紧要；\n4. 任意两个元组的候选码不能相同（无重复行）；\n5. 行的顺序无关紧要；\n6. 分量必须取原子值（不可表中有表，满足 1NF）。",
    keywords: ["列同质", "列名唯一", "列序无关", "无重复行", "行序无关", "分量原子值"],
    explain: "Review R16 高频背诵，6 条短句非常好记。",
    source: "02｜Review R16"
  },
  {
    id: "sh_4", topic: "04", diff: "easy", type: "short",
    stem: "简述 SQL 语言的五大特点，并按类别列出九个核心动词。",
    modelAnswer: "五大特点：① 综合统一；② 高度非过程化；③ 面向集合的操作方式；④ 自含式与嵌入式语法结构一致；⑤ 语言简洁易学易用。\n九大动词：\n• DDL：CREATE、ALTER、DROP；\n• DML：SELECT、INSERT、UPDATE、DELETE；\n• DCL：GRANT、REVOKE。",
    keywords: ["综合统一", "高度非过程化", "面向集合", "两种方式语法一致", "简洁易用", "9大动词"],
    explain: "注意 WHERE、GROUP BY、HAVING 是子句，不要混进九大动词里。",
    source: "04｜Review R24–30"
  },
  {
    id: "sh_5", topic: "04", diff: "medium", type: "short",
    stem: "什么是聚集索引？为什么一张基本表最多只能建立一个聚集索引？",
    modelAnswer: "聚集索引（CLUSTERED INDEX）是指索引项的逻辑顺序与表中记录在磁盘上的物理存放顺序完全一致的索引。\n因为同一份表记录在磁盘上只能按【一种】物理顺序摆放，所以一张基本表最多只能建立 1 个聚集索引。",
    keywords: ["逻辑顺序与物理顺序一致", "只能按一种物理顺序存放", "最多 1 个"],
    explain: "非常适合范围查询且很少修改聚集键的列。",
    source: "04｜Review R31–33"
  },
  {
    id: "sh_6", topic: "04", diff: "medium", type: "short",
    stem: "什么是视图？简述视图的五大作用，并举 1 个不可更新视图的反例。",
    modelAnswer: "视图是从一个或多个基本表/视图导出的虚表，只存查询定义不存真实数据。\n五大作用：① 简化用户操作；② 多角度看待同一数据；③ 提供逻辑独立性；④ 提供安全保护；⑤ 更清晰表达复杂查询。\n反例：含 GROUP BY/AVG 的分组视图 S_G(Sno, Gavg) 不可直接更新，因为无法唯一反推该改哪门课的成绩。",
    keywords: ["虚表", "只存定义", "五大作用", "分组视图不可更新"],
    explain: "能唯一无歧义翻译回基表的视图才可更新。",
    source: "04｜Review R34–37"
  },
  {
    id: "sh_7", topic: "05", diff: "easy", type: "short",
    stem: "简述数据库安全控制的五种常用方法。",
    modelAnswer: "1. 用户标识与鉴别（事前：口令/动态令牌/生物特征）；\n2. 存取控制（事中：定义权限与合法权限检查，含 DAC 和 MAC）；\n3. 视图机制（事中：屏蔽敏感行列）；\n4. 审计（事后追责：记录操作日志，C2 级必备）；\n5. 数据加密（底层兜底：存储加密与传输加密）。",
    keywords: ["标识与鉴别", "存取控制 DAC/MAC", "视图机制", "审计", "数据加密"],
    explain: "按事前→事中→事后→底层兜底的顺序答，逻辑清晰不易漏。",
    source: "05｜Review R39"
  },
  {
    id: "sh_8", topic: "05", diff: "hard", type: "short",
    stem: "比较 DAC 与 MAC 的区别，并说明 MAC 为什么禁止“高密级主体写低密级客体”。",
    modelAnswer: "DAC（自主存取控制）由数据拥有者用 GRANT/REVOKE 自主授权，灵活但防不住合法用户私自拷贝泄密；MAC（强制存取控制）由系统强制按密级（TS>S>C>U）执行【下读上写】铁律。\n禁下写原因：防止高密级用户把读到的绝密信息抄写进公开/低密级文件中，杜绝机密向下泄露。",
    keywords: ["自主授权", "强制密级", "下读上写", "防止机密向下泄露"],
    explain: "B1 级及以上系统二者并用：先过 DAC 再过 MAC。",
    source: "05｜Review R46–48"
  },
  {
    id: "sh_9", topic: "06", diff: "medium", type: "short",
    stem: "简述数据库安全性与完整性的区别，以及 DBMS 维护完整性的三大任务。",
    modelAnswer: "区别：安全性防非法越权与恶意破坏；完整性防合法用户手滑输错数据，保证数据正确性、有效性与相容性。\n三大任务：① 提供定义完整性约束的机制；② 提供完整性检查机制（立即/延迟检查）；③ 提供违约处理策略（NO ACTION/CASCADE/SET NULL）。",
    keywords: ["防坏人 vs 防输错", "定义机制", "检查机制", "违约处理策略"],
    explain: "把“定义—检查—违约处理”闭环答出来就是满分。",
    source: "06｜Review R5–6"
  },
  {
    id: "sh_10", topic: "07", diff: "medium", type: "short",
    stem: "为什么要进行关系模式规范化？简述从 1NF 到 BCNF 逐级消除了什么。",
    modelAnswer: "目的：消除因不良数据依赖引发的数据冗余、更新异常、插入异常和删除异常。\n演进：1NF 保证分量原子化 → 2NF 消除非主属性对码的【部分函数依赖】 → 3NF 消除非主属性对码的【传递函数依赖】 → BCNF 消除主属性违规（要求每条非平凡 FD 左部必含候选码）。",
    keywords: ["四大异常", "原子化", "部分依赖", "传递依赖", "BCNF 左部必为超码"],
    explain: "对照 STJ 例题记忆最牢。",
    source: "07｜Review R50–53"
  },
  {
    id: "sh_11", topic: "08", diff: "medium", type: "short",
    stem: "简述数据库设计的六个阶段（指出哪些独立于 DBMS），以及合并局部 E-R 图的三类冲突。",
    modelAnswer: "六阶段：需求分析、概念结构设计、逻辑结构设计、物理结构设计、数据库实施、运行与维护（其中前两步【需求分析与概念结构设计】独立于具体 DBMS）。\n三类冲突：① 属性冲突（域冲突、单位冲突）；② 命名冲突（同名异义、异名同义）；③ 结构冲突（抽象不同、属性组成/顺序不同、联系基数不同）。",
    keywords: ["六阶段", "前两步独立于DBMS", "属性冲突", "命名冲突", "结构冲突"],
    explain: "Review R55–64 超高频必背简答。",
    source: "08｜Review R55–64"
  },
  {
    id: "sh_12", topic: "09", diff: "medium", type: "short",
    stem: "简述事务的 ACID 四大特性、三类并发不一致，以及 X 锁与 S 锁的区别。",
    modelAnswer: "ACID：原子性（全做或全不做）、一致性（从一致态到一致态）、隔离性（并发互不干扰）、持久性（提交后永久生效）。\n三类不一致：丢失修改、不可重复读、读脏数据。\n锁：X 锁（排它/写锁）可读可写且独占，阻塞一切 S/X 锁；S 锁（共享/读锁）只读不写，允许同加 S 锁但阻塞 X 锁。",
    keywords: ["ACID", "丢失修改/不可重复读/读脏数据", "X锁独占", "S锁共享"],
    explain: "Review R78–90 一网打尽的王牌简答题。",
    source: "09｜Review R78–90"
  },

  // ================= 数据库设计压轴大题（8 题，topic: 08） =================
  {
    id: "ds_1", topic: "08", diff: "hard", type: "design",
    stem: "【工厂仓库原题 · Review R74–76】某工厂有多个仓库（仓库号、地址、面积），每个仓库有多名职工（职工号、姓名、工种），每名职工只在一个仓库工作；每个仓库可存放多种零件（零件号、名称、重量），每种零件也可存放在多个仓库，并记录库存数量。请写出转换后的关系模式，标出主码和外码。",
    modelAnswer: "推荐 4 表方案（将 1:n 联系并入 n 端）：\n• 仓库 Warehouse(<u>Wno</u>, Address, Capacity)\n• 员工 Employee(<u>Eno</u>, Ename, Job, Wno[FK→Warehouse])\n• 零件 Part(<u>Pno</u>, Pname, Weight)\n• 库存 Storage(<u>Wno, Pno</u>, Quantity) — 联合主码(Wno, Pno)，外码 Wno→Warehouse、Pno→Part",
    keywords: ["Warehouse(Wno,...)", "Employee 含外码 Wno", "Storage 联合主码 (Wno, Pno)", "Quantity 挂在 Storage"],
    explain: "最易错点：① 1:n 联系“工作”若独立建表 Work(Eno, Wno)，主码只能是 Eno（绝不能画联合主码！）；② 库存数量由仓库+零件共同决定，必挂在 m:n 联系表 Storage 中。",
    source: "08｜Review R74–76 原题"
  },
  {
    id: "ds_2", topic: "08", diff: "medium", type: "design",
    stem: "【教务选课场景】系（系号、系名、电话）拥有多名学生（学号、姓名、性别、年龄），每名学生只属于一个系；学生可选修多门课程（课号、课名、学分），一门课可被多名学生选修，并记录成绩。请写出转换后的关系模式（标出主码与外码）。",
    modelAnswer: "• 系 Dept(<u>Dno</u>, Dname, Tel)\n• 学生 Student(<u>Sno</u>, Sname, Ssex, Sage, Dno[FK→Dept])\n• 课程 Course(<u>Cno</u>, Cname, Credit)\n• 选课 SC(<u>Sno, Cno</u>, Grade) — 联合主码(Sno, Cno)，外码 Sno→Student、Cno→Course",
    keywords: ["Dept", "Student 含外码 Dno", "SC 联合主码(Sno, Cno)", "Grade 在 SC"],
    explain: "系-学生是 1:n（外码 Dno 并入 Student）；学生-课程是 m:n（独立建表 SC 并带 Grade）。",
    source: "08｜课件 p.41–58"
  },
  {
    id: "ds_3", topic: "08", diff: "medium", type: "design",
    stem: "【图书馆借阅场景】读者（证号、姓名、学院）可借阅多本图书（书号、书名、作者），一本书也可在不同时间被多名读者借阅，需记录借阅日期和归还日期。请设计关系模式并标注主码、外码。",
    modelAnswer: "• 读者 Reader(<u>Rid</u>, Rname, Dept)\n• 图书 Book(<u>Bid</u>, Title, Author)\n• 借阅 Borrow(<u>Rid, Bid, BorrowDate</u>, ReturnDate) — 外码 Rid→Reader、Bid→Book",
    keywords: ["Reader(Rid,...)", "Book(Bid,...)", "Borrow 含借还日期", "外码 Rid, Bid"],
    explain: "因同一读者可能不同时间借同一本书，将 BorrowDate 纳入联合主码更贴合实际业务。",
    source: "08｜E-R 转换 6 准则"
  },
  {
    id: "ds_4", topic: "08", diff: "medium", type: "design",
    stem: "【医院病房场景】一个科室（科室号、科室名）有多个病房（病房号、床位数）和多名医生（工号、姓名、职称），每个病房和医生只属于一个科室；每位病人（病历号、姓名、性别）只住一个病房且由一位主治医生负责。请写出关系模式（标主码外码）。",
    modelAnswer: "• 科室 Dept(<u>Dno</u>, Dname)\n• 病房 Ward(<u>Wno</u>, Beds, Dno[FK→Dept])\n• 医生 Doctor(<u>DocNo</u>, DocName, Title, Dno[FK→Dept])\n• 病人 Patient(<u>Pno</u>, Pname, Psex, Wno[FK→Ward], DocNo[FK→Doctor])",
    keywords: ["Ward 含 Dno", "Doctor 含 Dno", "Patient 含 Wno 与 DocNo"],
    explain: "全是 1:n 联系：统一将 1 端主码并入 n 端表作外码，结构最简洁。",
    source: "08｜E-R 转换 6 准则"
  },
  {
    id: "ds_5", topic: "08", diff: "hard", type: "design",
    stem: "【电商订单场景】客户（客户号、姓名、手机）可下多个订单（订单号、下单时间），每个订单只属于一位客户；一个订单可包含多种商品（商品号、商品名、单价），一种商品可出现在多个订单中，需记录购买数量。请写出关系模式（标主码外码）。",
    modelAnswer: "• 客户 Customer(<u>Cid</u>, Cname, Phone)\n• 订单 Orders(<u>Oid</u>, OrderTime, Cid[FK→Customer])\n• 商品 Product(<u>Pid</u>, Pname, Price)\n• 订单明细 OrderItem(<u>Oid, Pid</u>, Qty) — 联合主码(Oid, Pid)，外码 Oid→Orders、Pid→Product",
    keywords: ["Orders 含外码 Cid", "OrderItem 联合主码(Oid, Pid)", "Qty 在 OrderItem"],
    explain: "经典的 1:n（客户-订单）+ m:n（订单-商品）组合，和工厂原题结构完全一致。",
    source: "08｜E-R 转换 6 准则"
  },
  {
    id: "ds_6", topic: "08", diff: "medium", type: "design",
    stem: "【班级与班长 1:1 场景】班级（班号、班名、人数）与学生（学号、姓名、年龄）之间存在两种联系：① 班级包含多名学生（1:n）；② 每班有且仅有一名班长，每名学生最多担任一个班的班长（1:1）。请写出关系模式（标主码、外码与唯一约束）。",
    modelAnswer: "• 班级 Class(<u>Cno</u>, Cname, StuNum, MonitorSno[FK→Student, UNIQUE])\n• 学生 Student(<u>Sno</u>, Sname, Sage, Cno[FK→Class])",
    keywords: ["Student 含 Cno", "Class 含 MonitorSno", "UNIQUE 唯一约束"],
    explain: "1:1 联系并入任一端时，必须给外码加上 UNIQUE 约束，确保同一名学生不会兼任两个班的班长。",
    source: "08｜8.3 准则 ④"
  },
  {
    id: "ds_7", topic: "08", diff: "hard", type: "design",
    stem: "【三元供应 SPJ 场景】供应商（供应商号、姓名、城市）、零件（零件号、名称、颜色）、工程项目（项目号、项目名）之间存在三元供应联系“供应”（记录供应数量 QTY）。请写出转换后的关系模式并说明为何不能拆成三张二元表。",
    modelAnswer: "• 供应商 S(<u>Sno</u>, Sname, City)\n• 零件 P(<u>Pno</u>, Pname, Color)\n• 项目 J(<u>Jno</u>, Jname)\n• 供应 SPJ(<u>Sno, Pno, Jno</u>, Qty) — 联合主码(Sno, Pno, Jno)，三列均为外码\n不能拆的原因：拆成三张二元表后再自然连接会产生虚假供应元组（有损连接）。",
    keywords: ["SPJ 联合主码(Sno, Pno, Jno)", "Qty", "拆二元表产生虚假元组"],
    explain: "准则 ⑤：三元及以上多元联系必须独立建表。",
    source: "08｜8.3 准则 ⑤"
  },
  {
    id: "ds_8", topic: "08", diff: "medium", type: "design",
    stem: "【公司项目与员工】部门（部门号、部门名）有多个员工（工号、姓名、岗位），每个员工只在一个部门工作；员工可参与多个项目（项目号、项目名），一个项目有多个员工参与，并记录参与时长（小时）。写出关系模式及主码外码。",
    modelAnswer: "• 部门 Dept(<u>Dno</u>, Dname)\n• 员工 Emp(<u>Eno</u>, Ename, Role, Dno[FK→Dept])\n• 项目 Project(<u>Pno</u>, Pname)\n• 参与 WorksOn(<u>Eno, Pno</u>, Hours) — 联合主码(Eno, Pno)，外码 Eno→Emp、Pno→Project",
    keywords: ["Emp 含外码 Dno", "WorksOn 联合主码(Eno, Pno)", "Hours"],
    explain: "非常典型的经管院期末考题结构，10 秒套出 4 张标准表。",
    source: "08｜E-R 转换 6 准则"
  }
];
