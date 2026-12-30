// 西电经管院《数据库原理及应用》5 套全新标准期末全真模拟卷（全中文，共 215 题，5 套完全零重复）
// 严格对齐 Review Materials（91 页）+ Notion 复习总库 + 期末 6 大题型（每套：选择 15 + 判断 15 + 关系代数 5 + SQL 5 + 简答 2 + 设计 1）

const DB_MOCK_QUESTIONS = [
  {
    "id": "dbm1_s01",
    "topic": "01",
    "diff": "easy",
    "type": "single",
    "stem": "关于数据库管理系统（DBMS）的定位与作用，下列表述最准确的是（  ）。",
    "options": [
      "DBMS 是面向最终用户的业务应用软件，直接替代操作系统管理硬盘",
      "DBMS 是位于用户（应用程序）与操作系统之间的一层系统软件",
      "DBMS 与数据库（DB）完全等价，只是英文缩写不同",
      "DBMS 只负责编写和执行 SELECT 查询，不负责权限与故障恢复"
    ],
    "answer": 1,
    "explain": "DBMS（数据库管理系统）是位于用户（应用程序）与操作系统之间的系统软件，统一承担数据定义、组织存储、数据操纵、事务与运行管理（安全、完整、并发、恢复）及建库维护等核心职责。",
    "source": "模拟卷 1｜Review R3 / 模块 01"
  },
  {
    "id": "dbm1_s02",
    "topic": "01",
    "diff": "medium",
    "type": "single",
    "stem": "与文件系统阶段相比，数据库系统阶段最本质的区别在于（  ）。",
    "options": [
      "能够把数据长期保存在外存磁盘中",
      "支持多个应用程序顺序读写同一个文本文件",
      "实现了面向全组织的整体数据结构化，数据间的联系也由系统统一管理",
      "完全不需要数据库管理员参与日常维护"
    ],
    "answer": 2,
    "explain": "文件系统阶段也能长期保存数据，但其记录内部虽有结构，文件之间却彼此孤立、整体无结构；数据库系统不仅描述数据本身，还把数据之间的联系纳入统一结构由 DBMS 集中管理，即“整体数据结构化”。",
    "source": "模拟卷 1｜Review R4 / 模块 01"
  },
  {
    "id": "dbm1_s03",
    "topic": "01",
    "diff": "medium",
    "type": "single",
    "stem": "在某高校选课系统升级中，DBA 将学生表的磁盘文件由堆文件调整为按学号聚簇存储，而全校所有教务应用程序无需修改一行代码。这主要依靠三级模式结构中的哪一级映像实现了何种独立性？（  ）",
    "options": [
      "外模式 / 模式映像；逻辑独立性",
      "模式 / 内模式映像；物理独立性",
      "模式 / 内模式映像；逻辑独立性",
      "外模式 / 内模式映像；物理独立性"
    ],
    "answer": 1,
    "explain": "调整磁盘文件组织与聚簇存储属于底层“内模式”变更；只需修改全局唯一的“模式 / 内模式映像”即可保持“模式”不变，从而保证数据的物理独立性，上层程序免改。",
    "source": "模拟卷 1｜Review R10–12 / 模块 01"
  },
  {
    "id": "dbm1_s04",
    "topic": "02",
    "diff": "easy",
    "type": "single",
    "stem": "已知域 D1 有 3 个不同取值、D2 有 2 个不同取值、D3 有 4 个不同取值，则笛卡尔积 D1 × D2 × D3 的基数（元组数）和目数（列数）分别是（  ）。",
    "options": [
      "9 和 3",
      "24 和 3",
      "24 和 9",
      "12 和 4"
    ],
    "answer": 1,
    "explain": "笛卡尔积的基数等于各域基数的连乘积：3 × 2 × 4 = 24 个元组；目数（度）等于参与乘积的域的个数，即 3 列。",
    "source": "模拟卷 1｜Review R14–15 / 模块 02"
  },
  {
    "id": "dbm1_s05",
    "topic": "02",
    "diff": "medium",
    "type": "single",
    "stem": "在关系表“导师指导表”中，同一单元格里同时填入了“{李勇, 刘晨}”两名研究生姓名（表中有表）。该表直接违背了基本关系六条性质中的哪一条？（  ）",
    "options": [
      "列是同质的",
      "列的顺序无关紧要",
      "分量必须取原子值",
      "行的顺序无关紧要"
    ],
    "answer": 2,
    "explain": "基本关系第六条性质（也是 1NF 最低门槛）要求每个分量必须是不可再分的原子数据项，不允许在一个格子里嵌套集合或子表。",
    "source": "模拟卷 1｜Review R18 / 模块 02"
  },
  {
    "id": "dbm1_s06",
    "topic": "03",
    "diff": "medium",
    "type": "single",
    "stem": "下列选项中，全部属于关系代数“五种基本运算”的是（  ）。",
    "options": [
      "选择、投影、连接、除、并",
      "并、差、交、选择、投影",
      "并、差、广义笛卡尔积、选择、投影",
      "选择、投影、等值连接、自然连接、除"
    ],
    "answer": 2,
    "explain": "关系代数的五种基本运算是并（∪）、差（−）、广义笛卡尔积（×）、选择（σ）、投影（π）；交（∩）、连接（⋈）和除（÷）可由这五种基本运算导出。注意不要与“四种专门关系运算（σ、π、⋈、÷）”混淆。",
    "source": "模拟卷 1｜Review R20 / 模块 03"
  },
  {
    "id": "dbm1_s07",
    "topic": "03",
    "diff": "hard",
    "type": "single",
    "stem": "设关系 R(A, B, C) 有 4 行，关系 S(B, D) 有 3 行；若两表在公共属性 B 上有 2 对匹配成功，且 R 中有 1 行悬浮元组、S 中有 1 行悬浮元组，则 R 与 S 做全外连接（Full Outer Join）的结果规模为（  ）。",
    "options": [
      "2 行 4 列",
      "3 行 4 列",
      "4 行 4 列",
      "4 行 5 列"
    ],
    "answer": 2,
    "explain": "全外连接基于自然连接（公共列 B 合并只保留 1 列，共 A、B、C、D 4 列），同时保留左右两表全部悬浮元组：2 行匹配 + R 的 1 行悬浮 + S 的 1 行悬浮 = 4 行 4 列。",
    "source": "模拟卷 1｜模块 03 连接家族"
  },
  {
    "id": "dbm1_s08",
    "topic": "04",
    "diff": "easy",
    "type": "single",
    "stem": "按照 SQL 语言三大功能分类，九个核心动词中属于数据控制语言（DCL）的是（  ）。",
    "options": [
      "CREATE、ALTER、DROP",
      "SELECT、INSERT、UPDATE、DELETE",
      "GRANT、REVOKE",
      "WHERE、GROUP BY、HAVING"
    ],
    "answer": 2,
    "explain": "SQL 九大核心动词分为：DDL（CREATE、ALTER、DROP）、DML（SELECT、INSERT、UPDATE、DELETE）、DCL（GRANT、REVOKE）。WHERE、GROUP BY、HAVING 是查询子句而非核心动词。",
    "source": "模拟卷 1｜Review R26 & R30 / 模块 04"
  },
  {
    "id": "dbm1_s09",
    "topic": "04",
    "diff": "medium",
    "type": "single",
    "stem": "某同学在 SC(Sno, Cno, Grade) 上执行查询：SELECT Sno, AVG(Grade) FROM SC WHERE Grade >= 60 GROUP BY Sno HAVING COUNT(*) >= 2 ORDER BY AVG(Grade) DESC; 在逻辑执行流水线中，最先执行与最后执行的子句分别是（  ）。",
    "options": [
      "SELECT 和 ORDER BY",
      "FROM 和 ORDER BY",
      "WHERE 和 HAVING",
      "FROM 和 SELECT"
    ],
    "answer": 1,
    "explain": "SQL 查询的真实逻辑执行顺序为：FROM / JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY，因此最先执行 FROM，最后执行 ORDER BY。",
    "source": "模拟卷 1｜模块 04 逻辑执行流水线"
  },
  {
    "id": "dbm1_s10",
    "topic": "04",
    "diff": "medium",
    "type": "single",
    "stem": "在 SQL 视图应用中，将原表 Student 垂直拆分为 SX(Sno, Sname, Sage) 与 SY(Sno, Ssex, Sdept) 后，再建同名连接视图 Student。这主要体现了视图五大作用中的哪一项？（  ）",
    "options": [
      "减少磁盘物理存储空间占用",
      "对重构数据库提供一定程度的逻辑独立性",
      "保证所有视图更新语句都一定能够成功写回基表",
      "自动在连接列上建立聚集索引以加速磁盘访问"
    ],
    "answer": 1,
    "explain": "Review R35–36 原例表明：通过创建与原表同名的连接视图，可保持用户的外模式接口不变，使原查询程序无需修改，从而为数据库重构提供一定程度的逻辑独立性（由于视图更新有条件限制，故为“一定程度”）。",
    "source": "模拟卷 1｜Review R35–36 / 模块 04"
  },
  {
    "id": "dbm1_s11",
    "topic": "05",
    "diff": "medium",
    "type": "single",
    "stem": "在强制存取控制（MAC）体系中，敏感度标记从高到低依次为 TS > S > C > P（公开）。若某主体的许可证级别为 C（秘密），则该主体对密级为 S（机密）的客体与密级为 P（公开）的客体分别具备何种操作权限？（  ）",
    "options": [
      "对 S 只读不写；对 P 只写不读",
      "对 S 只写不读；对 P 只读不写",
      "对 S 可读可写；对 P 不可读不可写",
      "对 S 不可读不可写；对 P 可读可写"
    ],
    "answer": 1,
    "explain": "牢记 MAC 的“下读上写”铁律：读要求主体级别 ≥ 客体密级，写要求主体级别 ≤ 客体密级。C < S 故对 S 只能向上写、不能偷读；C > P 故对 P 只能向下读、禁止向下写以防泄密。",
    "source": "模拟卷 1｜Review R47–48 / 模块 05"
  },
  {
    "id": "dbm1_s12",
    "topic": "06",
    "diff": "medium",
    "type": "single",
    "stem": "在建表定义 SC(Sno, Cno, Grade) 时，要求“当父表 Student 中删除某名学生时，自动将其在 SC 中的选课记录一并删除；当父表 Course 中仍有学生选修某门课时，拒绝删除该课程”。对应的外码违约子句应依次设置为（  ）。",
    "options": [
      "ON DELETE SET NULL 和 ON DELETE CASCADE",
      "ON DELETE CASCADE 和 ON DELETE NO ACTION",
      "ON DELETE NO ACTION 和 ON DELETE CASCADE",
      "ON UPDATE CASCADE 和 ON UPDATE RESTRICT"
    ],
    "answer": 1,
    "explain": "删父表学生时同步删除子表选课用 ON DELETE CASCADE；存在子表引用时拒绝删除父表课程用 ON DELETE NO ACTION（且 SC 中 Sno、Cno 为主码分量，禁用 SET NULL）。",
    "source": "模拟卷 1｜Review R6 / 模块 06"
  },
  {
    "id": "dbm1_s13",
    "topic": "07",
    "diff": "hard",
    "type": "single",
    "stem": "设有关系模式 STJ(S, T, J) 表示学生 S 选修教师 T 讲授的课程 J，满足语义：T → J，(S, J) → T，(S, T) → J。下列判断中完全正确的是（  ）。",
    "options": [
      "候选码只有 (S, J)，最高属于 2NF",
      "候选码为 (S, J) 和 (S, T)，全部属性都是主属性，因此属于 BCNF",
      "候选码为 (S, J) 和 (S, T)，属于 3NF 但不属于 BCNF",
      "因存在传递依赖，故连 2NF 都不满足"
    ],
    "answer": 2,
    "explain": "Review R51 必考原题：STJ 的候选码为 (S, J) 和 (S, T)，S、T、J 全为主属性（无非主属性），故必属于 3NF；但非平凡函数依赖 T → J 的左部 T 不是超码，因此不属于 BCNF。",
    "source": "模拟卷 1｜Review R51 / 模块 07"
  },
  {
    "id": "dbm1_s14",
    "topic": "08",
    "diff": "easy",
    "type": "single",
    "stem": "在数据库设计的六个阶段中，哪两个阶段的设计过程完全独立于具体选用的 DBMS 产品？（  ）",
    "options": [
      "需求分析与概念结构设计",
      "概念结构设计与逻辑结构设计",
      "逻辑结构设计与物理结构设计",
      "物理结构设计与数据库实施"
    ],
    "answer": 0,
    "explain": "Review R55 明确指出：需求分析与概念结构设计（产出全局 E-R 图）独立于任何具体 DBMS；从逻辑结构设计与物理结构设计开始则紧密依赖所选用的数据模型与 DBMS。",
    "source": "模拟卷 1｜Review R55 / 模块 08"
  },
  {
    "id": "dbm1_s15",
    "topic": "09",
    "diff": "medium",
    "type": "single",
    "stem": "事务 T1 读出某航班余票 A = 16，卖掉 1 张后写回 15；在 T1 写回之前，并发事务 T2 也读出同一旧值 A = 16，卖掉 3 张后写回 13，导致 T1 的售票结果被覆盖。这种并发异常属于（  ）。",
    "options": [
      "读脏数据（Dirty Read）",
      "不可重复读（Non-repeatable Read）",
      "丢失修改（Lost Modification）",
      "幻读（Phantom Read）"
    ],
    "answer": 2,
    "explain": "两个并发事务读入同一旧数据并分别修改，后提交者的写入覆盖了前者的修改结果，属于典型的“丢失修改（Lost Modification）”。",
    "source": "模拟卷 1｜Review R85 / 模块 09"
  },
  {
    "id": "dbm1_j01",
    "topic": "01",
    "diff": "easy",
    "type": "judge",
    "stem": "一个数据库系统的组成不仅包含数据库（DB）和数据库管理系统（DBMS），还包括应用程序、应用开发工具以及数据库管理员（DBA）。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 0,
    "explain": "正确！Review R3 明确列出 DBS 由数据库、DBMS（及其应用开发工具）、应用程序和数据库管理员（DBA）共同构成。",
    "source": "模拟卷 1｜Review R3 / 模块 01"
  },
  {
    "id": "dbm1_j02",
    "topic": "01",
    "diff": "medium",
    "type": "judge",
    "stem": "在三级模式结构中，一个外模式只能供一个特定应用程序独占使用，不能被多个应用程序共用。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 1,
    "explain": "错误！Review R12 结构图清晰展示“应用程序 A、B 共用外模式 1，应用程序 D、E 共用外模式 3”——同一外模式可以被多个应用程序共享。",
    "source": "模拟卷 1｜Review R12 / 模块 01"
  },
  {
    "id": "dbm1_j03",
    "topic": "02",
    "diff": "easy",
    "type": "judge",
    "stem": "在基本关系中，不同的属性列可以取自同一个域（例如“导师”列和“研究生”列都取自人员域），但必须赋予不同的属性名。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 0,
    "explain": "正确！Review R16 基本关系性质第②条明确说明不同列可源自同一域，但须分别命名以区分语义角色。",
    "source": "模拟卷 1｜Review R16 / 模块 02"
  },
  {
    "id": "dbm1_j04",
    "topic": "02",
    "diff": "medium",
    "type": "judge",
    "stem": "实体完整性要求基本关系的主码不仅取值唯一，而且当主码为多属性组合的联合主码时，主码中的任意一个属性分量都不得取空值（NULL）。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 0,
    "explain": "正确！若联合主码中某个分量为 NULL，就无法唯一标识元组，违背实体完整性规则。",
    "source": "模拟卷 1｜Review R6 / 模块 02"
  },
  {
    "id": "dbm1_j05",
    "topic": "02",
    "diff": "medium",
    "type": "judge",
    "stem": "如果某张学生表目前一条记录也没有（空表），那么该关系的关系模式也随之消失不存在。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 1,
    "explain": "错误！关系模式是静态的表结构定义（型），关系是某一时刻的元组集合（值）；空表只是当前值为空集，关系模式仍保存在数据字典中。",
    "source": "模拟卷 1｜模块 02 关系模式 vs 关系"
  },
  {
    "id": "dbm1_j06",
    "topic": "03",
    "diff": "medium",
    "type": "judge",
    "stem": "在关系代数中，差运算满足交换律，即对于任意并相容关系 R 与 S，恒有 R − S = S − R。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 1,
    "explain": "错误！R − S 是属于 R 但不属于 S 的元组集合，而 S − R 是属于 S 但不属于 R 的元组集合，一般并不相等（不满足交换律）。",
    "source": "模拟卷 1｜模块 03 传统集合运算"
  },
  {
    "id": "dbm1_j07",
    "topic": "03",
    "diff": "hard",
    "type": "judge",
    "stem": "若关系 R 与关系 S 没有任何同名公共属性，则 R 与 S 的自然连接（R ⋈ S）结果必定为空关系。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 1,
    "explain": "错误！当 R 与 S 不存在同名公共属性时，自然连接没有等值匹配限制，退化为广义笛卡尔积 R × S。",
    "source": "模拟卷 1｜模块 03 自然连接边界"
  },
  {
    "id": "dbm1_j08",
    "topic": "04",
    "diff": "easy",
    "type": "judge",
    "stem": "SQL 语言既可以作为自含式语言在交互终端（如 SSMS）中独立使用，也可以嵌入到 C、Java 等高级程序设计语言中，且两种方式采用同一种语法结构。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 0,
    "explain": "正确！Review R29 将此列为 SQL 的第 4 大核心特点：“以同一种语法结构提供两种使用方法”。",
    "source": "模拟卷 1｜Review R29 / 模块 04"
  },
  {
    "id": "dbm1_j09",
    "topic": "04",
    "diff": "medium",
    "type": "judge",
    "stem": "对已经包含重复值的属性列，仍然可以直接创建唯一值索引（UNIQUE INDEX），DBMS 会自动把重复行删除。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 1,
    "explain": "错误！Review R31 明确指出：不能在已经存在重复值的属性列上创建 UNIQUE 索引，系统会报错拒绝，不会替用户擅自删数据。",
    "source": "模拟卷 1｜Review R31 / 模块 04"
  },
  {
    "id": "dbm1_j10",
    "topic": "04",
    "diff": "medium",
    "type": "judge",
    "stem": "在 SQL 中，执行 DELETE FROM SC; 与执行 DROP TABLE SC; 效果相同，都会把 SC 表的结构定义从数据库中彻底删除。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 1,
    "explain": "错误！DELETE FROM SC 仅清空表中的所有元组数据，表的结构定义依然保留；DROP TABLE SC 才会连同表定义与数据一并撤销。",
    "source": "模拟卷 1｜模块 04 DDL vs DML"
  },
  {
    "id": "dbm1_j11",
    "topic": "05",
    "diff": "medium",
    "type": "judge",
    "stem": "DBMS 的存取控制子系统由“用户权限定义（登记于数据字典）”和“合法权限检查”两部分共同组成。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 0,
    "explain": "正确！Review R40 原文强调：用户权限定义机制与合法权限检查机制共同构成 DBMS 的存取控制子系统。",
    "source": "模拟卷 1｜Review R40 / 模块 05"
  },
  {
    "id": "dbm1_j12",
    "topic": "06",
    "diff": "hard",
    "type": "judge",
    "stem": "若列 Grade 定义了 CHECK (Grade BETWEEN 0 AND 100) 而未加 NOT NULL，则插入一条 Grade 为 NULL 的选课记录会被 CHECK 约束拒绝。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 1,
    "explain": "错误！在 SQL 三值逻辑中，NULL BETWEEN 0 AND 100 求值为 UNKNOWN，而 CHECK 约束仅拒绝明确为 FALSE 的行，因此会放行 NULL。要禁空必须显式添加 NOT NULL。",
    "source": "模拟卷 1｜模块 06 CHECK 陷阱"
  },
  {
    "id": "dbm1_j13",
    "topic": "07",
    "diff": "medium",
    "type": "judge",
    "stem": "如果一个关系模式的所有候选码都只由单个属性构成，则该关系模式必然至少满足第二范式（2NF）。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 0,
    "explain": "正确！部分函数依赖要求非主属性依赖于候选码的“非空真子集”，单属性候选码不存在非空真子集，故必然无部分依赖，至少满足 2NF。",
    "source": "模拟卷 1｜模块 07 范式判定"
  },
  {
    "id": "dbm1_j14",
    "topic": "08",
    "diff": "medium",
    "type": "judge",
    "stem": "在合并多个分 E-R 图时，“采购部用克（g）记录零件重量，仓库部用千克（kg）记录零件重量”属于命名冲突中的异名同义。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 1,
    "explain": "错误！Review R59 明确规定：计量单位不一致属于“属性冲突”中的“属性取值单位冲突”，而非命名冲突。",
    "source": "模拟卷 1｜Review R59 / 模块 08"
  },
  {
    "id": "dbm1_j15",
    "topic": "09",
    "diff": "easy",
    "type": "judge",
    "stem": "在锁的 3 × 3 相容矩阵中，当事务 T1 已对数据对象 A 加了共享锁（S 锁）时，事务 T2 可以继续对 A 加共享锁（S 锁），但不能加排它锁（X 锁）。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 0,
    "explain": "正确！Review R89–90 指出：S 锁与 S 锁相容（Y），S 锁与 X 锁不相容（N），X 锁与任何锁都不相容。",
    "source": "模拟卷 1｜Review R89–90 / 模块 09"
  },
  {
    "id": "dbm1_ra01",
    "topic": "03",
    "diff": "easy",
    "type": "ra",
    "stem": "已知教学数据库：Student(Sno, Sname, Ssex, Sage, Sdept)、Course(Cno, Cname, Cpno, Ccredit)、SC(Sno, Cno, Grade)。写出关系代数表达式：查询计算机系（CS）中年龄大于 19 岁的学生学号与姓名。",
    "modelAnswer": "π_{Sno, Sname}(σ_{Sdept = 'CS' ∧ Sage > 19}(Student))",
    "keywords": [
      "σ_{Sdept='CS' ∧ Sage>19}",
      "π_{Sno, Sname}",
      "先选择后投影"
    ],
    "explain": "单表复合条件查询：用逻辑与 ∧ 连接两个筛选条件，先对 Student 执行选择 σ 过滤行，再执行投影 π 输出学号与姓名两列。",
    "source": "模拟卷 1｜Review R20–21 / 模块 03"
  },
  {
    "id": "dbm1_ra02",
    "topic": "03",
    "diff": "medium",
    "type": "ra",
    "stem": "已知 Student(Sno, Sname, Ssex, Sage, Sdept)、Course(Cno, Cname, Cpno, Ccredit)、SC(Sno, Cno, Grade)。写出查询优化（选择/投影下推）后的关系代数表达式：查询选修了课程名为 'Database' 的学生学号、姓名与成绩。",
    "modelAnswer": "π_{Sno, Sname, Grade}(π_{Cno}(σ_{Cname = 'Database'}(Course)) ⋈ SC ⋈ π_{Sno, Sname}(Student))",
    "keywords": [
      "σ_{Cname='Database'}(Course)",
      "⋈ SC",
      "π_{Sno, Sname}(Student)",
      "π_{Sno, Sname, Grade}"
    ],
    "explain": "先在 Course 中下推选择 Cname='Database' 并投影出 Cno，再与 SC 自然连接取得学号和成绩，最后与仅保留 (Sno, Sname) 的 Student 连接并投影出目标三列。",
    "source": "模拟卷 1｜Review R22 / 模块 03"
  },
  {
    "id": "dbm1_ra03",
    "topic": "03",
    "diff": "medium",
    "type": "ra",
    "stem": "已知 Student(Sno, Sname, Sdept)、SC(Sno, Cno, Grade)。写出关系代数表达式：查询选修了 1 号课程但【没有】选修 3 号课程的学生学号。",
    "modelAnswer": "π_{Sno}(σ_{Cno = '1'}(SC)) − π_{Sno}(σ_{Cno = '3'}(SC))",
    "keywords": [
      "π_{Sno}(σ_{Cno='1'}(SC))",
      "集合差 −",
      "π_{Sno}(σ_{Cno='3'}(SC))"
    ],
    "explain": "先求选修 1 号课的学号集合，再减去选修 3 号课的学号集合。严禁写成 σ_{Cno='1' ∧ Cno≠'3'}(SC)，因为那样会把同时选 1、3 号课的学生在 1 号课那一行误留下来。",
    "source": "模拟卷 1｜模块 03 集合差"
  },
  {
    "id": "dbm1_ra04",
    "topic": "03",
    "diff": "medium",
    "type": "ra",
    "stem": "已知 Course(Cno, Cname, Cpno, Ccredit)。写出关系代数表达式：查询每门课程的课程号及其“间接先行课号”（即直接先行课的直接先行课，提示：使用改名运算 ρ）。",
    "modelAnswer": "π_{C1.Cno, C2.Cpno}(σ_{C1.Cpno = C2.Cno}(ρ_{C1}(Course) × ρ_{C2}(Course)))",
    "keywords": [
      "ρ_{C1}(Course) 与 ρ_{C2}(Course)",
      "C1.Cpno = C2.Cno",
      "π_{C1.Cno, C2.Cpno}"
    ],
    "explain": "将 Course 改名为两份副本 C1（当前课）与 C2（直接先行课），通过条件 C1.Cpno = C2.Cno 搭起两跳桥梁，投影出当前课号 C1.Cno 与间接先行课号 C2.Cpno。",
    "source": "模拟卷 1｜模块 03 自身连接"
  },
  {
    "id": "dbm1_ra05",
    "topic": "03",
    "diff": "hard",
    "type": "ra",
    "stem": "已知 Student(Sno, Sname)、Course(Cno, Cname, Ccredit)、SC(Sno, Cno, Grade)。写出关系代数表达式：查询选修了【所有 4 学分课程】的学生学号和姓名。",
    "modelAnswer": "π_{Sno, Sname}((π_{Sno, Cno}(SC) ÷ π_{Cno}(σ_{Ccredit = 4}(Course))) ⋈ Student)",
    "keywords": [
      "π_{Sno, Cno}(SC) 去 Grade",
      "÷ 除法",
      "π_{Cno}(σ_{Ccredit=4}(Course))",
      "⋈ Student"
    ],
    "explain": "条件除法三步：① 被除数必须先投影去掉无关列 Grade，仅留 (Sno, Cno)；② 除数先筛 Ccredit=4 再投影 Cno；③ 商表仅含合格学号 Sno，再与 Student 自然连接补回姓名 Sname。",
    "source": "模拟卷 1｜模块 03 条件除法"
  },
  {
    "id": "dbm1_sql01",
    "topic": "04",
    "diff": "easy",
    "type": "sql",
    "stem": "已知 Student(Sno, Sname, Ssex, Sage, Sdept)、Course(Cno, Cname, Cpno, Ccredit)、SC(Sno, Cno, Grade)。编写 SQL：查询选修了 2 号课程或 3 号课程、且成绩在 80～95 分之间（含边界）的选课记录，按课程号升序、成绩降序输出。",
    "modelAnswer": "SELECT Sno, Cno, Grade\nFROM SC\nWHERE Cno IN ('2', '3') AND Grade BETWEEN 80 AND 95\nORDER BY Cno ASC, Grade DESC;",
    "keywords": [
      "Cno IN ('2', '3')",
      "Grade BETWEEN 80 AND 95",
      "ORDER BY Cno ASC, Grade DESC"
    ],
    "explain": "IN 匹配多门课（若用 OR 必须加括号防止与 AND 优先级错乱），BETWEEN 为闭区间含 80 和 95，降序 DESC 必须显式写出。",
    "source": "模拟卷 1｜模块 04 单表查询"
  },
  {
    "id": "dbm1_sql02",
    "topic": "04",
    "diff": "medium",
    "type": "sql",
    "stem": "已知 Student(Sno, Sname, Sdept)、SC(Sno, Cno, Grade)。编写 SQL：统计全校每一位学生（包含尚未选课的学生）选修且成绩 >= 60 分的及格课程门数，输出学号、姓名与及格门数（别名 pass_cnt）。",
    "modelAnswer": "SELECT s.Sno, s.Sname, COUNT(x.Cno) AS pass_cnt\nFROM Student s\nLEFT OUTER JOIN SC x ON s.Sno = x.Sno AND x.Grade >= 60\nGROUP BY s.Sno, s.Sname;",
    "keywords": [
      "LEFT OUTER JOIN",
      "x.Grade >= 60 放 ON",
      "COUNT(x.Cno)",
      "GROUP BY s.Sno, s.Sname"
    ],
    "explain": "左外连接必防两大坑：① 右表筛选条件 x.Grade >= 60 必须放 ON（放 WHERE 会把零选课与零及格学生全部滤掉）；② 计数必须用 COUNT(x.Cno) 跳过 NULL，写 COUNT(*) 会把 0 门错数成 1 门。",
    "source": "模拟卷 1｜模块 04 LEFT JOIN"
  },
  {
    "id": "dbm1_sql03",
    "topic": "04",
    "diff": "medium",
    "type": "sql",
    "stem": "已知 Student(Sno, Sname, Sage, Sdept)。编写 SQL：查询非信息系（IS）中，年龄小于信息系【所有】学生的学生学号、姓名和年龄（要求用 ALL 谓词实现）。",
    "modelAnswer": "SELECT Sno, Sname, Sage\nFROM Student\nWHERE Sdept <> 'IS'\n  AND Sage < ALL (\n    SELECT Sage FROM Student WHERE Sdept = 'IS'\n  );",
    "keywords": [
      "Sdept <> 'IS'",
      "Sage < ALL",
      "子查询 WHERE Sdept = 'IS'"
    ],
    "explain": "< ALL 表示必须小于子查询返回的每一个值（非空且无 NULL 时等价于 < MIN(Sage)）；切记在外层加上 Sdept <> 'IS' 排除信息系学生本身。",
    "source": "模拟卷 1｜模块 04 ANY/ALL 子查询"
  },
  {
    "id": "dbm1_sql04",
    "topic": "04",
    "diff": "hard",
    "type": "sql",
    "stem": "已知 Student(Sno, Sname)、SC(Sno, Cno, Grade)。编写 SQL：用双重 NOT EXISTS 查询至少选修了学号为 '95002' 的学生所选全部课程的【其他】学生学号和姓名。",
    "modelAnswer": "SELECT s.Sno, s.Sname\nFROM Student s\nWHERE s.Sno <> '95002'\n  AND NOT EXISTS (\n    SELECT 1 FROM SC b\n    WHERE b.Sno = '95002'\n      AND NOT EXISTS (\n        SELECT 1 FROM SC c\n        WHERE c.Sno = s.Sno AND c.Cno = b.Cno\n      )\n  );",
    "keywords": [
      "s.Sno <> '95002'",
      "双重 NOT EXISTS",
      "b.Sno = '95002'",
      "c.Sno = s.Sno AND c.Cno = b.Cno"
    ],
    "explain": "语义翻译为“在非 95002 的学生中，找不到哪怕一门 95002 选过的课 b，是该学生 s 在 SC 中没选过的”。不要漏掉题干要求的“其他学生”（s.Sno <> '95002'）。",
    "source": "模拟卷 1｜模块 04 双重 NOT EXISTS"
  },
  {
    "id": "dbm1_sql05",
    "topic": "04",
    "diff": "medium",
    "type": "sql",
    "stem": "已知学生表已垂直拆分为 SX(Sno, Sname, Sage) 与 SY(Sno, Ssex, Sdept)。编写 SQL：① 创建重建后的视图 Student(Sno, Sname, Ssex, Sage, Sdept) 以保持逻辑独立性；② 将该视图的查询权限授予全体用户。",
    "modelAnswer": "CREATE VIEW Student(Sno, Sname, Ssex, Sage, Sdept) AS\nSELECT SX.Sno, SX.Sname, SY.Ssex, SX.Sage, SY.Sdept\nFROM SX JOIN SY ON SX.Sno = SY.Sno;\n\nGRANT SELECT ON TABLE Student TO PUBLIC;",
    "keywords": [
      "CREATE VIEW Student(Sno, Sname, Ssex, Sage, Sdept)",
      "SX.Sno = SY.Sno",
      "GRANT SELECT",
      "TO PUBLIC（不加引号）"
    ],
    "explain": "结合 Review R35 垂直分解视图原题与 R43 授权语句：注意多表连接视图需消解重名列 Sno，PUBLIC 是代表全体用户的关键字，严禁加单引号。",
    "source": "模拟卷 1｜Review R35 & R43"
  },
  {
    "id": "dbm1_sh01",
    "topic": "01",
    "diff": "medium",
    "type": "short",
    "stem": "请从“数据组织、冗余度、数据共享、数据独立性、管理机制”五个维度，比较数据管理技术发展三个阶段（人工管理、文件系统、数据库系统）的主要差异。",
    "modelAnswer": "1. 数据组织：人工管理阶段数据无结构且不长期保存；文件系统阶段记录内有结构但文件间整体无结构；数据库系统阶段实现面向全组织的【整体数据结构化】（本质区别）。\n2. 冗余度：人工管理冗余极大；文件系统以应用为单位存文件，冗余大且易不一致；数据库系统冗余度低、易扩充。\n3. 数据共享：人工管理不共享；文件系统共享性差；数据库系统面向多用户与多应用，共享性高。\n4. 数据独立性：人工管理程序与数据完全绑定、独立性极差；文件系统物理/逻辑独立性差，改文件结构需改程序；数据库系统通过三级模式两级映像提供高度的物理独立性与逻辑独立性。\n5. 管理机制：人工管理无专门软件；文件系统依靠操作系统文件系统管理；数据库系统由专门的 DBMS 统一管理和控制（安全性、完整性、并发控制与恢复）。",
    "keywords": [
      "整体数据结构化",
      "冗余度低",
      "共享性高",
      "物理与逻辑独立性高",
      "DBMS 统一管理控制"
    ],
    "explain": "本题紧扣 Review R4 蓝色重点框“Compare the three stages of data management in terms of data organization, redundancy, sharing, independence, and management mechanisms”，按 5 个维度逐条对比即可拿满分。",
    "source": "模拟卷 1｜Review R4 重点原题"
  },
  {
    "id": "dbm1_sh02",
    "topic": "09",
    "diff": "medium",
    "type": "short",
    "stem": "什么是数据库事务？请分别简述 ACID 四大特性的含义，并说明并发操作可能引发哪三类数据不一致以及产生这些不一致的根本原因。",
    "modelAnswer": "1. 事务定义：事务是用户定义的一个数据库操作序列，这些操作要么全做，要么全不做，是一个不可分割的工作单位，也是数据库恢复和并发控制的基本单位。\n2. ACID 四特性：\n• 原子性（Atomicity）：事务内所有操作要么全部执行，要么全部不执行；\n• 一致性（Consistency）：事务执行必须使数据库从一个一致状态变迁到另一个一致状态；\n• 隔离性（Isolation）：一个事务的执行不能被其他并发事务干扰，内部操作及中间数据对其他事务隔离；\n• 持续性（Durability）：事务一旦提交（COMMIT），其对数据库的修改就是永久性的，后续故障不会影响其结果。\n3. 三类并发不一致：丢失修改、不可重复读、读“脏”数据。\n4. 根本原因：并发操作破坏了事务的【隔离性】，需要通过并发控制（主要技术是封锁）对并发操作进行正确调度。",
    "keywords": [
      "不可分割工作单位",
      "原子性/一致性/隔离性/持续性",
      "丢失修改/不可重复读/读脏数据",
      "破坏事务隔离性"
    ],
    "explain": "完整对应 Review R78–86，注意把“破坏事务隔离性”这一根本原因明确点出。",
    "source": "模拟卷 1｜Review R78–86"
  },
  {
    "id": "dbm1_ds01",
    "topic": "08",
    "diff": "hard",
    "type": "design",
    "stem": "【制造厂仓储与车间领料系统】某制造工厂下设多个仓库和多个车间：\n1. 仓库具有属性：仓库号（Wno）、地址（Address）、容量（Capacity）；\n2. 职工具有属性：职工号（Eno）、姓名（Ename）、工种（Job）；每个仓库有多名职工工作，每名职工只在一个仓库工作，且每个仓库设 1 名仓库主任（由职工担任，每名职工最多担任 1 个仓库的主任）；\n3. 零件具有属性：零件号（Pno）、零件名（Pname）、重量（Weight）；每个仓库可存放多种零件，每种零件可存放在多个仓库，需记录库存数量（StockQty）；\n4. 车间具有属性：车间号（ShopNo）、车间名（ShopName）；各车间可从不同仓库领取多种零件，需记录每次领料的领料日期（IssueDate）与领料数量（TakeQty）。\n要求：① 说明各实体之间的联系类型（基数）及联系属性；② 按 6 条转换准则转换为关系模式，用下划线标出主码，并逐表注明外码及唯一约束。",
    "modelAnswer": "① 实体联系与基数分析：\n• 仓库—职工存在两种联系：“工作”（1:n，1 仓库对多职工）；“负责/主任”（1:1，1 仓库对 1 主任职工）。\n• 仓库—零件：“存放”（m:n），联系属性为库存数量 StockQty。\n• 车间—仓库—零件：“领料”（三元联系 m:n:p），联系属性为领料日期 IssueDate、领料数量 TakeQty（同一车间在不同日期可多次从同一仓库领同一零件，故将 IssueDate 纳入主码）。\n\n② 转换后的关系模式（推荐 6 表方案）：\n• 仓库 Warehouse(<u>Wno</u>, Address, Capacity, ManagerEno)\n  — 外码：ManagerEno → Employee(Eno)，并加 UNIQUE 约束以保证 1:1。\n• 职工 Employee(<u>Eno</u>, Ename, Job, Wno)\n  — 外码：Wno → Warehouse(Wno)（1:n 工作联系并入 n 端职工表）。\n• 零件 Part(<u>Pno</u>, Pname, Weight)\n• 车间 Workshop(<u>ShopNo</u>, ShopName)\n• 库存 Storage(<u>Wno, Pno</u>, StockQty)\n  — 联合主码：(Wno, Pno)；外码：Wno → Warehouse(Wno)，Pno → Part(Pno)。\n• 领料 MaterialIssue(<u>ShopNo, Wno, Pno, IssueDate</u>, TakeQty)\n  — 联合主码：(ShopNo, Wno, Pno, IssueDate)；外码：ShopNo → Workshop(ShopNo)，Wno → Warehouse(Wno)，Pno → Part(Pno)。",
    "keywords": [
      "1:1 加 UNIQUE",
      "1:n 并入 n 端 Employee",
      "Storage(Wno, Pno, StockQty)",
      "三元领料独立建表",
      "主码下划线与外码参照"
    ],
    "explain": "在 Review R74–76 工厂仓库原题基础上综合考查 6 条准则中的 1:1（加 UNIQUE）、1:n（并入 n 端，若独立建表 Work 则主码只能是 Eno）、m:n（库存数量挂在 Storage）以及三元联系（不可拆成二元表）。",
    "source": "模拟卷 1｜Review R65–76 综合深化"
  },
  {
    "id": "dbm2_s01",
    "topic": "01",
    "diff": "easy",
    "type": "single",
    "stem": "下列关于数据模型分类层次关系的叙述中，完全正确的是（  ）。",
    "options": [
      "概念模型、层次模型、关系模型三者是并列关系",
      "E-R 模型属于逻辑数据模型，关系模型属于物理数据模型",
      "层次模型、网状模型、关系模型均隶属于逻辑数据模型之下",
      "数据结构、数据操作、完整性约束是三大独立的数据模型流派"
    ],
    "answer": 2,
    "explain": "按抽象层次分为概念模型（典型代表 E-R 模型）、逻辑模型和物理模型；层次、网状、关系模型都是逻辑模型之下的并列子类别；三要素是剖析任意逻辑模型的三个正交维度。",
    "source": "模拟卷 2｜模块 00 & 01"
  },
  {
    "id": "dbm2_s02",
    "topic": "01",
    "diff": "medium",
    "type": "single",
    "stem": "在数据库的“三个世界”抽象与三级模式对应关系中，直接面向全体数据、描述数据库全局逻辑结构和特征的是（  ）。",
    "options": [
      "外模式（子模式）",
      "模式（逻辑模式）",
      "内模式（存储模式）",
      "视图模式"
    ],
    "answer": 1,
    "explain": "Review R8 明确定义：Schema（模式）描述全体数据的全局逻辑结构，全库唯一；External schema（外模式）描述局部逻辑结构，可有多个；Internal schema（内模式）描述物理存储结构，全库唯一。",
    "source": "模拟卷 2｜Review R8 / 模块 01"
  },
  {
    "id": "dbm2_s03",
    "topic": "02",
    "diff": "medium",
    "type": "single",
    "stem": "设关系 R(A, B, C, D) 存在两个候选码 {A} 与 {B, C}，数据库设计时选定 {A} 作为主码，则下列关于属性 B、C、D 的分类正确的是（  ）。",
    "options": [
      "只有 A 是主属性，B、C、D 均为非主属性",
      "A、B、C 都是主属性，只有 D 是非主属性",
      "A、B 都是外码，C、D 是主属性",
      "所有属性都是非主属性"
    ],
    "answer": 1,
    "explain": "包含在任意一个候选码中的属性都是主属性！尽管 {B, C} 未被选作主码，但 B 和 C 仍属于主属性；只有不出现在任何候选码中的 D 才是非主属性。",
    "source": "模拟卷 2｜模块 02 码体系"
  },
  {
    "id": "dbm2_s04",
    "topic": "02",
    "diff": "medium",
    "type": "single",
    "stem": "在课程表 Course(Cno, Cname, Cpno, Ccredit) 中，先行课号 Cpno 是参照本表主码 Cno 的外码。向表中插入一条无先行课的基础课元组 ('2', 'Mathematics', NULL, 2)，其合法性判断为（  ）。",
    "options": [
      "违反实体完整性，拒绝插入",
      "违反参照完整性，因为外码绝不能取空值",
      "完全合法，因 Cpno 不是主码分量，允许取 NULL",
      "违反用户定义完整性，必须把 Cpno 设为 '0'"
    ],
    "answer": 2,
    "explain": "Review R6 参照完整性定义明确指出：外码取值要么为空（NULL），要么等于被参照表某个元组的主码值。Cpno 不是主码分量，故取 NULL 完全合法。",
    "source": "模拟卷 2｜Review R6 & R21 / 模块 02"
  },
  {
    "id": "dbm2_s05",
    "topic": "03",
    "diff": "medium",
    "type": "single",
    "stem": "已知关系 R(A, B, C) 有 5 行，关系 S(A, B, C) 有 4 行，且两表有 2 行完全相同的公共元组。则 R ∪ S、R ∩ S、R − S 的行数依次为（  ）。",
    "options": [
      "9、2、3",
      "7、2、3",
      "7、2、2",
      "9、4、1"
    ],
    "answer": 1,
    "explain": "关系作为集合自动去重：|R ∪ S| = 5 + 4 − 2 = 7；|R ∩ S| = 2；|R − S| = 5 − 2 = 3。",
    "source": "模拟卷 2｜模块 03 集合运算"
  },
  {
    "id": "dbm2_s06",
    "topic": "03",
    "diff": "hard",
    "type": "single",
    "stem": "某同学想用关系代数查询“选修了全校全部课程的学生学号”，直接写成 SC ÷ π_{Cno}(Course)（未先投影去掉 SC 中的 Grade 列），在每位学生各门课成绩互不相同的情况下，该表达式实际会返回什么结果？（  ）",
    "options": [
      "正确返回选修了全部课程的学生学号",
      "返回空集（按 (Sno, Grade) 分组求象集，每个组合只含 1 门课，无法覆盖全部课程）",
      "返回全校所有学生的学号和最高分",
      "返回至少选修了 1 门课程的学生学号"
    ],
    "answer": 1,
    "explain": "除法前未去掉无关列 Grade 时，X 变成 (Sno, Grade)，系统会把同一学生的不同分数当成不同对象分别求象集，极难覆盖全部课程，几乎必得空集。正确写法必须先写 π_{Sno, Cno}(SC)。",
    "source": "模拟卷 2｜模块 03 除法去无关列陷阱"
  },
  {
    "id": "dbm2_s07",
    "topic": "04",
    "diff": "easy",
    "type": "single",
    "stem": "在 SQL 发展史上，1992 年发布的、也是本课程重点学习的标准版本是（  ）。",
    "options": [
      "SQL/86",
      "SQL/89",
      "SQL/92（SQL_2）",
      "SQL:2011"
    ],
    "answer": 2,
    "explain": "Review R24 红线重点标注：1992 年发布的 SQL/92（SQL_2）标准是本课程学习的核心标准。",
    "source": "模拟卷 2｜Review R24 / 模块 04"
  },
  {
    "id": "dbm2_s08",
    "topic": "04",
    "diff": "medium",
    "type": "single",
    "stem": "在 SQL 三值逻辑中，表达式 5 NOT IN (2, 4, NULL) 的求值结果以及将其置于 WHERE 子句中的筛选效果分别是（  ）。",
    "options": [
      "TRUE；返回该行",
      "FALSE；过滤该行",
      "UNKNOWN；过滤该行（不返回）",
      "语法报错；无法执行"
    ],
    "answer": 2,
    "explain": "5 NOT IN (2, 4, NULL) 等价于 5<>2 AND 5<>4 AND 5<>NULL，即 TRUE AND TRUE AND UNKNOWN = UNKNOWN；WHERE 子句只放行求值为 TRUE 的行，因此会被过滤掉。",
    "source": "模拟卷 2｜模块 04 NULL 三值逻辑"
  },
  {
    "id": "dbm2_s09",
    "topic": "04",
    "diff": "medium",
    "type": "single",
    "stem": "关于聚集索引（Clustered Index）的适用范围，下列说法最符合老师复习课件要求的是（  ）。",
    "options": [
      "适用于频繁进行大量增删行操作且经常修改变长列的基本表",
      "适用于很少对基本表做增删操作且变长列很少被修改的场景",
      "可以在同一张基本表上同时建立 2 个聚集索引以加速不同维度的查询",
      "聚集索引中索引项顺序与物理存储顺序无关，全靠指针回表"
    ],
    "answer": 1,
    "explain": "Review R32–33 重点：聚集索引要求物理存储顺序与索引项顺序一致，每表最多 1 个，适用于很少增删表记录且变长列很少修改的场景。",
    "source": "模拟卷 2｜Review R32–33 / 模块 04"
  },
  {
    "id": "dbm2_s10",
    "topic": "05",
    "diff": "medium",
    "type": "single",
    "stem": "按照 TCSEC / TDI 计算机系统安全评价标准，开始要求具备“审计能力”以及开始引入“强制存取控制（MAC）”的安全级别分别是（  ）。",
    "options": [
      "C1 和 C2",
      "C2 和 B1",
      "B1 和 B2",
      "C2 和 A1"
    ],
    "answer": 1,
    "explain": "TCSEC / TDI 两个核心分水岭：C2 级（受控存取保护）开始要求具备可配置的审计能力；B1 级（标记安全保护）开始引入强制存取控制 MAC（密级标记）。",
    "source": "模拟卷 2｜模块 05 安全评价标准"
  },
  {
    "id": "dbm2_s11",
    "topic": "05",
    "diff": "hard",
    "type": "single",
    "stem": "设授权链为 DBA → U5（WITH GRANT OPTION）→ U6（WITH GRANT OPTION）→ U7（无转授权），且 DBA 另外单独授予过 U6 不带转授权的同项使用权。现 DBA 执行 REVOKE ... FROM U5 CASCADE; 后，谁还保留该权限？（  ）",
    "options": [
      "U5、U6、U7 全部失去权限",
      "只有 U6 保留使用权，U5 与 U7 均失去权限",
      "U6 和 U7 均保留使用权，仅 U5 失去权限",
      "因 U5 已转授给 U6，CASCADE 命令会报错并拒绝收回"
    ],
    "answer": 1,
    "explain": "DBA 给 U6 的独立授权保住了 U6 的使用权；但该独立授权不带 WITH GRANT OPTION，U6 失去了向 U7 转授的依据，因此 U7 顺链失去权限，仅 U6 保留使用权。",
    "source": "模拟卷 2｜Review R43–44 / 模块 05"
  },
  {
    "id": "dbm2_s12",
    "topic": "06",
    "diff": "medium",
    "type": "single",
    "stem": "若要确保“每门课程的选课总人数不得超过 60 人”，下列哪种 SQL 完整性机制最适合以声明式方式跨行检查该全局约束？（  ）",
    "options": [
      "列级 CHECK 约束",
      "NOT NULL 约束",
      "全局断言（CREATE ASSERTION）",
      "UNIQUE 约束"
    ],
    "answer": 2,
    "explain": "CHECK 仅限单表当前行判断，无法跨行聚合 COUNT(*)；断言 CREATE ASSERTION CHECK (60 >= ALL (SELECT COUNT(*) FROM SC GROUP BY Cno)) 专用于跨行、跨表的全局声明式约束。",
    "source": "模拟卷 2｜模块 06 断言"
  },
  {
    "id": "dbm2_s13",
    "topic": "07",
    "diff": "medium",
    "type": "single",
    "stem": "在关系模式 S-L-C(Sno, Cno, Sdept, Sloc, Grade) 中（主码为 (Sno, Cno)，存在 Sno → Sdept、Sdept → Sloc），如果尚未有学生选修新设立的人工智能系（AI），就无法将该系的办公楼信息录入表中。这属于哪类设计异常？（  ）",
    "options": [
      "更新异常",
      "插入异常",
      "删除异常",
      "丢失修改"
    ],
    "answer": 1,
    "explain": "Review R52 定义：一个本应独立存在的事实（新设院系及其办公楼）因缺乏另一事实（主码 Sno、Cno 为空）而无法录入，称为“插入异常（Insertion anomaly）”。",
    "source": "模拟卷 2｜Review R52 / 模块 07"
  },
  {
    "id": "dbm2_s14",
    "topic": "08",
    "diff": "medium",
    "type": "single",
    "stem": "在将分 E-R 图合并为初步 E-R 图时，“同一实体在不同局部视图中包含的属性不完全相同，或属性排列顺序不一致”，按冲突分类属于（  ），其标准解决策略是（  ）。",
    "options": [
      "属性冲突；协商统一计量单位",
      "命名冲突；统一更改属性名",
      "结构冲突；取各分 E-R 图中该实体属性的并集并适当调整顺序",
      "结构冲突；仅保留各局部视图属性的交集"
    ],
    "answer": 2,
    "explain": "Review R62 原文：同一实体在不同局部视图中属性组成或顺序不同属于“结构冲突”第 2 种，解法是取各分 E-R 图属性集的并集并合理调整次序。",
    "source": "模拟卷 2｜Review R62 / 模块 08"
  },
  {
    "id": "dbm2_s15",
    "topic": "09",
    "diff": "medium",
    "type": "single",
    "stem": "在数据库运行维护与恢复技术中，为确保即使发生系统断电崩溃也能可靠撤销未提交事务的修改，登记日志文件必须遵循的 WAL（预写日志）原则是（  ）。",
    "options": [
      "先将修改后的脏数据页写入磁盘，再将日志记录写入日志文件",
      "必须先将修改对应的日志记录写入稳定日志文件，后将修改写入数据库",
      "仅在事务执行 COMMIT 之后才一次性补写日志",
      "只需记录修改后的新值，不必记录修改前的旧值"
    ],
    "answer": 1,
    "explain": "WAL（Write-Ahead Logging）原则要求“先写日志，后写数据库”；否则若脏页先落盘、日志未落盘就断电，重启时没有旧值日志将无法执行 UNDO 撤销。",
    "source": "模拟卷 2｜模块 09 日志恢复"
  },
  {
    "id": "dbm2_j01",
    "topic": "01",
    "diff": "easy",
    "type": "judge",
    "stem": "数据模型通常由数据结构、数据操作和数据的完整性约束条件三要素构成，其中数据操作刻画系统的动态特征。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 0,
    "explain": "正确！数据结构描述系统的静态特征，数据操作描述动态特征，完整性约束保证数据的正确性与相容性。",
    "source": "模拟卷 2｜模块 01"
  },
  {
    "id": "dbm2_j02",
    "topic": "01",
    "diff": "medium",
    "type": "judge",
    "stem": "在数据库三级模式结构中，模式 / 内模式映像在数据库中是唯一的，通常包含在模式描述之中。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 0,
    "explain": "正确！Review R10 原文指出：模式和内模式各只有 1 个，因此模式 / 内模式映像是唯一的，定义通常包含在模式描述中。",
    "source": "模拟卷 2｜Review R10 / 模块 01"
  },
  {
    "id": "dbm2_j03",
    "topic": "02",
    "diff": "easy",
    "type": "judge",
    "stem": "基本关系的性质规定“任意两个元组的候选码不能取相同的值”，这意味着一张基本表最多只能有一个候选码。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 1,
    "explain": "错误！一张表可以拥有多个候选码（例如学号和身份证号），该性质指同一组候选码在不同元组上的取值不能重复。",
    "source": "模拟卷 2｜Review R17 / 模块 02"
  },
  {
    "id": "dbm2_j04",
    "topic": "02",
    "diff": "medium",
    "type": "judge",
    "stem": "若学生表 Student 中某名学生尚未选修任何课程（在选课表 SC 中无对应记录），则说明该数据库违反了参照完整性。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 1,
    "explain": "错误！参照方向相反：SC 参照 Student，允许父表 Student 中存在未被子表 SC 引用的元组；只有 SC 出现 Student 中不存在的学号才违背参照完整性。",
    "source": "模拟卷 2｜Review R6 / 模块 02"
  },
  {
    "id": "dbm2_j05",
    "topic": "03",
    "diff": "medium",
    "type": "judge",
    "stem": "关系代数中，广义笛卡尔积 R × S 要求关系 R 和关系 S 必须具有相同的列数且对应列来自相同的域。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 1,
    "explain": "错误！只有并（∪）、差（−）、交（∩）要求并相容；广义笛卡尔积对两个关系的列数和域没有任何限制。",
    "source": "模拟卷 2｜模块 03"
  },
  {
    "id": "dbm2_j06",
    "topic": "04",
    "diff": "easy",
    "type": "judge",
    "stem": "SQL 语言采用面向集合的操作方式，不仅查询结果可以是元组的集合，而且插入、删除和修改操作的对象也可以是元组的集合。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 0,
    "explain": "正确！Review R28 原文明确指出：SQL 的查询结果及增删改操作对象均可为元组集合。",
    "source": "模拟卷 2｜Review R28 / 模块 04"
  },
  {
    "id": "dbm2_j07",
    "topic": "04",
    "diff": "medium",
    "type": "judge",
    "stem": "在复合索引 ix_sc ON SC(Cno ASC, Grade DESC) 上，仅以 WHERE Grade = 90 作为筛选条件（不涉及 Cno）同样遵循最左前缀原则、能够高效命中该索引。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 1,
    "explain": "错误！最左前缀原则要求查询条件从复合索引最左侧列（Cno）开始匹配；跳过 Cno 单独按 Grade 查询通常无法利用该复合索引。",
    "source": "模拟卷 2｜模块 04 复合索引最左前缀"
  },
  {
    "id": "dbm2_j08",
    "topic": "04",
    "diff": "medium",
    "type": "judge",
    "stem": "视图可以彻底保证数据的逻辑独立性，即使底层基表结构发生任意拆分，应用程序中对视图的插入、删除和修改语句也绝不需要改动。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 1,
    "explain": "错误！Review R36 特别强调红字：视图只能在“一定程度上（to a certain extent）”提供逻辑独立性，因为视图更新是有条件的，涉及修改数据的语句仍可能受底层表结构变更影响。",
    "source": "模拟卷 2｜Review R36 / 模块 04"
  },
  {
    "id": "dbm2_j09",
    "topic": "04",
    "diff": "medium",
    "type": "judge",
    "stem": "在 SQL 中，对分组统计视图 S_G(Sno, Gavg) 执行 UPDATE S_G SET Gavg = 90 WHERE Sno = '95001'; 通常会被数据库系统拒绝。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 0,
    "explain": "正确！含 GROUP BY 和聚集函数（AVG）的视图无法唯一无歧义地将更新翻译回基表 SC 的具体课程成绩，属于不可更新视图。",
    "source": "模拟卷 2｜模块 04 视图可更新性"
  },
  {
    "id": "dbm2_j10",
    "topic": "05",
    "diff": "medium",
    "type": "judge",
    "stem": "在关系数据库自主存取控制（DAC）中，属性列一级可授予 SELECT、INSERT、UPDATE、REFERENCES 权限，但不存在列级 DELETE 权限。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 0,
    "explain": "正确！Review R42 权限对照表明确列出：DELETE 只能作用在整行（基本表与视图级），属性列级没有 DELETE 操作权限。",
    "source": "模拟卷 2｜Review R42 / 模块 05"
  },
  {
    "id": "dbm2_j11",
    "topic": "05",
    "diff": "medium",
    "type": "judge",
    "stem": "在强制存取控制（MAC）下，主体既包括受 DBMS 管理的实际用户，也包括代表用户运行的进程；文件、基本表、索引和视图属于被动客体。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 0,
    "explain": "正确！Review R46 原文指出：主体是系统中的主动实体（用户及其进程），客体是被主体操纵的被动实体（文件、基本表、索引、视图）。",
    "source": "模拟卷 2｜Review R46 / 模块 05"
  },
  {
    "id": "dbm2_j12",
    "topic": "06",
    "diff": "medium",
    "type": "judge",
    "stem": "若一条 UPDATE 语句一次性修改了 Teacher 表中的 200 行数据，则建在该表上的 FOR EACH ROW 触发器与 FOR EACH STATEMENT 触发器都会恰好执行 200 次。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 1,
    "explain": "错误！行级触发器（FOR EACH ROW）按受影响行数触发 200 次，而语句级触发器（FOR EACH STATEMENT）对整条 SQL 只触发 1 次。",
    "source": "模拟卷 2｜模块 06 触发器粒度"
  },
  {
    "id": "dbm2_j13",
    "topic": "07",
    "diff": "hard",
    "type": "judge",
    "stem": "将任何关系模式分解到 BCNF 时，都一定能够同时保证“无损连接性”和“保持函数依赖”。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 1,
    "explain": "错误！分解到 3NF 总是既无损又保依赖；分解到 BCNF 一定能无损连接，但不一定保持全部函数依赖（经典反例即 Review R51 的 STJ 分解为 ST 和 TJ，丢失 (S,J)→T）。",
    "source": "模拟卷 2｜模块 07 模式分解准则"
  },
  {
    "id": "dbm2_j14",
    "topic": "08",
    "diff": "medium",
    "type": "judge",
    "stem": "在将 1:1 联系转换为独立关系模式时，两端实体的主码都可以作为该新关系模式的候选码。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 0,
    "explain": "正确！Review R70 准则 4 明确说明：1:1 联系独立建表时，任一端实体的主码均为该关系模式的候选码（选其一作主码，另一端需保持唯一性）。",
    "source": "模拟卷 2｜Review R70 / 模块 08"
  },
  {
    "id": "dbm2_j15",
    "topic": "09",
    "diff": "medium",
    "type": "judge",
    "stem": "如果事务 T1 修改了数据项 C 但尚未提交，随后事务 T2 读取了该新值，接着 T1 执行 ROLLBACK 回滚，那么 T2 读到的是不可重复读而不是读脏数据。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 1,
    "explain": "错误！读取了其他事务未提交且随后被撤销（ROLLBACK）的无效中间数据，属于典型的“读脏数据（Dirty Read）”。",
    "source": "模拟卷 2｜Review R85 / 模块 09"
  },
  {
    "id": "dbm2_ra01",
    "topic": "03",
    "diff": "easy",
    "type": "ra",
    "stem": "已知供应数据库：Supplier(Sno, Sname, City)、Part(Pno, Pname, Color)、SP(Sno, Pno, Qty)。写出关系代数表达式：查询位于 '上海' 的供应商编号与名称。",
    "modelAnswer": "π_{Sno, Sname}(σ_{City = '上海'}(Supplier))",
    "keywords": [
      "σ_{City='上海'}",
      "π_{Sno, Sname}",
      "先选择后投影"
    ],
    "explain": "先用选择 σ 筛出城市为上海的供应商元组，再用投影 π 取出 Sno 和 Sname 两列。",
    "source": "模拟卷 2｜模块 03 SPJ 场景"
  },
  {
    "id": "dbm2_ra02",
    "topic": "03",
    "diff": "medium",
    "type": "ra",
    "stem": "已知 Supplier(Sno, Sname, City)、Part(Pno, Pname, Color)、SP(Sno, Pno, Qty)。写出优化后的关系代数表达式：查询供应了蓝色（'蓝'）零件且单次供应量 Qty >= 150 的供应商名称。",
    "modelAnswer": "π_{Sname}(π_{Sno}(σ_{Color = '蓝'}(Part) ⋈ σ_{Qty >= 150}(SP)) ⋈ π_{Sno, Sname}(Supplier))",
    "keywords": [
      "σ_{Color='蓝'}(Part)",
      "σ_{Qty>=150}(SP)",
      "⋈",
      "π_{Sname}"
    ],
    "explain": "将两个选择条件分别下推至 Part 与 SP 内部过滤，大幅减小中间连接结果集，再与投影后的 Supplier 自然连接取 Sname。",
    "source": "模拟卷 2｜模块 03 下推优化"
  },
  {
    "id": "dbm2_ra03",
    "topic": "03",
    "diff": "medium",
    "type": "ra",
    "stem": "已知 Supplier(Sno, Sname, City)、SP(Sno, Pno, Qty)。写出关系代数表达式：查询【从未供应过】零件 'P3' 的供应商编号（必须包含暂无任何供货记录的供应商）。",
    "modelAnswer": "π_{Sno}(Supplier) − π_{Sno}(σ_{Pno = 'P3'}(SP))",
    "keywords": [
      "π_{Sno}(Supplier)",
      "集合差 −",
      "σ_{Pno='P3'}(SP)"
    ],
    "explain": "全集必须取自父表 Supplier（不能取自 SP，否则会漏掉毫无供货记录的供应商），再减去供应过 P3 的供应商编号集合。",
    "source": "模拟卷 2｜模块 03 差集否定"
  },
  {
    "id": "dbm2_ra04",
    "topic": "03",
    "diff": "medium",
    "type": "ra",
    "stem": "已知 SP(Sno, Pno, Qty)。写出关系代数表达式：查询同时供应了零件 'P1' 和零件 'P2' 的供应商编号。",
    "modelAnswer": "π_{Sno}(σ_{Pno = 'P1'}(SP)) ∩ π_{Sno}(σ_{Pno = 'P2'}(SP))",
    "keywords": [
      "集合交 ∩",
      "σ_{Pno='P1'}(SP)",
      "σ_{Pno='P2'}(SP)"
    ],
    "explain": "同一行中 Pno 不能同时为 P1 和 P2，因此必须分别筛出供 P1 与供 P2 的供应商集合后取交集 ∩。",
    "source": "模拟卷 2｜模块 03 集合交"
  },
  {
    "id": "dbm2_ra05",
    "topic": "03",
    "diff": "hard",
    "type": "ra",
    "stem": "已知 Supplier(Sno, Sname, City)、Part(Pno, Pname, Color)、SP(Sno, Pno, Qty)。写出关系代数表达式：查询供应了【全部零件】且对每件零件的供应量均 >= 100 的供应商编号与名称。",
    "modelAnswer": "π_{Sno, Sname}((π_{Sno, Pno}(σ_{Qty >= 100}(SP)) ÷ π_{Pno}(Part)) ⋈ Supplier)",
    "keywords": [
      "σ_{Qty>=100}(SP)",
      "π_{Sno, Pno} 去 Qty",
      "÷ π_{Pno}(Part)",
      "⋈ Supplier"
    ],
    "explain": "带前置条件除法：先在 SP 内部筛出 Qty >= 100 的合格供货记录，再投影去掉 Qty 只留 (Sno, Pno)，除以全部零件号 π_{Pno}(Part)，最后连回 Supplier 补全名称。",
    "source": "模拟卷 2｜模块 03 进阶除法"
  },
  {
    "id": "dbm2_sql01",
    "topic": "06",
    "diff": "medium",
    "type": "sql",
    "stem": "编写创建选课表 SC 的 DDL 语句：包含 Sno CHAR(9)、Cno CHAR(4)、Grade SMALLINT；要求联合主码 (Sno, Cno)，Grade 取值 0～100，Sno 参照 Student(Sno) 且删父级联删除，Cno 参照 Course(Cno) 且删父拒绝执行。",
    "modelAnswer": "CREATE TABLE SC (\n  Sno CHAR(9) NOT NULL,\n  Cno CHAR(4) NOT NULL,\n  Grade SMALLINT CHECK (Grade BETWEEN 0 AND 100),\n  PRIMARY KEY (Sno, Cno),\n  FOREIGN KEY (Sno) REFERENCES Student(Sno) ON DELETE CASCADE,\n  FOREIGN KEY (Cno) REFERENCES Course(Cno) ON DELETE NO ACTION\n);",
    "keywords": [
      "PRIMARY KEY (Sno, Cno)",
      "CHECK (Grade BETWEEN 0 AND 100)",
      "ON DELETE CASCADE",
      "ON DELETE NO ACTION"
    ],
    "explain": "联合主码必须写成表级约束 PRIMARY KEY (Sno, Cno)，不可分别贴在两列后面；外码违约策略紧跟 REFERENCES 后指定。",
    "source": "模拟卷 2｜模块 06 DDL 建表"
  },
  {
    "id": "dbm2_sql02",
    "topic": "04",
    "diff": "medium",
    "type": "sql",
    "stem": "已知 Dept(Dno, Dname)、Emp(Eno, Ename, Dno, Sal, MgrEno)。编写 SQL：查询平均工资 >= 12000 且已定薪（Sal 非空）员工数不少于 3 人的部门编号、部门名称及平均工资（别名 avg_sal），按平均工资降序排列。",
    "modelAnswer": "SELECT d.Dno, d.Dname, AVG(e.Sal) AS avg_sal\nFROM Dept d\nJOIN Emp e ON d.Dno = e.Dno\nGROUP BY d.Dno, d.Dname\nHAVING AVG(e.Sal) >= 12000 AND COUNT(e.Sal) >= 3\nORDER BY avg_sal DESC;",
    "keywords": [
      "JOIN Emp e ON d.Dno = e.Dno",
      "GROUP BY d.Dno, d.Dname",
      "HAVING AVG(e.Sal) >= 12000",
      "COUNT(e.Sal) >= 3"
    ],
    "explain": "统计已定薪人数须用跳过 NULL 的 COUNT(e.Sal) 而非 COUNT(*)；聚集条件放 HAVING，且 SELECT 中出现的非聚集列 d.Dno、d.Dname 必须全写入 GROUP BY。",
    "source": "模拟卷 2｜模块 04 分组与 NULL"
  },
  {
    "id": "dbm2_sql03",
    "topic": "04",
    "diff": "medium",
    "type": "sql",
    "stem": "已知 Emp(Eno, Ename, Dno, Sal, MgrEno)（MgrEno 为直属领导工号）。编写 SQL：利用自身连接查询工资高于其直属领导的员工姓名、员工工资与领导姓名。",
    "modelAnswer": "SELECT e.Ename AS 员工姓名, e.Sal AS 员工工资, m.Ename AS 领导姓名\nFROM Emp e\nJOIN Emp m ON e.MgrEno = m.Eno\nWHERE e.Sal > m.Sal;",
    "keywords": [
      "Emp e JOIN Emp m",
      "ON e.MgrEno = m.Eno",
      "WHERE e.Sal > m.Sal"
    ],
    "explain": "同一张表内员工与直属领导跨行比较，给 Emp 起两个临时别名 e（员工）和 m（领导），按 e.MgrEno = m.Eno 关联后筛选 e.Sal > m.Sal。",
    "source": "模拟卷 2｜模块 04 自身连接"
  },
  {
    "id": "dbm2_sql04",
    "topic": "05",
    "diff": "medium",
    "type": "sql",
    "stem": "编写 DCL 与角色管理 SQL：① 创建角色 Counselor；② 授予该角色对 Student 表的查询权和对 SC 表的修改成绩列权限；③ 将角色 Counselor 授予用户 U1、U2 且允许其转授角色；④ 从角色 Counselor 收回对 SC 表的修改成绩权。",
    "modelAnswer": "CREATE ROLE Counselor;\nGRANT SELECT ON TABLE Student TO Counselor;\nGRANT UPDATE(Grade) ON TABLE SC TO Counselor;\nGRANT Counselor TO U1, U2 WITH ADMIN OPTION;\nREVOKE UPDATE(Grade) ON TABLE SC FROM Counselor;",
    "keywords": [
      "CREATE ROLE Counselor",
      "UPDATE(Grade)",
      "WITH ADMIN OPTION",
      "REVOKE ... FROM Counselor"
    ],
    "explain": "角色打包授权可批量管理权限；注意表权限转授用 WITH GRANT OPTION，而角色转授用 WITH ADMIN OPTION，列级修改权限写成 UPDATE(Grade)。",
    "source": "模拟卷 2｜Review R42–44 / 模块 05"
  },
  {
    "id": "dbm2_sql05",
    "topic": "06",
    "diff": "hard",
    "type": "sql",
    "stem": "已知教师表 Teacher(Eno, Ename, Job, Sal)。编写一个 BEFORE 行级触发器 Insert_Or_Update_Sal：当向 Teacher 插入或修改记录时，如果职称 Job 为 '教授' 且新工资 Sal 低于 4000，则自动将新工资改为 4000。",
    "modelAnswer": "CREATE TRIGGER Insert_Or_Update_Sal\nBEFORE INSERT OR UPDATE ON Teacher\nFOR EACH ROW\nBEGIN\n  IF (NEW.Job = '教授') AND (NEW.Sal < 4000) THEN\n    SET NEW.Sal = 4000;\n  END IF;\nEND;",
    "keywords": [
      "BEFORE INSERT OR UPDATE ON Teacher",
      "FOR EACH ROW",
      "NEW.Job = '教授' AND NEW.Sal < 4000",
      "SET NEW.Sal = 4000"
    ],
    "explain": "必须在数据写入前拦截修改 NEW.Sal，因此只能用 BEFORE 而不能用 AFTER；读写 NEW 行值必须声明为行级触发器 FOR EACH ROW。",
    "source": "模拟卷 2｜模块 06 触发器原题"
  },
  {
    "id": "dbm2_sh01",
    "topic": "04",
    "diff": "medium",
    "type": "short",
    "stem": "什么是视图？请列出视图的五大作用，并结合“垂直拆表重建视图”的例子说明为何视图只能在一定程度上保证数据的逻辑独立性。",
    "modelAnswer": "1. 视图定义：视图是从一个或多个基本表（或视图）导出的虚表，数据库中只存放视图的查询定义，不存放视图对应的数据。\n2. 五大作用：\n① 简化用户操作（如多表连接、嵌套查询、导出属性封装为视图）；\n② 使用户能以多种角度看待同一数据，满足共享需求；\n③ 对重构数据库提供一定程度的逻辑独立性；\n④ 对机密数据提供安全保护（不同用户仅能查看授权视图）；\n⑤ 适当利用视图可以更清晰地表达复杂查询（如 VMGRADE 求最高分课号）。\n3. 仅提供“一定程度”逻辑独立性的原因：如将 Student 垂直拆成 SX、SY 后建同名连接视图，原有查询程序外模式不变、无需改动；但因为视图的增删改操作是有条件的（很多连接视图或分组视图不可直接更新），所以应用程序中修改数据的语句仍可能受底层表结构变化影响。",
    "keywords": [
      "虚表只存定义",
      "五大作用",
      "外模式不变",
      "视图更新有条件",
      "一定程度逻辑独立性"
    ],
    "explain": "对应 Review R34–37 全部高亮标题，尤其要答出 Review R36 中“因为视图更新是有条件的，修改语句仍可能受底层表变化影响”。",
    "source": "模拟卷 2｜Review R34–37"
  },
  {
    "id": "dbm2_sh02",
    "topic": "05",
    "diff": "medium",
    "type": "short",
    "stem": "简述数据库安全控制的五种常用方法，并解释强制存取控制（MAC）的“下读上写”规则及其保护机密性的原理。",
    "modelAnswer": "1. 安全控制五种常用方法：\n① 用户标识和鉴定（事前验证身份：口令、动态口令、生物特征等）；\n② 存取控制（事中权限定义与合法检查，包括自主存取控制 DAC 与强制存取控制 MAC）；\n③ 视图机制（屏蔽非授权敏感行列）；\n④ 审计（事后记录操作日志，便于追责）；\n⑤ 数据加密（存储加密与传输加密，底层兜底）。\n2. MAC 的“下读上写”规则：系统为主体分配许可证级别、为客体分配密级（TS ≥ S ≥ C ≥ P）。\n• 仅当主体许可证级别 ≥ 客体密级时，主体才能读该客体（禁止向上偷读）；\n• 仅当主体许可证级别 ≤ 客体密级时，主体才能写该客体（禁止向下写入）。\n3. 保护原理：禁止高密级主体向低密级客体写数据，可以彻底防止已读取高密级数据的合法用户将机密信息复制泄露到公开或低密级对象中。",
    "keywords": [
      "标识与鉴定/存取控制/视图/审计/加密",
      "主体许可证级别与客体密级",
      "读:主体≥客体",
      "写:主体≤客体",
      "防止机密向下泄露"
    ],
    "explain": "全面涵盖 Review R39 与 R45–48 的核心内容，清晰分点即可稳拿满分。",
    "source": "模拟卷 2｜Review R39 & R45–48"
  },
  {
    "id": "dbm2_ds01",
    "topic": "08",
    "diff": "hard",
    "type": "design",
    "stem": "【高校教务与先修课程系统】请为某高校设计教务管理数据库：\n1. 院系：系号（Dno）、系名（Dname）、办公地址（Office）；\n2. 教师：工号（Tno）、姓名（Tname）、职称（Title）；每名教师只属于一个院系（1:n）；每个院系有 1 名系主任（由教师兼任），每名教师最多担任 1 个院系的系主任（1:1）；\n3. 学生：学号（Sno）、姓名（Sname）、性别（Ssex）、年龄（Sage）；每名学生只属于一个院系（1:n）；\n4. 课程：课号（Cno）、课名（Cname）、学分（Credit）；课程间存在直接先修联系：一门课最多有 1 门直接先行课，但一门课可作为多门课的直接先行课（1:n 自联系）；\n5. 教师与课程存在“授课”联系（m:n），记录授课学期（Term）；学生与课程存在“选修”联系（m:n），记录成绩（Grade）。\n要求：① 指出全部联系的基数与特殊约束；② 转换为关系模式，用下划线标出主码，并完整写出每个外码的参照目标及 UNIQUE 约束。",
    "modelAnswer": "① 联系基数与特殊约束分析：\n• 院系—教师：“隶属”（1:n，并入教师表）；“担任系主任”（1:1，并入院系表并加 UNIQUE）。\n• 院系—学生：“隶属”（1:n，并入学生表）。\n• 课程—课程：“直接先修”（1:n 自联系，并入课程表作自引用外码 Cpno，可为 NULL）。\n• 教师—课程：“授课”（m:n，独立建表，带属性 Term）。\n• 学生—课程：“选修”（m:n，独立建表，带属性 Grade）。\n\n② 转换后的关系模式（共 6 张表）：\n• 院系 Dept(<u>Dno</u>, Dname, Office, ManagerTno)\n  — 外码：ManagerTno → Teacher(Tno)，并加 UNIQUE 约束保证 1:1。\n• 教师 Teacher(<u>Tno</u>, Tname, Title, Dno)\n  — 外码：Dno → Dept(Dno)。\n• 学生 Student(<u>Sno</u>, Sname, Ssex, Sage, Dno)\n  — 外码：Dno → Dept(Dno)。\n• 课程 Course(<u>Cno</u>, Cname, Credit, Cpno)\n  — 自引用外码：Cpno → Course(Cno)（允许取 NULL，表示无直接先行课）。\n• 授课 Teach(<u>Tno, Cno, Term</u>)（或若规定同一教师每门课只记当前学期可写 Teach(<u>Tno, Cno</u>, Term)）\n  — 外码：Tno → Teacher(Tno)，Cno → Course(Cno)。\n• 选课 SC(<u>Sno, Cno</u>, Grade)\n  — 联合主码：(Sno, Cno)；外码：Sno → Student(Sno)，Cno → Course(Cno)。",
    "keywords": [
      "Dept 含 ManagerTno UNIQUE",
      "Teacher/Student 含外码 Dno",
      "Course 自引用外码 Cpno",
      "Teach 联合主码",
      "SC(Sno, Cno, Grade)"
    ],
    "explain": "本题把 1:1（系主任 UNIQUE）、1:n 自联系（先行课 Cpno 允许 NULL）和两个 m:n 联系融为一题，是经管院期末数据库设计的经典高分样板。",
    "source": "模拟卷 2｜Notion 题型六 套题 2"
  },
  {
    "id": "dbm3_s01",
    "topic": "01",
    "diff": "easy",
    "type": "single",
    "stem": "在概念模型（信息世界）术语中，“用实体名及其属性名集合来抽象和刻画同类实体，例如学生(学号, 姓名, 性别, 年龄, 院系)”被称为（  ）。",
    "options": [
      "实体（Entity）",
      "实体型（Entity Type）",
      "实体集（Entity Set）",
      "关系实例（Instance）"
    ],
    "answer": 1,
    "explain": "实体是具体的单个事物；实体型是用实体名及其属性名集合对同类实体的抽象描述；实体集是同一类型具体实体的集合。",
    "source": "模拟卷 3｜模块 01 概念模型术语"
  },
  {
    "id": "dbm3_s02",
    "topic": "01",
    "diff": "medium",
    "type": "single",
    "stem": "在三大传统逻辑数据模型中，最难直接表示“多对多（m:n）”联系、通常需要通过冗余节点或虚拟指针拆解才能表达的是（  ）。",
    "options": [
      "层次模型（树结构）",
      "网状模型（有向图）",
      "关系模型（二维表）",
      "面向对象模型"
    ],
    "answer": 0,
    "explain": "层次模型采用树结构，规定每个子节点至多只能有一个父节点，因此难以直接自然地表达 m:n 多对多联系。",
    "source": "模拟卷 3｜模块 01 三大逻辑模型"
  },
  {
    "id": "dbm3_s03",
    "topic": "02",
    "diff": "medium",
    "type": "single",
    "stem": "在关系数据库中，“基本表”、“查询表”和“视图表”分别对应哪一类表？（  ）",
    "options": [
      "三者均在磁盘上实际独立存储全部数据行",
      "基本表实际存数据，查询表为查询结果临时表，视图表是只存定义的虚表",
      "视图表实际存数据，基本表只存结构定义",
      "查询表与视图表都永久保存在内模式中"
    ],
    "answer": 1,
    "explain": "关系数据库的三类关系：基本表实际存在并保存数据；查询表是查询执行后产生的临时结果表；视图表是导出的虚表，数据字典仅保存其定义而不存数据。",
    "source": "模拟卷 3｜模块 02 三类关系"
  },
  {
    "id": "dbm3_s04",
    "topic": "02",
    "diff": "hard",
    "type": "single",
    "stem": "在关系数据语言的三分类中，元组关系演算（ALPHA）与域关系演算（QBE）属于哪类语言，其突出特点是什么？（  ）",
    "options": [
      "高度过程化语言，需指定逐步计算顺序",
      "非过程化语言，只说明要查询什么而不规定具体操作步骤",
      "物理存储定义语言，直接管理磁盘块偏移",
      "专门的权限控制语言"
    ],
    "answer": 1,
    "explain": "关系代数（ISBL）偏向过程化，需写出运算次序；关系演算（元组演算 ALPHA、域演算 QBE）以谓词逻辑为基础，属于高度非过程化语言。",
    "source": "模拟卷 3｜模块 02 关系数据语言"
  },
  {
    "id": "dbm3_s05",
    "topic": "03",
    "diff": "medium",
    "type": "single",
    "stem": "在关系代数中，若关系 R(A, B, C) 有 4 行，关系 S(B, C, D) 有 3 行，则计算商集 R(A, B, C) ÷ S(B, C, D) 时，公共属性组 Y、被忽略的右表属性 Z 以及商关系的输出列 X 依次是（  ）。",
    "options": [
      "Y = {B, C}，Z = {D}，X = {A}",
      "Y = {A}，Z = {D}，X = {B, C}",
      "Y = {B}，Z = {C, D}，X = {A, C}",
      "Y = {B, C, D}，Z = ∅，X = {A}"
    ],
    "answer": 0,
    "explain": "除法 R(X, Y) ÷ S(Y, Z) 中，公共属性组 Y = {B, C}（成对核对），右表独有列 Z = {D} 在 π_Y(S) 时被直接丢弃，最终商关系只保留左表独有列 X = {A}。",
    "source": "模拟卷 3｜模块 03 复合属性除法"
  },
  {
    "id": "dbm3_s06",
    "topic": "03",
    "diff": "hard",
    "type": "single",
    "stem": "已知 R(A, B, C) 与 S(B, E) 的公共列为 B。关于等值连接 R ⋈_{R.B = S.B} S 与自然连接 R ⋈ S，下列比较正确的是（  ）。",
    "options": [
      "等值连接结果有 4 列，自然连接结果有 5 列",
      "等值连接保留两列 B（共 5 列），自然连接合并公共列 B（共 4 列）",
      "自然连接可以按任意非同名列相等进行连接",
      "自然连接一定会保留左右两表的悬浮元组并补 NULL"
    ],
    "answer": 1,
    "explain": "等值连接不消重列，结果保留 R.B 与 S.B（3 + 2 = 5 列）；自然连接自动要求所有同名公共列相等，并在结果中去掉重复列（仅剩 A、B、C、E 共 4 列），且默认舍弃悬浮元组。",
    "source": "模拟卷 3｜模块 03 连接家族对比"
  },
  {
    "id": "dbm3_s07",
    "topic": "04",
    "diff": "medium",
    "type": "single",
    "stem": "已知学生表 Student 有 4 行，其中 2 人在 IS 系、1 人在 CS 系、1 人在 MA 系，另有 1 人 Sdept 为 NULL（共 5 行）。执行 SELECT COUNT(DISTINCT Sdept) FROM Student; 返回的结果是（  ）。",
    "options": [
      "5",
      "4",
      "3",
      "2"
    ],
    "answer": 2,
    "explain": "COUNT(DISTINCT 列名) 会先自动跳过 NULL，再对非空值 {CS, IS, MA} 去重计数，因此结果为 3。",
    "source": "模拟卷 3｜模块 04 聚集函数与 NULL"
  },
  {
    "id": "dbm3_s08",
    "topic": "04",
    "diff": "medium",
    "type": "single",
    "stem": "在 SQL 视图定义中，若执行 CREATE VIEW S_G(Sno, Gavg) AS SELECT Sno, AVG(Grade) FROM SC GROUP BY Sno;，为什么要显式写出视图的列名清单 (Sno, Gavg)？（  ）",
    "options": [
      "因为视图名中包含了下划线",
      "因为目标列中包含聚集函数 AVG(Grade)，没有现成基表列名可用",
      "因为只有写出列名清单才能让视图在磁盘上独立拷贝存储数据",
      "因为 SQL 语法强制规定任何单表简单视图都必须写列名清单"
    ],
    "answer": 1,
    "explain": "当视图目标列包含聚集函数或算术表达式、多表连接产生重名列或需要更名时，必须显式列出视图的列名清单。",
    "source": "模拟卷 3｜Review R37 / 模块 04"
  },
  {
    "id": "dbm3_s09",
    "topic": "05",
    "diff": "medium",
    "type": "single",
    "stem": "某统计数据库禁止直接查询校长的月薪，但允许查询“人数不少于 50 人的教职工薪资总和”。攻击者先查全校 100 人薪资总和，再查非校长的 99 人薪资总和，两数相减推算出校长月薪。这种威胁被称为（  ）。",
    "options": [
      "SQL 注入攻击",
      "统计数据库推断攻击",
      "介质故障破坏",
      "丢失修改异常"
    ],
    "answer": 1,
    "explain": "通过组合多次合法的 COUNT/SUM 统计查询反推出单个受保护个体的机密数值，属于典型的“统计数据库推断攻击”。",
    "source": "模拟卷 3｜模块 05 统计推断"
  },
  {
    "id": "dbm3_s10",
    "topic": "06",
    "diff": "medium",
    "type": "single",
    "stem": "在员工表与部门表互相通过外码引用（系主任外码参照教师表，教师所属院系外码又参照部门表）的场景下，新建一个院系并同时录入首任系主任时，需要启用哪类完整性检查时机以避免循环报错？（  ）",
    "options": [
      "立即检查（Immediate Check）",
      "延迟检查（Deferred Check，在事务 COMMIT 时统一检查）",
      "关闭全部外码约束永久不再检查",
      "改为列级 NOT NULL 检查"
    ],
    "answer": 1,
    "explain": "延迟检查允许事务内先完成多条相互依赖的插入语句，待事务 COMMIT 前再统一核验完整性约束，从而解决循环外码的“鸡生蛋”问题。",
    "source": "模拟卷 3｜模块 06 检查时机"
  },
  {
    "id": "dbm3_s11",
    "topic": "07",
    "diff": "hard",
    "type": "single",
    "stem": "设有关系模式 R(A, B, C, D)，函数依赖集 F = {A → B, B → C}。运用 L/R/N/LR 属性分类法求取 R 的候选码，下列结果正确的是（  ）。",
    "options": [
      "唯一候选码为 (A)",
      "唯一候选码为 (A, D)",
      "有两个候选码 (A, D) 和 (B, D)",
      "全码 (A, B, C, D)"
    ],
    "answer": 1,
    "explain": "A 只在左（L）、D 左右均不出现（N）、C 只在右（R）、B 为 LR。必选集合 L ∪ N = {A, D}，求闭包 {A, D}+ = {A, D, B, C} = U，故唯一候选码为 (A, D)。",
    "source": "模拟卷 3｜模块 07 L/R/N/LR 求候选码"
  },
  {
    "id": "dbm3_s12",
    "topic": "07",
    "diff": "hard",
    "type": "single",
    "stem": "设有关系模式 R(A, B, C) 满足函数依赖集 F = {A → B, B → C}（且 B ↛ A）。则 R 最高满足的范式级别为（  ）。",
    "options": [
      "1NF（不满足 2NF）",
      "2NF（不满足 3NF）",
      "3NF（不满足 BCNF）",
      "BCNF"
    ],
    "answer": 1,
    "explain": "候选码为单属性 A，天然无部分依赖故属于 2NF；非主属性 C 通过 B 传递依赖于码 A（A → B → C 且 B ↛ A），违反 3NF，因此最高为 2NF。",
    "source": "模拟卷 3｜Review R53 / 模块 07"
  },
  {
    "id": "dbm3_s13",
    "topic": "07",
    "diff": "hard",
    "type": "single",
    "stem": "关系模式 Teaching(C, T, B) 记录某门课程 C 的任课教师 T 与指定参考书 B，每门课有多个独立教师与多本独立参考书（C ↠ T 且 C ↠ B，无非平凡函数依赖，全码 (C, T, B)）。该关系属于（  ）。",
    "options": [
      "不属于 3NF",
      "属于 3NF 但不属于 BCNF",
      "属于 BCNF 但不属于 4NF",
      "属于 4NF"
    ],
    "answer": 2,
    "explain": "无非平凡函数依赖且为全码，故自然满足 BCNF；但存在非平凡且非函数依赖的多值依赖 C ↠ T、C ↠ B，而左部 C 不含候选码，因此不属于 4NF，需拆成 CT(C, T) 与 CB(C, B)。",
    "source": "模拟卷 3｜Review R53 / 模块 07 4NF"
  },
  {
    "id": "dbm3_s14",
    "topic": "08",
    "diff": "medium",
    "type": "single",
    "stem": "在概念结构设计阶段判断某对象应抽象为“实体”还是“属性”时，以下哪项原则是正确的？（  ）",
    "options": [
      "只要是名词就一律画成独立实体",
      "能作为属性尽量作为属性，前提是该属性不可再分且不与其他实体发生联系",
      "实体不能拥有任何复合属性，属性可以与其他实体建立 m:n 联系",
      "联系本身不能带有任何属性"
    ],
    "answer": 1,
    "explain": "简化 E-R 图的两条划分准则：① 属性必须不可再分（无需要单独描述的子属性）；② 属性不能与其他实体存在独立联系。否则必须提升为独立实体。",
    "source": "模拟卷 3｜模块 08 实体 vs 属性"
  },
  {
    "id": "dbm3_s15",
    "topic": "09",
    "diff": "hard",
    "type": "single",
    "stem": "在优先图（冲突图）与等待图的应用对比中，下列判断完全正确的是（  ）。",
    "options": [
      "优先图无环说明调度冲突可串行化；等待图有环说明系统发生死锁",
      "优先图有环说明调度冲突可串行化；等待图无环说明发生死锁",
      "优先图用于检测死锁，等待图用于判断两段锁协议",
      "两张图画法完全相同，只是不同教材叫法不同"
    ],
    "answer": 0,
    "explain": "优先图（按数据冲突操作画边）无环 ⇔ 调度冲突可串行化；事务等待图（按锁等待关系画边）有环 ⇔ 系统当前发生死锁。",
    "source": "模拟卷 3｜模块 00 & 09 易混对比"
  },
  {
    "id": "dbm3_j01",
    "topic": "01",
    "diff": "easy",
    "type": "judge",
    "stem": "在数据库系统的运行架构中，一个数据库可以定义多个外模式，但全局模式和内模式通常都各自只有一个。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 0,
    "explain": "正确！Review R8–12：外模式面向不同用户视角可有多个，全局逻辑模式与物理存储内模式各唯一。",
    "source": "模拟卷 3｜Review R8–12"
  },
  {
    "id": "dbm3_j02",
    "topic": "02",
    "diff": "easy",
    "type": "judge",
    "stem": "在关系模型中，关系是笛卡尔积的有意义有限子集，其每一行称为一个元组，每一列称为一个属性。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 0,
    "explain": "正确！Review R14–15 明确给出了关系的数学定义与二维表行列对应关系。",
    "source": "模拟卷 3｜Review R14–15"
  },
  {
    "id": "dbm3_j03",
    "topic": "02",
    "diff": "medium",
    "type": "judge",
    "stem": "关系模式中的“全码（All-key）”是指该关系的全部属性合在一起共同组成唯一的候选码，删去其中任意一列后都不再具有唯一性。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 0,
    "explain": "正确！例如授课表 Teach(Tno, Cno, Class)，去掉任一列都存在重复行，因此全属性组构成全码。",
    "source": "模拟卷 3｜模块 02 全码"
  },
  {
    "id": "dbm3_j04",
    "topic": "03",
    "diff": "medium",
    "type": "judge",
    "stem": "在关系代数中，若要先筛出计算机系学生再取姓名，写成 σ_{Sdept='CS'}(π_{Sname}(Student)) 与 π_{Sname}(σ_{Sdept='CS'}(Student)) 完全等价。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 1,
    "explain": "错误！先执行 π_{Sname}(Student) 后，结果中已丢失 Sdept 列，外层的 σ_{Sdept='CS'} 根本无法执行，必须先选择后投影。",
    "source": "模拟卷 3｜模块 03 选择投影顺序"
  },
  {
    "id": "dbm3_j05",
    "topic": "03",
    "diff": "medium",
    "type": "judge",
    "stem": "在关系代数除法 R(X, Y) ÷ S(Y, Z) 中，右表 S 的独有属性组 Z 的取值会直接出现在商关系的结果列中。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 1,
    "explain": "错误！除法第一步即取 π_Y(S) 丢弃 Z，Z 完全不参与运算且绝不会出现在商关系中，商关系仅包含左表独有属性组 X。",
    "source": "模拟卷 3｜模块 03 除法本质"
  },
  {
    "id": "dbm3_j06",
    "topic": "04",
    "diff": "medium",
    "type": "judge",
    "stem": "在 SQL 集合查询中，UNION 会自动去除结果中的重复行，而 UNION ALL 会保留所有重复行。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 0,
    "explain": "正确！UNION 默认去重，UNION ALL 保留全部重复行且无需额外去重排序开销。",
    "source": "模拟卷 3｜模块 04 集合查询"
  },
  {
    "id": "dbm3_j07",
    "topic": "04",
    "diff": "medium",
    "type": "judge",
    "stem": "如果查询需求是“同时选修了 1 号课程和 2 号课程的学生学号”，在 SQL 中直接写 SELECT Sno FROM SC WHERE Cno = '1' AND Cno = '2'; 就能得到正确答案。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 1,
    "explain": "错误！WHERE 逐行过滤，同一行记录的 Cno 不可能同时等于 '1' 又等于 '2'，结果恒为空集。应使用 INTERSECT、自连接或 GROUP BY + HAVING COUNT(DISTINCT Cno)=2。",
    "source": "模拟卷 3｜模块 04 跨行条件坑"
  },
  {
    "id": "dbm3_j08",
    "topic": "04",
    "diff": "medium",
    "type": "judge",
    "stem": "在子查询结果非空且不含 NULL 的前提下，SQL 谓词 <> ANY 与 NOT IN 在语义上是完全等价的。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 1,
    "explain": "错误！与 NOT IN 等价的是 <> ALL（必须不等于集合里的每一个值）；<> ANY 只要不等于集合里某一个值就为真，极易放过本应在集合内的元素。",
    "source": "模拟卷 3｜模块 04 ANY vs ALL"
  },
  {
    "id": "dbm3_j09",
    "topic": "05",
    "diff": "medium",
    "type": "judge",
    "stem": "在高安全级别（如 B1 级及以上）的数据库系统中，同时支持 DAC 和 MAC 时，用户的访问请求只需通过其中任意一项检查即可放行。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 1,
    "explain": "错误！B1 级及以上系统采用双重安检：必须先后通过自主存取控制（DAC）和强制存取控制（MAC）两道检查，缺一不可。",
    "source": "模拟卷 3｜模块 05 DAC + MAC"
  },
  {
    "id": "dbm3_j10",
    "topic": "06",
    "diff": "medium",
    "type": "judge",
    "stem": "在行级触发器中，当触发事件为 INSERT 时，既可以访问新行变量 NEW，也可以访问修改前的旧行变量 OLD。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 1,
    "explain": "错误！INSERT 是新增记录，此前不存在旧行，因此只有 NEW 可用、没有 OLD；DELETE 只有 OLD 无 NEW；只有 UPDATE 同时具备 OLD 和 NEW。",
    "source": "模拟卷 3｜模块 06 触发器 OLD/NEW"
  },
  {
    "id": "dbm3_j11",
    "topic": "07",
    "diff": "easy",
    "type": "judge",
    "stem": "任意只包含 2 个属性的关系模式（二元关系模式）都必然属于 BCNF。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 0,
    "explain": "正确！在仅含两列 (A, B) 的关系中，任何非平凡函数依赖必为 A → B 或 B → A，其决定因素均直接推出全部属性（必为候选码/超码），故必属 BCNF。",
    "source": "模拟卷 3｜模块 07 BCNF 推论"
  },
  {
    "id": "dbm3_j12",
    "topic": "07",
    "diff": "medium",
    "type": "judge",
    "stem": "从 2NF 规范化到 3NF 的核心工作是消除非主属性对码的传递函数依赖，从 3NF 到 BCNF 则进一步消除了主属性对码的部分与传递函数依赖。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 0,
    "explain": "正确！Review R53 总结图逐级给出了 1NF → 2NF → 3NF → BCNF → 4NF 每一步消除的不良依赖。",
    "source": "模拟卷 3｜Review R53 / 模块 07"
  },
  {
    "id": "dbm3_j13",
    "topic": "07",
    "diff": "hard",
    "type": "judge",
    "stem": "对于二元模式分解 ρ = {R1, R2}，只要把分解后的两张表自然连接后得到的元组数量大于原表元组数量，就说明原表信息被完整放大保留、属于无损连接。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 1,
    "explain": "错误！分解后自然连接多出来的行是原本不存在的“虚假元组”，反而导致真实对应关系丢失，这正是有损连接（Lossy Join）的典型表现。",
    "source": "模拟卷 3｜模块 07 有损连接反例"
  },
  {
    "id": "dbm3_j14",
    "topic": "08",
    "diff": "medium",
    "type": "judge",
    "stem": "数据库逻辑结构设计中，将具有相同主码且针对同一对象粒度的两个关系模式合并为一个关系模式，有助于减少系统中的关系表数量。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 0,
    "explain": "正确！Review R73 准则 6 明确指出：具有相同主码的关系模式可以合并（去掉同义重复属性并调整顺序），以减少系统中的关系个数。",
    "source": "模拟卷 3｜Review R73 / 模块 08"
  },
  {
    "id": "dbm3_j15",
    "topic": "09",
    "diff": "medium",
    "type": "judge",
    "stem": "如果所有并发事务都严格遵守两段锁协议（2PL），那么并发调度的执行结果一定冲突可串行化，而且绝对不会发生死锁。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 1,
    "explain": "错误！前半句对、后半句错：遵守 2PL 保证冲突可串行化，但仍可能发生死锁（例如 T1 持 X(A) 等 X(B)，T2 持 X(B) 等 X(A)，两者都还在扩展阶段）。",
    "source": "模拟卷 3｜模块 09 2PL 与死锁"
  },
  {
    "id": "dbm3_ra01",
    "topic": "03",
    "diff": "easy",
    "type": "ra",
    "stem": "已知图书借阅库：Reader(Rid, Rname, Dept)、Book(Bid, Title, Author, Price)、Borrow(Rid, Bid, Bdate)。写出关系代数表达式：查询价格高于 50 元且作者为 '王珊' 的图书书号和书名。",
    "modelAnswer": "π_{Bid, Title}(σ_{Price > 50 ∧ Author = '王珊'}(Book))",
    "keywords": [
      "σ_{Price>50 ∧ Author='王珊'}",
      "π_{Bid, Title}",
      "先选择后投影"
    ],
    "explain": "单表双条件合取选择后再投影书号与书名。",
    "source": "模拟卷 3｜模块 03 图书场景"
  },
  {
    "id": "dbm3_ra02",
    "topic": "03",
    "diff": "medium",
    "type": "ra",
    "stem": "已知 Reader(Rid, Rname, Dept)、Book(Bid, Title, Author, Price)、Borrow(Rid, Bid, Bdate)。写出选择/投影下推优化后的关系代数表达式：查询借阅过书名为 '数据库系统概论' 的读者姓名与所在学院。",
    "modelAnswer": "π_{Rname, Dept}(π_{Rid}(π_{Bid}(σ_{Title = '数据库系统概论'}(Book)) ⋈ Borrow) ⋈ Reader)",
    "keywords": [
      "σ_{Title='数据库系统概论'}(Book)",
      "⋈ Borrow",
      "⋈ Reader",
      "π_{Rname, Dept}"
    ],
    "explain": "先在 Book 上下推选择并仅保留 Bid，再与 Borrow 连接并投影 Rid，最后与 Reader 连接取出姓名与学院。",
    "source": "模拟卷 3｜模块 03 下推优化"
  },
  {
    "id": "dbm3_ra03",
    "topic": "03",
    "diff": "medium",
    "type": "ra",
    "stem": "已知 Reader(Rid, Rname, Dept)、Borrow(Rid, Bid, Bdate)。写出关系代数表达式：查询来自 '经管院' 但【从未借过任何图书】的读者证号 Rid。",
    "modelAnswer": "π_{Rid}(σ_{Dept = '经管院'}(Reader)) − π_{Rid}(Borrow)",
    "keywords": [
      "π_{Rid}(σ_{Dept='经管院'}(Reader))",
      "集合差 −",
      "π_{Rid}(Borrow)"
    ],
    "explain": "先求全体经管院读者证号，再减去 Borrow 表中出现过的借书读者证号，即可精准得到经管院零借阅读者。",
    "source": "模拟卷 3｜模块 03 集合差"
  },
  {
    "id": "dbm3_ra04",
    "topic": "03",
    "diff": "hard",
    "type": "ra",
    "stem": "已知 Book(Bid, Title, Price)。在不允许使用聚合函数 MAX 的纯关系代数中，写出表达式：查询价格【最高】的图书书号、书名和价格。",
    "modelAnswer": "Book − π_{B1.Bid, B1.Title, B1.Price}(σ_{B1.Price < B2.Price}(ρ_{B1}(Book) × ρ_{B2}(Book)))",
    "keywords": [
      "ρ_{B1}(Book) × ρ_{B2}(Book)",
      "σ_{B1.Price < B2.Price}",
      "Book − 非最高价"
    ],
    "explain": "纯关系代数求极值经典模板：先用自身笛卡尔积找出所有“存在另一本书比它贵”的非最高价图书，再用全表 Book 减去非最高价集合即得最高价图书（含并列最高）。",
    "source": "模拟卷 3｜模块 03 纯关系代数求极值"
  },
  {
    "id": "dbm3_ra05",
    "topic": "03",
    "diff": "hard",
    "type": "ra",
    "stem": "已知 Reader(Rid, Rname)、Book(Bid, Title, Author)、Borrow(Rid, Bid, Bdate)。写出关系代数表达式：查询借阅了作者 '王珊' 所著【全部图书】的读者证号与姓名。",
    "modelAnswer": "π_{Rid, Rname}((π_{Rid, Bid}(Borrow) ÷ π_{Bid}(σ_{Author = '王珊'}(Book))) ⋈ Reader)",
    "keywords": [
      "π_{Rid, Bid}(Borrow) 去 Bdate",
      "÷ 除法",
      "π_{Bid}(σ_{Author='王珊'}(Book))",
      "⋈ Reader"
    ],
    "explain": "必须先用 π_{Rid, Bid}(Borrow) 去掉借阅日期 Bdate，再用条件投影 π_{Bid}(σ_{Author='王珊'}(Book)) 做除数，商表连 Reader 补回姓名。",
    "source": "模拟卷 3｜模块 03 条件除法"
  },
  {
    "id": "dbm3_sql01",
    "topic": "04",
    "diff": "easy",
    "type": "sql",
    "stem": "已知 Course(Cno, Cname, Cpno, Ccredit)。编写 SQL：查询所有课程名中包含字面百分号 '%' 的课程号和课程名，并在 Course 的 Cname 列上建立唯一值索引 ux_course_cname。",
    "modelAnswer": "SELECT Cno, Cname\nFROM Course\nWHERE Cname LIKE '%!%%' ESCAPE '!';\n\nCREATE UNIQUE INDEX ux_course_cname ON Course(Cname);",
    "keywords": [
      "LIKE '%!%%' ESCAPE '!'",
      "CREATE UNIQUE INDEX",
      "ON Course(Cname)"
    ],
    "explain": "首尾两个 % 作任意长度通配符，中间 !% 经 ESCAPE '!' 转义后匹配字面百分号 '%'；唯一值索引语法为 CREATE UNIQUE INDEX 索引名 ON 表名(列名)。",
    "source": "模拟卷 3｜Review R31 / 模块 04"
  },
  {
    "id": "dbm3_sql02",
    "topic": "04",
    "diff": "medium",
    "type": "sql",
    "stem": "已知 Student(Sno, Sname, Sdept)、SC(Sno, Cno, Grade)。编写 SQL：先创建统计各系学生选课平均分的视图 DeptAvg(Sdept, AvgGrade)，再用查询语句从该视图中查出平均分 >= 85 的院系名称及平均分（按平均分降序排列）。",
    "modelAnswer": "CREATE VIEW DeptAvg(Sdept, AvgGrade) AS\nSELECT s.Sdept, AVG(x.Grade)\nFROM Student s JOIN SC x ON s.Sno = x.Sno\nGROUP BY s.Sdept;\n\nSELECT Sdept, AvgGrade\nFROM DeptAvg\nWHERE AvgGrade >= 85\nORDER BY AvgGrade DESC;",
    "keywords": [
      "CREATE VIEW DeptAvg(Sdept, AvgGrade)",
      "GROUP BY s.Sdept",
      "WHERE AvgGrade >= 85",
      "ORDER BY AvgGrade DESC"
    ],
    "explain": "分组视图因含聚集函数必须显式声明列名清单 (Sdept, AvgGrade)；随后查询视图时可把 AvgGrade 当普通列筛选排序（DBMS 消解时会转译为 HAVING AVG(x.Grade) >= 85）。",
    "source": "模拟卷 3｜模块 04 分组视图与消解"
  },
  {
    "id": "dbm3_sql03",
    "topic": "04",
    "diff": "medium",
    "type": "sql",
    "stem": "已知 SC(Sno, Cno, Grade)、Course(Cno, Cname)。编写 SQL：用相关子查询找出每门课程中，成绩高于【本门课程】平均分的选课记录，输出课号、课名、学号与成绩。",
    "modelAnswer": "SELECT x.Cno, c.Cname, x.Sno, x.Grade\nFROM SC x\nJOIN Course c ON x.Cno = c.Cno\nWHERE x.Grade > (\n  SELECT AVG(y.Grade) FROM SC y WHERE y.Cno = x.Cno\n);",
    "keywords": [
      "JOIN Course c ON x.Cno = c.Cno",
      "WHERE y.Cno = x.Cno",
      "AVG(y.Grade)"
    ],
    "explain": "与“高于本人平均分”对偶，本题按课程关联（y.Cno = x.Cno），逐行与该门课自身的平均分比较。",
    "source": "模拟卷 3｜模块 04 相关子查询"
  },
  {
    "id": "dbm3_sql04",
    "topic": "04",
    "diff": "medium",
    "type": "sql",
    "stem": "已知 Student(Sno, Sname, Sage, Sdept)、DeptAge(Sdept, AvgAge)。编写 DML 语句：① 将 Student 表中各系的平均年龄批量统计插入 DeptAge 表；② 删除 SC 表中所有信息系（IS）学生的选课记录。",
    "modelAnswer": "INSERT INTO DeptAge(Sdept, AvgAge)\nSELECT Sdept, AVG(Sage)\nFROM Student\nGROUP BY Sdept;\n\nDELETE FROM SC\nWHERE Sno IN (\n  SELECT Sno FROM Student WHERE Sdept = 'IS'\n);",
    "keywords": [
      "INSERT INTO DeptAge(Sdept, AvgAge) SELECT",
      "不写 VALUES",
      "DELETE FROM SC WHERE Sno IN"
    ],
    "explain": "带子查询的批量插入直接接 SELECT，严禁写 VALUES；跨表条件删除通过 IN 子查询先找出 IS 系学号集合再删除 SC 对应行。",
    "source": "模拟卷 3｜模块 04 批量更新"
  },
  {
    "id": "dbm3_sql05",
    "topic": "04",
    "diff": "hard",
    "type": "sql",
    "stem": "已知 Supplier(Sno, Sname)、Part(Pno, Pname, Color)、SP(Sno, Pno, Qty)。编写 SQL：用双重 NOT EXISTS 查询供应了【全部红色零件】的供应商编号与名称。",
    "modelAnswer": "SELECT s.Sno, s.Sname\nFROM Supplier s\nWHERE NOT EXISTS (\n  SELECT 1 FROM Part p\n  WHERE p.Color = '红'\n    AND NOT EXISTS (\n      SELECT 1 FROM SP x\n      WHERE x.Sno = s.Sno AND x.Pno = p.Pno\n    )\n);",
    "keywords": [
      "双重 NOT EXISTS",
      "p.Color = '红'",
      "x.Sno = s.Sno AND x.Pno = p.Pno"
    ],
    "explain": "三层模板套用：外层遍历供应商 s → 中层遍历所有红色零件 p（条件 p.Color='红' 必须放中层）→ 内层核对 SP 中是否存在 (s, p) 供货记录。",
    "source": "模拟卷 3｜模块 04 条件全称查询"
  },
  {
    "id": "dbm3_sh01",
    "topic": "07",
    "diff": "hard",
    "type": "short",
    "stem": "结合老师重点课件原题 STJ(S, T, J)（语义：每名教师只教一门课 T → J；每名学生选定某课后对应唯一教师 (S, J) → T；每门课可由多名教师讲授），请回答：① 求出全部候选码并说明哪些是主属性；② 判定其最高范式（为何属于 3NF 但不属于 BCNF）；③ 写出分解为 BCNF 的方案并说明分解是否无损连接、是否保持函数依赖。",
    "modelAnswer": "1. 候选码与主属性：由语义得 T → J，(S, J) → T，(S, T) → J。候选码有两个：(S, J) 和 (S, T)。因此 S、T、J 三个属性全部都是主属性（不存在非主属性）。\n2. 最高范式判定：因为 STJ 没有非主属性，不可能存在非主属性对码的部分或传递依赖，所以 STJ ∈ 3NF；但非平凡函数依赖 T → J 的决定因素 T 不是超码（T+ = {T, J} ≠ U），故 STJ ∉ BCNF。因此最高范式为 3NF。\n3. BCNF 分解与性质评价：将违规依赖 T → J 拆出，分解为 R1(S, T)（主码 (S, T)）与 R2(T, J)（主码 T）。\n• 无损连接性：✅ 是无损连接，因为公共属性 R1 ∩ R2 = {T} 满足 T → J（即 R1 ∩ R2 → R2 − R1）。\n• 保持函数依赖：❌ 不保持函数依赖，因为 (S, J) → T 横跨两张表，无法在任一单一子模式内独立检验。",
    "keywords": [
      "候选码 (S,J) 和 (S,T)",
      "全为主属性故 ∈ 3NF",
      "T→J 左部非超码故 ∉ BCNF",
      "分解 R1(S,T) 与 R2(T,J)",
      "无损连接但不保依赖"
    ],
    "explain": "Review R51 必考压轴简答/分析题，答全候选码、主属性、3NF/BCNF 判定理由、拆表结果及无损/保依赖验证即可稳拿满分。",
    "source": "模拟卷 3｜Review R51 必考母题"
  },
  {
    "id": "dbm3_sh02",
    "topic": "04",
    "diff": "medium",
    "type": "short",
    "stem": "比较唯一值索引（UNIQUE INDEX）与聚集索引（CLUSTERED INDEX）的区别，说明一张基本表最多能建几个聚集索引及其原因，并指出聚集索引的适用范围。",
    "modelAnswer": "1. 唯一值索引：用于保证索引列取值不允许重复；不能对已经包含重复值的列创建唯一索引；建好后插入新记录时 DBMS 自动查重，相当于增加了 UNIQUE 约束。一张基本表上可以建多个唯一值索引。\n2. 聚集索引：要求索引项的逻辑顺序与基本表记录在磁盘上的物理存放顺序完全一致。\n3. 数量限制及原因：一张基本表【最多只能建立 1 个聚集索引】，因为同一张表的数据记录在物理存储上只能按照一种顺序排列。\n4. 适用范围：① 对某些范围/分组查询能大幅提高检索效率；② 适用于很少对基本表执行增删记录操作，且变长列很少被修改的场景。",
    "keywords": [
      "唯一索引等价 UNIQUE 约束",
      "已有重复值不能建唯一索引",
      "聚集索引顺序与物理顺序一致",
      "最多 1 个聚集索引",
      "很少增删与修改变长列"
    ],
    "explain": "精准对应 Review R31–33 全部三页内容，把限制条件和适用范围两条答全即可满分。",
    "source": "模拟卷 3｜Review R31–33"
  },
  {
    "id": "dbm3_ds01",
    "topic": "08",
    "diff": "hard",
    "type": "design",
    "stem": "【医院住院部诊疗与会诊系统】某医院计划建设住院部数据库系统，业务需求如下：\n1. 科室：科室号（DeptNo）、科室名（DeptName）、楼层地址（Location）、值班电话（Tel）；\n2. 病房：病房号（RoomNo）、床位数（Beds），每个病房只属于一个科室，一个科室拥有多个病房（1:n）；\n3. 医生：工号（DocID）、姓名（DocName）、职称（Title），每名医生只属于一个科室，一个科室有多名医生（1:n）；\n4. 病人：病历号（PatID）、姓名（PatName）、性别（Sex）、初步诊断（Diagnosis）；每名病人只入住一个病房（1:n），需记录入院日期（InDate）；每名病人由一名主管医生负责（1:n），一名医生可主管多名病人；\n5. 疑难病例需要多学科会诊：多名医生可参与对同一病人的会诊，一名医生也可参与多名病人的会诊（m:n），需记录会诊日期（ConsultDate）与会诊意见（Advice）。\n要求：① 说明为什么“病房”必须作为独立实体而不是科室的属性；② 将 E-R 模型转换为关系模式，下划线标出主码，完整注明每个外码的参照表与列。",
    "modelAnswer": "① “病房”必须作为独立实体的原因：\n• 病房自身拥有需要独立描述的多个属性（病房号 RoomNo、床位数 Beds），不可再分原则不满足；\n• 病房还需要与“病人”实体建立独立的“入住”联系（1:n），因此必须抽象为独立实体。\n\n② 转换后的关系模式（共 5 张表）：\n• 科室 Department(<u>DeptNo</u>, DeptName, Location, Tel)\n• 病房 Ward(<u>RoomNo</u>, Beds, DeptNo)\n  — 外码：DeptNo → Department(DeptNo)。\n• 医生 Doctor(<u>DocID</u>, DocName, Title, DeptNo)\n  — 外码：DeptNo → Department(DeptNo)。\n• 病人 Patient(<u>PatID</u>, PatName, Sex, Diagnosis, RoomNo, InDate, ChiefDocID)\n  — 外码：RoomNo → Ward(RoomNo)，ChiefDocID → Doctor(DocID)（“入住”和“主管”两个 1:n 联系均并入 n 端病人表，入住联系属性 InDate 随之一并放入）。\n• 会诊 Consultation(<u>DocID, PatID, ConsultDate</u>, Advice)\n  — 联合主码：(DocID, PatID, ConsultDate)（允许同一医生在不同日期对同一病人多次会诊）；外码：DocID → Doctor(DocID)，PatID → Patient(PatID)。",
    "keywords": [
      "病房有子属性且与病人有联系",
      "Ward/Doctor 含 DeptNo",
      "Patient 含 RoomNo, InDate, ChiefDocID",
      "Consultation 独立建表带 Advice",
      "主码下划线与外码参照"
    ],
    "explain": "把“实体 vs 属性划分准则”与 1:n 合并（含联系属性 InDate）、m:n 独立建表（含会诊日期与意见）综合考查，逻辑严密。",
    "source": "模拟卷 3｜Notion 题型六 套题 3"
  },
  {
    "id": "dbm4_s01",
    "topic": "01",
    "diff": "easy",
    "type": "single",
    "stem": "下列关于“数据（Data）”与“语义”关系的说法中，正确的是（  ）。",
    "options": [
      "数据是孤立的数字或字符，与语义完全独立",
      "数据的含义称为数据的语义，数据与其语义是不可分的",
      "只有字符串才需要语义，数值型数据不需要语义",
      "语义只在物理模型层存在，在概念模型层不存在"
    ],
    "answer": 1,
    "explain": "数据是描述事物的符号记录，数据的含义称为语义，数据与其语义不可分割（如脱离上下文的数字 92 无法知道是年龄、分数还是编号）。",
    "source": "模拟卷 4｜模块 01 基本概念"
  },
  {
    "id": "dbm4_s02",
    "topic": "01",
    "diff": "medium",
    "type": "single",
    "stem": "当用户提交一条 SELECT 查询后，DBMS 内部按先后顺序协同工作的核心部件通常是（  ）。",
    "options": [
      "执行引擎 → 查询编译器 → 查询优化器 → 缓冲区管理器",
      "查询编译器（语法与数据字典权限检查）→ 查询优化器（选最优执行计划）→ 执行引擎与缓冲区管理器",
      "缓冲区管理器 → 查询优化器 → 查询编译器",
      "操作系统直接跳过 DBMS 读取数据文件"
    ],
    "answer": 1,
    "explain": "查询经查询编译器解析并查阅数据字典做语法/权限检查，再交查询优化器选择代价最低的执行计划，最后由执行引擎通过缓冲区管理器存取磁盘数据块。",
    "source": "模拟卷 4｜模块 01 DBMS 内部流程"
  },
  {
    "id": "dbm4_s03",
    "topic": "02",
    "diff": "easy",
    "type": "single",
    "stem": "以下关于基本关系性质的说法中，哪一项是【错误】的？（  ）",
    "options": [
      "同一列中的各个分量必须是同类型数据，来自同一个域",
      "行的顺序无关紧要，可以任意交换而不改变关系语义",
      "列的顺序无关紧要，可以任意交换而不改变关系语义",
      "允许在表内同一行里任意出现两条完全一模一样的重复记录"
    ],
    "answer": 3,
    "explain": "Review R16–18 基本关系六性质第④条规定：任意两个元组的候选码不能取值相同，关系本质上是集合，不允许存在完全重复的元组。",
    "source": "模拟卷 4｜Review R16–18 / 模块 02"
  },
  {
    "id": "dbm4_s04",
    "topic": "02",
    "diff": "medium",
    "type": "single",
    "stem": "关系模式的形式化五元组表示为 R(U, D, DOM, F)，其中符号 U 和 F 分别表示（  ）。",
    "options": [
      "U 表示用户集合，F 表示外码集合",
      "U 表示组成该关系的属性名集合，F 表示属性间的数据依赖集合",
      "U 表示元组集合，F 表示物理文件集合",
      "U 表示域集合，F 表示函数名集合"
    ],
    "answer": 1,
    "explain": "R(U, D, DOM, F) 中：R 为关系名，U 为属性名集合，D 为域集合，DOM 为属性向域的映像集合，F 为属性间数据的依赖关系集合。",
    "source": "模拟卷 4｜模块 02 关系模式五元组"
  },
  {
    "id": "dbm4_s05",
    "topic": "03",
    "diff": "medium",
    "type": "single",
    "stem": "在关系代数的四种专门关系运算中，能够从“列的角度”切出指定属性组并自动合并去除重复行的运算是（  ）。",
    "options": [
      "选择（σ）",
      "投影（π）",
      "连接（⋈）",
      "广义笛卡尔积（×）"
    ],
    "answer": 1,
    "explain": "Review R20 四种专门关系运算：选择 σ 横向筛行，投影 π 纵向切列并自动去重，连接 ⋈ 按条件拼接，除 ÷ 表达全称包含。",
    "source": "模拟卷 4｜Review R20 / 模块 03"
  },
  {
    "id": "dbm4_s06",
    "topic": "04",
    "diff": "easy",
    "type": "single",
    "stem": "SQL 高度非过程化的直接含义和带来的好处是（  ）。",
    "options": [
      "用户必须显式指定磁盘索引和物理存取路径，以便手动调优",
      "用户只需提出“做什么”而不必指明“怎么做”和存取路径，从而减轻用户负担并提高数据独立性",
      "SQL 每次只能操作一条记录，必须用循环语句逐行处理",
      "SQL 只能以嵌入式方式编写，不能交互运行"
    ],
    "answer": 1,
    "explain": "Review R27 原文：使用 SQL 时用户只需说明“做什么（what to do）”而无需指明“怎么做（how to do it）”及存取路径，有助于提高逻辑独立性与物理独立性。",
    "source": "模拟卷 4｜Review R27 / 模块 04"
  },
  {
    "id": "dbm4_s07",
    "topic": "04",
    "diff": "medium",
    "type": "single",
    "stem": "下列 SQL 数据类型中，最适合精确存储商品单价或金额（避免二进制浮点数精度误差）的是（  ）。",
    "options": [
      "FLOAT",
      "REAL",
      "NUMERIC(10, 2) 或 DECIMAL(10, 2)",
      "DOUBLE PRECISION"
    ],
    "answer": 2,
    "explain": "NUMERIC(p, s) / DECIMAL(p, s) 为定点数精确小数类型，总位数 p、小数位 s，避免 REAL/FLOAT/DOUBLE 的近似浮点误差。",
    "source": "模拟卷 4｜模块 04 数据类型"
  },
  {
    "id": "dbm4_s08",
    "topic": "05",
    "diff": "easy",
    "type": "single",
    "stem": "关于强制存取控制（MAC）的特点与典型适用领域，下列说法正确的是（  ）。",
    "options": [
      "用户可以自由通过 GRANT 语句把机密表转授给公开级用户",
      "安全性更高、用户无法直接感知或控制，适用于有严格固定密级划分的军事与政府部门",
      "MAC 在 TCSEC 标准中从 C1 级开始强制要求",
      "MAC 只保护数据文件，不保护基本表和视图"
    ],
    "answer": 1,
    "explain": "Review R45 原文：MAC 提供更高安全级别、用户不能直接感知或控制，适用于具有严格固定保密分级的军事部门与政府部门。",
    "source": "模拟卷 4｜Review R45 / 模块 05"
  },
  {
    "id": "dbm4_s09",
    "topic": "06",
    "diff": "medium",
    "type": "single",
    "stem": "为了满足元组级完整性约束“男生姓名不能以 'Ms.' 开头”，以下建表时的表级 CHECK 约束写法正确的是（  ）。",
    "options": [
      "CHECK (Ssex = 'Male' AND Sname NOT LIKE 'Ms.%')",
      "CHECK (Ssex = 'Female' OR Sname NOT LIKE 'Ms.%')",
      "CHECK (Ssex = 'Male' OR Sname LIKE 'Ms.%')",
      "CHECK (Ssex = 'Female' AND Sname LIKE 'Ms.%')"
    ],
    "answer": 1,
    "explain": "逻辑蕴涵“若 P（男生）则 Q（不以 Ms. 开头）”等价于“¬P ∨ Q”，即 Ssex = 'Female' OR Sname NOT LIKE 'Ms.%'；A 项会误把所有女生全部拒绝入库！",
    "source": "模拟卷 4｜模块 06 元组级 CHECK 约束"
  },
  {
    "id": "dbm4_s10",
    "topic": "07",
    "diff": "medium",
    "type": "single",
    "stem": "在关系规范化理论中，使用 Armstrong 公理将函数依赖集 F = {A → BC, B → C, A → C, AB → C} 化简为最小函数依赖集（正则覆盖）Fm，最终结果是（  ）。",
    "options": [
      "{A → B, A → C}",
      "{A → B, B → C}",
      "{A → BC, B → C}",
      "{AB → C, B → C}"
    ],
    "answer": 1,
    "explain": "三步化简：① 右部单属性化得 {A→B, A→C, B→C, AB→C}；② A→C 可由 A→B→C 推出故删，AB→C 可由 B→C 推出故删；③ 左部皆单属性无需再删，得 Fm = {A → B, B → C}。",
    "source": "模拟卷 4｜模块 07 最小函数依赖集"
  },
  {
    "id": "dbm4_s11",
    "topic": "08",
    "diff": "easy",
    "type": "single",
    "stem": "在数据库需求分析阶段，对数据库中数据的描述（元数据，而非数据本身），包含数据项、数据结构、数据流、数据存储与处理过程五项内容的核心文档是（  ）。",
    "options": [
      "E-R 概念图",
      "数据字典（Data Dictionary）",
      "物理索引清单",
      "事务日志文件"
    ],
    "answer": 1,
    "explain": "数据字典（DD）是需求分析最核心产出物，保存关于数据的元数据定义（数据项、数据结构、数据流、数据存储、处理过程），贯穿后续所有设计阶段。",
    "source": "模拟卷 4｜模块 08 需求分析与数据字典"
  },
  {
    "id": "dbm4_s12",
    "topic": "08",
    "diff": "medium",
    "type": "single",
    "stem": "电商订单表运行一年后磁盘产生大量碎片，DBA 凌晨执行物理空间重排和碎片整理，期间表名、列名、索引结构及所有业务 SQL 代码均未改动。这项运维工作属于（  ）。",
    "options": [
      "数据库重构（Reconstruction）",
      "数据库重组（Reorganization）",
      "概念结构设计",
      "垂直模式分解"
    ],
    "answer": 1,
    "explain": "数据库重组（Reorganization）不改变逻辑模式和内模式，仅整理物理存储空间与回收碎片；修改表结构、增删列或拆表则属于数据库重构（Reconstruction）。",
    "source": "模拟卷 4｜模块 08 重组 vs 重构"
  },
  {
    "id": "dbm4_s13",
    "topic": "09",
    "diff": "medium",
    "type": "single",
    "stem": "某数据库系统发生系统断电故障（软故障），重启扫描日志时发现：在最近检查点 tc 之前已 COMMIT 的事务为 T1；在 tc 时活跃且崩溃前已 COMMIT 的事务为 T2；在 tc 时活跃但崩溃前尚未 COMMIT 的事务为 T3。重启恢复应如何处理 T1、T2、T3？（  ）",
    "options": [
      "T1 跳过；T2 正序 REDO；T3 倒序 UNDO",
      "T1 正序 REDO；T2 正序 REDO；T3 倒序 UNDO",
      "T1 倒序 UNDO；T2 跳过；T3 正序 REDO",
      "T1、T2、T3 全部需要倒序 UNDO"
    ],
    "answer": 0,
    "explain": "检查点机制已将 tc 之前提交的 T1 修改全部刷盘，重启可直接跳过；tc 后崩溃前提交的 T2 需正序 REDO 补齐；崩溃前未提交的 T3 需倒序 UNDO 撤销。",
    "source": "模拟卷 4｜模块 09 检查点恢复"
  },
  {
    "id": "dbm4_s14",
    "topic": "09",
    "diff": "medium",
    "type": "single",
    "stem": "某系统初值 A = 100，B = 50。落盘日志依次为：<T1, START>、<T1, A, 100, 80>、<T2, START>、<T2, B, 50, 70>、<T1, COMMIT>、<T2, B, 70, 90> 后发生断电崩溃。重启恢复完成后，A 和 B 的正确值为（  ）。",
    "options": [
      "A = 100，B = 50",
      "A = 80，B = 50",
      "A = 80，B = 70",
      "A = 80，B = 90"
    ],
    "answer": 1,
    "explain": "T1 已提交进 REDO 队列，正序重做后 A = 80；T2 未提交进 UNDO 队列，必须倒序撤销（先恢复 B=70，再恢复 B=50），最终 A = 80、B = 50。",
    "source": "模拟卷 4｜模块 09 日志恢复手算"
  },
  {
    "id": "dbm4_s15",
    "topic": "09",
    "diff": "medium",
    "type": "single",
    "stem": "在并发控制的三级封锁协议中，二级封锁协议（改前加 X 锁至结束；读前加 S 锁、读完即释放）能防止哪些并发异常？（  ）",
    "options": [
      "只能防止丢失修改",
      "能防止丢失修改和读脏数据，但不能防止不可重复读",
      "能同时防止丢失修改、读脏数据和不可重复读",
      "三种并发异常都不能防止"
    ],
    "answer": 1,
    "explain": "二级封锁协议读前需加 S 锁，遇写事务的 X 锁会阻塞，从而防止读脏数据；但读完立即释放 S 锁，间隙中他事务可改写并提交，故仍会出现不可重复读（需三级封锁持 S 锁至事务结束方可防止）。",
    "source": "模拟卷 4｜模块 09 三级封锁协议"
  },
  {
    "id": "dbm4_j01",
    "topic": "01",
    "diff": "easy",
    "type": "judge",
    "stem": "当数据库的全局逻辑结构（模式）发生变化时，DBA 修改外模式 / 模式映像使外模式保持不变，从而应用程序无需修改，这保证了数据的逻辑独立性。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 0,
    "explain": "正确！Review R9 原文精确定义了外模式/模式映像如何保证数据的逻辑独立性。",
    "source": "模拟卷 4｜Review R9 / 模块 01"
  },
  {
    "id": "dbm4_j02",
    "topic": "02",
    "diff": "easy",
    "type": "judge",
    "stem": "在关系模型中，同一个属性列内的所有分量必须具有相同的数据类型并来自同一个域，这一性质称为“列是同质的”。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 0,
    "explain": "正确！Review R16 基本关系性质第①条：The columns are homogeneous（列是同质的）。",
    "source": "模拟卷 4｜Review R16 / 模块 02"
  },
  {
    "id": "dbm4_j03",
    "topic": "03",
    "diff": "medium",
    "type": "judge",
    "stem": "在关系代数中，交运算（R ∩ S）不是独立的基本运算，它可以完全用两次差运算等价表示为 R − (R − S)。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 0,
    "explain": "正确！R − S 是只在 R 中不在 S 中的部分，再用 R 减去它即剩下既在 R 又在 S 中的公共部分 R ∩ S。",
    "source": "模拟卷 4｜模块 03 集合交派生"
  },
  {
    "id": "dbm4_j04",
    "topic": "04",
    "diff": "easy",
    "type": "judge",
    "stem": "SQL 中如果建表后发现漏掉一列，使用 ALTER TABLE Student ADD Email VARCHAR(80); 增加新列后，表中原有历史记录在该新列上的默认值为 NULL。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 0,
    "explain": "正确！未指定 DEFAULT 值时，新增列对原表已有元组一律填入空值 NULL。",
    "source": "模拟卷 4｜模块 04 ALTER TABLE"
  },
  {
    "id": "dbm4_j05",
    "topic": "04",
    "diff": "medium",
    "type": "judge",
    "stem": "在 SQL 视图定义末尾加上 WITH CHECK OPTION 后，凡是会导致新增或修改后的元组不再满足视图 WHERE 条件的写入操作，都会被 DBMS 自动拒绝。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 0,
    "explain": "正确！WITH CHECK OPTION 相当于给视图加了“门卫”，确保通过视图插入或修改的行仍满足视图定义中的筛选条件。",
    "source": "模拟卷 4｜模块 04 WITH CHECK OPTION"
  },
  {
    "id": "dbm4_j06",
    "topic": "05",
    "diff": "medium",
    "type": "judge",
    "stem": "在自主存取控制（DAC）中，如果 DBA 执行 REVOKE SELECT ON SC FROM PUBLIC; 收回全体用户的查询权，则此前被 DBA 单独授予 SELECT 权限的用户 U1 也会一并失去该权限。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 1,
    "explain": "错误！从 PUBLIC 收回权限不会影响用户通过其他独立授权途径（如单独授给 U1）获得的合法权限。",
    "source": "模拟卷 4｜模块 05 DAC 收回独立来源"
  },
  {
    "id": "dbm4_j07",
    "topic": "05",
    "diff": "medium",
    "type": "judge",
    "stem": "在数据库安全审计机制中，因为审计能追踪所有越权操作，所以 TCSEC C2 级要求数据库默认无条件开启对每一条查询语句的全量审计。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 1,
    "explain": "错误！审计会消耗大量 CPU 与磁盘 I/O 资源，C2 级要求系统具备“可开关配置的审计功能”，由 DBA 按需对关键敏感对象开启。",
    "source": "模拟卷 4｜模块 05 审计开销"
  },
  {
    "id": "dbm4_j08",
    "topic": "06",
    "diff": "medium",
    "type": "judge",
    "stem": "触发器既可以直接定义在基本表上，也可以直接定义在包含 GROUP BY 的普通分组视图上，并且需要用户在每次 SQL 执行后手动调用激活。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 1,
    "explain": "错误！触发器只能定义在基本表上，且由数据库服务器在发生指定 INSERT/UPDATE/DELETE 事件时自动激活执行，不由用户手动调用。",
    "source": "模拟卷 4｜模块 06 触发器基本规则"
  },
  {
    "id": "dbm4_j09",
    "topic": "07",
    "diff": "medium",
    "type": "judge",
    "stem": "在关系规范化理论中，凡是满足 4NF 的关系模式必定也满足 BCNF、3NF、2NF 和 1NF。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 0,
    "explain": "正确！Review R50 同心圆图清晰展示严格包含链：1NF ⊃ 2NF ⊃ 3NF ⊃ BCNF ⊃ 4NF ⊃ 5NF。",
    "source": "模拟卷 4｜Review R50 / 模块 07"
  },
  {
    "id": "dbm4_j10",
    "topic": "08",
    "diff": "medium",
    "type": "judge",
    "stem": "在把 1:n 联系“仓库—职工（工作）”转换为独立关系模式 Work(Eno, Wno) 时，其主码应设为联合主码 (Eno, Wno)。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 1,
    "explain": "错误！Review R68 与 R76 强调：1:n 联系独立建表时，主码只能取 n 端（多端）实体的主码 Eno！若设为 (Eno, Wno) 会允许同一职工在多个仓库工作，破坏 1:n 约束。",
    "source": "模拟卷 4｜Review R68 & R76 / 模块 08"
  },
  {
    "id": "dbm4_j11",
    "topic": "08",
    "diff": "medium",
    "type": "judge",
    "stem": "合并多个局部 E-R 图后得到的初步 E-R 图，必须经过“消除不必要的冗余”步骤，才能得到最终的基本 E-R 图。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 0,
    "explain": "正确！Review R64 流程图：Sub-ER diagram —(Merge)→ Preliminary ER diagram —(Eliminate unnecessary redundancy)→ Basic ER diagram。",
    "source": "模拟卷 4｜Review R64 / 模块 08"
  },
  {
    "id": "dbm4_j12",
    "topic": "08",
    "diff": "medium",
    "type": "judge",
    "stem": "在大型数据库系统开发中，通常采用“自底向上”做需求分析、“自顶向下”合并分 E-R 图做概念结构设计。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 1,
    "explain": "错误！顺序写反了：黄金开发策略是“自顶向下（Top-down）”做需求分析（结构化分解），再“自底向上（Bottom-up）”先画各部门分 E-R 图并合并成全局 E-R 图。",
    "source": "模拟卷 4｜模块 08 开发策略"
  },
  {
    "id": "dbm4_j13",
    "topic": "09",
    "diff": "easy",
    "type": "judge",
    "stem": "在关系数据库中，一个事务既可以是一条单独的 SQL 语句，也可以是一组 SQL 语句或整个应用程序，且用户未显式定义时 DBMS 会按默认规则自动划分事务。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 0,
    "explain": "正确！Review R78–79 完整说明了事务的粒度范围以及显式定义与隐式划分两种方式。",
    "source": "模拟卷 4｜Review R78–79 / 模块 09"
  },
  {
    "id": "dbm4_j14",
    "topic": "09",
    "diff": "medium",
    "type": "judge",
    "stem": "采用数据库镜像（Database Mirror）后，因为主盘更新会实时复制到镜像盘，所以即便发生人为误删表也能直接从镜像盘找回历史数据，无需再做定期备份。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 1,
    "explain": "错误！数据库镜像用于提高无故障时的并发读性能和介质故障时的自动不停机恢复，但逻辑误删操作也会被实时同步到镜像盘，因此绝不能替代定期历史备份。",
    "source": "模拟卷 4｜模块 09 数据库镜像"
  },
  {
    "id": "dbm4_j15",
    "topic": "09",
    "diff": "medium",
    "type": "judge",
    "stem": "在并发控制中，活锁（饥饿）可以通过“先来先服务（FCFS）”策略缓解，而死锁检测常用“事务等待图”判断是否存在回路。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 0,
    "explain": "正确！FCFS 防止某事务一直被插队饿死（活锁）；事务等待图中有环说明发生循环互等（死锁），解除时选取撤销代价最小的事务回滚。",
    "source": "模拟卷 4｜模块 09 活锁与死锁"
  },
  {
    "id": "dbm4_ra01",
    "topic": "03",
    "diff": "easy",
    "type": "ra",
    "stem": "已知企业项目库：Dept(Dno, Dname)、Emp(Eno, Ename, Dno, Sal)、Project(Pno, Pname)、WorksOn(Eno, Pno, Hours)。写出关系代数表达式：查询在 'D1' 部门且月薪 Sal >= 15000 的员工工号和姓名。",
    "modelAnswer": "π_{Eno, Ename}(σ_{Dno = 'D1' ∧ Sal >= 15000}(Emp))",
    "keywords": [
      "σ_{Dno='D1' ∧ Sal>=15000}",
      "π_{Eno, Ename}"
    ],
    "explain": "先按部门与月薪合取筛选 Emp，再投影输出工号和姓名。",
    "source": "模拟卷 4｜模块 03 企业项目场景"
  },
  {
    "id": "dbm4_ra02",
    "topic": "03",
    "diff": "medium",
    "type": "ra",
    "stem": "已知 Dept(Dno, Dname)、Emp(Eno, Ename, Dno, Sal)、Project(Pno, Pname)、WorksOn(Eno, Pno, Hours)。写出优化后的关系代数表达式：查询参与了项目名为 '智慧校园' 且投入工时 Hours > 40 的员工姓名及所在部门名。",
    "modelAnswer": "π_{Ename, Dname}(π_{Eno}(π_{Pno}(σ_{Pname = '智慧校园'}(Project)) ⋈ σ_{Hours > 40}(WorksOn)) ⋈ π_{Eno, Ename, Dno}(Emp) ⋈ Dept)",
    "keywords": [
      "σ_{Pname='智慧校园'}(Project)",
      "σ_{Hours>40}(WorksOn)",
      "⋈ Emp ⋈ Dept",
      "π_{Ename, Dname}"
    ],
    "explain": "将项目名筛选和工时筛选分别下推到 Project 与 WorksOn 中，逐层自然连接 Emp 和 Dept 并投影输出 Ename、Dname。",
    "source": "模拟卷 4｜模块 03 四表连接优化"
  },
  {
    "id": "dbm4_ra03",
    "topic": "03",
    "diff": "medium",
    "type": "ra",
    "stem": "已知 Emp(Eno, Ename, Dno, Sal)、WorksOn(Eno, Pno, Hours)。写出关系代数表达式：查询至少参与了【2 个不同项目】的员工工号（用自身改名与笛卡尔积实现）。",
    "modelAnswer": "π_{W1.Eno}(σ_{W1.Eno = W2.Eno ∧ W1.Pno ≠ W2.Pno}(ρ_{W1}(WorksOn) × ρ_{W2}(WorksOn)))",
    "keywords": [
      "ρ_{W1}(WorksOn) × ρ_{W2}(WorksOn)",
      "W1.Eno = W2.Eno",
      "W1.Pno ≠ W2.Pno"
    ],
    "explain": "同一工号在两份 WorksOn 副本中匹配到两个不同项目号（Pno ≠），即表明该员工至少参与了 2 个项目。",
    "source": "模拟卷 4｜模块 03 自身连接"
  },
  {
    "id": "dbm4_ra04",
    "topic": "03",
    "diff": "medium",
    "type": "ra",
    "stem": "已知 Emp(Eno, Ename, Dno, Sal)、WorksOn(Eno, Pno, Hours)。写出关系代数表达式：查询参与了 'P1' 项目或 'P2' 项目，但【没有】参与 'P3' 项目的员工工号。",
    "modelAnswer": "(π_{Eno}(σ_{Pno = 'P1' ∨ Pno = 'P2'}(WorksOn))) − π_{Eno}(σ_{Pno = 'P3'}(WorksOn))",
    "keywords": [
      "Pno='P1' ∨ Pno='P2'（或 ∪）",
      "集合差 −",
      "σ_{Pno='P3'}(WorksOn)"
    ],
    "explain": "先求参与 P1 或 P2 的工号并集，再减去参与 P3 的工号集合；切勿写成 Pno ≠ 'P3' 混入单行条件。",
    "source": "模拟卷 4｜模块 03 并与差组合"
  },
  {
    "id": "dbm4_ra05",
    "topic": "03",
    "diff": "hard",
    "type": "ra",
    "stem": "已知 Emp(Eno, Ename)、Project(Pno, Pname)、WorksOn(Eno, Pno, Hours)。要求【不使用除号 ÷】，仅用 5 种基本运算写出表达式：查询参与了【全部项目】的员工工号。",
    "modelAnswer": "π_{Eno}(Emp) − π_{Eno}((π_{Eno}(Emp) × π_{Pno}(Project)) − π_{Eno, Pno}(WorksOn))",
    "keywords": [
      "π_{Eno}(Emp) × π_{Pno}(Project)",
      "减去 π_{Eno, Pno}(WorksOn)",
      "全集 π_{Eno}(Emp) 减去缺项黑名单"
    ],
    "explain": "5 种基本运算等价除法四步法：① 理想全参与表 Emp × Project；② 减去实际表 π_{Eno,Pno}(WorksOn) 得缺项记录；③ 投影 Eno 得至少缺 1 个项目的黑名单；④ 用全体员工减去黑名单即得全参与员工。",
    "source": "模拟卷 4｜模块 03 基本运算等价除法"
  },
  {
    "id": "dbm4_sql01",
    "topic": "04",
    "diff": "easy",
    "type": "sql",
    "stem": "已知 Reader(Rid, Rname, Dept)、Book(Bid, Title, Author, Price)、Borrow(Rid, Bid, Bdate, ReturnDate)。编写 SQL：查询尚未归还（ReturnDate 为空）的借阅记录对应的读者姓名、图书书名与借阅日期，按借阅日期升序排列。",
    "modelAnswer": "SELECT r.Rname, b.Title, x.Bdate\nFROM Borrow x\nJOIN Reader r ON x.Rid = r.Rid\nJOIN Book b ON x.Bid = b.Bid\nWHERE x.ReturnDate IS NULL\nORDER BY x.Bdate ASC;",
    "keywords": [
      "三表 JOIN",
      "x.ReturnDate IS NULL",
      "ORDER BY x.Bdate ASC"
    ],
    "explain": "通过 Borrow 连接 Reader 和 Book 获取姓名与书名，未归还必须用 IS NULL 判空（严禁写 = NULL）。",
    "source": "模拟卷 4｜模块 04 多表连接与判空"
  },
  {
    "id": "dbm4_sql02",
    "topic": "04",
    "diff": "medium",
    "type": "sql",
    "stem": "已知 Reader(Rid, Rname, Dept)、Borrow(Rid, Bid, Bdate, ReturnDate)。编写 SQL：使用左外连接查出所有【从未借过任何图书】的读者证号、姓名与学院。",
    "modelAnswer": "SELECT r.Rid, r.Rname, r.Dept\nFROM Reader r\nLEFT OUTER JOIN Borrow x ON r.Rid = x.Rid\nWHERE x.Rid IS NULL;",
    "keywords": [
      "LEFT OUTER JOIN Borrow x",
      "ON r.Rid = x.Rid",
      "WHERE x.Rid IS NULL"
    ],
    "explain": "“LEFT JOIN + WHERE 右表主码 IS NULL”是专门捕获左表悬浮元组（零借阅读者）的高效经典反连接写法。",
    "source": "模拟卷 4｜模块 04 左外反连接"
  },
  {
    "id": "dbm4_sql03",
    "topic": "04",
    "diff": "medium",
    "type": "sql",
    "stem": "已知 Emp(Eno, Ename, Dno, Sal)。编写 SQL：先创建视图 DeptMaxSal(Dno, MaxSal) 统计各部门最高工资，再利用该视图查询每个部门获得最高工资的员工工号、姓名、部门号与工资。",
    "modelAnswer": "CREATE VIEW DeptMaxSal(Dno, MaxSal) AS\nSELECT Dno, MAX(Sal)\nFROM Emp\nGROUP BY Dno;\n\nSELECT e.Eno, e.Ename, e.Dno, e.Sal\nFROM Emp e\nJOIN DeptMaxSal v ON e.Dno = v.Dno AND e.Sal = v.MaxSal;",
    "keywords": [
      "CREATE VIEW DeptMaxSal(Dno, MaxSal)",
      "MAX(Sal) GROUP BY Dno",
      "e.Dno = v.Dno AND e.Sal = v.MaxSal"
    ],
    "explain": "Review R37 VMGRADE 经典迁移：先按部门分组建视图求极值，再按“同部门且工资等于最高值”双条件回连原表取员工详情（并列最高也能全取出）。",
    "source": "模拟卷 4｜Review R37 迁移"
  },
  {
    "id": "dbm4_sql04",
    "topic": "06",
    "diff": "medium",
    "type": "sql",
    "stem": "编写约束与断言 SQL：① 修改 Student 表，先删除名为 C3 的旧年龄检查约束，再新增同名约束 C3 要求年龄小于 40；② 创建全局断言 ASSE_SC_CNUM，限制每门课程选课人数最多 60 人。",
    "modelAnswer": "ALTER TABLE Student DROP CONSTRAINT C3;\nALTER TABLE Student ADD CONSTRAINT C3 CHECK (Sage < 40);\n\nCREATE ASSERTION ASSE_SC_CNUM\nCHECK (60 >= ALL (\n  SELECT COUNT(*) FROM SC GROUP BY Cno\n));",
    "keywords": [
      "DROP CONSTRAINT C3",
      "ADD CONSTRAINT C3 CHECK (Sage < 40)",
      "CREATE ASSERTION",
      "60 >= ALL (SELECT COUNT(*) FROM SC GROUP BY Cno)"
    ],
    "explain": "SQL 不能直接修改约束，须按名先 DROP 再 ADD；全局人数上限用断言配合 >= ALL 分组统计子查询实现。",
    "source": "模拟卷 4｜模块 06 命名约束与断言"
  },
  {
    "id": "dbm4_sql05",
    "topic": "09",
    "diff": "medium",
    "type": "sql",
    "stem": "已知账户表 Account(ID, Balance)。编写一个显式事务代码块：从账户 'A' 转出 500 元到账户 'B' 并提交；另编写一个 AFTER 行级触发器 Log_Sal_Change，当 Teacher(Eno, Sal) 的 Sal 列被修改且新旧工资不等时，自动向 Sal_log(Eno, OldSal, NewSal) 插入审计记录。",
    "modelAnswer": "BEGIN TRANSACTION;\n  UPDATE Account SET Balance = Balance - 500 WHERE ID = 'A';\n  UPDATE Account SET Balance = Balance + 500 WHERE ID = 'B';\nCOMMIT;\n\nCREATE TRIGGER Log_Sal_Change\nAFTER UPDATE OF Sal ON Teacher\nFOR EACH ROW\nBEGIN\n  IF OLD.Sal <> NEW.Sal THEN\n    INSERT INTO Sal_log(Eno, OldSal, NewSal)\n    VALUES (NEW.Eno, OLD.Sal, NEW.Sal);\n  END IF;\nEND;",
    "keywords": [
      "BEGIN TRANSACTION ... COMMIT",
      "AFTER UPDATE OF Sal ON Teacher",
      "FOR EACH ROW",
      "OLD.Sal <> NEW.Sal"
    ],
    "explain": "显式事务块保证转账原子性；审计日志需在修改落盘成功后再写入，故用 AFTER UPDATE OF Sal，行级触发器可同时读取 OLD 与 NEW。",
    "source": "模拟卷 4｜Review R79 & 模块 06"
  },
  {
    "id": "dbm4_sh01",
    "topic": "08",
    "diff": "medium",
    "type": "short",
    "stem": "简述在概念结构设计中合并多个局部 E-R 图时会遇到哪三类冲突（写出 7 种细分情形）以及各自的解决原则，并说明如何消除初步 E-R 图中的冗余。",
    "modelAnswer": "1. 三类冲突（共 7 种细分）及解法：\n① 属性冲突：包括【属性域冲突】（数据类型、取值范围或取值集合不同）与【属性取值单位冲突】（如 kg 与 g）；通常通过协商讨论统一标准解决。\n② 命名冲突：包括【同名异义】（不同对象在局部应用中同名）与【异名同义】（同一对象在不同局部应用中起不同名字）；通过协商讨论统一命名规范解决。\n③ 结构冲突：包括三种——\n  • 同一对象在不同应用中具有不同抽象（一处为实体、另一处为属性）→ 按实体/属性划分准则统一转换；\n  • 同一实体在不同局部视图中属性组成或排列顺序不同 → 取各分 E-R 图属性的【并集】并调整顺序；\n  • 实体间联系在不同局部视图中呈现不同类型（如一处 m:n、一处 1:n）→ 依据应用语义综合调整（通常取更一般者）。\n2. 消除冗余方法：通过分析方法（依据数据字典和 DFD 去掉可由其他属性或联系导出的冗余属性与冗余联系）以及规范化理论（利用函数依赖消冗余），从初步 E-R 图得到基本 E-R 图。",
    "keywords": [
      "属性冲突(域/单位)",
      "命名冲突(同名异义/异名同义)",
      "结构冲突(抽象/属性并集/联系类型)",
      "消除冗余得基本 E-R 图"
    ],
    "explain": "逐页对应 Review R58–64，把 3 大类 7 种细分及解决方法写完整即可拿满分。",
    "source": "模拟卷 4｜Review R58–64"
  },
  {
    "id": "dbm4_sh02",
    "topic": "09",
    "diff": "hard",
    "type": "short",
    "stem": "简述数据库系统的四类主要故障，并分别说明事务故障、系统故障和介质故障的标准恢复步骤以及预写日志（WAL）原则的重要性。",
    "modelAnswer": "1. 四类故障：事务内部故障、系统故障（软故障，如断电/蓝屏）、介质故障（硬故障，如磁盘损坏）、计算机病毒。\n2. 三类故障标准恢复步骤：\n① 事务故障（系统自动完成）：反向扫描日志查找该事务的更新操作 → 逐条执行逆操作（写回更新前旧值）→ 直至读到 BEGIN TRANSACTION 结束。\n② 系统故障（重启自动完成）：正向扫描日志构造 REDO 队列（有 BEGIN 和 COMMIT）与 UNDO 队列（只有 BEGIN 无 COMMIT）→ 反向扫描对 UNDO 队列执行撤销 → 正向扫描对 REDO 队列执行重做。\n③ 介质故障（需 DBA 介入重装副本与日志，再由 DBMS 执行）：重装最新后备副本及对应日志文件 → 重做（REDO）已完成的事务。\n3. 预写日志（WAL）原则：必须先将修改记录写入稳定日志文件，后将修改数据写回数据库；否则若脏页先落盘、日志未落盘就断电，重启时因缺乏修改前旧值将无法完成 UNDO 恢复。",
    "keywords": [
      "四类故障",
      "事务故障反向扫描逆操作",
      "系统故障倒序 UNDO + 正序 REDO",
      "介质故障重装副本+重放日志",
      "先写日志后写数据库 WAL"
    ],
    "explain": "紧扣模块 09 课件恢复步骤原话，按“分类—步骤—WAL 原理”三段式作答条理极清晰。",
    "source": "模拟卷 4｜模块 09 恢复技术"
  },
  {
    "id": "dbm4_ds01",
    "topic": "08",
    "diff": "hard",
    "type": "design",
    "stem": "【工程供应 SPJ 与项目负责系统】某大型工程企业建设供应链管理数据库：\n1. 供应商：供应商号（Sno）、名称（Sname）、所在城市（City）；\n2. 零件：零件号（Pno）、零件名（Pname）、颜色（Color）、单重（Weight）；\n3. 工程项目：项目号（Jno）、项目名（Jname）、预算金额（Budget）；\n4. 员工：工号（Eno）、姓名（Ename）、职级（Level）；每个工程项目设 1 名项目负责人（由员工担任），每名员工最多负责 1 个工程项目（1:1），且需记录任命日期（AppointDate）；此外每个项目有多名普通参与员工，一名员工可同时参与多个项目（m:n），记录分担比例（Ratio）；\n5. 供应业务：供应商为特定工程项目供应特定零件（三元联系 m:n:p），记录供应数量（Qty）。\n要求：① 解释为什么“供应”三元联系不能拆成（供应商-零件）、（零件-项目）、（供应商-项目）三张二元表；② 写出完整的转换后关系模式，用下划线标出主码，注明所有外码和 UNIQUE 约束。",
    "modelAnswer": "① 三元联系不可拆成三张二元表的原因：\n• 若把三元供应拆成三张二元表，仅能知道“某供应商供过某零件、某项目用过某零件、某供应商服务过某项目”，却丢失了“哪家供应商向哪个具体项目供了哪种零件以及具体数量”的三元绑定语义；三张二元表做自然连接还原时会产生从未真实发生的虚假供应元组（有损连接），且供应数量 Qty 无处挂载。\n\n② 转换后的关系模式（共 6 张表）：\n• 供应商 Supplier(<u>Sno</u>, Sname, City)\n• 零件 Part(<u>Pno</u>, Pname, Color, Weight)\n• 员工 Employee(<u>Eno</u>, Ename, Level)\n• 工程项目 Project(<u>Jno</u>, Jname, Budget, LeaderEno, AppointDate)\n  — 外码：LeaderEno → Employee(Eno)，并加 UNIQUE 约束保证 1:1（AppointDate 随 1:1 联系并入项目表）。\n• 项目参与 Participation(<u>Eno, Jno</u>, Ratio)\n  — 联合主码：(Eno, Jno)；外码：Eno → Employee(Eno)，Jno → Project(Jno)。\n• 供应 SPJ(<u>Sno, Pno, Jno</u>, Qty)\n  — 三列联合主码：(Sno, Pno, Jno)；外码：Sno → Supplier(Sno)，Pno → Part(Pno)，Jno → Project(Jno)。",
    "keywords": [
      "拆二元表产生虚假元组/有损连接",
      "Project 含 LeaderEno UNIQUE 与 AppointDate",
      "Participation(Eno, Jno, Ratio)",
      "SPJ 三列联合主码 (Sno, Pno, Jno)",
      "外码参照完整"
    ],
    "explain": "完整覆盖 E-R 转换准则 ①②④⑤，重点突出三元联系不可拆解的本质论证与 1:1 联系属性（AppointDate）的归属。",
    "source": "模拟卷 4｜Review R72 & Notion 题型六 套题 4"
  },
  {
    "id": "dbm5_s01",
    "topic": "01",
    "diff": "medium",
    "type": "single",
    "stem": "下列四组概念中，分别对应数据库“外模式、模式、内模式”的是（  ）。",
    "options": [
      "基本表、视图、索引",
      "视图、基本表、存储文件与索引",
      "E-R 图、关系模式、视图",
      "应用程序、DBMS、操作系统"
    ],
    "answer": 1,
    "explain": "SQL 与三级模式的经典映射关系：视图 ≈ 外模式（局部逻辑视图），基本表 ≈ 模式（全局逻辑结构），存储文件与索引 ≈ 内模式（物理存储结构）。",
    "source": "模拟卷 5｜模块 01 & 04 综合"
  },
  {
    "id": "dbm5_s02",
    "topic": "02",
    "diff": "medium",
    "type": "single",
    "stem": "在关系模型中，下列关于“码（Key）”包含关系的表述正确的是（  ）。",
    "options": [
      "主码 ⊂ 候选码 ⊂ 超码（主码一定是候选码，候选码一定是超码）",
      "超码 ⊂ 候选码 ⊂ 主码",
      "外码一定是本表的主码",
      "所有超码都不包含多余属性"
    ],
    "answer": 0,
    "explain": "超码只需满足唯一性（可含多余列）；候选码是最小的超码（满足唯一性与最小性）；主码是从多个候选码中选定的 1 个。故主码 ⊆ 候选码 ⊆ 超码。",
    "source": "模拟卷 5｜模块 02 码包含层级"
  },
  {
    "id": "dbm5_s03",
    "topic": "02",
    "diff": "medium",
    "type": "single",
    "stem": "某教务系统规定课程学分 Ccredit 仅允许取离散集合 {1, 2, 3, 4, 6} 中的值。若教务员录入一门学分为 5 的新课程而被系统拦截，这属于哪类数据完整性约束在起作用？（  ）",
    "options": [
      "实体完整性",
      "参照完整性",
      "用户定义的完整性",
      "强制存取控制"
    ],
    "answer": 2,
    "explain": "Review R6 定义：用户定义的完整性是指针对具体应用领域对关系中各属性取值的特定语义限制（如学分限定在 {1,2,3,4,6}、成绩 0～100）。",
    "source": "模拟卷 5｜Review R6 / 模块 02"
  },
  {
    "id": "dbm5_s04",
    "topic": "03",
    "diff": "medium",
    "type": "single",
    "stem": "已知关系 R(A, B, C) 有 3 行，关系 S(B, E) 有 4 行。在关系代数中，若采用“先做 R × S 再做 σ”与“先对 R、S 下推选择再做自然连接”两种等价策略，后者的主要优势是（  ）。",
    "options": [
      "改变了最终查询结果的列数",
      "大幅缩小中间结果表的元组数与列数，显著降低连接代价",
      "可以让不满足并相容的表直接做并运算",
      "可以省去最终的投影去重步骤"
    ],
    "answer": 1,
    "explain": "Review R22 给出的三种等价表达式逐步将选择 σ 和投影 π 下推到连接操作之前，核心目的是尽早过滤无关行与无关列，大幅缩减中间结果规模。",
    "source": "模拟卷 5｜Review R22 / 模块 03"
  },
  {
    "id": "dbm5_s05",
    "topic": "03",
    "diff": "hard",
    "type": "single",
    "stem": "在关系代数中，运算符的逻辑优先级从高到低依次是（  ）。",
    "options": [
      "或（∨）> 与（∧）> 非（¬）> 括号",
      "括号 > 非（¬）> 与（∧）> 或（∨）",
      "与（∧）> 或（∨）> 括号 > 非（¬）",
      "非（¬）> 括号 > 或（∨）> 与（∧）"
    ],
    "answer": 1,
    "explain": "与 SQL 及数理逻辑一致：括号最高，其次逻辑非 ¬，然后逻辑与 ∧，最低为逻辑或 ∨。",
    "source": "模拟卷 5｜模块 03 运算符优先级"
  },
  {
    "id": "dbm5_s06",
    "topic": "04",
    "diff": "medium",
    "type": "single",
    "stem": "在 SQL 中，已知表 Student(Sno, Sname, Sage, Sdept)，执行以下查询：SELECT Sname FROM Student WHERE Sdept = 'CS' OR Sdept = 'IS' AND Sage < 20; 由于忘记加括号，该语句实际会错误地返回哪类学生？（  ）",
    "options": [
      "所有年龄 >= 20 岁的 CS 系学生也会被错误返回",
      "所有 IS 系学生都不会被返回",
      "所有 MA 系学生也会被错误返回",
      "语句直接报语法错误无法运行"
    ],
    "answer": 0,
    "explain": "因逻辑优先级 NOT > AND > OR，不加括号会被解析为 Sdept='CS' OR (Sdept='IS' AND Sage<20)，导致无论年龄多大的 CS 系学生全被放行！正确必须写成 (Sdept='CS' OR Sdept='IS') AND Sage<20。",
    "source": "模拟卷 5｜模块 04 逻辑优先级陷阱"
  },
  {
    "id": "dbm5_s07",
    "topic": "04",
    "diff": "hard",
    "type": "single",
    "stem": "对视图 S_G(Sno, Gavg)（定义为 SELECT Sno, AVG(Grade) FROM SC GROUP BY Sno）执行查询 SELECT Sno FROM S_G WHERE Gavg >= 90; 时，DBMS 通过视图消解将其正确转换为基表查询，下列转换结果正确的是（  ）。",
    "options": [
      "SELECT Sno FROM SC WHERE AVG(Grade) >= 90;",
      "SELECT Sno FROM SC GROUP BY Sno HAVING AVG(Grade) >= 90;",
      "SELECT Sno FROM SC WHERE Grade >= 90 GROUP BY Sno;",
      "SELECT DISTINCT Sno FROM SC WHERE Grade >= 90;"
    ],
    "answer": 1,
    "explain": "视图消解不能机械把 AVG(Grade) >= 90 塞进 WHERE（会报错），必须将其正确转换为对分组结果的过滤条件 GROUP BY Sno HAVING AVG(Grade) >= 90。",
    "source": "模拟卷 5｜模块 04 视图消解陷阱"
  },
  {
    "id": "dbm5_s08",
    "topic": "04",
    "diff": "medium",
    "type": "single",
    "stem": "执行查询 SELECT a.Cno, b.Cpno FROM Course a JOIN Course b ON a.Cpno = b.Cno; 时，下列关于表别名 a 与 b 的说法正确的是（  ）。",
    "options": [
      "执行该句前必须在数据库中真正新建两张名为 a 和 b 的物理表",
      "a 和 b 只是本条查询临时为同一张 Course 表起的两个别名，用于实现两跳自身连接",
      "可以省略别名直接写 FROM Course JOIN Course ON Cpno = Cno",
      "该查询会永远把 Cpno 为 NULL 的课程也保留在结果中"
    ],
    "answer": 1,
    "explain": "自身连接只需同一张基表 Course，起临时别名 a、b 以区分当前课和直接先行课；不起别名会产生列名歧义报错，且内连接会自动排除 Cpno 为 NULL 的无先行课记录。",
    "source": "模拟卷 5｜模块 04 自身连接"
  },
  {
    "id": "dbm5_s09",
    "topic": "05",
    "diff": "medium",
    "type": "single",
    "stem": "关于用户级审计（如 AUDIT ALTER, UPDATE ON SC;）与系统级审计的区别，下列描述正确的是（  ）。",
    "options": [
      "用户级审计专门监控具体表或视图上的数据定义与操纵行为，系统级审计监控登录失败、创建用户等系统级事件",
      "用户级审计由普通学生自行关闭，系统级审计只记录 SELECT 查询",
      "两者都属于数据加密技术，不写日志文件",
      "用户级审计只在 MAC 体制下有效"
    ],
    "answer": 0,
    "explain": "审计分为用户级审计（针对具体表/视图的增删改查及结构变更）和系统级审计（针对登录失败、账号创建删除等系统级安全事件）。",
    "source": "模拟卷 5｜模块 05 两类审计"
  },
  {
    "id": "dbm5_s10",
    "topic": "06",
    "diff": "hard",
    "type": "single",
    "stem": "当基本表上同时存在 BEFORE 语句级、BEFORE 行级、AFTER 行级、AFTER 语句级四类触发器时，执行一条 UPDATE 语句的正确 5 步执行顺序是（  ）。",
    "options": [
      "BEFORE 行级 → BEFORE 语句级 → SQL 本体与约束检查 → AFTER 行级 → AFTER 语句级",
      "BEFORE 语句级 → BEFORE 行级 → SQL 本体与约束检查 → AFTER 行级 → AFTER 语句级",
      "SQL 本体与约束检查 → BEFORE 语句级 → BEFORE 行级 → AFTER 行级 → AFTER 语句级",
      "BEFORE 语句级 → AFTER 语句级 → SQL 本体 → BEFORE 行级 → AFTER 行级"
    ],
    "answer": 1,
    "explain": "触发器标准 5 步执行流水线：BEFORE 语句级 → BEFORE 行级 → 执行 SQL 本体与完整性约束检查 → AFTER 行级 → AFTER 语句级（对称包裹 SQL 本体）。",
    "source": "模拟卷 5｜模块 06 触发器执行顺序"
  },
  {
    "id": "dbm5_s11",
    "topic": "07",
    "diff": "hard",
    "type": "single",
    "stem": "判断二元分解 ρ = {R1, R2} 相对于函数依赖集 F 是否具有无损连接性的充要条件是（  ）。",
    "options": [
      "R1 ∩ R2 = ∅",
      "(R1 ∩ R2) → (R1 − R2) ∈ F+ 或 (R1 ∩ R2) → (R2 − R1) ∈ F+",
      "R1 与 R2 必须拥有完全相同的属性个数",
      "原关系模式必须已经属于 BCNF"
    ],
    "answer": 1,
    "explain": "二元分解无损连接充要条件：两张子表的公共属性交集 R1 ∩ R2 必须至少能函数决定其中一张子表的其余属性（即成为至少一张子表的超码）。",
    "source": "模拟卷 5｜模块 07 无损连接充要条件"
  },
  {
    "id": "dbm5_s12",
    "topic": "08",
    "diff": "medium",
    "type": "single",
    "stem": "在教务管理系统 E-R 图消冗余案例中，已有“院系—隶属—教师（1:n）”与“教师—授课—课程（1:n）”以及“学生—选课(成绩)—课程（m:n）”。以下哪项属于应删除的【冗余】？（  ）",
    "options": [
      "学生实体中的学号 Sno",
      "课程实体中的学分 Credit",
      "学生实体中的平均成绩 AverageScore，以及院系与课程间可直接推出的“开课”联系",
      "选课联系上的成绩 Grade"
    ],
    "answer": 2,
    "explain": "AverageScore 可由选课联系上的 Grade 实时计算得出（冗余属性）；院系—开课—课程可由院系—教师与教师—授课复合推出（冗余联系），均应在生成基本 E-R 图时消除。",
    "source": "模拟卷 5｜模块 08 消冗余案例"
  },
  {
    "id": "dbm5_s13",
    "topic": "08",
    "diff": "medium",
    "type": "single",
    "stem": "在数据库物理结构设计阶段，对多个候选物理存储方案进行评价和择优时，通常重点考量的三项核心定量指标是（  ）。",
    "options": [
      "候选码个数、范式级别、E-R 图冲突数",
      "存储空间、存取时间、维护代价",
      "用户人数、界面配色、表名长度",
      "事务隔离级别、日志长度、密级个数"
    ],
    "answer": 1,
    "explain": "物理设计评价阶段对候选存取方法与存储结构从存储空间、存取时间、维护代价三方面进行综合估算和权衡择优。",
    "source": "模拟卷 5｜模块 08 物理结构评价"
  },
  {
    "id": "dbm5_s14",
    "topic": "09",
    "diff": "hard",
    "type": "single",
    "stem": "已知并发调度 S = R1(A), W1(A), R2(A), W2(A), R2(B), W2(B), R1(B), W1(B)。画出其优先图（冲突图）后的正确结论是（  ）。",
    "options": [
      "只有边 T1 → T2，无环，是冲突可串行化调度",
      "只有边 T2 → T1，无环，是冲突可串行化调度",
      "存在环 T1 → T2 → T1，不是冲突可串行化调度",
      "没有任何冲突操作，优先图无边"
    ],
    "answer": 2,
    "explain": "在数据项 A 上，W1(A) 先于 R2(A)/W2(A)，产生边 T1 → T2；在数据项 B 上，W2(B) 先于 R1(B)/W1(B)，产生边 T2 → T1；优先图形成闭环，故不是冲突可串行化调度。",
    "source": "模拟卷 5｜模块 09 优先图判环"
  },
  {
    "id": "dbm5_s15",
    "topic": "09",
    "diff": "medium",
    "type": "single",
    "stem": "在多粒度封锁协议中，如果事务 T 准备对某张表中的某一行记录加排它锁（X 锁），则在此之前必须先对该行所在的表和数据库等祖先节点依次加什么锁？（  ）",
    "options": [
      "共享锁（S 锁）",
      "排它锁（X 锁）",
      "意向排它锁（IX 锁）",
      "意向共享锁（IS 锁）"
    ],
    "answer": 2,
    "explain": "多粒度封锁规定：给后代节点加 X 锁前，必须自顶向下先给所有祖先节点加意向排它锁（IX 锁），以便其他事务申请整表锁时在表级一步即可检测冲突，无需扫描表内所有行。",
    "source": "模拟卷 5｜模块 09 意向锁"
  },
  {
    "id": "dbm5_j01",
    "topic": "01",
    "diff": "easy",
    "type": "judge",
    "stem": "人工管理阶段与文件系统阶段的数据都只能服务于特定应用程序，难以实现全组织范围内的高效数据共享。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 0,
    "explain": "正确！人工管理阶段完全不共享，文件系统阶段面向单一应用建文件、共享性差冗余大，直到数据库系统阶段才实现高共享与低冗余。",
    "source": "模拟卷 5｜Review R4"
  },
  {
    "id": "dbm5_j02",
    "topic": "02",
    "diff": "medium",
    "type": "judge",
    "stem": "关系模式中“外码”的名称必须与它所参照的父表主码的属性名称完全相同。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 1,
    "explain": "错误！外码只需与被参照主码同域（数据类型与语义一致），属性名可以不同，例如 Course.Cpno 参照 Course.Cno、Dept.ManagerTno 参照 Teacher.Tno。",
    "source": "模拟卷 5｜模块 02 外码命名"
  },
  {
    "id": "dbm5_j03",
    "topic": "03",
    "diff": "medium",
    "type": "judge",
    "stem": "左外连接会保留左侧关系中的所有悬浮元组并在右侧属性补 NULL，而右外连接保留右侧关系的悬浮元组并在左侧属性补 NULL。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 0,
    "explain": "正确！这是左外连接与右外连接的核心定义。",
    "source": "模拟卷 5｜模块 03 外连接"
  },
  {
    "id": "dbm5_j04",
    "topic": "04",
    "diff": "easy",
    "type": "judge",
    "stem": "在 SQL 语句中，SELECT * 中的星号表示查询目标表的全部列，而 COUNT(*) 表示统计包含空值在内的总行数。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 0,
    "explain": "正确！SELECT * 展开为全部列，COUNT(*) 统计总行数（含 NULL 行），而 COUNT(列名) 则跳过该列为 NULL 的行。",
    "source": "模拟卷 5｜模块 04 星号与 COUNT"
  },
  {
    "id": "dbm5_j05",
    "topic": "04",
    "diff": "medium",
    "type": "judge",
    "stem": "如果某条 SQL 语句写了 GROUP BY Sno，那么在 ORDER BY 子句中可以使用 SELECT 子句里定义的列别名，而在 HAVING 子句中同样保证在所有标准 SQL 实现里都能直接引用 SELECT 里的列别名。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 1,
    "explain": "错误！按标准 SQL 逻辑执行顺序，HAVING 在 SELECT 之前执行，此时列别名尚未生成，因此标准 SQL 中 HAVING 必须写原始聚合表达式（如 HAVING AVG(Grade) >= 85），而 ORDER BY 在 SELECT 之后可以使用别名。",
    "source": "模拟卷 5｜模块 04 执行顺序与别名"
  },
  {
    "id": "dbm5_j06",
    "topic": "04",
    "diff": "medium",
    "type": "judge",
    "stem": "在 SQL 中，批量插入子查询结果时，标准写法为 INSERT INTO DeptAge(Sdept, AvgAge) VALUES (SELECT Sdept, AVG(Sage) FROM Student GROUP BY Sdept);。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 1,
    "explain": "错误！带子查询的 INSERT 语句直接接 SELECT，绝不能加 VALUES 关键字！正确写法：INSERT INTO DeptAge(Sdept, AvgAge) SELECT ...。",
    "source": "模拟卷 5｜模块 04 批量插入语法"
  },
  {
    "id": "dbm5_j07",
    "topic": "05",
    "diff": "medium",
    "type": "judge",
    "stem": "在 DAC 授权中，允许被授权用户将获得的权限转授给其他用户，并在转授过程中构成 U5 → U6 → U5 的循环授权链。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 1,
    "explain": "错误！SQL 标准明确禁止循环授权（否则会导致权限收回判定出现无限循环）。",
    "source": "模拟卷 5｜模块 05 禁止循环授权"
  },
  {
    "id": "dbm5_j08",
    "topic": "05",
    "diff": "medium",
    "type": "judge",
    "stem": "在数据库传输安全实战中，常用非对称公钥加密协商会话密钥，再用对称加密高效加密后续大量业务数据。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 0,
    "explain": "正确！非对称加密解决密钥分发难题但计算慢，对称加密速度快，两者结合兼顾安全与性能。",
    "source": "模拟卷 5｜模块 05 数据加密"
  },
  {
    "id": "dbm5_j09",
    "topic": "06",
    "diff": "easy",
    "type": "judge",
    "stem": "数据库安全性主要防范恶意或越权用户非法访问与破坏数据，数据库完整性则主要防范合法用户输入或写入不符合业务语义的错误与矛盾数据。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 0,
    "explain": "正确！安全性“防坏人越权”，完整性“防好人输错”，两者相辅相成、均由 DBMS 统一保障。",
    "source": "模拟卷 5｜模块 06 安全性 vs 完整性"
  },
  {
    "id": "dbm5_j10",
    "topic": "06",
    "diff": "medium",
    "type": "judge",
    "stem": "DBMS 检查实体完整性主码是否重复时，通常依靠在主码上自动建立的 B+ 树唯一索引来快速判重，避免每次插入都做全表扫描。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 0,
    "explain": "正确！利用主码自动创建的 B+ 树索引可在几次树节点查找内完成唯一性校验。",
    "source": "模拟卷 5｜模块 06 B+树判重"
  },
  {
    "id": "dbm5_j11",
    "topic": "07",
    "diff": "medium",
    "type": "judge",
    "stem": "在函数依赖传递性定义中，只要存在 X → Y 且 Y → Z（Y ⊈ X，Z ⊈ Y），即使 Y → X 成立，也依然称 Z 传递函数依赖于 X。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 1,
    "explain": "错误！传递函数依赖严格要求 Y ↛ X；若 Y → X 成立，说明 X 与 Y 互相唯一决定（等价码），此时 Z 是直接依赖于 X 而非传递依赖。",
    "source": "模拟卷 5｜模块 07 传递依赖条件"
  },
  {
    "id": "dbm5_j12",
    "topic": "07",
    "diff": "medium",
    "type": "judge",
    "stem": "关系模式规范化的主要目的是消除因不良数据依赖引发的数据冗余、插入异常、删除异常和更新异常。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 0,
    "explain": "正确！Review R52 完整列出了关系模式设计不良引发的四大异常问题。",
    "source": "模拟卷 5｜Review R52 / 模块 07"
  },
  {
    "id": "dbm5_j13",
    "topic": "08",
    "diff": "medium",
    "type": "judge",
    "stem": "在数据库实施阶段进行数据库试运行时，由于新系统尚未正式上线，不需要做数据库转储与恢复准备工作。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 1,
    "explain": "错误！试运行阶段新系统尚不稳定且操作人员不够熟练，极易发生误操作或异常，必须特别做好转储与恢复准备。",
    "source": "模拟卷 5｜模块 08 试运行"
  },
  {
    "id": "dbm5_j14",
    "topic": "09",
    "diff": "medium",
    "type": "judge",
    "stem": "在银行转账事务中，若程序把语句误写为“A 扣款 100 元、B 只入账 90 元”，只要两条语句全部成功提交，该事务既满足原子性也满足一致性。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 1,
    "explain": "错误！两条语句全部执行提交满足原子性，但账户总额减少了 10 元、违背业务守恒规则，因此破坏了事务的一致性。",
    "source": "模拟卷 5｜Review R81–82 / 模块 09"
  },
  {
    "id": "dbm5_j15",
    "topic": "09",
    "diff": "medium",
    "type": "judge",
    "stem": "动态转储允许在备份期间并发执行其他事务对数据库进行修改，因此恢复时必须配合转储期间生成的日志文件才能把数据库还原到一致状态。",
    "options": [
      "正确（√）",
      "错误（×）"
    ],
    "answer": 0,
    "explain": "正确！静态转储停机备份，副本本身即一致；动态转储不停机并发更新，副本可能不一致，恢复时必须结合日志文件重放。",
    "source": "模拟卷 5｜模块 09 静态 vs 动态转储"
  },
  {
    "id": "dbm5_ra01",
    "topic": "03",
    "diff": "easy",
    "type": "ra",
    "stem": "已知电商数据库：Customer(Cid, Cname, City)、Product(Pid, Pname, Price, Category)、Orders(Oid, Cid, Odate)、OrderItem(Oid, Pid, Qty)。写出关系代数表达式：查询类别为 '数码' 且单价 <= 3000 的商品编号与商品名。",
    "modelAnswer": "π_{Pid, Pname}(σ_{Category = '数码' ∧ Price <= 3000}(Product))",
    "keywords": [
      "σ_{Category='数码' ∧ Price<=3000}",
      "π_{Pid, Pname}"
    ],
    "explain": "单表双条件选择后再投影输出 Pid、Pname。",
    "source": "模拟卷 5｜模块 03 电商场景"
  },
  {
    "id": "dbm5_ra02",
    "topic": "03",
    "diff": "medium",
    "type": "ra",
    "stem": "已知 Customer(Cid, Cname, City)、Product(Pid, Pname, Price, Category)、Orders(Oid, Cid, Odate)、OrderItem(Oid, Pid, Qty)。写出优化后的关系代数表达式：查询购买过商品名为 '机械键盘' 的客户编号与客户姓名。",
    "modelAnswer": "π_{Cid, Cname}(π_{Cid}(π_{Oid}(π_{Pid}(σ_{Pname = '机械键盘'}(Product)) ⋈ OrderItem) ⋈ Orders) ⋈ π_{Cid, Cname}(Customer))",
    "keywords": [
      "σ_{Pname='机械键盘'}(Product)",
      "⋈ OrderItem ⋈ Orders",
      "⋈ Customer",
      "π_{Cid, Cname}"
    ],
    "explain": "按四表关联链路 Product → OrderItem → Orders → Customer 逐级自然连接，并在每一步提前下推选择和投影，最小化中间结果。",
    "source": "模拟卷 5｜模块 03 四表下推"
  },
  {
    "id": "dbm5_ra03",
    "topic": "03",
    "diff": "medium",
    "type": "ra",
    "stem": "已知 Customer(Cid, Cname, City)、Orders(Oid, Cid, Odate)、OrderItem(Oid, Pid, Qty)。写出关系代数表达式：查询所有【从未下过单】的客户编号和姓名。",
    "modelAnswer": "π_{Cid, Cname}((π_{Cid}(Customer) − π_{Cid}(Orders)) ⋈ Customer)",
    "keywords": [
      "π_{Cid}(Customer) − π_{Cid}(Orders)",
      "⋈ Customer",
      "π_{Cid, Cname}"
    ],
    "explain": "用全体客户编号减去订单表中出现过的客户编号，即可得零下单客户编号，再自然连接 Customer 补回姓名。",
    "source": "模拟卷 5｜模块 03 差集否定"
  },
  {
    "id": "dbm5_ra04",
    "topic": "03",
    "diff": "medium",
    "type": "ra",
    "stem": "已知 Orders(Oid, Cid, Odate)、OrderItem(Oid, Pid, Qty)。写出关系代数表达式：查询在同一张订单里至少购买了【2 种不同商品】的订单号 Oid。",
    "modelAnswer": "π_{I1.Oid}(σ_{I1.Oid = I2.Oid ∧ I1.Pid ≠ I2.Pid}(ρ_{I1}(OrderItem) × ρ_{I2}(OrderItem)))",
    "keywords": [
      "ρ_{I1}(OrderItem) × ρ_{I2}(OrderItem)",
      "I1.Oid = I2.Oid",
      "I1.Pid ≠ I2.Pid"
    ],
    "explain": "将 OrderItem 改名成两份副本做笛卡尔积，筛出同订单号但商品号不同的配对，再投影 Oid 自动去重。",
    "source": "模拟卷 5｜模块 03 自身连接"
  },
  {
    "id": "dbm5_ra05",
    "topic": "03",
    "diff": "hard",
    "type": "ra",
    "stem": "已知 Customer(Cid, Cname)、Product(Pid, Category)、Orders(Oid, Cid, Odate)、OrderItem(Oid, Pid, Qty)。写出关系代数表达式：查询累计购买过类别为 '图书' 的【全部商品】的客户编号与姓名。",
    "modelAnswer": "π_{Cid, Cname}((π_{Cid, Pid}(Orders ⋈ OrderItem) ÷ π_{Pid}(σ_{Category = '图书'}(Product))) ⋈ Customer)",
    "keywords": [
      "π_{Cid, Pid}(Orders ⋈ OrderItem)",
      "÷ 除法",
      "π_{Pid}(σ_{Category='图书'}(Product))",
      "⋈ Customer"
    ],
    "explain": "注意客户编号 Cid 在 Orders 中、商品编号 Pid 在 OrderItem 中，必须先将 Orders ⋈ OrderItem 连接并投影出纯净的 (Cid, Pid)（去掉 Oid、Odate、Qty）作为被除数，再除以全部图书商品号，最后回连 Customer 取姓名。",
    "source": "模拟卷 5｜模块 03 多表连接+条件除法"
  },
  {
    "id": "dbm5_sql01",
    "topic": "04",
    "diff": "medium",
    "type": "sql",
    "stem": "已知 Customer(Cid, Cname, City)、Orders(Oid, Cid, Odate)、OrderItem(Oid, Pid, Qty)、Product(Pid, Pname, Price)。编写 SQL：统计每位客户（包含尚未下单的客户）的总消费金额（SUM(Qty * Price)，未下单显示 0），输出客户号、姓名与总消费金额（别名 total_amt），按总消费金额降序排列。",
    "modelAnswer": "SELECT c.Cid, c.Cname, COALESCE(SUM(i.Qty * p.Price), 0) AS total_amt\nFROM Customer c\nLEFT OUTER JOIN Orders o ON c.Cid = o.Cid\nLEFT OUTER JOIN OrderItem i ON o.Oid = i.Oid\nLEFT OUTER JOIN Product p ON i.Pid = p.Pid\nGROUP BY c.Cid, c.Cname\nORDER BY total_amt DESC;",
    "keywords": [
      "连续 LEFT OUTER JOIN",
      "SUM(i.Qty * p.Price)",
      "COALESCE(..., 0)",
      "GROUP BY c.Cid, c.Cname"
    ],
    "explain": "多表保留零下单客户必须一路使用 LEFT OUTER JOIN（中途若混用 INNER JOIN 会把未下单客户丢掉）；未下单者 SUM 为 NULL，用 COALESCE(..., 0) 转为 0。",
    "source": "模拟卷 5｜模块 04 连续左外连接"
  },
  {
    "id": "dbm5_sql02",
    "topic": "04",
    "diff": "medium",
    "type": "sql",
    "stem": "已知 SC(Sno, Cno, Grade)。编写 SQL：不使用 INTERSECT 关键字，改用分组聚合方式查询【同时选修了 1 号课程和 2 号课程】的学生学号。",
    "modelAnswer": "SELECT Sno\nFROM SC\nWHERE Cno IN ('1', '2')\nGROUP BY Sno\nHAVING COUNT(DISTINCT Cno) = 2;",
    "keywords": [
      "WHERE Cno IN ('1', '2')",
      "GROUP BY Sno",
      "HAVING COUNT(DISTINCT Cno) = 2"
    ],
    "explain": "通用交集改写模板：先用 WHERE 只保留 1 号和 2 号课的选课行，再按 Sno 分组，用 HAVING COUNT(DISTINCT Cno) = 2 筛出两门都选齐的学生。",
    "source": "模拟卷 5｜模块 04 交集通用改写"
  },
  {
    "id": "dbm5_sql03",
    "topic": "04",
    "diff": "medium",
    "type": "sql",
    "stem": "已知 Student(Sno, Sname, Ssex, Sage, Sdept)、SC(Sno, Cno, Grade)。编写 SQL：使用派生表（FROM 子查询）找出平均分高于 85 分的学生学号、姓名及平均分（按平均分降序）。",
    "modelAnswer": "SELECT s.Sno, s.Sname, t.avg_g\nFROM Student s\nJOIN (\n  SELECT Sno, AVG(Grade) AS avg_g\n  FROM SC\n  GROUP BY Sno\n) AS t ON s.Sno = t.Sno\nWHERE t.avg_g > 85\nORDER BY t.avg_g DESC;",
    "keywords": [
      "FROM 派生表 AS t",
      "SELECT Sno, AVG(Grade) AS avg_g FROM SC GROUP BY Sno",
      "WHERE t.avg_g > 85"
    ],
    "explain": "派生表必须指定表别名（AS t），内层先按学生聚合出均分，外层连接 Student 取姓名并按 t.avg_g 过滤排序。",
    "source": "模拟卷 5｜模块 04 派生表查询"
  },
  {
    "id": "dbm5_sql04",
    "topic": "04",
    "diff": "hard",
    "type": "sql",
    "stem": "已知 Student(Sno, Sname)、Course(Cno, Cname, Ccredit)、SC(Sno, Cno, Grade)。编写 SQL：用双重 NOT EXISTS 查询选修了【所有 4 学分课程】且每一门都及格（Grade >= 60）的学生学号和姓名。",
    "modelAnswer": "SELECT s.Sno, s.Sname\nFROM Student s\nWHERE NOT EXISTS (\n  SELECT 1 FROM Course c\n  WHERE c.Ccredit = 4\n    AND NOT EXISTS (\n      SELECT 1 FROM SC x\n      WHERE x.Sno = s.Sno AND x.Cno = c.Cno AND x.Grade >= 60\n    )\n);",
    "keywords": [
      "双重 NOT EXISTS",
      "c.Ccredit = 4 放中层",
      "x.Grade >= 60 放内层",
      "x.Sno = s.Sno AND x.Cno = c.Cno"
    ],
    "explain": "精准区分两类条件位置：对目标课程的限定（Ccredit = 4）放中层，对完成质量的限定（Grade >= 60）放内层——即“找不到任何一门 4 学分课，是学生 s 没拿到 ≥60 分的”。",
    "source": "模拟卷 5｜模块 04 进阶双重 NOT EXISTS"
  },
  {
    "id": "dbm5_sql05",
    "topic": "05",
    "diff": "medium",
    "type": "sql",
    "stem": "编写综合控制 SQL：① 在 Student(Sno, Sname, Sdept) 表上按院系 Sdept 建立聚集索引 ix_stu_dept；② 创建只含 CS 系学生（Sno, Sname, Sage）的视图 CS_Stu 并防止通过该视图把学生改到其他系；③ 授予用户 U8 对视图 CS_Stu 的查询与修改年龄权限，随后用 RESTRICT 方式收回 U8 对 CS_Stu 的修改年龄权限。",
    "modelAnswer": "CREATE CLUSTER INDEX ix_stu_dept ON Student(Sdept);\n\nCREATE VIEW CS_Stu AS\nSELECT Sno, Sname, Sage\nFROM Student\nWHERE Sdept = 'CS'\nWITH CHECK OPTION;\n\nGRANT SELECT, UPDATE(Sage) ON TABLE CS_Stu TO U8;\nREVOKE UPDATE(Sage) ON TABLE CS_Stu FROM U8 RESTRICT;",
    "keywords": [
      "CREATE CLUSTER INDEX",
      "WITH CHECK OPTION",
      "UPDATE(Sage)",
      "REVOKE ... FROM U8 RESTRICT"
    ],
    "explain": "串联聚集索引、带门卫视图、列级授权与 RESTRICT 收权四大 Review 必考 DDL/DCL 语法。",
    "source": "模拟卷 5｜Review R32, R34, R43–44"
  },
  {
    "id": "dbm5_sh01",
    "topic": "08",
    "diff": "medium",
    "type": "short",
    "stem": "请完整列出将 E-R 图转换为关系模式的 6 条核心准则，并说明为什么“1:n 联系独立建表时不能把两端主码合起来作为联合主码”。",
    "modelAnswer": "1. E-R 图向关系模式转换的 6 条核心准则：\n① 一个实体型转换为一个关系模式（实体属性为关系属性，实体的码为关系主码）；\n② 一个 m:n 联系转换为一个独立关系模式（属性含各参与实体主码及联系属性，主码为各实体主码的组合）；\n③ 一个 1:n 联系可转换为独立关系模式（主码仅为 n 端实体主码），或并入 n 端对应关系模式（加入 1 端主码作外码及联系属性，原主码不变）；\n④ 一个 1:1 联系可转换为独立关系模式（任一端实体主码均为候选码），或并入任一端关系模式（加入另一端主码作外码并加 UNIQUE 约束，以及联系属性）；\n⑤ 三个或三个以上实体间的多元联系转换为一个独立关系模式（主码为各参与实体主码组合，外加联系属性）；\n⑥ 具有相同主码的关系模式可以合并（去掉同义属性并调整属性顺序）。\n2. 1:n 独立表不能用联合主码的原因：若将两端主码合为联合主码，如 Work(Eno, Wno)，则同一员工 E1 可以同时与 W1、W2 配对合法入库，等于把 1:n 联系破坏放宽成了 m:n 联系，违背“一名员工只在一个仓库工作”的语义约束。",
    "keywords": [
      "实体转关系",
      "m:n 独立表联合主码",
      "1:n 并入 n 端或独立取 n 端为主码",
      "1:1 任一端主码为候选码",
      "多元联系独立表",
      "相同主码可合并"
    ],
    "explain": "完整覆写 Review R65–73 全部 6 条转换铁律，并直击最容易丢分的 1:n 主码下划线陷阱。",
    "source": "模拟卷 5｜Review R65–73"
  },
  {
    "id": "dbm5_sh02",
    "topic": "09",
    "diff": "medium",
    "type": "short",
    "stem": "请画出或写出 X 锁与 S 锁的 3 × 3 相容矩阵，解释什么是封锁以及 X 锁与 S 锁的区别，并辨析“三级封锁协议”与“两段锁协议（2PL）”在作用目标上的本质不同。",
    "modelAnswer": "1. 封锁定义：事务 T 在操作某数据对象前先向系统请求加锁；加锁后 T 对该对象拥有相应控制权，在释放锁前其他事务不能按冲突方式操作该对象。\n2. X 锁与 S 锁区别及 3 × 3 相容矩阵：\n• X 锁（排它锁/写锁）：持有者可读可写，阻塞其他事务的 X 锁和 S 锁；\n• S 锁（共享锁/读锁）：持有者只读不写，允许其他事务同加 S 锁，但阻塞 X 锁；\n• 相容矩阵：除无锁（—）外，带锁 4 格中仅【S + S = Y（相容）】，X+X、X+S、S+X 均为 N（不相容）。\n3. 三级封锁协议 vs 两段锁协议（2PL）：\n• 三级封锁协议按读写锁的加放时机分为 1/2/3 级，目标是逐级防止丢失修改、读脏数据与不可重复读三类数据不一致；\n• 两段锁协议（2PL）要求每个事务分为扩展阶段（只加锁不放锁）和收缩阶段（首次放锁后只能放锁不能再加锁），目标是保证并发调度【冲突可串行化】（是充分非必要条件，但仍可能发生死锁）。",
    "keywords": [
      "X锁独占读写",
      "S锁共享只读",
      "仅 S+S 相容(Y)",
      "三级封锁防三类异常",
      "2PL 保证冲突可串行化但仍可能死锁"
    ],
    "explain": "紧扣 Review R87–90 与模块 09 易混辨析，拿捏客观与主观双高分点。",
    "source": "模拟卷 5｜Review R87–90 & 模块 09"
  },
  {
    "id": "dbm5_ds01",
    "topic": "08",
    "diff": "hard",
    "type": "design",
    "stem": "【在线商城订单、物流与评价系统】某电商平台构建核心交易数据库，业务规则如下：\n1. 会员：会员号（Mid）、昵称（Nick）、手机号（Phone）、注册日期（RegDate）；\n2. 店铺：店铺号（Sid）、店铺名（Sname）、评分（Score）；每家店铺可上架多种商品，每种商品仅归属一家店铺（1:n）；\n3. 商品：商品号（Pid）、商品名（Pname）、单价（Price）、库存（Stock）；\n4. 订单：订单号（Oid）、下单时间（OrderTime）、总金额（TotalAmt）；一名会员可下多个订单，每个订单只属于一名会员（1:n）；一个订单可包含多种商品，一种商品可出现在多个订单中（m:n），记录购买数量（Qty）和成交单价（DealPrice）；\n5. 物流运单：运单号（WaybillNo）、承运商（Carrier）、发货时间（ShipTime）；一个订单对应唯一一张物流运单，一张运单只配送一个订单（1:1）；\n6. 评价：会员可对购买过的商品发表评价（m:n），记录评价时间（RevTime）、星级（Stars）与评语（Content）。\n要求：① 指出上述需求中可能隐含的一处“冗余属性”并说明如何取舍；② 转换为规范化关系模式，用下划线标出主码，完整标注所有外码和 UNIQUE 约束。",
    "modelAnswer": "① 冗余属性分析：\n• 订单中的总金额 TotalAmt 可由订单明细中各商品的 SUM(Qty × DealPrice) 计算得出，严格意义上属于派生冗余属性；在概念设计消除不必要冗余时可删去（若出于高频查询性能考虑保留，则需通过触发器或事务在物理/实施阶段维护其一致性）。\n\n② 转换后的关系模式（共 7 张表，或将运单并入订单得 6 张表）：\n• 会员 Member(<u>Mid</u>, Nick, Phone, RegDate)\n• 店铺 Shop(<u>Sid</u>, Sname, Score)\n• 商品 Product(<u>Pid</u>, Pname, Price, Stock, Sid)\n  — 外码：Sid → Shop(Sid)（1:n 归属联系并入商品表）。\n• 订单 Orders(<u>Oid</u>, OrderTime, Mid)\n  — 外码：Mid → Member(Mid)（1:n 下单联系并入订单表）。\n• 订单明细 OrderItem(<u>Oid, Pid</u>, Qty, DealPrice)\n  — 联合主码：(Oid, Pid)；外码：Oid → Orders(Oid)，Pid → Product(Pid)。\n• 物流运单 Waybill(<u>WaybillNo</u>, Carrier, ShipTime, Oid)\n  — 外码：Oid → Orders(Oid)，并加 UNIQUE 约束以严格保证 1:1（注：若部分订单尚未发货，将 1:1 放在 Waybill 端可避免 Orders 表产生大量 NULL）。\n• 商品评价 Review(<u>Mid, Pid, RevTime</u>, Stars, Content)\n  — 联合主码：(Mid, Pid, RevTime)；外码：Mid → Member(Mid)，Pid → Product(Pid)。",
    "keywords": [
      "TotalAmt 属于可派生冗余属性",
      "Product 含外码 Sid",
      "Orders 含外码 Mid",
      "OrderItem(Oid, Pid, Qty, DealPrice)",
      "Waybill 含 Oid UNIQUE（防 NULL）",
      "Review 联合主码与外码"
    ],
    "explain": "综合考查冗余属性识别、1:n 合并、m:n 独立建表、以及 1:1 合并选端技巧（放运单端避免未发货订单产生大量 NULL）并加 UNIQUE。",
    "source": "模拟卷 5｜模块 08 综合压轴设计"
  }
];

