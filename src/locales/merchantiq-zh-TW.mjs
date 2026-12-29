export const merchantiqZh = {
  description: '我正在開發的商家智慧分析平台，串連交易資料、商家績效、顧客行為與履約表現。',
  eyebrow: '獨立專案 / 資料產品', subtitle: '商家智慧分析平台', status: '持續開發中',
  intro: [
    'MerchantIQ 是我目前正在開發的商家智慧分析平台，將電商交易、商家績效、顧客行為與履約表現整合至同一個互動式分析環境。',
    '我希望透過這個專案，探索分析工程、商業智慧與資料產品開發之間的連結。除了資料視覺化，我也希望完整建立從原始資料、資料倉儲建模、指標設計到前端分析介面的開發流程。',
    '目前平台使用 Olist 巴西電商的歷史交易資料，作為分析與產品功能的基礎。'
  ],
  github: '查看 GitHub', allWork: '所有作品', motivationLabel: '開發動機', motivationTitle: '從交易紀錄，到可以探索的問題',
  motivation: '電商表現由許多彼此關聯的因素構成：哪些商家帶動交易、顧客是否再次購買、配送是否準時，以及資料本身是否可靠。我想把這些問題放在同一套分析流程中，讓使用者可以從整體表現追查至商家與完整訂單，也能查看每個指標的定義與資料品質。',
  productLabel: '產品介面', productTitle: '同一個工作環境，連結不同分析視角',
  imageNote: '截圖來自 Phase 2.1 本機正式版。點選可查看完整圖片。',
  captions: ['營運總覽與每日表現', '商家明細與訂單追查', '顧客留存熱圖', '資料品質與對帳', '繁體中文深色外觀', '手機版訂單明細'],
  imageAlts: ['MerchantIQ 英文營運總覽，顯示實際商品交易總額與期間洞察。', '商家明細，呈現商家交易貢獻、規則證據與訂單。', '以實際顧客數計算的每月留存熱圖。', '發布檢查、來源資料警示與匯入紀錄。', 'MerchantIQ 繁體中文深色營運總覽。', '手機版完整訂單明細，分開呈現商品、運費與付款。'],
  capabilityLabel: '已完成功能', capabilityTitle: '從總覽到明細，保留分析脈絡',
  capabilities: [
    ['營運與商家分析', '商品交易總額、有效訂單、平均訂單金額、商家排名、成長與完整訂單明細。'],
    ['顧客與履約分析', '顧客群組、留存與回購，以及配送延遲、取消訂單與評價分布。'],
    ['規則與資料品質', '附門檻與樣本數的商家風險指標、發布檢查、對帳與匯入歷史。']
  ],
  capabilityNote: '支援日、週、月聚合、中英文切換、深淺色外觀，以及桌面與手機操作。',
  architectureLabel: '技術架構', architectureTitle: '從原始資料，建立完整分析流程',
  stages: ['Olist 來源 CSV', 'Python / Polars 匯入', 'PostgreSQL / SQL 資料倉儲', 'FastAPI 唯讀 API', 'React / TypeScript 介面'],
  architectureNote: 'Docker Compose 串連資料庫、匯入程序、API 與前端；資料粒度與商業指標由後端定義，前端呈現相同範圍下的結果。',
  engineeringLabel: '分析工程', engineeringTitle: '先確認資料，再解讀結果',
  engineering: [
    ['明確的資料粒度', '分開建置訂單、訂單項目與商家－訂單事實表；付款與評價先彙整至訂單粒度，再進行關聯，避免一對多重複加總。'],
    ['可重現的發布流程', 'Python 與 Polars 處理來源檔案與欄位檢查，SQL 建置維度與事實模型。所有發布檢查通過後，才以交易方式更新資料倉儲。'],
    ['可追查的品質證據', '保留列數、檔案雜湊、缺失值、唯一性、參照完整性、金額對帳與失敗紀錄；重建失敗時保留上一個成功版本。']
  ],
  sourceCounts: '9 個來源 CSV · 99,441 筆來源訂單 · 112,650 筆訂單項目',
  eligibleCounts: '98,199 筆有效訂單 · 3,053 家活躍商家 · BRL 13,494,400.74 商品交易總額',
  sourceNote: '交易紀錄涵蓋 2016 年 9 月至 2018 年 10 月，尾端資料較稀疏。有效訂單排除已取消與無法供貨訂單，商品交易總額不含運費。',
  progressLabel: '開發進度', progressTitle: 'Phase 2.1 已完成，持續開發中',
  completed: '已完成', next: '下一個里程碑',
  milestones: ['Phase 1 — 資料工程與分析基礎', 'Phase 2 — 產品設計與互動工作環境', 'Phase 2.1 — MerchantIQ 品牌、國際化與互動分析'],
  nextMilestone: 'Phase 3 — 商業智慧與決策支援',
  plannedTitle: '接下來探索的方向', planned: '商家分群、商品交易總額變動拆解、地理與商品類別分析、更完整的明細追查、AI 輔助分析，以及公開應用程式部署。這些是後續方向，尚未納入目前版本。',
  source: 'Olist 電商資料集', credit: '以上資料畫面衍生自 Olist 資料集，依 CC BY-NC-SA 4.0 授權標示來源。'
};

export function localizeMerchantIQShell(html) {
  return html.replace('<html lang="en">', '<html lang="zh-Hant">')
    .replace('class="case-page merchantiq-page"', 'class="case-page merchantiq-page locale-zh"')
    .replaceAll('./assets/', '../assets/')
    .replace('href="./index.html">Mingyu Wang', 'href="/zh/">Mingyu Wang')
    .replace('Skip to content', '跳至主要內容')
    .replace('>Menu <span', '>選單 <span')
    .replace('aria-label="Case study navigation"', 'aria-label="專案頁面導覽"')
    .replace('aria-label="Project navigation"', 'aria-label="專案導覽"')
    .replaceAll('← All Work', '← 所有作品')
    .replace('Back to selected projects', '回到精選作品')
    .replace('Next Project →', '下一個專案 →')
    .replace('Data · Evidence · Understanding', '資料 · 證據 · 理解')
    .replace('Back to top ↑', '回到頂端 ↑')
    .replace('High-Frequency Liquidity Shock Detection and Order-Book Resiliency', '高頻流動性衝擊偵測與委託簿韌性');
}
