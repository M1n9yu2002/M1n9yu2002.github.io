import { bristolRankingSummary } from '../content.mjs';

// Homepage copy only. Factual values, project titles, URLs and technologies come
// from the English content model so they stay aligned until reviewed together.
export const homeText = new Map([
  ["<html lang=\"en\">","<html lang=\"zh-Hant\">"],
  ["<title>Mingyu Wang | Financial Data Analyst</title>","<title>王明宇｜金融資料分析作品集</title>"],
  ["<meta name=\"description\" content=\"Mingyu Wang’s portfolio of market-data research, risk analysis and independent software projects.\">","<meta name=\"description\" content=\"王明宇的作品集，涵蓋市場資料研究、風險分析與獨立軟體專案。\">"],
  ["class=\"home-page\"","class=\"home-page locale-zh\""],
  ["Skip to content","跳至主要內容"],
  [">Menu <span aria-hidden=\"true\">+</span>",">選單 <span aria-hidden=\"true\">+</span>"],
  ["aria-label=\"Main navigation\"","aria-label=\"主要導覽\""],
  [">Work</a>",">作品</a>"],
  [">Skills</a>",">技能</a>"],
  [">Education</a>",">學歷</a>"],
  [">About</a>",">關於</a>"],
  ["<p class=\"eyebrow reveal ready\">MINGYU WANG / <span>DATA ANALYST</span></p>","<p class=\"eyebrow reveal ready\">王明宇 / <span>DATA ANALYST</span></p>"],
  ["Data analysis","資料分析"],
  ["and software projects.","與軟體專案"],
  ["I completed an MSc in Financial Technology with Data Science at the University of Bristol.<br class=\"desktop-break\"> My projects cover market data, risk analysis and analytical software.","我畢業於英國布里斯托大學金融科技與資料科學碩士。<br class=\"desktop-break\">作品涵蓋市場資料、風險分析與分析工具開發。"],
  ["View projects","查看專案"],
  ["Illustrative market-depth study","市場深度示意"],
  ["Education.","學歷"],
  ["About me.","關於我"],
  ["I am interested in market behaviour, financial risk and the software needed to study them. My work includes order-book research, customer-level risk analysis and independent analytics projects.","我關注市場行為、金融風險，以及支援這些分析的軟體。我的作品包括委託簿研究、顧客層級風險分析與獨立分析專案。"],
  ["I document data definitions, modelling choices and validation checks so that the results can be understood and reproduced.","我會記錄資料定義、建模選擇與驗證方式，讓分析結果能被理解與重現。"],
  ["Opportunities in Taiwan.","台灣工作機會"],
  ["Data Analytics · Business Analytics · Financial &amp; Risk Analytics · Product Analytics · FinTech","資料分析 · 商業分析 · 金融與風險分析 · 產品分析 · FinTech"],
  ["Based in New Taipei City, Taiwan · Open to opportunities across Taiwan","現居新北市 · 接受全台工作機會"],
  ["On-site · Hybrid · Remote · Available from October 2026","辦公室 · 混合 · 遠端 · 2026 年 10 月起可到職"],
  ["<footer class=\"container\"><p>Mingyu Wang ©","<footer class=\"container\"><p>王明宇 ©"],
  ["Back to top ↑","回到頂端 ↑"],
  ["Selected projects.","精選專案"],
  ["Tools and methods.","工具與方法"],
  ["{{PROJECT_COUNT}} projects","{{PROJECT_COUNT}} 個專案"]
]);

export function localizeHomeTemplate(template) {
  let output = template;
  for (const [english, chinese] of homeText) {
    if (!output.includes(english)) throw Error(`Missing English homepage text: ${english}`);
    output = output.replace(english, chinese);
  }
  return output.replaceAll('./assets/', '../assets/');
}