const DB_MOCK_PAPERS = [
  {
    "id": "db_mock_1",
    "title": "期末全真模拟卷 1｜核心基础与高频母题卷",
    "subtitle": "43 题完整题型 · 选择 15 + 判断 15 + 关系代数 5 + SQL 5 + 简答 2 + 设计 1",
    "desc": "严格对齐期末 6 大题型（选择 15 + 判断 15 + 关系代数 5 + SQL 5 + 简答 2 + 设计 1），重点检验 Review R3–R90 必考母题、三级模式、基本关系六性质、STJ 与工厂仓储升级设计。",
    "badge": "标准全真",
    "minutes": 90,
    "questionIds": [
      "dbm1_s01",
      "dbm1_s02",
      "dbm1_s03",
      "dbm1_s04",
      "dbm1_s05",
      "dbm1_s06",
      "dbm1_s07",
      "dbm1_s08",
      "dbm1_s09",
      "dbm1_s10",
      "dbm1_s11",
      "dbm1_s12",
      "dbm1_s13",
      "dbm1_s14",
      "dbm1_s15",
      "dbm1_j01",
      "dbm1_j02",
      "dbm1_j03",
      "dbm1_j04",
      "dbm1_j05",
      "dbm1_j06",
      "dbm1_j07",
      "dbm1_j08",
      "dbm1_j09",
      "dbm1_j10",
      "dbm1_j11",
      "dbm1_j12",
      "dbm1_j13",
      "dbm1_j14",
      "dbm1_j15",
      "dbm1_ra01",
      "dbm1_ra02",
      "dbm1_ra03",
      "dbm1_ra04",
      "dbm1_ra05",
      "dbm1_sql01",
      "dbm1_sql02",
      "dbm1_sql03",
      "dbm1_sql04",
      "dbm1_sql05",
      "dbm1_sh01",
      "dbm1_sh02",
      "dbm1_ds01"
    ]
  },
  {
    "id": "db_mock_2",
    "title": "期末全真模拟卷 2｜SQL 深化与权限完整性卷",
    "subtitle": "43 题完整题型 · 选择 15 + 判断 15 + 关系代数 5 + SQL 5 + 简答 2 + 设计 1",
    "desc": "覆盖数据模型层级、除法去无关列、NULL 三值逻辑、聚集索引、TCSEC C2/B1、DAC 授权链收回、MAC 下读上写、DDL 约束、角色、触发器与高校教务 E-R 设计。",
    "badge": "标准全真",
    "minutes": 90,
    "questionIds": [
      "dbm2_s01",
      "dbm2_s02",
      "dbm2_s03",
      "dbm2_s04",
      "dbm2_s05",
      "dbm2_s06",
      "dbm2_s07",
      "dbm2_s08",
      "dbm2_s09",
      "dbm2_s10",
      "dbm2_s11",
      "dbm2_s12",
      "dbm2_s13",
      "dbm2_s14",
      "dbm2_s15",
      "dbm2_j01",
      "dbm2_j02",
      "dbm2_j03",
      "dbm2_j04",
      "dbm2_j05",
      "dbm2_j06",
      "dbm2_j07",
      "dbm2_j08",
      "dbm2_j09",
      "dbm2_j10",
      "dbm2_j11",
      "dbm2_j12",
      "dbm2_j13",
      "dbm2_j14",
      "dbm2_j15",
      "dbm2_ra01",
      "dbm2_ra02",
      "dbm2_ra03",
      "dbm2_ra04",
      "dbm2_ra05",
      "dbm2_sql01",
      "dbm2_sql02",
      "dbm2_sql03",
      "dbm2_sql04",
      "dbm2_sql05",
      "dbm2_sh01",
      "dbm2_sh02",
      "dbm2_ds01"
    ]
  },
  {
    "id": "db_mock_3",
    "title": "期末全真模拟卷 3｜关系代数优化与范式分解卷",
    "subtitle": "43 题完整题型 · 选择 15 + 判断 15 + 关系代数 5 + SQL 5 + 简答 2 + 设计 1",
    "desc": "聚焦连接家族对比、复合属性除法、纯关系代数求极值、分组视图与消解、统计推断、L/R/N/LR 候选码、1NF–4NF 与 STJ 完整分解论证、医院住院部 E-R 设计。",
    "badge": "标准全真",
    "minutes": 90,
    "questionIds": [
      "dbm3_s01",
      "dbm3_s02",
      "dbm3_s03",
      "dbm3_s04",
      "dbm3_s05",
      "dbm3_s06",
      "dbm3_s07",
      "dbm3_s08",
      "dbm3_s09",
      "dbm3_s10",
      "dbm3_s11",
      "dbm3_s12",
      "dbm3_s13",
      "dbm3_s14",
      "dbm3_s15",
      "dbm3_j01",
      "dbm3_j02",
      "dbm3_j03",
      "dbm3_j04",
      "dbm3_j05",
      "dbm3_j06",
      "dbm3_j07",
      "dbm3_j08",
      "dbm3_j09",
      "dbm3_j10",
      "dbm3_j11",
      "dbm3_j12",
      "dbm3_j13",
      "dbm3_j14",
      "dbm3_j15",
      "dbm3_ra01",
      "dbm3_ra02",
      "dbm3_ra03",
      "dbm3_ra04",
      "dbm3_ra05",
      "dbm3_sql01",
      "dbm3_sql02",
      "dbm3_sql03",
      "dbm3_sql04",
      "dbm3_sql05",
      "dbm3_sh01",
      "dbm3_sh02",
      "dbm3_ds01"
    ]
  },
  {
    "id": "db_mock_4",
    "title": "期末全真模拟卷 4｜E-R 建模与事务恢复并发卷",
    "subtitle": "43 题完整题型 · 选择 15 + 判断 15 + 关系代数 5 + SQL 5 + 简答 2 + 设计 1",
    "desc": "强化数据字典、E-R 合并三类七种冲突、重组与重构、WAL 预写日志、检查点与倒序 UNDO/正序 REDO 手算、二级/三级封锁、5 种基本运算等价除法与 SPJ 三元设计。",
    "badge": "标准全真",
    "minutes": 90,
    "questionIds": [
      "dbm4_s01",
      "dbm4_s02",
      "dbm4_s03",
      "dbm4_s04",
      "dbm4_s05",
      "dbm4_s06",
      "dbm4_s07",
      "dbm4_s08",
      "dbm4_s09",
      "dbm4_s10",
      "dbm4_s11",
      "dbm4_s12",
      "dbm4_s13",
      "dbm4_s14",
      "dbm4_s15",
      "dbm4_j01",
      "dbm4_j02",
      "dbm4_j03",
      "dbm4_j04",
      "dbm4_j05",
      "dbm4_j06",
      "dbm4_j07",
      "dbm4_j08",
      "dbm4_j09",
      "dbm4_j10",
      "dbm4_j11",
      "dbm4_j12",
      "dbm4_j13",
      "dbm4_j14",
      "dbm4_j15",
      "dbm4_ra01",
      "dbm4_ra02",
      "dbm4_ra03",
      "dbm4_ra04",
      "dbm4_ra05",
      "dbm4_sql01",
      "dbm4_sql02",
      "dbm4_sql03",
      "dbm4_sql04",
      "dbm4_sql05",
      "dbm4_sh01",
      "dbm4_sh02",
      "dbm4_ds01"
    ]
  },
  {
    "id": "db_mock_5",
    "title": "期末全真模拟卷 5｜考前押题全覆盖冲刺卷",
    "subtitle": "43 题完整题型 · 选择 15 + 判断 15 + 关系代数 5 + SQL 5 + 简答 2 + 设计 1",
    "desc": "全书 01–09 章易错陷阱综合压轴：逻辑优先级、视图消解、触发器 5 步执行序、无损连接充要条件、优先图判环、意向锁、连续左外连接与电商全链路设计。",
    "badge": "压轴冲刺",
    "minutes": 90,
    "questionIds": [
      "dbm5_s01",
      "dbm5_s02",
      "dbm5_s03",
      "dbm5_s04",
      "dbm5_s05",
      "dbm5_s06",
      "dbm5_s07",
      "dbm5_s08",
      "dbm5_s09",
      "dbm5_s10",
      "dbm5_s11",
      "dbm5_s12",
      "dbm5_s13",
      "dbm5_s14",
      "dbm5_s15",
      "dbm5_j01",
      "dbm5_j02",
      "dbm5_j03",
      "dbm5_j04",
      "dbm5_j05",
      "dbm5_j06",
      "dbm5_j07",
      "dbm5_j08",
      "dbm5_j09",
      "dbm5_j10",
      "dbm5_j11",
      "dbm5_j12",
      "dbm5_j13",
      "dbm5_j14",
      "dbm5_j15",
      "dbm5_ra01",
      "dbm5_ra02",
      "dbm5_ra03",
      "dbm5_ra04",
      "dbm5_ra05",
      "dbm5_sql01",
      "dbm5_sql02",
      "dbm5_sql03",
      "dbm5_sql04",
      "dbm5_sql05",
      "dbm5_sh01",
      "dbm5_sh02",
      "dbm5_ds01"
    ]
  }
];
