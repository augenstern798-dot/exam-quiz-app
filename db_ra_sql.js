// 西电经管院《数据库原理及应用》大容量「关系代数 & SQL 代码简答题」专题（共 100 题：关系代数 50 + SQL 50）
// 覆盖期末全部代码与表达题型，按子类 section 分层编排，支持专题练习（第 10 章）与 4 套计时特训。

const DB_RA_SQL_QUESTIONS = [
  {
    "id": "db_ra_01",
    "topic": "10",
    "diff": "easy",
    "type": "ra",
    "section": "01 单表选择投影",
    "stem": "【单表筛选与去重】已知 Student(Sno, Sname, Ssex, Sage, Sdept)。写出关系代数表达式：查询所有有学生就读的院系名称（自动去重）。",
    "modelAnswer": "π_{Sdept}(Student)",
    "keywords": [
      "π_{Sdept}",
      "投影自动去重"
    ],
    "explain": "关系代数中的投影 π 本身遵循集合语义，切出 Sdept 列后会自动合并重复的院系名，不需要额外写去重符号。",
    "source": "专题｜关系代数 · 01 单表选择投影"
  },
  {
    "id": "db_ra_02",
    "topic": "10",
    "diff": "easy",
    "type": "ra",
    "section": "01 单表选择投影",
    "stem": "【区间与逻辑合取】已知 Student(Sno, Sname, Ssex, Sage, Sdept)。写出关系代数表达式：查询年龄在 18 至 21 岁之间（含 18 和 21）且不属于数学系（MA）的学生学号、姓名与院系。",
    "modelAnswer": "π_{Sno, Sname, Sdept}(σ_{Sage >= 18 ∧ Sage <= 21 ∧ Sdept ≠ 'MA'}(Student))",
    "keywords": [
      "Sage >= 18 ∧ Sage <= 21",
      "Sdept ≠ 'MA'",
      "先选择后投影"
    ],
    "explain": "三个条件用合取 ∧ 连接，先选择 σ 过滤行，再投影 π 输出三列（若先投影丢失 Sage 则无法筛选）。",
    "source": "专题｜关系代数 · 01 单表选择投影"
  },
  {
    "id": "db_ra_03",
    "topic": "10",
    "diff": "easy",
    "type": "ra",
    "section": "01 单表选择投影",
    "stem": "【逻辑优先级括号】已知 Student(Sno, Sname, Ssex, Sage, Sdept)。写出关系代数表达式：查询计算机系（CS）或信息系（IS）中所有年龄小于 20 岁的女生（Female）姓名。",
    "modelAnswer": "π_{Sname}(σ_{(Sdept = 'CS' ∨ Sdept = 'IS') ∧ Sage < 20 ∧ Ssex = 'Female'}(Student))",
    "keywords": [
      "(Sdept='CS' ∨ Sdept='IS') 加括号",
      "∧ Sage < 20 ∧ Ssex = 'Female'",
      "π_{Sname}"
    ],
    "explain": "逻辑优先级为 括号 > ¬ > ∧ > ∨，必须用括号将两个院系的析取 ∨ 括起，否则 ∧ 会优先绑定 IS 系，把所有 CS 系男生和大龄学生误放进来。",
    "source": "专题｜关系代数 · 01 单表选择投影"
  },
  {
    "id": "db_ra_04",
    "topic": "10",
    "diff": "easy",
    "type": "ra",
    "section": "01 单表选择投影",
    "stem": "【单表多条件筛选】已知 Course(Cno, Cname, Cpno, Ccredit)。写出关系代数表达式：查询学分不少于 3 且直接先行课号为 '6' 的课程号和课程名。",
    "modelAnswer": "π_{Cno, Cname}(σ_{Ccredit >= 3 ∧ Cpno = '6'}(Course))",
    "keywords": [
      "Ccredit >= 3",
      "Cpno = '6'",
      "π_{Cno, Cname}"
    ],
    "explain": "在 Course 单表内先按学分和先行课号联合筛选，再投影课号和课名。",
    "source": "专题｜关系代数 · 01 单表选择投影"
  },
  {
    "id": "db_ra_05",
    "topic": "10",
    "diff": "easy",
    "type": "ra",
    "section": "01 单表选择投影",
    "stem": "【避免画蛇添足连表】已知 SC(Sno, Cno, Grade)、Student(Sno, Sname, Sdept)。写出最简关系代数表达式：查询在 3 号课程中取得 85 分及以上成绩的学生学号。",
    "modelAnswer": "π_{Sno}(σ_{Cno = '3' ∧ Grade >= 85}(SC))",
    "keywords": [
      "仅操作 SC 表",
      "σ_{Cno='3' ∧ Grade>=85}",
      "π_{Sno}"
    ],
    "explain": "最终只需要学号 Sno，而 Sno、Cno、Grade 都在 SC 表内，完全不必再去连接 Student 表。",
    "source": "专题｜关系代数 · 01 单表选择投影"
  },
  {
    "id": "db_ra_06",
    "topic": "10",
    "diff": "easy",
    "type": "ra",
    "section": "01 单表选择投影",
    "stem": "【业务表单表过滤】已知 Emp(Eno, Ename, Job, Sal, Dno)。写出关系代数表达式：查询职位为 '工程师' 或 '架构师' 且工资高于 18000 的员工姓名与部门号。",
    "modelAnswer": "π_{Ename, Dno}(σ_{(Job = '工程师' ∨ Job = '架构师') ∧ Sal > 18000}(Emp))",
    "keywords": [
      "(Job='工程师' ∨ Job='架构师')",
      "Sal > 18000",
      "π_{Ename, Dno}"
    ],
    "explain": "注意析取条件必须加括号后再与 Sal > 18000 合取。",
    "source": "专题｜关系代数 · 01 单表选择投影"
  },
  {
    "id": "db_ra_07",
    "topic": "10",
    "diff": "easy",
    "type": "ra",
    "section": "02 传统集合运算",
    "stem": "【并、差、交手算表题】已知并相容关系 R(A, B, C) 与 S(A, B, C) 如下：\n\n| 表 | 元组 1 | 元组 2 | 元组 3 |\n| --- | --- | --- | --- |\n| R | (a1, b1, c1) | (a1, b2, c2) | (a2, b2, c1) |\n| S | (a1, b2, c2) | (a1, b3, c2) | (a2, b2, c1) |\n\n请写出 R ∪ S、R − S、S − R、R ∩ S 四个结果集合以及 R × S 的行数与列数。",
    "modelAnswer": "• R ∪ S = {(a1,b1,c1), (a1,b2,c2), (a2,b2,c1), (a1,b3,c2)}（4 行 3 列）\n• R − S = {(a1,b1,c1)}（1 行 3 列）\n• S − R = {(a1,b3,c2)}（1 行 3 列）\n• R ∩ S = {(a1,b2,c2), (a2,b2,c1)}（2 行 3 列）\n• R × S：3 × 3 = 9 行，3 + 3 = 6 列",
    "keywords": [
      "R∪S 4行去重",
      "R−S ≠ S−R",
      "R∩S 2行",
      "R×S 9行6列"
    ],
    "explain": "对应 Notion 模块 03 实例 3.1：并集自动去重（3+3−2=4）；差集不满足交换律；广义笛卡尔积行数为行数乘积、列数为列数之和。",
    "source": "专题｜关系代数 · 02 传统集合运算"
  },
  {
    "id": "db_ra_08",
    "topic": "10",
    "diff": "easy",
    "type": "ra",
    "section": "02 传统集合运算",
    "stem": "【集合并应用】已知 Student(Sno, Sname, Ssex, Sage, Sdept)。请使用集合并运算（∪）写出关系代数表达式：查询所有计算机系（CS）学生以及所有年龄不大于 18 岁学生的学号和姓名。",
    "modelAnswer": "π_{Sno, Sname}(σ_{Sdept = 'CS'}(Student)) ∪ π_{Sno, Sname}(σ_{Sage <= 18}(Student))",
    "keywords": [
      "集合并 ∪",
      "两端并相容（同为 Sno, Sname）",
      "自动去重"
    ],
    "explain": "两边投影结果均为 (Sno, Sname) 满足并相容性，取并集 ∪ 会自动去掉既是 CS 系又 ≤18 岁的重复学生。",
    "source": "专题｜关系代数 · 02 传统集合运算"
  },
  {
    "id": "db_ra_09",
    "topic": "10",
    "diff": "medium",
    "type": "ra",
    "section": "02 传统集合运算",
    "stem": "【跨表并相容合并】已知本科生表 UG(ID, Name, Major) 与研究生表 PG(ID, Name, Major) 属性同域。写出关系代数表达式：查询所有专业为 '信息管理' 的全校学生（含本科生与研究生）的学号和姓名。",
    "modelAnswer": "π_{ID, Name}(σ_{Major = '信息管理'}(UG)) ∪ π_{ID, Name}(σ_{Major = '信息管理'}(PG))",
    "keywords": [
      "先选择后并",
      "π_{ID, Name}",
      "集合并 ∪"
    ],
    "explain": "两表同目同域满足并相容，将选择条件 Major='信息管理' 分别下推到两表内部再求并集，减少参与去重的数据量。",
    "source": "专题｜关系代数 · 02 传统集合运算"
  },
  {
    "id": "db_ra_10",
    "topic": "10",
    "diff": "medium",
    "type": "ra",
    "section": "02 传统集合运算",
    "stem": "【交运算的基本运算导出】已知两个并相容关系 R 和 S。请仅用 5 种基本运算表达 R ∩ S，并说明交运算为什么不属于基本运算。",
    "modelAnswer": "R ∩ S = R − (R − S)\n原因：交运算可完全由基本运算中的差运算（−）复合导出，因此属于派生运算而非 5 种独立基本运算之一。",
    "keywords": [
      "R − (R − S)",
      "由差运算导出",
      "派生运算"
    ],
    "explain": "R − S 取出 R 独有部分，再用 R 减去 R 独有部分即留下两表共有部分 R ∩ S；同理 S − (S − R) 也等价。",
    "source": "专题｜关系代数 · 02 传统集合运算"
  },
  {
    "id": "db_ra_11",
    "topic": "10",
    "diff": "medium",
    "type": "ra",
    "section": "02 传统集合运算",
    "stem": "【对称差（恰选其一）】已知 SC(Sno, Cno, Grade)。写出关系代数表达式：查询选修了 1 号课程或 2 号课程、但【不同时】选修这两门课程的学生学号。",
    "modelAnswer": "(π_{Sno}(σ_{Cno = '1'}(SC)) ∪ π_{Sno}(σ_{Cno = '2'}(SC))) − (π_{Sno}(σ_{Cno = '1'}(SC)) ∩ π_{Sno}(σ_{Cno = '2'}(SC)))",
    "keywords": [
      "并集 ∪",
      "交集 ∩",
      "集合差 −（对称差）"
    ],
    "explain": "“选 1 或选 2 但不同时选”即集合对称差 (A ∪ B) − (A ∩ B)（等价写法 (A − B) ∪ (B − A)）。",
    "source": "专题｜关系代数 · 02 传统集合运算"
  },
  {
    "id": "db_ra_12",
    "topic": "10",
    "diff": "medium",
    "type": "ra",
    "section": "02 传统集合运算",
    "stem": "【笛卡尔积与选择等价连接】设关系 R(A, B, C) 有 5 行，关系 S(D, E) 有 6 行。请写出用广义笛卡尔积和选择表示 θ 连接 R ⋈_{C < D} S 的等价表达式，并指出 R × S 的总行数和总列数。",
    "modelAnswer": "等价表达式：σ_{C < D}(R × S)\nR × S 的规模：5 × 6 = 30 行，3 + 2 = 5 列。",
    "keywords": [
      "σ_{C < D}(R × S)",
      "30 行 5 列",
      "连接由 × 和 σ 导出"
    ],
    "explain": "任何 θ 连接本质上都是先做广义笛卡尔积 R × S 再按比较条件做选择 σ；列数相加（3+2=5），行数相乘（5×6=30）。",
    "source": "专题｜关系代数 · 02 传统集合运算"
  },
  {
    "id": "db_ra_13",
    "topic": "10",
    "diff": "medium",
    "type": "ra",
    "section": "03 多表连接与优化",
    "stem": "【θ 连接、等值连接、自然连接手算对比】已知关系 R(A, B, C) 与 S(B, E) 如下：\n\n| R.A | R.B | R.C |\n| --- | --- | --- |\n| a1 | b1 | 5 |\n| a1 | b2 | 6 |\n| a2 | b3 | 8 |\n| a2 | b4 | 12 |\n\n| S.B | S.E |\n| --- | --- |\n| b1 | 3 |\n| b2 | 7 |\n| b3 | 10 |\n| b3 | 2 |\n| b5 | 2 |\n\n请分别写出：① R ⋈_{C < E} S 的结果行数与列数；② 等值连接 R ⋈_{R.B = S.B} S 的列名与行数；③ 自然连接 R ⋈ S 的全部结果元组。",
    "modelAnswer": "① θ 连接 R ⋈_{C < E} S：5 行 5 列，元组为 (a1,b1,5,b2,7)、(a1,b1,5,b3,10)、(a1,b2,6,b2,7)、(a1,b2,6,b3,10)、(a2,b3,8,b3,10)。\n② 等值连接 R ⋈_{R.B = S.B} S：列名 (A, R.B, C, S.B, E) 共 5 列，4 行。\n③ 自然连接 R ⋈ S（4 行 4 列，列为 A, B, C, E）：\n(a1, b1, 5, 3)、(a1, b2, 6, 7)、(a2, b3, 8, 10)、(a2, b3, 8, 2)。",
    "keywords": [
      "θ连接 5行5列",
      "等值连接保留 R.B 与 S.B",
      "自然连接合并公共列 B 得 4行4列"
    ],
    "explain": "完整对应 Notion 模块 03 连接家族经典手算母题：自然连接相比等值连接少 1 列（消去重复公共列 B），并舍弃悬浮元组 b4 与 b5。",
    "source": "专题｜关系代数 · 03 多表连接与优化"
  },
  {
    "id": "db_ra_14",
    "topic": "10",
    "diff": "easy",
    "type": "ra",
    "section": "03 多表连接与优化",
    "stem": "【两表连接基础】已知 Student(Sno, Sname, Sdept)、SC(Sno, Cno, Grade)。写出关系代数表达式：查询 1 号课程成绩高于 90 分的学生学号、姓名和所在院系。",
    "modelAnswer": "π_{Sno, Sname, Sdept}(σ_{Cno = '1' ∧ Grade > 90}(SC) ⋈ π_{Sno, Sname, Sdept}(Student))",
    "keywords": [
      "σ_{Cno='1' ∧ Grade>90}(SC)",
      "⋈ Student",
      "π_{Sno, Sname, Sdept}"
    ],
    "explain": "先在 SC 表内筛选 1 号课且成绩 > 90 的行，再与投影后的 Student 按公共列 Sno 自然连接。",
    "source": "专题｜关系代数 · 03 多表连接与优化"
  },
  {
    "id": "db_ra_15",
    "topic": "10",
    "diff": "medium",
    "type": "ra",
    "section": "03 多表连接与优化",
    "stem": "【Review R22 三种等价优化对照】已知 Student(Sno, Sname, Ssex, Sage, Sdept)、Course(Cno, Cname, Cpno, Ccredit)、SC(Sno, Cno, Grade)。请写出查询“至少选修了一门其直接先行课为 5 号课程的学生姓名”的【朴素版】和【最优下推版】两种关系代数表达式，并简述优化理由。",
    "modelAnswer": "• 朴素版：π_{Sname}(σ_{Cpno = '5'}(Course ⋈ SC ⋈ Student))\n• 最优下推版：π_{Sname}(π_{Sno}(σ_{Cpno = '5'}(Course) ⋈ SC) ⋈ π_{Sno, Sname}(Student))\n• 优化理由：将选择 σ_{Cpno='5'} 与投影 π_{Sno}、π_{Sno, Sname} 下推到连接之前执行，在每一步尽早删掉无关行与无关列，大幅缩小中间结果集，降低连接 I/O 与计算开销。",
    "keywords": [
      "σ_{Cpno='5'}(Course)",
      "π_{Sno}(... ⋈ SC)",
      "π_{Sno, Sname}(Student)",
      "选择投影下推缩小中间表"
    ],
    "explain": "Review R22 原页核心考点，要求既会写最优表达式又懂下推优化原理。",
    "source": "专题｜关系代数 · 03 Review R22 原题"
  },
  {
    "id": "db_ra_16",
    "topic": "10",
    "diff": "medium",
    "type": "ra",
    "section": "03 多表连接与优化",
    "stem": "【三表双向筛选下推】已知 Student(Sno, Sname, Sdept)、Course(Cno, Cname, Ccredit)、SC(Sno, Cno, Grade)。写出最优下推关系代数表达式：查询信息系（IS）学生选修 'Operating systems' 课程所获得的学号、姓名与成绩。",
    "modelAnswer": "π_{Sno, Sname, Grade}(π_{Sno, Sname}(σ_{Sdept = 'IS'}(Student)) ⋈ SC ⋈ π_{Cno}(σ_{Cname = 'Operating systems'}(Course)))",
    "keywords": [
      "σ_{Sdept='IS'}(Student)",
      "σ_{Cname='Operating systems'}(Course)",
      "⋈ SC",
      "双向选择下推"
    ],
    "explain": "把院系筛选下推到 Student、把课程名筛选下推到 Course，两端同时大幅瘦身后再与 SC 连接。",
    "source": "专题｜关系代数 · 03 多表连接与优化"
  },
  {
    "id": "db_ra_17",
    "topic": "10",
    "diff": "medium",
    "type": "ra",
    "section": "03 多表连接与优化",
    "stem": "【四表 SPJ 供应链连接】已知 S(Sno, Sname, City)、P(Pno, Pname, Color)、J(Jno, Jname, City)、SPJ(Sno, Pno, Jno, Qty)。写出关系代数表达式：查询向位于 '西安' 的工程项目供应红色（'红'）零件的供应商编号与名称（⚠️ 注意 S 和 J 都有 City 列！）。",
    "modelAnswer": "π_{Sno, Sname}(π_{Sno}(π_{Pno}(σ_{Color = '红'}(P)) ⋈ SPJ ⋈ π_{Jno}(σ_{City = '西安'}(J))) ⋈ π_{Sno, Sname}(S))",
    "keywords": [
      "先投影去掉 J.City 防止与 S.City 误合并",
      "σ_{Color='红'}(P)",
      "σ_{City='西安'}(J)",
      "⋈ S"
    ],
    "explain": "高频易错坑！S 和 J 都有同名列 City；如果在连 S 之前没先用 π_{Jno} 去掉 J.City，自然连接会误强制 S.City = J.City（漏掉外地向西安供货的供应商）！提前投影既优化性能又避开同名陷阱。",
    "source": "专题｜关系代数 · 03 同名属性避坑"
  },
  {
    "id": "db_ra_18",
    "topic": "10",
    "diff": "medium",
    "type": "ra",
    "section": "03 多表连接与优化",
    "stem": "【显式等值连接（外码异名）】已知 Dept(Dno, Dname, ManagerEno)、Emp(Eno, Ename, Dno, Sal)（其中 ManagerEno 是参照 Emp.Eno 的部门经理工号）。写出关系代数表达式：查询研发部（'研发部'）经理的工号、姓名与月薪。",
    "modelAnswer": "π_{Eno, Ename, Sal}(σ_{Dname = '研发部'}(Dept) ⋈_{Dept.ManagerEno = Emp.Eno} Emp)",
    "keywords": [
      "等值连接 ⋈_{Dept.ManagerEno = Emp.Eno}",
      "不可用自然连接",
      "σ_{Dname='研发部'}(Dept)"
    ],
    "explain": "Dept 与 Emp 的同名列是 Dno，但本题要找的是经理（ManagerEno = Eno）；如果错写自然连接 Dept ⋈ Emp 会按 Dno 连出整个部门所有员工，必须显式写等值连接条件 Dept.ManagerEno = Emp.Eno。",
    "source": "专题｜关系代数 · 03 外码异名等值连接"
  },
  {
    "id": "db_ra_19",
    "topic": "10",
    "diff": "medium",
    "type": "ra",
    "section": "03 多表连接与优化",
    "stem": "【非等值 θ 连接】已知选课表 SC(Sno, Cno, Grade) 与成绩等级分档表 Band(Level, Lo, Hi)。写出关系代数表达式：查询每条选课记录的学号、课号、成绩及对应的等级 Level（满足 Lo <= Grade <= Hi）。",
    "modelAnswer": "π_{Sno, Cno, Grade, Level}(SC ⋈_{Grade >= Lo ∧ Grade <= Hi} Band)",
    "keywords": [
      "θ 连接 ⋈_{Grade >= Lo ∧ Grade <= Hi}",
      "π_{Sno, Cno, Grade, Level}"
    ],
    "explain": "范围区间匹配属于典型的非等值 θ 连接，连接条件写为 Grade >= Lo ∧ Grade <= Hi。",
    "source": "专题｜关系代数 · 03 非等值 θ 连接"
  },
  {
    "id": "db_ra_20",
    "topic": "10",
    "diff": "hard",
    "type": "ra",
    "section": "03 多表连接与优化",
    "stem": "【医院四表连接】已知 Dept(DeptNo, DeptName)、Doctor(DocID, DocName, DeptNo)、Patient(PatID, PatName, ChiefDocID)、Consultation(DocID, PatID, ConsultDate, Advice)。写出关系代数表达式：查询被 '心内科' 医生会诊过的病人编号和姓名。",
    "modelAnswer": "π_{PatID, PatName}(π_{PatID}(π_{DocID}(σ_{DeptName = '心内科'}(Dept) ⋈ Doctor) ⋈ Consultation) ⋈ π_{PatID, PatName}(Patient))",
    "keywords": [
      "σ_{DeptName='心内科'}(Dept) ⋈ Doctor",
      "⋈ Consultation",
      "⋈ Patient",
      "π_{PatID, PatName}"
    ],
    "explain": "先筛心内科并连 Doctor 拿到心内科医生工号 DocID，再连 Consultation 拿到会诊过的病人编号 PatID，最后连 Patient 取病人姓名。",
    "source": "专题｜关系代数 · 03 四表连接"
  },
  {
    "id": "db_ra_21",
    "topic": "10",
    "diff": "easy",
    "type": "ra",
    "section": "04 外连接手算",
    "stem": "【左/右/全外连接手算对比】沿用 R(A, B, C) = {(a1,b1,5), (a1,b2,6), (a2,b3,8), (a2,b4,12)} 与 S(B, E) = {(b1,3), (b2,7), (b3,10), (b3,2), (b5,2)}。请分别写出：① 左外连接多保留的悬浮元组；② 右外连接多保留的悬浮元组；③ 全外连接的总行数与总列数。",
    "modelAnswer": "① 左外连接（R ⟕ S）在自然连接 4 行基础上多保留 1 行：(a2, b4, 12, NULL)（共 5 行 4 列）。\n② 右外连接（R ⟖ S）在自然连接 4 行基础上多保留 1 行：(NULL, b5, NULL, 2)（共 5 行 4 列）。\n③ 全外连接（R ⟗ S）同时保留两张表悬浮行，共 6 行 4 列（4 行匹配 + b4 行 + b5 行）。",
    "keywords": [
      "(a2, b4, 12, NULL)",
      "(NULL, b5, NULL, 2)",
      "全外连接 6 行 4 列"
    ],
    "explain": "外连接以自然连接为基础（公共列 B 只留 1 份故为 4 列），按左/右/全方向分别保留配对失败的悬浮元组并补 NULL。",
    "source": "专题｜关系代数 · 04 外连接"
  },
  {
    "id": "db_ra_22",
    "topic": "10",
    "diff": "medium",
    "type": "ra",
    "section": "04 外连接手算",
    "stem": "【教学表左外连接手算】已知 Student(Sno, Sname) = {(95001, 李勇), (95002, 刘晨), (95003, 王敏)}，SC(Sno, Cno, Grade) = {(95001, 1, 92), (95002, 2, 90)}。写出 Student 左外连接 SC 的全部结果元组，并说明未选课学生在结果中的形态。",
    "modelAnswer": "结果共 3 行 4 列 (Sno, Sname, Cno, Grade)：\n• (95001, 李勇, 1, 92)\n• (95002, 刘晨, 2, 90)\n• (95003, 王敏, NULL, NULL)\n未选课学生 95003 作为左表悬浮元组被完整保留，其 Cno 和 Grade 均填入 NULL。",
    "keywords": [
      "(95003, 王敏, NULL, NULL)",
      "保留左表悬浮元组",
      "4 列"
    ],
    "explain": "左外连接保左不保右，使未选课学生不致在连接中丢失。",
    "source": "专题｜关系代数 · 04 外连接"
  },
  {
    "id": "db_ra_23",
    "topic": "10",
    "diff": "medium",
    "type": "ra",
    "section": "04 外连接手算",
    "stem": "【左外连接筛悬浮元组】已知 Dept(Dno, Dname) 与 Emp(Eno, Ename, Dno)。写出使用左外连接（⟕）查找【没有任何员工的空部门】编号与名称的关系代数表达式。",
    "modelAnswer": "π_{Dno, Dname}(σ_{Eno IS NULL}(Dept ⟕ Emp))",
    "keywords": [
      "Dept ⟕ Emp",
      "σ_{Eno IS NULL}",
      "π_{Dno, Dname}"
    ],
    "explain": "先左外连接保留所有部门（无员工的部门右侧 Eno 被补成 NULL），再用选择筛出 Eno 为空的行即得空部门；也等价于用差集 (π_{Dno}(Dept) − π_{Dno}(Emp)) ⋈ Dept。",
    "source": "专题｜关系代数 · 04 外连接反连接"
  },
  {
    "id": "db_ra_24",
    "topic": "10",
    "diff": "medium",
    "type": "ra",
    "section": "04 外连接手算",
    "stem": "【右外连接与左外连接等价转换】对于任意两个关系 R 和 S，右外连接 R ⟖ S 与左外连接 S ⟕ R 在语义上是否等价？请说明两者输出列顺序的区别及为何仍表示同一关系。",
    "modelAnswer": "语义完全等价。\n区别与原因：R ⟖ S 与 S ⟕ R 只是属性列的书写顺序不同（前者 R 的列在前、后者 S 的列在前），但在关系模型中基本关系的“列顺序无关紧要”，两者包含的映射元组集合完全相同。",
    "keywords": [
      "语义等价",
      "均保留 S 全部元组并在 R 缺处补 NULL",
      "关系列顺序无关"
    ],
    "explain": "深入理解外连接对称性与关系基本性质第③条（列序无关）。",
    "source": "专题｜关系代数 · 04 外连接性质"
  },
  {
    "id": "db_ra_25",
    "topic": "10",
    "diff": "hard",
    "type": "ra",
    "section": "04 外连接手算",
    "stem": "【先选择再左外连接 vs 先左外连接再选择】已知 Student(Sno, Sname) 与 SC(Sno, Cno, Grade)。若想展示“全校每一位学生选修 2 号课程的成绩（未选 2 号课者成绩显示 NULL）”，表达式 A：Student ⟕ σ_{Cno='2'}(SC) 与表达式 B：σ_{Cno='2'}(Student ⟕ SC) 哪一个正确？请分析错误表达式的问题。",
    "modelAnswer": "表达式 A（Student ⟕ σ_{Cno='2'}(SC)）正确。\n表达式 B 的错误：先做左外连接后，没选任何课的学生 Cno 已被补成 NULL；外层再执行 σ_{Cno='2'} 时，既会把 Cno=NULL 的零选课学生删掉，也会把只选了 1 号课的学生删掉，导致左外连接退化为内连接！",
    "keywords": [
      "A 正确",
      "先筛右表再左外连接",
      "B 使左外连接退化为内连接"
    ],
    "explain": "这就是 SQL 中“LEFT JOIN 条件放 ON 还是放 WHERE”陷阱在关系代数中的本质映射！",
    "source": "专题｜关系代数 · 04 外连接下推陷阱"
  },
  {
    "id": "db_ra_26",
    "topic": "10",
    "diff": "easy",
    "type": "ra",
    "section": "05 集合差否定查询",
    "stem": "【否定查询经典母题】已知 Student(Sno, Sname, Sdept)、SC(Sno, Cno, Grade)。写出关系代数表达式：查询【没有】选修 1 号课程的学生学号和姓名（包含一门课都没选的学生）。",
    "modelAnswer": "π_{Sno, Sname}((π_{Sno}(Student) − π_{Sno}(σ_{Cno = '1'}(SC))) ⋈ Student)",
    "keywords": [
      "π_{Sno}(Student)",
      "集合差 −",
      "σ_{Cno='1'}(SC)",
      "⋈ Student 补姓名"
    ],
    "explain": "绝不能用 σ_{Cno≠'1'}(SC)；必须先以父表 Student 为全集减去选了 1 号课的学号，再回连 Student 输出姓名。",
    "source": "专题｜关系代数 · 05 集合差否定"
  },
  {
    "id": "db_ra_27",
    "topic": "10",
    "diff": "medium",
    "type": "ra",
    "section": "05 集合差否定查询",
    "stem": "【限定范围的否定查询】已知 Student(Sno, Sname, Sdept)、Course(Cno, Cname)、SC(Sno, Cno, Grade)。写出关系代数表达式：查询计算机系（CS）中【没有】选修 'Database' 课程的学生学号。",
    "modelAnswer": "π_{Sno}(σ_{Sdept = 'CS'}(Student)) − π_{Sno}(σ_{Cname = 'Database'}(Course) ⋈ SC)",
    "keywords": [
      "π_{Sno}(σ_{Sdept='CS'}(Student))",
      "集合差 −",
      "σ_{Cname='Database'}(Course) ⋈ SC"
    ],
    "explain": "将全集限定在 CS 系学生，减去选修了 Database 课程的全体学号，即可得 CS 系未选 Database 的学生学号。",
    "source": "专题｜关系代数 · 05 集合差否定"
  },
  {
    "id": "db_ra_28",
    "topic": "10",
    "diff": "medium",
    "type": "ra",
    "section": "05 集合差否定查询",
    "stem": "【零选课课程排查】已知 Course(Cno, Cname)、SC(Sno, Cno, Grade)。写出关系代数表达式：查询【没有任何学生选修】的课程号和课程名。",
    "modelAnswer": "π_{Cno, Cname}((π_{Cno}(Course) − π_{Cno}(SC)) ⋈ Course)",
    "keywords": [
      "π_{Cno}(Course) − π_{Cno}(SC)",
      "⋈ Course",
      "π_{Cno, Cname}"
    ],
    "explain": "全校课程号减去选课表 SC 中出现过的课程号，即得无人选修的课程号，再连 Course 取课名。",
    "source": "专题｜关系代数 · 05 集合差否定"
  },
  {
    "id": "db_ra_29",
    "topic": "10",
    "diff": "medium",
    "type": "ra",
    "section": "05 集合差否定查询",
    "stem": "【全部及格（无不及格记录）】已知 Student(Sno, Sname)、SC(Sno, Cno, Grade)。写出关系代数表达式：查询至少选修了一门课、且【没有任何不及格（Grade < 60）课程】的学生学号。",
    "modelAnswer": "π_{Sno}(SC) − π_{Sno}(σ_{Grade < 60}(SC))",
    "keywords": [
      "π_{Sno}(SC)（保证至少选 1 门）",
      "集合差 −",
      "σ_{Grade < 60}(SC)"
    ],
    "explain": "为什么不能直接写 π_{Sno}(σ_{Grade >= 60}(SC))？因为一个学生若同时有一门 90 分和一门 50 分，后者会被误选进来！必须用“有选课的学生集合”减去“存在不及格记录的学生集合”。",
    "source": "专题｜关系代数 · 05 全称转差集"
  },
  {
    "id": "db_ra_30",
    "topic": "10",
    "diff": "hard",
    "type": "ra",
    "section": "05 集合差否定查询",
    "stem": "【仅选某类课程】已知 Student(Sno, Sname)、Course(Cno, Ccredit)、SC(Sno, Cno, Grade)。写出关系代数表达式：查询至少选修了一门课，且所选课程【全部都是 4 学分课程】的学生学号。",
    "modelAnswer": "π_{Sno}(SC) − π_{Sno}(SC ⋈ σ_{Ccredit ≠ 4}(Course))",
    "keywords": [
      "π_{Sno}(SC)",
      "集合差 −",
      "σ_{Ccredit ≠ 4}(Course)",
      "排除选过非4学分者"
    ],
    "explain": "经典逻辑转化：“所选课程全为 4 学分” ⇔ “有选课，且从未选过学分不等于 4 的课程”。",
    "source": "专题｜关系代数 · 05 全称转差集"
  },
  {
    "id": "db_ra_31",
    "topic": "10",
    "diff": "hard",
    "type": "ra",
    "section": "05 集合差否定查询",
    "stem": "【供应链无上海零件】已知 S(Sno, Sname, City)、P(Pno, Color)、J(Jno, City)、SPJ(Sno, Pno, Jno, Qty)。写出关系代数表达式：查询【没有】使用过任何红色（'红'）零件的工程项目号 Jno。",
    "modelAnswer": "π_{Jno}(J) − π_{Jno}(SPJ ⋈ σ_{Color = '红'}(P))",
    "keywords": [
      "π_{Jno}(J)",
      "集合差 −",
      "SPJ ⋈ σ_{Color='红'}(P)"
    ],
    "explain": "先找出使用过红色零件的项目号集合，再用全体项目号集合 π_{Jno}(J) 减去它（自动保留零供货项目）。",
    "source": "专题｜关系代数 · 05 SPJ 差集"
  },
  {
    "id": "db_ra_32",
    "topic": "10",
    "diff": "medium",
    "type": "ra",
    "section": "06 集合交与自身连接",
    "stem": "【同时选修三门课】已知 SC(Sno, Cno, Grade)。写出关系代数表达式：查询同时选修了 1 号、2 号和 3 号课程的学生学号。",
    "modelAnswer": "π_{Sno}(σ_{Cno = '1'}(SC)) ∩ π_{Sno}(σ_{Cno = '2'}(SC)) ∩ π_{Sno}(σ_{Cno = '3'}(SC))",
    "keywords": [
      "连续集合交 ∩",
      "σ_{Cno='1'}",
      "σ_{Cno='2'}",
      "σ_{Cno='3'}"
    ],
    "explain": "跨三行条件必须分别选出三组学号再连续取交集 ∩。",
    "source": "专题｜关系代数 · 06 集合交"
  },
  {
    "id": "db_ra_33",
    "topic": "10",
    "diff": "medium",
    "type": "ra",
    "section": "06 集合交与自身连接",
    "stem": "【同系不同同学】已知 Student(Sno, Sname, Sdept)。写出关系代数表达式：查询与 'Yong Li' 在同一个院系的其他学生学号与姓名（不包含 'Yong Li' 本人）。",
    "modelAnswer": "π_{S2.Sno, S2.Sname}(σ_{S1.Sname = 'Yong Li' ∧ S1.Sdept = S2.Sdept ∧ S1.Sno ≠ S2.Sno}(ρ_{S1}(Student) × ρ_{S2}(Student)))",
    "keywords": [
      "ρ_{S1}(Student) × ρ_{S2}(Student)",
      "S1.Sdept = S2.Sdept",
      "S1.Sno ≠ S2.Sno"
    ],
    "explain": "先通过自身改名连接把 S1 锁定为 Yong Li，再匹配同院系且学号不同的 S2。",
    "source": "专题｜关系代数 · 06 自身连接"
  },
  {
    "id": "db_ra_34",
    "topic": "10",
    "diff": "medium",
    "type": "ra",
    "section": "06 集合交与自身连接",
    "stem": "【员工与直属领导工资对比】已知 Emp(Eno, Ename, Sal, MgrEno)。写出关系代数表达式：查询工资高于其直属领导的员工工号与姓名。",
    "modelAnswer": "π_{E1.Eno, E1.Ename}(σ_{E1.MgrEno = E2.Eno ∧ E1.Sal > E2.Sal}(ρ_{E1}(Emp) × ρ_{E2}(Emp)))",
    "keywords": [
      "ρ_{E1}(Emp) × ρ_{E2}(Emp)",
      "E1.MgrEno = E2.Eno",
      "E1.Sal > E2.Sal"
    ],
    "explain": "E1 扮演员工、E2 扮演直属领导，先按 E1.MgrEno = E2.Eno 配对，再筛选 E1.Sal > E2.Sal。",
    "source": "专题｜关系代数 · 06 自身连接"
  },
  {
    "id": "db_ra_35",
    "topic": "10",
    "diff": "medium",
    "type": "ra",
    "section": "06 集合交与自身连接",
    "stem": "【一门课比另一门课分数高】已知 SC(Sno, Cno, Grade)。写出关系代数表达式：查询同时选修 1 号课和 2 号课、且 1 号课成绩高于 2 号课成绩的学生学号。",
    "modelAnswer": "π_{S1.Sno}(σ_{S1.Sno = S2.Sno ∧ S1.Cno = '1' ∧ S2.Cno = '2' ∧ S1.Grade > S2.Grade}(ρ_{S1}(SC) × ρ_{S2}(SC)))",
    "keywords": [
      "S1.Sno = S2.Sno",
      "S1.Cno='1' ∧ S2.Cno='2'",
      "S1.Grade > S2.Grade"
    ],
    "explain": "纯集合交 ∩ 只能判断“两门都选了”，无法比较两门课分数高低；必须用自身连接 ρ_{S1}(SC) × ρ_{S2}(SC) 把同一学生的两行拼在一起才能比较 S1.Grade > S2.Grade。",
    "source": "专题｜关系代数 · 06 自身连接比较"
  },
  {
    "id": "db_ra_36",
    "topic": "10",
    "diff": "hard",
    "type": "ra",
    "section": "06 集合交与自身连接",
    "stem": "【至少选修 3 门不同课程】已知 SC(Sno, Cno, Grade)。写出关系代数表达式：查询至少选修了【3 门不同课程】的学生学号。",
    "modelAnswer": "π_{S1.Sno}(σ_{S1.Sno = S2.Sno ∧ S2.Sno = S3.Sno ∧ S1.Cno ≠ S2.Cno ∧ S1.Cno ≠ S3.Cno ∧ S2.Cno ≠ S3.Cno}(ρ_{S1}(SC) × ρ_{S2}(SC) × ρ_{S3}(SC)))",
    "keywords": [
      "三份副本 S1 × S2 × S3",
      "三个 Sno 相等",
      "三个 Cno 两两不等"
    ],
    "explain": "务必写全三个课号两两不等（S1.Cno≠S2.Cno、S1.Cno≠S3.Cno、S2.Cno≠S3.Cno），若漏写 S1.Cno≠S3.Cno 会把只选 2 门课（如 1、2、1）的学生误纳入。",
    "source": "专题｜关系代数 · 06 三重自身连接"
  },
  {
    "id": "db_ra_37",
    "topic": "10",
    "diff": "hard",
    "type": "ra",
    "section": "06 集合交与自身连接",
    "stem": "【恰好只选修 1 门课程】已知 SC(Sno, Cno, Grade)。写出关系代数表达式：查询【恰好只选修了 1 门课程】的学生学号。",
    "modelAnswer": "π_{Sno}(SC) − π_{S1.Sno}(σ_{S1.Sno = S2.Sno ∧ S1.Cno ≠ S2.Cno}(ρ_{S1}(SC) × ρ_{S2}(SC)))",
    "keywords": [
      "π_{Sno}(SC)（至少 1 门）",
      "减去至少 2 门集合",
      "自身连接判 Cno ≠"
    ],
    "explain": "精妙转化：“恰好 1 门” = “至少 1 门” − “至少 2 门”！",
    "source": "专题｜关系代数 · 06 恰好 1 门"
  },
  {
    "id": "db_ra_38",
    "topic": "10",
    "diff": "hard",
    "type": "ra",
    "section": "06 集合交与自身连接",
    "stem": "【纯关系代数求最小值】已知 Student(Sno, Sname, Sage, Sdept)。写出纯关系代数表达式（禁止使用 MIN）：查询全校年龄【最小】的学生学号、姓名与年龄。",
    "modelAnswer": "π_{Sno, Sname, Sage}(Student) − π_{S1.Sno, S1.Sname, S1.Sage}(σ_{S1.Sage > S2.Sage}(ρ_{S1}(Student) × ρ_{S2}(Student)))",
    "keywords": [
      "σ_{S1.Sage > S2.Sage}",
      "全集减去非最小年龄",
      "支持并列最小"
    ],
    "explain": "凡是存在另一名同学年龄比他小（S1.Sage > S2.Sage），他就不可能是最小年龄；用全体减去这部分非最小者即得全部年龄最小的学生。",
    "source": "专题｜关系代数 · 06 纯关系代数求极值"
  },
  {
    "id": "db_ra_39",
    "topic": "10",
    "diff": "hard",
    "type": "ra",
    "section": "06 集合交与自身连接",
    "stem": "【每人最高分对应课号（纯关系代数）】已知 SC(Sno, Cno, Grade)。不用聚合函数 MAX，写出纯关系代数表达式：查询每位选课学生获得【本人最高分】所对应的 (Sno, Cno, Grade)。",
    "modelAnswer": "SC − π_{S1.Sno, S1.Cno, S1.Grade}(σ_{S1.Sno = S2.Sno ∧ S1.Grade < S2.Grade}(ρ_{S1}(SC) × ρ_{S2}(SC)))",
    "keywords": [
      "S1.Sno = S2.Sno（限定同一人）",
      "S1.Grade < S2.Grade",
      "SC − 非本人最高分"
    ],
    "explain": "对比全局最高分，分组求本人最高分只需在自身连接条件中增加 S1.Sno = S2.Sno，即可只剔除“在同一个人名下还有更高分”的记录！",
    "source": "专题｜关系代数 · 06 分组极值关系代数"
  },
  {
    "id": "db_ra_40",
    "topic": "10",
    "diff": "medium",
    "type": "ra",
    "section": "07 除法全变形",
    "stem": "【复合属性除法手算题】已知关系 R(A, B, C) 与 S(B, C, D) 如下：\n\n| R.A | R.B | R.C |\n| --- | --- | --- |\n| a1 | b1 | c2 |\n| a2 | b3 | c7 |\n| a3 | b4 | c6 |\n| a1 | b2 | c3 |\n| a4 | b6 | c6 |\n| a2 | b2 | c3 |\n| a1 | b2 | c1 |\n\n| S.B | S.C | S.D |\n| --- | --- | --- |\n| b1 | c2 | d1 |\n| b2 | c1 | d1 |\n| b2 | c3 | d2 |\n\n请写出：① 达标清单 π_{B,C}(S)；② a1、a2 各自的象集 Y_{a1}、Y_{a2}；③ 最终商关系 R ÷ S 的列名与全部元组。",
    "modelAnswer": "① 达标清单 K = π_{B,C}(S) = {(b1,c2), (b2,c1), (b2,c3)}（列 D 被丢弃）。\n② 象集：Y_{a1} = {(b1,c2), (b2,c3), (b2,c1)}；Y_{a2} = {(b3,c7), (b2,c3)}。\n③ 商关系 R ÷ S：仅 1 列 A，结果为 {a1}（因 K ⊆ Y_{a1}，而 a2/a3/a4 均未包含全部 3 对）。",
    "keywords": [
      "π_{B,C}(S) 成对核对",
      "Y_{a1} 包含全部 3 对",
      "结果仅 1 列 A = {a1}"
    ],
    "explain": "Notion 模块 03 实例 3.5 必考原题：复合公共属性组 (B, C) 必须成对打包比较，不可拆分单比。",
    "source": "专题｜关系代数 · 07 复合除法手算"
  },
  {
    "id": "db_ra_41",
    "topic": "10",
    "diff": "medium",
    "type": "ra",
    "section": "07 除法全变形",
    "stem": "【全量除法 + 补姓名】已知 Student(Sno, Sname, Sdept)、Course(Cno, Cname)、SC(Sno, Cno, Grade)。写出关系代数表达式：查询选修了全校【全部课程】的学生学号、姓名与院系。",
    "modelAnswer": "π_{Sno, Sname, Sdept}((π_{Sno, Cno}(SC) ÷ π_{Cno}(Course)) ⋈ Student)",
    "keywords": [
      "π_{Sno, Cno}(SC) 去 Grade",
      "÷ π_{Cno}(Course)",
      "⋈ Student"
    ],
    "explain": "商表 (π_{Sno,Cno}(SC) ÷ π_{Cno}(Course)) 仅含 1 列 Sno，自然连接 Student 后再投影补全姓名与院系。",
    "source": "专题｜关系代数 · 07 全量除法"
  },
  {
    "id": "db_ra_42",
    "topic": "10",
    "diff": "medium",
    "type": "ra",
    "section": "07 除法全变形",
    "stem": "【至少选齐某人全部课（含“其他”）】已知 Student(Sno, Sname)、SC(Sno, Cno, Grade)。写出关系代数表达式：查询至少选修了学生 '95002' 所选修全部课程的【其他】学生学号和姓名。",
    "modelAnswer": "π_{Sno, Sname}(((π_{Sno, Cno}(SC) ÷ π_{Cno}(σ_{Sno = '95002'}(SC))) − π_{Sno}(σ_{Sno = '95002'}(Student))) ⋈ Student)",
    "keywords": [
      "π_{Cno}(σ_{Sno='95002'}(SC)) 作除数",
      "减去 95002 本人",
      "⋈ Student"
    ],
    "explain": "先用 95002 的选课清单做除数求出全部达标学号，再用集合差减掉 95002 本人（满足“其他学生”），最后连回 Student 取姓名。",
    "source": "专题｜关系代数 · 07 某人清单除法"
  },
  {
    "id": "db_ra_43",
    "topic": "10",
    "diff": "medium",
    "type": "ra",
    "section": "07 除法全变形",
    "stem": "【除数嵌套多表连接】已知 Student(Sno, Sname)、Course(Cno, Cname, Cpno)、SC(Sno, Cno, Grade)。写出关系代数表达式：查询选修了所有以 6 号课为直接先行课（Cpno = '6'）的全部课程的学生学号。",
    "modelAnswer": "π_{Sno, Cno}(SC) ÷ π_{Cno}(σ_{Cpno = '6'}(Course))",
    "keywords": [
      "π_{Sno, Cno}(SC)",
      "÷",
      "π_{Cno}(σ_{Cpno='6'}(Course))"
    ],
    "explain": "将除数清单限定为 Cpno='6' 的课程集合，被除数保留纯净 (Sno, Cno) 直接相除即得合格学号。",
    "source": "专题｜关系代数 · 07 条件除法"
  },
  {
    "id": "db_ra_44",
    "topic": "10",
    "diff": "hard",
    "type": "ra",
    "section": "07 除法全变形",
    "stem": "【被除数带前置质量条件】已知 Student(Sno, Sname)、Course(Cno, Cname)、SC(Sno, Cno, Grade)。写出关系代数表达式：查询选修了全校全部课程且【每门课程成绩均 >= 80 分】的学生学号和姓名。",
    "modelAnswer": "π_{Sno, Sname}((π_{Sno, Cno}(σ_{Grade >= 80}(SC)) ÷ π_{Cno}(Course)) ⋈ Student)",
    "keywords": [
      "σ_{Grade >= 80}(SC) 放被除数内部",
      "再 π_{Sno, Cno} 去 Grade",
      "÷ π_{Cno}(Course)"
    ],
    "explain": "必须先在 SC 内筛出 Grade >= 80 的合格选课记录，再投影去掉 Grade，最后除以全校课程清单。",
    "source": "专题｜关系代数 · 07 带条件被除数除法"
  },
  {
    "id": "db_ra_45",
    "topic": "10",
    "diff": "hard",
    "type": "ra",
    "section": "07 除法全变形",
    "stem": "【被除数与除数双侧限定】已知 Student(Sno, Sname, Sdept)、Course(Cno, Ccredit)、SC(Sno, Cno, Grade)。写出关系代数表达式：查询信息系（IS）中，选修了全部 2 学分课程且这些课程均已及格（Grade >= 60）的学生学号。",
    "modelAnswer": "π_{Sno}(σ_{Sdept = 'IS'}(Student)) ∩ (π_{Sno, Cno}(σ_{Grade >= 60}(SC)) ÷ π_{Cno}(σ_{Ccredit = 2}(Course)))",
    "keywords": [
      "σ_{Grade>=60}(SC)",
      "÷ π_{Cno}(σ_{Ccredit=2}(Course))",
      "与 IS 系学号取交集 ∩"
    ],
    "explain": "用除法筛出全部 2 学分课均及格的学号，再与 IS 系学号取交集（也可先连 IS 学生后再投影 (Sno, Cno) 做除法，结果等价）。",
    "source": "专题｜关系代数 · 07 双侧条件除法"
  },
  {
    "id": "db_ra_46",
    "topic": "10",
    "diff": "hard",
    "type": "ra",
    "section": "07 除法全变形",
    "stem": "【三元表 SPJ 除法】已知 S(Sno, Sname)、P(Pno, Color)、J(Jno, City)、SPJ(Sno, Pno, Jno, Qty)。写出关系代数表达式：查询向【全部位于 '北京' 的工程项目】都供应过零件（不限零件种类）的供应商编号 Sno。",
    "modelAnswer": "π_{Sno, Jno}(SPJ) ÷ π_{Jno}(σ_{City = '北京'}(J))",
    "keywords": [
      "π_{Sno, Jno}(SPJ) 去 Pno 和 Qty",
      "÷",
      "π_{Jno}(σ_{City='北京'}(J))"
    ],
    "explain": "审题看准对象与任务：对象是 Sno、必须覆盖的任务是北京的 Jno，因此必须把 SPJ 的无关列 Pno 和 Qty 一并投影掉，只留 (Sno, Jno)！",
    "source": "专题｜关系代数 · 07 三元表除法"
  },
  {
    "id": "db_ra_47",
    "topic": "10",
    "diff": "hard",
    "type": "ra",
    "section": "07 除法全变形",
    "stem": "【5 种基本运算等价除法分步拆解】设 U = π_{Sno}(Student)、K = π_{Cno}(Course)、P = π_{Sno, Cno}(SC)。请写出不用除号 ÷ 查询“选修全部课程的学生学号”的等价表达式，并分 4 步解释其中每一层子表达式的业务含义。",
    "modelAnswer": "等价表达式：U − π_{Sno}((U × K) − P)\n4 步含义拆解：\n① U × K：构造“理想满分表”，把每名学生与每门课程全量配对；\n② (U × K) − P：理想表减去实际选课表，精准抓出所有“某生缺选某课”的缺课记录；\n③ π_{Sno}((U × K) − P)：对缺课记录投影学号，得到至少缺了 1 门课的“不合格黑名单”；\n④ U − 黑名单：全体学生减去黑名单，剩下的就是一门课都没缺的合格学生！",
    "keywords": [
      "U × K 理想全集",
      "(U×K)−P 抓缺课记录",
      "π_{Sno} 不合格黑名单",
      "U − 黑名单"
    ],
    "explain": "对应 Notion 模块 03 实例 3.6：即使 Course 表为空表，用 U = π_{Sno}(Student) 还能正确保留零选课学生，逻辑最严密。",
    "source": "专题｜关系代数 · 07 基本运算等价式"
  },
  {
    "id": "db_ra_48",
    "topic": "10",
    "diff": "medium",
    "type": "ra",
    "section": "08 改错与语义翻译",
    "stem": "【经典错式诊断与改错】某同学为查询“没有选修 2 号课程的学生学号”，写出表达式：π_{Sno}(σ_{Cno ≠ '2'}(SC))。请指出该表达式的【两处致命错误】，并写出正确表达式。",
    "modelAnswer": "两处致命错误：\n① 误选错误：若学生 95001 同时选修了 1 号课和 2 号课，其 (95001, 1) 这行满足 Cno ≠ '2'，会被错误地输出到结果中；\n② 漏选错误：仅从 SC 表查询，会把在 Student 表中但一门课都没选的零选课学生（如 95003、95004）全部漏掉！\n正确表达式：π_{Sno}(Student) − π_{Sno}(σ_{Cno = '2'}(SC))",
    "keywords": [
      "误抓同时选多门课的学生",
      "漏掉零选课学生",
      "改用 π_{Sno}(Student) − π_{Sno}(σ_{Cno='2'}(SC))"
    ],
    "explain": "期末判断题与改错题最高频陷阱，务必牢记否定查询用集合差且全集取自父表。",
    "source": "专题｜关系代数 · 08 改错与翻译"
  },
  {
    "id": "db_ra_49",
    "topic": "10",
    "diff": "medium",
    "type": "ra",
    "section": "08 改错与语义翻译",
    "stem": "【读表达式写中文语义】已知 Student(Sno, Sname, Sdept)、Course(Cno, Cname, Cpno)、SC(Sno, Cno, Grade)。请用准确简洁的中文说明以下关系代数表达式的查询语义：\nπ_{Sname}((π_{Sno}(Student) − π_{Sno}(σ_{Cname = 'Mathematics'}(Course) ⋈ SC)) ⋈ Student)",
    "modelAnswer": "查询【没有选修】课程名为 'Mathematics' 的所有学生的姓名（包含一门课都没选的学生）。",
    "keywords": [
      "没有选修",
      "课程名为 Mathematics",
      "学生姓名",
      "含未选课学生"
    ],
    "explain": "由内向外读：先查选修了 Mathematics 的学号集合 → 用全体学生学号减去它得到未选该课的学号 → 回连 Student 投影出姓名。",
    "source": "专题｜关系代数 · 08 语义翻译"
  },
  {
    "id": "db_ra_50",
    "topic": "10",
    "diff": "hard",
    "type": "ra",
    "section": "08 改错与语义翻译",
    "stem": "【关系代数 ↔ SQL 双向互译】请将下面这条 SQL 查询等价改写为关系代数表达式（基于 Student(Sno, Sname, Sdept)、Course(Cno, Cname, Ccredit)、SC(Sno, Cno, Grade)）：\nSELECT s.Sno, s.Sname FROM Student s WHERE s.Sdept = 'CS' AND NOT EXISTS (SELECT 1 FROM Course c WHERE c.Ccredit = 4 AND NOT EXISTS (SELECT 1 FROM SC x WHERE x.Sno = s.Sno AND x.Cno = c.Cno));",
    "modelAnswer": "π_{Sno, Sname}(σ_{Sdept = 'CS'}(Student) ⋈ (π_{Sno, Cno}(SC) ÷ π_{Cno}(σ_{Ccredit = 4}(Course))))",
    "keywords": [
      "双重 NOT EXISTS 对应除法 ÷",
      "π_{Sno, Cno}(SC)",
      "π_{Cno}(σ_{Ccredit=4}(Course))",
      "σ_{Sdept='CS'}(Student)"
    ],
    "explain": "先读懂 SQL 语义：“查询计算机系（CS）中选修了全部 4 学分课程的学生学号与姓名”，再直接映射为条件除法并与 CS 系学生自然连接！",
    "source": "专题｜关系代数 · 08 SQL 互译"
  },
  {
    "id": "db_sql_01",
    "topic": "10",
    "diff": "easy",
    "type": "sql",
    "section": "01 DDL 建表与约束",
    "stem": "【带命名约束建表】编写创建 Student 表的 SQL：学号 Sno NUMERIC(6) 设命名约束 C1 限制在 90000～99999；姓名 Sname CHAR(20) 设命名约束 C2 非空；年龄 Sage NUMERIC(3) 设命名约束 C3 小于 30；性别 Ssex CHAR(6) 仅允许 'Male' 或 'Female'；命名主码 StudentKey 为 Sno。",
    "modelAnswer": "CREATE TABLE Student (\n  Sno NUMERIC(6) CONSTRAINT C1 CHECK (Sno BETWEEN 90000 AND 99999),\n  Sname CHAR(20) CONSTRAINT C2 NOT NULL,\n  Sage NUMERIC(3) CONSTRAINT C3 CHECK (Sage < 30),\n  Ssex CHAR(6) CHECK (Ssex IN ('Male', 'Female')),\n  CONSTRAINT StudentKey PRIMARY KEY (Sno)\n);",
    "keywords": [
      "CONSTRAINT C1 CHECK",
      "CONSTRAINT C2 NOT NULL",
      "CONSTRAINT C3 CHECK (Sage < 30)",
      "CONSTRAINT StudentKey PRIMARY KEY (Sno)"
    ],
    "explain": "命名约束将规则名登记在数据字典中，方便日后通过 ALTER TABLE DROP CONSTRAINT 精准修改规则。",
    "source": "专题｜SQL 编写 · 01 DDL 建表"
  },
  {
    "id": "db_sql_02",
    "topic": "10",
    "diff": "medium",
    "type": "sql",
    "section": "01 DDL 建表与约束",
    "stem": "【自引用外码建表】编写创建 Course 表的 DDL 语句：课程号 Cno CHAR(4) 为主码，课程名 Cname VARCHAR(40) 非空且唯一，直接先行课 Cpno CHAR(4) 自引用参照 Course(Cno)（父课程删除时将子课程 Cpno 置空），学分 Ccredit SMALLINT 限制只能取 {1, 2, 3, 4, 6}。",
    "modelAnswer": "CREATE TABLE Course (\n  Cno CHAR(4) PRIMARY KEY,\n  Cname VARCHAR(40) NOT NULL UNIQUE,\n  Cpno CHAR(4),\n  Ccredit SMALLINT CHECK (Ccredit IN (1, 2, 3, 4, 6)),\n  FOREIGN KEY (Cpno) REFERENCES Course(Cno) ON DELETE SET NULL\n);",
    "keywords": [
      "NOT NULL UNIQUE",
      "CHECK (Ccredit IN (1, 2, 3, 4, 6))",
      "FOREIGN KEY (Cpno) REFERENCES Course(Cno)",
      "ON DELETE SET NULL"
    ],
    "explain": "Cpno 不是主码分量且可为空，因此删除父课程时适合使用 ON DELETE SET NULL 避免级联误删后续课程。",
    "source": "专题｜SQL 编写 · 01 DDL 自引用外码"
  },
  {
    "id": "db_sql_03",
    "topic": "10",
    "diff": "medium",
    "type": "sql",
    "section": "01 DDL 建表与约束",
    "stem": "【元组级跨列 CHECK 约束】编写创建 Staff(Eno, Ename, Ssex, Sal, Bonus) 表的 SQL：Eno CHAR(6) 为主码，Ssex CHAR(6)，Sal NUMERIC(10,2)，Bonus NUMERIC(10,2)；要求满足两条元组级跨列约束：① 男生姓名不能以 'Ms.' 开头；② 奖金 Bonus 不得高于基本工资 Sal。",
    "modelAnswer": "CREATE TABLE Staff (\n  Eno CHAR(6) PRIMARY KEY,\n  Ename VARCHAR(30) NOT NULL,\n  Ssex CHAR(6) CHECK (Ssex IN ('Male', 'Female')),\n  Sal NUMERIC(10, 2) CHECK (Sal >= 0),\n  Bonus NUMERIC(10, 2) CHECK (Bonus >= 0),\n  CHECK (Ssex = 'Female' OR Ename NOT LIKE 'Ms.%'),\n  CHECK (Bonus <= Sal)\n);",
    "keywords": [
      "表级 CHECK",
      "Ssex = 'Female' OR Ename NOT LIKE 'Ms.%'",
      "CHECK (Bonus <= Sal)",
      "NUMERIC(10, 2)"
    ],
    "explain": "涉及同一行多列关系的约束必须写成表级 CHECK；“若男则不以 Ms. 开头”等价于“或是女生，或不以 Ms. 开头”。",
    "source": "专题｜SQL 编写 · 01 元组级 CHECK"
  },
  {
    "id": "db_sql_04",
    "topic": "10",
    "diff": "easy",
    "type": "sql",
    "section": "01 DDL 建表与约束",
    "stem": "【表结构修改 ALTER TABLE 四连】按要求对已存在的 Student 表依次编写 SQL：① 新增手机号列 Phone VARCHAR(15)；② 将列 Sage 的数据类型改为 INT；③ 为 Phone 列添加唯一约束 uq_stu_phone；④ 删除旧列 Memo。",
    "modelAnswer": "ALTER TABLE Student ADD Phone VARCHAR(15);\nALTER TABLE Student ALTER COLUMN Sage INT;\nALTER TABLE Student ADD CONSTRAINT uq_stu_phone UNIQUE (Phone);\nALTER TABLE Student DROP COLUMN Memo;",
    "keywords": [
      "ADD Phone VARCHAR(15)",
      "ALTER COLUMN Sage INT",
      "ADD CONSTRAINT ... UNIQUE",
      "DROP COLUMN Memo"
    ],
    "explain": "熟记 ALTER TABLE 的四大动作：ADD 列、ALTER COLUMN 改类型、ADD CONSTRAINT 增约束、DROP COLUMN 删列。",
    "source": "专题｜SQL 编写 · 01 ALTER TABLE"
  },
  {
    "id": "db_sql_05",
    "topic": "10",
    "diff": "medium",
    "type": "sql",
    "section": "01 DDL 建表与约束",
    "stem": "【模式 Schema 定义与删表策略】编写 SQL：① 为用户 WANG 创建模式 JW；② 删除旧模式 OLD_DB（如果其下仍有对象则拒绝删除）；③ 强制删除临时表 Temp_Log 及依赖它的全部视图。",
    "modelAnswer": "CREATE SCHEMA JW AUTHORIZATION WANG;\nDROP SCHEMA OLD_DB RESTRICT;\nDROP TABLE Temp_Log CASCADE;",
    "keywords": [
      "CREATE SCHEMA JW AUTHORIZATION WANG",
      "DROP SCHEMA ... RESTRICT",
      "DROP TABLE ... CASCADE"
    ],
    "explain": "RESTRICT 表示存在依赖对象时拒绝删除（保护模式），CASCADE 表示连同依赖对象一并级联删除。",
    "source": "专题｜SQL 编写 · 01 Schema 与 DROP"
  },
  {
    "id": "db_sql_06",
    "topic": "10",
    "diff": "medium",
    "type": "sql",
    "section": "01 DDL 建表与约束",
    "stem": "【多对多联系表建表与双外码策略】编写电商订单明细表 OrderItem(Oid, Pid, Qty, DealPrice) 的 DDL 语句：联合主码 (Oid, Pid)，Qty > 0，DealPrice >= 0，Oid 参照 Orders(Oid) 删父级联删除、改父级联更新，Pid 参照 Product(Pid) 删父拒绝执行。",
    "modelAnswer": "CREATE TABLE OrderItem (\n  Oid CHAR(12) NOT NULL,\n  Pid CHAR(10) NOT NULL,\n  Qty INT NOT NULL CHECK (Qty > 0),\n  DealPrice NUMERIC(10, 2) NOT NULL CHECK (DealPrice >= 0),\n  PRIMARY KEY (Oid, Pid),\n  FOREIGN KEY (Oid) REFERENCES Orders(Oid) ON DELETE CASCADE ON UPDATE CASCADE,\n  FOREIGN KEY (Pid) REFERENCES Product(Pid) ON DELETE NO ACTION\n);",
    "keywords": [
      "PRIMARY KEY (Oid, Pid)",
      "ON DELETE CASCADE ON UPDATE CASCADE",
      "ON DELETE NO ACTION",
      "CHECK (Qty > 0)"
    ],
    "explain": "订单删除时明细随订单一起级联清除，但若商品仍在订单明细中被引用则用 NO ACTION 防止误删商品主数据。",
    "source": "专题｜SQL 编写 · 01 DDL 综合"
  },
  {
    "id": "db_sql_07",
    "topic": "10",
    "diff": "easy",
    "type": "sql",
    "section": "02 索引创建与优化",
    "stem": "【唯一索引与复合索引创建】在选课库中编写 SQL：① 在 Student(Sno, Sname, IDCard) 的身份证号列 IDCard 上建唯一索引 ux_stu_idcard；② 在 SC(Sno, Cno, Grade) 上建按学号升序、课号降序的唯一索引 ux_sc_snocno。",
    "modelAnswer": "CREATE UNIQUE INDEX ux_stu_idcard ON Student(IDCard);\nCREATE UNIQUE INDEX ux_sc_snocno ON SC(Sno ASC, Cno DESC);",
    "keywords": [
      "CREATE UNIQUE INDEX",
      "ON Student(IDCard)",
      "Sno ASC, Cno DESC"
    ],
    "explain": "唯一索引既加快检索速度，又等价于强制增加 UNIQUE 约束；创建前原列中不能已有重复值。",
    "source": "专题｜SQL 编写 · 02 唯一索引"
  },
  {
    "id": "db_sql_08",
    "topic": "10",
    "diff": "easy",
    "type": "sql",
    "section": "02 索引创建与优化",
    "stem": "【聚集索引创建与删除】编写 SQL：① 在订单表 Orders(Oid, Cid, OrderDate) 上按 OrderDate 升序建立聚集索引 ix_orders_date；② 删除不再使用的普通索引 ix_old_idx。",
    "modelAnswer": "CREATE CLUSTER INDEX ix_orders_date ON Orders(OrderDate ASC);\nDROP INDEX ix_old_idx;",
    "keywords": [
      "CREATE CLUSTER INDEX",
      "ON Orders(OrderDate ASC)",
      "DROP INDEX ix_old_idx"
    ],
    "explain": "订单常按日期做范围查询且下单日期极少修改，非常适合建立全表唯一的聚集索引。",
    "source": "专题｜SQL 编写 · 02 聚集索引"
  },
  {
    "id": "db_sql_09",
    "topic": "10",
    "diff": "medium",
    "type": "sql",
    "section": "02 索引创建与优化",
    "stem": "【最左前缀复合索引设计】工厂库存表 Storage(Wno, Pno, Qty) 的联合主码为 (Wno, Pno)。采购员高频执行查询：SELECT Wno, Qty FROM Storage WHERE Pno = 'P1' ORDER BY Qty DESC; 请解释为何默认主码索引无法加速该查询，并编写最合适的辅助索引创建语句。",
    "modelAnswer": "原因：主码索引为 (Wno, Pno)，最左列是 Wno；该查询仅以 Pno 为过滤条件，跳过了最左列 Wno，违反最左前缀原则，无法命中主码索引。\n\nCREATE INDEX ix_storage_pno_qty ON Storage(Pno ASC, Qty DESC);",
    "keywords": [
      "跳过最左列 Wno 失效",
      "CREATE INDEX",
      "ON Storage(Pno ASC, Qty DESC)"
    ],
    "explain": "把过滤列 Pno 放复合索引最左列、排序列 Qty DESC 紧随其后，既能走索引定位又能直接消除排序开销。",
    "source": "专题｜SQL 编写 · 02 复合索引优化"
  },
  {
    "id": "db_sql_10",
    "topic": "10",
    "diff": "medium",
    "type": "sql",
    "section": "02 索引创建与优化",
    "stem": "【索引重命名与删除重建】在 Student 表上原先误将索引命名为 ix_sn_old，请写出在标准 SQL 风格下修改索引名（或删旧建新）为 ix_sname_asc ON Student(Sname ASC) 的语句，并说明删除索引会不会影响 Student 表中已有的数据行。",
    "modelAnswer": "-- 标准做法（删旧建新，部分 DBMS 也支持 ALTER INDEX ix_sn_old RENAME TO ix_sname_asc）：\nDROP INDEX ix_sn_old;\nCREATE INDEX ix_sname_asc ON Student(Sname ASC);\n\n-- 说明：删除索引只会删除索引目录本身，绝不会删除或修改基本表 Student 中的任何数据行。",
    "keywords": [
      "DROP INDEX",
      "CREATE INDEX ... ON Student(Sname ASC)",
      "删索引不删表数据"
    ],
    "explain": "索引是独立于表数据的存取路径结构，增删索引属于内模式调整，不影响表数据与上层应用（物理独立性）。",
    "source": "专题｜SQL 编写 · 02 索引维护"
  },
  {
    "id": "db_sql_11",
    "topic": "10",
    "diff": "easy",
    "type": "sql",
    "section": "03 单表筛选与谓词",
    "stem": "【表达式列与别名】已知 Student(Sno, Sname, Ssex, Sage, Sdept)（假定当前年份为 2026）。编写 SQL：查询所有学生的姓名、出生年份（列别名 birth_year）以及全部小写的院系名（列别名 dept_lower）。",
    "modelAnswer": "SELECT Sname, 2026 - Sage AS birth_year, LOWER(Sdept) AS dept_lower\nFROM Student;",
    "keywords": [
      "2026 - Sage AS birth_year",
      "LOWER(Sdept)",
      "FROM Student"
    ],
    "explain": "SELECT 目标列可以是算术表达式、常量或内置标量函数（LOWER/UPPER），并用 AS 起易读列别名。",
    "source": "专题｜SQL 编写 · 03 目标列计算"
  },
  {
    "id": "db_sql_12",
    "topic": "10",
    "diff": "easy",
    "type": "sql",
    "section": "03 单表筛选与谓词",
    "stem": "【DISTINCT 与 IN / NOT IN】已知 Student(Sno, Sname, Ssex, Sage, Sdept)。编写 SQL：查询既不在计算机系（CS）也不在信息系（IS）、且年龄不在 19～21 岁之间的全部不重复院系与性别组合。",
    "modelAnswer": "SELECT DISTINCT Sdept, Ssex\nFROM Student\nWHERE Sdept NOT IN ('CS', 'IS')\n  AND Sage NOT BETWEEN 19 AND 21;",
    "keywords": [
      "SELECT DISTINCT Sdept, Ssex",
      "NOT IN ('CS', 'IS')",
      "NOT BETWEEN 19 AND 21"
    ],
    "explain": "DISTINCT 作用于其后所有输出列组合；NOT BETWEEN 19 AND 21 排除 19、20、21 岁。",
    "source": "专题｜SQL 编写 · 03 去重与范围"
  },
  {
    "id": "db_sql_13",
    "topic": "10",
    "diff": "easy",
    "type": "sql",
    "section": "03 单表筛选与谓词",
    "stem": "【LIKE 精准字数与前缀】已知 Student(Sno, Sname, Ssex, Sage, Sdept)。编写 SQL：查询所有姓 '张' 且全名恰好为 3 个字，或者姓 '李' 且名字长度不限的学生学号与姓名。",
    "modelAnswer": "SELECT Sno, Sname\nFROM Student\nWHERE Sname LIKE '张__' OR Sname LIKE '李%';",
    "keywords": [
      "LIKE '张__'（两个下划线）",
      "OR",
      "LIKE '李%'"
    ],
    "explain": "每个下划线 '_' 恰好匹配 1 个字符，因此姓张且共 3 个字是 '张__'；'%' 匹配任意 0 个或多个字符。",
    "source": "专题｜SQL 编写 · 03 模糊匹配"
  },
  {
    "id": "db_sql_14",
    "topic": "10",
    "diff": "medium",
    "type": "sql",
    "section": "03 单表筛选与谓词",
    "stem": "【ESCAPE 双重转义】已知 Course(Cno, Cname, Cpno)。编写 SQL：查询所有课程名以 'CS_' 开头、且倒数第二个字符恰好是字面下划线 '_' 的课程号和课程名。",
    "modelAnswer": "SELECT Cno, Cname\nFROM Course\nWHERE Cname LIKE 'CS!_%!__' ESCAPE '!';",
    "keywords": [
      "CS!_",
      "!__",
      "ESCAPE '!'"
    ],
    "explain": "逐段拆解：'CS' 普通字 + '!_' 字面下划线 + '%' 任意多字符 + '!_' 倒数第二位字面下划线 + '_' 最后一位任意单字符。",
    "source": "专题｜SQL 编写 · 03 ESCAPE 进阶"
  },
  {
    "id": "db_sql_15",
    "topic": "10",
    "diff": "easy",
    "type": "sql",
    "section": "03 单表筛选与谓词",
    "stem": "【逻辑优先级与判空】已知 Course(Cno, Cname, Cpno, Ccredit)。编写 SQL：查询有直接先行课（Cpno 非空），且学分为 3 或 4 的全部课程信息，按学分降序、课程号升序排列。",
    "modelAnswer": "SELECT Cno, Cname, Cpno, Ccredit\nFROM Course\nWHERE Cpno IS NOT NULL AND (Ccredit = 3 OR Ccredit = 4)\nORDER BY Ccredit DESC, Cno ASC;",
    "keywords": [
      "Cpno IS NOT NULL",
      "(Ccredit = 3 OR Ccredit = 4) 或 Ccredit IN (3, 4)",
      "ORDER BY Ccredit DESC, Cno ASC"
    ],
    "explain": "判非空必须写 IS NOT NULL（禁写 <> NULL）；OR 与 AND 混用时必须加括号或直接改用 IN (3, 4)。",
    "source": "专题｜SQL 编写 · 03 判空与优先级"
  },
  {
    "id": "db_sql_16",
    "topic": "10",
    "diff": "medium",
    "type": "sql",
    "section": "03 单表筛选与谓词",
    "stem": "【单表排序与复杂筛选】已知 Product(Pid, Pname, Category, Price, Stock)。编写 SQL：查询类别为 '家电' 或 '办公'、库存不为 0 且单价在 200～1500 元之间的商品号、商品名和总货值（Price * Stock，别名 stock_val），按总货值降序输出。",
    "modelAnswer": "SELECT Pid, Pname, Price * Stock AS stock_val\nFROM Product\nWHERE Category IN ('家电', '办公')\n  AND Stock > 0\n  AND Price BETWEEN 200 AND 1500\nORDER BY stock_val DESC;",
    "keywords": [
      "Price * Stock AS stock_val",
      "Category IN ('家电', '办公')",
      "ORDER BY stock_val DESC"
    ],
    "explain": "ORDER BY 在 SELECT 之后执行，因此可以直接使用列别名 stock_val 排序。",
    "source": "专题｜SQL 编写 · 03 单表综合"
  },
  {
    "id": "db_sql_17",
    "topic": "10",
    "diff": "easy",
    "type": "sql",
    "section": "04 聚集与分组 HAVING",
    "stem": "【全表聚合与 COUNT 区别】已知 SC(Sno, Cno, Grade)。编写 SQL：统计选课表中的总选课记录数、已出成绩的记录数、参与选课的不重复学生人数、最高分、最低分和平均分。",
    "modelAnswer": "SELECT COUNT(*) AS total_rows,\n       COUNT(Grade) AS graded_rows,\n       COUNT(DISTINCT Sno) AS stu_cnt,\n       MAX(Grade) AS max_g,\n       MIN(Grade) AS min_g,\n       AVG(Grade) AS avg_g\nFROM SC;",
    "keywords": [
      "COUNT(*)",
      "COUNT(Grade)",
      "COUNT(DISTINCT Sno)",
      "MAX/MIN/AVG(Grade)"
    ],
    "explain": "COUNT(*) 含 NULL；COUNT(Grade) 与 AVG(Grade) 均跳过 NULL；COUNT(DISTINCT Sno) 按学生去重计数。",
    "source": "专题｜SQL 编写 · 04 聚集函数"
  },
  {
    "id": "db_sql_18",
    "topic": "10",
    "diff": "medium",
    "type": "sql",
    "section": "04 聚集与分组 HAVING",
    "stem": "【五子句标准分组追踪】已知 SC(Sno, Cno, Grade)。编写 SQL：查询至少有 2 门课成绩 >= 80 分的学生学号及达标门数（别名 pass_cnt），结果按达标门数升序、学号升序排列。",
    "modelAnswer": "SELECT Sno, COUNT(*) AS pass_cnt\nFROM SC\nWHERE Grade >= 80\nGROUP BY Sno\nHAVING COUNT(*) >= 2\nORDER BY pass_cnt ASC, Sno ASC;",
    "keywords": [
      "WHERE Grade >= 80",
      "GROUP BY Sno",
      "HAVING COUNT(*) >= 2",
      "ORDER BY pass_cnt ASC, Sno ASC"
    ],
    "explain": "先用 WHERE 过滤出单行 ≥80 的记录，再按 Sno 分桶，再用 HAVING 筛选至少 2 门的桶（HAVING 中应写原始聚合 COUNT(*) 而非别名）。",
    "source": "专题｜SQL 编写 · 04 五子句分组"
  },
  {
    "id": "db_sql_19",
    "topic": "10",
    "diff": "medium",
    "type": "sql",
    "section": "04 聚集与分组 HAVING",
    "stem": "【按课程统计选课人数与均分】已知 Course(Cno, Cname)、SC(Sno, Cno, Grade)。编写 SQL：统计每门有学生选修的课程号、课程名、选修人数和平均成绩，只保留选修人数 >= 3 且平均成绩低于 75 分的课程。",
    "modelAnswer": "SELECT c.Cno, c.Cname, COUNT(x.Sno) AS stu_cnt, AVG(x.Grade) AS avg_g\nFROM Course c\nJOIN SC x ON c.Cno = x.Cno\nGROUP BY c.Cno, c.Cname\nHAVING COUNT(x.Sno) >= 3 AND AVG(x.Grade) < 75;",
    "keywords": [
      "JOIN SC x ON c.Cno = x.Cno",
      "GROUP BY c.Cno, c.Cname",
      "HAVING COUNT(x.Sno) >= 3 AND AVG(x.Grade) < 75"
    ],
    "explain": "SELECT 中非聚合列 c.Cno 与 c.Cname 必须全部写进 GROUP BY；统计条件全部写在 HAVING 中。",
    "source": "专题｜SQL 编写 · 04 连接后分组"
  },
  {
    "id": "db_sql_20",
    "topic": "10",
    "diff": "medium",
    "type": "sql",
    "section": "04 聚集与分组 HAVING",
    "stem": "【多列分组统计】已知 Student(Sno, Sname, Ssex, Sage, Sdept)。编写 SQL：按院系（Sdept）和性别（Ssex）两级分组，统计各系男生和女生的人数以及平均年龄，仅输出人数 >= 2 的分组，按院系升序排列。",
    "modelAnswer": "SELECT Sdept, Ssex, COUNT(*) AS cnt, AVG(Sage) AS avg_age\nFROM Student\nGROUP BY Sdept, Ssex\nHAVING COUNT(*) >= 2\nORDER BY Sdept ASC;",
    "keywords": [
      "GROUP BY Sdept, Ssex",
      "HAVING COUNT(*) >= 2",
      "AVG(Sage)"
    ],
    "explain": "GROUP BY 后跟多个列时，按列值组合分桶（如 (CS, Male)、(CS, Female) 各自成桶）。",
    "source": "专题｜SQL 编写 · 04 多列分组"
  },
  {
    "id": "db_sql_21",
    "topic": "10",
    "diff": "medium",
    "type": "sql",
    "section": "04 聚集与分组 HAVING",
    "stem": "【分组条件排除挂科生】已知 SC(Sno, Cno, Grade)。编写 SQL：使用 GROUP BY 和 HAVING 查出选课门数 >= 2 且【所有已出成绩课程全部及格（无低于 60 分）】的学生学号与最低分。",
    "modelAnswer": "SELECT Sno, MIN(Grade) AS min_g\nFROM SC\nGROUP BY Sno\nHAVING COUNT(*) >= 2 AND MIN(Grade) >= 60;",
    "keywords": [
      "GROUP BY Sno",
      "HAVING COUNT(*) >= 2",
      "MIN(Grade) >= 60"
    ],
    "explain": "巧妙技巧：某学生全部课程都及格 ⇔ 该学生所有课程的最低分 MIN(Grade) >= 60！",
    "source": "专题｜SQL 编写 · 04 HAVING 技巧"
  },
  {
    "id": "db_sql_22",
    "topic": "10",
    "diff": "hard",
    "type": "sql",
    "section": "04 聚集与分组 HAVING",
    "stem": "【带权总学分统计】已知 Student(Sno, Sname)、Course(Cno, Ccredit)、SC(Sno, Cno, Grade)。编写 SQL：统计每名学生【已及格（Grade >= 60）】课程所获得的累计学分总和，筛选累计学分 >= 10 的学生学号、姓名和总学分（别名 total_credit），按总学分降序排列。",
    "modelAnswer": "SELECT s.Sno, s.Sname, SUM(c.Ccredit) AS total_credit\nFROM Student s\nJOIN SC x ON s.Sno = x.Sno\nJOIN Course c ON x.Cno = c.Cno\nWHERE x.Grade >= 60\nGROUP BY s.Sno, s.Sname\nHAVING SUM(c.Ccredit) >= 10\nORDER BY total_credit DESC;",
    "keywords": [
      "三表 JOIN",
      "WHERE x.Grade >= 60",
      "SUM(c.Ccredit)",
      "HAVING SUM(c.Ccredit) >= 10"
    ],
    "explain": "行级过滤（只算及格课）放 WHERE，分组求和门槛（总学分 ≥ 10）放 HAVING。",
    "source": "专题｜SQL 编写 · 04 多表聚合"
  },
  {
    "id": "db_sql_23",
    "topic": "10",
    "diff": "easy",
    "type": "sql",
    "section": "05 多表、自身与非等值连接",
    "stem": "【三表内连接】已知 Student(Sno, Sname, Sdept)、Course(Cno, Cname, Ccredit)、SC(Sno, Cno, Grade)。编写 SQL：查询选修了 'Database' 课程且成绩大于 85 分的学生学号、姓名、所在院系和成绩。",
    "modelAnswer": "SELECT s.Sno, s.Sname, s.Sdept, x.Grade\nFROM Student s\nJOIN SC x ON s.Sno = x.Sno\nJOIN Course c ON x.Cno = c.Cno\nWHERE c.Cname = 'Database' AND x.Grade > 85;",
    "keywords": [
      "JOIN SC x ON s.Sno = x.Sno",
      "JOIN Course c ON x.Cno = c.Cno",
      "WHERE c.Cname = 'Database' AND x.Grade > 85"
    ],
    "explain": "给三张表分别起短别名 s、x、c 消除同名列歧义，按外码连接边两两关联。",
    "source": "专题｜SQL 编写 · 05 三表连接"
  },
  {
    "id": "db_sql_24",
    "topic": "10",
    "diff": "medium",
    "type": "sql",
    "section": "05 多表、自身与非等值连接",
    "stem": "【四表 SPJ 供应链连接】已知 S(Sno, Sname, City)、P(Pno, Pname, Color)、J(Jno, Jname, City)、SPJ(Sno, Pno, Jno, Qty)。编写 SQL：查询向位于 '北京' 的工程项目供应红色（'红'）零件且供应量 Qty >= 100 的供应商名、零件名、项目名与供应量。",
    "modelAnswer": "SELECT s.Sname, p.Pname, j.Jname, x.Qty\nFROM SPJ x\nJOIN S s ON x.Sno = s.Sno\nJOIN P p ON x.Pno = p.Pno\nJOIN J j ON x.Jno = j.Jno\nWHERE j.City = '北京' AND p.Color = '红' AND x.Qty >= 100;",
    "keywords": [
      "四表 JOIN",
      "j.City = '北京'（注意区分 s.City）",
      "p.Color = '红' AND x.Qty >= 100"
    ],
    "explain": "S 和 J 均有 City 列，必须显式指明 j.City = '北京' 避免列歧义。",
    "source": "专题｜SQL 编写 · 05 四表连接"
  },
  {
    "id": "db_sql_25",
    "topic": "10",
    "diff": "medium",
    "type": "sql",
    "section": "05 多表、自身与非等值连接",
    "stem": "【自身连接查非空间接先行课】已知 Course(Cno, Cname, Cpno)。编写 SQL：查询每门拥有间接先行课的课程号、课程名以及其间接先行课号（排除间接先行课为 NULL 的课程）。",
    "modelAnswer": "SELECT a.Cno, a.Cname, b.Cpno AS indirect_cpno\nFROM Course a\nJOIN Course b ON a.Cpno = b.Cno\nWHERE b.Cpno IS NOT NULL;",
    "keywords": [
      "Course a JOIN Course b",
      "ON a.Cpno = b.Cno",
      "WHERE b.Cpno IS NOT NULL"
    ],
    "explain": "a.Cpno = b.Cno 找到直接先行课 b，b.Cpno 即为 a 的间接先行课；加上 WHERE b.Cpno IS NOT NULL 过滤掉只有一跳先修关系的课程。",
    "source": "专题｜SQL 编写 · 05 自身连接"
  },
  {
    "id": "db_sql_26",
    "topic": "10",
    "diff": "medium",
    "type": "sql",
    "section": "05 多表、自身与非等值连接",
    "stem": "【自身连接防对称重复配对】已知 Student(Sno, Sname, Sage, Sdept)。编写 SQL：查找所有“同院系且同年龄”的学生两两配对（输出 Sno1, Sname1, Sno2, Sname2），要求不能自己和自己配对，且 (A, B) 与 (B, A) 只输出一次。",
    "modelAnswer": "SELECT a.Sno AS Sno1, a.Sname AS Sname1, b.Sno AS Sno2, b.Sname AS Sname2\nFROM Student a\nJOIN Student b ON a.Sdept = b.Sdept AND a.Sage = b.Sage AND a.Sno < b.Sno;",
    "keywords": [
      "a.Sdept = b.Sdept AND a.Sage = b.Sage",
      "a.Sno < b.Sno（防自配与对称重复）"
    ],
    "explain": "如果写 a.Sno <> b.Sno 会把 (95002, 95004) 和 (95004, 95002) 输出两遍；写 a.Sno < b.Sno 一举同时消除自配对和镜像重复！",
    "source": "专题｜SQL 编写 · 05 自身连接防重"
  },
  {
    "id": "db_sql_27",
    "topic": "10",
    "diff": "medium",
    "type": "sql",
    "section": "05 多表、自身与非等值连接",
    "stem": "【自身连接比较同生两门课成绩】已知 SC(Sno, Cno, Grade)。编写 SQL：用自身连接查询 1 号课程成绩高于 2 号课程成绩的学生学号、1 号课成绩与 2 号课成绩。",
    "modelAnswer": "SELECT a.Sno, a.Grade AS grade1, b.Grade AS grade2\nFROM SC a\nJOIN SC b ON a.Sno = b.Sno\nWHERE a.Cno = '1' AND b.Cno = '2' AND a.Grade > b.Grade;",
    "keywords": [
      "SC a JOIN SC b ON a.Sno = b.Sno",
      "a.Cno = '1' AND b.Cno = '2'",
      "a.Grade > b.Grade"
    ],
    "explain": "别名 a 锁定 1 号课记录、别名 b 锁定同一学生的 2 号课记录，即可在同一行内直接比较 a.Grade > b.Grade。",
    "source": "专题｜SQL 编写 · 05 自身连接比较"
  },
  {
    "id": "db_sql_28",
    "topic": "10",
    "diff": "medium",
    "type": "sql",
    "section": "05 多表、自身与非等值连接",
    "stem": "【非等值连接成绩分档】已知 SC(Sno, Cno, Grade) 与成绩等级区间表 Band(Level, Lo, Hi)。编写 SQL：查询每条已出成绩选课记录的学号、课号、成绩和对应等级 Level，并统计每个等级各有多少条选课记录（两条查询分别写出）。",
    "modelAnswer": "-- 查询 1：逐条评定等级\nSELECT x.Sno, x.Cno, x.Grade, b.Level\nFROM SC x\nJOIN Band b ON x.Grade BETWEEN b.Lo AND b.Hi;\n\n-- 查询 2：按等级统计记录数\nSELECT b.Level, COUNT(x.Sno) AS cnt\nFROM Band b\nLEFT OUTER JOIN SC x ON x.Grade BETWEEN b.Lo AND b.Hi\nGROUP BY b.Level;",
    "keywords": [
      "ON x.Grade BETWEEN b.Lo AND b.Hi",
      "非等值连接",
      "LEFT OUTER JOIN 保留 0 人等级"
    ],
    "explain": "区间匹配是非等值连接的经典应用；第 2 问用 LEFT OUTER JOIN + COUNT(x.Sno) 还能完整保留 0 条记录的等级。",
    "source": "专题｜SQL 编写 · 05 非等值连接"
  },
  {
    "id": "db_sql_29",
    "topic": "10",
    "diff": "medium",
    "type": "sql",
    "section": "06 左外连接与 ON/WHERE 陷阱",
    "stem": "【左外连接统计全校每人选课门数】已知 Student(Sno, Sname, Sdept)、SC(Sno, Cno, Grade)。编写 SQL：统计全校每一位学生（包括一门课都没选的学生）的选课门数（别名 course_cnt），按选课门数降序、学号升序排列。",
    "modelAnswer": "SELECT s.Sno, s.Sname, COUNT(x.Cno) AS course_cnt\nFROM Student s\nLEFT OUTER JOIN SC x ON s.Sno = x.Sno\nGROUP BY s.Sno, s.Sname\nORDER BY course_cnt DESC, s.Sno ASC;",
    "keywords": [
      "LEFT OUTER JOIN SC x",
      "COUNT(x.Cno)（严禁 COUNT(*)）",
      "GROUP BY s.Sno, s.Sname"
    ],
    "explain": "未选课学生右表 x.Cno 补 NULL，COUNT(x.Cno) 忽略 NULL 返回 0；若错用 COUNT(*) 会把零选课学生错数成 1。",
    "source": "专题｜SQL 编写 · 06 左外连接计数"
  },
  {
    "id": "db_sql_30",
    "topic": "10",
    "diff": "medium",
    "type": "sql",
    "section": "06 左外连接与 ON/WHERE 陷阱",
    "stem": "【ON vs WHERE 致命陷阱】已知 Student(Sno, Sname, Ssex)、SC(Sno, Cno, Grade)。编写 SQL：查询全校每一位【女生（Female）】选修 2 号课程的成绩（未选 2 号课的女生也要显示，成绩为 NULL）。",
    "modelAnswer": "SELECT s.Sno, s.Sname, x.Grade\nFROM Student s\nLEFT OUTER JOIN SC x ON s.Sno = x.Sno AND x.Cno = '2'\nWHERE s.Ssex = 'Female';",
    "keywords": [
      "右表条件 x.Cno = '2' 放 ON",
      "左表条件 s.Ssex = 'Female' 放 WHERE",
      "LEFT OUTER JOIN"
    ],
    "explain": "精准区分两类过滤条件归属：针对右表 SC 的条件（x.Cno = '2'）必须放 ON 防止删除未选 2 号课的女生；针对左表 Student 的条件（s.Ssex = 'Female'）放 WHERE 过滤男生。",
    "source": "专题｜SQL 编写 · 06 ON vs WHERE"
  },
  {
    "id": "db_sql_31",
    "topic": "10",
    "diff": "medium",
    "type": "sql",
    "section": "06 左外连接与 ON/WHERE 陷阱",
    "stem": "【左外反连接查零记录对象】已知 Course(Cno, Cname, Ccredit)、SC(Sno, Cno, Grade)。编写 SQL：使用 LEFT OUTER JOIN 查出目前没有任何学生选修的课程号和课程名。",
    "modelAnswer": "SELECT c.Cno, c.Cname\nFROM Course c\nLEFT OUTER JOIN SC x ON c.Cno = x.Cno\nWHERE x.Cno IS NULL;",
    "keywords": [
      "LEFT OUTER JOIN SC x ON c.Cno = x.Cno",
      "WHERE x.Cno IS NULL"
    ],
    "explain": "左外连接后，无人选修的课程右侧 x.Cno 为 NULL，用 WHERE x.Cno IS NULL 精准筛出。",
    "source": "专题｜SQL 编写 · 06 左外反连接"
  },
  {
    "id": "db_sql_32",
    "topic": "10",
    "diff": "hard",
    "type": "sql",
    "section": "06 左外连接与 ON/WHERE 陷阱",
    "stem": "【零员工部门多指标统计】已知 Dept(Dno, Dname)、Emp(Eno, Ename, Dno, Sal)。编写 SQL：统计每个部门（含 0 员工部门）的总人数（emp_cnt）、已定薪人数（sal_cnt）和工资 >= 15000 的高薪人数（high_cnt），全部显示为非负整数。",
    "modelAnswer": "SELECT d.Dno, d.Dname,\n       COUNT(e.Eno) AS emp_cnt,\n       COUNT(e.Sal) AS sal_cnt,\n       SUM(CASE WHEN e.Sal >= 15000 THEN 1 ELSE 0 END) AS high_cnt\nFROM Dept d\nLEFT OUTER JOIN Emp e ON d.Dno = e.Dno\nGROUP BY d.Dno, d.Dname;",
    "keywords": [
      "LEFT OUTER JOIN Emp e",
      "COUNT(e.Eno)",
      "COUNT(e.Sal)",
      "SUM(CASE WHEN ... THEN 1 ELSE 0 END)"
    ],
    "explain": "同时统计不同口径人数时，不在 ON 里把普通员工滤掉，而是用 COUNT(e.Eno)、COUNT(e.Sal) 与条件求和 CASE WHEN 一次扫描算出全部指标！",
    "source": "专题｜SQL 编写 · 06 条件聚合+左外连接"
  },
  {
    "id": "db_sql_33",
    "topic": "10",
    "diff": "hard",
    "type": "sql",
    "section": "06 左外连接与 ON/WHERE 陷阱",
    "stem": "【左外连接改错题】某同学为统计“每个仓库（含空仓库）存放重量 > 10kg 的零件种类数”，写了如下 SQL：\nSELECT w.Wno, COUNT(*) FROM Warehouse w LEFT JOIN Storage s ON w.Wno = s.Wno JOIN Part p ON s.Pno = p.Pno WHERE p.Weight > 10 GROUP BY w.Wno;\n请指出该语句的【三处错误】并写出正确 SQL。",
    "modelAnswer": "三处错误：\n① 第二段写成内连接 JOIN Part，会把空仓库（s.Pno 为 NULL）直接删光；\n② p.Weight > 10 写在 WHERE 中，同样会滤掉空仓库和无重零件仓库；\n③ COUNT(*) 会把空仓库补 NULL 的那一行错数成 1。\n\n正确 SQL：\nSELECT w.Wno, COUNT(p.Pno) AS heavy_cnt\nFROM Warehouse w\nLEFT OUTER JOIN (\n  SELECT s.Wno, p.Pno\n  FROM Storage s JOIN Part p ON s.Pno = p.Pno\n  WHERE p.Weight > 10\n) AS p ON w.Wno = p.Wno\nGROUP BY w.Wno;",
    "keywords": [
      "内连接破坏左外连接",
      "WHERE 过滤右表破坏左外连接",
      "COUNT(*) 改 COUNT(p.Pno)",
      "子查询先内连再左外连"
    ],
    "explain": "多表右端既有连接又有过滤时，最稳妥清晰的写法是先在派生表子查询里做好 Storage ⋈ Part 并筛好 Weight > 10，再拿 Warehouse 左外连接该派生表并用 COUNT(p.Pno) 计数！",
    "source": "专题｜SQL 编写 · 06 综合改错"
  },
  {
    "id": "db_sql_34",
    "topic": "10",
    "diff": "easy",
    "type": "sql",
    "section": "07 子查询、ANY/ALL 与派生表",
    "stem": "【不相关标量子查询】已知 Student(Sno, Sname, Sage, Sdept)。编写 SQL：用不相关子查询找出与 'Chen Liu' 在同一个院系、但不包含 'Chen Liu' 本人的学生学号和姓名。",
    "modelAnswer": "SELECT Sno, Sname\nFROM Student\nWHERE Sdept = (\n  SELECT Sdept FROM Student WHERE Sname = 'Chen Liu'\n)\n  AND Sname <> 'Chen Liu';",
    "keywords": [
      "Sdept = (SELECT Sdept ...)",
      "Sname <> 'Chen Liu'"
    ],
    "explain": "内层独立算出 Chen Liu 的院系，再代回外层匹配同系同学并排除本人（若可能重名则用 IN 代替 =）。",
    "source": "专题｜SQL 编写 · 07 不相关子查询"
  },
  {
    "id": "db_sql_35",
    "topic": "10",
    "diff": "medium",
    "type": "sql",
    "section": "07 子查询、ANY/ALL 与派生表",
    "stem": "【IN 与 NOT EXISTS 对比】已知 Student(Sno, Sname, Sdept)、SC(Sno, Cno, Grade)。编写 SQL：分别用 NOT IN（确保无 NULL 干扰）和 NOT EXISTS 两种写法，查询【没有】选修 1 号课程的学生学号和姓名。",
    "modelAnswer": "-- 写法 1：NOT IN\nSELECT Sno, Sname\nFROM Student\nWHERE Sno NOT IN (\n  SELECT Sno FROM SC WHERE Cno = '1'\n);\n\n-- 写法 2：NOT EXISTS（更推荐，不受 NULL 陷阱影响）\nSELECT s.Sno, s.Sname\nFROM Student s\nWHERE NOT EXISTS (\n  SELECT 1 FROM SC x WHERE x.Sno = s.Sno AND x.Cno = '1'\n);",
    "keywords": [
      "NOT IN (SELECT Sno FROM SC WHERE Cno = '1')",
      "NOT EXISTS",
      "x.Sno = s.Sno AND x.Cno = '1'"
    ],
    "explain": "SC.Sno 是主码分量必非空，所以 NOT IN 在此安全；但在外码/普通列可能含 NULL 的表上，NOT EXISTS 永远比 NOT IN 更安全。",
    "source": "专题｜SQL 编写 · 07 NOT IN vs NOT EXISTS"
  },
  {
    "id": "db_sql_36",
    "topic": "10",
    "diff": "medium",
    "type": "sql",
    "section": "07 子查询、ANY/ALL 与派生表",
    "stem": "【ANY 与极值等价改写】已知 Student(Sno, Sname, Sage, Sdept)。编写 SQL：查询非计算机系（CS）中，比计算机系【任意一名】学生年龄都小的学生姓名和年龄（分别用 ANY 谓词和 MAX 聚集函数两种写法实现）。",
    "modelAnswer": "-- 写法 1：ANY 谓词\nSELECT Sname, Sage\nFROM Student\nWHERE Sdept <> 'CS'\n  AND Sage < ANY (SELECT Sage FROM Student WHERE Sdept = 'CS');\n\n-- 写法 2：等价极值 MAX\nSELECT Sname, Sage\nFROM Student\nWHERE Sdept <> 'CS'\n  AND Sage < (SELECT MAX(Sage) FROM Student WHERE Sdept = 'CS');",
    "keywords": [
      "Sdept <> 'CS'",
      "Sage < ANY",
      "Sage < (SELECT MAX(Sage) ...)"
    ],
    "explain": "“小于任意一个（< ANY）”等价于“小于最大值（< MAX）”；而“小于全部（< ALL）”等价于“小于最小值（< MIN）”。",
    "source": "专题｜SQL 编写 · 07 ANY/ALL 等价"
  },
  {
    "id": "db_sql_37",
    "topic": "10",
    "diff": "medium",
    "type": "sql",
    "section": "07 子查询、ANY/ALL 与派生表",
    "stem": "【相关子查询找部门高薪】已知 Emp(Eno, Ename, Dno, Sal)。编写 SQL：用相关子查询找出工资高于【本部门】平均工资的员工工号、姓名、部门号与工资。",
    "modelAnswer": "SELECT e.Eno, e.Ename, e.Dno, e.Sal\nFROM Emp e\nWHERE e.Sal > (\n  SELECT AVG(x.Sal) FROM Emp x WHERE x.Dno = e.Dno\n);",
    "keywords": [
      "Emp e / Emp x",
      "WHERE x.Dno = e.Dno",
      "AVG(x.Sal)"
    ],
    "explain": "内层通过 x.Dno = e.Dno 绑定当前员工所在部门，计算出该部门平均工资后再与 e.Sal 比较。",
    "source": "专题｜SQL 编写 · 07 相关子查询"
  },
  {
    "id": "db_sql_38",
    "topic": "10",
    "diff": "hard",
    "type": "sql",
    "section": "07 子查询、ANY/ALL 与派生表",
    "stem": "【派生表求最高均分院系】已知 Student(Sno, Sname, Sdept)、SC(Sno, Cno, Grade)。编写 SQL：找出全校选课平均分【最高】的院系名称及其平均分（要求支持并列最高）。",
    "modelAnswer": "SELECT s.Sdept, AVG(x.Grade) AS avg_g\nFROM Student s JOIN SC x ON s.Sno = x.Sno\nGROUP BY s.Sdept\nHAVING AVG(x.Grade) >= ALL (\n  SELECT AVG(x2.Grade)\n  FROM Student s2 JOIN SC x2 ON s2.Sno = x2.Sno\n  GROUP BY s2.Sdept\n);",
    "keywords": [
      "GROUP BY s.Sdept",
      "HAVING AVG(x.Grade) >= ALL (...)",
      "支持并列最高"
    ],
    "explain": "相比 LIMIT 1（会漏掉并列第一），使用 HAVING AVG(...) >= ALL (各组均分子查询) 是完全符合 SQL-92 标准且支持并列最高的满分写法！",
    "source": "专题｜SQL 编写 · 07 分组极值 >= ALL"
  },
  {
    "id": "db_sql_39",
    "topic": "10",
    "diff": "hard",
    "type": "sql",
    "section": "07 子查询、ANY/ALL 与派生表",
    "stem": "【单表多条件存在性查询】已知 Emp(Eno, Ename, Dno, Sal)、Project(Pno, Pname)、WorksOn(Eno, Pno, Hours)。编写 SQL：用 EXISTS 找出至少参与了 1 个投入工时 Hours >= 50 的项目、且从未参与过任何投入工时 < 10 的项目的员工工号和姓名。",
    "modelAnswer": "SELECT e.Eno, e.Ename\nFROM Emp e\nWHERE EXISTS (\n  SELECT 1 FROM WorksOn w1 WHERE w1.Eno = e.Eno AND w1.Hours >= 50\n)\n  AND NOT EXISTS (\n  SELECT 1 FROM WorksOn w2 WHERE w2.Eno = e.Eno AND w2.Hours < 10\n);",
    "keywords": [
      "EXISTS (... Hours >= 50)",
      "AND NOT EXISTS (... Hours < 10)",
      "相关关联 w.Eno = e.Eno"
    ],
    "explain": "正反两个存在量词条件并列用 EXISTS AND NOT EXISTS 表达，逻辑极其直观且零 NULL 陷阱。",
    "source": "专题｜SQL 编写 · 07 EXISTS 组合"
  },
  {
    "id": "db_sql_40",
    "topic": "10",
    "diff": "hard",
    "type": "sql",
    "section": "08 双重 NOT EXISTS 与集合查询",
    "stem": "【双重 NOT EXISTS 图书场景】已知 Reader(Rid, Rname)、Book(Bid, Title, Author)、Borrow(Rid, Bid, Bdate)。编写 SQL：用双重 NOT EXISTS 查询借阅了作者 '王珊' 所著【全部图书】的读者证号与姓名。",
    "modelAnswer": "SELECT r.Rid, r.Rname\nFROM Reader r\nWHERE NOT EXISTS (\n  SELECT 1 FROM Book b\n  WHERE b.Author = '王珊'\n    AND NOT EXISTS (\n      SELECT 1 FROM Borrow x\n      WHERE x.Rid = r.Rid AND x.Bid = b.Bid\n    )\n);",
    "keywords": [
      "双重 NOT EXISTS",
      "b.Author = '王珊' 放中层",
      "x.Rid = r.Rid AND x.Bid = b.Bid"
    ],
    "explain": "外层遍历读者 r → 中层遍历王珊所著全部图书 b → 内层检查 Borrow 核对 r 是否借过 b，缺书清单为空者入选。",
    "source": "专题｜SQL 编写 · 08 双重 NOT EXISTS"
  },
  {
    "id": "db_sql_41",
    "topic": "10",
    "diff": "hard",
    "type": "sql",
    "section": "08 双重 NOT EXISTS 与集合查询",
    "stem": "【双重 NOT EXISTS 三元 SPJ 场景】已知 S(Sno, Sname)、J(Jno, City)、SPJ(Sno, Pno, Jno, Qty)。编写 SQL：用双重 NOT EXISTS 查询向【全部位于 '北京' 的工程项目】都供应过零件的供应商编号与名称。",
    "modelAnswer": "SELECT s.Sno, s.Sname\nFROM S s\nWHERE NOT EXISTS (\n  SELECT 1 FROM J j\n  WHERE j.City = '北京'\n    AND NOT EXISTS (\n      SELECT 1 FROM SPJ x\n      WHERE x.Sno = s.Sno AND x.Jno = j.Jno\n    )\n);",
    "keywords": [
      "双重 NOT EXISTS",
      "j.City = '北京'",
      "x.Sno = s.Sno AND x.Jno = j.Jno"
    ],
    "explain": "不管供应的是哪种零件，只要 SPJ 中存在 (s.Sno, j.Jno) 记录即可，因此内层不限定 Pno。",
    "source": "专题｜SQL 编写 · 08 SPJ 双重 NOT EXISTS"
  },
  {
    "id": "db_sql_42",
    "topic": "10",
    "diff": "hard",
    "type": "sql",
    "section": "08 双重 NOT EXISTS 与集合查询",
    "stem": "【GROUP BY 计数法替代双重 NOT EXISTS】已知 Student(Sno, Sname)、Course(Cno)、SC(Sno, Cno, Grade)（假定 Course 表非空且 SC 主码为 (Sno, Cno)）。请【不使用 NOT EXISTS】，改用分组计数法编写 SQL：查询选修了全校全部课程的学生学号和姓名。",
    "modelAnswer": "SELECT s.Sno, s.Sname\nFROM Student s\nJOIN SC x ON s.Sno = x.Sno\nGROUP BY s.Sno, s.Sname\nHAVING COUNT(DISTINCT x.Cno) = (SELECT COUNT(*) FROM Course);",
    "keywords": [
      "GROUP BY s.Sno, s.Sname",
      "HAVING COUNT(DISTINCT x.Cno) =",
      "(SELECT COUNT(*) FROM Course)"
    ],
    "explain": "因为 SC.Cno 参照 Course.Cno，选修的不同课程门数等于全校总课程数即说明全选（若题干明确要求用双重 NOT EXISTS，仍须优先写双重 NOT EXISTS）。",
    "source": "专题｜SQL 编写 · 08 全称查询双解法"
  },
  {
    "id": "db_sql_43",
    "topic": "10",
    "diff": "easy",
    "type": "sql",
    "section": "08 双重 NOT EXISTS 与集合查询",
    "stem": "【UNION 与 ORDER BY 位置】已知 Student(Sno, Sname, Sage, Sdept)。编写 SQL：用 UNION 合并查询计算机系（CS）学生和年龄 <= 19 岁学生的学号、姓名与年龄，并把合并后的最终结果按年龄升序、学号升序排列。",
    "modelAnswer": "SELECT Sno, Sname, Sage FROM Student WHERE Sdept = 'CS'\nUNION\nSELECT Sno, Sname, Sage FROM Student WHERE Sage <= 19\nORDER BY Sage ASC, Sno ASC;",
    "keywords": [
      "UNION 自动去重",
      "两端列数类型一致",
      "ORDER BY 只能写在整句最末尾"
    ],
    "explain": "集合查询中 ORDER BY 只能出现在最后一条 SELECT 之后，对整个合并结果集排序；若需保留重复行则改用 UNION ALL。",
    "source": "专题｜SQL 编写 · 08 集合并 UNION"
  },
  {
    "id": "db_sql_44",
    "topic": "10",
    "diff": "medium",
    "type": "sql",
    "section": "08 双重 NOT EXISTS 与集合查询",
    "stem": "【INTERSECT 与 EXCEPT 集合查询】已知 Student(Sno, Sname, Sage, Sdept)、SC(Sno, Cno, Grade)。编写两条集合 SQL：① 用 INTERSECT 查询既在 CS 系又年龄 <= 19 岁的学生学号；② 用 EXCEPT 查询在 CS 系但没有选修 1 号课程的学生学号。",
    "modelAnswer": "-- ① INTERSECT 集合交\nSELECT Sno FROM Student WHERE Sdept = 'CS'\nINTERSECT\nSELECT Sno FROM Student WHERE Sage <= 19;\n\n-- ② EXCEPT 集合差\nSELECT Sno FROM Student WHERE Sdept = 'CS'\nEXCEPT\nSELECT Sno FROM SC WHERE Cno = '1';",
    "keywords": [
      "INTERSECT",
      "EXCEPT",
      "两侧单列 Sno 并相容"
    ],
    "explain": "SQL-92 集合四兄弟：UNION（并去重）、UNION ALL（并保重）、INTERSECT（交）、EXCEPT（差）。",
    "source": "专题｜SQL 编写 · 08 INTERSECT/EXCEPT"
  },
  {
    "id": "db_sql_45",
    "topic": "10",
    "diff": "medium",
    "type": "sql",
    "section": "09 视图、更新、DCL 与触发器",
    "stem": "【多表连接视图 + 套娃视图 + 级联删视图】已知 Student(Sno, Sname, Sage, Sdept)、SC(Sno, Cno, Grade)。编写 SQL：① 创建视图 IS_S1(Sno, Sname, Grade) 记录信息系（IS）选修 1 号课的学生成绩；② 基于 IS_S1 创建视图 IS_S1_High 只保留成绩 >= 90 的记录；③ 级联删除视图 IS_S1 及其依赖视图。",
    "modelAnswer": "CREATE VIEW IS_S1(Sno, Sname, Grade) AS\nSELECT s.Sno, s.Sname, x.Grade\nFROM Student s JOIN SC x ON s.Sno = x.Sno\nWHERE s.Sdept = 'IS' AND x.Cno = '1';\n\nCREATE VIEW IS_S1_High AS\nSELECT Sno, Sname, Grade\nFROM IS_S1\nWHERE Grade >= 90;\n\nDROP VIEW IS_S1 CASCADE;",
    "keywords": [
      "CREATE VIEW IS_S1(Sno, Sname, Grade)",
      "基于视图建视图",
      "DROP VIEW IS_S1 CASCADE"
    ],
    "explain": "DROP VIEW IS_S1 CASCADE 会同时删除依赖它的 IS_S1_High，但绝不会删除基表 Student 和 SC 的任何数据。",
    "source": "专题｜SQL 编写 · 09 视图定义与级联删除"
  },
  {
    "id": "db_sql_46",
    "topic": "10",
    "diff": "medium",
    "type": "sql",
    "section": "09 视图、更新、DCL 与触发器",
    "stem": "【视图更新与 WITH CHECK OPTION 判定】已知视图 CREATE VIEW IS_Student AS SELECT Sno, Sname, Sage FROM Student WHERE Sdept = 'IS' WITH CHECK OPTION;。请写出两条 SQL：① 通过视图将学号 '95002' 的年龄加 1；② 尝试通过视图将 '95002' 的系别改为 'CS'（或插入 Sdept='CS' 的记录），并说明各自能否执行成功。",
    "modelAnswer": "-- ① 可成功执行（不破坏 WHERE Sdept='IS'）：\nUPDATE IS_Student SET Sage = Sage + 1 WHERE Sno = '95002';\n\n-- ② 若尝试修改 Sdept 为 'CS'（且即使视图含 Sdept 列）：\n-- 会被 WITH CHECK OPTION 拒绝拦截！因为改后不再满足视图定义条件 Sdept = 'IS'（另外本题视图本身也未投影 Sdept 列，直接更新 Sdept 也会报错）。",
    "keywords": [
      "UPDATE IS_Student SET Sage = Sage + 1",
      "单表含主码视图可更新",
      "WITH CHECK OPTION 拦截违规修改"
    ],
    "explain": "单表行列子集视图（含主码）支持安全更新；WITH CHECK OPTION 确保经视图写入的数据始终留在视图窗口之内。",
    "source": "专题｜SQL 编写 · 09 视图更新"
  },
  {
    "id": "db_sql_47",
    "topic": "10",
    "diff": "medium",
    "type": "sql",
    "section": "09 视图、更新、DCL 与触发器",
    "stem": "【跨表子查询 UPDATE / DELETE】已知 Student(Sno, Sname, Sdept)、Course(Cno, Cname)、SC(Sno, Cno, Grade)。编写 DML 语句：① 将所有选修 'Database' 课程且当前成绩在 55～59 分之间的选课记录统一加 5 分；② 删除所有计算机系（CS）且成绩为空（NULL）的选课记录。",
    "modelAnswer": "UPDATE SC\nSET Grade = Grade + 5\nWHERE Grade BETWEEN 55 AND 59\n  AND Cno IN (SELECT Cno FROM Course WHERE Cname = 'Database');\n\nDELETE FROM SC\nWHERE Grade IS NULL\n  AND Sno IN (SELECT Sno FROM Student WHERE Sdept = 'CS');",
    "keywords": [
      "UPDATE SC SET Grade = Grade + 5",
      "WHERE ... IN (SELECT ...)",
      "Grade IS NULL"
    ],
    "explain": "跨表条件修改与删除利用 IN 子查询定位目标主键集合，务必仔细检查 WHERE 条件防止误改/误删全表。",
    "source": "专题｜SQL 编写 · 09 跨表 DML 更新"
  },
  {
    "id": "db_sql_48",
    "topic": "10",
    "diff": "medium",
    "type": "sql",
    "section": "09 视图、更新、DCL 与触发器",
    "stem": "【DCL 精细授权与收回】编写 DCL 语句：① 把 Student 和 Course 两表的全部操作权限授予 U2 和 U3（不允许转授）；② 把 Student 表的查询权及修改学号（Sno）权授予 U4；③ 把 SC 表的查询权授予全体用户；④ 收回 U4 对 Student 表的修改学号权限（RESTRICT）。",
    "modelAnswer": "GRANT ALL PRIVILEGES ON TABLE Student, Course TO U2, U3;\nGRANT SELECT, UPDATE(Sno) ON TABLE Student TO U4;\nGRANT SELECT ON TABLE SC TO PUBLIC;\nREVOKE UPDATE(Sno) ON TABLE Student FROM U4 RESTRICT;",
    "keywords": [
      "ALL PRIVILEGES（不含转授）",
      "UPDATE(Sno)",
      "TO PUBLIC",
      "REVOKE ... FROM U4 RESTRICT"
    ],
    "explain": "完整对应 Review R42–44 与 Notion 模块 05 经典 4 句授权收回模板。",
    "source": "专题｜SQL 编写 · 09 DCL 授权与回收"
  },
  {
    "id": "db_sql_49",
    "topic": "10",
    "diff": "hard",
    "type": "sql",
    "section": "09 视图、更新、DCL 与触发器",
    "stem": "【审计语句与多列分组断言】编写 SQL：① 对 SC 表的 ALTER 和 UPDATE 操作开启用户级审计，并写出关闭该审计的语句；② 假设 SC(Sno, Cno, Term, Grade) 包含学期列 Term，创建全局断言 ASSE_SC_TERM 限制每名学生每个学期最多选修 6 门课。",
    "modelAnswer": "-- ① 开启与关闭审计\nAUDIT ALTER, UPDATE ON SC;\nNOAUDIT ALTER, UPDATE ON SC;\n\n-- ② 创建全局断言\nCREATE ASSERTION ASSE_SC_TERM\nCHECK (6 >= ALL (\n  SELECT COUNT(*) FROM SC GROUP BY Sno, Term\n));",
    "keywords": [
      "AUDIT / NOAUDIT",
      "CREATE ASSERTION",
      "6 >= ALL (SELECT COUNT(*) FROM SC GROUP BY Sno, Term)"
    ],
    "explain": "按 (Sno, Term) 双列分组统计每人每学期选课数，再用 6 >= ALL 校验任何一位学生在任意学期均不超 6 门。",
    "source": "专题｜SQL 编写 · 09 审计与断言"
  },
  {
    "id": "db_sql_50",
    "topic": "10",
    "diff": "hard",
    "type": "sql",
    "section": "09 视图、更新、DCL 与触发器",
    "stem": "【库存联动 AFTER 行级触发器】已知商品表 Product(Pid, Stock) 与订单明细表 OrderItem(Oid, Pid, Qty)。编写一个 AFTER 行级触发器 trg_deduct_stock：每当向 OrderItem 插入一条新明细记录后，自动将 Product 表中对应商品的库存 Stock 减去本次购买数量 NEW.Qty，并写出删除该触发器的语句。",
    "modelAnswer": "CREATE TRIGGER trg_deduct_stock\nAFTER INSERT ON OrderItem\nFOR EACH ROW\nBEGIN\n  UPDATE Product\n  SET Stock = Stock - NEW.Qty\n  WHERE Pid = NEW.Pid;\nEND;\n\n-- 删除触发器\nDROP TRIGGER trg_deduct_stock ON OrderItem;",
    "keywords": [
      "AFTER INSERT ON OrderItem",
      "FOR EACH ROW",
      "SET Stock = Stock - NEW.Qty WHERE Pid = NEW.Pid",
      "DROP TRIGGER ... ON OrderItem"
    ],
    "explain": "联动扣减另一张表库存应在插入成功后执行（AFTER INSERT），行级触发器通过 NEW.Pid 与 NEW.Qty 获取刚插入的商品与数量；删除触发器需指明 ON 表名。",
    "source": "专题｜SQL 编写 · 09 跨表联动触发器"
  }
];