export function localizeHomeContent(c) {
  const previews = {
    merchantiq: {
      caseStudy: 'merchantiq.html', category: '資料產品 / 獨立專案',
      status: '持續開發中', type: '獨立專案',
      summary: '從可重現的資料匯入、資料倉儲建模，到商家、顧客與履約分析的完整電商資料產品。',
      previewEvidence: [['99,441', '筆歷史來源訂單'], ['98,199', '筆有效訂單'], ['3,053', '家活躍商家']],
      previewInsight: 'Phase 2.1 已完成',
      previewInsightNote: '下一個里程碑：Phase 3 — 商業智慧與決策支援。',
      previewContribution: '獨立專案 · Merchant Intelligence & Analytics',
      previewImageAlt: 'MerchantIQ 營運總覽：以 Olist 實際資料呈現商品交易總額、每日表現與重點洞察。'
    },
    mindpass: {
      caseStudy: 'mindpass.html', title: 'MindPass 金融科技託管 DApp',
      category: 'FinTech / 可程式化託管 · 四人團隊 MVP',
      summary: '結合關聯式諮商預約與補助紀錄、分攤資金、可程式化 Escrow 託管及可驗證結算的 FinTech MVP。',
      previewEvidence: [['關聯式資料', '與預約連結的紀錄'], ['資金邏輯', '補助與退款狀態'], ['Escrow 託管結算', '可驗證的結算紀錄']],

      previewInsightNote: 'PostgreSQL 函式與觸發器追蹤補助與退款狀態；鏈上事件則同步更新 Supabase 中的預約紀錄。',
      previewContribution: '四人團隊 MVP · 主導技術實作、整合與 Sepolia 驗證'
    },
    'customer-risk': {
      caseStudy: 'customer-risk.html', title: '顧客行為風險分析',
      category: '風險分析 / 客戶分析',
      summary: '將逐筆交易活動轉為可解讀的客戶行為指標，並從活躍客戶中選出 40 人，供後續風險檢視。',
      previewEvidence: [['200', '最活躍客戶'], ['40', '風險檢視目標客戶']],

      previewInsightNote: '將交易活動整理成客戶層級指標；目標群體的篩選未使用 PnL。',
      previewTechnologies: ['R', 'R Markdown', '風險分析', '客戶行為']
    },
    'modelling-pipeline': {
      caseStudy: 'modelling-pipeline.html', title: '演算法評估與預測建模流程',
      category: '統計建模',
      summary: '在 26 個基準問題上評估五種 Differential Evolution 設定，並建立避免資料洩漏的分類流程，採用分組交叉驗證與獨立保留測試集進行評估。',
      previewEvidence: [['5', 'DE 設定'], ['26', '基準問題']],
      previewInsight: '初步 Config C → 多問題 Config B',
      previewInsightNote: '依群組切分資料 · grouped 5-fold CV · 保留測試集評估',
      previewTechnologies: ['R', '統計建模', '最佳化', '驗證']
    }
  };
  return {
    ...c,
    research: {
      ...c.research,
      caseStudy: 'liquidity-shock.html', title: '高頻流動性衝擊偵測與委託簿韌性',
      summary: '以高頻市場微結構資料，研究報價買賣價差與委託簿顯示深度在短期流動性衝擊後的復原情形。'
    },
    projects: c.projects.map(project => ({...project, ...previews[project.id]})),
    skills: [
      ['資料與分析', ['Python', 'SQL', 'R', '統計建模', '存活分析']],
      ['金融與風險', ['市場微結構', '委託簿分析', '風險分析', '客戶分析', '交易資料']],
      ['資料系統與雲端', ['關聯式資料建模', 'PostgreSQL / Supabase', '資料驗證', '可重現分析流程', {label:'AWS 雲端工作流程', detail:'EC2 · S3 · SQS · DynamoDB · Auto Scaling · CloudWatch · IAM'}]],
      ['應用開發與報告', ['Next.js / TypeScript', 'Django', 'Tableau / R Markdown', 'Solidity / Hardhat']]
    ],
    education: [
      ['布里斯托大學（University of Bristol）', '金融科技與資料科學理學碩士', c.education[0][2], `全球排名 · ${bristolRankingSummary}`],
      ['國立高雄科技大學', '資訊管理學士', c.education[1][2]]
    ]
  };
}
