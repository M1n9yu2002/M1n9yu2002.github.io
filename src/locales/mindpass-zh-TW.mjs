// The English page remains the structural source; schema names, fields and relations stay intact.
const copy = [
  [
    "<html lang=\"en\">",
    "<html lang=\"zh-Hant\">"
  ],
  [
    "<title>MindPass FinTech Escrow DApp — Mingyu Wang</title>",
    "<title>MindPass 智慧合約支付與結算｜Mingyu Wang</title>"
  ],
  [
    "<meta name=\"description\" content=\"A university MVP combining Solidity escrow with Next.js and Supabase to manage funding and settlement for online counselling appointments.\">",
    "<meta name=\"description\" content=\"結合 Solidity 託管合約、Next.js 與 Supabase 的大學 MVP，處理線上諮商預約的資金與結算。\">"
  ],
  [
    "./assets/",
    "../assets/",
    3
  ],
  [
    "class=\"case-page mindpass-page\"",
    "class=\"case-page mindpass-page locale-zh\""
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
    "href=\"#architecture\">Architecture</a>",
    "href=\"#architecture\">系統架構</a>"
  ],
  [
    "href=\"#data-model\">Data Model</a>",
    "href=\"#data-model\">資料模型</a>"
  ],
  [
    "href=\"#contribution\">Contribution</a>",
    "href=\"#contribution\">我的貢獻</a>"
  ],
  [
    "href=\"#validation\">Validation</a>",
    "href=\"#validation\">驗證</a>"
  ],
  [
    "FINTECH / FULL-STACK MVP",
    "金融科技 / 全端 MVP"
  ],
  [
    "Smart-contract escrow<br><span>for conditional service settlement.</span>",
    "用智慧合約，<br><span>讓付款依服務結果自動結算</span>"
  ],
  [
    "A university MVP combining Solidity escrow with Next.js and Supabase to manage funding and settlement for online counselling appointments.",
    "結合 Solidity 託管合約、Next.js 與 Supabase 的大學 MVP，處理線上諮商預約的資金與結算。"
  ],
  [
    "Mar 2026 – May 2026 · University of Bristol · Four-person group project",
    "2026 年 3 月 – 5 月 · University of Bristol · 四人小組專案"
  ],
  [
    "View live prototype ↗",
    "查看線上原型 ↗",
    2
  ],
  [
    "← All Work",
    "← 所有作品",
    2
  ],
  [
    "Funding and settlement lifecycle.",
    "資金與結算流程"
  ],
  [
    "A counselling appointment can involve multiple parties and multiple outcomes: patient payment, sponsor subsidy, therapist acceptance, attendance, rejection, timeout or no-show.",
    "一次線上諮商可能涉及不同角色、資金來源與服務結果，包括患者付款、補助資金、治療師接受或拒絕預約、完成諮商、付款逾時或未出席。"
  ],
  [
    "MindPass models these conditions as an explicit settlement lifecycle in which funds can be locked, returned, refunded or released according to the final session state.",
    "MindPass 將這些情況轉化為明確的結算流程，讓資金能依照最終諮商狀態被鎖定、退回、退款或撥付。"
  ],
  [
    "aria-label=\"Request to withdrawal lifecycle\"",
    "aria-label=\"從提出預約到提領的流程\""
  ],
  [
    "<li>Request</li>",
    "<li>提出預約</li>"
  ],
  [
    "<li>Fund</li>",
    "<li>資金到位</li>"
  ],
  [
    "<li>Accept</li>",
    "<li>接受預約</li>"
  ],
  [
    "<li>Attend</li>",
    "<li>進行諮商</li>"
  ],
  [
    "<li>Resolve</li>",
    "<li>確認結果</li>"
  ],
  [
    "<li>Settle</li>",
    "<li>結算</li>"
  ],
  [
    "<li>Withdraw</li>",
    "<li>提領</li>"
  ],
  [
    "<h3>Programmable escrow</h3>",
    "<h3>由智慧合約控制資金流向</h3>"
  ],
  [
    "Contract-defined session states determine how funds move.",
    "資金依智慧合約定義的諮商狀態進行鎖定、退款或撥付。"
  ],
  [
    "<h3>Split funding</h3>",
    "<h3>自付與補助可共同付款</h3>"
  ],
  [
    "Patient-paid and sponsor-funded portions can coexist within one session.",
    "同一筆諮商可同時包含患者自付與補助方提供的資金。"
  ],
  [
    "<h3>Outcome-aware settlement</h3>",
    "<h3>依服務結果決定結算方式</h3>"
  ],
  [
    "Completion, timeout and no-show paths can produce different settlement outcomes.",
    "完成諮商、逾時與未出席等不同結果，可觸發不同的結算方式。"
  ],
  [
    "On-chain settlement.<br><span class=\"muted\">Off-chain application state.</span>",
    "鏈上結算，<br><span class=\"muted\">鏈下應用狀態</span>"
  ],
  [
    "The Solidity contract controls settlement rules and balances. Next.js provides the interface, while Supabase stores operational records.",
    "Solidity 合約管理結算規則與餘額；Next.js 提供介面，Supabase 儲存應用紀錄。"
  ],
  [
    "aria-label=\"Application, bridge, on-chain settlement and off-chain data layers\"",
    "aria-label=\"應用程式、合約連接層、鏈上結算與鏈下資料層\""
  ],
  [
    "class=\"mindpass-layer-label\">APPLICATION</p>",
    "class=\"mindpass-layer-label\">應用程式</p>"
  ],
  [
    "Wallet entry · role-aware workflows · dashboards",
    "錢包登入 · 依角色區分的操作流程 · 儀表板"
  ],
  [
    "class=\"mindpass-layer-label\">BRIDGE</p>",
    "class=\"mindpass-layer-label\">合約連接層</p>"
  ],
  [
    "Contract actions · events · transaction receipts",
    "合約操作 · 事件 · 交易收據"
  ],
  [
    "class=\"mindpass-layer-label\">ON-CHAIN</p>",
    "class=\"mindpass-layer-label\">鏈上</p>"
  ],
  [
    "Settlement rules · balances · outcomes",
    "結算規則 · 餘額 · 最終結果"
  ],
  [
    "class=\"mindpass-layer-label\">OFF-CHAIN DATA</p>",
    "class=\"mindpass-layer-label\">鏈下資料</p>"
  ],
  [
    "Operational records · realtime application state",
    "營運紀錄 · 即時應用程式狀態"
  ],
  [
    "Contract events and transaction receipts link on-chain settlement to the Supabase session mirror.",
    "合約事件與交易收據將鏈上結算結果同步至 Supabase 的預約紀錄。"
  ],
  [
    "Operational state behind<br><span class=\"muted\">the settlement workflow.</span>",
    "結算流程背後的<br><span class=\"muted\">應用程式資料</span>"
  ],
  [
    "MindPass uses a relational application model to coordinate users, sessions, communication, support workflows and settlement-related state around the on-chain escrow lifecycle.",
    "MindPass 使用關聯式資料模型，管理與鏈上託管流程相關的使用者、諮商、通訊、支援流程與結算狀態。"
  ],
  [
    "aria-label=\"MindPass relational application schema centred on sessions\"",
    "aria-label=\"以 sessions 為中心的 MindPass 關聯式應用程式資料模型\""
  ],
  [
    "Selected entities and fields from the application schema.",
    "應用程式資料模型中的部分實體與欄位"
  ],
  [
    "class=\"mindpass-schema-toggle\" aria-expanded=\"false\" aria-controls=\"mindpass-schema-relations\">Show schema details",
    "class=\"mindpass-schema-toggle\" aria-expanded=\"false\" aria-controls=\"mindpass-schema-relations\" data-expand-label=\"顯示模型明細\" data-collapse-label=\"收合模型明細\">顯示模型明細"
  ],
  [
    ">SCHEMA RELATIONSHIPS</p>",
    ">資料表關聯</p>"
  ],
  [
    "Supabase coordinates application state; the smart contract remains the settlement source of truth.",
    "Supabase 管理應用狀態，結算結果則以智慧合約為準。"
  ],
  [
    "My contribution.",
    "我的參與"
  ],
  [
    "I led much of the technical implementation and final integration, coordinated technical decisions and assembled the validation evidence.",
    "我主導大部分技術實作與最終整合，協調技術決策，並整理驗證紀錄。"
  ],
  [
    "<h3>Build</h3>",
    "<h3>實作</h3>"
  ],
  [
    "Implemented core Next.js application flows, wallet entry, role-aware dashboards and session-state behaviour.",
    "實作核心 Next.js 應用流程、錢包登入、依角色區分的儀表板，以及諮商狀態相關行為。"
  ],
  [
    "<h3>Integrate</h3>",
    "<h3>整合</h3>"
  ],
  [
    "Connected frontend actions to the Solidity escrow lifecycle through Wagmi / viem and linked contract outcomes with Supabase-backed application state.",
    "透過 Wagmi / viem 將前端操作連接至 Solidity 託管流程，並將智慧合約結果與 Supabase 應用程式狀態整合。"
  ],
  [
    "<h3>Validate</h3>",
    "<h3>驗證</h3>"
  ],
  [
    "Debugged inconsistencies across frontend state, Supabase records, wallet transactions and smart-contract outcomes, then led deployed end-to-end validation on Sepolia.",
    "排查前端狀態、Supabase 紀錄、錢包交易與智慧合約結果之間的不一致，並主導 Sepolia 部署環境下的端對端驗證。"
  ],
  [
    "I also coordinated technical discussions and consolidated the implementation and validation sections of the final report.",
    "我也協調技術討論，並整合期末報告中的實作與驗證內容。"
  ],
  [
    "Contract and end-to-end validation.",
    "合約與端到端驗證"
  ],
  [
    "The final MVP was tested across the contract, blockchain and application layers.",
    "最終 MVP 同時從智慧合約、區塊鏈與應用程式三個層級進行測試。"
  ],
  [
    "Selected smart-contract behaviours and settlement rules.",
    "驗證主要智慧合約行為與結算規則"
  ],
  [
    "Deployed end-to-end settlement scenarios using testnet transactions.",
    "透過測試網交易驗證部署後的端對端結算情境"
  ],
  [
    "Transaction outcomes reconciled with application state.",
    "核對鏈上交易結果與應用程式狀態"
  ],
  [
    "Tested scenarios included successful completion, mixed-funded no-show, patient no-show, therapist rejection and payment timeout.",
    "測試情境包括正常完成諮商、混合資金下的未出席、患者未出席、治療師拒絕，以及付款逾時。"
  ],
  [
    "Prototype scope.",
    "原型範圍"
  ],
  [
    "Timeout and no-show resolution still require an explicit trigger. Off-chain mirror state can diverge if synchronisation fails. Therapist verification remains application-level, while encrypted clinical records, decentralised identity and secure messaging sit outside the implemented scope.",
    "逾時與未出席的結算仍需要明確觸發；若同步失敗，應用程式中的鏈下狀態可能與鏈上結果不一致。治療師驗證目前仍由應用程式層處理，而加密臨床紀錄、去中心化身分與安全訊息功能則不在本次實作範圍內。"
  ],
  [
    "View source code ↗",
    "查看原始碼 ↗"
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
    "Customer Behaviour–Driven Risk Analysis",
    "顧客行為驅動的風險分析"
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

export function localizeMindpassPage(english) {
  let html = english;
  for (const [source, translated, expected = 1] of copy) {
    const count = html.split(source).length - 1;
    if (count !== expected) throw Error(`MindPass zh-TW source mismatch: ${source} (${count}, expected ${expected})`);
    html = html.replaceAll(source, translated);
  }
  const schemaLabels = [...html.matchAll(/aria-label="([a-z_]+) schema table"/g)];
  if (schemaLabels.length !== 10) throw Error(`MindPass schema label count changed: ${schemaLabels.length}`);
  html = html.replace(/aria-label="([a-z_]+) schema table"/g, 'aria-label="$1 資料表"');
  return html;
}
