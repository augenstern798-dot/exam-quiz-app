// Each section supplies one worked exercise plus standalone follow-up questions.
// Section and question numbers are persisted in local progress. Never renumber old items.
const FA_WORKED_SECTIONS = [
  {
    "section": "1.1",
    "source": "p.1–14",
    "diff": "easy",
    "facts": "公司付清材料欠款、收回客户欠款、聘请尚未上班的 CEO、支付双周工资、领料投产、刚选定广告代理、核算本期所得税。",
    "task": "把七件事分为外部交易、内部事项和暂不入账，并说明哪些账户变动。Classify each event and identify its effect.",
    "answer": "外部交易有付款、收款、发薪。内部事项有领料和计税。仅聘请经理、选代理暂不入账。",
    "solution": "想象你是会计，今天桌上有七张通知。决定要不要写分录时，先找**已经发生的变化**。找得到公司哪项资源、义务或权益变了，再看金额能不能合理计量。有没有收到发票、钱有没有动，都只能当线索。\n\n| 课件事项 Event|分类|实际变化 Effect |\n| ---|---|--- |\n| 付清原材料欠款|外部 External|现金↓，应付账款↓，买入时已确认材料 |\n| 客户结清欠款|外部 External|现金↑，应收账款↓，销售时已确认收入 |\n| 刚聘请 CEO，尚未服务|暂不入账 No entry|尚无本期已取得的服务或已付报酬 |\n| 支付双周工资|外部 External|现金↓，冲应付工资或确认当期工资费用 |\n| 领原料投产|内部 Internal|原材料↓，在产品↑ |\n| 聘请广告代理，尚未履约|暂不入账 No entry|仅选定合作方，题目未说已付款或获服务 |\n| 算出本期应交所得税|内部 Internal|所得税费用↑，应交所得税↑ |\n\n**EN**　An external transaction involves another party. An internal event can change how the business uses its resources. A plan alone usually leaves the accounts unchanged.",
    "follow": [
      {
        "independent": false,
        "task": "若立即预付下月广告费 3,000，现在和下月如何记账？ Record the advance and subsequent expense.",
        "answer": "本月借预付广告费、贷现金，下月借广告费、贷预付，各 3,000。",
        "solution": "会。现在少了现金，多了未来接受服务的权利。Dr Prepaid Advertising 3,000，Cr Cash 3,000。等广告投放，再借 Advertising Expense，贷 Prepaid Advertising。\n\nThe advance creates an asset today. The expense follows delivery of the advertising service."
      }
    ]
  },
  {
    "section": "1.2",
    "source": "p.15–29",
    "diff": "easy",
    "facts": "月初权益 40,000，股东投入 10,000，服务收入 18,000，工资费用 9,000，账面值 5,000 的旧设备售得 6,200，其他综合收益增加 300，宣告股利 2,000。忽略税。",
    "task": "求处置损益、净利润、综合收益、权益增量和期末权益。Calculate the gain, net income, comprehensive income and closing equity.",
    "answer": "利得 1,200，净利润 10,200，综合收益 10,500，权益增加 18,500，期末 58,500。",
    "solution": "把股东权益想成一个有几条入口和出口的账户。股东又投入钱，权益会变多。公司本月卖东西赚钱，权益也变多。问“本月经营得怎样”时，只把第二种变化算进业绩。\n\n**课堂变式**　月初权益 40,000。本月股东投入 10,000，服务收入 18,000，工资费用 9,000，旧设备账面值 5,000 卖了 6,200，另有题目明确列作其他综合收益的增加 300，宣告股利 2,000。忽略税。\n\n| 要回答的问题|计算|结果 |\n| ---|---|--- |\n| 旧设备卖得怎样？ Gain|6,200 − 5,000|1,200 |\n| 本月净利润 Net income|18,000 − 9,000 + 1,200|10,200 |\n| 综合收益 Comprehensive income|10,200 + 300|10,500 |\n| 权益总变化 Change in equity|10,000 + 10,500 − 2,000|18,500 |\n| 期末权益 Closing equity|40,000 + 18,500|58,500 |\n\n最容易多算的是卖设备收到的 6,200。原来就有价值 5,000 的设备，把它换回现金不产生这部分利润。只有超出账面值的 1,200 是利得。\n\n**EN**　Owner contributions and distributions change equity directly. Comprehensive income excludes those owner transactions. Only the gain on disposal enters net income here.",
    "follow": [
      {
        "independent": false,
        "task": "若设备只卖了 4,600，其余不变，净利润与期末权益是多少？ Recalculate with lower sale proceeds.",
        "answer": "净利润 8,600，期末权益 56,900。",
        "solution": "原先利得 1,200 变成损失 400，合计少 1,600。净利润变 8,600，期末权益变 56,900。\n\nReplace the gain with a loss. Do not subtract the entire book value a second time."
      }
    ]
  },
  {
    "section": "1.3",
    "source": "p.30–42",
    "diff": "medium",
    "facts": "Tara 期初有现金 10,000、土地 40,000、股本 50,000，无其他余额。① 赊销服务 6,000。② 收回其中 2,500。③ 当月工资 1,600，先付 1,000。",
    "task": "写出三笔分录并计算现金和应收余额。Journalise the events and post to cash and receivables.",
    "answer": "期末现金 11,500，应收 3,500，应付工资 600。工资用一借两贷，详见下表。",
    "solution": "从期初余额接着做。发行股份后又花钱买地，手里剩现金 10,000、土地 40,000、股本 50,000。下面新增的三天均为变式。先说发生了什么，再把增加和减少翻成借贷。\n\n| 业务 Transaction|借方 Dr|贷方 Cr|利润变化 |\n| ---|---|---|--- |\n| ① 为顾客服务 6,000，下月收|Accounts Receivable 6,000|Service Revenue 6,000|＋6,000 |\n| ② 对方提前付回 2,500|Cash 2,500|Accounts Receivable 2,500|0 |\n| ③ 本月工资 1,600，先付 1,000|Wages Expense 1,600|Cash 1,000 ＋ Wages Payable 600|−1,600 |\n\n**为什么第三笔要写三行？** 员工已经挣了 1,600，所以费用要记足。银行只划走 1,000，剩余 600 由一笔负债解释。复式记账约束的是借贷合计，行数可以不一样。\n\n| T 账户 Account|借方记录 Left|贷方记录 Right|余额 Balance |\n| ---|---|---|--- |\n| Cash|期初 10,000 ＋ 收款 2,500|发工资 1,000|借 11,500 |\n| Accounts Receivable|赊销 6,000|已收 2,500|借 3,500 |\n| Wages Payable|—|未付 600|贷 600 |",
    "follow": [
      {
        "independent": false,
        "task": "配平期末会计等式，并解释为何利润高于现金增量。Reconstruct the accounting equation.",
        "answer": "55,000 = 600 + 54,400。利润比现金净增多 2,900。",
        "solution": "资产 11,500 + 3,500 + 40,000 = 55,000。负债 600。权益 50,000 + 6,000 − 1,600 = 54,400。右边也为 55,000。\n\nAssets equal liabilities plus equity. Cash rose by 1,500 while income rose by 4,400. The 2,900 gap is the receivable increase less wages still owed."
      },
      {
        "independent": false,
        "task": "第二笔误贷收入，试算能查出来吗？如何更正？ Correct the erroneous revenue credit.",
        "answer": "试算仍平。借服务收入、贷应收账款各 2,500。",
        "solution": "不能。贷方金额还是 2,500。应收没冲掉，资产多 2,500，收入和权益也多 2,500。改正时 Dr Service Revenue 2,500，Cr Accounts Receivable 2,500。现金已经对了，不要再动。\n\nEqual debits and credits do not prove that the right accounts were selected."
      }
    ]
  },
  {
    "section": "1.4",
    "source": "p.43–58",
    "diff": "medium",
    "facts": "公司按年报告、忽略一般通胀影响、区分流动与非流动、合并子公司、按受益期折旧、附注披露诉讼、按取得成本列示土地。",
    "task": "依次匹配七项会计假设或原则，说明题干线索。Identify the relevant assumptions and principles.",
    "answer": "分期、货币计量、持续经营、经济主体、配比、充分披露、历史成本。",
    "solution": "**课件对照**　同样是一块土地，题干出现“当初花了多少”是在问计量依据。换成“老板个人买的地能不能放进公司报表”，就变成主体边界。先抓动作，再挑术语。\n\n| 题干里的动作 Clue|对应概念 Concept|判断依据 |\n| ---|---|--- |\n| FedEx 每 12 个月出报表|Periodicity 会计分期|把持续经营切成一段段 |\n| 不因一般通胀重写所有金额|Monetary unit 货币计量|课件采用相对稳定的货币单位 |\n| Walgreen 区分流动与非流动|Going concern 持续经营|预期企业继续经营并按正常期限收付 |\n| GE 与子公司合并呈报|Economic entity 经济主体|先界定谁属于报告范围 |\n| 设备按受益期折旧|Matching 配比|受益跨期，费用也分期 |\n| 附注说明未决诉讼|Full disclosure 充分披露|仅看表内数字不足以理解风险 |\n| 土地升值，仍按原取得成本列示|Historical cost 历史成本|题目考原始计量基础 |\n\n**另外四种容易混的理由**　课件 p.54 的农作物按市价报告，线索是行业惯例 industry practice。诉讼可能获赔 650,000 却暂不确认利得，线索是谨慎 conservatism。获取信息太贵叫成本效益 cost-benefit。垃圾桶金额太小、直接列费用，线索是重要性 materiality。",
    "follow": [
      {
        "independent": false,
        "task": "报告准确却在贷款决定后才送达。缺哪项特征？再对比复核凭证和同行比较。Which qualitative characteristic is missing?",
        "answer": "缺及时性。复核对应可验证性，同行比较对应可比性。",
        "solution": "及时性 Timeliness。延迟使报告错过用途。若两个会计师拿同样凭证能核对出一致结果，突出的是可验证性 verifiability。若同行科目定义不一致、难以横向分析，关注可比性 comparability。\n\nTimeliness asks whether information reaches users while it can still affect a decision."
      },
      {
        "independent": false,
        "task": "预计保修费用与实际有差异，一定不符合忠实反映吗？ Is a difference in estimates necessarily an error?",
        "answer": "不一定。要看估计依据、计算过程与不确定性披露。",
        "solution": "不一定。看当时是否使用可获得的可靠资料，是否中立地计算并清楚说明估计的不确定性。故意删掉大额索赔记录会破坏完整性和中立性。\n\nAn estimate can faithfully represent the available evidence even when the eventual outcome differs."
      }
    ]
  },
  {
    "section": "1.5",
    "source": "p.59–71",
    "diff": "medium",
    "facts": "Tara 初始发行股份收 50,000，购地付 40,000。之后三天提供服务 6,000，收到其中 2,500，发生工资 1,600，付出 1,000。",
    "task": "编制七行调整前试算表，并解释借方合计与资产总额的差额。Prepare the unadjusted trial balance.",
    "answer": "借贷合计均为 56,600。资产为 55,000，另有借方工资费用 1,600。",
    "solution": "现在把 题中各账户的期末余额分别抄一行。日记账里有五笔业务，试算表却有七行，因为同一个现金账户出现多次，这里只抄最后余额。把每笔交易的借方金额直接相加，会把已经花掉的钱也算进去。\n\n| 调整前试算 Unadjusted trial balance|借 Dr|贷 Cr |\n| ---|---|--- |\n| Cash 现金|11,500|— |\n| Accounts Receivable 应收|3,500|— |\n| Land 土地|40,000|— |\n| Wages Payable 应付工资|—|600 |\n| Share Capital 股本|—|50,000 |\n| Service Revenue 服务收入|—|6,000 |\n| Wages Expense 工资费用|1,600|— |\n| 合计 Total|56,600|56,600 |\n\n**为什么资产只有 55,000，借方合计却是 56,600？** 费用也有借方余额。试算表是按借贷方向排，资产负债表按经济含义排。把费用 1,600 放到利润表，资产就回到 55,000。\n\n**EN**　Post each journal line to its account. Carry only the net balance into the trial balance. Debit balances can include expenses as well as assets.",
    "follow": [
      {
        "independent": false,
        "task": "只比较这三天服务和工资的结果。现金制和权责发生制利润各为多少？ Compare the two bases.",
        "answer": "现金制 1,500，权责发生制 4,400。",
        "solution": "假设只看这三天的服务和工资，现金制为 2,500 − 1,000 = 1,500，权责发生制为 6,000 − 1,600 = 4,400。股东投入和买地都不纳入这笔服务利润。\n\nThe two bases differ because customers and employees have not yet settled in full."
      }
    ]
  },
  {
    "section": "1.6",
    "source": "p.72–85",
    "diff": "medium",
    "facts": "Phoenix 1 月初支付全年保险 12,000，11 月初另外预收三个月租金 24,000，两项按月均摊。",
    "task": "比较 3 月末保险余额与本次调整额，再逐月列出 11 月至次年 1 月的预收余额。Distinguish balances from adjustments.",
    "answer": "3 月末预付保险 9,000。本次补 1,000 或 3,000 取决于此前调整。每月末预收租金依次为 16,000、8,000、0。",
    "solution": "**第一问，题目要求的是余额还是本次分录？** 保险费 12,000 覆盖全年，3 月末共消耗 3,000，剩下的资产为 9,000。若前两个月已逐月调整，3 月只补 1,000。若从未调整，3 月末一次补 3,000。看清 “no previous adjustments” 和 “adjustments are made monthly”。\n\n**第二问，现金已经记过吗？** 11 月 1 日收到三个月租金，现金当日记完。以后每过一个月，只在负债与收入之间挪 8,000。\n\n| 时点 Date|仍欠几个月|预收余额 Liability|累计赚得 Earned to date |\n| ---|---|---|--- |\n| Nov 1|3|24,000|0 |\n| Nov 30|2|16,000|8,000 |\n| Dec 31|1|8,000|16,000 |\n| Jan 31|0|0|24,000 |\n\n**跨年提醒**　最后一列是整个合同累计。若 12 月 31 日结账，新年 1 月的利润表只报告 8,000。预收负债却要从上年结转过来。",
    "follow": [
      {
        "independent": true,
        "task": "7 月 1 日投资 300,000，年息 5%，12 月末尚未收息。若从未调整或仅在 7 月记了 1,250，各补多少？ Accrue interest in both cases.",
        "answer": "分别补 7,500 和 6,250。借应收利息、贷利息收入。",
        "solution": "经过 6 个月，300,000 × 5% × 6 ÷ 12 = 7,500。Dr Interest Receivable，Cr Interest Revenue 各 7,500。若 7 月已记 1,250，此后未记，只需补 6,250。\n\nAccrue the amount earned to date less any amount already recorded."
      },
      {
        "independent": true,
        "task": "年末漏记应计利息费用 1,500。哪些报表项目高估或低估？ What is the effect of the omitted accrual?",
        "answer": "费用与负债少 1,500，利润与权益多 1,500，现金不变。",
        "solution": "少借费用 1,500，所以费用低估、净利润和权益高估。少贷应付利息 1,500，所以负债低估。现金和资产不变。两边仍能平，因为负债少了多少，权益就多了多少。\n\nLiabilities are understated and equity is overstated by equal amounts."
      }
    ]
  },
  {
    "section": "1.7",
    "source": "p.86–96",
    "diff": "hard",
    "facts": "Tara 本月发股收 50,000，付 40,000 买地，赚服务费 6,000，收回 2,500，工资 1,600 中付了 1,000。期初各项为零，无股利和其他调整。",
    "task": "串联四张报表，写出结账过程和结账后试算总额。Prepare statements and close temporary accounts.",
    "answer": "净利润及期末留存收益均为 4,400，现金 11,500，结账后借贷各 55,000。",
    "solution": "假设前面所有工资均已正确计提，本月无其他调整和股利。把试算表的七行拆给不同报表，先算利润，因为后面的留存收益需要它。\n\n| 报表 Statement|从哪些数开始|可交给下一张表的结果 |\n| ---|---|--- |\n| 利润表 Income statement|收入 6,000 − 工资 1,600|净利润 4,400 |\n| 留存收益表 Statement of retained earnings|期初 0 ＋ 净利 4,400 − 股利 0|期末留存 4,400 |\n| 资产负债表 Balance sheet|资产 55,000，应付 600、股本 50,000、留存 4,400|两边相等 |\n| 现金流量表 Statement of cash flows|经营 ＋1,500，投资 −40,000，筹资 ＋50,000|现金净增 11,500 |\n\n**亲手结账**　先借 Service Revenue 6,000、贷 Income Summary 6,000。再借 Income Summary 1,600、贷 Wages Expense 1,600。汇总账户还剩贷方 4,400，于是借 Income Summary、贷 Retained Earnings 各 4,400。\n\n**结账后**　只留下现金、应收、土地、应付工资、股本和留存收益。借方合计 55,000，贷方也是 55,000。下月收入从零开始，欠员工的 600 依旧要还。",
    "follow": [
      {
        "independent": false,
        "task": "下月支付工资 1,500，含上月应付的 600。分别用转回与不转回的方式写分录。Compare reversing and non-reversing entries.",
        "answer": "两种处理都只留下当月费用 900，并清掉上月应付 600。",
        "solution": "不转回，付款时 Dr Wages Payable 600，Dr Wages Expense 900，Cr Cash 1,500。\n\n若上月末的 600 作为应计项目，下月初先转回，Dr Wages Payable 600，Cr Wages Expense 600。付款日再 Dr Wages Expense 1,500，Cr Cash 1,500。本月净费用仍是 900。\n\nBoth procedures charge only the current month’s 900 to expense. Reversal changes the bookkeeping steps."
      },
      {
        "independent": true,
        "task": "收入 202,000、费用 210,000、分红 10,000。如何结清 Income Summary？ Close a net loss and account for dividends.",
        "answer": "贷记本年损益汇总 8,000，借记留存收益 8,000。含股利后权益共减 18,000。",
        "solution": "沿用收入 202,000，把费用改为 210,000。汇总账户剩借方 8,000，应贷记汇总 8,000、借记留存收益 8,000。若再分红 10,000，留存收益共减少 18,000。\n\nA loss decreases retained earnings. Dividends reduce it separately."
      }
    ]
  },
  {
    "section": "1.8",
    "source": "p.97–103",
    "diff": "medium",
    "facts": "商店采用永续盘存制，赊销商品售价 120、成本 70。",
    "task": "从扫描条码追踪到报表。列出两组分录及毛利，说明实时和批量处理的区别。Trace a credit sale through the accounting system.",
    "answer": "借应收 120、贷销售 120。借销售成本 70、贷存货 70。毛利 50。",
    "solution": "商店以 120 赊销一件成本 70 的商品，采用永续盘存制。收银员只扫描一次，集成系统要同时记录“顾客欠我多少”和“仓库少了多少”。\n\n| 阶段 Stage|这一笔具体发生什么 |\n| ---|--- |\n| 原始凭证 Source document|销售单保留商品编号、客户、日期、数量与售价 |\n| 输入 Input|扫描条码，选中客户，确认数量 |\n| 处理 Processing|Dr Accounts Receivable 120，Cr Sales 120，Dr Cost of Goods Sold 70，Cr Inventory 70 |\n| 存储 Storage|更新客户欠款、商品数量及总账余额 |\n| 输出 Output|应收清单多 120，库存少 70，本笔毛利 50 |\n\n**实时与批量处理**　两名店员同时卖最后一件货，实时更新库存更有用。每月统一处理所有员工工资，批量方式便于集中复核。联网让不同岗位共享记录，权限仍应按职责区分。",
    "follow": [
      {
        "independent": false,
        "task": "销售单已记但漏掉出库，毛利、存货与试算表会怎样？ Diagnose a missing cost entry.",
        "answer": "毛利被写成 120，存货高估 70，试算仍然平衡。",
        "solution": "收入和应收正确。存货多 70，销售成本少 70，毛利被写成 120，正确应为 50。缺失的整笔出库分录借贷各 70，试算表仍平。\n\nMissing the cost entry overstates both inventory and profit. Compare sales records with warehouse movements."
      }
    ]
  },
  {
    "section": "2.1",
    "source": "p.1–11",
    "diff": "easy",
    "facts": "咖啡店每杯 20，实际卖出 100 杯。收银员独自取消 5 张已收款订单、取走 100，日报与钱箱均为 1,900。",
    "task": "为什么账款一致仍可能存在舞弊？设计独立核查和内控措施。Explain the control failure and propose safeguards.",
    "answer": "日报和现金都受同一人控制。用独立出杯记录、撤销日志和审批记录交叉核对。",
    "solution": "咖啡店晚班收银员可以独自收钱、取消订单、清点钱箱，再把自己填写的日报交给老板。某天实际卖出 100 杯，每杯 20。收银员取消 5 张已经收款的订单，取走 100，钱箱和日报居然都显示 1,900。\n\n**为什么两者完全相等也抓不到？** 两个数字都由同一个人控制。找一份他不能修改的证据，例如厨房出杯记录或独立保存的取消日志。100 杯与 95 笔销售的差距就是调查起点。也要检查赠饮、重做、报废等正当原因，不能只凭差异指认舞弊。\n\n| 原则 Principle|在店里具体怎么做|留下什么证据 |\n| ---|---|--- |\n| 明确责任 Assign responsibility|每人独立工号和钱箱|操作人与班次 |\n| 完整记录 Maintain records|订单连续编号，取消保留原单|缺号、撤销清单 |\n| 保护与保险 Safeguard and insure|锁柜、限制钥匙，按风险安排保险或员工忠诚保证|保管交接记录 |\n| 分开保管和记账 Separate custody|出纳存钱，会计记账|存款回单与账簿 |\n| 拆分相关任务 Divide duties|退款另需主管批准|双人审批记录 |\n| 技术控制 Technology|禁止删除已结算交易|只追加的操作记录 |\n| 独立复核 Review|店长抽查订单、出杯、银行入账|差异跟进表 |",
    "follow": [
      {
        "independent": false,
        "task": "疲劳按错、故意改数字拿奖金和拿走现金，分别是什么？ Distinguish error, reporting fraud and theft.",
        "answer": "无意错误、虚假财务报告（若歪曲报表）、侵占资产。",
        "solution": "前者是无意错误，后者是蓄意误导。拿走现金属于 misappropriation of assets，虚报收入骗过贷款审核属于 fraudulent financial reporting。前者追查资产去了哪里，后者追查报表哪里被歪曲。\n\nError concerns an unintentional mistake. Fraud requires intent. The motive alone is not proof."
      },
      {
        "independent": false,
        "task": "员工缺钱、能独自改账、觉得以后还上就好。分别属于舞弊三角哪一角？ Map the fraud triangle.",
        "answer": "压力、机会、自我合理化。分权直接减少机会。",
        "solution": "缺钱是 pressure，能改账是 opportunity，认为以后补回就不算偷是 rationalisation。权限分离首先减少机会。\n\nControls most directly reduce opportunity. Pressure can remain even after access is restricted."
      }
    ]
  },
  {
    "section": "2.2",
    "source": "p.12–18",
    "diff": "easy",
    "facts": "周一现金 2,000，周二发薪 3,500，周五收客户款 6,000，周日付货款 1,200。要求每天至少保留 500。",
    "task": "编制现金预算，求最早缺口及应提前收款金额。Build a cash budget with a minimum balance.",
    "answer": "周二预计为 −1,500，需提前收 2,000。周末余额仍为 3,300。",
    "solution": "周一手里 2,000，周二要发工资 3,500，周五能收客户欠款 6,000，周日要付供应商 1,200。只算周末余额会得到 3,300，看起来完全没问题。\n\n| 日期 Day|收付 Flow|预计余额 Running balance|管理者现在要做什么 |\n| ---|---|---|--- |\n| Mon|期初|2,000|确认每笔到期日 |\n| Tue|−3,500|−1,500|周二之前要补缺口 |\n| Fri|＋6,000|4,500|检查客户回款风险 |\n| Sun|−1,200|3,300|评估能否保留最低现金 |\n\n**负数是什么意思？** 这是预测的资金缺口，实际付款前就要处理。若最低余额要求 500，周二前需筹到 2,000。可以协商提前收回 2,000，周五剩收 4,000。周末余额仍是 3,300，最紧的一天却安全了。\n\n**EN**　A positive ending balance can conceal a midweek shortfall. Forecast each due date and maintain the required minimum. Accelerating collection changes timing without creating revenue.",
    "follow": [
      {
        "independent": true,
        "task": "活期存款、临近到期且价值稳定可换确定金额的国库券、普通股票、应收账款，分别属于哪一类？ Identify cash and cash equivalents.",
        "answer": "依次为现金、现金等价物、其他投资和应收款。",
        "solution": "① 可随时使用的活期存款属于现金。② 临近到期、能换成已知金额且价值风险极小的短期国库券符合题设时可列现金等价物。③ 普通股票虽易卖出，价格会波动。④ 应收账款能催收，但尚未变成现金。\n\nMarketability alone is insufficient. The conversion amount must be known and the change in value insignificant."
      },
      {
        "independent": false,
        "task": "若供应商给提前付款折扣，还应尽量晚付吗？ Should you delay payment even with a discount?",
        "answer": "比较折扣与资金成本，并保证到期支出和最低现金余额。",
        "solution": "比较节省的折扣与占用资金的代价，同时守住工资等刚性支出。课件的延后付款是在约定付款条件下合理安排日期。\n\nAn early-payment discount can justify paying sooner if liquidity permits."
      }
    ]
  },
  {
    "section": "2.3",
    "source": "p.19–23、39–47",
    "diff": "medium",
    "facts": "仓库请购 100 箱纸，采购批准每箱 30。发票为 3,000，仓库实际只收到 92 箱。",
    "task": "追踪五种单据，算出可核实金额和待查金额，决定能否照单付款。Perform a three-way match.",
    "answer": "已验收金额 2,760，差 240 待查。按合同判断能否分批支付。",
    "solution": "仓库申请买 100 箱纸，批准价每箱 30。供应商开来 3,000 的发票，仓库只收到 92 箱。付款人应先看是哪一环少了 8 箱，不能因为发票盖了章就照单全付。\n\n| 流程 Flow|谁说了什么|本例答案 |\n| ---|---|--- |\n| Purchase requisition 请购单|使用部门说需要什么|需要 100 箱，尚未证明下单 |\n| Purchase order 采购订单|采购部说同意怎么买|批准 100 箱 × 30 |\n| Receiving report 收货报告|仓库说实际收到什么|验收 92 箱 |\n| Invoice 发票|供应商说想收多少|要求支付 3,000 |\n| Voucher 付款凭单|会计核对并取得批准|先查差异，再按合同处理 |\n\n**三单核对**　订单、收货报告、发票分别证明“同意买、收到货、被索款”。当前可核实 92 × 30 = 2,760，差额 240 待查。是否允许分批付款取决于合同。付款后标 Paid 并记录凭证号，防止同一张发票再次付款。\n\n**把方向反过来**　收到邮寄支票时，两人开信并列清单，支票送出纳，清单送会计。独立人员最后拿清单、存款回单与应收明细逐笔核对。电子转账 EFT 也要保留授权和回执。",
    "follow": [
      {
        "independent": false,
        "task": "同一张发票寄来两次，三单匹配能拦住重复付款吗？ Prevent a duplicate payment.",
        "answer": "不一定。还要核查供应商、发票编号、既往付款与已付标记。",
        "solution": "第二张副本也可能和真实订单、收货报告完全一致。再查供应商编号、发票编号、金额和已付记录，已支付的凭证不得重用。\n\nA valid purchase can still be paid twice. Check payment history and mark the supporting documents as paid."
      },
      {
        "independent": true,
        "task": "支票 106、107、109 都在，108 不见了。先查什么？ Trace a missing cheque number.",
        "answer": "查 108 存根、作废记录和银行兑付情况。缺号本身不能证明舞弊。",
        "solution": "找 108 的存根、作废记录和银行兑付信息。预先编号的意义是让缺失可见。未使用支票要上锁，签发与记账分开。\n\nTrace the missing number. A gap calls for investigation and may simply represent a voided cheque."
      }
    ]
  },
  {
    "section": "2.4",
    "source": "p.24–38",
    "diff": "medium",
    "facts": "零用金定额 300，实余 84。邮费 66，配送费 78.40，车费 28，餐费 43.60。",
    "task": "写出补足分录。若补足时提高定额至 400，或在补平 300 后减至 250，分别如何记账？ Replenish and resize the fund.",
    "answer": "正常补 216。增额情形共取 316，其中 100 增加零用金。减额情形退回银行 50。",
    "solution": "先用课件 p.34 的凭单写细分分录。把邮费、配送费、出租车费和餐费加起来，对应的都是费用，因为服务已经使用。贷方是一笔银行现金。\n\n| 补足分录 Replenishment|借 Debit|贷 Credit |\n| ---|---|--- |\n| Postage Expense|66.00|— |\n| Delivery Expense|78.40|— |\n| Taxi Expense|28.00|— |\n| Meals Expense|43.60|— |\n| Cash|—|216.00 |\n\n**变式一 · 顺便把定额从 300 提到 400**　实际余 84，要拿 316 才能回到 400。费用仍为 216，多出来的 100 留在钱箱。Dr Expenses 216，Dr Petty Cash 100，Cr Cash 316。只有增加的定额才借记 Petty Cash。\n\n**变式二 · 补平后定额改成 250**　盒里有 300，只需退回 50 到银行。Dr Cash 50，Cr Petty Cash 50。钱从一个地方搬到另一个地方，总现金不变。",
    "follow": [
      {
        "independent": true,
        "task": "定额 300，盒里 92，凭单 210。该补 208 还是 210？写出分录。Record the overage.",
        "answer": "补 208，贷记现金长短款 2。",
        "solution": "按实点余款补 300 − 92 = 208。盒里与凭单共 302，多了 2。Dr Expenses 210，Cr Cash 208，Cr Cash Short and Over 2。\n\nThe actual cash count sets the cheque amount. Vouchers set expense. An overage balances the credit side."
      },
      {
        "independent": false,
        "task": "月末还没到补款日，能等到下月再记费用吗？ When should the expense be recognised?",
        "answer": "本期发生的费用要在本期确认，补款时避免重复。",
        "solution": "若凭单代表本期已经发生的费用，期末应确保入账。可以在期末补足，或按题设做期末调整。下月不能对同一批凭单重复记费用。\n\nRecognise the cost in the period of use. Match later reimbursement to the amount already recorded."
      }
    ]
  },
  {
    "section": "2.5",
    "source": "p.48–55",
    "diff": "hard",
    "facts": "银行余额 9,260，公司账面 8,540。在途 800，未兑现支票 1,100，银行错扣他人款 90。银行代收应收款 600、计息 20、扣费 20、客户退票 180，公司均未记。向供应商开支票 450，公司误记为 540。",
    "task": "编制双方调节表，解释两个 90 的来源并写出调整分录。Reconcile both sides and journalise the adjustments.",
    "answer": "两边均为 9,050。两处差错各加回 90，只有公司自身的错账要更正分录。",
    "solution": "在途存款公司已加，银行还没加。未兑现支票公司已扣，银行还没扣。银行把别人的 90 错扣到我头上，现有银行余额偏低，也要加回。\n\n9,260 + 800 − 1,100 + 90 = **9,050**。No company entry is needed for these three items.\n\n账上已经扣掉 540，真实只少 450，多扣 90，现金要恢复 90。其余按银行通知补记。\n\n8,540 + 600 + 20 − 20 + 90 − 180 = **9,050**。Both mistakes happen to be 90. Only the company’s own mistake needs a journal entry.\n\n假设代收的是应收账款，错记的支票原为付供应商欠款。\n\n① Dr Cash 600，Cr Accounts Receivable 600。② Dr Cash 20，Cr Interest Revenue 20。③ Dr Bank Charges 20，Cr Cash 20。④ Dr Cash 90，Cr Accounts Payable 90。⑤ Dr Accounts Receivable 180，Cr Cash 180。\n\n利息与手续费虽然金额相同，仍分别记录，才能同时显示利息收入和费用。Netting the two would hide both transactions.\n\n银行说 credit memo，是银行对存款人的负债增加。站在公司一边，银行存款是资产，增加借记 Cash。Read the memo from the bank’s perspective before choosing your entry.",
    "follow": [
      {
        "independent": false,
        "task": "为什么银行一侧加 90？列出银行端所有调节项。Adjust the bank side.",
        "answer": "银行端 9,260 + 800 − 1,100 + 90 = 9,050。",
        "solution": "在途存款公司已加，银行还没加。未兑现支票公司已扣，银行还没扣。银行把别人的 90 错扣到我头上，现有银行余额偏低，也要加回。\n\n9,260 + 800 − 1,100 + 90 = **9,050**。No company entry is needed for these three items."
      },
      {
        "independent": false,
        "task": "为什么账面也要加 90？计算正确账面余额。Correct the book balance.",
        "answer": "公司多扣 90，调后 9,050。",
        "solution": "账上已经扣掉 540，真实只少 450，多扣 90，现金要恢复 90。其余按银行通知补记。\n\n8,540 + 600 + 20 − 20 + 90 − 180 = **9,050**。Both mistakes happen to be 90. Only the company’s own mistake needs a journal entry."
      },
      {
        "independent": false,
        "task": "哪些项目需做分录？利息和手续费可以抵销吗？ Journalise all book adjustments.",
        "answer": "仅补记公司未记或错记的五项。利息与手续费分别记录。",
        "solution": "假设代收的是应收账款，错记的支票原为付供应商欠款。\n\n① Dr Cash 600，Cr Accounts Receivable 600。② Dr Cash 20，Cr Interest Revenue 20。③ Dr Bank Charges 20，Cr Cash 20。④ Dr Cash 90，Cr Accounts Payable 90。⑤ Dr Accounts Receivable 180，Cr Cash 180。\n\n利息与手续费虽然金额相同，仍分别记录，才能同时显示利息收入和费用。Netting the two would hide both transactions."
      }
    ]
  },
  {
    "section": "2.6",
    "source": "p.56–62",
    "diff": "medium",
    "facts": "管理层报告年末存货 1,000 件。审计师可查库存账、实物、采购凭证及售价资料。",
    "task": "说明从账到货、从货到账、核价分别检查什么，并解释重要性。Distinguish existence, completeness and valuation.",
    "answer": "从账找货看虚列，从货找账看漏列，核价看计量。重要性取决于是否影响决策。",
    "solution": "管理层说“公司年末有 1,000 件存货”。审计师需要分开问，账上写的货能不能在仓库找到？仓库里有的货有没有漏进账？方向相反，能查出的错误也不同。\n\n| 从哪里出发|检查动作|关心的问题 |\n| ---|---|--- |\n| 账簿 → 仓库|抽账面商品去货架找|Existence 是否虚列 |\n| 仓库 → 账簿|抽实物回查记录|Completeness 是否漏列 |\n| 售价与成本资料 → 报表|检查金额依据|Valuation 金额是否合理 |\n\n**重要性怎么判断**　漏记一项费用会把亏损变成盈利，或影响借款条件是否达标，即使金额占总资产的比例不大，也可能改变决策。看数字和情境两方面。",
    "follow": [
      {
        "independent": false,
        "task": "依次判断三份报表的意见。A 整体公允，B 有重大但局部的已知错报，C 虚假销售导致广泛失真。Choose the audit opinions.",
        "answer": "A 无保留，B 保留，C 否定。",
        "solution": "A. 报表在所有重大方面公允，选 Unqualified。B. 已知一项重大错报，影响限于特定范围，其他方面公允，选 Qualified。C. 多项重大虚假销售使报表整体失真，选 Adverse。\n\nThe key distinction is how far the known misstatement spreads. These are the three opinions contrasted on p.59."
      },
      {
        "independent": false,
        "task": "客户付费就能要求审计师删掉不利发现吗？ Who is responsible for the opinion?",
        "answer": "不能。管理层负责编表，独立审计师负责审计意见。",
        "solution": "管理层编表，独立审计师对证据和意见负责。审计师还要考虑依靠报表的公众，不能按客户喜好改结论。保密义务也不等于可以隐瞒应在报告中说明的重大问题。\n\nIndependence protects users who rely on the audit opinion. Confidentiality governs information handling."
      }
    ]
  },
  {
    "section": "2.7",
    "source": "p.63–74",
    "diff": "medium",
    "facts": "12 月 31 日签下 40,000 订单，客户未付款，1 月 3 日才交货，交货前未履约。经理要求提前确认以取得奖金。",
    "task": "从事实、利益相关者和替代行动作出判断，并写英文答复。Explain the ethical decision in English.",
    "answer": "本年不能确认该笔收入。核对交付、记录理由，必要时上报压力。",
    "solution": "销售经理说，“12 月 31 日客户已签单，货要到 1 月 3 日才交。先把 40,000 计入今年，我们就能拿到奖金。”题设明确交货前尚未履约，客户没付款。\n\n① **事实 Facts**　签单已发生，交货还没有。按第一章的确认条件，年底没有赚到这 40,000。若只提前记录收入与应收，两项金额都会虚增。\n\n② **相关人 Stakeholders**　经理和员工短期可能受益，贷款人、股东却会高估本期表现，下期还可能重复入账。把压力与受影响的人分开列。\n\n③ **选择 Alternatives**　核对合同和交付记录，说明应在交付时确认，保留书面依据，若仍有人施压，按组织程序上报。用课件的诚实、关怀、整体后果和换位思考四个角度检查选择。\n\n**English model answer**　The order has been signed, but the company has not delivered the goods. Recording revenue now would mislead lenders and investors. I would verify delivery, defer recognition, document the decision and escalate unresolved pressure.",
    "follow": [
      {
        "independent": false,
        "task": "若客户在年底已付全款，年底和交货日怎么记？ Record an advance and subsequent delivery.",
        "answer": "先借现金、贷预收 40,000。交货时借预收、贷收入。",
        "solution": "现金确实增加了，履约条件没变。年底 Dr Cash 40,000，Cr Unearned Revenue 40,000。交付时再借预收、贷收入。\n\nA deposit changes the balance sheet before it changes earnings."
      }
    ]
  },
  {
    "section": "3.1",
    "source": "p.1–10、85–90",
    "diff": "medium",
    "facts": "6 月 1 日订货，5 日取得商品并收到 10,000 发票，条件 2/10, n/30。采用总价法与永续盘存制。",
    "task": "说明何时确认负债。分别写 6 月 12 日和 25 日付款的分录。Compare early and later settlement.",
    "answer": "5 日确认应付 10,000。12 日付 9,800，冲存货 200。25 日则付全额。",
    "solution": "**题干**　On June 1, the store ordered inventory. The goods arrived on June 5 with an invoice for 10,000, terms 2/10, n/30. 题设收货时取得商品，采用永续盘存制和总价法。\n\n**沿着时间看**　6 月 1 日只是订货，普通未履行订单暂不入账。6 月 5 日收货，过去事件已经发生，现在必须付款，将来要牺牲现金。Dr Inventory 10,000，Cr Accounts Payable 10,000。发票条件从发票日期算，2/10 表示折扣期内可少付 2%，n/30 表示最迟在约定 30 天内付清净额。\n\n| 如果付款日是…|借 Dr|贷 Cr|为什么 |\n| ---|---|---|--- |\n| June 12 折扣期内|Accounts Payable 10,000|Cash 9,800 ＋ Inventory 200|少付部分减少采购成本 |\n| June 25 已过折扣期|Accounts Payable 10,000|Cash 10,000|没有折扣，按全额结清 |\n\n**EN**　Both alternatives remove the same payable. Under the gross method and a perpetual system, the purchase discount reduces inventory cost. Choose one payment date, not both.",
    "follow": [
      {
        "independent": false,
        "task": "若 12 月 31 日取得货物，次年才收发票，能等到明年才记吗？ Assess the cut-off.",
        "answer": "义务已成立且可计量时，本年确认存货与应付账款。",
        "solution": "若公司已取得商品、付款义务成立且可合理计量，应计入本年。漏记使存货与应付账款同时少记。若货仍全部未售，这笔遗漏当下没有改变销售成本。\n\nThe receipt of goods establishes the obligation under these facts. A delayed invoice need not delay recognition."
      },
      {
        "independent": true,
        "task": "借款本金 120,000，未来一年还本 25,000、付息 7,000。流动本金与长期本金各是多少？ Classify the principal.",
        "answer": "流动 25,000，长期 95,000。未来利息单独考虑。",
        "solution": "流动部分 25,000，长期本金 95,000。未来尚未发生的 7,000 利息没有包含在 120,000 本金里。若年末已有应计利息，另列 Interest Payable。\n\nSeparate current principal, remaining principal and accrued interest."
      }
    ]
  },
  {
    "section": "3.2",
    "source": "p.11–22",
    "diff": "medium",
    "facts": "Herrera 第一年 9 月 1 日借 90,000，年息 9%，第二年 8 月 31 日还本付息。按月计息，年末已计提四个月。",
    "task": "分别用三笔分录和复合分录记录到期结算。Record maturity using both approaches.",
    "answer": "借利息费用 5,400、应付利息 2,700、应付票据 90,000，贷现金 98,100。",
    "solution": "**先认视角**　Herrera 签字借款，是 maker 或 issuer。银行持票，是 payee。借款人写 Notes Payable，银行一方对应 Notes Receivable。同样是 90,000，方向取决于谁的账。\n\n课件按月计息，明确列第二年 **8 月 31 日** 到期。第一年 9、10、11、12 月已分掉 2,700，第二年 1–8 月负担 5,400。把 p.22 的复合分录拆成 p.19–21 三步更容易看清。\n\n| 第二年 8 月 31 日|借方 Debit|贷方 Credit |\n| ---|---|--- |\n| ① 先补本年利息|Interest Expense 5,400|Interest Payable 5,400 |\n| ② 把两年欠息一起付清|Interest Payable 8,100|Cash 8,100 |\n| ③ 还本|Notes Payable 90,000|Cash 90,000 |\n\n**合并的秘密**　应付利息这一天贷 5,400 又借 8,100，净借 2,700，刚好清掉去年带来的余额。所以合并时直接借 Interest Payable 2,700。两种写法二选一，不能写完三笔再写一笔复合分录。",
    "follow": [
      {
        "independent": false,
        "task": "从银行角度写第一年末调整。How does the lender accrue interest?",
        "answer": "借应收利息、贷利息收入各 2,700。",
        "solution": "Dr Interest Receivable 2,700，Cr Interest Revenue 2,700。同一笔利息对借款人是成本，对出借人是已赚未收的收入。\n\nThe lender has a claim on the borrower, even though no cash has been collected."
      },
      {
        "independent": false,
        "task": "若第一年未调整，第二年全记 8,100，两年分别与合计的利润是否正确？ Analyse the timing error.",
        "answer": "第一年高估 2,700，第二年低估 2,700，合计恰好抵销。",
        "solution": "忽略税，第一年利润高估 2,700，第一年末负债低估 2,700。第二年费用多 2,700，利润低估 2,700。两年合计碰巧正确，但每年报表都错。\n\nA timing error can reverse in the following period without making the original statements correct."
      }
    ]
  },
  {
    "section": "3.3",
    "source": "p.23–27、98–108",
    "diff": "hard",
    "facts": "Beacon 第一年 3 月 1 日发出面值 10,000 的一年期贴现票据，年贴现率 9%，按月直线摊销。两年现金服务收入分别 12,000、13,000，现金费用 8,000、8,500。无其他交易，初始余额为零。",
    "task": "写发行、两期摊销及到期分录。折价为何有借方余额？ Trace the discount through maturity.",
    "answer": "实收 9,100。折价 900 分两年摊 750 和 150，到期偿还 10,000。折价是负债抵减项。",
    "solution": "**把负债想成两行**　第一行永远写合同规定到期要还的 10,000。第二行写未来月份还没承担的借款成本。3 月 1 日那天刚借到钱，一天都没有使用，所以这 900 暂时从票面负债中扣掉。\n\n| 过账 Ledger|借 Dr|贷 Cr|折价账户剩余借方 |\n| ---|---|---|--- |\n| 发行时 Issue|Discount 900，Cash 9,100|Notes Payable 10,000|900 |\n| 第一年末 Year-end|Interest Expense 750|Discount 750|150 |\n| 次年到期前 Maturity|Interest Expense 150|Discount 150|0 |\n| 到期偿还 Repayment|Notes Payable 10,000|Cash 10,000|0 |\n\n**为什么不用 Interest Payable？** 普通带息票据要在本金之外另付利息。Beacon 的 10,000 已含全部融资代价，若再加 900 应付利息就会重复。折价有借方余额，但列在负债的减项中。",
    "follow": [
      {
        "independent": false,
        "task": "分别重建第一年和第二年末的会计等式。Reconstruct both year-end balance sheets.",
        "answer": "第一年 13,100 = 9,850 + 3,250。次年 7,600 = 0 + 7,600。",
        "solution": "第一年末，现金 13,100 = 净负债 9,850 + 留存收益 3,250。第二年末，现金 7,600 = 负债 0 + 留存收益 3,250 + 4,350。\n\nA debit balance can be a contra-liability. Present the discount against the related note."
      }
    ]
  },
  {
    "section": "3.4",
    "source": "p.28–37",
    "diff": "medium",
    "facts": "公司收到 2,120，分别假设为含 6% 销售税的已交货款、不涉税未来服务预收款、收回旧欠款或借款。",
    "task": "四种情形的贷方和当日收入各是多少？ Identify the credit and revenue in each case.",
    "answer": "第一种贷销售 2,000 和应交税 120，另三种分别贷预收、应收或应付票据，当日收入均为零。",
    "solution": "| 题干关键词|收到时的贷方 Credit|当日收入 |\n| ---|---|--- |\n| Goods delivered, 6% tax included|Sales 2,000 ＋ Sales Tax Payable 120|2,000 |\n| Advance for a future service，假设不涉税|Unearned Revenue 2,120|0 |\n| Collection on account 收回旧欠款|Accounts Receivable 2,120|0 |\n| Loan proceeds 借款到账|Notes Payable 2,120|0 |\n\n四行的借方都是 Cash 2,120。做题时先把自己放在收钱人位置，问“我还欠谁什么？”欠政府税款、欠顾客服务、欠银行本金，贷方自然不同。",
    "follow": [
      {
        "independent": true,
        "task": "八场等值演唱会预收 5,000,000，年末已演三场，第一场已入账。能按月份确认吗？ How much more revenue should be recognised?",
        "answer": "按场次确认。累计 1,875,000，再补 1,250,000，尚欠服务 3,125,000。",
        "solution": "本题履约单位是 8 场价值相同的演出。3 场已赚 625,000 × 3 = 1,875,000。剩余预收 3,125,000。若已记第一场，年末只补另两场 1,250,000。\n\nRecognise revenue as concerts are performed. Deduct any amount already recognised before posting an adjustment."
      },
      {
        "independent": true,
        "task": "当期所得税费用 18,000，已预缴并记入预付税款 13,000。年末如何结转？ Settle the tax accrual.",
        "answer": "应交余额 5,000。借所得税费用 18,000，贷预付 13,000、应付 5,000。",
        "solution": "在仅考虑当期税、预缴已记入预付所得税的简化题中，还欠 5,000。Dr Income Tax Expense 18,000，Cr Prepaid Income Tax 13,000，Cr Income Tax Payable 5,000。\n\nThe expense measures the year’s tax cost. The payable is the amount still unsettled."
      }
    ]
  },
  {
    "section": "3.5",
    "source": "p.38–49",
    "diff": "medium",
    "facts": "年末前发生重大诉讼。律师分别判断为很可能损失 700,000、很可能但无法估计、合理可能损失 700,000、可能性极小。",
    "task": "按课件判断四种情况的计提与披露，若改为潜在利得呢？ Assess loss and gain contingencies.",
    "answer": "第一项确认并说明，第二、三项披露，第四项一般无需处理。潜在利得不提前入账。",
    "solution": "假设诉讼起因发生在年末之前，金额对报表使用者重要。题目先看损失是否很可能发生，再看能否估计。若只出现 **not probable**，它只排除了第一档，还需判断属于合理可能还是极小。\n\n| 律师提供的信息 Counsel’s view|做分录？|附注怎么说？ |\n| ---|---|--- |\n| Probable，预计 700,000|借诉讼损失、贷预计负债 700,000|说明事项性质及相关风险 |\n| Probable，但金额无法合理估计|暂不确认具体金额|描述性质，说明暂不能估计 |\n| Reasonably possible，可能损失 700,000|不计提|说明性质及可估计的金额或区间 |\n| Remote，普通诉讼|通常不计提|一般无需披露 |\n\n**换成原告会怎样？** 课件 p.43 对潜在利得更谨慎。即使很有希望获得赔偿，也不提前确认诉讼收益。按本课口径，收款概率很高时考虑披露。判断前先圈出公司是索赔方还是被索赔方。\n\n**另外两个课件场景**　替别人担保时，看债务人违约可能性和担保条款，按 p.47 区分附注及承担付款责任的情况。设备未来需要依法拆除时，p.49 关注现有法定义务与可合理估计金额。若只是管理层打算翻新，缺少同样的义务依据。",
    "follow": [
      {
        "independent": true,
        "task": "发 10,000 张优惠券，预计兑换 30%，单位成本 2，已兑换 800 张。估计不变，期末还欠多少？ Calculate the remaining obligation.",
        "answer": "预计成本 6,000，已兑付 1,600，剩余负债 4,400。",
        "solution": "预计总成本 10,000 × 30% × 2 = 6,000。销售期借 Premium Expense、贷 Estimated Liability 6,000。已使用 800 × 2 = 1,600，冲减负债后剩 4,400。假定原估计未变。\n\nThe promotion cost belongs with the sales it helped generate. Redemption uses the liability."
      }
    ]
  },
  {
    "section": "3.6",
    "source": "p.50–58",
    "diff": "medium",
    "facts": "HSC 期初现金 2,000，存货 6,000，股本 5,000，留存收益 3,000。现金销售 7,000，成本 4,000，预计保修 100，维修实际付现 40。无其他变动。",
    "task": "求净利润、现金净增、期末现金。为何现金净增高于利润？ Reconcile profit and cash flow.",
    "answer": "分别为 2,900、6,960、8,960。差额来自存货成本 4,000 与尚未付现的保修成本 60。",
    "solution": "先只看销售。卖了 7,000，成本 4,000，毛利 3,000。商品附带保修，因此本期还要承担预计 100。顾客来修只用掉其中 40。下面三个数分别回答不同问题。\n\n| 问题 Question|计算|答案 |\n| ---|---|--- |\n| 本年赚多少？ Net income|7,000 − 4,000 − 100|2,900 |\n| 今年现金净增多少？ Net cash increase|7,000 − 40|6,960 |\n| 年底实际还有多少现金？ Ending cash|期初 2,000 + 6,960|8,960 |\n\n**为什么现金净增比利润多 4,060？** 这批货 4,000 的成本本期从存货转出，表中本期没有再次付现。保修费用记了 100，实际只支付 40，差 60。两项合计 4,060。把净利润加回这两项差异，恰好得到现金净增。\n\n**再看资产负债表**　现金 8,960 ＋ 存货 2,000 = 10,960。另一边是保修负债 60 ＋ 股本 5,000 ＋ 留存收益 5,900。将 5,900 减去本年利润 2,900，还能反推期初留存收益 3,000，题中没有股利。",
    "follow": [
      {
        "independent": false,
        "task": "若维修改用库存零件 40，现金、存货和利润如何变化？ Settle the warranty with parts.",
        "answer": "现金 9,000，存货 1,960，利润仍为 2,900。",
        "solution": "Dr Warranty Liability 40，Cr Inventory 40。利润仍是 2,900，保修负债仍剩 60。现金会是 9,000，存货改为 1,960，总资产仍为 10,960。\n\nChanging the settlement asset changes asset composition and cash flow, while the recognised warranty cost stays the same."
      }
    ]
  },
  {
    "section": "3.7",
    "source": "p.59–84",
    "diff": "hard",
    "facts": "Sarah 月薪 6,000，代扣所得税 450、社保 6%、医保 1.5%、商业保险 320、捐款 25。雇主匹配社保医保，另有 1,000 工资适用 0.6% 和 5.4% 失业税。",
    "task": "按题设税率算员工净薪、雇主额外费用与总成本，并写分录。Calculate take-home pay and employer cost.",
    "answer": "员工代扣 1,245，到手 4,755。雇主另外承担 510，总成本 6,510。",
    "solution": "**先把 p.76 和 p.80 分成两张纸。** 第一张写员工赚的 6,000 分给谁，第二张写公司另外掏多少钱。以下百分比和计税上限均来自课堂例题，和 p.83 的周薪练习分开使用。\n\n| p.76 员工这张表 Employee deductions|计算|金额 |\n| ---|---|--- |\n| 联邦所得税 Federal income tax|题目给出|450 |\n| 社保 Social Security|6,000 × 6%|360 |\n| 医保 Medicare|6,000 × 1.5%|90 |\n| 医疗保险费 Medical insurance|题目给出|320 |\n| 公益捐款 Donation|题目给出|25 |\n| 扣款合计 Total withheld|450 + 360 + 90 + 320 + 25|1,245 |\n| 到手 Net pay|6,000 − 1,245|4,755 |\n\n**给员工发薪**　借 Salaries Expense 6,000。贷 Cash 4,755，联邦所得税应付款 450，FICA 应付款 450，商业医疗保险应付款 320，捐款应付款 25。后四项合计 1,245，表示公司暂时替别人拿着的钱。\n\n| p.80 公司这张表 Employer taxes|本例给的税基与率|金额 |\n| ---|---|--- |\n| 社保与医保匹配部分 Matching FICA|360 + 90|450 |\n| 联邦失业税 FUTA|1,000 × 0.6%|6 |\n| 州失业税 SUTA|1,000 × 5.4%|54 |\n| 雇主额外费用 Additional expense|450 + 6 + 54|510 |\n\n**为什么失业税只乘 1,000？** 课件 p.79 指出失业税有计税工资上限，p.80 图里本月只有 1,000 进入该项计算。若题目另给全年上限和此前累计应税工资，要先算剩余额度，再与本期工资取较小者。\n\n**完整成本**　借 Payroll Tax Expense 510，贷 FICA Payable 450、FUTA Payable 6、SUTA Payable 54。公司在这个例子中共承担 6,510。之后汇缴时冲应付款，不再认工资费用。",
    "follow": [
      {
        "independent": false,
        "task": "另一题周薪 10,000，雇主税率 7.65%、0.8%、4%，亦得到 1,245。两题中的 1,245 有何区别？ Compare the two amounts.",
        "answer": "Sarah 的是员工代扣，另一题的是雇主附加成本。",
        "solution": "Sarah 的 1,245 是员工工资中被扣下的部分，影响到手工资。p.84 的 1,245 是另一题中雇主另付的税，影响企业费用。相同数字属于不同的人、不同的列。\n\nIdentify whose obligation the amount represents before deciding whether to subtract it from wages or add it to employer cost."
      },
      {
        "independent": false,
        "task": "汇缴时 Sarah 相关的 FICA 共交多少？ Record remittance of both shares.",
        "answer": "员工 450，雇主 450，合计借应付 FICA、贷现金 900。",
        "solution": "员工出 450，公司匹配 450，一起交 900。Dr FICA Payable 900，Cr Cash 900。若把两笔都从 Sarah 工资中扣掉，会让她少拿 450。\n\nOnly the employee share reduces take-home pay."
      },
      {
        "independent": true,
        "task": "员工已赚得年终奖金 3,000，下月发放。如何计提？未用带薪假还要检查什么？ Compare bonuses and paid absences.",
        "answer": "借奖金费用、贷应付奖金 3,000。带薪假另核对已服务、权利归属或累积、支付可能性和可估计性。",
        "solution": "题设奖金义务已确定，Dr Bonus Expense 3,000，Cr Bonus Payable 3,000。带薪假还要核对过去服务、权利能否归属或累积、很可能支付、可估计这四点。\n\nAn earned unpaid bonus is a liability. For paid absences, first apply the recognition conditions in the question."
      }
    ]
  },
  {
    "section": "3.8",
    "source": "p.91–97",
    "diff": "medium",
    "facts": "甲乙流动资产均 200，流动负债均 100。甲的现金、净应收、存货分别为 20、30、150，乙为 80、90、30。",
    "task": "比较两店流动与速动比率。为什么不能仅凭流动比率判断明天能否还款？ Compare liquidity.",
    "answer": "流动比率都是 2，速动比率甲 0.5、乙 1.7。还需检查回款时间。",
    "solution": "**改编对照**　甲乙两店流动资产都是 200，流动负债都是 100。甲有现金 20、净应收 30、存货 150。乙有现金 80、净应收 90、存货 30。两家流动比率都是 2，速动比率却分别为 0.5 和 1.7。若供应商明天催款，还要再看应收款具体何时能收回。\n\n**课件原表 · Exhibit 9.6**　下面是课件给定时期的同行比较，作答时只根据表内数据判断。\n\n| 公司 Company|流动比率 Current ratio|负债占资产 Debt to assets |\n| ---|---|--- |\n| American Electric Power|0.48|72% |\n| Dominion Energy|0.67|72% |\n| American Eagle Outfitters|1.93|32% |\n| The Gap|1.96|56% |\n| Home Depot|1.11|104% |\n| Lowe’s|0.98|89% |",
    "follow": [
      {
        "independent": true,
        "task": "American Eagle 的流动比率 1.93、负债占资产 32%，The Gap 分别为 1.96、56%。哪家短期覆盖高？哪家负债率低？ Compare the retailers.",
        "answer": "The Gap 短期覆盖略高，American Eagle 负债率更低。",
        "solution": "The Gap 流动比率略高，1.96 对 1.93。American Eagle 负债占资产更低，32% 对 56%。两项指标回答的问题不同。\n\nThe Gap has slightly more current assets per dollar of current liabilities. American Eagle relies less heavily on debt financing."
      },
      {
        "independent": true,
        "task": "资产和负债均指流动项目。80/100 与 200/100 的两家公司各用现金还应付账款 20，比率都提高吗？ Test a cash repayment.",
        "answer": "前者从 0.8 降为 0.75，后者从 2 升至 2.25。营运资本都不变。",
        "solution": "若流动资产 80、流动负债 100，还 20 后变成 60 ÷ 80 = 0.75，低于原来的 0.8。若原来为 200 ÷ 100 = 2，还 20 后变 180 ÷ 80 = 2.25。两例营运资本都不变。\n\nPaying a current liability with cash amplifies the difference from one. A ratio of exactly one stays at one if the denominator remains positive."
      }
    ]
  },
  {
    "section": "4.1",
    "source": "p.1–11、97–98",
    "diff": "medium",
    "facts": "Larry Byrd 签发四年期 50,000 的票据换取现售价 39,369 的电脑，每年付息 5%，市场利率 12%。按元取整。",
    "task": "按实际收到的资产写发行和首年末分录。Record the equipment purchase and first annual interest payment.",
    "answer": "借设备 39,369、票据折价 10,631，贷应付票据 50,000。首年费用 4,724，其中付现 2,500，冲折价 2,224。",
    "solution": "**原题**　Larry Byrd 签了一张四年期票据，面值 50,000，每年付 5% 利息，换到一台现售价 39,369 的电脑。市场利率 12%。请先把自己放在买电脑的公司这一边。\n\n① **今天得到了什么？** 如果今天一次付清，电脑只值 39,369。多出来的 10,631 来自延期付款。把 50,000 全算进设备成本，会让以后折旧也跟着算错。\n\n② **每年到底给对方多少钱？** 合同写明 5%，所以银行账户每年只少 50,000 × 5% = 2,500。市场要求的 12% 用来算经济成本，不能拿来改合同。\n\n③ **差额去哪？** 第一年用了相当于 39,369 的资金，费用约 4,724。现金只付了 2,500，其余 2,224 让净负债增至 41,593。\n\n| 日期 Date|借方 Debit|贷方 Credit |\n| ---|---|--- |\n| Jan 1|Equipment 39,369 ＋ Discount on Notes Payable 10,631|Notes Payable 50,000 |\n| Dec 31|Interest Expense 4,724|Cash 2,500 ＋ Discount on Notes Payable 2,224 |\n\np.10 题干说收到电脑，p.11 示例借记 Cash。按题干应借 Equipment。若考试改成收到现金，再借 Cash。The asset received determines the debit. Both versions have the same interest schedule.",
    "follow": [
      {
        "independent": false,
        "task": "第二年费用用哪一个金额乘 12%？计算期末负债。Calculate second-year interest and closing debt.",
        "answer": "用 41,593。费用约 4,991，期末负债约 44,084。",
        "solution": "用 41,593。费用约 4,991，现金仍为 2,500，余下约 2,491 冲折价。余额升到约 44,084。用 50,000 会把还没摊完的折价也当成已借到的钱。\n\nUse the opening carrying amount. Only the cash coupon uses face value."
      }
    ]
  },
  {
    "section": "4.2",
    "source": "p.12–21",
    "diff": "hard",
    "facts": "Blair 年初借 100,000，年利率 9%，每年末等额付 25,709，五年还清，按整元逐年计算，末期调整尾差。每年另收租 12,000，无其他交易或期初余额。",
    "task": "编五年摊销表。说明为什么首年盈利却现金减少，并计算前两年利润。Build the amortisation schedule and explain profit versus cash.",
    "answer": "前两年利润 3,000、4,504。首年还本 16,709 使实际现金下降。末年付 25,710，余额归零。",
    "solution": "从第二年开始，遮住右边三列自己算。每一行都按“上年剩多少 → 利息占多少 → 真正还了多少 → 还剩多少”走。这里把每期金额取整到元，和课件保持一致。\n\n| 年 Year|期初本金 Opening|实付 Payment|利息 Interest|还本 Principal|期末 Closing |\n| ---|---|---|---|---|--- |\n| 1|100,000|25,709|9,000|16,709|83,291 |\n| 2|83,291|25,709|7,496|18,213|65,078 |\n| 3|65,078|25,709|5,857|19,852|45,226 |\n| 4|45,226|25,709|4,070|21,639|23,587 |\n| 5|23,587|25,710|2,123|23,587|0 |\n\n**第 3 行慢放**　65,078 × 9% ≈ 5,857，这是借用资金的代价。25,709 − 5,857 = 19,852，只有这部分真正还债。于是 65,078 − 19,852 = 45,226。最后一年直接还清余款，故多付 1 元舍入差。\n\n**对报表再算一遍**　p.18 每年收租 12,000。第一年赚 12,000 − 9,000 = 3,000，银行存款却从借到的 100,000 降到 86,291。差别就是还掉的 16,709 本金。第二年仍收 12,000，利息降到 7,496，利润变成 4,504。\n\n**EN**　Principal repayment reduces a liability. Only interest reduces profit. As principal shrinks, an equal payment contains less interest and more principal.",
    "follow": [
      {
        "independent": false,
        "task": "为何五年累计净利润恰好等于最后现金？ Reconcile lifetime income with ending cash.",
        "answer": "利息合计 28,546。净利润和期末现金同为 31,454，借入本金已全部归还。",
        "solution": "五年收租 60,000。总付款 25,709 × 4 + 25,710 = 128,546，减本金 100,000 得总利息 28,546，累计利润 31,454。现金也是 100,000 + 60,000 − 128,546 = 31,454。\n\nThis particular example ends with the loan fully repaid, only cash left and no other equity movements. 不能据此推出任何企业的利润都等于现金。"
      }
    ]
  },
  {
    "section": "4.3",
    "source": "p.22–28",
    "diff": "medium",
    "facts": "Lagoon 期初无借款，3 至 8 月每月初本金变动依次为 +20,000、+30,000、+50,000、−10,000、−40,000、−50,000。对应年率 9%、9%、10.5%、10%、9%、9%。月末付息。",
    "task": "逐月算利息并写六月还款和付息分录。Compute monthly interest and journalise June.",
    "answer": "月息依次为 150、375、875、750、375、0。六月先还本 10,000，再付息 750。",
    "solution": "先把题干的 **on the first of the month** 圈出来。每次提款或还款发生在月初，整个月用的是变动后的余额。第二列的负数表示还本。年利率只适用于本行对应的月份。\n\n| 月 Month|月初变动 Draw or repay|计息余额 Balance|年利率 Rate|当月利息 Interest |\n| ---|---|---|---|--- |\n| Mar|＋20,000|20,000|9%|150 |\n| Apr|＋30,000|50,000|9%|375 |\n| May|＋50,000|100,000|10.5%|875 |\n| Jun|−10,000|90,000|10%|750 |\n| Jul|−40,000|50,000|9%|375 |\n| Aug|−50,000|0|9%|0 |\n\n**为什么四月不是 225？** 30,000 只是新借的。三月的 20,000 还没还，四月实际占用 50,000。用 50,000 × 9% ÷ 12 = 375。六月先还 10,000，再按 90,000 计息。\n\n**分录对照**　6 月 1 日 Dr Line of Credit Payable 10,000，Cr Cash 10,000。6 月末 Dr Interest Expense 750，Cr Cash 750。若只给出利息尚未支付，最后贷方改成 Interest Payable。",
    "follow": [
      {
        "independent": false,
        "task": "合计利息和净借款各是多少？ Find total interest and the net draw.",
        "answer": "总利息 2,525，净借入本金 0。",
        "solution": "利息 150 + 375 + 875 + 750 + 375 = 2,525。累计借 100,000，累计还 100,000，期末本金为零。\n\nA zero ending balance does not erase the cost of using the funds earlier in the year."
      },
      {
        "independent": false,
        "task": "若最后 50,000 改为 8 月末归还，总利息怎样变？ Move the last repayment to month-end.",
        "answer": "多付 375，总利息 2,900。",
        "solution": "按整月简化，8 月仍用足 50,000，增加 375 利息，总利息变为 2,900。The repayment date changes the time the funds are outstanding."
      }
    ]
  },
  {
    "section": "4.4",
    "source": "p.29–42",
    "diff": "easy",
    "facts": "The company issues secured, callable, ten-year term bonds convertible at the holder’s option.",
    "task": "逐项解释条款并分析市场利率从 9% 降至 6% 时谁可能行动。Explain the features and the refinancing incentive.",
    "answer": "有担保，发行人可赎回，本金第十年集中到期，持有人有转换权。利率下行可能促使发行人再融资。",
    "solution": "**改编例**　The company issues secured, callable, ten-year term bonds convertible at the holder’s option. 同一张债券可以同时具备四种属性。它们分别回答四个互不冲突的问题。\n\n| 看到的词|用自己的话复述|谁能采取行动？ |\n| ---|---|--- |\n| Secured|有指定抵押品|违约时债权人可依约主张担保权益 |\n| Callable|到期前可赎回|发行人 Issuer |\n| Ten-year term|本金集中在第十年到期|看合同到期日，不等于每年还十分之一 |\n| Convertible|可按条款换成股票|本题明确为持有人 Holder |\n\n**换个角度看风险**　若市场利率从 9% 降到 6%，公司可能希望赎回旧债再低息融资。投资人却要拿回本金，重新寻找回报率相近的投资。看见 callable 先判断题目在问哪一方。\n\n**EN**　A call protects the issuer’s opportunity to refinance. A conversion option gives the holder a way to participate in equity gains. Security and maturity describe separate features.",
    "follow": [
      {
        "independent": true,
        "task": "需 100,000 的项目，全由股东出资 或借 50,000、利率 8% 其余自筹。忽略税，营业利润分别为 12,000 或 2,000。举债一定提高 ROE 吗？ Compare returns with and without debt.",
        "answer": "盈利高时从 12% 提高到 16%，盈利低时从 2% 降到 −4%。",
        "solution": "忽略税，项目需要 100,000。全靠股东，赚 12,000 时回报率 12%。改为股东出 50,000，另借 50,000、利率 8%，股东剩 8,000，回报率 16%。若项目只赚 2,000，扣利息后亏 2,000，回报率 −4%，全股权方案仍为正 2%。\n\nDebt amplifies returns in both directions because interest remains due when operating earnings fall."
      }
    ]
  },
  {
    "section": "4.5",
    "source": "p.43–52",
    "diff": "hard",
    "facts": "三年期债券面值 100,000，票息 8%，每年末付息，到期一次还本。",
    "task": "按市场年率 6%、8%、10% 分别定价，解释价格变化。Discount the three cash flows at each yield.",
    "answer": "发行价约 105,346.02、100,000、95,026.30。收益率越高，同一笔未来现金的现值越低。",
    "solution": "把每张未来支票写出来。三年期、面值 100,000、年息 8%。第 1、2 年各 8,000，第 3 年 108,000。三种情况下合同一字不改。变化的是投资人今天愿意为这些支票付多少钱。\n\n| 市场收益率 Yield|第一张现值|第二张现值|第三张现值|今天合计 Price |\n| ---|---|---|---|--- |\n| 6%|7,547.17|7,119.97|90,678.88|105,346.02 |\n| 8%|7,407.41|6,858.71|85,733.88|100,000.00 |\n| 10%|7,272.73|6,611.57|81,142.00|95,026.30 |\n\n**以 10% 为例**　最后一张支票要等三年，所以除三次 1.10。若用现值表，把 8,000 乘三期普通年金现值系数，再把 100,000 乘单笔现值系数。此时最后一期的 8,000 已在年金中，不要再加一次。\n\n**EN**　A single sum is discounted once for each period of waiting. An annuity factor already includes the last coupon. Small differences can arise from rounded factors.",
    "follow": [
      {
        "independent": false,
        "task": "若改半年付息，市场名义年利率 10% 按半年复利，查表用什么？ Identify the periodic cash flow, rate and periods.",
        "answer": "每期 4,000，半年利率 5%，共 6 期，到期另还本金。",
        "solution": "半年现金 100,000 × 8% ÷ 2 = 4,000，共 6 期，每期折现率 5%。本金也按 5%、6 期查单笔现值。\n\nUse a six-period annuity of 4,000 plus one principal payment of 100,000 at the end of period six."
      }
    ]
  },
  {
    "section": "4.6",
    "source": "p.53–73",
    "diff": "medium",
    "facts": "Mason 按 95 发行面值 100,000、年息 9% 的五年债券，全部所得买地，首年收租 11,400，年末付息，按直线法摊销。无其他余额或交易。",
    "task": "计算首年现金净增、利润、债务账面值并验证等式。Trace the first year through the statements.",
    "answer": "现金净增 2,400，利润 1,400。资产 97,400 = 净负债 96,000 + 权益 1,400。",
    "solution": "**折价情形，第一年**　把钱的去向和利润分两栏。租金全额收到，利息按直线法确认，土地本年尚未出售。\n\n| 事件 Event|现金变化 Cash|利润变化 Income |\n| ---|---|--- |\n| 发债 Issue at 95|＋95,000 筹资|0 |\n| 买地 Buy land|−95,000 投资|0 |\n| 收租 Collect rent|＋11,400 经营|＋11,400 |\n| 付息并摊销 Pay interest|−9,000 经营|−10,000 |\n| 合计 Total|＋2,400|＋1,400 |\n\n**用资产负债表查错**　土地 95,000 加现金 2,400，共 97,400。债券面值 100,000 减剩余折价 4,000，净负债 96,000。再加本年留下的 1,400，恰好 97,400。",
    "follow": [
      {
        "independent": false,
        "task": "若发行日一次把折价全记费用，以后不再摊销，首年利润和负债错多少？ What if the discount is immediately expensed?",
        "answer": "利润少 4,000，净负债多 4,000，后四年费用各少 1,000。",
        "solution": "在其他项目相同、未再重复摊销的前提下，第一年本应分担 1,000，却承担了 5,000。第一年利润少 4,000，净负债多 4,000，以后四年每年少确认 1,000 费用。\n\nThe error shifts future borrowing costs into the first year and overstates the initial net liability."
      }
    ]
  },
  {
    "section": "4.7",
    "source": "p.74–83",
    "diff": "hard",
    "facts": "五年期债券面值 100,000，发行价 95,000，每年付息 9,000，实际年利率约 10.33%。每期四舍五入到元，末期调平。",
    "task": "用实际利率法编五期摊销表。如何判断在摊折价还是溢价？ Build the effective interest schedule.",
    "answer": "账面值逐年升至 95,814、96,712、97,702、98,795、100,000。共摊折价 5,000。",
    "solution": "**读图提醒**　p.80 的表题和数据都指向折价，C 列表头却印成 Premium Amortization。看数值方向就能判断。95,000 一路升至 100,000，C 列实际在摊折价。\n\n| 年 Year|起点 Opening|费用 Expense|现金 Cash|差额 Discount amortised|终点 Closing |\n| ---|---|---|---|---|--- |\n| 1|95,000|9,814|9,000|814|95,814 |\n| 2|95,814|9,898|9,000|898|96,712 |\n| 3|96,712|9,990|9,000|990|97,702 |\n| 4|97,702|10,093|9,000|1,093|98,795 |\n| 5|98,795|10,205|9,000|1,205|100,000 |\n\n**为什么最后一年直接用剩余折价？** 课件用约数 10.33%，每年又取整。到最后，合同保证还 100,000。只差 100,000 − 98,795 = 1,205 就能摊完，最后费用为 9,000 + 1,205。若保留精确利率，尾差通常会更小。",
    "follow": [
      {
        "independent": false,
        "task": "第三年初账面值为 96,712，写出当年付息完整分录。Journalise year-three interest.",
        "answer": "借利息费用 9,990，贷现金 9,000、应付债券折价 990。",
        "solution": "Dr Interest Expense 9,990，Cr Cash 9,000，Cr Discount on Bonds Payable 990。课件表用其列示的逐年舍入值。\n\nThe discount is a debit balance. Crediting it reduces the deduction from face value and increases net debt."
      },
      {
        "independent": false,
        "task": "比较第二年末直线法与实际利率法的负债并解释差额。Compare both methods after two coupons.",
        "answer": "直线法 97,000，实际利率法 96,712，相差 288。",
        "solution": "直线法 97,000，实际利率法 96,712，差 288。前两年实际利率法累计费用 19,712，直线法 20,000，现金同为 18,000。\n\nThe 288 difference comes from expense timing. It vanishes at maturity."
      }
    ]
  },
  {
    "section": "4.8",
    "source": "p.84–90",
    "diff": "medium",
    "facts": "United 发行面值 100,000、年付息 10% 的债券，收款 107,985，实际年率 8%。采用实际利率法，按整元计。",
    "task": "记录第一年付息及溢价摊销，说明三张报表影响。Trace year-one premium amortisation.",
    "answer": "借利息费用 8,639、溢价 1,361，贷现金 10,000。净负债变为 106,624。",
    "solution": "把自己放在公司一边。发行时多收了 7,985，所以未来每年给出的现金里，有一部分在逐步抵销这笔溢价。第一年费用 8,639，另外 1,361 用于减少溢价。\n\n| 报表 Statement|第一年付息带来的变化|如何核对 |\n| ---|---|--- |\n| 资产负债表 Balance sheet|现金 −10,000，负债 −1,361，权益 −8,639|−10,000 = −1,361 − 8,639 |\n| 利润表 Income statement|利息费用 8,639|费用等于期初账面值乘 8% 后取整 |\n| 现金流量表 Cash flows|经营流出 10,000|采用本课件付息分类 |\n\n**对照分录**　Dr Interest Expense 8,639，Dr Premium on Bonds Payable 1,361，Cr Cash 10,000。为什么 Premium 在借方？它发行时是贷方余额，现在要把它减掉。",
    "follow": [
      {
        "independent": false,
        "task": "第二年费用变大还是变小？求摊销和期末余额。Compute second-year expense and carrying value.",
        "answer": "费用降至约 8,530，摊销约 1,470，期末约 105,154。",
        "solution": "106,624 × 8% ≈ 8,530，费用变小。付现仍为 10,000，溢价减少约 1,470，账面值约 105,154。\n\nExpense declines because less debt remains on the books. The cash coupon does not change."
      }
    ]
  },
  {
    "section": "4.9",
    "source": "p.91–96",
    "diff": "hard",
    "facts": "发行人按 102 赎回面值 100,000 的债券，已更新至赎回日且无另付利息。三种独立情形分别剩折价 3,000、平价、剩溢价 5,000。",
    "task": "分别求赎回损益。Can a price above par produce a gain for the issuer?",
    "answer": "依次为损失 5,000、损失 2,000、利得 3,000。比较基准为账面价值。",
    "solution": "假定已更新至赎回日，不另计应付利息。同样按 102 赎回面值 100,000 的债券，现金都支付 102,000。关键在于账上究竟要移走多少债。\n\n| 尚未摊完的项目|账面债务 Carrying value|发行人结果 Issuer outcome |\n| ---|---|--- |\n| 折价 3,000|97,000|多付 5,000，损失 Loss |\n| 无|100,000|多付 2,000，损失 Loss |\n| 溢价 5,000|105,000|少付 3,000，利得 Gain |",
    "follow": [
      {
        "independent": false,
        "task": "为最后一种有溢价的情况写分录。Record the retirement with the remaining premium.",
        "answer": "借应付债券 100,000、溢价 5,000，贷现金 102,000、赎回利得 3,000。",
        "solution": "Dr Bonds Payable 100,000，Dr Premium on Bonds Payable 5,000，Cr Cash 102,000，Cr Gain on Redemption 3,000。借贷各 105,000。\n\nRemove both credit balances. The difference between the debt removed and the lower price paid is a gain."
      },
      {
        "independent": false,
        "task": "剩溢价 5,000 时改为按账面价值法转成 20,000 股、每股面值 2，怎么记？ Record the conversion.",
        "answer": "借债券及溢价共 105,000，贷股本 40,000、资本溢价 65,000。",
        "solution": "借应付债券 100,000、溢价 5,000。贷 Common Stock 40,000，贷 APIC 65,000。没有付现，也没有按 102 赎回时产生的 3,000 利得。\n\nEquity replaces the full carrying amount of 105,000 under the book value method."
      }
    ]
  },
  {
    "section": "4.10",
    "source": "p.99–104",
    "diff": "medium",
    "facts": "课件历史数据中，Kellogg’s 利息保障倍数 5.9，负债占资产 87%。General Mills 分别为 4.9 和 72%。",
    "task": "哪家对利息覆盖更好？哪家债务依赖低？能直接断言谁更安全吗？ Interpret both ratios.",
    "answer": "Kellogg’s 覆盖更强，General Mills 负债比例更低。还要看趋势和盈利稳定性。",
    "solution": "| 同行 Company|利息保障倍数 TIE|负债占资产 Debt to assets |\n| ---|---|--- |\n| Kellogg’s|5.9|87% |\n| General Mills|4.9|72% |\n| Avon|1.9|111% |\n| Estée Lauder|18.4|61% |\n| Marriott International|4.3|78% |\n| Wyndham Hotels and Resorts|4.7|83% |\n\n**读第一对**　若考官问“谁靠借债融资的比例更低”，选 General Mills。若问“当期利润对利息的覆盖更强”，选 Kellogg’s。前者看特定时点的财务结构，后者看一段时期的盈利能力。两句可以同时成立。\n\n**英文作答**　General Mills relied less on creditor financing, while Kellogg’s had stronger interest coverage in the period shown. A single ratio cannot establish which company is safer overall.",
    "follow": [
      {
        "independent": true,
        "task": "Avon 的负债占资产为 111%。这可能吗？对权益与负债权益比意味着什么？ Can liabilities exceed assets?",
        "answer": "可能。每 100 资产对应负债 111、权益 −11。负的负债权益比不代表低杠杆。",
        "solution": "按图中比率，若资产折合 100，负债就有 111，权益为 −11。遇到负权益时，直接把负债权益比的负数理解为“杠杆低”会误判。\n\nNegative equity can make an ordinary debt-to-equity comparison misleading."
      },
      {
        "independent": true,
        "task": "Marriott 利息保障倍数 4.3、负债率 78%，Wyndham 分别为 4.7 和 83%。比较两项指标。Compare the hotel companies.",
        "answer": "Wyndham 覆盖更好，Marriott 负债率更低。",
        "solution": "Wyndham 是 4.7 倍，高于 Marriott 的 4.3 倍。Marriott 的负债率为 78%，低于 83%。只用题中历史数据回答，不推断今天的经营情况。\n\nWyndham shows higher coverage. Marriott has the lower debt-to-assets ratio."
      }
    ]
  },
  {
    "section": "5.1",
    "source": "p.1–20",
    "diff": "easy",
    "facts": "独资企业收入 4,000，费用 2,500，业主投入 5,000、提款 1,000。合伙企业收入 5,000，费用 3,000，投入 6,000、提款 600，两人期末资本 2,700 和 4,700。两家期初资本均为零。",
    "task": "比较两家净利和期末资本，能从合伙人余额倒推分配比例吗？ Compare capital statements.",
    "answer": "独资净利 1,500、资本 5,500。合伙净利 2,000、资本 7,400，不能单凭余额推算分配比例。",
    "solution": "**独资企业 Worthington**　把利润表和资本表并排读。顾客给的收入 4,000 减经营费用 2,500，净利润为 1,500。业主另投入 5,000，后来取走 1,000。期末资本 = 0 + 5,000 + 1,500 − 1,000 = 5,500。业主提款改变他留在企业的资本，未改变顾客带来的利润。\n\n**合伙企业 Slater & Johnson**　收入 5,000、费用 3,000，利润 2,000。两人合计投入 6,000，提款 600，期末资本 7,400。右边分开列 Slater 2,700 和 Johnson 4,700。读到这里能验算合计，但仅凭期末余额推不出利润分配比例，因为投入和提款也会改变余额。\n\n| 问题 Question|独资 Sole proprietor|合伙 Partners|公司 Corporation |\n| ---|---|---|--- |\n| 谁出资？|业主|各合伙人|股东 |\n| 利润留在哪？|业主资本|按约定进入各自资本|留存收益 |\n| 向所有者分配？|Withdrawals|Partner withdrawals|Dividends |\n\n**组织图怎么读**　股东选董事，董事会监督和任命经营管理者。有限责任描述的是承担损失的范围，管理权描述谁做决定。课件 p.5、17 另提及 LLC，判断题写“任何独资或合伙形式都必然无限责任”时，要留意组织形式限定。",
    "follow": [
      {
        "independent": false,
        "task": "独资业主提款全误记为工资，期末资本为何可能仍正确？ Diagnose the withdrawal error.",
        "answer": "利润降为 500，但漏减提款 1,000，资本仍为 5,500。",
        "solution": "费用会从 2,500 错增至 3,500，利润错降至 500。又漏了 1,000 的提款，期末资本仍为 5,000 + 500 = 5,500。两处错误互相抵消，利润表却错了。\n\nTreating a withdrawal as an expense understates income even when the ending capital balance happens to agree."
      }
    ]
  },
  {
    "section": "5.2",
    "source": "p.21–27、80–81",
    "diff": "medium",
    "facts": "仅有普通股，面值 1，发行 100,000 股。APIC 900,000，留存收益 300,000。成本法回购后未注销，在外 90,000 股，库存股成本 110,000。",
    "task": "倒算回购单价、分录和前后权益。Reconstruct the treasury stock purchase.",
    "answer": "回购 10,000 股，每股 11。借库存股、贷现金 110,000。总权益由 1,300,000 降至 1,190,000。",
    "solution": "课件 Illustration 15-4 和 15-5 可以倒着读。面值每股 1，回购后普通股本仍是 100,000。先不要看到库存股就把股本也减一遍。\n\n| 比较项 Item|回购前 Before|回购后 After |\n| ---|---|--- |\n| 已发行 Issued|100,000|100,000 |\n| 流通在外 Outstanding|100,000|90,000 |\n| 股本 Share capital|100,000|100,000 |\n| 溢价 APIC|900,000|900,000 |\n| 留存收益 RE|300,000|300,000 |\n| 减库存股 Treasury stock|0|110,000 |\n| 总权益 Total equity|1,300,000|1,190,000 |\n\n**倒推价格**　公司持有 100,000 − 90,000 = 10,000 股。用成本 110,000 ÷ 10,000 得每股回购价 11。若按成本法且未注销，借 Treasury Stock 110,000、贷 Cash 110,000。",
    "follow": [
      {
        "independent": false,
        "task": "总权益少了，每股账面价值怎么变？ Compare book value per share.",
        "answer": "从 13 升至约 13.22，回购价低于原每股账面价值。",
        "solution": "只有这一类普通股。原来每股 1,300,000 ÷ 100,000 = 13。现在每股 1,190,000 ÷ 90,000 ≈ 13.22。公司按低于原每股账面值的 11 买回部分股份，股数下降的比例更大。\n\nThe denominator fell faster than the numerator. This calculation alone says nothing certain about the market price."
      },
      {
        "independent": false,
        "task": "若始终持有 900 股，每股一票，表决权占比怎样变？ Calculate voting percentages.",
        "answer": "由 0.9% 升至 1%。",
        "solution": "原占 900 ÷ 100,000 = 0.9%。回购后占 900 ÷ 90,000 = 1%。假设每股一票、没有其他投票类别，持股没变，占比上升。\n\nTreasury shares are excluded from the outstanding voting base."
      }
    ]
  },
  {
    "section": "5.3",
    "source": "p.28–33",
    "diff": "medium",
    "facts": "Dillion 发行 10,000 股面值 10、股利率 4% 的非参与累积优先股，过去两年均未分红。",
    "task": "若本年分别宣告 6,000、10,000、12,000、22,000，计算各类分配及剩余欠额。Allocate each independent dividend.",
    "answer": "普通股依次分得 0、0、0、10,000。优先股尚未满足的累计额依次为 6,000、2,000、0、0。",
    "solution": "先写一条队伍。按本例固定、非参与分配的累积优先股，先前两年欠额 8,000，再本年优先股 4,000，普通股排在最后。每次只把董事会已宣告的总金额往下分。下面各行互相独立。\n\n| 本年宣告总额 Declared|补往年|本年优先股|普通股|本年末尚未满足的累计优先额 |\n| ---|---|---|---|--- |\n| 6,000|6,000|0|0|6,000 |\n| 10,000|8,000|2,000|0|2,000 |\n| 12,000|8,000|4,000|0|0 |\n| 22,000|8,000|4,000|10,000|0 |\n\n**为什么第一行还差 6,000？** 往年 8,000 只补了 6,000，还有 2,000。本年 4,000 也没分到，所以累计还差 6,000。它决定将来分配的顺序，一般不等同于已宣告应付股利。\n\n**EN**　Arrears represent an unpaid preference. The declaration determines the recorded dividend payable. Common shareholders receive the residual only after the cumulative preference has been covered.",
    "follow": [
      {
        "independent": false,
        "task": "若改非累积且宣告 10,000，普通股分多少？ Recalculate for noncumulative shares.",
        "answer": "优先股 4,000，普通股 6,000。",
        "solution": "以前两年不补。本年优先股先拿 4,000，普通股得 6,000。和累积优先股同样宣告 10,000 的情形相比，普通股从 0 变为 6,000。\n\nIgnore skipped prior years and apply only the current preference."
      },
      {
        "independent": false,
        "task": "若公司清算，优先股能排在债权人前面吗？ Explain liquidation priority.",
        "answer": "一般先清偿债权，再按合同分配剩余权益。",
        "solution": "先处理债权人的债权，再按合同决定优先股与普通股如何分剩余资产。优先股的“优先”针对普通股，不能推出其受偿顺序超过债权人。\n\nPreference within equity does not move shareholders ahead of creditors."
      }
    ]
  },
  {
    "section": "5.4",
    "source": "p.34–41",
    "diff": "medium",
    "facts": "Nelson 发普通股 100 股，面值 10、售价 22。B 类 150 股，面值 20、售价 25。优先股 100 股，设定价值 10、售价 22。无面值无设定股 100 股，售价 22。首年赚取并保留 5,000。",
    "task": "分别算股本与溢价，再还原投入资本和总权益。Rebuild the equity section.",
    "answer": "股本 7,200，溢价 3,150，投入资本 10,350，权益 15,350。",
    "solution": "每次只问三件事。实际卖了多少股？一股收多少？其中多少按面值或设定价值进股本？无面值也无设定价值时，本题全额进股本。\n\n| 类别 Class|实际收到 Cash|股本 Stock|对应溢价 APIC |\n| ---|---|---|--- |\n| 普通股 100 × 22|2,200|1,000|1,200 |\n| B 类普通股 150 × 25|3,750|3,000|750 |\n| 优先股 100 × 22|2,200|1,000|1,200 |\n| 无面值股 100 × 22|2,200|2,200|0 |\n| 总计 Total|10,350|7,200|3,150 |\n\n**回到报表**　四次共筹资 10,350，股东投入资本等于 7,200 + 3,150。另有本年赚得且未分掉的 5,000，所以期末权益为 15,350。课件这张简化报表只有现金资产，故现金也是 15,350。",
    "follow": [
      {
        "independent": false,
        "task": "若 B 类另付直接承销费 150，会影响利润吗？ Account for direct issue costs.",
        "answer": "冲减对应溢价 150，权益为 15,200，净利润不变。",
        "solution": "按 p.35，借 APIC–Class B 150，贷 Cash 150。B 类溢价由 750 变 600，投入资本总额降为 10,200，权益为 15,200，本年利润仍为 5,000。后续原题仍使用未加手续费的课件数字。\n\nDirect issuance costs reduce contributed capital in this course treatment. They do not reduce operating earnings."
      }
    ]
  },
  {
    "section": "5.5",
    "source": "p.42–51",
    "diff": "medium",
    "facts": "Nelson 于 10 月 15 日宣告现金股利 70，11 月 15 日登记。分别假设当年 12 月 15 日或次年 1 月 15 日支付。",
    "task": "比较两种情况下年末现金、留存收益、应付股利与净利润。Compare year-end effects.",
    "answer": "留存收益均减 70，利润都不变。当年支付才减少现金，延期支付则年末仍有应付 70。",
    "solution": "保留 Nelson 原题 10 月 15 日宣告、11 月 15 日登记、总额 70。把支付日从 12 月 15 日改为次年 1 月 15 日。现在站在 12 月 31 日拍一张照片。\n\n| 年末情况 Year-end effect|原题 12 月已付|变式 次年 1 月才付 |\n| ---|---|--- |\n| 留存收益 Retained earnings|减少 70|减少 70 |\n| 现金 Cash|减少 70|尚未减少 |\n| 应付股利 Dividends payable|已清零|余额 70 |\n| 净利润 Net income|无影响|无影响 |\n\n**看懂 record date**　它回答的是公司要付给谁。宣告已经让公司欠下股利，登记没有新增义务，付款才消除义务。题干若明确写交易为 ex-dividend，买方不享有这次即将发放的股利。",
    "follow": [
      {
        "independent": true,
        "task": "留存收益 100,000，现金只有 1,000，董事会为何未必愿意派现 20,000？ Assess dividend capacity.",
        "answer": "留存收益不等于可用现金，还要看经营、借款限制与投资需求。",
        "solution": "可能过去赚的钱已经用来扩建、购货或偿债。还要检查贷款协议限制、经营周转、未来投资和应对亏损的缓冲。课件也解释了公司平滑股利、避免大起大落的动机。\n\nRetained earnings are cumulative earnings kept in the business. They are not a bank balance available on demand."
      },
      {
        "independent": true,
        "task": "流动资产 1,000，流动负债 400，宣告现金股利 100 尚未支付。流动比率如何变化？ Recalculate the current ratio.",
        "answer": "由 2.5 降至 2，现金未减少，负债先增 100。",
        "solution": "若流动资产 1,000、流动负债 400，原比率 2.5。宣告 100 后，资产不动，负债增为 500，比率降至 2。\n\nDeclaration adds a current payable before the cash leaves the business."
      }
    ]
  },
  {
    "section": "5.6",
    "source": "p.52–55",
    "diff": "medium",
    "facts": "1 月 5 日宣告将账面 100,000、公允价值 135,000 的债券投资分给股东，25 日交付。交付前价值不变，忽略税。",
    "task": "写出重估、宣告和交付分录，核对净权益变化。Journalise the property dividend.",
    "answer": "确认利得 35,000，按 135,000 分配，权益净少 100,000。",
    "solution": "先把“债券投资重新计价”和“把投资分给股东”分开看。课件例子里投资账面值 100,000，宣告日公允价值 135,000。假设交付前价值没有再变，忽略税。\n\n| 步骤 Step|借 Dr|贷 Cr|报表含义 |\n| ---|---|---|--- |\n| Jan 5 先按公允价值调整|Investment in Bonds 35,000|Gain on Investment 35,000|资产与收益各增 35,000 |\n| Jan 5 宣告分配|Retained Earnings 135,000|Property Dividend Payable 135,000|权益减少，负债增加 |\n| Jan 25 交付债券|Property Dividend Payable 135,000|Investment in Bonds 135,000|投资和负债一起减少 |\n\n**三个动作合在一起**　相对最初那一刻，资产少了原有投资 100,000，负债先增后减归零。权益受到利得 ＋35,000 和分配 −135,000 的合并影响，净少 100,000。没有现金流出。\n\n**EN**　The remeasurement gain comes from the investment’s increase in value. The distribution itself is an owner transaction. Removing the investment settles the payable.",
    "follow": [
      {
        "independent": false,
        "task": "若公允价值改为 92,000，按什么金额分配？ Recalculate after a decline in value.",
        "answer": "先确认损失 8,000，再按 92,000 分配。",
        "solution": "按相同题设，先借记 Loss on Investment、贷记 Investment 各 8,000。按 92,000 宣告财产股利，交付时冲掉 92,000 负债与投资。合计权益仍减少 100,000。\n\nThe loss and the distribution together remove the original carrying amount."
      },
      {
        "independent": true,
        "task": "清算性股利共 700,000，其中 125,000 退还原投入资本。为何留存收益只减少 575,000？ Separate return of capital and earnings.",
        "answer": "借留存收益 575,000、APIC 125,000，贷应付股利 700,000。",
        "solution": "题目说明其中 125,000 退还原投入资本。先算 700,000 − 125,000 = 575,000，再把借方拆为留存收益和 APIC。支付日结清同一笔 700,000 应付股利。\n\nA return of contributed capital reduces paid-in capital. Only the earnings portion reduces retained earnings."
      }
    ]
  },
  {
    "section": "5.7",
    "source": "p.56–70",
    "diff": "hard",
    "facts": "Nelson 的 B 类股原有 150 股，面值 20，市价 30，资本溢价 750。宣告并发放 10% 股票股利，随后一拆二。",
    "task": "逐步列出股数、面值、股本、待发股本、溢价及分录。Trace the stock dividend and split.",
    "answer": "最终 330 股，每股面值 10，股本 3,300，待发股本归零，溢价 900。",
    "solution": "第一年末有 150 股 B 类，面值 20，股本 3,000，溢价 750。先送 10%，再做一拆二。把变动拆成三个时点，能避免把拆股和送股混成一笔。\n\n| 时点 Stage|已发股数|每股面值|普通股本|待发股本|B 类 APIC |\n| ---|---|---|---|---|--- |\n| 送股前 Before|150|20|3,000|0|750 |\n| 宣告送股 Declared|150|20|3,000|300|900 |\n| 发出 15 股 Issued|165|20|3,300|0|900 |\n| 一拆二 Split|330|10|3,300|0|900 |\n\n**宣告这一行怎么写？** 新股 15 × 市价 30 = 450，从留存收益转出。Dr Retained Earnings 450，Cr Common Stock Dividend Distributable 300，Cr APIC–Class B 150。这里的待发股本将以本公司股份交付，属于权益。别因为单词 distributable 就放进现金应付股利。\n\n**发放与拆分**　发放时把待发股本 300 借掉，普通股本贷 300。拆股时 165 × 20 与 330 × 10 同为 3,300，因此本例只更新股数和面值记录。",
    "follow": [
      {
        "independent": true,
        "task": "HH 有 5,000 股，面值 1，每股账面值 32，市价 40。分别送 10% 或 50%，哪种转出更多留存收益？ Compare small and large dividends.",
        "answer": "10% 送股转出 20,000，50% 送股只转出 2,500。",
        "solution": "送 10% 多。小额按市价，500 × 40 = 20,000。50% 为大额，按面值 2,500 × 1 = 2,500。股数更多并不保证转出的账面金额更大。\n\nThe valuation basis changes. Book value of 32 is a distractor in both cases."
      },
      {
        "independent": false,
        "task": "一名股东原有 30 股 B 类，两次变化后有多少股？ What is the investor’s final stake?",
        "answer": "先变 33 股，再变 66 股，占比仍为 20%。",
        "solution": "先送 3 股成 33，再一拆二成 66。持股比例从 30 ÷ 150 到 66 ÷ 330，都是 20%。\n\nThe investor owns more shares but the same fraction of the class."
      }
    ]
  },
  {
    "section": "5.8",
    "source": "p.71–86",
    "diff": "hard",
    "facts": "Cyber 用 11,500 回购 1,000 股。随后分批卖出 100 股每股 11.50、400 股每股 12、500 股每股 10。原库存股溢价为零，使用成本法。",
    "task": "逐笔计算余额，写最后一笔分录并解释对利润的影响。Track treasury stock and the related premium.",
    "answer": "最后冲掉专属溢价 200、留存收益 550。库存股清零，净利润不受影响。",
    "solution": "Cyber 以 11,500 买回 1,000 股。先把每股成本 11.50 写在草稿纸最上面。每卖一批，贷方 Treasury Stock 都按这个成本冲。现金按实际成交价，差额去库存股专属的资本公积。\n\n| 步骤 Transaction|现金流入或流出|本次冲减库存股成本|剩余库存股成本|专属溢价余额 |\n| ---|---|---|---|--- |\n| 回购 1,000 股|−11,500|—|11,500|0 |\n| 平价再售 100 股 × 11.50|＋1,150|1,150|10,350|0 |\n| 高价再售 400 股 × 12|＋4,800|4,600|5,750|200 |\n| 低价再售 500 股 × 10|＋5,000|5,750|0|0 |\n\n**最后一笔仔细算**　原成本 5,750，收到 5,000，差 750。前次产生的 APIC–Treasury Stock 只有 200，最多用 200。余下 550 从留存收益扣。Dr Cash 5,000，Dr APIC–Treasury Stock 200，Dr Retained Earnings 550，Cr Treasury Stock 5,750。\n\n**从全程查错**　共收回 1,150 + 4,800 + 5,000 = 10,950。最初花了 11,500，最终少 550。库存股和相关溢价都归零，权益净减的 550 与现金净减相等，利润表没有买卖自家股票的损失。",
    "follow": [
      {
        "independent": false,
        "task": "末批每股改卖 11.20，是否仍需冲留存收益？ Recalculate the shortfall.",
        "answer": "差额 150，专属溢价用后剩 50，不动留存收益。",
        "solution": "实收 5,600，成本 5,750，只差 150。专属溢价有 200，够用，冲掉 150 后还剩 50。\n\nUse the available treasury-share premium first. Retained earnings are unaffected when that credit is sufficient."
      },
      {
        "independent": true,
        "task": "Nelson 原发股价 22，按 20 回购 50 股，再按 25 卖出 30 股。原发行价是否参与计算？ Record the reissue at cost.",
        "answer": "借现金 750，贷库存股 600、库存股溢价 150。余 20 股成本 400。",
        "solution": "成本法下，原始发行价不用于这笔再售。Dr Cash 750，Cr Treasury Stock 600，Cr APIC–Treasury Stock 150。余 20 股成本 400。\n\nUse the repurchase cost, not the original issue price, to remove treasury shares."
      }
    ]
  },
  {
    "section": "5.9",
    "source": "p.87–96",
    "diff": "hard",
    "facts": "Nelson 期初投入资本 10,350、留存收益 5,000、无库存股。净利润 6,000，派现 70，送股转出留存收益 450，随后拆股。每股 20 回购 50 股，又以 25 卖回市场 30 股，拨定留存收益 1,000。",
    "task": "逐步还原期末权益，再只用改变权益总额的业务验算。Reconcile closing equity two ways.",
    "answer": "10,950 投入资本 + 10,480 留存收益 − 400 库存股 = 21,030。",
    "solution": "拿一张纸画五列。先别看最后一行。Nelson 第二年赚 6,000，派现 70，送股转出 450，拆股，花 1,000 回购，收 750 再售，最后拨定留存收益 1,000。下表按计算顺序列示，库存股列写正数，算权益时减掉。\n\n| 计算到这一步|投入资本 Paid-in|留存收益合计 RE|减库存股 TS|权益合计 Equity |\n| ---|---|---|---|--- |\n| 第一年末|10,350|5,000|0|15,350 |\n| 加第二年利润|10,350|11,000|0|21,350 |\n| 现金股利|10,350|10,930|0|21,280 |\n| 股票股利|10,800|10,480|0|21,280 |\n| B 类一拆二|10,800|10,480|0|21,280 |\n| 回购普通股 50 股|10,800|10,480|1,000|20,280 |\n| 再售 30 股|10,950|10,480|400|21,030 |\n| 拨定留存收益|10,950|10,480|400|21,030 |\n\n**看懂最后两行**　卖掉库存股收到 750，其中 600 是把原先抵减的权益恢复，150 是新增的专属资本公积。拨定时 Dr Retained Earnings 1,000，Cr Appropriated Retained Earnings 1,000。留存收益合计仍为 10,480，由已拨定 1,000 和未拨定 9,480 组成。\n\n**另一条验算路线**　只挑真正影响权益总额的业务。15,350 + 6,000 − 70 − 1,000 + 750 = 21,030。若算出 20,580，差的 450 多半是送股时只减了留存收益，漏加投入资本。\n\n**EN**　Net income, a cash dividend, repurchases and reissues change total equity. Stock dividends, ordinary splits and appropriations change its composition or share count. Ending equity equals 10,950 + 10,480 − 400.",
    "follow": [
      {
        "independent": false,
        "task": "若报表仅列未拨定留存收益 9,480，漏列已拨定部分，错在哪里？ Identify the presentation error.",
        "answer": "权益少报 1,000，拨定只限制用途。",
        "solution": "漏列已拨定的 1,000，权益会少报 1,000。限制用途不会让这部分权益消失，也没有自动产生额外现金。\n\nShow both components or present their combined balance."
      },
      {
        "independent": false,
        "task": "权益上升能证明公司盈利吗？ Can increasing equity alone prove profitability?",
        "answer": "不能。股东投入也能增加权益。应分别考察经营成果和所有者交易。",
        "solution": "不能。股东增资也能使权益增加。先看利润表的 net income，再把所有者投入、分配和其他权益变化分开。预测未来股利，还要看可用现金、未受限收益、历史政策和融资约束。\n\nNew share issues can increase equity in a loss-making year. Review earnings, liquidity, dividend history and restrictions separately."
      }
    ]
  }
];

const FA_PRACTICE = FA_WORKED_SECTIONS.flatMap(section => {
  const { facts, diff, source, section: number } = section;
  const moduleNumber = number.split(".")[0];
  return [section, ...section.follow].map((item, index) => ({
    id: "fa_work_" + number.replace(".", "_") + "_" + index,
    topic: moduleNumber.padStart(2, "0"),
    type: index ? "followup" : "worked",
    diff,
    stem: item.independent ? item.task : facts + "\n\n" + item.task,
    modelAnswer: item.answer,
    explain: item.solution,
    section: number,
    source: "财务会计 " + number + " · Module " + moduleNumber + " · " + source,
    related: index ? section.solution : null
  }));
});
