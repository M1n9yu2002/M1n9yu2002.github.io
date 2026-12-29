// The English page remains the structural and analytical source.
const copy = [
  [
    "<html lang=\"en\">",
    "<html lang=\"zh-Hant\">"
  ],
  [
    "<title>Customer Behaviour–Driven Risk Analysis — Mingyu Wang</title>",
    "<title>客戶行為風險分析｜Mingyu Wang</title>"
  ],
  [
    "<meta name=\"description\" content=\"Translated transaction-level trading activity into interpretable customer-level behavioural indicators, then narrowed the 200 most active users to a 40-customer target cohort for focused risk review.\">",
    "<meta name=\"description\" content=\"將逐筆交易活動轉化為可解釋的客戶行為指標，從 200 名最活躍客戶中篩選出 40 名重點客戶，供後續風險審查。\">"
  ],
  [
    "./assets/",
    "../assets/",
    3
  ],
  [
    "class=\"case-page risk-page\"",
    "class=\"case-page risk-page locale-zh\""
  ],
  [
    "Skip to content",
    "跳至主要內容"
  ],
  [
    ">Menu <span aria-hidden=\"true\">+</span>",
    ">選單 <span aria-hidden=\"true\">+</span>"
  ],
  [
    "aria-label=\"Case study navigation\"",
    "aria-label=\"專案頁面導覽\""
  ],
  [
    "href=\"#overview\">Overview</a>",
    "href=\"#overview\">專案概覽</a>"
  ],
  [
    "href=\"#signals\">Signals</a>",
    "href=\"#signals\">行為訊號</a>"
  ],
  [
    "href=\"#cohort\">Cohort</a>",
    "href=\"#cohort\">客群篩選</a>"
  ],
  [
    "href=\"#outcomes\">Outcomes</a>",
    "href=\"#outcomes\">觀察結果</a>"
  ],
  [
    "href=\"#decisions\">Decisions</a>",
    "href=\"#decisions\">決策應用</a>"
  ],
  [
    "RISK ANALYTICS / CUSTOMER ANALYTICS",
    "風險分析 / 客戶分析"
  ],
  [
    "From transactions<br><span>to targeted risk review.</span>",
    "從交易紀錄，<br><span>找出需要<br class=\"risk-zh-mobile-break\">優先審查的客戶</span>"
  ],
  [
    "<p class=\"case-subtitle\">Customer Behaviour–Driven Risk Analysis</p>",
    "<p class=\"case-subtitle\">客戶行為驅動的風險分析</p>"
  ],
  [
    "<p class=\"lead\">Translated transaction-level trading activity into interpretable customer-level behavioural indicators, then narrowed the 200 most active users to a 40-customer target cohort for focused risk review.</p>",
    "<p class=\"lead\">將逐筆交易活動轉化為可解釋的客戶層級行為指標，再從 200 名最活躍客戶中篩選出 40 名重點客戶，供後續風險審查。</p>"
  ],
  [
    "R · R Markdown · Customer Analytics · Risk Analytics · Reproducible Analysis",
    "R · R Markdown · 客戶分析 · 風險分析 · 可重現分析"
  ],
  [
    "View source code ↗",
    "查看原始碼 ↗",
    2
  ],
  [
    "← All Work",
    "← 所有作品",
    2
  ],
  [
    "From activity<br><span class=\"muted\">to a target cohort.</span>",
    "從交易活動到<br><span class=\"muted\">重點審查客群</span>"
  ],
  [
    "aria-label=\"Analytical flow\"",
    "aria-label=\"分析流程\""
  ],
  [
    "<li>Transaction records</li>",
    "<li>交易紀錄</li>"
  ],
  [
    "<li>Customer indicators</li>",
    "<li>客戶行為指標</li>"
  ],
  [
    "<strong>200</strong><span>most active</span>",
    "<strong>200</strong><span>名最活躍客戶</span>"
  ],
  [
    "<strong>40</strong><span>target customers</span>",
    "<strong>40</strong><span>名重點客戶</span>"
  ],
  [
    "The analysis first aggregates transaction activity to the customer level. It then focuses on the 200 users with the highest trading activity before selecting a 40-customer target cohort using interpretable behavioural risk signals.",
    "分析先將逐筆交易活動彙整至客戶層級，再聚焦交易最活躍的 200 名客戶，最後利用可解釋的行為風險訊號篩選出 40 名重點客戶，供進一步審查。"
  ],
  [
    "Behavioural indicators.",
    "行為指標"
  ],
  [
    "<h3>High exposure</h3>",
    "<h3>高曝險交易</h3>"
  ],
  [
    "Trade value greater than 50% of reconstructed pre-transaction cash balance.",
    "單筆交易金額超過重建交易前現金餘額的 50%。"
  ],
  [
    "<h3>FOMO-like buying</h3>",
    "<h3>類 FOMO 買入</h3>"
  ],
  [
    "Buy execution more than 3% above the previous close.",
    "買入成交價高於前一日收盤價 3% 以上。"
  ],
  [
    "Used as a heuristic behavioural signal, not evidence of customer motivation or intent.",
    "此指標僅作為啟發式行為訊號，不代表已證明客戶的動機或意圖。"
  ],
  [
    "<h3>Market-order reliance</h3>",
    "<h3>市價單使用比例</h3>"
  ],
  [
    "Use of market orders as a customer-level execution characteristic.",
    "以市價單使用情況作為客戶層級的交易執行特徵。"
  ],
  [
    "<h3>Low-balance reloading</h3>",
    "<h3>低餘額時再次入金</h3>"
  ],
  [
    "Deposit made when reconstructed pre-deposit balance is below $500.",
    "當重建的入金前餘額低於 500 美元時再次入金。"
  ],
  [
    "Selection by activity and risk indicators.",
    "依活躍程度與風險指標篩選"
  ],
  [
    "aria-label=\"200 most active customers narrowed to 40 target customers\"",
    "aria-label=\"從 200 名最活躍客戶篩選出 40 名重點客戶\""
  ],
  [
    "<span>MOST ACTIVE</span>",
    "<span>名最活躍客戶</span>"
  ],
  [
    "<span>TARGET CUSTOMERS</span>",
    "<span>名重點客戶</span>"
  ],
  [
    "The analysis first retained the 200 customers with the highest number of trades. Within that group, the final 40 were selected by sorting first on High Exposure Events, then FOMO Count, and then Market Order Ratio.",
    "分析先保留交易次數最高的 200 名客戶，再依序以高曝險交易次數、類 FOMO 買入次數及市價單使用比例排序，選出最終 40 名重點客戶。"
  ],
  [
    "Reloading was engineered as a behavioural indicator but was not used as a final cohort-ranking criterion.",
    "低餘額再次入金雖然也是行為指標，但未納入最終客群排序條件。"
  ],
  [
    "SELECTION VIEW",
    "篩選分布"
  ],
  [
    "Where the selected cohort sits.",
    "40 名重點客戶的訊號分布"
  ],
  [
    "Red outlines indicate the selected cohort. Because High Exposure Events and FOMO Count are part of the ranking criteria, this view visualises where the selected customers sit in the signal space rather than independently validating the selection.",
    "紅色外框代表入選的重點客戶。由於高曝險交易次數與類 FOMO 買入次數本身就是排序條件的一部分，因此這張圖呈現的是入選客戶在訊號空間中的位置，而不是對篩選結果進行獨立驗證。"
  ],
  [
    "High exposure events and FOMO-like buy counts",
    "高曝險交易次數與類 FOMO 買入次數",
    2
  ],
  [
    "Scatter plot of 1,000 customers. Profit and loss use different point shapes and colours; the 40 selected customers have red outlines.",
    "1,000 名客戶的散佈圖。獲利與虧損使用不同形狀及顏色；40 名入選客戶以紅色外框標示。",
    2
  ],
  [
    "class=\"risk-legend-label\">Profit</text>",
    "class=\"risk-legend-label\">獲利</text>",
    2
  ],
  [
    "class=\"risk-legend-label\">Loss</text>",
    "class=\"risk-legend-label\">虧損</text>",
    2
  ],
  [
    "class=\"risk-legend-label\">Selected</text>",
    "class=\"risk-legend-label\">重點客群</text>"
  ],
  [
    "class=\"risk-legend-label\">Selected cohort</text>",
    "class=\"risk-legend-label\">重點客群</text>"
  ],
  [
    "class=\"risk-axis-label\">High exposure events</text>",
    "class=\"risk-axis-label\">高曝險交易次數</text>",
    2
  ],
  [
    "class=\"risk-axis-label\">FOMO-like buy count</text>",
    "class=\"risk-axis-label\">類 FOMO 買入次數</text>",
    2
  ],
  [
    "class=\"risk-axis-hint\">Trades &gt;50% of reconstructed pre-transaction balance</text>",
    "class=\"risk-axis-hint\">交易金額 &gt; 重建交易前餘額 50%</text>"
  ],
  [
    "Risk signals did not equal losses.",
    "出現風險訊號，不代表一定虧損"
  ],
  [
    "The selected cohort contained both profitable and loss-making outcomes. Net PnL was not used to construct the cohort, so these outcomes reinforce the role of the behavioural signals as a review-prioritisation mechanism rather than a deterministic prediction of customer loss.",
    "入選客戶中同時存在獲利與虧損結果。由於 Net PnL 並未用於建立客群，因此這些結果進一步說明：行為訊號的用途是協助決定審查優先順序，而不是直接預測客戶是否會虧損。"
  ],
  [
    "Net PnL across the selected customer cohort",
    "重點客群的 Net PnL 分布",
    2
  ],
  [
    "Diverging horizontal bars show both positive and negative Net PnL for all 40 selected customer IDs, ordered from highest profit to greatest loss.",
    "發散式水平長條圖呈現 40 名入選客戶的正負 Net PnL，依獲利最高至虧損最大排序。",
    2
  ],
  [
    "class=\"risk-axis-label\">Customer ID</text>",
    "class=\"risk-axis-label\">客戶 ID</text>",
    2
  ],
  [
    "class=\"risk-axis-label\">Net PnL ($)</text>",
    "class=\"risk-axis-label\">Net PnL（美元）</text>",
    2
  ],
  [
    "The selected customers span both positive and negative Net PnL outcomes, with wide downside dispersion in the observed sample. The signals therefore identify customers for focused review rather than defining a loss-only segment.",
    "入選客戶的 Net PnL 同時涵蓋正值與負值，且觀察樣本中的虧損幅度差異明顯。因此，這些訊號用來找出值得進一步審查的客戶，而不是建立一個只包含虧損客戶的群體。"
  ],
  [
    "Potential uses for further review.",
    "後續審查的可能應用"
  ],
  [
    "<h3>Early-warning review</h3>",
    "<h3>早期風險審查</h3>"
  ],
  [
    "Prioritise customer cohorts for further review before treating any flag as a final risk judgement.",
    "先利用訊號決定需要優先檢視的客群，再進一步審查，而不是直接將任何標記視為最終風險判定。"
  ],
  [
    "<h3>Customer education</h3>",
    "<h3>客戶風險教育</h3>"
  ],
  [
    "Use behavioural context to support more relevant risk-management education.",
    "利用客戶的交易行為背景，提供更具針對性的風險管理教育。"
  ],
  [
    "<h3>Friction &amp; prompts</h3>",
    "<h3>風險提示與操作緩衝</h3>"
  ],
  [
    "Explore where additional warnings, prompts or deliberate pauses could support more disciplined decisions.",
    "評估在哪些交易情境加入額外警示、提示或確認步驟，可能有助於更審慎的決策。"
  ],
  [
    "<h3>Retention &amp; platform-risk monitoring</h3>",
    "<h3>留存與平台風險監測</h3>"
  ],
  [
    "Evaluate behavioural changes alongside churn, customer lifetime value and broader platform-risk indicators.",
    "將行為變化與客戶流失、客戶終身價值及其他平台風險指標一併評估。"
  ],
  [
    "These are potential applications of the analysis, not measured intervention outcomes.",
    "以上為此分析可能的應用方向，並非已實際測量的介入成效。"
  ],
  [
    "Interpretation and scope.",
    "解讀與適用範圍"
  ],
  [
    "This is a descriptive rather than causal analysis. The thresholds are heuristic and context-dependent, observed trading patterns do not establish customer motivation, and the target cohort should be interpreted as a prioritisation mechanism rather than a validated risk classification. Operational use would require calibration on representative data, ongoing monitoring and evaluation of intervention outcomes.",
    "這是一項描述性分析，而非因果分析。各項門檻屬於啟發式設定，並會受到資料與情境影響；觀察到的交易模式不能用來證明客戶的動機，而 40 名重點客戶應被視為審查優先順序的篩選結果，而不是經過驗證的風險分類。若要實際應用於營運環境，仍需要使用具代表性的資料進行校準、持續監測，並評估後續介入措施的實際成效。"
  ],
  [
    "R Markdown source · rendered analysis · reproducible analytical workflow",
    "R Markdown 原始碼 · 完整分析輸出 · 可重現分析流程"
  ],
  [
    "aria-label=\"Project navigation\"",
    "aria-label=\"專案導覽\""
  ],
  [
    "Back to selected projects",
    "返回精選專案"
  ],
  [
    "Next Project →",
    "下一個專案 →"
  ],
  [
    "Robust Algorithm Evaluation and Predictive Modelling Pipeline",
    "穩健的演算法評估與預測建模流程"
  ],
  [
    "<footer class=\"container\"><p>Mingyu Wang ©",
    "<footer class=\"container\"><p>王明宇 ©"
  ],
  [
    "Back to top ↑",
    "回到頂端 ↑"
  ]
];

export function localizeCustomerRiskPage(english) {
  let html = english;
  for (const [source, translated, expected = 1] of copy) {
    const count = html.split(source).length - 1;
    if (count !== expected) throw Error(`Customer Risk zh-TW source mismatch: ${source} (${count}, expected ${expected})`);
    html = html.replaceAll(source, translated);
  }
  return html;
}
