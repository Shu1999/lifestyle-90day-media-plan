// 核心策略、診斷、平台矩陣、團隊分工、鉤子庫、模板與 KPI 預設資料

const META = {
  projectName: "生活風格自媒體｜90 天突破停滯企劃",
  subtitle: "美食・旅遊・穿搭・健康｜全職／團隊多平台高產能運作系統",
  assumptions: [
    "領域定位：質感生活風格（整合美食探店與料理、旅遊住宿、穿搭好物、健康自律）",
    "帳號階段：已有基礎帳號但成長停滯，核心目標為「重塑選題、拉升觸及與互動」",
    "資源配置：全職／團隊模式（每週 25–30 小時），採用「一源多用」跨平台分發",
    "平台矩陣：IG（主力觸及＋收藏）、Threads（短文測題＋互動）、YT（長片信任＋Shorts）、TikTok／小紅書（二次分發）",
    "排程方式：彈性 Day 1 – Day 90，可依團隊開工日隨時啟動"
  ]
};

const PILLARS = {
  food:     { key: "food",     label: "美食料理", short: "美食", color: "#C85A3A", bg: "#FBECE7", target: 24, desc: "探店避雷、高 CP 值清單、15 分鐘懶人質感料理、真實實測評比" },
  travel:   { key: "travel",   label: "旅遊住宿", short: "旅遊", color: "#426278", bg: "#E7EFF4", target: 19, desc: "免排雷行程懶人包、飯店開箱實住評比、城市散步提案、預算攻略" },
  style:    { key: "style",    label: "穿搭好物", short: "穿搭", color: "#7A536C", bg: "#F3EAF0", target: 20, desc: "身形修飾穿搭、一衣多穿公式、生活質感好物實測、平替與專櫃比較" },
  wellness: { key: "wellness", label: "健康自律", short: "健康", color: "#4E6E58", bg: "#E8F0EA", target: 16, desc: "早晚間微習慣、外食族飲控技巧、低門檻居家運動、身心舒壓重置" },
  strategy: { key: "strategy", label: "策略復盤", short: "策略", color: "#B8862E", bg: "#F8F0DF", target: 21, desc: "帳號診斷、數據復盤、粉絲問答共創、A/B 測試檢討、SOP 與下季規劃" }
};

const PLATFORMS = {
  IG:     { key: "IG",     label: "Instagram", color: "#B5486A", role: "Reels 破圈觸及・輪播高收藏・限動黏著轉粉" },
  Threads:{ key: "Threads",label: "Threads",   color: "#22201D", role: "低成本測試選題痛點・觀點互動・導流 IG" },
  YT:     { key: "YT",     label: "YouTube",   color: "#B83A32", role: "長片建立深度信任與商案價值・Shorts 擴大新粉" },
  TikTok: { key: "TikTok", label: "TikTok",    color: "#2E6F78", role: "強節奏短影音衝陌生推薦流量池" },
  XHS:    { key: "XHS",    label: "小紅書",    color: "#C43E3B", role: "搜尋型攻略圖文・高收藏長尾流量" }
};

const FUNNELS = {
  TOFU: { key: "TOFU", label: "TOFU 破圈觸及", short: "破圈", color: "#C85A3A", desc: "反差痛點、爭議評比、高視覺衝擊，讓陌生人停下 3 秒並轉發", ratio: 45 },
  MOFU: { key: "MOFU", label: "MOFU 價值收藏", short: "收藏", color: "#426278", desc: "清單攻略、保姆級教學、實測對比，讓受眾按讚收藏並點進主頁", ratio: 35 },
  BOFU: { key: "BOFU", label: "BOFU 信任轉化", short: "轉化", color: "#4E6E58", desc: "個人故事、Q&A 共創、深度好物體驗、導流清單與合作轉換", ratio: 20 }
};

const STATUSES = {
  todo:      { key: "todo",      label: "待企劃", color: "#8C8478", bg: "#EFEBE4" },
  in_prog:   { key: "in_prog",   label: "製作中", color: "#B8862E", bg: "#F9EFD9" },
  scheduled: { key: "scheduled", label: "待發布", color: "#426278", bg: "#E6EEF3" },
  done:      { key: "done",      label: "已發布", color: "#4E6E58", bg: "#E4EFE7" }
};

