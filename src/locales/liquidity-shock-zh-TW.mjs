// Keep the English page as the structural source and verify each translated fragment.
const copy = [
  [
    "<html lang=\"en\">",
    "<html lang=\"zh-Hant\">"
  ],
  [
    "<title>High-Frequency Liquidity Shock Detection and Order-Book Resiliency — Mingyu Wang</title>",
    "<title>高頻流動性衝擊與委託簿恢復｜Mingyu Wang</title>"
  ],
  [
    "<meta name=\"description\" content=\"High-frequency market microstructure research examining how quoted spread and displayed order-book depth recover after short-term liquidity shocks.\">",
    "<meta name=\"description\" content=\"分析短期流動性衝擊後，報價價差與 L1–5 顯示深度需要多久恢復，以及兩者的恢復速度有何不同。\">"
  ],
  [
    "./assets/",
    "../assets/",
    3
  ],
  [
    "class=\"case-page dissertation-page\"",
    "class=\"case-page dissertation-page locale-zh\""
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
    "href=\"#overview\">研究概覽</a>"
  ],
  [
    "href=\"#data\">Data scale</a>",
    "href=\"#data\">資料規模</a>"
  ],
  [
    "href=\"#results\">Results</a>",
    "href=\"#results\">主要結果</a>"
  ],
  [
    "href=\"#validation\">Validation</a>",
    "href=\"#validation\">驗證</a>"
  ],
  [
    "MSc DISSERTATION / FINANCIAL MARKET DATA",
    "碩士論文 / 金融市場資料"
  ],
  [
    "Spread and depth<br><span>after liquidity shocks.</span>",
    "流動性衝擊後的<br><span>價差與深度復原</span>"
  ],
  [
    "A high-frequency market microstructure study examining how quoted spread and displayed L1–5 depth recover after short-term liquidity shocks.",
    "分析短期流動性衝擊後，報價價差（quoted spread）與 L1–5 顯示深度（displayed depth）需要多久恢復，以及兩者的恢復速度有何不同。"
  ],
  [
    "High-Frequency Liquidity Shock Detection and Order-Book Resiliency",
    "高頻流動性衝擊偵測與委託簿韌性"
  ],
  [
    "Source data and recovery observations.",
    "來源資料與復原觀測"
  ],
  [
    "aria-label=\"Market feed to validated recovery observations\"",
    "aria-label=\"從市場資料流到已驗證的恢復觀測值\""
  ],
  [
    "RAW MARKET FEED",
    "原始市場資料"
  ],
  [
    "ONE-SECOND GRID",
    "一秒網格"
  ],
  [
    "8.66M",
    "866 萬"
  ],
  [
    "standardised one-second market states",
    "標準化的一秒市場狀態"
  ],
  [
    "DETECTED SHOCKS",
    "偵測到的衝擊"
  ],
  [
    "34.6K",
    "3.46 萬"
  ],
  [
    "family-specific liquidity-shock records",
    "分別偵測價差與深度的流動性衝擊事件"
  ],
  [
    "RECOVERY PATHS",
    "恢復路徑"
  ],
  [
    "3.73M",
    "373 萬"
  ],
  [
    "event-second recovery observations",
    "事件層級的一秒恢復觀測值"
  ],
  [
    "10 Nasdaq securities · 37 sessions per security",
    "10 檔 Nasdaq 股票 · 每檔 37 個交易日"
  ],
  [
    "5 benchmark warm-up · 32 target sessions · 1-second grid",
    "5 個基準暖身交易日 · 32 個目標交易日 · 1 秒網格"
  ],
  [
    "Spread and depth are separately detected event families and may overlap.",
    "價差與深度採用獨立的事件偵測流程，因此兩類事件可能重疊。"
  ],
  [
    "Detection and recovery definitions.",
    "衝擊偵測與復原定義"
  ],
  [
    "<li>Historical benchmark</li>",
    "<li>歷史基準</li>"
  ],
  [
    "<li>Median / MAD</li>",
    "<li>中位數 / MAD</li>"
  ],
  [
    "<li>Shock detection</li>",
    "<li>衝擊偵測</li>"
  ],
  [
    "<li>60 s declustering</li>",
    "<li>合併 60 秒內的連續衝擊</li>"
  ],
  [
    "<li>Recovery</li>",
    "<li>衡量恢復速度</li>"
  ],
  [
    "Detector settings were fixed before recovery outcomes were analysed.",
    "在分析恢復結果之前，即先固定衝擊偵測器的參數設定。"
  ],
  [
    "First-passage recovery times.",
    "首次達標的復原時間"
  ],
  [
    ">Spread</div>",
    ">價差</div>"
  ],
  [
    ">Depth</div>",
    ">深度</div>"
  ],
  [
    "class=\"metric-unit\">s</span>",
    "class=\"metric-unit\">秒</span>",
    2
  ],
  [
    "Pooled reached-only median first-passage T90",
    "在已達成 T90 的事件中，價差恢復中位數為 3 秒，深度為 10 秒"
  ],
  [
    "Reached-only summary · not a Kaplan–Meier estimate.",
    "僅統計已達成 T90 的事件 · 非 Kaplan–Meier 估計值"
  ],
  [
    "Quoted spread generally returned earlier, while displayed L1–5 depth adjusted more gradually.",
    "整體而言，報價價差通常較早恢復，而 L1–5 顯示深度的調整則較為緩慢。"
  ],
  [
    "T90 ATTAINED BY 30 S",
    "30 秒內達成 T90"
  ],
  [
    "First-passage attainment by 30 seconds.",
    "30 秒內首次達標的比例"
  ],
  [
    "<span>Spread</span>",
    "<span>價差</span>"
  ],
  [
    "<span>Depth</span>",
    "<span>深度</span>"
  ],
  [
    " percent\"",
    " 百分比\"",
    2
  ],
  [
    "Known-status first-passage attainment <span>·</span> 15.81 percentage-point difference",
    "在狀態已知的事件中，30 秒內達成 T90 的比例 <span>·</span> 相差 15.81 個百分點"
  ],
  [
    "By 120 s: 99.76% spread / 97.72% depth.",
    "截至 120 秒：99.76% 價差 / 97.72% 深度。"
  ],
  [
    "Crossing wasn't the same<br><span class=\"muted\">as staying recovered.</span>",
    "跨過恢復門檻，<br><span class=\"muted\">不代表能維持恢復</span>"
  ],
  [
    "Relapse within 10 s after first T90",
    "首次達成 T90 後 10 秒內再次失守"
  ],
  [
    "Conditional sustained-T90 median",
    "達成 T90 後的持續恢復時間中位數"
  ],
  [
    "<dt>Spread</dt>",
    "<dt>價差</dt>",
    2
  ],
  [
    "<dt>Depth</dt>",
    "<dt>深度</dt>",
    2
  ],
  [
    "<small> s</small>",
    "<small> 秒</small>",
    2
  ],
  [
    "Equal-security summaries. Depth recovery was generally later on first passage and less consistently maintained.",
    "以上為 10 檔股票等權重彙總結果。整體而言，深度不僅首次恢復較晚，恢復後的維持程度也較低。"
  ],
  [
    ">ROBUSTNESS</p>",
    ">穩健性檢驗</p>"
  ],
  [
    "The direction held under multiple checks.",
    "多項檢驗下，主要結果方向一致"
  ],
  [
    "Fixed-onset benchmark · Kaplan–Meier · Log-rank · Relative-severity sensitivity",
    "固定衝擊起點檢驗 · Kaplan–Meier · Log-rank · 控制相對衝擊嚴重度的敏感度分析"
  ],
  [
    "Reconciliation checks.",
    "對帳與計算檢查"
  ],
  [
    "event records reconciled",
    "完成核對的事件紀錄"
  ],
  [
    "recovery rows validated",
    "完成驗證的恢復資料列"
  ],
  [
    "dropped or duplicated events",
    "遺失或重複事件"
  ],
  [
    "32,661 first-T90 crossings independently reconciled with zero mismatches.",
    "另以獨立流程重新核對 32,661 筆首次 T90 達成紀錄，結果為 0 筆不一致。"
  ],
  [
    "Checks cover event accounting and recovery calculations.",
    "檢查涵蓋事件筆數對帳與復原計算。"
  ],
  [
    ">SCOPE</p>",
    ">研究範圍</p>"
  ],
  [
    "This is a descriptive study of ten Nasdaq securities over 32 target sessions using XNAS MBP-10 displayed-book data. It does not observe hidden liquidity, individual order identities or queue position; spread and depth shocks are detected separately and are not assumed to represent economically equivalent severity, and follow-up is limited to 120 seconds.",
    "本研究針對 10 檔 Nasdaq 股票、32 個目標交易日進行描述性分析，使用 XNAS MBP-10 顯示委託簿資料。資料無法觀察隱藏流動性、個別委託單身分或佇列位置；價差與深度衝擊採獨立方式偵測，因此不假設兩者具有經濟上完全相等的衝擊嚴重度。此外，每筆事件的追蹤期間最長為 120 秒。"
  ],
  [
    ">DISSERTATION RESULT</p>",
    ">論文成績</p>"
  ],
  [
    "Distinction level",
    "達 Distinction 等級水準"
  ],
  [
    "aria-label=\"Project navigation\"",
    "aria-label=\"專案導覽\""
  ],
  [
    "← All Work",
    "← 所有作品"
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
    "MindPass FinTech Escrow DApp",
    "MindPass 金融科技託管 DApp"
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

export function localizeLiquidityShockPage(english) {
  let html = english;
  for (const [source, translated, expected = 1] of copy) {
    const count = html.split(source).length - 1;
    if (count !== expected) throw Error(`Liquidity Shock zh-TW source mismatch: ${source} (${count}, expected ${expected})`);
    html = html.replaceAll(source, translated);
  }
  return html;
}
