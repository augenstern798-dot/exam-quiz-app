// 大数据治理期末全真题库（严格对齐最终中文考纲与最后一节复习课录音）
// 试卷结构：单选 10×2=20 分 + 填空 15×2=30 分 + 简答 5×6=30 分 + 案例分析 1×20=20 分 = 100 分
// 考试范围：Ch.1–Ch.6，且第 6 章严格截止至“传统数据集成三大方法（FDBS/中间件/数据仓库）”，零超纲题！

const BDG_QUESTIONS = [
  // ==================== 一、单项选择题（50 题，覆盖 Ch.1–Ch.6 全部录音必考考点） ====================
  // --- Ch.1 背景与基础概念（7 题） ---
  {
    id: "bdg_single_1", topic: "01", type: "single", diff: "easy",
    stem: "2011 年 Gartner 首次将“大数据”纳入新兴技术成熟度曲线（Hype Cycle）时，大数据处于哪一阶段？",
    source: "第 1 章 · Gartner 技术成熟度曲线（录音必考）",
    options: ["期望膨胀顶峰期（Peak of Inflated Expectations）", "技术萌芽期（Innovation Trigger）", "泡沫破裂低谷期（Trough of Disillusionment）", "生产成熟期（Plateau of Productivity）"],
    answer: 1,
    explain: "2011 年大数据首次上榜处于技术萌芽期（Innovation Trigger）；2012 年向上攀升；2013 年达期望膨胀顶峰；2014 年末次现身顶峰后退场。"
  },
  {
    id: "bdg_single_2", topic: "01", type: "single", diff: "easy",
    stem: "Gartner 曾专门针对“大数据”领域发布专属技术成熟度曲线（Big Data Hype Cycle）的年份是？",
    source: "第 1 章 · Gartner 技术成熟度曲线（录音必考）",
    options: ["2010 年和 2011 年", "2012 年和 2013 年", "2014 年和 2015 年", "2016 年和 2017 年"],
    answer: 1,
    explain: "2012 年和 2013 年 Gartner 发布了大数据领域专属成熟度曲线；2014 年是大数据最后一次出现在新兴技术曲线上。"
  },
  {
    id: "bdg_single_3", topic: "01", type: "single", diff: "easy",
    stem: "2014 年以后，Gartner 不再将“大数据”单独列入新兴技术成熟度曲线，其根本原因是（　）。",
    source: "第 1 章 · Gartner 技术成熟度曲线（录音必考）",
    options: ["大数据被证明没有商业价值而走向衰落", "大数据因隐私法规被全面淘汰", "大数据已快速进入稳定成熟期，深度融入各行各业成为其他众多技术曲线的底层支撑", "大数据长期停留在泡沫破裂低谷期"],
    answer: 2,
    explain: "退场不是衰落，恰恰说明大数据已越过炒作期进入稳定成熟阶段，在幕后驱动 AI、IoT、数据分析等众多曲线。"
  },
  {
    id: "bdg_single_4", topic: "01", type: "single", diff: "easy",
    stem: "下列哪一项不属于数据资源与传统物理/金融资产的四大本质差异？",
    source: "第 1 章 · 数据资源特性（录音必考）",
    options: ["无形但耐用（Intangible but Durable）", "非消耗且可共享（Non-Consumable & Shareable）", "易复制但难替代（Easy to Copy, Hard to Replace）", "独占使用且随使用产生物理折旧"],
    answer: 3,
    explain: "独占使用、物理磨损与折旧是传统物理资产的特征；数据资源四大特性为：无形耐用、非消耗可共享、易复制难替代、自衍生性。"
  },
  {
    id: "bdg_single_5", topic: "01", type: "single", diff: "medium",
    stem: "“企业分析用户交易数据后，往往会产生新的用户画像、风险评分和访问日志，使数据规模与复杂度不断扩大”，这体现了数据资源的哪种特性？",
    source: "第 1 章 · 数据资源特性（录音必考）",
    options: ["无形耐用性", "自衍生性（Self-Generating）", "易复制性", "非消耗性"],
    answer: 1,
    explain: "数据在使用过程中往往会衍生出新的数据，体量与复杂度随之递增，这是数据资源独有的自衍生性。"
  },
  {
    id: "bdg_single_6", topic: "01", type: "single", diff: "easy",
    stem: "在 DAMA-DMBOK2 年轮图中，居于核心中枢位置并统领外围 10 大治理对象的是（　）。",
    source: "第 1 章 · DAMA 年轮图（录音必考）",
    options: ["数据架构", "数据质量", "数据治理（Data Governance）", "元数据管理"],
    answer: 2,
    explain: "DAMA 年轮图共 11 个职能域，数据治理居于核心中枢，外围环绕 10 大数据管理职能域。"
  },
  {
    id: "bdg_single_7", topic: "01", type: "single", diff: "medium",
    stem: "下列哪一项属于 DAMA-DMBOK2 年轮图外围 10 大治理对象之一（即使本课程未单独成章展开也必须掌握）？",
    source: "第 1 章 · DAMA 10 大治理对象（录音点名必背）",
    options: ["企业市场营销策划", "文档与内容管理（Document & Content Management）", "机房供电与空调运维", "员工薪酬绩效考核"],
    answer: 1,
    explain: "老师录音明确强调：DAMA 外围 10 大对象（口诀“架模存安集＋文主仓元质”）中的“数据安全”“文档与内容管理”“数据存储与操作”“数据仓库与 BI”虽未单章详讲，也必须全部牢记！"
  },

  // --- Ch.2 大数据架构管理（11 题） ---
  {
    id: "bdg_single_8", topic: "02", type: "single", diff: "medium",
    stem: "关于“数据架构（Data Architecture）”与“数据架构产品/成果（Data Architecture Artifacts）”的区别，下列理解正确的是（　）。",
    source: "第 2 章 · 架构 vs 架构产品（录音两度强调）",
    options: ["二者概念完全等价，可随意互换", "数据架构指具体的数据库表，架构产品指顶层战略愿景", "数据架构是管理数据资产的顶层蓝图与规矩，而架构产品是具体落地的规范交付物（如数据模型、表结构、数据流等）", "架构产品仅指物理阶段的硬件服务器列表"],
    answer: 2,
    explain: "Data Architecture 是建表前的顶层蓝图与原则；Data Architecture Artifacts 是落地后的具体规范交付物和治理对象（Outcomes）。"
  },
  {
    id: "bdg_single_9", topic: "02", type: "single", diff: "easy",
    stem: "根据 DAMA-DMBOK2，数据架构的三大基本构成要素（What / How / Who）是（　）。",
    source: "第 2 章 · 数据架构三要素（录音必考）",
    options: ["政策、管理、技术", "成果（Outcomes/Artifacts）、活动（Activities）、行为（Behavior）", "概念模型、逻辑模型、物理模型", "业务架构、应用架构、技术架构"],
    answer: 1,
    explain: "数据架构三要素对应 What（成果/Artifacts）、How（活动/Activities）、Who（行为/Behavior）。"
  },
  {
    id: "bdg_single_10", topic: "02", type: "single", diff: "easy",
    stem: "在企业架构（Enterprise Architecture）的四大域中，哪一个架构域负责“为其余三个架构域建立需求”？",
    source: "第 2 章 · 企业架构四大域（录音必考）",
    options: ["数据架构", "应用架构", "业务架构（Business Architecture）", "技术架构"],
    answer: 2,
    explain: "EA 四域依赖链：业务架构为其余三域建立需求 → 数据架构管理业务所需数据 → 应用架构按业务需求操作数据 → 技术架构承载运行应用架构。"
  },
  {
    id: "bdg_single_11", topic: "02", type: "single", diff: "easy",
    stem: "产出数据架构产品（Artifacts）的正确“盖房子三步顺序”是（　）。",
    source: "第 2 章 · 架构产品三步法（录音必考）",
    options: ["制定数据分布规划 → 构建多层数据模型 → 构建数据架构框架", "构建数据架构框架 → 构建多层数据模型 → 制定数据分布规划", "构建物理模型 → 构建逻辑模型 → 构建概念模型", "梳理 CRUD 矩阵 → 设计物理表 → 分解业务职能"],
    answer: 1,
    explain: "三步法如“选图纸 → 一层层盖房 → 铺水电管网定边界”：Ⅰ. 构建数据架构框架 → Ⅱ. 构建多层数据模型 → Ⅲ. 制定数据分布规划。"
  },
  {
    id: "bdg_single_12", topic: "02", type: "single", diff: "easy",
    stem: "Zachman 企业架构框架与 TOGAF 分别属于哪一类数据架构框架？",
    source: "第 2 章 · 两类数据架构框架（录音必考）",
    options: ["过程框架、分类框架", "分类框架、过程框架", "均为分类框架", "均为过程框架"],
    answer: 1,
    explain: "Zachman（6 问 × 6 视角 36 格静态矩阵）属于分类框架；TOGAF 属于过程框架（紧贴业务流程，课程侧重流程思想）。"
  },
  {
    id: "bdg_single_13", topic: "02", type: "single", diff: "medium",
    stem: "关于过程框架（Process Frameworks），以下哪项陈述完全符合课件核心结论？",
    source: "第 2 章 · 过程框架要点",
    options: ["TOGAF 适用于全球所有行业和企业，直接照搬无需修改", "没有任何一个过程框架放之四海而皆准，必须按企业具体需求设计专属流程", "过程框架只用静态矩阵描述架构，不涉及规划步骤", "过程框架与企业业务流程相互独立"],
    answer: 1,
    explain: "课件 P8 明确指出：No process framework is universally applicable to all scenarios; proprietary processes must be designed according to specific needs。"
  },
  {
    id: "bdg_single_14", topic: "02", type: "single", diff: "medium",
    stem: "【高频必考】在数据架构的 6 类原材料（Elements）中，用于构建“业务层 / 概念数据模型”的是哪两类？",
    source: "第 2 章 P12 · 6 类原材料映射（录音重点点名）",
    options: ["数据域（Data Domain）、数据主题（Data Subject）", "数据实体（Data Entity）、逻辑实体（Logical Entity）", "逻辑实体（Logical Entity）、属性（Attribute）", "数据主题（Data Subject）、物理实体（Physical Entity）"],
    answer: 0,
    explain: "死记课件 P12“2＋3＋1”精准对应：业务/概念层（2）＝数据域＋数据主题；逻辑层（3）＝数据实体＋逻辑实体＋属性；物理层（1）＝物理实体。"
  },
  {
    id: "bdg_single_15", topic: "02", type: "single", diff: "medium",
    stem: "【高频必考】在数据架构 6 类原材料中，“描述实体间继承与关联关系，且通常满足第二范式（2NF）要求”的元素是（　）。",
    source: "第 2 章 P12 · 6 类原材料映射（录音重点点名）",
    options: ["数据域（Data Domain）", "数据实体（Data Entity）", "逻辑实体（Logical Entity）", "物理实体（Physical Entity）"],
    answer: 2,
    explain: "课件 P12 原文：Logical Entity 是数据实体的逻辑定义，描述父子继承（如设备→变压器/电容器）与关联关系，通常满足 2NF。"
  },
  {
    id: "bdg_single_16", topic: "02", type: "single", diff: "medium",
    stem: "构建概念数据模型（Conceptual Data Model）的第一步工作应当是（　）。",
    source: "第 2 章 · 概念数据模型构建步骤",
    options: ["定义字段的数据类型 CHAR/INT 与索引", "分解企业业务职能并识别业务实体", "编写各系统的 CRUD 操作权限矩阵", "配置 Hadoop 集群节点"],
    answer: 1,
    explain: "概念数据模型构建两步法：① 分解企业业务职能并识别业务实体；② 参考行业最佳实践并结合企业实际划分数据主题域。"
  },
  {
    id: "bdg_single_17", topic: "02", type: "single", diff: "medium",
    stem: "在课件“物资管理”逻辑数据模型示例中，“仓库主任管理多名库管员”体现了哪一类实体联系？",
    source: "第 2 章 P18 · 逻辑数据模型实体联系",
    options: ["两实体间多对多联系", "单实体内部的一对多联系", "多于两个实体间的三元联系", "物理存取路径联系"],
    answer: 1,
    explain: "仓库主任与库管员均属于“员工”同一个实体，属于单实体内部（自关联）的 1:N 联系；供应商–项目–零件则是多于两实体间的三元联系。"
  },
  {
    id: "bdg_single_18", topic: "02", type: "single", diff: "easy",
    stem: "在数据分布规划的 Step 2 中，用来界定各业务系统对每个数据实体“创建、读取、更新、删除”权责边界的原则简称为（　）。",
    source: "第 2 章 · 数据分布规划（录音重点强调）",
    options: ["ACID", "CRUD", "OLAP", "HDFS"],
    answer: 1,
    explain: "CRUD 分别代表 Create（创建）、Read（读取）、Update（更新）、Delete（删除），用于明确系统间的数据操作边界。"
  },

  // --- Ch.3 元数据管理（10 题，重点含给实例辨别三类元数据 & 5范畴 vs 6功能 & 防混！） ---
  {
    id: "bdg_single_19", topic: "03", type: "single", diff: "medium",
    stem: "【易混陷阱】关于元数据的“5 大范畴（课件 P3）”与“6 大功能（课件 P7）”，以下说法正确的是（　）。",
    source: "第 3 章 · 5 范畴 vs 6 功能（录音明示易混）",
    options: ["5 大范畴与 6 大功能完全一致、一一对应", "6 大功能比 5 大范畴多出的核心统筹功能是“管理（Management）”", "血缘分析属于 6 大功能之一", "检索功能属于 5 大范畴之一"],
    answer: 1,
    explain: "5 大范畴＝资源描述、业务规则、识别分析、血缘分析、影响分析；6 大功能＝描述、定位、检索、管理、评估、交互（二者非一一对应）。"
  },
  {
    id: "bdg_single_20", topic: "03", type: "single", diff: "easy",
    stem: "当数据团队需要评估“修改客户表中的 customer_level 字段将会波及下游多少张统计报表”时，依靠的是元数据哪一范畴的能力？",
    source: "第 3 章 · 元数据 5 大范畴",
    options: ["资源描述", "业务规则", "影响分析（Impact Analysis）", "识别分析"],
    answer: 2,
    explain: "追踪数据上游来源到下游流向全链路是血缘分析；评估改动字段会波及哪些下游结果是影响分析。"
  },
  {
    id: "bdg_single_21", topic: "03", type: "single", diff: "medium",
    stem: "为了弥补结构化关系型元数据库在高度异构场景下灵活性不足的局限，W3C 提出以“主语–谓语–宾语”三元组（常以 XML 表示）描述资源的规范是（　）。",
    source: "第 3 章 · 元数据组织形式（录音必考）",
    options: ["RDF（资源描述框架）", "CRUD", "CFD", "FDBS"],
    answer: 0,
    explain: "元数据库有两条构建途径：关系型二维表（数据集级表 + 字段级表）和 W3C 提出的 RDF（Resource Description Framework，常以 XML 标记语言表示）。"
  },
  {
    id: "bdg_single_22", topic: "03", type: "single", diff: "easy",
    stem: "【分类实战】“点击率（CTR）＝ 广告点击次数 / 网页曝光次数 × 100%，适用于在线广告效果分析”属于哪一类元数据？",
    source: "第 3 章 · 三类元数据辨别（录音明确要求会分）",
    options: ["业务元数据（Business Metadata）", "技术元数据（Technical Metadata）", "操作元数据（Operational Metadata）", "主数据（Master Data）"],
    answer: 0,
    explain: "指标定义、计算公式、业务术语、应用情景、数据标准与业务负责人均属于业务元数据。"
  },
  {
    id: "bdg_single_23", topic: "03", type: "single", diff: "easy",
    stem: "【分类实战】“HDFS 中某文件被切分为 12 个数据块、每块与文件的映射关系以及各块存储在哪台服务器上”属于哪一类元数据？",
    source: "第 3 章 P12 · 三类元数据辨别（录音明确要求会分）",
    options: ["业务元数据", "技术元数据（Technical Metadata）", "操作元数据", "概念模型"],
    answer: 1,
    explain: "课件 P12 原例！物理表名/字段属性、主外键索引、ETL 作业、源到目标映射、HDFS 文件分块与存储节点位置均属于技术元数据。"
  },
  {
    id: "bdg_single_24", topic: "03", type: "single", diff: "easy",
    stem: "【分类实战】“昨夜 02:00 批处理抽取作业的执行日志、报错异常日志、补丁维护状态以及服务级别协议（SLA）”属于哪一类元数据？",
    source: "第 3 章 P13 · 三类元数据辨别（录音明确要求会分）",
    options: ["业务元数据", "技术元数据", "操作元数据（Operational Metadata）", "交易流水数据"],
    answer: 2,
    explain: "课件 P13 原例！作业执行日志、抽取历史与结果、错误日志、备份/归档/灾备计划及 SLA 协议均属于操作元数据。"
  },
  {
    id: "bdg_single_25", topic: "03", type: "single", diff: "hard",
    stem: "【分类实战】依据课件 P9 与 P11 的具体列举，“数据质量规则与数据血缘”以及“数据库表的 CRUD 规则与访问权限”分别属于（　）。",
    source: "第 3 章 P9/P11 · 三类元数据细节辨别",
    options: ["业务元数据、技术元数据", "技术元数据、操作元数据", "操作元数据、业务元数据", "均为操作元数据"],
    answer: 0,
    explain: "易错细节！课件 P9 明确将数据质量规则、校验结果、数据血缘归为业务元数据；P11 明确将物理索引、访问权限、CRUD 规则归为技术元数据。"
  },
  {
    id: "bdg_single_26", topic: "03", type: "single", diff: "medium",
    stem: "企业在建设业务元数据时，关于“自动抽取”与“人工参与”的关系，正确的实践原则是（　）。",
    source: "第 3 章 P10 · 业务元数据实践要点",
    options: ["完全依赖自动抽取即可保证 100% 准确，无需人工介入", "业务元数据常存在于非结构化文档且语义复杂，自动抽取后仍须专业人员人工纠偏确认", "业务元数据无需打标关联技术元数据", "严禁使用任何自动化工具，只能纯手工编写"],
    answer: 1,
    explain: "业务元数据实践 4 要点：自顶向下建术语体系、自动抽取＋人工纠偏确认、正确打标关联技术元数据、必要时设专职管理员。"
  },
  {
    id: "bdg_single_27", topic: "03", type: "single", diff: "medium",
    stem: "关于集中式（Centralized）元数据管理方案，下列评价最准确的是（　）。",
    source: "第 3 章 P15 · 三种元数据管理方案（录音必考）",
    options: ["最适合小型企业，成本最低", "最适合超大型集团，单库永远不会遇到性能瓶颈", "最适合中型企业；对小企业属“过度设计”，对大企业属“设计不足”", "比分布式方案需要维护更多的网状交换接口"],
    answer: 2,
    explain: "集中式建唯一中央元数据库大幅减少接口通道，对中型企业最契合；小企业体量小用它是“过度设计”，大企业子系统庞杂用它是“设计不足”。"
  },
  {
    id: "bdg_single_28", topic: "03", type: "single", diff: "medium",
    stem: "【防混必考】下列哪一组名称全部属于第 3 章“元数据管理的三种方案（Schemes）”？",
    source: "第 3 章 vs 第 4 章防混警报（录音反复提醒）",
    options: ["本地模式、联邦模式、混合模式", "分布式、集中式、联邦式", "合并式、注册式、共存式", "分类框架、过程框架、混合框架"],
    answer: 1,
    explain: "防混口诀：元数据 3 方案＝【分布式 / 集中式 / 联邦式】；主数据 3 模式＝【本地 / 联邦 / 混合】！切勿写串。"
  },

  // --- Ch.4 主数据管理（6 题） ---
  {
    id: "bdg_single_29", topic: "04", type: "single", diff: "easy",
    stem: "下列数据中，最典型地属于企业“主数据（Master Data）”而非业务交易数据的是（　）。",
    source: "第 4 章 · 主数据概念辨析（录音必考）",
    options: ["电商网站每秒产生的用户浏览点击日志", "超市收银台每日打印的订单消费流水明细", "跨财务、采购、生产系统共享的客户档案、产品目录与供应商名单", "昨晚数据库定时备份任务的运行报错日志"],
    answer: 2,
    explain: "主数据是企业内跨系统共享、高价值、相对稳定的核心业务实体数据；订单明细和浏览日志属业务数据，备份报错日志属操作元数据。"
  },
  {
    id: "bdg_single_30", topic: "04", type: "single", diff: "medium",
    stem: "将同一套标准 ERP 软件分别部署在甲、乙两家完全独立的公司（不考虑定制），两家公司的元数据与主数据关系是（　）。",
    source: "第 4 章 P2 · 元数据 vs 主数据对比",
    options: ["元数据基本相同，主数据可能完全不同", "主数据基本相同，元数据完全不同", "两者完全一致", "两者均完全不同"],
    answer: 0,
    explain: "同一软件的表结构定义与字段说明（元数据）基本一致，但两家企业各自的客户、员工、供应商实体档案（主数据）截然不同。"
  },
  {
    id: "bdg_single_31", topic: "04", type: "single", diff: "easy",
    stem: "主数据必须具备一致性、准确性、完整性与可控性四大属性，其中“一致性”与“可控性”分别对应主数据管理三大基本思想中的（　）。",
    source: "第 4 章 · 四属性对三支柱（录音必考）",
    options: ["质量管理、规范化管理", "规范化/标准化管理、安全管理", "安全管理、质量管理", "模型管理、数据服务"],
    answer: 1,
    explain: "必背对应：一致性 → 规范化管理；准确性与完整性 → 质量管理；可控性 → 安全管理。"
  },
  {
    id: "bdg_single_32", topic: "04", type: "single", diff: "medium",
    stem: "在主数据规范化管理包含的三大标准中，“编码规则、分类规则、描述规则”属于哪一类标准？",
    source: "第 4 章 P6 · 规范化管理三标准",
    options: ["管理标准", "业务标准", "物理模型标准", "安全审计标准"],
    answer: 1,
    explain: "规范化管理含三大标准：管理标准（流程权责考核）、业务标准（业务含义、编码/分类/描述规则）、模型标准（逻辑模型与物理模型）。"
  },
  {
    id: "bdg_single_33", topic: "04", type: "single", diff: "easy",
    stem: "关于主数据的存储位置与系统分层定位，下列说法正确的是（　）。",
    source: "第 4 章 · MDMS 存储位置（录音专门对比）",
    options: ["与元数据一样没有固定专用系统，通常直接散存在文本文件中", "理论上统一存储于专门的主数据管理系统（MDMS）中，位于业务层与应用系统层之间起协调桥梁作用", "只能存储在前端浏览器缓存中", "只能存放在历史归档磁带库中"],
    answer: 1,
    explain: "老师录音 19:33 专门对比：元数据无固定专用系统（文件/元数据库），主数据理论上统一存于专门的 MDMS 中，居业务层与应用层之间。"
  },
  {
    id: "bdg_single_34", topic: "04", type: "single", diff: "medium",
    stem: "【防混必考】某较大型企业各部门已有成熟异构系统，强行统一改造代价过高，因此决定保留各部门异构系统作为独立“联邦”实体，同时建立全局唯一的主数据管理中心对外提供服务。这属于主数据治理的（　）。",
    source: "第 4 章 · 主数据三大架构模式（录音重点防混）",
    options: ["分布式方案", "本地模式（Local Mode）", "联邦模式（Federated Mode）", "混合模式（Hybrid Mode）"],
    answer: 2,
    explain: "主数据 3 模式：本地模式（小企业单库）、联邦模式（较大型企业，全局唯一 MDM + 保留各部门异构系统）、混合模式（超大型/跨企业，不再假设全局唯一 MDM）。A 项是元数据方案名称，干扰项！"
  },

  // --- Ch.5 数据质量管理（9 题） ---
  {
    id: "bdg_single_35", topic: "05", type: "single", diff: "medium",
    stem: "【高频辨析】以下哪一组维度完全属于 Strong-Wang（1996）框架中的“固有数据质量维度（Intrinsic DQ）”？",
    source: "第 5 章 P8 · 4 固有 vs 6 核心（录音专门强调区分）",
    options: ["完整性、唯一性、时效性、有效性", "准确性、客观性、可信性、声誉", "准确性、完整性、一致性、客观性", "唯一性、准确性、可信性、声誉"],
    answer: 1,
    explain: "Strong-Wang 4 固有维度＝准确性、客观性、可信性、声誉；DAMA UK 6 核心维度＝完整性、唯一性、时效性、有效性、准确性、一致性。二者仅“准确性”重合！"
  },
  {
    id: "bdg_single_36", topic: "05", type: "single", diff: "easy",
    stem: "在 DAMA UK（2013）六大核心数据质量维度中，“数据符合定义的语法（格式、数据类型、取值范围）”指的是哪一维度？",
    source: "第 5 章 P11 · DAMA UK 6 核心维度",
    options: ["准确性（Accuracy）", "有效性（Validity）", "一致性（Consistency）", "时效性（Timeliness）"],
    answer: 1,
    explain: "有效性检查格式/类型/值域语法是否合规；注意“有效 ≠ 准确”，合规的格式值仍可能与现实不符。"
  },
  {
    id: "bdg_single_37", topic: "05", type: "single", diff: "hard",
    stem: "某数据表共 14 个数据项，其中 5 项为空（含 2 项未婚/离异者的“配偶”栏，以及 2 项可由“邮编 510000→广州”推导出的城市栏）。结合语义规则评估该表的精准完整性约为（　）。",
    source: "第 5 章 P16 · 伪缺失与完整性评估",
    options: ["0.643（1 − 5/14）", "0.786（1 − 3/14）", "0.929（1 − 1/14）", "1.000"],
    answer: 2,
    explain: "直接粗算 1 − 5/14 ≈ 0.643；但剔除 2 个本该为空的伪缺失并由邮编推回 2 个城市后，仅剩 1 个真缺失，精准完整性为 1 − 1/14 ≈ 0.929。"
  },
  {
    id: "bdg_single_38", topic: "05", type: "single", diff: "easy",
    stem: "在处理缺失值时，针对含空值的对象 o，在数据库中找到与 o 最相似的完整对象 o' 并用其对应字段的值来填充，这种方法称为（　）。",
    source: "第 5 章 P23 · 6 种缺失值填补方法",
    options: ["默认值填补", "统计量填补", "热卡填补 / 最近邻补全（Hot-deck Imputation）", "期望最大化（EM 算法）"],
    answer: 2,
    explain: "热卡填补（Hot-deck）的核心是在库中检索最相似的完整记录（最近邻）借用其值来填补缺失位。"
  },
  {
    id: "bdg_single_39", topic: "05", type: "single", diff: "medium",
    stem: "客户表中出现两行记录身份证号完全相同、姓名电话相近，但一行性别写“男”、一行写“女”。正确的治理先后流程应为（　）。",
    source: "第 5 章 · 唯一性→实体解析→准确性→真值发现（录音核心链）",
    options: ["先做真值发现，再做实体解析", "先做实体解析（聚簇识别同人解决唯一性），再做真值发现（在冲突值中定真值解决准确性）", "直接删除全部两条记录", "仅做默认值填补即可"],
    answer: 1,
    explain: "老师录音 22:30–23:55 重点串讲：必须先用实体解析把指向同一现实对象的记录归堆（唯一性），再用真值发现解决合并后同一属性的冲突取值（准确性）。"
  },
  {
    id: "bdg_single_40", topic: "05", type: "single", diff: "hard",
    stem: "关于真值发现（Truth Discovery）中“数据源依赖关系”的判定，下列哪项表述是正确的？",
    source: "第 5 章 P33 · 真值发现核心机制",
    options: ["只要两个数据源对同一实体给出完全相同的值，就必然存在抄袭依赖，必须降低权重", "如果两个数据源对某实体都给出了客观真值，不应将其视为存在抄袭依赖关系", "真值发现只需简单等权多数投票，无需迭代计算数据源准确度", "互相抄袭的数据源会使真值发现结果更准确"],
    answer: 1,
    explain: "课件 P33 经典细节：两个数据源同时提供真值属于事实一致，不应算作抄袭依赖；只有共同提供相同错误值才反映复制依赖并需降权。"
  },
  {
    id: "bdg_single_41", topic: "05", type: "single", diff: "medium",
    stem: "为了表达数据子集上的语义约束（例如“当国家=中国且邮编=510000 时，城市必为广州”）以检测并修复数据一致性矛盾，最适合使用的规则是（　）。",
    source: "第 5 章 P15 · 一致性规则（FD & CFD）",
    options: ["条件函数依赖（CFD）", "热卡填补", "帕累托图", "中间件包装器"],
    answer: 0,
    explain: "条件函数依赖 CFD 表示为 (X → Y, Tp)，通过模式表 Tp 表达特定数据子集上的依赖规则，比普通函数依赖 FD 检错能力更强。"
  },
  {
    id: "bdg_single_42", topic: "05", type: "single", diff: "easy",
    stem: "在数据质量根因分析（RCA）的四大经典工具中，采用“自顶向下逻辑门（与/或）逐层演绎推理”查找根本原因的是（　）。",
    source: "第 5 章 P44 · 4 大根因分析工具（录音必考）",
    options: ["鱼骨图（Fishbone Diagram）", "5 Whys 五问法", "故障树图（Fault Tree Diagram）", "帕累托图（Pareto Chart）"],
    answer: 2,
    explain: "故障树以顶问题作逻辑输出事件，自顶向下用逻辑门层层演绎分解直至不可再分的根因。"
  },
  {
    id: "bdg_single_43", topic: "05", type: "single", diff: "easy",
    stem: "某数据治理团队将各类质量问题原因按发生频次降序画成柱状图，并叠加累计百分比折线，依据“80/20 法则”锁定最主要的 20% 致病因素优先整改。该工具是（　）。",
    source: "第 5 章 P45 · 4 大根因分析工具（录音必考）",
    options: ["鱼骨图", "故障树图", "帕累托图（Pareto Chart）", "决策树"],
    answer: 2,
    explain: "帕累托图结合柱状频次图与累计百分比折线，基于 80/20 二八法则快速抓主因、排定整改优先级。"
  },

  // --- Ch.6 数据集成（7 题，严守考试截止红线！） ---
  {
    id: "bdg_single_44", topic: "06", type: "single", diff: "easy",
    stem: "下列哪一项不属于数据集成面临的三大核心挑战？",
    source: "第 6 章 · 数据集成三大挑战（录音必考）",
    options: ["异构性（Heterogeneity）", "分布性（Distribution）", "自治性（Autonomy）", "无形耐用性（Durability）"],
    answer: 3,
    explain: "数据集成三大挑战是异构性、分布性、自治性；“无形耐用”属于第 1 章数据资源特性。"
  },
  {
    id: "bdg_single_45", topic: "06", type: "single", diff: "easy",
    stem: "【异构实战】系统 A 表名为 Employee Table、出生日期写作 1999-10-05；系统 B 表名为 Personnel Table、出生日期写作 October 5, 1999。这属于（　）。",
    source: "第 6 章 P6 · 语法 vs 语义异构（录音明示必考辨别）",
    options: ["语法异构（Syntactic Heterogeneity）", "语义异构（Semantic Heterogeneity）", "自治性挑战", "分布性挑战"],
    answer: 0,
    explain: "表名、字段名、字段拆分与日期/数据类型显示格式差异，均属于语法异构，不需理解记录内容含义，做模式映射即可较易解决。"
  },
  {
    id: "bdg_single_46", topic: "06", type: "single", diff: "medium",
    stem: "【异构实战】两个业务表中结构完全一致，均有记录“张三 / 男 / 1998-4-23 / 汉族”，但一表写“未婚”、另一表写“已婚”，须结合业务语境与领域知识判断含义。这属于（　）。",
    source: "第 6 章 P7 · 语法 vs 语义异构（录音明示必考辨别）",
    options: ["语法异构", "语义异构（Semantic Heterogeneity）", "分布性传输问题", "字段命名规范问题"],
    answer: 1,
    explain: "课件 P7 原例！仅看表结构无法解决、必须理解数据真实含义与内容并借助领域知识辅助的属于语义异构，比语法异构难得多。"
  },
  {
    id: "bdg_single_47", topic: "06", type: "single", diff: "medium",
    stem: "某源业务系统管理员未通知数据集成平台，便擅自在本地把“电话号码”列拆分成“座机”和“手机”两列，导致夜间同步任务崩溃。这体现了数据集成的哪项挑战？",
    source: "第 6 章 P9 · 自治性挑战",
    options: ["语法异构", "分布性", "自治性（Autonomy）", "语义异构"],
    answer: 2,
    explain: "课件 P9 原例！数据源拥有者有权本地直接增删改数据或修改表结构且不通知集成系统，属于自治性带来的典型集成风险。"
  },
  {
    id: "bdg_single_48", topic: "06", type: "single", diff: "easy",
    stem: "在传统数据集成的三种方法中，以“中介器（Mediator）＋包装器（Wrapper）”为核心、可集成非数据库数据源（如 Web/遗留系统），但大多仅支持只读操作的是（　）。",
    source: "第 6 章 P12 · 传统数据集成三法（截止线内核心）",
    options: ["联邦数据库系统（FDBS）", "中间件集成（Middleware Integration）", "数据仓库（Data Warehouse）", "主数据管理系统（MDMS）"],
    answer: 1,
    explain: "中间件集成三大特征：核心为 Mediator＋Wrapper、可接非数据库源且查询性能好、但大多仅支持只读（Read-only）。"
  },
  {
    id: "bdg_single_49", topic: "06", type: "single", diff: "medium",
    stem: "联邦数据库系统（FDBS）分为松耦合与紧耦合两类，其中由“全局数据库管理员（Global DBA）创建并维护统一全局模式及访问接口”的是（　）。",
    source: "第 6 章 P11 · 联邦数据库系统（截止线内核心）",
    options: ["松耦合联邦数据库", "紧耦合联邦数据库", "中间件集成系统", "数据集市"],
    answer: 1,
    explain: "松耦合联邦由用户自行创建维护、约束较弱；紧耦合联邦由全局 DBA 建统一全局模式，且 FDBS 同时支持读和写操作。"
  },
  {
    id: "bdg_single_50", topic: "06", type: "single", diff: "medium",
    stem: "在数据仓库集成体系中，用于“极高实时性”捕获源库增量变更的技术，以及从数据仓库中抽取面向特定重要应用的子集，分别称为（　）。",
    source: "第 6 章 P14 · 数据仓库与 ETL/ELT/CDC（截止线内核心）",
    options: ["ETL、组件数据库", "CDC（变更数据捕获）、数据集市（Data Mart）", "ELT、包装器", "FD、模式表"],
    answer: 1,
    explain: "CDC（Change Data Capture）通过第三方工具实时捕捉源系统增量变更；Data Mart（数据集市）是从数据仓库抽取的面向特定应用的子集。"
  },

  // ==================== 二、高频填空题（45 题，每题精准 1 空 = 2 分，3 套模考全覆盖 45 空！） ====================
  // --- Ch.1（6 空） ---
  {
    id: "bdg_fill_1", topic: "01", type: "fill", diff: "easy",
    stem: "2011 年 Gartner 首次将“大数据”纳入新兴技术成熟度曲线时，将其置于 ______ 阶段。",
    source: "第 1 章 · Gartner 曲线年份（录音必考）",
    modelAnswer: "技术萌芽期（Innovation Trigger）",
    keywords: ["技术萌芽期", "Innovation Trigger"],
    explain: "记忆曲线轨迹：2011 萌芽期 → 2012 攀升 → 2013 期望膨胀顶峰 → 2014 末次现身顶峰 → 2014 后退场成熟为底座。"
  },
  {
    id: "bdg_fill_2", topic: "01", type: "fill", diff: "easy",
    stem: "大数据于 2013 年达到 Gartner 新兴技术成熟度曲线的顶峰，并于 ______ 年最后一次出现在该曲线上，此后步入成熟期融入其他技术曲线。",
    source: "第 1 章 · Gartner 曲线年份（录音必考）",
    modelAnswer: "2014",
    keywords: ["2014"],
    explain: "2012 与 2013 年发布了大数据专属曲线，2014 年是大数据最后一次出现在新兴技术曲线（仍位于期望膨胀顶峰）。"
  },
  {
    id: "bdg_fill_3", topic: "01", type: "fill", diff: "easy",
    stem: "数据被称为“信息的原材料”，而信息被称为“______”（中英文皆可）。",
    source: "第 1 章 P14 · 基础定义",
    modelAnswer: "语境中的数据（Data in context）",
    keywords: ["语境中的数据", "上下文中的数据", "Data in context"],
    explain: "脱离语境的原始事实是数据，放入具体业务语境/上下文中就成为有意义的信息。"
  },
  {
    id: "bdg_fill_4", topic: "01", type: "fill", diff: "easy",
    stem: "与传统物理/金融资产相比，数据资源具有无形但耐用、非消耗且可共享、易复制但难替代以及 ______ 四大本质特性。",
    source: "第 1 章 P15 · 数据资源 4 大特性（录音必考）",
    modelAnswer: "自衍生性（Self-Generating）",
    keywords: ["自衍生性", "自衍生", "Self-Generating"],
    explain: "使用数据本身会产生新数据，导致体量与复杂度不断增加，这是数据资源区别于传统资产的第 4 大特性。"
  },
  {
    id: "bdg_fill_5", topic: "01", type: "fill", diff: "easy",
    stem: "在实施大数据治理战略的过程中，治理是基础，技术是手段（赋能），分析是方法，______ 是目的。",
    source: "第 1 章 P19 · 大数据治理战略四定位",
    modelAnswer: "应用（Application）",
    keywords: ["应用", "Application"],
    explain: "必背四定位：治理是基础、技术是赋能手段、分析是方法、应用是目的。"
  },
  {
    id: "bdg_fill_6", topic: "01", type: "fill", diff: "medium",
    stem: "DAMA-DMBOK2 年轮图以“数据治理”为中心，外围环绕 10 大治理对象：数据架构、数据建模与设计、数据存储与操作、数据安全、数据集成与互操作、______、参考与主数据、数据仓库与 BI、元数据、数据质量。",
    source: "第 1 章 P26 · DAMA 年轮图 10 大对象（录音点名必背）",
    modelAnswer: "文档与内容管理（Document & Content Management）",
    keywords: ["文档与内容管理", "文档与内容", "Document & Content Management"],
    explain: "口诀“架模存安集＋文主仓元质”！老师特意提醒：没展开细讲的数据安全、文档与内容管理也必须记牢。"
  },

  // --- Ch.2（10 空，最难、占比最大章节！） ---
  {
    id: "bdg_fill_7", topic: "02", type: "fill", diff: "medium",
    stem: "用于描述现状、定义数据需求、指导数据集成并按数据战略控制数据资产的具体规范交付物（如数据模型、表结构、数据流）统称为 ______。",
    source: "第 2 章 P2 · 架构 vs 架构产品（录音强调）",
    modelAnswer: "数据架构产品 / 数据架构成果（Data Architecture Artifacts）",
    keywords: ["数据架构产品", "数据架构成果", "Artifacts", "Data Architecture Artifacts"],
    explain: "注意区分：Data Architecture 是顶层蓝图与规矩；Data Architecture Artifacts 是落地的具体规范交付物。"
  },
  {
    id: "bdg_fill_8", topic: "02", type: "fill", diff: "easy",
    stem: "根据 DAMA-DMBOK2，数据架构的三大基本构成要素为数据架构成果（Outcomes/Artifacts）、数据架构活动（Activities）与数据架构 ______。",
    source: "第 2 章 P3 · 数据架构三要素（录音必考）",
    modelAnswer: "行为（Behavior）",
    keywords: ["行为", "Behavior"],
    explain: "三要素对应 What（成果）、How（活动）、Who（行为：各类角色间的协作、思维与技能）。"
  },
  {
    id: "bdg_fill_9", topic: "02", type: "fill", diff: "easy",
    stem: "企业架构（EA）由四大架构域组成：______、数据架构、应用架构和技术架构，其中第一个域为其余三个域建立需求。",
    source: "第 2 章 P4 · 企业架构 4 域（录音必考）",
    modelAnswer: "业务架构（Business Architecture）",
    keywords: ["业务架构", "Business Architecture"],
    explain: "业务架构定义企业如何创造价值，为数据、应用、技术三个架构域定下顶层需求。"
  },
  {
    id: "bdg_fill_10", topic: "02", type: "fill", diff: "easy",
    stem: "产出数据架构产品的三个主要步骤依次为：构建数据架构框架、构建多层数据模型以及制定 ______。",
    source: "第 2 章 P7 · 架构产品三步法（录音必考）",
    modelAnswer: "数据分布规划（Data Distribution Planning）",
    keywords: ["数据分布规划", "Data Distribution Planning"],
    explain: "三步如盖房子：选图纸（架构框架）→ 一层层盖房（三层模型）→ 铺水电定边界（数据分布规划）。"
  },
  {
    id: "bdg_fill_11", topic: "02", type: "fill", diff: "easy",
    stem: "数据架构框架分为两大类：以 Zachman 企业架构框架为代表的分类框架，以及以 ______ 为代表的过程框架。",
    source: "第 2 章 P8 · 两类数据架构框架（录音必考）",
    modelAnswer: "TOGAF",
    keywords: ["TOGAF"],
    explain: "分类框架代表为 Zachman 和 ANSI/IEEE 1471-2000；过程框架代表为 TOGAF（无万能过程框架，须按需定制）。"
  },
  {
    id: "bdg_fill_12", topic: "02", type: "fill", diff: "medium",
    stem: "在数据架构 6 类原材料中，映射到业务层（概念数据模型）的两类元素分别是 ______ 和数据主题（Data Subject）。",
    source: "第 2 章 P12 · 6 类原材料映射（录音重点）",
    modelAnswer: "数据域（Data Domain）",
    keywords: ["数据域", "Data Domain"],
    explain: "业务/概念层（2）：数据域（财务/物资/生产）＋数据主题（采购/合同/客户/供应商）。"
  },
  {
    id: "bdg_fill_13", topic: "02", type: "fill", diff: "medium",
    stem: "在数据架构 6 类原材料中，映射到逻辑层（逻辑数据模型）的三类元素分别是数据实体、______（通常满足第二范式 2NF）和属性。",
    source: "第 2 章 P12 · 6 类原材料映射（录音重点）",
    modelAnswer: "逻辑实体（Logical Entity）",
    keywords: ["逻辑实体", "Logical Entity"],
    explain: "逻辑层（3）：数据实体（Data Entity）＋逻辑实体（Logical Entity，描述继承与关联、满足 2NF）＋属性（Attribute）。"
  },
  {
    id: "bdg_fill_14", topic: "02", type: "fill", diff: "easy",
    stem: "在数据架构 6 类原材料中，唯一直接映射到物理层（物理数据模型）、对应具体数据库表或内存数据结构的元素是 ______。",
    source: "第 2 章 P12 · 6 类原材料映射（录音重点）",
    modelAnswer: "物理实体（Physical Entity）",
    keywords: ["物理实体", "Physical Entity"],
    explain: "严格记住“2＋3＋1”结构：概念 2、逻辑 3、物理 1（物理实体，如 Equipment Table）。"
  },
  {
    id: "bdg_fill_15", topic: "02", type: "fill", diff: "medium",
    stem: "构建概念数据模型需先分解企业业务职能并识别业务实体，再参考行业最佳实践结合企业实际划分 ______。",
    source: "第 2 章 P14–15 · 概念模型构建两步法",
    modelAnswer: "数据主题域（Subject Areas）",
    keywords: ["数据主题域", "主题域", "Subject Areas"],
    explain: "概念模型面向业务用户、避开具体技术细节，表现为数据主题域与核心实体目录。"
  },
  {
    id: "bdg_fill_16", topic: "02", type: "fill", diff: "easy",
    stem: "在数据分布规划的 Step 2 中，用来界定各业务系统对各数据主题域增删改查权限边界的核心原则简称为 ______。",
    source: "第 2 章 P21 · 数据分布规划（录音重点）",
    modelAnswer: "CRUD",
    keywords: ["CRUD"],
    explain: "CRUD = Create（创建）、Read（读取）、Update（更新）、Delete（删除）。"
  },

  // --- Ch.3（8 空） ---
  {
    id: "bdg_fill_17", topic: "03", type: "fill", diff: "medium",
    stem: "元数据可能覆盖的 5 大范畴包括：资源描述、业务规则、识别/定位分析、______ 和影响分析。",
    source: "第 3 章 P3 · 元数据 5 大范畴（录音重点辨析）",
    modelAnswer: "血缘分析（Lineage Analysis）",
    keywords: ["血缘分析", "Lineage Analysis"],
    explain: "血缘分析追踪上游来源（如 CRM）经 ETL 到下游报表/用户画像的全链路。"
  },
  {
    id: "bdg_fill_18", topic: "03", type: "fill", diff: "medium",
    stem: "元数据具有 6 大核心功能：描述、定位、检索、______、评估与交互（其中该空格是比 5 大范畴多出的统筹功能）。",
    source: "第 3 章 P7 · 元数据 6 大功能（录音重点辨析）",
    modelAnswer: "管理（Management）",
    keywords: ["管理", "Management"],
    explain: "老师特别强调：5 范畴与 6 功能不是一一对应，6 大功能比 5 范畴多出统筹性的“管理”。"
  },
  {
    id: "bdg_fill_19", topic: "03", type: "fill", diff: "easy",
    stem: "元数据的组织与存储主要有两种形式：非结构化的元数据文件，以及可管理性和扩展性更强的 ______。",
    source: "第 3 章 P4 · 元数据存储形式（录音必考）",
    modelAnswer: "元数据库（Metadata Database）",
    keywords: ["元数据库", "Metadata Database"],
    explain: "元数据文件简单灵活但数据集多后难索引难维护；元数据库是企业主流方案（含关系表与 RDF 两种途径）。"
  },
  {
    id: "bdg_fill_20", topic: "03", type: "fill", diff: "medium",
    stem: "W3C 提出的资源描述框架（RDF）以“主语–谓语–宾语”三元组表达资源描述，通常使用 ______ 标记语言文件来表示。",
    source: "第 3 章 P4 · RDF 与 XML（录音提及）",
    modelAnswer: "XML",
    keywords: ["XML"],
    explain: "RDF 利用 XML 标记语言克服了结构化关系型元数据库在高度异构场景下灵活性不足的局限。"
  },
  {
    id: "bdg_fill_21", topic: "03", type: "fill", diff: "easy",
    stem: "按照使用视角，企业元数据通常分为三大类：为业务人员提供语义层的 ______、供系统开发运维使用的技术元数据，以及记录运行日志与安全运维状态的操作元数据。",
    source: "第 3 章 P8 · 元数据三大分类（录音必考）",
    modelAnswer: "业务元数据（Business Metadata）",
    keywords: ["业务元数据", "Business Metadata"],
    explain: "三类元数据：业务（口径/公式/标准）、技术（表/字段/ETL/HDFS 块）、操作（日志/错误/备份/SLA）。"
  },
  {
    id: "bdg_fill_22", topic: "03", type: "fill", diff: "easy",
    stem: "记录批处理作业执行日志、抽取历史、异常错误日志及服务级别协议（SLA），并作为数据安全管理依据的是 ______ 元数据。",
    source: "第 3 章 P8/P13 · 三类元数据辨别（录音必考）",
    modelAnswer: "操作（或运营 / Operational）",
    keywords: ["操作", "运营", "Operational"],
    explain: "看到作业运行日志、报错、补丁、备份灾备与 SLA，直接对应操作元数据。"
  },
  {
    id: "bdg_fill_23", topic: "03", type: "fill", diff: "medium",
    stem: "【防混必背】按照管理方式，元数据管理方案分为三种：适合小型企业的 ______、适合中型企业的集中式，以及适合大型复杂企业的联邦式。",
    source: "第 3 章 P14–16 · 元数据三种管理方案（录音防混重点）",
    modelAnswer: "分布式（Distributed）",
    keywords: ["分布式", "Distributed"],
    explain: "元数据 3 方案＝分布式/集中式/联邦式；千万别写成主数据的“本地模式”！"
  },
  {
    id: "bdg_fill_24", topic: "03", type: "fill", diff: "medium",
    stem: "在集中式元数据管理方案中，对小企业而言建唯一中央元数据库往往属于“______”（增加不必要成本），对大企业则属于“设计不足”。",
    source: "第 3 章 P15 · 集中式优缺点（录音高频）",
    modelAnswer: "过度设计（Overdesigned）",
    keywords: ["过度设计", "Overdesigned"],
    explain: "经典双向评价：小企业过度设计（overdesigned），大企业设计不足（underdesigned），中型企业最契合。"
  },

  // --- Ch.4（6 空） ---
  {
    id: "bdg_fill_25", topic: "04", type: "fill", diff: "easy",
    stem: "主数据是企业内跨系统共享的核心业务实体数据，具有高价值、高共享性和 ______ 三大核心特征。",
    source: "第 4 章 P5 · 主数据三大特征（录音必考）",
    modelAnswer: "相对稳定性（Relative Stability）",
    keywords: ["相对稳定性", "相对稳定", "Relative Stability"],
    explain: "相比实时高频波动的业务交易数据，主数据变化缓慢但并非一成不变。"
  },
  {
    id: "bdg_fill_26", topic: "04", type: "fill", diff: "easy",
    stem: "在主数据管理的三大基本思想中，主数据的“一致性”要求对应 ______ 管理。",
    source: "第 4 章 P6 · 四属性对三支柱（录音必考）",
    modelAnswer: "规范化 / 标准化（Standardized）",
    keywords: ["规范化", "标准化", "Standardized"],
    explain: "必背对应：一致性 → 规范化/标准化管理；准确性与完整性 → 质量管理；可控性 → 安全管理。"
  },
  {
    id: "bdg_fill_27", topic: "04", type: "fill", diff: "easy",
    stem: "在主数据管理的三大基本思想中，为了保证主数据的“可控性”（读写、更新与计算受控可追溯），核心依托 ______ 管理。",
    source: "第 4 章 P7 · 四属性对三支柱（录音必考）",
    modelAnswer: "安全（Security）",
    keywords: ["安全", "Security"],
    explain: "数据安全管理涵盖制度、存储、计算、传输、服务安全与隐私保护，是主数据可控性的根本保障。"
  },
  {
    id: "bdg_fill_28", topic: "04", type: "fill", diff: "medium",
    stem: "与无固定专用系统的元数据不同，主数据理论上统一存储并管理于专门的 ______ 系统中。",
    source: "第 4 章 · 主数据存储位置（录音专门强调）",
    modelAnswer: "MDMS（主数据管理系统 / Master Data Management System）",
    keywords: ["MDMS", "主数据管理系统", "Master Data Management System"],
    explain: "MDMS 位于系统分层视图中的业务层与应用系统层之间，起协调与桥梁作用。"
  },
  {
    id: "bdg_fill_29", topic: "04", type: "fill", diff: "medium",
    stem: "【防混必背】主数据治理的三大架构模式包括：最简单、适合小企业的 ______，保留各部门异构系统、适合较大型企业的联邦模式，以及适合超大型集团的混合模式。",
    source: "第 4 章 P10 · 主数据三大架构模式（录音防混重点）",
    modelAnswer: "本地模式（Local Mode）",
    keywords: ["本地模式", "本地", "Local", "Local Mode"],
    explain: "主数据 3 模式＝本地 / 联邦 / 混合；千万别写成第 3 章元数据的“分布式”！"
  },
  {
    id: "bdg_fill_30", topic: "04", type: "fill", diff: "medium",
    stem: "在主数据治理的三大架构模式中，不再强制假设存在全局唯一的主数据管理中心、允许多个 MDM 组件分层共存以应对超大型或跨企业共享场景的是 ______。",
    source: "第 4 章 P12 · 混合模式特征",
    modelAnswer: "混合模式（Hybrid Mode）",
    keywords: ["混合模式", "混合", "Hybrid", "Hybrid Mode"],
    explain: "本地与联邦仍维持全局唯一 MDM；混合模式打破全局唯一约束，灵活性最高。"
  },

  // --- Ch.5（9 空） ---
  {
    id: "bdg_fill_31", topic: "05", type: "fill", diff: "medium",
    stem: "Strong-Wang（1996）数据质量框架中的 4 大固有数据质量维度（Intrinsic DQ）分别是准确性、客观性、______ 和声誉。",
    source: "第 5 章 P8 · 4 固有维度（录音专门强调）",
    modelAnswer: "可信性（Believability）",
    keywords: ["可信性", "Believability"],
    explain: "4 固有维度：准确性（Accuracy）、客观性（Objectivity）、可信性（Believability）、声誉（Reputation）。"
  },
  {
    id: "bdg_fill_32", topic: "05", type: "fill", diff: "easy",
    stem: "DAMA UK（2013）白皮书定义的 6 大核心数据质量维度是：完整性、唯一性、时效性、______、准确性和一致性。",
    source: "第 5 章 P11 · 6 大核心维度（录音必考）",
    modelAnswer: "有效性（Validity）",
    keywords: ["有效性", "Validity"],
    explain: "与 4 固有维度相比，6 核心维度仅在“准确性”一项重合，填空务必分清题目问哪一组！"
  },
  {
    id: "bdg_fill_33", topic: "05", type: "fill", diff: "easy",
    stem: "广义上，处理数据缺失值主要有三大基本操作策略：删除、填补和 ______。",
    source: "第 5 章 P22 · 缺失值三大策略（录音必考）",
    modelAnswer: "忽略（Ignoring）",
    keywords: ["忽略", "Ignoring"],
    explain: "若缺失属性非分析必需或涉及高度敏感隐私（如非必需的年收入、寿命），可直接忽略不强行填补。"
  },
  {
    id: "bdg_fill_34", topic: "05", type: "fill", diff: "medium",
    stem: "在 6 种常用缺失值填补方法中，在含空值数据下通过交替迭代 E 步和 M 步计算最大似然估计直至收敛的是 ______ 算法。",
    source: "第 5 章 P23 · 6 种缺失值填补方法",
    modelAnswer: "EM（期望最大化 / Expectation Maximization）",
    keywords: ["EM", "期望最大化", "Expectation Maximization"],
    explain: "6 种填补：重新采集、默认值、统计量、热卡（最近邻）、EM 算法、机器学习预测填补。"
  },
  {
    id: "bdg_fill_35", topic: "05", type: "fill", diff: "easy",
    stem: "用于解决数据唯一性问题、将描述同一现实世界实体的不同记录识别并聚为一簇的技术称为 ______。",
    source: "第 5 章 P27 · 唯一性与实体解析（录音必考）",
    modelAnswer: "实体解析 / 实体识别（Entity Resolution）",
    keywords: ["实体解析", "实体识别", "Entity Resolution"],
    explain: "实体解析解决冗余（一物多名）与同名异义（一词多物）两类冲突，是真值发现的前置步骤。"
  },
  {
    id: "bdg_fill_36", topic: "05", type: "fill", diff: "easy",
    stem: "在实体解析之后，针对同一实体同一属性在多源间的冲突取值，挖掘出唯一真实值的技术称为 ______。",
    source: "第 5 章 P32 · 准确性与真值发现（录音必考）",
    modelAnswer: "真值发现（Truth Discovery）",
    keywords: ["真值发现", "Truth Discovery"],
    explain: "真值发现依靠“迭代计算数据源准确度（加权投票）”和“识别并降权抄袭依赖源”两大核心机制。"
  },
  {
    id: "bdg_fill_37", topic: "05", type: "fill", diff: "medium",
    stem: "检测并修复数据一致性逻辑矛盾最常用的两类规则是函数依赖（FD）与 ______（表示为 (X → Y, Tp)）。",
    source: "第 5 章 P15 · 一致性规则（录音必考）",
    modelAnswer: "条件函数依赖（CFD / Conditional Functional Dependency）",
    keywords: ["条件函数依赖", "CFD", "Conditional Functional Dependency"],
    explain: "CFD 通过模式表 Tp 对数据子集施加精确依赖约束，能够发现标准 FD 无法捕捉的一致性错误。"
  },
  {
    id: "bdg_fill_38", topic: "05", type: "fill", diff: "easy",
    stem: "数据质量根因分析（RCA）的四大经典工具为：______、5 Whys（五问法）、故障树图和帕累托图。",
    source: "第 5 章 P42 · 4 大根因分析工具（录音必考）",
    modelAnswer: "鱼骨图（Fishbone Diagram）",
    keywords: ["鱼骨图", "Fishbone", "Fishbone Diagram"],
    explain: "鱼骨图由主骨（问题）、大骨（人/机/技等直接大类）、中骨（事实）、小骨（深因）构成，用椭圆圈出主因。"
  },
  {
    id: "bdg_fill_39", topic: "05", type: "fill", diff: "easy",
    stem: "由丰田大野耐一提出、通过连续追问“为什么”穿透数据表象症状直至定位最根本原因的根因分析工具称为 ______。",
    source: "第 5 章 P43 · 4 大根因分析工具（录音必考）",
    modelAnswer: "5 Whys（或 5W / 五问法 / 丰田五问法）",
    keywords: ["5 Whys", "5Why", "五问法", "5W"],
    explain: "课件 P43 经典例：重复客户五问到底，最终定位的根因是“系统缺乏唯一客户 ID 校验”。"
  },

  // --- Ch.6（6 空，严守考试截止红线！） ---
  {
    id: "bdg_fill_40", topic: "06", type: "fill", diff: "easy",
    stem: "传统数据集成系统可形式化表示为三元组 I = <G, S, M>，其中 G 代表 ______，S 代表数据源模式，M 代表两者之间的映射。",
    source: "第 6 章 P10 · 数据集成形式化定义",
    modelAnswer: "全局模式（Global Schema）",
    keywords: ["全局模式", "Global Schema"],
    explain: "数据集成通过全局模式 G 与映射 M 屏蔽底层多源差异，向用户提供透明访问接口。"
  },
  {
    id: "bdg_fill_41", topic: "06", type: "fill", diff: "easy",
    stem: "数据集成面临三大核心挑战：异构性、分布性和 ______。",
    source: "第 6 章 P5–9 · 三大核心挑战（录音必考）",
    modelAnswer: "自治性（Autonomy）",
    keywords: ["自治性", "Autonomy"],
    explain: "自治性指各源系统拥有者可本地擅自修改数据或表结构而不通知集成系统，极易引发集成报错。"
  },
  {
    id: "bdg_fill_42", topic: "06", type: "fill", diff: "medium",
    stem: "在数据集成的异构性挑战中，表名/字段名及日期格式等结构差异属于较易解决的语法异构，而必须理解数据真实含义与内容并借助领域知识才能解决的是 ______。",
    source: "第 6 章 P5 · 语法 vs 语义异构（录音必考）",
    modelAnswer: "语义异构（Semantic Heterogeneity）",
    keywords: ["语义异构", "Semantic Heterogeneity"],
    explain: "例：两表结构相同且同为张三，一表未婚一表已婚，属典型的语义异构。"
  },
  {
    id: "bdg_fill_43", topic: "06", type: "fill", diff: "easy",
    stem: "按集成思想与领域范围，数据集成可分为面向同域共享的传统数据集成，以及融合多领域多模态知识的 ______ 数据集成。",
    source: "第 6 章 P4 · 两大集成思想（录音必考）",
    modelAnswer: "跨域 / 跨界（Cross-domain）",
    keywords: ["跨域", "跨界", "Cross-domain"],
    explain: "注意：只须掌握“传统 vs 跨域”两大分类思想，跨域 3 子类及知识图谱/联邦学习位于考试截止线之后不考。"
  },
  {
    id: "bdg_fill_44", topic: "06", type: "fill", diff: "medium",
    stem: "基于中间件的数据集成系统位于底层数据源与上层应用之间，其核心设计在于中介器（Mediator）与 ______。",
    source: "第 6 章 P12 · 传统数据集成三法（截止线内核心）",
    modelAnswer: "包装器（Wrapper）",
    keywords: ["包装器", "Wrapper"],
    explain: "包装器负责对接各类异构数据源（含非数据库源），中介器负责统一全局模式与查询优化。"
  },
  {
    id: "bdg_fill_45", topic: "06", type: "fill", diff: "easy",
    stem: "传统数据集成的三种核心方法是联邦数据库系统（FDBS）、中间件集成和 ______（商业智能 BI 的核心，常用 ETL 流程）。",
    source: "第 6 章 P10–13 · 传统三法（录音截止红线处！）",
    modelAnswer: "数据仓库（Data Warehouse）",
    keywords: ["数据仓库", "Data Warehouse"],
    explain: "老师录音 28:31 明确宣布考试截止至传统三法（FDBS / 中间件 / 数据仓库）！"
  },

  // ==================== 三、必背简答题（15 题，每题 6 分踩分模板，全部分配进 3 套全真模拟卷！） ====================
  {
    id: "bdg_short_1", topic: "01", type: "short", diff: "easy",
    stem: "简述“大数据”在 Gartner 新兴技术成熟度曲线上的年份演变轨迹，并说明 2014 年后它不再出现的原因。（6 分）",
    source: "第 1 章 · 录音锁定简答（6 分）",
    modelAnswer: "1. 年份演变（4 分）：\n① 2011 年：首次纳入 Gartner 新兴技术成熟度曲线，处于技术萌芽期（Innovation Trigger）；\n② 2012 年：沿曲线持续攀升，并首次发布大数据领域专属曲线；\n③ 2013 年：达到期望膨胀顶峰（Peak of Inflated Expectations），继续发布大数据专属曲线；\n④ 2014 年：最后一次出现在该曲线上，仍位于期望膨胀顶峰。\n2. 2014 年后退场原因（2 分）：\n并非大数据走向衰落，恰恰说明大数据已越过炒作期快速进入稳定成熟阶段，深度融入各行各业，成为 AI、物联网、数据分析等众多其他技术曲线的幕后底层支撑，不再属于“新兴技术”。",
    keywords: ["2011萌芽期", "2012-2013专属曲线", "2013顶峰", "2014末次现身", "退场非衰落而是成熟底座"],
    explain: "答题紧扣“年份＋阶段”精准对应，最后务必点破“退场≠衰落，而是成熟普及成为底座”这一核心结论。"
  },
  {
    id: "bdg_short_2", topic: "01", type: "short", diff: "easy",
    stem: "简述数据资源与传统物理/金融资产相比的四大本质差异。（6 分）",
    source: "第 1 章 · 录音锁定简答（6 分）",
    modelAnswer: "1. 无形但耐用（Intangible but Durable，1.5 分）：数据摸不着，不会发生物理磨损或折旧，但其价值会随时间推移变化；\n2. 非消耗且可共享（Non-Consumable & Shareable，1.5 分）：数据在使用时不消耗，可被多人同时用于多种用途（物理资产独占且使用即消耗）；\n3. 易复制但难替代（Easy to Copy, Hard to Replace，1.5 分）：数据复制和传输成本极低，但一旦丢失损毁极难甚至无法重建（物理资产难复制但常可等价替代）；\n4. 自衍生性（Self-Generating，1.5 分）：使用数据往往会产生新的数据，使数据体量和复杂度持续增长（物理资产不会衍生新版本）。",
    keywords: ["无形但耐用", "非消耗且可共享", "易复制难替代", "自衍生性"],
    explain: "每条 1.5 分，建议按“特性名称 + 数据表现 vs 物理资产对比”的结构写出，稳拿满分。"
  },
  {
    id: "bdg_short_3", topic: "01", type: "short", diff: "medium",
    stem: "简述 DAMA-DMBOK2 年轮图的整体结构，列出中心域及外围全部 10 大治理对象，并简述广义与狭义数据治理的区别。（6 分）",
    source: "第 1 章 · 录音锁定简答（6 分）",
    modelAnswer: "1. DAMA 年轮图结构与 11 域（4 分）：\n中心核心域为数据治理（Data Governance），外围环绕 10 大治理对象（口诀“架模存安集＋文主仓元质”）：\n① 数据架构；② 数据建模与设计；③ 数据存储与操作；④ 数据安全；⑤ 数据集成与互操作；⑥ 文档与内容管理；⑦ 参考与主数据；⑧ 数据仓库与商业智能（BI）；⑨ 元数据；⑩ 数据质量。\n2. 广义 vs 狭义数据治理（2 分）：\n① 狭义数据治理：聚焦数据质量管理与数据本身分析，确保数据资产高质量、安全与持续改进；\n② 广义数据治理：对数据资产管理行使权力与控制（规划、监控、执行）的最高层活动，指导其余 10 大职能域落地。",
    keywords: ["中心：数据治理", "外围10大对象", "数据安全与文档内容", "狭义聚焦质量", "广义权力与控制"],
    explain: "10 大外围对象千万不要漏掉“数据安全”和“文档与内容管理”，可用 5+5 口诀考场逐一核对。"
  },
  {
    id: "bdg_short_4", topic: "02", type: "short", diff: "medium",
    stem: "区分“数据架构（Data Architecture）”与“数据架构产品（Data Architecture Artifacts）”，并简述数据架构的三要素与产出架构产品的三步法。（6 分）",
    source: "第 2 章 · 录音两度强调（6 分）",
    modelAnswer: "1. 区别与联系（2 分）：\n① 数据架构是管理数据资产、将业务战略与数据战略对齐的顶层蓝图与原则规矩；\n② 数据架构产品（Artifacts）是具体有形的规范交付物与治理对象（如各层数据模型、表结构、字段定义、数据流文档），是数据架构在成果层面的落地形态。\n2. 三大构成要素（1.5 分）：\n成果（Outcomes/Artifacts，What）、活动（Activities，How）、行为（Behavior，Who）。\n3. 产出数据架构产品的三步法（2.5 分）：\n① 构建数据架构框架（分类框架如 Zachman、过程框架如 TOGAF）；\n② 构建多层数据模型（概念模型 → 逻辑模型 → 物理模型）；\n③ 制定数据分布规划（明确归属系统/模块、梳理 CRUD 权限边界并物理实现）。",
    keywords: ["顶层蓝图 vs 具体交付规范", "成果/活动/行为", "架构框架", "多层数据模型", "数据分布规划 CRUD"],
    explain: "先界定二者“建房规矩 vs 建成的房子/表”的关系，再列出三要素和三步法，逻辑清晰不丢分。"
  },
  {
    id: "bdg_short_5", topic: "02", type: "short", diff: "medium",
    stem: "简述企业架构（EA）四大域各自的目的与相互依赖关系，并说明若跳过业务架构直接设计数据架构会产生什么问题。（6 分）",
    source: "第 2 章 P4–5 · 录音必考（6 分）",
    modelAnswer: "1. 企业架构四大域目的与依赖链（4 分）：\n① 业务架构（Business）：识别企业如何为客户与干系人创造价值，为其余三个架构域建立需求；\n② 数据架构（Data）：描述数据应如何组织与管理，管理业务架构产生与需要的数据；\n③ 应用架构（Application）：描述应用系统的结构与功能，按业务需求操作指定数据；\n④ 技术架构（Technology）：描述物理技术底座，承载并运行应用架构。\n2. 跳过业务架构的后果（2 分）：\n数据模型将脱离真实业务流程与需求，导致各部门数据口径打架、重复建表、数据孤岛严重，后期业务变动引发高昂返工成本，难以支撑企业战略落地。",
    keywords: ["业务定需求", "数据管资产", "应用做执行", "技术供底座", "脱离业务/口径不一/返工孤岛"],
    explain: "四域依赖链是第 2 章最常考的骨架之一，答完四域后顺带结合电商订单等具体场景点一句更加分。"
  },
  {
    id: "bdg_short_6", topic: "02", type: "short", diff: "hard",
    stem: "数据架构包含哪 6 类原材料（Architecture Elements）？它们如何对应到概念、逻辑、物理三层数据模型？概念数据模型如何构建？（6 分）",
    source: "第 2 章 P12–15 · 录音重点点名（6 分）",
    modelAnswer: "1. 6 类原材料按“2＋3＋1”精准分层映射（4 分）：\n① 业务层 / 概念数据模型（2 类）：数据域（Data Domain，如财务/物资/生产）＋ 数据主题（Data Subject，如采购/合同/客户/供应商）；\n② 逻辑层 / 逻辑数据模型（3 类）：数据实体（Data Entity，如采购订单）＋ 逻辑实体（Logical Entity，描述继承与关联、通常满足 2NF）＋ 属性（Attribute，如采购申请编号）；\n③ 物理层 / 物理数据模型（1 类）：物理实体（Physical Entity，如具体数据库表 Equipment Table、内存结构或报文）。\n2. 概念数据模型构建两步法（2 分）：\n① 分解企业业务职能并识别业务实体；\n② 参考行业最佳实践并结合企业实际划分数据主题域。",
    keywords: ["数据域+数据主题", "数据实体+逻辑实体(2NF)+属性", "物理实体", "分解业务职能识别实体", "划分数据主题域"],
    explain: "课件 P12 表格是老师录音专门点出的核心得分点，务必把 6 个元素的分层归属记死。"
  },
  {
    id: "bdg_short_7", topic: "02", type: "short", diff: "medium",
    stem: "比较数据架构框架的两大类别（分类框架 vs 过程框架），并说明数据分布规划中 CRUD 原则的作用。（6 分）",
    source: "第 2 章 P8/P21 · 录音必考（6 分）",
    modelAnswer: "1. 两大类数据架构框架对比（3.5 分）：\n① 分类框架（Classification Frameworks）：以分类思想组织架构的静态结构与视图，多用图表、表格、矩阵定义标准语法，代表为 Zachman 框架（6 问 × 6 视角 36 格矩阵）和 ANSI/IEEE 1471-2000；\n② 过程框架（Process Frameworks）：以流程思想定义业务与系统规划分析及流程设计的动态步骤，代表为 TOGAF（贴合企业采购→生产→销售→财务业务流）。须注意：没有任何过程框架放之四海而皆准，企业必须按实际需求定制专属流程。\n2. 数据分布规划中 CRUD 原则的作用（2.5 分）：\nCRUD 代表 Create（创建）、Read（读取）、Update（更新）、Delete（删除）。通过制定各信息系统对各数据实体的 CRUD 矩阵，明确数据的唯一创建源头与各系统的操作权限边界，防止多头修改引发脏数据与口径冲突。",
    keywords: ["分类框架 Zachman 6×6", "过程框架 TOGAF", "无万能过程框架须定制", "CRUD 增删改查", "界定系统操作边界"],
    explain: "既要答清 Zachman 与 TOGAF 的静态 vs 动态区别，也要答出“无万能过程框架”和 CRUD 界定边界的核心价值。"
  },
  {
    id: "bdg_short_8", topic: "03", type: "short", diff: "medium",
    stem: "区分元数据的 5 大范畴与 6 大功能，并比较元数据的两种存储/组织形式及其优缺点。（6 分）",
    source: "第 3 章 P3–7 · 录音明示易混（6 分）",
    modelAnswer: "1. 5 大范畴 vs 6 大功能（3 分）：\n① 5 大范畴（元数据记录哪 5 方面内容）：资源描述、业务规则、识别/定位分析、血缘分析、影响分析；\n② 6 大功能（元数据发挥哪 6 项作用）：描述、定位、检索、管理、评估、交互。\n二者并非一一对应，而是 5 范畴的信息重新组合支撑起 6 大功能，且 6 功能多出统筹性的“管理”。\n2. 两种存储/组织形式（3 分）：\n① 非结构化元数据文件：每数据集配独立文件，简单灵活；但数据集一多难索引、难关联，数据演化时极难维护。\n② 元数据库（主流）：可管理性与扩展性强、格式统一；包含关系型二维表（数据集级表＋字段级表，但成本高且强异构时灵活性有限）与 W3C 提出的 RDF（用 XML 表达“主–谓–宾”三元组，突破关系表灵活性局限）。",
    keywords: ["5范畴：资源/规则/识别/血缘/影响", "6功能：描述/定位/检索/管理/评估/交互", "非一一对应", "元数据文件", "元数据库+RDF/XML"],
    explain: "重点突出“5 范畴与 6 功能非一一对应、多出管理”，以及元数据库中关系表与 RDF/XML 两种途径的互补关系。"
  },
  {
    id: "bdg_short_9", topic: "03", type: "short", diff: "easy",
    stem: "简述业务元数据、技术元数据与操作元数据的含义，并各举 2 个具体实例。（6 分）",
    source: "第 3 章 P8–13 · 录音必考分类（6 分）",
    modelAnswer: "1. 业务元数据（2 分）：从业务视角描述数据，在终端业务用户与实际系统间建立语义层，帮助不懂技术细节的业务人员顺畅用数。实例：点击率（CTR）定义与计算公式、业务术语、数据标准、质量规则、数据血缘、业务负责人。\n2. 技术元数据（2 分）：从技术视角描述数据、存储系统及数据流转过程，供系统设计与运维人员使用（含静态＋动态参数）。实例：物理表名与字段属性、主外键索引、ETL 作业与源到目标映射、CRUD 规则、HDFS 文件分块及所在服务器。\n3. 操作元数据（2 分）：描述数据处理与访问的运行细节和状态，是数据安全管理的基础依据。实例：批处理作业执行日志、抽取历史与错误日志、补丁版本状态、备份/归档/灾备计划及 SLA 协议。",
    keywords: ["业务：语义层/CTR公式/标准/血缘", "技术：表字段/索引/ETL/HDFS块", "操作：作业日志/报错/备份/SLA"],
    explain: "每类遵循“定义定位 + 2 个精准实例”的结构，确保与课件 P9/P11/P13 完全对齐。"
  },
  {
    id: "bdg_short_10", topic: "03", type: "short", diff: "hard",
    stem: "比较元数据管理的三种方案（分布式、集中式、联邦式）的优缺点与适用企业规模，并说明如何与第 4 章主数据治理的三种模式区分。（6 分）",
    source: "第 3 章 P14–16 · 录音高频防混（6 分）",
    modelAnswer: "1. 元数据管理三种方案（4.5 分）：\n① 分布式（Distributed，1.5 分）：各子系统各自维护本地元数据并设共享机制。优点：成本低、与数据源自然绑定、不易因集成出错；缺点：异构性强、冗余高易更新不一致、接口多难维护；适用：小型企业/早期独立系统。\n② 集中式（Centralized，1.5 分）：建全局唯一中央元数据库统一发布。优点：大幅减少通道数、低冗余、标准一致；缺点：对小企业属“过度设计”（增无谓成本），对大企业属“设计不足”（单库扛不住）；适用：中型企业。\n③ 联邦式（Federated，1.5 分）：分层结合“本地元数据＋中央共享库”。优点：兼顾局部自治与全局标准一致，通道比分布式简洁；缺点：系统最复杂、设计细节多、成本最高；适用：大型复杂集团企业。\n2. 与主数据三种模式的区分（1.5 分）：\n元数据 3 方案为【分布式 / 集中式 / 联邦式】；主数据 3 治理模式为【本地模式 / 联邦模式 / 混合模式】，切勿张冠李戴。",
    keywords: ["分布式(小)", "集中式(中：小过度/大不足)", "联邦式(大：最复杂最贵)", "防混：主数据本地/联邦/混合"],
    explain: "集中式“小企业过度设计、大企业设计不足”是阅卷必看核心踩分词！"
  },
  {
    id: "bdg_short_11", topic: "04", type: "short", diff: "easy",
    stem: "简述主数据的三大核心特征，以及主数据的四大属性如何对应主数据管理的三大基本思想（三支柱）。（6 分）",
    source: "第 4 章 P5–7 · 录音必考（6 分）",
    modelAnswer: "1. 主数据三大核心特征（2 分）：\n① 高价值（High Value）：所有业务处理不可或缺的实体数据，直接影响集成、分析与挖掘质量；\n② 高共享性（High Shareability）：跨多个部门、多个操作型与分析型系统高频复用；\n③ 相对稳定性（Relative Stability）：相比实时波动的业务交易数据变化慢（但非一成不变）。\n2. 四属性 ↔ 三大管理基本思想（4 分）：\n① 一致性 → 规范化/标准化管理（含管理标准［流程权责考核］、业务标准［编码/分类/描述规则］、模型标准［逻辑与物理模型］）；\n② 准确性与完整性 → 质量管理（先严格执行规范化管理，再做专门的质量规划监督、实时跟踪与及时反馈）；\n③ 可控性 → 安全管理（涵盖制度、存储、计算、传输、服务安全与隐私保护，确保读写更新受控可追溯）。",
    keywords: ["高价值/高共享/相对稳定", "一致性→规范化(管理/业务/模型标准)", "准确完整→质量管理", "可控性→安全管理"],
    explain: "注意把规范化管理里面的“管理标准、业务标准、模型标准”顺手写出来，确保拿满 6 分。"
  },
  {
    id: "bdg_short_12", topic: "04", type: "short", diff: "medium",
    stem: "比较主数据治理的三种架构模式（本地、联邦、混合）的特点与适用场景，并说明主数据与元数据在存储位置上的差异。（6 分）",
    source: "第 4 章 P9–12 · 录音必考（6 分）",
    modelAnswer: "1. 主数据治理三大架构模式（4.5 分）：\n① 本地模式（Local Mode，1.5 分）：最简单，只需维护单一主数据库（甚至几张表），适合小型企业及简单系统架构；\n② 联邦模式（Federated Mode，1.5 分）：仍设全局唯一 MDM 中心，但保留各部门原有异构系统作独立“联邦”实体（借企业服务总线交互，避免高昂改造费），适合较大型企业；\n③ 混合模式（Hybrid Mode，1.5 分）：本地与联邦共存，不再强制假设全局唯一 MDM，允许多个 MDM 组件分层定制、灵活性最高，适合超大型集团或跨企业共享场景。\n2. 存储位置对比（1.5 分）：\n主数据理论上统一存储于专门的 MDMS（主数据管理系统）中，位于业务层与应用系统层之间起桥梁作用；而元数据无固定专用系统，可存于元数据文件或关系型/RDF 元数据库中。",
    keywords: ["本地(小·单库)", "联邦(较大·唯一MDM+留异构)", "混合(超大/跨企·非全局唯一)", "主数据存MDMS vs 元数据存文件/DB"],
    explain: "录音在 19:33–20:23 把“存储位置（MDMS）”和“三模式（本地/联邦/混合）”连在一起讲，极具简答出题相！"
  },
  {
    id: "bdg_short_13", topic: "05", type: "short", diff: "medium",
    stem: "区分 Strong-Wang 的 4 大固有维度与 DAMA UK 的 6 大核心维度，并简述缺失值的三大处理策略及 6 种常用填补方法。（6 分）",
    source: "第 5 章 P8/P11/P22–23 · 录音必考（6 分）",
    modelAnswer: "1. 两组质量维度严格区分（2 分）：\n① Strong-Wang（1996）4 大固有维度：准确性、客观性、可信性、声誉；\n② DAMA UK（2013）6 大核心维度：完整性、唯一性、时效性、有效性、准确性、一致性（二者仅“准确性”一项重合）。\n2. 缺失值三大处理策略（1.5 分）：\n删除（适用低关键度、弱关联、缺失集中场景）、填补、忽略（适用非必需或高隐私属性）。\n3. 6 种常用填补方法（2.5 分）：\n① 重新采集（低成本可复现）；② 默认值填补（Null/0/+∞/-∞）；③ 统计量填补（均值/中位数/最大/最小值）；④ 热卡填补/最近邻补全（借最相似完整对象的值）；⑤ 期望最大化（EM 算法，交替 E 步与 M 步迭代）；⑥ 机器学习预测填补（如构建决策树/回归模型预测）。",
    keywords: ["4固有：准确/客观/可信/声誉", "6核心：完整/唯一/时效/有效/准确/一致", "删/填/忽略", "6填补：重采/默认/统计/热卡/EM/预测"],
    explain: "这道题同时覆盖第 5 章前半部分最高频的两大清单，背熟了既能答简答也能直接做 20 分案例题！"
  },
  {
    id: "bdg_short_14", topic: "05", type: "short", diff: "hard",
    stem: "简述实体解析与真值发现的上下游关系及核心思想，并列出根因分析（RCA）的四大经典工具及其特点。（6 分）",
    source: "第 5 章 P27–33/P42–45 · 录音必考（6 分）",
    modelAnswer: "1. 实体解析与真值发现（3 分）：\n① 上下游接力：先通过实体解析（针对唯一性）将指向同一现实实体的多条记录聚为一簇，解决冗余（一物多名）与同名异义（一词多物），常用字段相似度加权求和＋阈值或正/负特征规则法；\n② 再通过真值发现（针对准确性）从同一实体同一属性的冲突值中挖掘唯一真值，核心机制包括：迭代计算数据源准确度进行加权投票，以及识别数据源间的复制依赖并降低抄袭源权重（注意两源同给真值不算抄袭）。\n2. 根因分析四大经典工具（3 分）：\n① 鱼骨图：由主骨（问题）、大骨（人/机/技等）、中骨（事实）、小骨（深因）组成，椭圆圈主因；\n② 5 Whys（丰田五问法）：连续追问“为什么”穿透表象直达根因；\n③ 故障树图：自顶向下用逻辑门（与/或）逐层演绎推理；\n④ 帕累托图：柱状频次＋累计百分比折线，依据 80/20 法则排定整改优先级。",
    keywords: ["先实体解析(唯一性)→后真值发现(准确性)", "加权投票+降抄袭权重", "鱼骨图", "5 Whys", "故障树", "帕累托图(80/20)"],
    explain: "这 6 分题堪称第 5 章大杀器，直接联动 20 分压轴脏数据表案例的第二、三部分。"
  },
  {
    id: "bdg_short_15", topic: "06", type: "short", diff: "medium",
    stem: "简述数据集成面临的三大核心挑战（重点比较语法异构与语义异构），并对比传统数据集成三种主要方法的特点与差异。（6 分）",
    source: "第 6 章 P5–14 · 截止线内核心简答（6 分）",
    modelAnswer: "1. 三大核心挑战（3 分）：\n① 异构性：分为语法异构（表名、字段名、拆合及格式差异，无需懂记录含义，做模式映射较易解决）和语义异构（数据真实含义与内容冲突，须结合领域知识，难得多）；\n② 分布性：依赖网络传输，面临能否传（安全）、传哪些、传输速度够不够三大问题；\n③ 自治性：数据源本地可擅自增删改数据或改表结构而不通知集成系统，导致集成报错。\n2. 传统数据集成三种方法对比（3 分）：\n① 联邦数据库系统（FDBS）：逻辑集成多个自治组件数据库（CDBS），分松耦合与紧耦合（全局 DBA），同时支持读写，但中间设计细节复杂；\n② 中间件集成：以中介器（Mediator）＋包装器（Wrapper）为核心，可集成 Web/遗留系统等非数据库源且查询性能好，但大多仅支持只读；\n③ 数据仓库（DW）：物理集中存储当前与历史数据，依托 ETL / ELT / CDC 流程支撑企业 BI 分析（面向特定应用的子集称数据集市）。",
    keywords: ["异构(语法vs语义)", "分布性", "自治性", "FDBS(读写)", "中间件(Mediator+Wrapper·多只读)", "数仓(物理集中·ETL/ELT/CDC)"],
    explain: "第 6 章考试截止线内最核心的一道综合简答，背熟即可横扫第 6 章所有主观题！"
  },

  // ==================== 四、20 分压轴案例分析（8 套完整脏数据表实战，100% 紧扣录音 24:03 剧透！） ====================
  {
    id: "bdg_case_1", topic: "05", type: "case", diff: "hard",
    stem: "【20分压轴母题 · 企业客户档案综合脏数据表】\n某零售企业将线上会员库与线下门店客户表合并后，得到如下《企业客户基础信息表》（节选 7 条记录，当前年份 2026 年）：\n\n| 记录号 | 姓名 | 身份证号 | 性别 | 年龄 | 手机号 | 城市 | 邮编 | 婚姻状况 | 配偶姓名 | 年收入(万) |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |\n| R1 | 张三 | 610102199505121234 | 男 | 31 | 13800138001 | NULL | 510000 | 离异 | NULL | 25 |\n| R2 | 张三 | 610102199505121234 | 女 | 31 | 13800138001 | 广州 | 510000 | 离异 | NULL | 25 |\n| R3 | 李四 | 610102199808152233 | 男 | -28 | 13900139002 | 北京 | 510000 | 未婚 | NULL | NULL |\n| R4 | 王五 | 610102199001013344 | 女 | 36 | 13700137003 | 西安市 | 710000 | 已婚 | 赵六 | 18 |\n| R5 | “\u00A0\u00A0王五\u00A0\u00A0” | 610102199001013344 | 女 | 36 | 13700137003 | 西安 | 710000 | 已婚 | 赵六 | 18 |\n| R6 | 陕西省西安市高新区 | 610102200010104455 | 男 | 26 | 1361234 | 西安 | 710000 | 未婚 | NULL | 12 |\n| R7 | 孙七 | 610102198503205566 | 男 | 241 | 13500135005 | 上海 | 200000 | 已婚 | NULL | 40 |\n\n请回答（20 分）：\n（1）全面扫描上表，逐项指出存在的全部数据质量问题、具体记录位置及对应的数据质量维度（10 分）；\n（2）针对识别出的每一类数据质量问题，分别给出具体可行的治理基本思路与方法（8 分）；\n（3）结合根因分析（RCA）工具，提出防止类似脏数据复发的源头治本建议（2 分）。",
    source: "第 5 章 · 20 分压轴案例母题（1:1 对标录音剧透）",
    modelAnswer: "（1）数据质量问题全面诊断（10 分，每类 2 分）：\n① 完整性问题（须辨真伪缺失）：R1/R2 离异、R3/R6 未婚的“配偶姓名”为空属本该为空的伪缺失；R1“城市”为空但邮编为 510000，属可推导伪缺失（广州）；R3“年收入”为空、R7 已婚但“配偶姓名”为空属真缺失。\n② 唯一性问题（重复实体）：R1 与 R2 身份证号/姓名/手机号完全一致；R4 与 R5 同身份证/同手机号（仅 R5 姓名有首尾空格、城市写西安 vs 西安市），均为同一客户重复录入。\n③ 准确性 / 实体同一性问题：R1 与 R2 同为张三，但性别一行写“男”、一行写“女”，同人属性冲突。\n④ 一致性问题：R3 城市为“北京”但邮编为 510000（广州邮编），违反“邮编→城市”函数依赖；R4/R5 城市命名口径不一（西安市 vs 西安）。\n⑤ 有效性问题：R3 年龄 -28 为负值、R7 年龄 241 超出生理范围（且 1985 年生 2026 年应为 41 岁）；R5 姓名含非法首尾空格；R6 手机号 1361234 位数非法，且将地址错位串列填进了“姓名”栏。\n\n（2）逐类治理基本思路（8 分）：\n① 治完整性（2 分）：伪缺失（未婚/离异配偶）保持为空；R1 城市按“邮编→城市”规则补为广州；R3 缺失年收入按业务场景选法——涉隐私非必需可忽略，商品推荐用均值，借贷风控用最小值，有相似记录用热卡/回归预测；R7 配偶姓名重新采集。\n② 治唯一性 — 实体解析（2 分）：先清洗空格并规范地名，再选取姓名、身份证号、手机号、邮编等字段分别计算相似度、按重要度加权求和并与阈值比较，将 R1/R2 聚为一簇、R4/R5 聚为一簇合并去重。\n③ 治准确性 — 真值发现（1.5 分）：在实体解析之后对 R1/R2 的性别冲突开展真值发现，按线上/线下数据源历史准确度加权投票（降低抄袭源权重），并可结合身份证第 17 位奇男偶女（3 为男）或公安权威源确立唯一真值。\n④ 治一致性 — FD/CFD（1 分）：建立“邮编→城市”函数依赖及条件函数依赖（CFD）检出 R3 矛盾，核实常住地修正错误字段，并按统一地理词典规范“西安/西安市”。\n⑤ 治有效性（1.5 分）：清洗 R5 空格、纠正 R6 串列并重采真实姓名与 11 位手机号；拦截 R3(-28) 与 R7(241) 置空后，直接结合身份证出生年份推导修复（28 岁、41 岁）。\n\n（3）根因分析与源头治本（2 分）：\n运用 5 Whys 五问法或鱼骨图追溯源头（如系统前端缺少身份证唯一校验、缺年龄/手机号格式校验、缺省市邮编联动约束、跨系统缺主数据标准），从源头加固表单校验并建设主数据管理系统（MDMS）。",
    keywords: ["完整性(真/伪缺失)", "唯一性→实体解析(加权相似度+阈值)", "准确性→真值发现(加权投票)", "一致性→FD/CFD", "有效性(负值/超界/串列/空格)", "5 Whys/鱼骨图治本"],
    explain: "考场 20 分题万能范本：不要求写复杂公式，按“5 维度扫描定位具体行号 → 逐项写出治理基本思路 → 补 2 句根因治本”即可稳拿满分！"
  },
  {
    id: "bdg_case_2", topic: "05", type: "case", diff: "hard",
    stem: "【20分压轴 · 课件原表升级：跨国饮酒与死亡率统计表】\n某公共卫生研究机构收集了部分国家人均葡萄酒消费量与疾病死亡率（每 10 万人）统计表，抽查发现以下脏数据（改编自课件 Ch.5 P6/P25）：\n\n| 序号 | Country | Alcohol(升/人) | Deaths(总死亡率) | Heart(心脏病) | Liver(肝病) |\n| --- | --- | --- | --- | --- | --- |\n| 1 | Australia | 2.5 | 785 | 211 | 15.30000019 |\n| 4 | Canada | 2.400000095 | 793 | NA | 16.39999962 |\n| 8 | Iceland | -0.800000012 | 743 | 211 | 11.19999981 |\n| 10 | Israel | 0.600000024 | -834 | 183 | 13.69999981 |\n| 11 | Italy | 27.900000095 | 775 | 107 | 42.20000076 |\n| 16 | Spain | 6.5 | 724 | NA | NA |\n| 21 | West Germany | 2.700000048 | 861 | 172 | 36.70000076 |\n| 22 | W. Germany | 2.70 | 861 | 198 | 36.70 |\n\n请回答（20 分）：\n（1）全面诊断上表存在的所有数据质量问题，标明具体位置及所属质量维度（10 分）；\n（2）针对每类问题设计切实可行的清洗与治理基本思路（10 分）。",
    source: "第 5 章 P6/P25 · 课件原表改编 20 分压轴实战",
    modelAnswer: "（1）问题诊断（10 分）：\n① 完整性问题（2 分）：序号 4（Canada）的 Heart 为 NA；序号 16（Spain）的 Heart 和 Liver 均为 NA（多列缺失）。\n② 有效性问题 — 负值与极端离群值（3 分）：序号 8（Iceland）饮酒量 -0.8 为负值；序号 10（Israel）总死亡率 -834 为负值，违背非负值域；序号 11（Italy）饮酒量 27.9 远超其余各国（0.6–9.1），疑似小数点错位或极端离群异常。\n③ 唯一性问题 — 冗余重复（2 分）：序号 21（West Germany）与序号 22（W. Germany）指代同一国家的不同缩写（一物多名冗余），重复录成两条。\n④ 准确性问题 — 同实体数值冲突（1.5 分）：序号 21 与 22 同指西德，但 Heart 心脏病死亡率一写 172、一写 198，存在冲突。\n⑤ 一致性与时效性问题（1.5 分）：数值小数位数与精度混乱（既有 2.5 又有浮点尾差 2.400000095），国名表达不规范；且“West Germany（西德）”为历史国名，存在明显的时效性风险（须核对统计年份）。\n\n（2）分项治理基本思路（10 分）：\n① 治缺失值（2.5 分）：优先回查 WHO 等权威年鉴重新采集；若无法重采，可用均值/中位数统计量填补、寻找饮酒量与总死亡率相近欧洲国家做热卡近邻填补，或建回归模型预测填补；若 Spain 多字段缺失且样本充足、精度要求严，也可评估审慎删除。\n② 治负值与离群异常（2.5 分）：核查 -0.8 和 -834 是否因误录负号导致，能核实则还原为正值，否则按非负约束拦截置空后参照缺失值方法修复；对 Italy 的 27.9 经统计分布检验并回查原始文献，辨明是真实高消费还是小数点录错，切忌盲目删真极值。\n③ 治唯一性重复 — 实体解析（2 分）：结合国家标准别名词典，并对国名字符串及 Alcohol/Deaths/Liver 数值字段做加权相似度计算与阈值比较，将 West Germany 与 W. Germany 归簇合并。\n④ 治同实体冲突 — 真值发现（1.5 分）：对西德 Heart 172 vs 198 的冲突，采用真值发现按数据源历史准确度加权投票（降低互相转载的抄袭源权重），保留 WHO 等权威官方值。\n⑤ 治格式精度与时效性（1.5 分）：统一浮点数保留 2 位小数消除浮点噪点，采用 ISO 国家标准代码规范国名，并在元数据中补充统计年份与有效期标识。",
    keywords: ["NA缺失(重采/统计/热卡/预测)", "-0.8/-834负值置空修复", "27.9离群核查", "West/W. Germany实体解析", "172 vs 198真值发现", "小数精度与西德时效性"],
    explain: "此表改编自老师课件 P6 与 P25 反复出现的经典练习表，重点考查负值处理（置空后按缺失值修复）与离群值谨慎核查思想。"
  },
  {
    id: "bdg_case_3", topic: "05", type: "case", diff: "hard",
    stem: "【20分压轴 · 电商平台会员与订单融合脏数据表】\n某电商平台整合旧版商城与新版 APP 的会员订单宽表后，抽检出以下 6 条问题记录：\n\n| 订单号 | 会员姓名 | 手机号 | 注册日期 | 下单日期 | 订单金额(元) | 收货城市 | 配送地址 | 会员等级 |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- |\n| O1001 | 陈明 | 18611112222 | 2025-03-10 | 2024-11-01 | 299.00 | 南京 | 鼓楼区中山路 10 号 | VIP |\n| O1002 | 陈明 | 18611112222 | 2025/03/10 | 2025-05-12 | -150.00 | 南京 | NULL | 普通 |\n| O1003 | 刘芳123 | 18822223333 | 2023-08-01 | 2025-05-12 | 520.00 | 杭州 | 西湖区文三路 88 号 | VIP |\n| O1004 | 刘芳 | 18822223333 | 2023-08-01 | 2025-05-12 | 520.00 | 杭州 | 西湖区文三路 88 号 | VIP |\n| O1005 | 周杰 | NULL | 2018-01-05 | 2025-05-13 | 88.00 | 深圳 | 北京市海淀区中关村 | 普通 |\n| O1006 | 吴敏 | 18933334444 | 2024-06-20 | 2025-05-13 | 0.00 | 成都 | 武侯区科华路 5 号 | NULL |\n\n请回答（20 分）：\n（1）逐项识别表中的全部数据质量问题并指明所属质量维度（10 分）；\n（2）结合电商业务语义，分别阐述每类问题的治理基本思路（8 分）；\n（3）若统计发现 85% 的脏数据集中在“旧版接口未校验”和“人工导入 Excel”两类原因，应选用哪种根因分析工具确定整改优先级？简述原理（2 分）。",
    source: "第 5 章 · 20 分压轴实战（电商业务逻辑矛盾）",
    modelAnswer: "（1）问题诊断（10 分）：\n① 一致性问题（2.5 分）：O1001 注册日期（2025-03-10）晚于下单日期（2024-11-01），违背时间逻辑规则；O1005 收货城市“深圳”与配送地址“北京市海淀区中关村”地理矛盾；O1001 与 O1002 注册日期格式混用（- 与 /）。\n② 唯一性问题（2 分）：O1003 与 O1004 手机号、下单日期、金额、收货地址完全一致，仅姓名 O1003 多出非法数字 123，属重复订单。\n③ 有效性问题（2 分）：O1002 订单金额 -150.00 为负值（疑似退款单混入正向订单）；O1003 姓名含非法数字字符 123；O1006 金额 0.00 需核查是否为赠品/异常单。\n④ 准确性 / 实体同一性问题（1.5 分）：同一手机号的陈明在 O1001 为 VIP，在更晚的 O1002 为普通会员，存在等级冲突（须辨别是自然过期降级还是新旧系统不同步）。\n⑤ 完整性问题（2 分）：O1002 配送地址为空、O1005 手机号为空、O1006 会员等级为空。\n\n（2）治理基本思路（8 分）：\n① 治一致性（2 分）：统一日期格式为 YYYY-MM-DD；建立 CFD 与业务约束规则（注册日期 ≤ 下单日期、配送地址归属收货城市），定位 O1001 与 O1005 后回查账号注册日志与快递签收单修正。\n② 治唯一性与非法字符（2 分）：先清洗姓名非法数字（刘芳123 → 刘芳），再用实体解析对手机号、下单日、金额、地址做加权相似度与阈值比对，合并去重 O1003/O1004。\n③ 治准确性冲突（1.5 分）：实体解析聚簇陈明记录后，用真值发现对比会员主数据中心（MDMS）权威源与会员有效期时间戳，确认准确等级。\n④ 治有效性异常（1 分）：按金额非负规则拦截 O1002(-150)，核实属退款单则迁至退款表，属录错则按支付流水修复；核验 O1006 零元单业务标签。\n⑤ 治完整性（1.5 分）：O1002 地址可借同会员历史常用地址做热卡近邻填补（发货前须确认）；O1005 手机号从会员主库关联或重新采集；O1006 会员等级按消费总额业务规则或决策树预测补全。\n\n（3）根因工具选型（2 分）：\n选用帕累托图（Pareto Chart）：将各类原因按频次降序画柱状图并叠加累计百分比折线，依据 80/20 二八法则直观锁定占 85% 的两大核心病根，优先加固旧版接口与 Excel 导入模板校验。",
    keywords: ["注册晚于下单", "深圳 vs 北京CFD矛盾", "O1003/O1004实体解析", "O1002负金额核查", "陈明等级真值发现", "帕累托图 80/20"],
    explain: "紧抓时间倒挂、地理包含矛盾、非法字符和帕累托图 80/20 优先级应用。"
  },
  {
    id: "bdg_case_4", topic: "05", type: "case", diff: "hard",
    stem: "【20分压轴 · 智慧医院患者诊疗记录脏数据表（高敏感场景）】\n某医院整合门诊系统（HIS）与检验系统（LIS）建设临床数据中心（CDR）时，抽检出以下患者记录表（当前年份 2026 年）：\n\n| 病历号 | 患者姓名 | 身份证号 | 性别 | 身高(cm) | 体重(kg) | 血型 | 婚姻状态 | 配偶联系电话 | 住址最后更新 |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |\n| P01 | 赵敏 | 310101199204051122 | 女 | 165 | 52 | A | 未婚 | NULL | 2026-02-10 |\n| P02 | 赵敏 | 310101199204051122 | 女 | 165 | 52 | B | 未婚 | NULL | 2026-02-10 |\n| P03 | 钱伟 | 310101198006083344 | 男 | 178 | -70 | O | 已婚 | 13988887777 | 2019-05-01 |\n| P04 | 孙丽 | 31010119950912556X | 女 | 1620 | 48 | NULL | 已婚 | NULL | 2025-11-20 |\n| P05 | 李强 | 31010119750101汉字 | 男 | 175 | 76 | AB | 离异 | NULL | 2026-01-15 |\n\n请回答（20 分）：\n（1）全面指出上表存在的所有数据质量问题及对应维度（须区分真缺失与伪缺失、时效性等）（10 分）；\n（2）针对医疗高敏感场景，逐项给出治理基本思路（重点说明为何血型冲突与血型缺失绝不可用简单均值/热卡草率处理）（10 分）。",
    source: "第 5 章 · 20 分压轴实战（高敏感医疗质量治理）",
    modelAnswer: "（1）问题诊断（10 分）：\n① 唯一性问题（2 分）：P01 与 P02 身份证号、姓名、体征完全一致，属门诊与检验系统重复建档。\n② 准确性 / 实体同一性问题（2 分）：同为赵敏的 P01 与 P02，血型一写 A、一写 B，关键临床指标严重冲突。\n③ 有效性问题（2.5 分）：P03 体重 -70kg 为负值；P04 身高 1620cm 严重超界（疑似毫米误填）；P05 身份证号含非法汉字字符。\n④ 完整性问题（2 分）：P01/P02 未婚、P05 离异的配偶电话为空属本该为空的伪缺失；P04 血型为空、已婚却配偶电话为空属真缺失。\n⑤ 时效性问题（1.5 分）：P03 住址更新时间停留在 2019-05-01（超 7 年未更新），存在显著数据老化与时效性风险。\n\n（2）医疗高敏感场景治理思路（10 分）：\n① 治唯一性 — 实体解析（2 分）：以身份证号高权重结合姓名、性别、体征计算加权相似度并与阈值比较，将 P01/P02 合并归入唯一患者主索引。\n② 治血型冲突 — 审慎真值发现＋半自动人工复核（2.5 分）：血型关乎输血生命安全，绝不可等权投票或自动盲选！应采取半自动化质量管理结合真值发现：赋予权威检验科（LIS）化验单远高于门诊手工录入（HIS）的数据源准确度权重，若仍存疑须触发临床强制预警并重新抽血检验采集确认。\n③ 治有效性异常（2 分）：设定生理值域规则（身高 [30,250]cm、体重 [1,300]kg）与 18 位身份证正则拦截异常；P03(-70) 与 P04(1620) 核对原始体检单修复（无法核实则置空重采）；P05 清除非法汉字并刷身份证读卡器重采。\n④ 治完整性（2 分）：未婚/离异配偶电话保留为空；P04 缺失的血型严禁使用热卡、众数或模型预测估算，必须调取历史权威检验单或临床重新采集；配偶电话在复诊时补采。\n⑤ 治时效性与源头防控（1.5 分）：基于时间戳建老化预警规则（超 2 年未更新弹窗核验），并用鱼骨图/故障树排查多系统孤岛原因，建设全院患者主数据管理系统（MDMS）。",
    keywords: ["P01/P02重复与血型冲突", "半自动管理+LIS高权重真值发现", "严禁热卡估算血型须重采", "负体重/超界身高/非法汉字", "7年未更新时效性"],
    explain: "本题突出“治理方法须因字段业务敏感度而异”——医疗关键字段必须走权威源核验、半自动复核与重新采集。"
  },
  {
    id: "bdg_case_5", topic: "06", type: "case", diff: "hard",
    stem: "【20分压轴 · 政务多部门集成与脏数据综合治理（跨 Ch.5 + Ch.6）】\n某市打通公安户籍库（系统 A，表名 Resident_Table，姓名单列 Name，日期格式 1998-04-23）与社保库（系统 B，表名 Citizen_Info，姓名拆为 Last_Name 和 First_Name，日期格式 April 23, 1998）。上月社保局未通知市大数据局，擅自将本地“联系电话”拆成“手机”和“座机”两列导致夜间集成报错。初步合并后样本表如下（当前年份 2026 年）：\n\n| 序号 | 姓名 | 身份证号 | 性别 | 出生日期 | 婚姻状态 | 户籍城市 | 邮编 | 参保状态 |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- |\n| 1 | 张伟 | 440103199804230011 | 男 | 1998-04-23 | 未婚 | 广州 | 510000 | 正常 |\n| 2 | 张伟 | 440103199804230011 | 男 | 1998-04-23 | 已婚 | NULL | 510000 | 正常 |\n| 3 | 王芳 | 440103199607110022 | 女 | 1996-07-11 | 已婚 | 深圳 | 510000 | 正常 |\n| 4 | 李雷 | 440103199012010033 | 男 | 2090-12-01 | 已婚 | 广州 | 510000 | NULL |\n\n请回答（20 分）：\n（1）结合第 6 章知识，指出两部门对接中体现了哪些数据集成挑战（须明确区分语法异构与语义异构）（6 分）；\n（2）结合第 5 章知识，识别合并表中的全部数据质量问题并给出治理基本思路（10 分）；\n（3）若市政府要求“汇总全市历史数据做宏观分析报表，且不推倒重做各局原有异构系统”，在传统数据集成三法与主数据治理模式中应如何选型？（4 分）",
    source: "第 5 + 6 章 · 跨章综合 20 分压轴实战",
    modelAnswer: "（1）第 6 章数据集成挑战识别（6 分）：\n① 语法异构（2 分）：表名不同（Resident_Table vs Citizen_Info）、姓名拆合不同（单列 vs 姓＋名）、日期格式不同（1998-04-23 vs April 23, 1998），属命名与格式差异，通过模式映射较易解决；\n② 语义异构（2 分）：合并表中同为张伟的两行一写“未婚”、一写“已婚”，仅看结构无法判定，需理解业务含义与婚姻变更语境；\n③ 自治性挑战（2 分）：社保局未通知即本地拆分“联系电话”字段导致集成报错，体现数据源强自治性。\n\n（2）第 5 章脏表诊断与治理思路（10 分）：\n① 唯一性（2.5 分）：序号 1 与 2 身份证号相同属重复记录 → 用实体解析按身份证号、姓名、出生日期计算加权相似度并与阈值比较，归簇合并；\n② 准确性/实体同一性（2.5 分）：序号 1 与 2 婚姻状态冲突（未婚 vs 已婚）→ 实体解析后用真值发现，按数据源权威准确度加权投票（引入民政婚姻登记权威源赋予最高权重）并核验更新时间确立真值；\n③ 完整性（2 分）：序号 2 城市为空属可推导伪缺失，按“邮编 510000 → 广州”自动补齐；序号 4 参保状态为空属真缺失，回查社保源库重新采集或结合缴费记录推导填补；\n④ 一致性（1.5 分）：序号 3 深圳 vs 邮编 510000（广州）违背“邮编→城市”依赖 → 用 FD/CFD 规则检出并核实公安户籍权威地址修复；\n⑤ 有效性（1.5 分）：序号 4 出生日期 2090-12-01 为未来日期且与身份证年份 1990 矛盾 → 按时间值域与“身份证号→出生日期”规则修正为 1990-12-01。\n\n（3）集成与主数据架构选型（4 分）：\n① 传统数据集成选型（2 分）：面向全市历史数据宏观分析报表，选用数据仓库（Data Warehouse），通过 ETL 抽取清洗转换并物理集中存储（高实时增量辅以 CDC）；\n② 主数据治理模式选型（2 分）：需保留各局异构系统同时实现全市居民档案统一，选用主数据治理的联邦模式（Federated Mode：建全局唯一居民 MDMS 中心，将各局异构系统视作独立联邦实体协同交互）。",
    keywords: ["语法异构 vs 语义异构", "自治性(擅拆字段)", "实体解析+真值发现", "邮编推导+CFD+未来日期", "数据仓库 ETL", "主数据联邦模式"],
    explain: "完美融合第 4、5、6 三章最硬核的录音必考知识点，且严守第 6 章考试截止线。"
  },
  {
    id: "bdg_case_6", topic: "05", type: "case", diff: "hard",
    stem: "【模拟卷 A 压轴 · 连锁商超会员融合脏数据表（20 分）】\n某连锁商超将线上会员系统与线下 ERP 门店会员表融合后，抽检得到如下《商超会员数据表》（当前年份 2026 年）：\n\n| 记录 | 会员名 | 身份证号 | 性别 | 年龄 | 手机号 | 城市 | 邮编 | 婚姻状况 | 配偶姓名 | 积分余额 |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |\n| 1 | 周涛 | 610104199406150112 | 男 | 32 | 13911110001 | NULL | 710000 | 未婚 | NULL | 1200 |\n| 2 | 周涛 | 610104199406150112 | 女 | 32 | 13911110001 | 西安 | 710000 | 未婚 | NULL | 1200 |\n| 3 | 林雪 | 610104199709200224 | 女 | -29 | 13822220002 | 上海 | 710000 | 已婚 | NULL | 560 |\n| 4 | 高新区科技路 | 610104198811030336 | 男 | 38 | 137001 | 西安 | 710000 | 离异 | NULL | -300 |\n| 5 | “\u00A0吴刚\u00A0” | 610104199102140448 | 男 | 195 | 13633330004 | 成都 | 610000 | 已婚 | 陈红 | NULL |\n\n请回答（20 分）：\n（1）全面诊断该数据表中存在的全部数据质量问题，指明具体位置与对应维度（10 分）；\n（2）针对你识别出的每一类问题，分别阐述治理的基本思路与方法（8 分）；\n（3）结合一种根因分析（RCA）工具，说明企业如何从源头避免此类脏数据再次产生（2 分）。",
    source: "模拟卷 A · 20 分压轴案例分析",
    modelAnswer: "（1）全面诊断（10 分，每类 2 分）：\n① 完整性：记录 1/2 未婚与记录 4 离异的“配偶姓名”属本该为空的伪缺失；记录 1 城市为空属可推导伪缺失（710000→西安）；记录 3 已婚配偶姓名为空、记录 5 积分余额为空属真缺失。\n② 唯一性：记录 1 与 2 身份证号、会员名、手机号完全相同，为重复会员记录。\n③ 准确性/实体同一性：记录 1 与 2 同为周涛，但性别一写男、一写女冲突。\n④ 一致性：记录 3 城市“上海”与邮编 710000（西安邮编）违背“邮编→城市”函数依赖。\n⑤ 有效性：记录 3 年龄 -29、记录 4 积分余额 -300 为负值；记录 5 年龄 195 超界（1991 年生应为 35 岁）；记录 4 把地址错位填进会员名且手机号 137001 位数非法；记录 5 会员名含首尾空格。\n\n（2）治理基本思路（8 分）：\n① 治完整性（2 分）：未婚/离异配偶保留为空；记录 1 城市由“邮编 710000→西安”自动推导补齐；记录 5 积分余额优先回查消费流水重新采集，不可得时用统计量/热卡填补；记录 3 配偶姓名重采或业务非必需时忽略。\n② 治唯一性 — 实体解析（2 分）：对身份证号、会员名、手机号等关键字段算相似度、加权求和并与阈值比较，将记录 1 与 2 归簇合并去重。\n③ 治准确性 — 真值发现（1.5 分）：实体解析后对记录 1/2 性别冲突执行真值发现，按线上/线下数据源历史准确度加权投票（降低抄袭源权重），或核验身份证第 17 位奇男偶女规则定真值。\n④ 治一致性 — FD/CFD（1 分）：制定“邮编→城市”FD/CFD 规则定位记录 3 矛盾，核对会员收货地址修正错误一方。\n⑤ 治有效性（1.5 分）：清洗记录 5 首尾空格；纠正记录 4 串列并重新采集姓名与 11 位手机号；拦截负年龄、负积分及超界年龄置空后，结合身份证出生年份（29 岁、35 岁）与交易流水修复。\n\n（3）根因治本（2 分）：\n用 5 Whys 五问法（或鱼骨图）层层追问定位“前端系统缺唯一身份证校验、缺值域与格式拦截规则、线上线下缺统一主数据中心”等根因，从源头加固校验并上线 MDMS。",
    keywords: ["伪缺失 vs 真缺失", "实体解析合并1/2", "真值发现解男/女冲突", "FD/CFD修上海/710000", "负值/超界/串列/空格", "5 Whys/鱼骨图"],
    explain: "完整覆盖完整性、唯一性、准确性、一致性、有效性五大维度的标准模拟卷 A 压轴题。"
  },
  {
    id: "bdg_case_7", topic: "05", type: "case", diff: "hard",
    stem: "【模拟卷 B 压轴 · 城市交通与医保补贴融合脏数据表（20 分）】\n某城市交通与医保协同平台整合“市民健康档案表”与“出行补贴表”后，出现如下 6 条问题记录（当前年份 2026 年）：\n\n| 编号 | 姓名 | 身份证号 | 性别 | 出生日期 | 城市 | 邮编 | 职业 | 年收入(万) | 联系方式更新年 |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |\n| T1 | 赵刚 | 110101199005010011 | 男 | 1990-05-01 | 北京 | 100000 | 工程师 | 30 | 2026 |\n| T2 | 赵刚 | 110101199005010011 | 男 | 1990-05-09 | NULL | 100000 | 工程师 | 30 | 2026 |\n| T3 | 钱梅 | 310101199508120022 | 女 | 1995/08/12 | 广州 | 200000 | 教师 | NULL | 2018 |\n| T4 | 孙浩 | 440101200210010033 | 男 | 2002-10-01 | 广州 | 510000 | 学生 | -5 | 2025 |\n| T5 | 李华@ | 510101198803150044 | 女 | 1988-03-15 | 成都 | 610000 | 医生 | 28 | 2026 |\n| T6 | 李华 | 510101198803150044 | 女 | 1988-03-15 | 成都 | 610000 | 医生 | 35 | 2026 |\n\n请回答（20 分）：\n（1）全面诊断该表中存在的全部数据质量问题，标明具体位置与对应维度（10 分）；\n（2）针对每类问题阐述治理基本思路（特别要求对 T3 缺失的“年收入”结合课件不同业务场景给出差异化处理思路）（10 分）。",
    source: "模拟卷 B · 20 分压轴案例分析（含课件表 6-3 场景化填补）",
    modelAnswer: "（1）全面诊断（10 分）：\n① 完整性（2 分）：T2 城市为空属可推导伪缺失（邮编 100000→北京）；T3 年收入为空属真缺失。\n② 唯一性（2 分）：T1 与 T2 同为赵刚（同身份证号）；T5 与 T6 同为李华（同身份证号，T5 多非法符号 @）。\n③ 准确性 / 实体同一性（2 分）：T1 与 T2 出生日期冲突（1990-05-01 vs 1990-05-09）；T5 与 T6 年收入冲突（28万 vs 35万）。\n④ 一致性（2 分）：T3 城市“广州”与邮编 200000（上海邮编）矛盾；T3 日期格式 1995/08/12 与其余行 YYYY-MM-DD 不统一。\n⑤ 有效性 ＆ 时效性（2 分）：T4 年收入 -5 万为负值违背值域；T5 姓名含非法符号 @；T3 联系方式更新年停留在 2018 年（已 8 年未更新，存在严重时效性老化）。\n\n（2）治理基本思路（10 分）：\n① 治完整性 — 重点场景化处理年收入（2.5 分）：T2 城市按“邮编→城市”规则补为北京；对 T3 缺失的“年收入”（参照课件表 6-3）：涉及隐私且非业务必需可直接忽略；有个人历史收入可用回归模型预测填补；有大量同职业（教师）/同龄记录可用热卡近邻填补；若用于商品推荐可用均值，若用于借贷风控保守评估可用最小值。\n② 治唯一性 — 实体解析（2 分）：先清洗 T5 非法符号 @，再对身份证号、姓名、职业等字段加权计算相似度并与阈值比较，合并 T1/T2 与 T5/T6。\n③ 治准确性 — 真值发现（2 分）：实体解析后，T1/T2 出生日期直接以身份证号（19900501）权威校验；T5/T6 年收入（28万 vs 35万）采用真值发现按数据源历史准确度加权投票（降低抄袭依赖源权重）或回查税务权威源定真值。\n④ 治一致性（1.5 分）：统一日期格式为 YYYY-MM-DD；建立“邮编→城市”FD/CFD 规则定位 T3 矛盾并核验常住地修复。\n⑤ 治有效性 ＆ 时效性（2 分）：拦截 T4 负收入 -5 置空后参照缺失值处理（在校学生无收入可按业务规则填 0）；清除 T5 非法字符；对 T3 超 8 年未更新联系方式建立时间戳老化预警机制，在下次政务办理时提示核验更新。",
    keywords: ["年收入场景化处理(忽略/回归/热卡/均值/最小值)", "T1/T2出生日期校验", "T5/T6实体解析+真值发现", "广州 vs 200000 CFD", "负收入与@字符", "2018年时效性老化"],
    explain: "结合课件 P24 表 6-3 专门考查“同是缺失值，不同业务场景要选不同填补策略”的加分思维！"
  },
  {
    id: "bdg_case_8", topic: "06", type: "case", diff: "hard",
    stem: "【模拟卷 C 压轴 · 高校教务与图书馆学生档案融合脏数据表（20 分）】\n某高校将教务系统（表名 Student_Info，列 stu_name、enroll_date 格式 2023-09-01）与图书馆系统（表名 Reader_Table，列 reader_name、enroll_date 格式 Sep 1, 2023）合并后，得到如下学生样本表（当前年份 2026 年，GPA 满分 4.0）：\n\n| 行号 | 学号 | 姓名 | 性别 | 学院 | 专业 | 入学日期 | 预计毕业日 | GPA | 宿舍楼 |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |\n| S1 | 2023001 | 陆远 | 男 | 经管院 | 大数据管理 | 2023-09-01 | 2027-06-30 | 3.75 | NULL |\n| S2 | 2023001 | 陆远 | 男 | 经管院 | 大数据管理 | 2023-09-01 | 2027-06-30 | 3.20 | 竹园 3 号楼 |\n| S3 | 2023002 | 苏晴 | 女 | 计算机院 | 大数据管理 | 2027-09-01 | 2023-06-30 | 4.85 | 丁香 2 号楼 |\n| S4 | 2023003 | 丁香 5 号楼 | 男 | 经管院 | 财务管理 | 2023-09-01 | 2027-06-30 | -0.50 | NULL |\n| S5 | 2023004 | “\u00A0陈希\u00A0” | 女 | 经管院 | NULL | 2023-09-01 | 2027-06-30 | NULL | 丁香 4 号楼 |\n\n请回答（20 分）：\n（1）指出两系统表名/列名/日期格式差异属于哪类数据集成异构，并全面诊断上表全部数据质量问题与对应维度（10 分）；\n（2）逐项给出针对上表质量问题的治理基本思路（8 分）；\n（3）若使用故障树图（Fault Tree）追溯脏数据根因，请简述故障树分析的基本逻辑思路（2 分）。",
    source: "模拟卷 C · 20 分压轴案例分析（高校多源融合）",
    modelAnswer: "（1）异构类型与质量问题诊断（10 分）：\n① 集成异构识别（1.5 分）：表名（Student_Info vs Reader_Table）、列名（stu_name vs reader_name）及日期显示格式差异属于语法异构，做模式映射即可解决。\n② 唯一性问题（2 分）：S1 与 S2 学号、姓名、专业完全一致，为两系统合并产生的重复学生记录。\n③ 准确性 / 实体同一性问题（1.5 分）：同为陆远的 S1 与 S2，GPA 分别为 3.75 和 3.20，同人成绩冲突。\n④ 一致性问题（2 分）：S3“大数据管理”专业归属经管院却填在“计算机院”，违背“专业→学院”函数依赖；且 S3 入学日期（2027-09-01）晚于预计毕业日（2023-06-30），时间逻辑倒挂。\n⑤ 有效性问题（1.5 分）：S3 的 GPA 4.85 超出满分 4.0 上界；S4 的 GPA -0.50 为负值；S4 将宿舍地址“丁香 5 号楼”错位串列填入姓名栏；S5 姓名含首尾空格。\n⑥ 完整性问题（1.5 分）：S1、S4 宿舍楼为空，S5 专业与 GPA 为空。\n\n（2）逐类治理基本思路（8 分）：\n① 治唯一性 — 实体解析（2 分）：以学号为主结合姓名、学院、专业计算字段加权相似度并与阈值比较，将 S1 与 S2 聚簇合并。\n② 治准确性 — 真值发现（1.5 分）：实体解析后对 S1/S2 的 GPA 冲突开展真值发现，赋予教务成绩系统远高于图书馆同步副本的数据源准确度权重（避免旧副本抄袭误导），确立 3.75 或教务最新真值。\n③ 治一致性 — FD/CFD（1.5 分）：建立“专业→学院”函数依赖与“入学日期 < 毕业日期”规则检出 S3 冲突，回查教务学籍库修正学院并调换倒挂日期。\n④ 治有效性（1.5 分）：清除 S5 空格；纠正 S4 串列将“丁香 5 号楼”移回宿舍列并重采姓名；按 GPA 值域 [0, 4.0] 拦截 S3(4.85) 与 S4(-0.50) 置空后，从教务成绩库重新采集修复。\n⑤ 治完整性（1.5 分）：S1 宿舍楼在合并 S2 后自动补全为“竹园 3 号楼”；S5 专业与 GPA 优先从教务权威库重新采集（切忌随意用均值虚填学生成绩单！）。\n\n（3）故障树根因分析思路（2 分）：\n采用自顶向下逻辑演绎：将“学生档案脏数据频发”作为顶输出事件，逐层用“与门/或门”向下拆解管理、业务、技术直接原因（如系统缺唯一约束与范围校验、接口同步滞后、手工导表无模板），直至定位不可再分的根本原因。",
    keywords: ["语法异构", "S1/S2实体解析+教务权威真值发现", "专业→学院 FD + 入学晚于毕业", "GPA超界/负值/串列", "故障树自顶向下逻辑门演绎"],
    explain: "贴近高校真实场景的压轴综合题，串联语法异构、五大质量维度与故障树逻辑演绎法。"
  }
];

