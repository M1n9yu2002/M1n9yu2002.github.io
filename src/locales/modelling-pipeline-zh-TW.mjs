// The English case page remains the structural and methodological source.
const copy = [
  [
    "<html lang=\"en\">",
    "<html lang=\"zh-Hant\">"
  ],
  [
    "<title>Robust Algorithm Evaluation &amp; Predictive Modelling Pipeline — Mingyu Wang</title>",
    "<title>穩健演算法評估與預測建模｜Mingyu Wang</title>"
  ],
  [
    "<meta name=\"description\" content=\"Two complementary modelling studies: one tests whether optimisation choices remain stable across changing benchmark conditions; the other builds a leakage-aware classification pipeline from exploration through held-out evaluation.\">",
    "<meta name=\"description\" content=\"比較演算法設定在不同 benchmark 條件下的穩健性，並建立避免資料洩漏的預測建模流程，涵蓋群組化交叉驗證、Elastic Net 與獨立測試集評估。\">"
  ],
  [
    "./assets/",
    "../assets/",
    3
  ],
  [
    "class=\"case-page modelling-page\"",
    "class=\"case-page modelling-page locale-zh\""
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
    "href=\"#robustness\">Robustness</a>",
    "href=\"#robustness\">穩健性評估</a>"
  ],
  [
    "href=\"#pipeline\">Pipeline</a>",
    "href=\"#pipeline\">建模流程</a>"
  ],
  [
    "href=\"#evidence\">Evidence</a>",
    "href=\"#evidence\">分析證據</a>"
  ],
  [
    "href=\"#scope\">Scope</a>",
    "href=\"#scope\">分析範圍</a>"
  ],
  [
    "STATISTICAL MODELLING / DECISION UNDER UNCERTAINTY",
    "統計建模 / 不確定性下的決策"
  ],
  [
    "Benchmark comparison<br><span>and grouped classification.</span>",
    "基準問題比較<br><span>與分組分類建模</span>"
  ],
  [
    "<p class=\"case-subtitle\">Robust Algorithm Evaluation &amp; Predictive Modelling Pipeline</p>",
    "<p class=\"case-subtitle\">穩健演算法評估與預測建模流程</p>"
  ],
  [
    "<p class=\"lead\">Two complementary modelling studies: one tests whether optimisation choices remain stable across changing benchmark conditions; the other builds a leakage-aware classification pipeline from exploration through held-out evaluation.</p>",
    "<p class=\"lead\">兩項互補的建模研究：一項檢驗最佳化方法的選擇，在不同 benchmark 條件下是否仍然穩定；另一項則建立避免資料洩漏的分類流程，從資料探索一路完成至獨立測試集評估。</p>"
  ],
  [
    "R · R Markdown · tidymodels · Statistical Modelling · Experimental Design",
    "R · R Markdown · tidymodels · 統計建模 · 實驗設計"
  ],
  [
    "View source code ↗",
    "查看原始碼 ↗",
    2
  ],
  [
    "← All Work",
    "← 所有作品",
    3
  ],
  [
    "Comparing configurations across benchmarks.",
    "跨基準問題比較設定"
  ],
  [
    "Five Differential Evolution configurations were first evaluated on a single benchmark problem, then re-evaluated across 26 benchmark problems using a blocked design that accounts for problem difficulty.",
    "先在單一 benchmark 問題上比較五種 Differential Evolution 設定，再擴展至 26 個 benchmark 問題，並透過區集設計控制不同問題的難度差異。"
  ],
  [
    "<li>Single benchmark</li>",
    "<li>單一 benchmark</li>"
  ],
  [
    "<li>Configuration comparison</li>",
    "<li>設定比較</li>"
  ],
  [
    "<li>Multi-problem blocked design</li>",
    "<li>多問題區集設計</li>"
  ],
  [
    "<li>Multi-problem recommendation</li>",
    "<li>跨問題選擇結果</li>"
  ],
  [
    "<h3>Single-problem pilot.</h3>",
    "<h3>先從單一問題開始</h3>"
  ],
  [
    "The pilot compares Differential Evolution configurations on one benchmark using log-loss as the performance measure.",
    "先以單一 benchmark 比較不同 Differential Evolution 設定，並以 log-loss 作為效能指標。"
  ],
  [
    "<dt>ONE-WAY ANOVA</dt>",
    "<dt>單因子 ANOVA</dt>"
  ],
  [
    "Tests whether configuration choice changes mean log-loss.",
    "檢驗不同設定的平均 log-loss 是否存在差異。"
  ],
  [
    "<dt>TUKEY COMPARISONS</dt>",
    "<dt>Tukey 多重比較</dt>"
  ],
  [
    "Examines pairwise differences with simultaneous confidence intervals.",
    "透過同時信賴區間檢視各設定之間的成對差異。"
  ],
  [
    "<dt>EFFECT SIZE</dt>",
    "<dt>效果量</dt>"
  ],
  [
    "Uses Cohen’s d to assess whether the difference between the leading configurations is practically meaningful.",
    "使用 Cohen’s d 評估領先設定之間的差異是否具有實質意義。"
  ],
  [
    "The pilot identified statistically meaningful differences between configurations.",
    "單一問題的初步分析顯示，不同設定之間存在具統計意義的差異。"
  ],
  [
    "<h3>Then the problem changed.</h3>",
    "<h3>接著，把測試環境擴大</h3>"
  ],
  [
    "To test whether the pilot decision generalises, the configurations were evaluated across multiple benchmark problems. Problem difficulty was treated as a blocking factor so that configuration differences could be assessed after controlling for variation between benchmarks.",
    "為了檢驗單一問題下的選擇能否延伸至不同情境，五種設定進一步在多個 benchmark 問題上重新評估。分析將問題難度視為區集因子，在控制 benchmark 之間的差異後，再比較各設定的表現。"
  ],
  [
    "<li>Multiple benchmark problems</li>",
    "<li>多個 benchmark 問題</li>"
  ],
  [
    "<li>Problem-level cell means</li>",
    "<li>問題層級 cell means</li>"
  ],
  [
    "<li>Blocked ANOVA</li>",
    "<li>區集 ANOVA</li>"
  ],
  [
    "<li>Dunnett comparisons</li>",
    "<li>Dunnett 比較</li>"
  ],
  [
    "Repeated runs within each Method × Problem cell were averaged before the blocked analysis to avoid pseudo-replication. Dunnett comparisons used the pilot winner as the reference.",
    "在進行區集分析前，先將每個 Method × Problem 組合中的重複執行結果取平均，以避免 pseudo-replication。Dunnett 比較則以單一問題測試中表現最佳的設定作為參考組。"
  ],
  [
    "ROBUSTNESS RESULT",
    "穩健性結果"
  ],
  [
    "<h3>The recommendation changed.</h3>",
    "<h3>擴大評估後，最佳選擇改變了</h3>"
  ],
  [
    "aria-label=\"Pilot Config C changed to multi-problem Config B\"",
    "aria-label=\"單一問題測試的 Config C 改為多問題評估的 Config B\""
  ],
  [
    "<span>ONE-PROBLEM PILOT</span>",
    "<span>單一問題測試</span>"
  ],
  [
    "<span>26-PROBLEM EVALUATION</span>",
    "<span>26 問題評估</span>"
  ],
  [
    "Config C had the lowest pilot mean log-loss, but Config B had the lowest mean log-loss across 26 benchmark problems using problem-level cell means.",
    "Config C 在單一問題測試中的平均 log-loss 最低；但以問題層級 cell means 評估 26 個 benchmark 問題後，平均 log-loss 最低的設定改為 Config B。"
  ],
  [
    "This illustrates why a strategy selected under one set of conditions can be unstable when the decision environment changes.",
    "這說明在單一條件下選出的策略，當評估環境改變時，未必仍是相同的最佳選擇。"
  ],
  [
    "Leakage-aware.<br><span class=\"muted\">From split to deployment simulation.</span>",
    "避免資料洩漏，<br><span class=\"muted\">從資料切分一路<span class=\"modelling-zh-mobile-break\"><br></span>做到部署模擬</span>"
  ],
  [
    "The second study builds a complete classification workflow around grouped observations, correlated predictors, missing values and mild class imbalance.",
    "第二項研究建立完整的分類建模流程，處理群組化觀測值、相關預測變數、缺失值與輕度類別不平衡等問題。"
  ],
  [
    "<li>Group-aware split</li>",
    "<li>群組感知資料切分</li>"
  ],
  [
    "<li>Preprocessing</li>",
    "<li>資料前處理</li>"
  ],
  [
    "<li>Grouped CV</li>",
    "<li>群組化交叉驗證</li>"
  ],
  [
    "<li>Held-out test</li>",
    "<li>獨立測試集</li>"
  ],
  [
    "<li>Deployment simulation</li>",
    "<li>部署模擬</li>"
  ],
  [
    "<h3>Groups stay together.</h3>",
    "<h3>同一群組的資料不被拆開</h3>"
  ],
  [
    "The train/test split is performed by Info_group so that observations from the same group do not leak across training and test sets.",
    "訓練集與測試集依照 Info_group 進行切分，避免同一群組的觀測值同時出現在訓練集與測試集中而造成資料洩漏。"
  ],
  [
    "The same grouping structure is preserved during cross-validation.",
    "交叉驗證時也維持相同的群組結構。"
  ],
  [
    "<h3>Preprocessing, inside the workflow.</h3>",
    "<h3>資料前處理全部放在建模流程內</h3>"
  ],
  [
    "<li>Missing values</li>",
    "<li>缺失值處理</li>"
  ],
  [
    "<li>Encoding</li>",
    "<li>類別編碼</li>"
  ],
  [
    "<li>Normalisation</li>",
    "<li>標準化</li>"
  ],
  [
    "<li>Training-only balancing</li>",
    "<li>僅在訓練資料進行平衡處理</li>"
  ],
  [
    "Numeric missing values use median imputation; nominal missing values use mode imputation, followed by one-hot encoding. Yeo–Johnson reduces skew and normalisation scales features. PCA retained 137 components to preserve approximately 95% of variance. Downsampling occurs inside the training workflow only.",
    "數值型缺失值以中位數補值，類別型缺失值以眾數補值，再進行 one-hot encoding。Yeo–Johnson 用於降低偏態，標準化則調整特徵尺度。PCA 保留 137 個主成分，以保留約 95% 的變異；downsampling 僅在訓練流程內進行。"
  ],
  [
    "Baseline first.<br>Regularisation second.",
    "先建立基準模型，<br>再加入正則化"
  ],
  [
    "A standard logistic regression provides a baseline. The final model is an Elastic Net logistic regression, chosen for a high-dimensional and correlated feature space.",
    "先以標準 Logistic Regression 建立基準模型，再使用 Elastic Net Logistic Regression 作為最終模型，以處理高維度且預測變數彼此相關的特徵空間。"
  ],
  [
    "<span>BASELINE</span>",
    "<span>基準模型</span>"
  ],
  [
    "<strong>Logistic regression</strong>",
    "<strong>Logistic Regression</strong>"
  ],
  [
    "<span>TUNED MODEL</span>",
    "<span>調校後模型</span>"
  ],
  [
    "<strong>Elastic Net logistic regression</strong>",
    "<strong>Elastic Net Logistic Regression</strong>"
  ],
  [
    "Penalty and mixture are tuned using grouped cross-validation.",
    "Penalty 與 mixture 透過群組化交叉驗證進行調校。"
  ],
  [
    "Tune on training.<br>Evaluate once.",
    "只用訓練資料調校，<br>最後再評估一次"
  ],
  [
    "Hyperparameters are selected using grouped five-fold cross-validation, with F1 used as the primary tuning metric. The final model is then evaluated once on the held-out test set, where F1 was 0.604.",
    "超參數透過群組化五折交叉驗證選擇，並以 F1 作為主要調校指標。最終模型只在獨立測試集上評估一次，F1 為 0.604。"
  ],
  [
    "Accuracy, precision, recall and F1 are reported together because the intended operating point depends on the cost of false positives and false negatives.",
    "同時呈現 Accuracy、Precision、Recall 與 F1，因為實際採用的判定門檻仍取決於 false positive 與 false negative 的成本。"
  ],
  [
    "<h3>From evaluation to unseen data.</h3>",
    "<h3>從模型評估走到未標記資料</h3>"
  ],
  [
    "The final workflow is applied to an unlabelled holdout dataset to simulate a deployment-style prediction step.",
    "最後將完整建模流程套用至未標記的 holdout 資料集，模擬實際部署時的預測步驟。"
  ],
  [
    "Evaluation evidence.",
    "評估結果"
  ],
  [
    "ROBUST EVALUATION",
    "穩健性評估"
  ],
  [
    "5 configurations → 26 benchmark problems → problem-level cell means → blocked ANOVA",
    "5 種設定 → 26 個 benchmark 問題 → 問題層級 cell means → 區集 ANOVA"
  ],
  [
    "Pilot Config C → multi-problem Config B.",
    "單一問題 Config C → 多問題 Config B"
  ],
  [
    "PREDICTIVE PIPELINE",
    "預測建模流程"
  ],
  [
    "Group-aware split → preprocessing → Elastic Net → grouped five-fold CV → held-out test → deployment simulation",
    "群組感知資料切分 → 資料前處理 → Elastic Net → 群組化五折交叉驗證 → 獨立測試集 → 部署模擬"
  ],
  [
    "137 retained PCA components · 0.604 held-out F1.",
    "PCA 保留 137 個主成分 · 獨立測試集 F1 = 0.604"
  ],
  [
    "Study scope.",
    "研究範圍"
  ],
  [
    "The optimisation study uses simulated benchmark problems, so robustness across those benchmarks should not be interpreted as production-market robustness. The classification result belongs to this dataset and held-out split; its operating point and practical value would still depend on the real deployment context. The unseen holdout prediction is a deployment simulation.",
    "最佳化研究使用模擬 benchmark 問題，因此在這些 benchmark 上觀察到的穩健性，不應直接解讀為正式市場環境中的穩健性。分類模型的結果僅適用於目前資料集與這次獨立測試集切分；實際採用的判定方式與應用價值，仍取決於真實部署情境。對未標記 holdout 資料的預測則屬於部署模擬。"
  ],
  [
    "Assumption checks remain diagnostics rather than proofs, and broader benchmark sets or non-parametric robustness checks would strengthen future analysis.",
    "各項假設檢查仍屬於診斷工具，而不是對假設成立的證明；未來若納入更廣泛的 benchmark 集合或非參數穩健性檢驗，可進一步強化分析。"
  ],
  [
    "R · R Markdown · tidymodels · glmnet · ANOVA · RCBD · PCA · Cross-validation",
    "R · R Markdown · tidymodels · glmnet · ANOVA · RCBD · PCA · 交叉驗證"
  ],
  [
    "R Markdown · reproducible statistical analysis · modelling workflow",
    "R Markdown · 可重現統計分析 · 建模流程"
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
    "MerchantIQ",
    "MerchantIQ"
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

export function localizeModellingPage(english) {
  let html = english;
  for (const [source, translated, expected = 1] of copy) {
    const count = html.split(source).length - 1;
    if (count !== expected) throw Error(`Modelling zh-TW source mismatch: ${source} (${count}, expected ${expected})`);
    html = html.replaceAll(source, translated);
  }
  return html;
}