const PHASES = [
  {
    id: 1,
    name: "Phase 1｜診斷重塑與鉤子測試期",
    range: "Day 1–30",
    theme: "找出停滯病灶・統一視覺標籤・跑通 2–3 條高互動原型",
    color: "#C85A3A",
    goals: [
      "完成過去 90 天內容體檢，刪減低觸及低收藏的無效題材",
      "重塑 IG / YT / Threads 主頁簡介、置頂 3 篇代表作與視覺封面規範",
      "執行 8 組以上的 A/B Hook 與封面字體測試，鎖定平均 3 秒留存 > 55% 公式",
      "每週至少在 Threads 測試 3–5 個生活痛點，篩選高留言議題轉製 Reels"
    ]
  },
  {
    id: 2,
    name: "Phase 2｜爆款放量與系列 IP 期",
    range: "Day 31–60",
    theme: "將驗證成功的選題系列化・強化跨平台導流與外部互推",
    color: "#426278",
    goals: [
      "啟動 4 檔固定 IP 欄目，讓受眾產生追更期待感",
      "全面跑通「1 支長片/主題 → 3 支短影音 → 2 篇圖文 → 5 則串文」產線",
      "完成至少 2–3 次同量級創作者聯名企劃，交換精準生活風格流量",
      "把高收藏貼文的關鍵詞與留言區整理成可領取的免費攻略清單"
    ]
  },
  {
    id: 3,
    name: "Phase 3｜社群沉澱與變現規模化期",
    range: "Day 61–90",
    theme: "強化鐵粉互動與信任・建立可複製商案樣板與下季藍圖",
    color: "#4E6E58",
    goals: [
      "建立高互動留言／私訊自動化或領取漏斗，沉澱忠實名單",
      "產出 3 類標準化商業合作樣板（探店/住宿實住、穿搭選品、健康飲控）",
      "整理 90 天爆款數據資產庫，完成創作者 Media Kit 更新",
      "規劃下一季（Day 91–180）的常青流量引擎與團隊人力配置"
    ]
  }
];

const DIAGNOSTIC_ITEMS = [
  { id: "d1", category: "定位與人設", text: "主頁 3 秒測試：新訪客能否一眼看懂「你是誰、分享什麼、為什麼要追蹤你」？", fix: "重寫 Bio 三行公式：精準身分＋解決的生活痛點＋代表性欄目／成果。" },
  { id: "d2", category: "定位與人設", text: "置頂貼文（IG 3 格 / Threads 置頂）是否涵蓋「1 篇爆款破圈＋1 篇自我介紹＋1 篇高收藏攻略」？", fix: "將最能代表帳號質感與專業的 3 篇內容置頂，提升主頁轉粉率。" },
  { id: "d3", category: "選題與痛點", text: "檢視過去 20 篇貼文：是不是「自嗨式紀錄（今天去了哪）」多於「受眾價值（幫你避雷/省錢/變美/省時）」？", fix: "把「我的週末探店」改寫為「台北這 3 家排隊店，只有 1 家值得再訪」。" },
  { id: "d4", category: "選題與痛點", text: "是否已盤點過去 90 天觸及最高與最低各 5 篇，找出題材、時長與開場差異？", fix: "建立 Top 5 內容特徵表（情緒詞、價位、場景、節奏），淘汰連續 3 次低於均值的題型。" },
  { id: "d5", category: "前 3 秒鉤子", text: "短影音前 3 秒留存率（3-second view rate）是否低於 50%？", fix: "刪掉「哈囉大家好」開場；改用結果先行、反差對比、數字衝擊＋大字動態字幕。" },
  { id: "d6", category: "視覺與包裝", text: "IG 版面與縮圖封面是否風格一致、文字少於 10 字、手機縮圖下仍清晰易讀？", fix: "制定 2 套固定封面模板（高對比標題＋統一暖調濾鏡），避免每張像不同帳號。" },
  { id: "d7", category: "留存與節奏", text: "Reels / Shorts 畫面是否平均每 2–3 秒有鏡頭切換、B-roll 補充、音效或字卡變化？", fix: "用 A-roll 口播＋美食/穿搭特寫 B-roll 交錯剪輯，刪除無意義停頓氣口。" },
  { id: "d8", category: "互動與 CTA", text: "每篇貼文是否有明確且低門檻的互動指令（二選一、留言領清單、標記旅伴）？", fix: "少說「喜歡請按讚」，改問「這 3 套穿搭你最想穿去哪個場合？留言 1/2/3」。" },
  { id: "d9", category: "收藏與分享", text: "圖文與影音是否包含「會想轉發給朋友或下次再去查」的具體資訊（店名/價格/地圖/公式）？", fix: "結尾補上一張「截圖總整理卡」，顯著拉升收藏率與私訊分享率。" },
  { id: "d10", category: "跨平台分發", text: "是否仍把同一支影片直接搬運，沒去掉浮水印、沒調整標題與各平台原生節奏？", fix: "使用無浮水印母帶；Threads 改寫成觀點提問，小紅書改為強攻略圖文封面。" },
  { id: "d11", category: "發布後黃金期", text: "發布後前 60 分鐘是否有積極回覆每一則留言並延伸發問、同步限動二次導流？", fix: "建立發布後 1 小時值班 SOP：用提問式回覆把留言串拉長，放大演算法推播。" },
  { id: "d12", category: "產能與節奏", text: "團隊是否缺乏固定欄目與批量拍攝日，導致靈感枯竭或斷更？", fix: "固定每週二為集中拍攝日、週四為剪輯排版日，建立 15 題備用選題池防斷更。" }
];