// ==================== 2 套高频陷阱专项计时小测（每套 15 题 = 30 道独立速测题） ====================
const BDG_QUIZZES = [
  {
    id: "bdg_quiz_1",
    title: "专项速测 1｜元数据三分类 ＆ 防混概念狙击",
    badge: "录音高频速测",
    minutes: 10,
    subtitle: "15 题限时 10 分钟 · 10 道给例秒判业务/技术/操作元数据 + 5 道防混狙击",
    desc: "专攻老师在录音 16:21 与 17:40 点名必考的“给你一条元数据辨别属于哪类”以及“5范畴/6功能/3方案 vs 主数据3模式”致命混淆点！",
    questions: [
      { id: "bdg_q1_1", topic: "03", type: "single", diff: "easy", stem: "【3秒秒判】“月活跃用户数（MAU）＝ 自然月内至少登录一次 APP 的去重用户总数”属于哪类元数据？", options: ["业务元数据", "技术元数据", "操作元数据", "主数据"], answer: 0, explain: "指标口径与计算定义属于典型的业务元数据。", source: "第 3 章 · 元数据三分类速测", quiz: true },
      { id: "bdg_q1_2", topic: "03", type: "single", diff: "easy", stem: "【3秒秒判】“表 dim_user 的字段 user_id 为 BIGINT 主键、建有 B+ 树索引”属于哪类元数据？", options: ["业务元数据", "技术元数据", "操作元数据", "主数据"], answer: 1, explain: "物理表名、字段类型、主外键与索引属于技术元数据。", source: "第 3 章 · 元数据三分类速测", quiz: true },
      { id: "bdg_q1_3", topic: "03", type: "single", diff: "easy", stem: "【3秒秒判】“今晨 04:15 数据仓库全量跑批任务耗时 22 分钟，抛出 5 条超时错误日志”属于哪类元数据？", options: ["业务元数据", "技术元数据", "操作元数据", "主数据"], answer: 2, explain: "批处理作业执行日志与异常错误日志属于操作元数据。", source: "第 3 章 · 元数据三分类速测", quiz: true },
      { id: "bdg_q1_4", topic: "03", type: "single", diff: "medium", stem: "【3秒秒判】“源系统 ERP 字段 mat_code 到数仓 dwd_material 表的源到目标映射文档”属于哪类元数据？", options: ["业务元数据", "技术元数据", "操作元数据", "主数据"], answer: 1, explain: "课件 P11 明确将源到目标映射文档与 ETL 作业详情归为技术元数据。", source: "第 3 章 · 元数据三分类速测", quiz: true },
      { id: "bdg_q1_5", topic: "03", type: "single", diff: "medium", stem: "【3秒秒判】“客户信用评级 A/B/C 分级业务标准以及该数据集的业务负责人联系方式”属于哪类元数据？", options: ["业务元数据", "技术元数据", "操作元数据", "主数据"], answer: 0, explain: "业务标准、分类口径与业务干系人/负责人联系方式属于业务元数据。", source: "第 3 章 · 元数据三分类速测", quiz: true },
      { id: "bdg_q1_6", topic: "03", type: "single", diff: "medium", stem: "【3秒秒判】“数据中心服务级别协议（SLA）条款、数据归档保留期限与灾备演练计划”属于哪类元数据？", options: ["业务元数据", "技术元数据", "操作元数据", "主数据"], answer: 2, explain: "SLA 协议、归档保留规则与灾备计划属于课件 P13 操作元数据。", source: "第 3 章 · 元数据三分类速测", quiz: true },
      { id: "bdg_q1_7", topic: "03", type: "single", diff: "medium", stem: "【3秒秒判】“HDFS 上某 1GB 日志文件被切成 8 个数据块，各块所在服务器节点地址列表”属于哪类元数据？", options: ["业务元数据", "技术元数据", "操作元数据", "主数据"], answer: 1, explain: "课件 P12 原例：HDFS 文件分块与存储节点映射属于技术元数据。", source: "第 3 章 · 元数据三分类速测", quiz: true },
      { id: "bdg_q1_8", topic: "03", type: "single", diff: "hard", stem: "【3秒秒判】“某客户数据集的隐私安全级别定义、数据来源与血缘说明、数据质量校验规则”在课件中归为哪类元数据？", options: ["业务元数据", "技术元数据", "操作元数据", "主数据"], answer: 0, explain: "课件 P9 明确把数据质量规则、数据血缘与安全隐私级别列入业务元数据！", source: "第 3 章 · 元数据三分类速测", quiz: true },
      { id: "bdg_q1_9", topic: "03", type: "single", diff: "hard", stem: "【3秒秒判】“数据库表对象属性、文件格式模式定义以及数据 CRUD 规则”在课件中归为哪类元数据？", options: ["业务元数据", "技术元数据", "操作元数据", "主数据"], answer: 1, explain: "课件 P11 明确把表对象属性、文件格式模式与 CRUD 规则列入技术元数据！", source: "第 3 章 · 元数据三分类速测", quiz: true },
      { id: "bdg_q1_10", topic: "03", type: "single", diff: "easy", stem: "【3秒秒判】“系统补丁与版本维护执行状态、磁盘容量与接口历史使用模式统计”属于哪类元数据？", options: ["业务元数据", "技术元数据", "操作元数据", "主数据"], answer: 2, explain: "补丁维护状态、容量和使用模式属于课件 P13 操作元数据。", source: "第 3 章 · 元数据三分类速测", quiz: true },
      { id: "bdg_q1_11", topic: "03", type: "single", diff: "medium", stem: "【防混狙击】下列哪一项属于元数据的“6 大功能”，但不在“5 大范畴”列表之中？", options: ["血缘分析", "影响分析", "管理（Management）", "业务规则"], answer: 2, explain: "6 大功能＝描述、定位、检索、管理、评估、交互，其中“管理”是比 5 大范畴多出的统筹功能。", source: "第 3 章 · 5 范畴 vs 6 功能", quiz: true },
      { id: "bdg_q1_12", topic: "03", type: "single", diff: "medium", stem: "【防混狙击】某中型制造企业需要建设统一标准化的元数据管理体系，减少网状接口冗余，最契合的元数据管理方案是？", options: ["分布式方案", "集中式方案", "本地模式", "混合模式"], answer: 1, explain: "集中式元数据方案最适合中型企业；本地与混合属于第 4 章主数据架构模式！", source: "第 3 章 · 防混狙击", quiz: true },
      { id: "bdg_q1_13", topic: "04", type: "single", diff: "medium", stem: "【防混狙击】以下哪一组全部属于第 4 章“主数据治理的三大架构模式”？", options: ["分布式、集中式、联邦式", "本地模式、联邦模式、混合模式", "合并式、注册式、共存式", "概念、逻辑、物理"], answer: 1, explain: "口诀：元数是“分-集-联”，主数是“本-联-混”！", source: "第 4 章 · 防混狙击", quiz: true },
      { id: "bdg_q1_14", topic: "04", type: "single", diff: "easy", stem: "【防混狙击】在存储载体上，元数据与主数据的核心区别是？", options: ["两者都必须存放在 MDMS 中", "元数据无固定专用系统（存文件或元数据库），主数据理论上统一存于专门的 MDMS 中", "元数据必须存 HDFS，主数据必须存 XML", "两者都只能存非结构化文本文件"], answer: 1, explain: "老师录音 19:33 专门对比了二者的存储差异。", source: "第 4 章 · 存储位置对比", quiz: true },
      { id: "bdg_q1_15", topic: "04", type: "single", diff: "medium", stem: "【防混狙击】下列哪一项允许同时存在多个 MDM 组件或子系统、不再强制全局唯一主数据中心，最适合超大型跨企业共享？", options: ["元数据联邦式方案", "主数据本地模式", "主数据联邦模式", "主数据混合模式"], answer: 3, explain: "只有主数据混合模式（Hybrid Mode）打破全局唯一 MDM 限制，灵活性最高。", source: "第 4 章 · 主数据三模式", quiz: true }
    ]
  },
  {
    id: "bdg_quiz_2",
    title: "专项速测 2｜语法/语义异构 ＆ 架构/质量高频辨析",
    badge: "录音高频速测",
    minutes: 10,
    subtitle: "15 题限时 10 分钟 · 8 道语法/语义异构秒判 + 7 道原材料/维度/根因狙击",
    desc: "专攻老师在录音 27:47 点名的“给例子分辨语法异构 vs 语义异构”，以及 6 类原材料分层、4 固有 vs 6 核心维度和 4 大根因工具！",
    questions: [
      { id: "bdg_q2_1", topic: "06", type: "single", diff: "easy", stem: "【异构秒判】A 系统的表叫 Customer_Info，B 系统的表叫 Client_Table，二者均存企业客户档案。这属于？", options: ["语法异构", "语义异构", "自治性挑战", "分布性挑战"], answer: 0, explain: "表名命名规则不同属于语法异构。", source: "第 6 章 · 语法 vs 语义异构速测", quiz: true },
      { id: "bdg_q2_2", topic: "06", type: "single", diff: "easy", stem: "【异构秒判】A 库用单列 Address 存地址，B 库拆成 Province、City、Street 三列。这属于？", options: ["语法异构", "语义异构", "自治性挑战", "分布性挑战"], answer: 0, explain: "字段结构拆合差异属于语法异构，建模式映射即可统一。", source: "第 6 章 · 语法 vs 语义异构速测", quiz: true },
      { id: "bdg_q2_3", topic: "06", type: "single", diff: "medium", stem: "【异构秒判】A 医院“住院天数”含入院当天，B 医院不含入院当天，两库列名均叫 stay_days。这属于？", options: ["语法异构", "语义异构", "自治性挑战", "分布性挑战"], answer: 1, explain: "同名字段背后业务统计口径与含义不同，属于典型的语义异构。", source: "第 6 章 · 语法 vs 语义异构速测", quiz: true },
      { id: "bdg_q2_4", topic: "06", type: "single", diff: "easy", stem: "【异构秒判】A 库金额字段类型为 VARCHAR 字符串，B 库金额字段类型为 DECIMAL(10,2)。这属于？", options: ["语法异构", "语义异构", "自治性挑战", "分布性挑战"], answer: 0, explain: "数据类型定义差异属于语法异构。", source: "第 6 章 · 语法 vs 语义异构速测", quiz: true },
      { id: "bdg_q2_5", topic: "06", type: "single", diff: "medium", stem: "【异构秒判】财务部定义“活跃用户”为近 30 天有付费，运营部定义为近 7 天有登录，两表均存为 active_flag 列。这属于？", options: ["语法异构", "语义异构", "自治性挑战", "分布性挑战"], answer: 1, explain: "业务概念内涵不同导致同名不同义，须理解业务语义与领域知识，属语义异构。", source: "第 6 章 · 语法 vs 语义异构速测", quiz: true },
      { id: "bdg_q2_6", topic: "06", type: "single", diff: "easy", stem: "【异构秒判】A 系统性别编码用 1/0，B 系统性别编码用 M/F，二者含义完全无歧义且一一对应。这属于？", options: ["语法异构", "语义异构", "自治性挑战", "分布性挑战"], answer: 0, explain: "单纯编码符号与表示形式不同、不涉及语义歧义，属于语法异构。", source: "第 6 章 · 语法 vs 语义异构速测", quiz: true },
      { id: "bdg_q2_7", topic: "06", type: "single", diff: "medium", stem: "【异构秒判】A、B 两政务表中均有记录“李明 / 男 / 1995-03-12”，但 A 表记“在职”、B 表记“离职”，需查背景辨明是工作变动还是重名。这属于？", options: ["语法异构", "语义异构", "自治性挑战", "分布性挑战"], answer: 1, explain: "同结构同表头下的数据真实状态内容冲突，属语义异构。", source: "第 6 章 · 语法 vs 语义异构速测", quiz: true },
      { id: "bdg_q2_8", topic: "06", type: "single", diff: "medium", stem: "【异构秒判】A 跨境电商商品价格为含税美元，B 平台商品价格为不含税人民币，列名均叫 price。这属于？", options: ["语法异构", "语义异构", "自治性挑战", "分布性挑战"], answer: 1, explain: "涉及税费口径与币种业务含义差异，需要领域知识换算，属于语义异构。", source: "第 6 章 · 语法 vs 语义异构速测", quiz: true },
      { id: "bdg_q2_9", topic: "02", type: "single", diff: "medium", stem: "【6原材料狙击】在课件 P12 架构元素表中，“财务（Finance）、物资（Materials）、生产（Production）”属于哪一类原材料？", options: ["数据域（Data Domain）", "数据主题（Data Subject）", "数据实体（Data Entity）", "物理实体（Physical Entity）"], answer: 0, explain: "财务、物资、生产是最高层的数据域（Data Domain）；采购、合同、客户、供应商是数据主题（Data Subject）。", source: "第 2 章 P12 · 6 类原材料", quiz: true },
      { id: "bdg_q2_10", topic: "02", type: "single", diff: "medium", stem: "【6原材料狙击】在课件 P12 中，“Equipment（父）、Transformer（子）、Capacitor（子）”属于哪一类原材料，对应哪一层数据模型？", options: ["数据主题 → 概念模型", "逻辑实体 → 逻辑模型", "属性 → 物理模型", "物理实体 → 物理模型"], answer: 1, explain: "描述父子继承与关联关系、通常满足 2NF 的是逻辑实体（Logical Entity），归属逻辑层。", source: "第 2 章 P12 · 6 类原材料", quiz: true },
      { id: "bdg_q2_11", topic: "02", type: "single", diff: "easy", stem: "【6原材料狙击】在课件 P12 中，“Equipment Table、EquipmentMsg、EquipmentBean”属于哪一类原材料？", options: ["数据实体", "逻辑实体", "属性", "物理实体（Physical Entity）"], answer: 3, explain: "数据库表、内存结构与网络报文属于物理实体，唯一对应物理层。", source: "第 2 章 P12 · 6 类原材料", quiz: true },
      { id: "bdg_q2_12", topic: "05", type: "single", diff: "medium", stem: "【维度狙击】Strong-Wang（1996）的 4 大固有维度与 DAMA UK（2013）的 6 大核心维度之间，唯一共同包含的维度是？", options: ["完整性（Completeness）", "一致性（Consistency）", "准确性（Accuracy）", "可信性（Believability）"], answer: 2, explain: "4 固有＝准确/客观/可信/声誉；6 核心＝完整/唯一/时效/有效/准确/一致；共同项只有“准确性”！", source: "第 5 章 · 4 固有 vs 6 核心", quiz: true },
      { id: "bdg_q2_13", topic: "05", type: "single", diff: "medium", stem: "【缺失狙击】某银行借贷风控模型中客户“年收入”字段缺失，若采取最保守的风险控制原则，参照课件表 6-3 应优先用什么统计量填补？", options: ["最大值", "最小值", "随机值", "正无穷 +∞"], answer: 1, explain: "课件 P24 表 6-3 原文：年收入在商品推荐场景可用平均值，在借贷风控场景可用最小值（保守估计）。", source: "第 5 章 P24 · 表 6-3 场景填补", quiz: true },
      { id: "bdg_q2_14", topic: "05", type: "single", diff: "easy", stem: "【根因狙击】在鱼骨图分析法中，用来标注“问题最终结果（如无法唯一识别同一客户）”并写在最右端的是，以及用椭圆圈出的是？", options: ["大骨、中骨", "特性（主骨右端）、主因", "小骨、逻辑门", "累计折线、柱状条"], answer: 1, explain: "鱼骨图最右端写特性/问题结果，大骨写人机技等大类，中骨写事实，小骨写深因，用椭圆圈出主因。", source: "第 5 章 P42 · 鱼骨图", quiz: true },
      { id: "bdg_q2_15", topic: "06", type: "single", diff: "medium", stem: "【截止红线内】在传统数据集成三大方法中，需要把多源当前与历史数据“物理集中搬迁”到中央仓库以支持企业 BI 报表的是？", options: ["联邦数据库系统（FDBS）", "中间件集成", "数据仓库（Data Warehouse）", "本地模式"], answer: 2, explain: "FDBS 和中间件均为逻辑集成（数据留在原库）；数据仓库是物理集中存储当前与历史数据。", source: "第 6 章 P13 · 传统三法对比", quiz: true }
    ]
  }
];