const DB_RA_SQL_QUIZ_PAPERS = [
  {
    "id": "db_rasql_quiz_1",
    "title": "关系代数特训 1｜基础、集合、连接与外连接",
    "subtitle": "25 道关系代数大题 · 单表选择投影、集合运算、多表优化与外连接手算",
    "desc": "夯实关系代数前半程全部必考题型：先选择后投影、逻辑优先级、传统集合手算、θ/等值/自然连接、下推优化及左/右/全外连接。",
    "badge": "关系代数",
    "minutes": 35,
    "questionIds": [
      "db_ra_01",
      "db_ra_02",
      "db_ra_03",
      "db_ra_04",
      "db_ra_05",
      "db_ra_06",
      "db_ra_07",
      "db_ra_08",
      "db_ra_09",
      "db_ra_10",
      "db_ra_11",
      "db_ra_12",
      "db_ra_13",
      "db_ra_14",
      "db_ra_15",
      "db_ra_16",
      "db_ra_17",
      "db_ra_18",
      "db_ra_19",
      "db_ra_20",
      "db_ra_21",
      "db_ra_22",
      "db_ra_23",
      "db_ra_24",
      "db_ra_25"
    ]
  },
  {
    "id": "db_rasql_quiz_2",
    "title": "关系代数特训 2｜差集否定、自身连接、除法与互译",
    "subtitle": "25 道关系代数进阶压轴 · 差集、交集、自身连接求极值、除法全变形与改错",
    "desc": "专攻期末最拉分的关系代数大题：否定查询必用差集、至少 2/3 门与纯关系代数极值、复合除法与 5 种基本运算等价式、经典错式诊断。",
    "badge": "关系代数压轴",
    "minutes": 45,
    "questionIds": [
      "db_ra_26",
      "db_ra_27",
      "db_ra_28",
      "db_ra_29",
      "db_ra_30",
      "db_ra_31",
      "db_ra_32",
      "db_ra_33",
      "db_ra_34",
      "db_ra_35",
      "db_ra_36",
      "db_ra_37",
      "db_ra_38",
      "db_ra_39",
      "db_ra_40",
      "db_ra_41",
      "db_ra_42",
      "db_ra_43",
      "db_ra_44",
      "db_ra_45",
      "db_ra_46",
      "db_ra_47",
      "db_ra_48",
      "db_ra_49",
      "db_ra_50"
    ]
  },
  {
    "id": "db_rasql_quiz_3",
    "title": "SQL 代码特训 1｜DDL、索引、筛选分组与多表连接",
    "subtitle": "25 道 SQL 代码大题 · 建表约束、索引优化、LIKE 转义、GROUP BY/HAVING 与连接",
    "desc": "覆盖 SQL 前半程全部代码题型：主外码与违约策略、命名与跨列 CHECK、唯一/聚集/复合索引、聚集空值、五子句分组与多表/自身连接。",
    "badge": "SQL 实战",
    "minutes": 40,
    "questionIds": [
      "db_sql_01",
      "db_sql_02",
      "db_sql_03",
      "db_sql_04",
      "db_sql_05",
      "db_sql_06",
      "db_sql_07",
      "db_sql_08",
      "db_sql_09",
      "db_sql_10",
      "db_sql_11",
      "db_sql_12",
      "db_sql_13",
      "db_sql_14",
      "db_sql_15",
      "db_sql_16",
      "db_sql_17",
      "db_sql_18",
      "db_sql_19",
      "db_sql_20",
      "db_sql_21",
      "db_sql_22",
      "db_sql_23",
      "db_sql_24",
      "db_sql_25"
    ]
  },
  {
    "id": "db_rasql_quiz_4",
    "title": "SQL 代码特训 2｜外连接、子查询、双重 NOT EXISTS 与视图触发器",
    "subtitle": "25 道 SQL 高频压轴 · ON vs WHERE、相关子查询、全称查询、视图/DCL/断言/触发器",
    "desc": "集中攻克期末 SQL 压轴代码：左外连接防坑、ANY/ALL 极值、相关子查询、双重 NOT EXISTS 全变式、视图与 WITH CHECK OPTION、DCL 与触发器。",
    "badge": "SQL 压轴",
    "minutes": 50,
    "questionIds": [
      "db_sql_26",
      "db_sql_27",
      "db_sql_28",
      "db_sql_29",
      "db_sql_30",
      "db_sql_31",
      "db_sql_32",
      "db_sql_33",
      "db_sql_34",
      "db_sql_35",
      "db_sql_36",
      "db_sql_37",
      "db_sql_38",
      "db_sql_39",
      "db_sql_40",
      "db_sql_41",
      "db_sql_42",
      "db_sql_43",
      "db_sql_44",
      "db_sql_45",
      "db_sql_46",
      "db_sql_47",
      "db_sql_48",
      "db_sql_49",
      "db_sql_50"
    ]
  }
];