const WEEKLY_WORKFLOW = [
  { day: "週一", hours: "4.5h", role: "企劃 / 數據", focus: "上週數據復盤 & 選題會", tasks: "檢視 Top/Bottom 3 內容、從 Threads 高互動串挑選本週 Reels 題目、確認腳本與拍攝清單、準備道具與預約場地" },
  { day: "週二", hours: "6.0h", role: "主持人 / 攝影", focus: "批量拍攝日（Batching）", tasks: "集中拍攝 2–3 支短影音＋1 段 YT 長片素材＋輪播高解析照片；同步錄製多組不同版本的「前 3 秒 Hook」備作 A/B 測試" },
  { day: "週三", hours: "4.5h", role: "剪輯 / 設計", focus: "粗剪精剪 & 封面設計", tasks: "完成本週主打 Reels / Shorts 剪輯、配樂字幕、統一色調；產出 2 版封面做測試備選" },
  { day: "週四", hours: "4.5h", role: "社群編輯 / 設計", focus: "圖文排版 & 多平台改寫", tasks: "製作高收藏 IG 輪播圖文與小紅書攻略頁；把主打腳本改寫成 3–5 則 Threads 短文；排程週末發布內容" },
  { day: "週五", hours: "3.5h", role: "剪輯 / 社群", focus: "長片收尾 & 發布互動", tasks: "完成 YT 長片/精華上傳與縮圖優化；執行發布後 1 小時留言回覆；規劃週末限動互動投票" },
  { day: "週六", hours: "2.5h", role: "主持人 / 社群", focus: "即時素材採集 & 社群溫度", tasks: "探店／旅遊／穿搭日常限動直發、與粉絲問答互動、收集觀眾痛點與下週選題靈感" },
  { day: "週日", hours: "2.0h", role: "社群編輯", focus: "跨平台分發 & 下週預熱", tasks: "完成 TikTok / 小紅書週末高流量時段補發、整理私訊常問問題、填寫當週 KPI 與週復盤表" }
];

const REPURPOSE_MATRIX = [
  { source: "1 支 YouTube 長片（8–15 分鐘）", ig: "切出 2 支精華 Reels + 1 篇重點整理輪播", threads: "拆成 3 則金句/踩雷觀點串文引流", tiktok: "截取節奏最快的 30–45s 反差片段", xhs: "抽高光截圖製作保姆級圖文筆記" },
  { source: "1 次美食探店 / 旅遊住宿實地拍攝", ig: "1 支「值不值得去」Reels + 限動投票即時評分", threads: "當天發「真實無濾鏡短評」測共鳴", tiktok: "15–30s 視覺衝擊＋價格揭密短片", xhs: "「地址/價位/避雷時間」攻略合集頁" },
  { source: "1 篇高收藏穿搭 / 健康輪播圖文", ig: "主圖輪播衝收藏＋限動拆解單品連結", threads: "將痛點轉為提問（你也有這個困擾嗎？）", tiktok: "圖文快閃輪播或 20s 對比變裝短片", xhs: "原圖適配 3:4 比例＋強搜尋標題發布" },
  { source: "1 則 Threads 爆文串（留言 > 30）", ig: "直接擴寫成 45s 口播 Reels 講透解法", threads: "在留言區置頂補充延伸清單與 IG 連結", tiktok: "回應網友評論格式拍「解答篇」短影音", xhs: "整理「網友票選最推 Top 5」合集圖文" }
];