const BDG_COURSE = {
  id: "bdg",
  icon: "BG",
  title: "大数据治理",
  subtitle: "中文期末全真对标 · 单选20分 + 填空30分 + 简答30分 + 脏表案例20分",
  desc: "严格对齐复习课录音范围（Ch.1–Ch.6 截止至传统集成三法，零超纲）：共 118 题（50 单选 + 45 单空填空 + 15 简答 + 8 套 20 分脏数据表案例）+ 3 套 100 分全真卷 + 2 套高频陷阱速测",
  topics: [
    { id: "01", title: "背景与基础概念", short: "背景与基础概念", desc: "Gartner 年份轨迹、数据资源 4 差异与 DAMA 10 大治理对象" },
    { id: "02", title: "大数据架构管理", short: "大数据架构管理", desc: "架构 vs 架构产品、EA 4 域、6 类原材料→3 层模型与 CRUD" },
    { id: "03", title: "元数据管理", short: "元数据管理", desc: "5 范畴 vs 6 功能、3 类元数据辨别与 3 种管理方案（防混）" },
    { id: "04", title: "主数据管理", short: "主数据管理", desc: "3 特征、4 属性→3 支柱、MDMS 存储与 3 大治理模式（防混）" },
    { id: "05", title: "数据质量管理", short: "数据质量管理", desc: "4 固有 vs 6 核心、脏数据表 20 分压轴治理链与 4 大根因工具" },
    { id: "06", title: "数据集成（含截止线）", short: "数据集成", desc: "3 挑战、语法 vs 语义异构辨别与传统 3 法（截止到此不考超纲）" }
  ],
  questions: BDG_QUESTIONS,
  quizMeta: {
    tag: "录音点名 · 高频辨析与防混",
    title: "高频陷阱专项计时速测（2 套） →",
    subtitle: "2 套独立速测卷 · 专攻元数据三分类秒判、语法/语义异构与架构防混"
  },
  quizPapers: BDG_QUIZZES.map(({ questions, ...paper }) => ({
    ...paper,
    questionIds: questions.map(q => q.id)
  })),
  quizQuestions: BDG_QUIZZES.flatMap(p => p.questions),
  examPapers: [
    {
      id: "bdg_final_1",
      title: "全真期末模拟卷 A｜标准考纲卷（100分）",
      badge: "1:1 考纲",
      minutes: 90,
      subtitle: "31 题 · 单选 10×2(20分) + 填空 15×2(30分) + 简答 5×6(30分) + 脏表案例 1×20(20分)",
      desc: "100% 复刻真实期末卷配分与录音重点：10 道单选 + 15 道单空填空 + 5 道核心简答 + 连锁商超会员脏数据表 20 分压轴大题。",
      questionIds: [
        // 单选 10 题（20 分）
        "bdg_single_1","bdg_single_7","bdg_single_8","bdg_single_14","bdg_single_19",
        "bdg_single_23","bdg_single_31","bdg_single_35","bdg_single_39","bdg_single_45",
        // 填空 15 空（30 分）
        "bdg_fill_1","bdg_fill_4","bdg_fill_6","bdg_fill_8","bdg_fill_11",
        "bdg_fill_12","bdg_fill_16","bdg_fill_17","bdg_fill_18","bdg_fill_23",
        "bdg_fill_28","bdg_fill_29","bdg_fill_31","bdg_fill_37","bdg_fill_44",
        // 简答 5 题（30 分）
        "bdg_short_2","bdg_short_4","bdg_short_10","bdg_short_13","bdg_short_15",
        // 案例分析 1 题（20 分）
        "bdg_case_6"
      ]
    },
    {
      id: "bdg_final_2",
      title: "全真期末模拟卷 B｜高频陷阱卷（100分）",
      badge: "陷阱拔高",
      minutes: 90,
      subtitle: "31 题 · 单选 10×2(20分) + 填空 15×2(30分) + 简答 5×6(30分) + 脏表案例 1×20(20分)",
      desc: "与模拟卷 A 零重复！专攻 Gartner 专属年份、6 类原材料 2NF 逻辑实体、操作元数据判别、真值发现抄袭陷阱与医保交通脏表（含表 6-3 年收入场景填补）。",
      questionIds: [
        // 单选 10 题（20 分）
        "bdg_single_2","bdg_single_5","bdg_single_10","bdg_single_15","bdg_single_24",
        "bdg_single_27","bdg_single_34","bdg_single_40","bdg_single_42","bdg_single_48",
        // 填空 15 空（30 分）
        "bdg_fill_2","bdg_fill_5","bdg_fill_7","bdg_fill_9","bdg_fill_13",
        "bdg_fill_14","bdg_fill_19","bdg_fill_22","bdg_fill_24","bdg_fill_25",
        "bdg_fill_26","bdg_fill_30","bdg_fill_32","bdg_fill_38","bdg_fill_41",
        // 简答 5 题（30 分）
        "bdg_short_1","bdg_short_6","bdg_short_8","bdg_short_12","bdg_short_14",
        // 案例分析 1 题（20 分）
        "bdg_case_7"
      ]
    },
    {
      id: "bdg_final_3",
      title: "全真期末模拟卷 C｜考前押题卷（100分）",
      badge: "冲刺押题",
      minutes: 90,
      subtitle: "31 题 · 单选 10×2(20分) + 填空 15×2(30分) + 简答 5×6(30分) + 脏表案例 1×20(20分)",
      desc: "与卷 A/B 零重复！覆盖伪缺失计算、业务/技术元数据易错细节、语法/语义异构与自治性，压轴为高校教务与图书馆学生档案融合脏数据表。",
      questionIds: [
        // 单选 10 题（20 分）
        "bdg_single_3","bdg_single_12","bdg_single_16","bdg_single_21","bdg_single_25",
        "bdg_single_28","bdg_single_33","bdg_single_37","bdg_single_46","bdg_single_50",
        // 填空 15 空（30 分）
        "bdg_fill_3","bdg_fill_10","bdg_fill_15","bdg_fill_20","bdg_fill_21",
        "bdg_fill_27","bdg_fill_33","bdg_fill_34","bdg_fill_35","bdg_fill_36",
        "bdg_fill_39","bdg_fill_40","bdg_fill_42","bdg_fill_43","bdg_fill_45",
        // 简答 5 题（30 分）
        "bdg_short_3","bdg_short_5","bdg_short_7","bdg_short_9","bdg_short_11",
        // 案例分析 1 题（20 分）
        "bdg_case_8"
      ]
    }
  ]
};