const DEFAULT_AB_TESTS = [
  { id: "ab1", week: "W1", topic: "台北早午餐真實避雷評比", type: "Hook 開場", variantA: "「週末跟風排了 1.5 小時，這家到底值不值？」", variantB: "「花 $1,200 吃 3 家網美早午餐，只有這 1 家我會回訪」", metric: "3 秒留存率 / 分享率", winner: "pending", note: "觀察數字金額是否比時間成本更吸睛" },
  { id: "ab2", week: "W2", topic: "梨形身材顯瘦褲型實測", type: "封面標題", variantA: "「顯瘦牛仔褲怎麼挑？3 個版型重點」", variantB: "「這 2 種褲型再貴都別買！實穿直接多 5 公斤」", metric: "封面點擊率 / 收藏率", winner: "pending", note: "測試負面避雷標題 vs 正向教學標題" },
  { id: "ab3", week: "W3", topic: "外食族超商減脂組合", type: "影片節奏", variantA: "慢節奏質感配樂＋文字說明（無口播）", variantB: "快節奏第一人稱口播＋價格/熱量彈出字卡", metric: "完播率 / 互動率", winner: "pending", note: "確認受眾偏好氛圍感還是資訊高密度" },
  { id: "ab4", week: "W4", topic: "台南兩天一夜不繞路地圖", type: "CTA 設計", variantA: "「記得收藏，下次去台南一定用得到！」", variantB: "「留言『台南』我把 Google 地圖清單傳給你」", metric: "留言數 / 收藏數", winner: "pending", note: "測試關鍵字互動是否能拉高自然推播" }
];

const HOOK_LIBRARY = [
  { id: "h1", category: "反差避雷", pillar: "food", title: "數字實測＋唯一推薦", template: "花了 [金額]，實測 [數量] 家 [品類/地區]，只有這 [1] 家真的值得二訪！", example: "花了 $1,800 實測 4 家信義區預約困難拉麵，只有這 1 家湯頭值得我再排一次！" },
  { id: "h2", category: "反差避雷", pillar: "travel", title: "勸退開頭法", template: "去 [地點] 千萬別在 [時間/方式] 去！我剛幫你踩完雷，這才是正確打開方式。", example: "去京都賞楓千萬別 9 點後才到清水寺！教你這樣排順路又少人一半。" },
  { id: "h3", category: "痛點共鳴", pillar: "style", title: "身形錯誤修正", template: "難怪你穿 [單品] 總覺得 [痛點]！只要換成這個小細節，比例直接拉長 5 公分。", example: "難怪你穿寬褲總覺得矮又胖！把腰線提高這 3 公分、鞋子換成這雙試試看。" },
  { id: "h4", category: "高收藏清單", pillar: "travel", title: "懶人包承諾", template: "直接幫你省下 [時間] 做功課！[天數] [地點] 不走回頭路攻略，最後一張直接截圖。", example: "直接幫你省下 5 小時做功課！花蓮兩天一夜海線不走回頭路，結尾附時間表。" },
  { id: "h5", category: "反常識", pillar: "wellness", title: "打破迷思", template: "以前我也以為 [常見習慣] 很健康，直到我改掉後，[具體好處] 真的差超多！", example: "以前我也以為早上空腹只喝黑咖啡很燃脂，改成這樣吃 14 天後下午不再昏睡！" },
  { id: "h6", category: "價格揭密", pillar: "style", title: "平替 vs 專櫃", template: "差了 [倍數/金額]，這兩件真的看得出來嗎？左邊 $[價格A] vs 右邊 $[價格B] 盲測！", example: "差了 6 倍價格！左邊 $590 平替 vs 右邊 $3,800 專櫃針織衫，洗三次後差超多。" },
  { id: "h7", category: "情緒故事", pillar: "wellness", title: "低潮重置", template: "如果你最近也覺得 [情緒狀態]，給自己 [時間] 做這 [數量] 件小事就夠了。", example: "如果你最近也覺得累到不想社交，週日晚上花 20 分鐘做這 3 件重置小事就好。" },
  { id: "h8", category: "時間效率", pillar: "food", title: "下班快手料理", template: "比叫外送還快！[分鐘] 內搞定 [菜色]，成本只要 $[金額]，零失敗！", example: "比叫外送還快！12 分鐘搞定奶油菇菇雞肉義大利麵，一鍋到底不用洗一堆碗。" },
  { id: "h9", category: "二選一互動", pillar: "strategy", title: "爭議提問（Threads 神器）", template: "認真問大家：關於 [生活情境]，你是 [A派] 還是 [B派]？我覺得超過一半人都選錯。", example: "認真問：跟朋友去旅遊，你是「行前把每分鐘排滿派」還是「睡到自然醒看心情派」？" },
  { id: "h10", category: "清單承諾", pillar: "food", title: "在地人私藏", template: "別再只吃觀光客排隊店了！這 [3] 家是我去 [地區] 每次都一定會報到的私藏口袋。", example: "別再只吃國華街排隊名店了！這 3 家台南朋友自己平常常去的小店，價格又佛。" },
  { id: "h11", category: "改造前後", pillar: "style", title: "Before / After", template: "同一件 [基礎單品]，我怎麼從「像睡衣」穿成「法式高級感」？差別在這 3 個步驟。", example: "同一件灰色棉質寬褲，怎麼從像倒垃圾穿成通勤高級感？全靠這 3 個配件公式。" },
  { id: "h12", category: "數據實證", pillar: "wellness", title: "挑戰結果先行", template: "連續 [天數] 天實測 [習慣]，說實話前 3 天超想放棄，但這是最後真實的改變！", example: "連續 21 天睡前 1 小時不滑手機，這是睡眠品質跟隔天精神最誠實的紀錄。" }
];

const SCRIPT_TEMPLATES = [
  {
    id: "t1",
    name: "Reels / Shorts 高留存短影音（35–55 秒）",
    tag: "衝觸及・拉完播",
    sections: [
      { time: "0–3 秒", role: "黃金鉤子", guide: "畫面＋大字幕＋口播同時拋出反差結果／數字金額／痛點，絕不寒暄。" },
      { time: "3–10 秒", role: "建立脈絡", guide: "簡短說明你為什麼實測（花多少錢、去幾家、踩過什麼雷），拉高可信度。" },
      { time: "10–40 秒", role: "高密度核心（3 點）", guide: "每點控制在 8–10 秒，至少切換 2–3 個 B-roll 鏡頭，搭配價格/優缺點標籤。" },
      { time: "40–50 秒", role: "總結與唯一推薦", guide: "給出明確立場或「截圖重點卡」，不要模稜兩可，受眾喜歡有觀點的創作者。" },
      { time: "50–55 秒", role: "互動 CTA", guide: "二選一提問或「留言關鍵字領地圖／清單」，引爆留言推播。" }
    ]
  },
  {
    id: "t2",
    name: "IG / 小紅書 8 頁高收藏輪播圖文",
    tag: "拉收藏・高長尾",
    sections: [
      { time: "P1 封面", role: "痛點＋利益大標", guide: "10 字內說清「誰＋解決什麼問題＋數字」，搭配最吸睛實拍圖。" },
      { time: "P2 破題", role: "共鳴情境圖", guide: "點出大家常犯的錯誤或選擇困難，讓人想往右滑找答案。" },
      { time: "P3–P6", role: "核心攻略（一頁一重點）", guide: "每頁留白 30%、字數 ≤ 60 字；含具體資訊（價格、交通、版型、熱量、推薦指數）。" },
      { time: "P7 避雷/總表", role: "懶人比較截圖卡", guide: "表格或清單整理全部重點，這是拉升「收藏率」與「私訊轉發」的核心頁。" },
      { time: "P8 互動頁", role: "軟性轉粉＋提問", guide: "提醒「收藏避免下次找不到」＋引導留言分享口袋名單。" }
    ]
  },
  {
    id: "t3",
    name: "Threads 破圈互動串文結構",
    tag: "低成本測題・高留言",
    sections: [
      { time: "主貼文", role: "一句強觀點／反直覺結論", guide: "2–4 行內交代完，保留討論空間或小爭議（例：價格值不值、習慣有用沒用）。" },
      { time: "第 2 樓", role: "真實經驗補充", guide: "補上自己的真實案例、花費或 3 個條列理由，增加真誠感。" },
      { time: "第 3 樓", role: "延伸資源／導流", guide: "低調附上「更詳細評比與圖片我整理在 IG／YT 置頂」，避免主貼文太像廣告。" }
    ]
  },
  {
    id: "t4",
    name: "YouTube 深度生活長片架構（8–15 分鐘）",
    tag: "建信任・接商案",
    sections: [
      { time: "0:00–0:35", role: "預告高光 + 核心承諾", guide: "剪輯 3 個最精彩畫面，說清楚看完這支影片能省下什麼時間或學到什麼。" },
      { time: "0:35–2:00", role: "企劃背景與條件", guide: "交代預算、地點、身形條件或挑戰規則，建立觀眾陪伴感。" },
      { time: "2:00–10:30", role: "分章節實測體驗", guide: "設定明確 YT 時間軸章節，加入「真實缺點」比全盤誇獎更能建立信任。" },
      { time: "10:30–12:30", role: "總評分排行榜", guide: "以回訪意願、CP 值、適合族群做星級結算。" },
      { time: "結尾 30 秒", role: "銜接下一支影片", guide: "別急著說掰掰，直接導流到相關主題影片提高連看時間。" }
    ]
  }
];

const DEFAULT_KPI = [
  { id: "k_reach",   label: "單月總觸及／觀看數", unit: "次",  baseline: 120000, d30: 200000, d60: 380000, d90: 600000, actual: 120000, desc: "含 IG / YT / TikTok / Threads 全平台曝光加總" },
  { id: "k_eng",     label: "平均貼文互動率",     unit: "%",   baseline: 2.1,    d30: 3.2,    d60: 4.0,    d90: 4.8,    actual: 2.1,    desc: "（讚＋留言＋分享＋收藏）÷ 觸及人數" },
  { id: "k_save",    label: "IG 輪播／攻略收藏率",unit: "%",   baseline: 1.8,    d30: 3.0,    d60: 4.2,    d90: 5.0,    actual: 1.8,    desc: "收藏數 ÷ 觸及人數，反映選題實用度" },
  { id: "k_hook",    label: "短影音 3 秒留存率",  unit: "%",   baseline: 42,     d30: 55,     d60: 62,     d90: 68,     actual: 42,     desc: "Reels / Shorts 前 3 秒不滑走比例" },
  { id: "k_follow",  label: "淨新增追蹤人數（累計）", unit: "人", baseline: 0,    d30: 1500,   d60: 4500,   d90: 9000,   actual: 0,      desc: "全平台 90 天內累積淨增精準粉絲" },
  { id: "k_threads", label: "Threads 單則均留言", unit: "則",  baseline: 4,      d30: 12,     d60: 20,     d90: 30,     actual: 4,      desc: "衡量觀點選題共鳴與導流池熱度" },
  { id: "k_yt",      label: "YouTube 長片均觀看", unit: "次",  baseline: 1800,   d30: 3500,   d60: 6500,   d90: 12000,  actual: 1800,   desc: "長片發布 14 天內平均自然觀看數" },
  { id: "k_biz",     label: "有效品牌洽詢／合作", unit: "件",  baseline: 1,      d30: 3,      d60: 6,      d90: 10,     actual: 1,      desc: "含餐廳、旅宿、服飾選品與健康品牌詢問" }
];

const DEFAULT_WEEKLY_REVIEWS = Array.from({ length: 13 }, (_, i) => ({
  week: i + 1,
  phase: i < 4 ? 1 : (i < 9 ? 2 : 3),
  win: "",
  issue: "",
  experiment: "",
  ownerNote: ""
}));
