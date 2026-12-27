// 完整 90 天生活風格自媒體內容排程（Day 1 – Day 90，逐日獨立企劃）
// 欄位：day, week, phase, pillar, funnel, platforms, format, title, hook, brief, cta, owner, hours, repurpose

const DEFAULT_CALENDAR = [
  // ======================== PHASE 1：診斷重塑與鉤子測試期（Day 1–30） ========================
  // Week 1：帳號全面體檢 & 首波反差測試
  {
    day: 1, week: 1, phase: 1, pillar: "strategy", funnel: "BOFU",
    platforms: ["IG", "Threads"], format: "內部體檢＋Threads 宣告",
    title: "90 天帳號升級體檢日：盤點過去 Top 5 / Bottom 5 貼文",
    hook: "「我把帳號停滯的 90 天數據全部攤開，發現我一直都在做這 3 件白工！」",
    brief: "整理過去 90 天觸及、完播、收藏、轉粉前五與後五篇；同步在 Threads 發佈誠實盤點文，向粉絲宣布接下來 90 天要挑戰升級內容品質，順勢蒐集大家最想看的主題。",
    cta: "留言告訴我：你最早是因為美食、旅遊、穿搭還是生活日常追蹤我的？",
    owner: "企劃", hours: 4.5,
    repurpose: "數據重點截圖同步 IG 限動 3 格投票，收集第一手受眾偏好。",
    deliverables: ["匯出近 90 天全平台數據", "完成 12 項診斷檢核表", "發布 Threads 共創提問串"]
  },
  {
    day: 2, week: 1, phase: 1, pillar: "strategy", funnel: "BOFU",
    platforms: ["IG", "YT", "TikTok", "XHS"], format: "品牌重塑與置頂更新",
    title: "主頁 3 秒門面重塑：Bio、頭像、精選動態與封面規範定案",
    hook: "「如果你點進一個帳號 3 秒內看不懂他能幫你什麼，你絕對不會按追蹤。」",
    brief: "統一全平台頭像、Bio 三行定位公式、IG 精選動態四大分類（美食/旅遊/穿搭/自律）與 2 套高辨識封面字體色票；安排批量拍攝前置腳本。",
    cta: "限動放前後對比圖：「新版主頁風格給幾分？A 清爽 / B 還想調整」",
    owner: "設計 / 企劃", hours: 6.0,
    repurpose: "同步更新 YT 頻道橫幅、小紅書簡介與置頂 3 篇代表作。",
    deliverables: ["定稿 2 套統一封面模板", "更新 IG / YT / Threads / XHS 簡介", "鎖定 W1–W2 拍攝場地"]
  },
  {
    day: 3, week: 1, phase: 1, pillar: "food", funnel: "TOFU",
    platforms: ["IG", "TikTok", "XHS"], format: "Reels 短影音",
    title: "花 $1,200 實測 3 家網美早午餐：到底哪一家值得排隊？",
    hook: "「週末跟風排了 1.5 小時，這 3 家網美早午餐只有 1 家我會帶朋友二訪！」",
    brief: "採「A/B 雙版 Hook」錄製測試（金錢衝擊 vs 時間成本）。每家快速展示環境、必點菜切面、真實缺點（分量/候位/噪音）與 CP 值評分。",
    cta: "你覺得早午餐超過多少錢算盤子？留言告訴我你的底線，想要清單打『早午餐』。",
    owner: "主持人 / 攝影", hours: 5.0,
    repurpose: "TikTok 上節奏緊湊 35s 版；小紅書拆成 6 頁圖文評比筆記；Threads 發最雷那家的單句短評。",
    deliverables: ["錄製 A/B 兩版開場", "剪輯完成並加價格標籤", "發布後 1 小時回覆留言"]
  },
  {
    day: 4, week: 1, phase: 1, pillar: "style", funnel: "MOFU",
    platforms: ["IG", "XHS"], format: "IG 輪播圖文（8頁）",
    title: "普通人質感穿搭 3 原則：不是買太貴，是色系與版型出問題",
    hook: "「同樣花 $2,000 買衣服，為什麼別人穿起來高級，你卻像剛睡醒？」",
    brief: "用實拍前後對比圖拆解：1. 全身不超過 3 色公式、2. 上寬下窄/上短下長比例、3. 配件材質統一（鞋包皮帶呼應），P7 放一頁式萬用色票截圖卡。",
    cta: "覺得哪一頁最打中你？先按收藏，這週末打開衣櫃直接照著配！",
    owner: "社群編輯 / 設計", hours: 4.5,
    repurpose: "小紅書 3:4 比例發布＋搜尋關鍵字標題「秋冬顯氣質配色」；Threads 摘錄 1 個迷思發短文。",
    deliverables: ["完成 8 頁排版與色卡", "確認手機縮圖字體可讀性", "同步限動導流貼文"]
  },
  {
    day: 5, week: 1, phase: 1, pillar: "wellness", funnel: "TOFU",
    platforms: ["Threads", "IG"], format: "Threads 爆款測試＋限動",
    title: "生活重置討論串：30 歲前後真正讓你變好狀態的小習慣",
    hook: "「說一個你改掉之後，精神跟膚況直接升級的微習慣（不用花大錢的那種）。」",
    brief: "先分享自己親測有效的 3 件小事（睡前手機放客廳、起床先喝 300ml 溫水、每晚 10 分鐘伸展），並以開放式提問吸引大量留言蒐集受眾痛點。",
    cta: "留言你的神級微習慣，我整理 Top 10 做成下週 Reels 實測！",
    owner: "社群編輯", hours: 2.0,
    repurpose: "高讚留言截圖做 IG 限動問答接龍，延伸成 W2 健康實測題材。",
    deliverables: ["撰寫 3 樓串文架構", "追蹤發布後 2 小時留言互動", "記錄高共鳴痛點詞"]
  },
  {
    day: 6, week: 1, phase: 1, pillar: "travel", funnel: "MOFU",
    platforms: ["YT", "IG", "TikTok"], format: "YouTube 長片＋精華",
    title: "2 天 1 夜城市輕旅行不踩雷攻略：把週末過成微型假期",
    hook: "「不想請長假又覺得快喘不過氣？照這條 48 小時路線走，交通吃住全部搞定。」",
    brief: "以第一人稱 Vlog 節奏記錄：週六上午避開人潮出發、午間在地餐館、質感住宿開箱（含缺點如隔音/插座位置）、週日咖啡散步，附上完整預算表。",
    cta: "你最喜歡旅行中哪一段？留言告訴我你下次想去哪個城市讓我先幫你踩點。",
    owner: "剪輯 / 主持人", hours: 6.5,
    repurpose: "切出 2 支 Shorts（住宿開箱反差＋必吃小店）；Threads 發「這趟最值得花的錢」。",
    deliverables: ["完成 YT 長片與時間軸章節", "製作高點擊率縮圖", "同步切出 1 支 Shorts 預熱"]
  },
  {
    day: 7, week: 1, phase: 1, pillar: "strategy", funnel: "BOFU",
    platforms: ["IG", "Threads"], format: "W1 週復盤＋下週預告",
    title: "Week 1 復盤與限動互動：公佈本週最受歡迎選題投票",
    hook: "「第一週測試結果出爐！這個小改動讓觸及比上個月平均值多了一半。」",
    brief: "團隊填寫 W1 週復盤表（3 秒留存、留言數、收藏率）；IG 限動用投票讓粉絲決定下週探店／穿搭二選一主題，養成追更感。",
    cta: "投票決定下週二我們去實測哪一家！",
    owner: "企劃 / 社群", hours: 2.0,
    repurpose: "記錄 A/B 測試 #1 初步數據，將勝出句型加入團隊 Hook 庫。",
    deliverables: ["填寫 KPI 與 W1 復盤", "更新 A/B 測試勝出結果", "確認 W2 拍攝清單"]
  },

  // Week 2：高收藏清單衝刺 & Threads 選題驗證
  {
    day: 8, week: 2, phase: 1, pillar: "food", funnel: "MOFU",
    platforms: ["IG", "XHS"], format: "IG 輪播圖文（8頁）",
    title: "下班 15 分鐘零失敗一鍋到底料理：3 道比外送省一半食譜",
    hook: "「外送等 40 分鐘還花 $280？這 3 道我一週煮兩次，洗碗不到 2 分鐘！」",
    brief: "嚴選超商／全聯輕鬆買到的食材，每道列出：食材成本、步驟（3 步內）、熱量區間與保存方式。P7 整理採買清單方便截圖去超市。",
    cta: "你下班最常煮哪一道？收藏起來這週挑一天不用叫外送！",
    owner: "企劃 / 攝影", hours: 4.5,
    repurpose: "小紅書發圖文食譜合集；同步拍下備料過程留作 Day 10 短影音 B-roll。",
    deliverables: ["試做並拍攝 3 道料理步驟圖", "設計一頁式採買清單卡", "核對成本與熱量數字"]
  },
  {
    day: 9, week: 2, phase: 1, pillar: "travel", funnel: "TOFU",
    platforms: ["IG", "TikTok", "YT"], format: "Reels / Shorts 短影音",
    title: "挑飯店千萬別只看官網照！訂房前一定要檢查的 3 個魔鬼細節",
    hook: "「花了 $5,000 住到雷房？這 3 個訂房網不會告訴你的細節一定要先看評論區！」",
    brief: "快速示範實住經驗踩過的坑：1. 浴室乾濕分離與排水、2. 床頭插座與遮光簾、3. 鄰街低樓層噪音；用實拍畫面對比超有說服力。",
    cta: "你住飯店最不能忍受哪一點？留言告訴我幫大家避雷！",
    owner: "主持人 / 剪輯", hours: 5.0,
    repurpose: "Threads 延續話題問「住過最崩潰的飯店經驗是什麼？」；小紅書做檢核表圖卡。",
    deliverables: ["準備 3 個真實踩雷對比畫面", "壓縮節奏至 40–48 秒", "發布後互動回覆留言"]
  },
  {
    day: 10, week: 2, phase: 1, pillar: "style", funnel: "TOFU",
    platforms: ["IG", "TikTok", "XHS"], format: "Reels 短影音",
    title: "一衣多穿挑戰：同一件白襯衫穿出 4 種不無聊生活場合",
    hook: "「誰說白襯衫只像上班族？換這 3 個搭法，從咖啡廳到約會直接切換氣場！」",
    brief: "利用快速轉場剪輯展示 4 套造型：1. 通勤俐落、2. 週末披肩休閒、3. 層次感疊穿、4. 晚宴優雅；加上平替單品來源字卡。",
    cta: "留言 1、2、3、4 票選你最愛哪一套！最多人投的我拍細節解析。",
    owner: "主持人 / 攝影", hours: 5.0,
    repurpose: "拆成 4 張高清單套照發小紅書圖文；Threads 分享「最容易買錯的白襯衫版型」。",
    deliverables: ["完成 4 套服裝搭配與轉場拍攝", "加入音樂卡點剪輯", "整理單品版型備註"]
  },
  {
    day: 11, week: 2, phase: 1, pillar: "wellness", funnel: "MOFU",
    platforms: ["IG", "XHS"], format: "IG 輪播圖文（7頁）",
    title: "外食族超商減脂攻略：早午晚餐這樣搭，吃飽也不超過 1,500 卡",
    hook: "「外食族不是瘦不下來，是你挑錯了以為很健康其實超肥的『偽減脂餐』！」",
    brief: "用實拍商品列出 3 組超商真實組合＋價格＋蛋白質含量，並特別提醒 3 個地雷區（沙拉醬、果蔬汁、調味御飯糰）。",
    cta: "這幾樣你最常拿哪個？先收藏，明天中午直接進超商照著拿！",
    owner: "企劃 / 設計", hours: 4.0,
    repurpose: "Threads 發「你以為很健康但熱量超高的食物有哪些？」引爆討論。",
    deliverables: ["拍攝超商商品實物照", "製作營養標示對比圖", "完成小紅書 3:4 封面"]
  },
  {
    day: 12, week: 2, phase: 1, pillar: "food", funnel: "TOFU",
    platforms: ["Threads", "IG"], format: "Threads 觀點串＋Reels 預告",
    title: "咖啡廳真實痛點評比：不限時、有插座、咖啡真的好喝的選擇邏輯",
    hook: "「現在台北一杯拿鐵 $200 起跳，但我真的只在乎這 3 件事（第一點超關鍵）。」",
    brief: "整理工作者／週末讀書族群找咖啡廳的真實痛點，引發留言交換口袋名單，為下階段製作「網友推薦咖啡廳實測」埋梗。",
    cta: "留下你私藏的一間不限時愛店＋區域，我挑 3 間實際去開箱！",
    owner: "社群編輯", hours: 2.5,
    repurpose: "把留言區整理成 Google 地圖清單，留作 Phase 2 留言領取誘餌。",
    deliverables: ["發布觀點串文", "彙整網友推薦店名清單", "限動同步募集"]
  },
  {
    day: 13, week: 2, phase: 1, pillar: "travel", funnel: "BOFU",
    platforms: ["YT", "IG"], format: "YouTube 長片（10分鐘）",
    title: "一個人獨旅好不好玩？真實花費公開＋給第一次獨旅者的安全清單",
    hook: "「很多人想獨旅卻卡在『一個人吃飯好尷尬』，其實試過一次就回不去了。」",
    brief: "結合真實獨旅畫面與談心式口播：完整公開交通住宿餐飲花費、適合獨旅的咖啡廳／飯店挑選原則、拍照腳架與安全備品。",
    cta: "你有過一個人旅行的經驗嗎？留言分享你最推薦的獨旅城市！",
    owner: "主持人 / 剪輯", hours: 6.0,
    repurpose: "切出 1 支 Shorts 講「獨旅拍照不求人 3 招」；IG 輪播做「獨旅必帶清單」。",
    deliverables: ["剪輯長片並加入花費小卡", "製作溫暖質感縮圖", "安排社群導流"]
  },
  {
    day: 14, week: 2, phase: 1, pillar: "strategy", funnel: "BOFU",
    platforms: ["IG", "Threads"], format: "W2 週復盤",
    title: "Week 2 復盤：盤點高收藏內容共同公式與選題池擴充",
    hook: "「連發 14 天後發現：『省時＋省錢＋真實缺點』這組公式的收藏率高出 2.4 倍！」",
    brief: "檢視 W2 各平台數據，淘汰觸及低於基準 50% 的表現方式，並將 Threads 蒐集到的網友咖啡廳與穿搭問題補進 W3–W4 腳本。",
    cta: "限動 Q&A：「最近生活裡最讓你選擇困難的一件事是什麼？」",
    owner: "企劃", hours: 2.0,
    repurpose: "將 W2 實測數據記入 KPI 頁與 A/B 測試表。",
    deliverables: ["完成 W2 KPI 更新", "擴充 10 個備用選題", "鎖定下週批量拍攝檔期"]
  },

  // Week 3：身形痛點改造 & 反常識實測
  {
    day: 15, week: 3, phase: 1, pillar: "style", funnel: "TOFU",
    platforms: ["IG", "TikTok", "XHS"], format: "Reels / Shorts 短影音",
    title: "別再買顯胖褲型了！3 種寬褲版型實穿對比，直接少 5 公斤視覺感",
    hook: "「這 2 種褲型再貴都別買！同樣體重，實穿對比直接差一個尺碼。」",
    brief: "執行 A/B 測試 #2（負面避雷標題 vs 正向教學標題）。用同身高體重實拍側面、背面、坐下後的修飾效果，直接指出臀圍與襠長陷阱。",
    cta: "你最常踩雷哪種褲子？打『褲型』我把挑選數字標準傳給你！",
    owner: "主持人 / 攝影", hours: 5.0,
    repurpose: "小紅書發高清多角度對比圖；IG 限動開問答回答不同身形問題。",
    deliverables: ["拍攝正側背面真實對比", "製作左右分屏比較動畫", "A/B 測試封面準備"]
  },
  {
    day: 16, week: 3, phase: 1, pillar: "food", funnel: "TOFU",
    platforms: ["IG", "TikTok", "XHS"], format: "Reels 短影音",
    title: "挑戰 $500 吃爆夜市／老街：在地人帶路 5 攤真實排雷",
    hook: "「只帶 $500 現金進這條街，到底能吃飽還是被觀光價嚇到？實測給你看！」",
    brief: "高節奏街景＋錢包餘額倒數條（$500 → $380 → $260...），每攤 6 秒內給口感與值得程度（推／普通／跳過）。",
    cta: "你覺得這條街哪一攤才是真霸主？留言推坑我下次再去吃爆！",
    owner: "主持人 / 攝影", hours: 5.5,
    repurpose: "剪出 TikTok 快節奏版；Threads 發「哪樣小吃漲價到你買不下去？」",
    deliverables: ["街拍收音與環境 B-roll", "加上動態餘額扣除字卡", "整理 5 攤營業時間地圖"]
  },
  {
    day: 17, week: 3, phase: 1, pillar: "wellness", funnel: "TOFU",
    platforms: ["IG", "TikTok", "YT"], format: "Reels / Shorts 短影音",
    title: "睡前 8 分鐘舒緩伸展：久坐上班族肩頸放鬆跟練版",
    hook: "「每天看電腦超過 8 小時、肩頸硬到像石頭？不用瑜珈墊，睡前在床上做這 4 招。」",
    brief: "執行 A/B 測試 #3（高密度口播 vs 慢節奏氛圍配樂）。搭配計時器進度條，讓觀眾可以直接跟著做並高頻重播。",
    cta: "存起來今天睡前做一遍，做完覺得鬆超多的回來留言 +1！",
    owner: "主持人 / 剪輯", hours: 4.5,
    repurpose: "小紅書發 4 招分解動作圖文；YT Shorts 上直式跟練版。",
    deliverables: ["設計動作計時進度條", "確認拍攝角度清晰可見", "加入舒緩背景音樂"]
  },
  {
    day: 18, week: 3, phase: 1, pillar: "travel", funnel: "MOFU",
    platforms: ["IG", "XHS"], format: "IG 輪播圖文（8頁）",
    title: "行李打包極簡攻略：4 天 3 夜只帶登機箱的 10 件神物清單",
    hook: "「每次出國都拖大箱結果一半沒穿到？我靠這套膠囊行李法，省下托運費又超輕鬆。」",
    brief: "實際攤平拍照（Flat Lay），示範衣服色系搭配、分裝瓶尺寸、折疊收納技巧、3C 充電包與飛機過夜必備品。",
    cta: "你出門一定會帶但別人常忘記的一樣東西是什麼？收藏下次出國用！",
    owner: "設計 / 社群", hours: 4.0,
    repurpose: "小紅書做「出發前核對清單」圖片；Threads 發「出國必帶卻超後悔沒帶的東西」。",
    deliverables: ["拍攝俯拍行李陳列圖", "整理成打勾清單版型", "確認文字留白比例"]
  },
  {
    day: 19, week: 3, phase: 1, pillar: "style", funnel: "BOFU",
    platforms: ["Threads", "IG"], format: "Threads 實測串＋限動",
    title: "平替 vs 專櫃真實盲測：這 3 樣生活好物根本不用花大錢",
    hook: "「差了 5 倍價格的吹風機／香氛／針織衫，說實話盲測完結果讓我自己都驚呆。」",
    brief: "真實點評哪些「值得投資貴的」、哪些「買平價就好」，展現客觀不盲推的信任感，順便為未來商業合作立下誠實口碑。",
    cta: "你買過最後悔的高價單品是什麼？留言幫大家滅火！",
    owner: "社群編輯", hours: 2.5,
    repurpose: "將討論最熱烈的品類排入 W5 YT 長片深度評比。",
    deliverables: ["收集 3 組價差對比產品", "發布 Threads 真實評比", "整理網友踩雷回饋"]
  },
  {
    day: 20, week: 3, phase: 1, pillar: "food", funnel: "BOFU",
    platforms: ["YT", "IG"], format: "YouTube 長片（12分鐘）",
    title: "跟著我的味蕾吃一天：台北 4 家在地老字號＋隱藏甜點散步",
    hook: "「不看 IG 打卡榜，如果只能帶外地朋友在台北吃一天，這條路線絕對不丟臉。」",
    brief: "早餐 → 午餐 → 下午茶咖啡 → 晚餐散步完整紀錄，加入店家故事、候位攻略與交通方式，展現團隊高質感剪輯與腳本實力。",
    cta: "如果你是地主，你的口袋名單會把哪一站換掉？留言推薦我！",
    owner: "剪輯 / 主持人", hours: 6.5,
    repurpose: "切出 2 支 Shorts；IG 輪播做「一日吃喝地圖」攻略。",
    deliverables: ["完成 4 店實拍與故事旁白", "YT 時間軸＋Google 地圖整理", "縮圖 A/B 測試設定"]
  },
  {
    day: 21, week: 3, phase: 1, pillar: "strategy", funnel: "BOFU",
    platforms: ["IG", "Threads"], format: "W3 週復盤",
    title: "Week 3 復盤：檢視互動率曲線與粉絲輪廓變化",
    hook: "「測試到第 3 週，哪些選題真的吸引到精準新粉，而不是只有路過讚？」",
    brief: "對比 W1–W3 的非粉絲觸及佔比、3 秒留存率與主頁轉粉率，找出最值得放大的 2 條高潛力欄目雛形。",
    cta: "內部檢核：確定 W4 二創翻拍名單。",
    owner: "企劃", hours: 2.0,
    repurpose: "記錄 A/B 測試 #2 與 #3 結論。",
    deliverables: ["填寫 W3 復盤紀錄", "更新主頁轉粉率數據", "列出 2 條爆款原型"]
  },

  // Week 4：爆款原型二創驗證 & 粉絲共創
  {
    day: 22, week: 4, phase: 1, pillar: "food", funnel: "TOFU",
    platforms: ["IG", "TikTok", "XHS"], format: "Reels 短影音（二創放大）",
    title: "【網友點名實測】大家推薦的 3 間不限時咖啡廳，真的值得待整天嗎？",
    hook: "「上次 Threads 大家狂推這 3 間咖啡廳，我真的背電腦坐了 6 小時幫你打分數！」",
    brief: "兌現 Day 12 的承諾！用「網友點名」開場自帶社群認同感，實測：插座數量、Wifi 速度、飲品水準、冷氣與座位舒適度。",
    cta: "你的工作愛店沒上榜？留言區繼續提名，下集馬上安排！",
    owner: "主持人 / 攝影", hours: 5.0,
    repurpose: "小紅書發評分表；留言區標記原本推薦的網友創造驚喜感。",
    deliverables: ["實測 3 間咖啡廳網速與插座", "完成評分卡畫面剪輯", "回覆並 tag 原推薦網友"]
  },
  {
    day: 23, week: 4, phase: 1, pillar: "travel", funnel: "MOFU",
    platforms: ["IG", "XHS"], format: "IG 輪播圖文（9頁）",
    title: "台南／台中兩天一夜不繞路地圖：把吃住景點排成最順路線（附連結）",
    hook: "「週末小旅行別再把時間浪費在等車跟繞路！直接照這張地圖玩 48 小時。」",
    brief: "執行 A/B 測試 #4（關鍵字留言領取 vs 單純收藏指令）。整理交通距離、建議停留時間、雨天備案與預估花費。",
    cta: "留言『地圖』我把整理好的 Google 地圖清單直接私訊傳給你！",
    owner: "企劃 / 設計", hours: 4.5,
    repurpose: "整理可重複發送的地圖連結模板；Threads 分享一個「去南部必注意的交通眉角」。",
    deliverables: ["建立 Google Maps 共享清單", "製作視覺路線圖 P2–P8", "設定私訊快速回覆訊息"]
  },
  {
    day: 24, week: 4, phase: 1, pillar: "wellness", funnel: "TOFU",
    platforms: ["IG", "TikTok"], format: "Reels 短影音",
    title: "晨間 20 分鐘不趕場儀式：改掉這 3 個動作，整天專注力翻倍",
    hook: "「你每天一起床就狂滑手機 15 分鐘嗎？這就是為什麼你上午總是腦袋當機！」",
    brief: "極具質感的晨間光影 B-roll（拉窗簾、溫水、手沖咖啡、寫 3 件今日重點），搭配溫柔堅定的聲音敘述，創造高嚮往生活感。",
    cta: "你早起第一件事通常是什麼？誠實留言，明天一起挑戰晚 10 分鐘再看手機！",
    owner: "主持人 / 剪輯", hours: 4.5,
    repurpose: "TikTok 上純音樂文字治癒版；IG 限動發晨間打卡貼紙。",
    deliverables: ["晨光時段拍攝質感 B-roll", "配音錄製與環境音層次", "測試不同封面配色"]
  },
  {
    day: 25, week: 4, phase: 1, pillar: "style", funnel: "MOFU",
    platforms: ["IG", "XHS"], format: "IG 輪播圖文（7頁）",
    title: "包包裡的質感日常好物：7 樣用了半年真的離不開的小東西",
    hook: "「不是業配！這 7 樣每天跟在我包裡的小物，每樣都把生活質感拉高一個檔次。」",
    brief: "從護手霜、香氛噴霧、輕量折傘、行動電源到眼藥水／薄荷棒，真實拍出「用空／有使用痕跡」增加可信度。",
    cta: "你包包裡最不能沒有的一樣東西是什麼？留言交換好物清單！",
    owner: "攝影 / 社群", hours: 3.5,
    repurpose: "Threads 發「最近買過最不後悔 $500 內小物」；小紅書翻包記標題發布。",
    deliverables: ["拍攝日常使用痕跡特寫", "標注購入管道與價位區間", "避免誇大療效用語"]
  },
  {
    day: 26, week: 4, phase: 1, pillar: "wellness", funnel: "BOFU",
    platforms: ["Threads", "IG"], format: "Threads 深度對話串",
    title: "說實話時間：經營自媒體＋追求自律，我其實也很常偷懶崩潰",
    hook: "「社群上大家每天都像早上 6 點起床喝綠拿鐵，但我昨晚還是追劇到兩點吃鹽酥雞。」",
    brief: "在大量高密度攻略後穿插一篇「真誠反完美」內容，拉近與粉絲的距離、鞏固人設溫度，避免帳號過度工具化。",
    cta: "你最近有什麼「明知道該做但真的不想做」的事嗎？留言區一起取暖。",
    owner: "主持人", hours: 2.0,
    repurpose: "挑出溫暖互動轉發 IG 限動，強化鐵粉凝聚力。",
    deliverables: ["撰寫真誠第一人稱文字", "當晚即時互動回覆"]
  },
  {
    day: 27, week: 4, phase: 1, pillar: "style", funnel: "BOFU",
    platforms: ["YT", "IG"], format: "YouTube 長片（11分鐘）",
    title: "換季斷捨離＋衣櫃整理實錄：留下 25 件就能搭出整季不重複造型",
    hook: "「衣櫃爆滿卻每天覺得沒衣服穿？今天帶你用『3 個淘汰問題』直接清出半櫃空間。」",
    brief: "以實際整理過程展示前後差異、淘汰標準（一年沒穿/不合身/難搭），最後選出 5 件年度核心投資單品。",
    cta: "留言分享你衣櫃裡最捨不得丟但其實沒穿過的那件衣服！",
    owner: "剪輯 / 主持人", hours: 6.0,
    repurpose: "剪出 1 支「3 個淘汰標準」Shorts；IG 發斷捨離 Before/After 圖卡。",
    deliverables: ["完成整理前後對比拍攝", "整理 25 件膠囊清單", "製作 YT 封面文字"]
  },
  {
    day: 28, week: 4, phase: 1, pillar: "food", funnel: "MOFU",
    platforms: ["IG", "XHS", "TikTok"], format: "Reels 短影音",
    title: "把剩菜變高級料理！週末冰箱清倉 3 道療癒早午餐",
    hook: "「冰箱裡只剩半顆高麗菜、兩顆蛋跟吐司？10 分鐘變成咖啡廳賣 $260 的早午餐！」",
    brief: "展示普通食材透過擺盤、溫熱光線、起司牽絲與餐具搭配的魔法，降低料理門檻又維持生活美學。",
    cta: "你的冰箱清倉神菜是什麼？收藏起來週末早上試做看看！",
    owner: "主持人 / 攝影", hours: 4.5,
    repurpose: "小紅書發食譜步驟；限動放料理成品食譜卡。",
    deliverables: ["拍攝 ASMR 切菜煎蛋收音", "調色突出溫潤食物光澤", "確認食材比例正確"]
  },
  {
    day: 29, week: 5, phase: 1, pillar: "strategy", funnel: "BOFU",
    platforms: ["IG", "Threads"], format: "Phase 1 總復盤（內部＋公開）",
    title: "Phase 1 結案日：30 天數據總檢討與 4 檔固定 IP 欄目拍板",
    hook: "「重塑帳號滿 30 天！最讓我意外的是這 2 件事徹底翻轉了互動率。」",
    brief: "內部徹底檢視 30 天 KPI 達成率、所有 A/B 測試贏家；拍板 Phase 2 四檔固定 IP 欄目（例如：#實測不踩雷、#48小時微旅行、#一衣多穿公式、#21天輕自律），並可發一則誠實成長分享。",
    cta: "接下來 30 天我們會正式推出 4 個固定系列，你最期待哪一個？",
    owner: "企劃 / 全團隊", hours: 4.0,
    repurpose: "彙整成內部 PDF／看板備份，更新團隊 SOP 並匯出 JSON 備份。",
    deliverables: ["完成 Day 30 KPI 檢核", "定案 4 檔 IP 固定欄目名稱", "備份第一階段看板 JSON"]
  },
  {
    day: 30, week: 5, phase: 1, pillar: "strategy", funnel: "BOFU",
    platforms: ["IG", "Threads", "YT"], format: "預熱與批量準備日",
    title: "Phase 2 啟動前日：更新封面品牌識別、盤點合作名單與選題庫",
    hook: "「明天開始進入第 2 階段！把過去 30 天驗證有用的模板直接放量！」",
    brief: "整理 Phase 1 表現最佳的 5 篇貼文結構，完成 Phase 2 首週（W5）所有腳本定稿；同時列出 10 位同量級生活風格創作者，發出 3–5 則真誠聯名合作邀約。",
    cta: "限動預告新系列封面與每週固定更新時間表。",
    owner: "企劃 / 社群", hours: 4.5,
    repurpose: "建立團隊聯名名單與標準合作信模板。",
    deliverables: ["完成 W5 全部腳本與道具", "整理 10 位潛在聯名創作者", "公開每週固定更新行事曆"]
  },

  // ======================== PHASE 2：爆款放量與系列 IP 期（Day 31–60） ========================
  // Week 5：4 檔 IP 正式開播
  {
    day: 31, week: 5, phase: 2, pillar: "food", funnel: "TOFU",
    platforms: ["IG", "TikTok", "XHS"], format: "IP 首發 Reels",
    title: "【實測不踩雷 EP.1】排隊 1 小時名店 vs 在地巷口老店：盲測價格差 3 倍",
    hook: "「同一個品項差了 3 倍價錢，蒙眼吃下去真的吃得出差別嗎？」",
    brief: "以固定 IP 片頭＋評分卡開啟新系列！邀請團隊夥伴或朋友一起盲測增加笑點與真實反應，大幅提升完播與轉發率。",
    cta: "你願意為了網美裝潢多付 2 倍餐費嗎？投票 1 願意 / 2 好吃最重要！",
    owner: "主持人 / 攝影", hours: 5.5,
    repurpose: "TikTok 上精華盲測懸念版；Threads 發「盲測最好笑幕後花絮」。",
    deliverables: ["設計 IP 專屬片頭動畫", "完成盲測收音與反應剪輯", "統一封面系列編號 EP.1"]
  },
  {
    day: 32, week: 5, phase: 2, pillar: "style", funnel: "MOFU",
    platforms: ["IG", "XHS"], format: "IP 首發輪播圖文",
    title: "【一衣多穿公式 EP.1】西裝外套的 5 種解鎖穿法：從面試到週末早午餐",
    hook: "「買了西裝外套只敢搭黑褲？其實換掉內搭跟鞋子，一週穿 5 天沒人發現！」",
    brief: "建立高收藏固定版型：P1 標明系列 EP.1、P2 挑選西外 3 原則（肩線/長度/面料）、P3–P7 五套不同場合搭配＋比例公式。",
    cta: "這 5 套哪一套最像你平常的風格？留言編號＋收藏備用！",
    owner: "設計 / 社群", hours: 4.5,
    repurpose: "小紅書發布「通勤微正式穿搭」關鍵字筆記；限動開單品問答。",
    deliverables: ["拍攝 5 套完整實穿圖", "套用系列封面編號 EP.1", "整理平價與進階購買建議"]
  },
  {
    day: 33, week: 5, phase: 2, pillar: "wellness", funnel: "TOFU",
    platforms: ["IG", "Threads", "TikTok"], format: "IP 啟動 Reels＋打卡",
    title: "【21天輕自律 EP.1】每天 10 分鐘核心＋飯後散步：公開真實初始狀態",
    hook: "「不想再喊口號了！從今天起用 21 天實測最不痛苦的『輕自律』，歡迎一起監督！」",
    brief: "用陪伴型挑戰製造連續追更動機！設計可截圖的 21 天打卡表放限動，邀請粉絲 tag 帳號一起參與，拉升 UGC 擴散。",
    cta: "想跟這波的留言『+1』，我把 21 天打卡表截圖放在限動精選！",
    owner: "主持人 / 社群", hours: 4.0,
    repurpose: "Threads 同步開「21 天輕自律蓋樓串」，每天晚上記錄一句進度。",
    deliverables: ["製作可分享版 21 天打卡表", "建立 IG 精選動態專區", "發布 EP.1 啟動宣言"]
  },
  {
    day: 34, week: 5, phase: 2, pillar: "travel", funnel: "MOFU",
    platforms: ["YT", "IG", "XHS"], format: "IP 首發 YT 長片",
    title: "【48小時微旅行 EP.1】嘉義慢旅行完全指南：火雞肉飯 PK＋質感老屋民宿",
    hook: "「不用開車也能玩超順！48 小時吃遍嘉義 6 家在地名店＋住進不想退房的老屋！」",
    brief: "建立旅遊長片旗艦樣板：完整行程節奏、步行／公車攻略、飯店細節實拍、在地人私房豆花咖啡與總花費公開。",
    cta: "你心中嘉義最強雞肉飯是哪一家？留言區和平討論，下回幫你吃！",
    owner: "剪輯 / 主持人", hours: 7.0,
    repurpose: "切出 2 支 Shorts（老屋民宿開箱＋3 家肉飯快評）；IG 輪播「嘉義免開車路線」。",
    deliverables: ["完成 12 分鐘旗艦剪輯", "整理完整花費與車次時間表", "準備 2 支衍伸短影音"]
  },
  {
    day: 35, week: 5, phase: 2, pillar: "food", funnel: "TOFU",
    platforms: ["Threads", "IG"], format: "Threads 互動串文",
    title: "餐廳訂位地雷大調查：最讓你一秒火大轉身離開的 3 個行為",
    hook: "「上個月遇到一間態度超雷的熱門店，認真想問大家：餐廳哪一點最踩你底線？」",
    brief: "討論型生活議題最容易在 Threads 破萬瀏覽，藉此拉高帳號自然活躍度與新訪客點擊主頁。",
    cta: "分享一個你遇過最傻眼的用餐經驗，或是值得狂推的神級服務！",
    owner: "社群編輯", hours: 2.0,
    repurpose: "整理高共鳴回覆做成 IG 限動梗圖互動。",
    deliverables: ["發布短串文", "積極回覆留言帶動討論"]
  },
  {
    day: 36, week: 5, phase: 2, pillar: "style", funnel: "TOFU",
    platforms: ["IG", "TikTok"], format: "Reels 短影音",
    title: "鞋子決定整體質感！4 種最百搭鞋款配褲公式一次看懂",
    hook: "「同一條褲子，換對鞋子比例直接好兩倍！難怪你總覺得穿搭少了點什麼。」",
    brief: "用下身局部特寫快剪：樂福鞋／小白鞋／瑪莉珍／短靴 分別適合的褲長與露腳踝比例，資訊密度高、完播率強。",
    cta: "留言告訴我你鞋櫃裡最常穿的那一雙！",
    owner: "主持人 / 剪輯", hours: 4.5,
    repurpose: "小紅書發四宮格對比圖；Threads 問「大家最怕哪種磨腳鞋」。",
    deliverables: ["拍攝統一機位下身對比", "標明褲長公分建議", "測試封面視覺焦點"]
  },
  {
    day: 37, week: 5, phase: 2, pillar: "strategy", funnel: "BOFU",
    platforms: ["IG", "Threads"], format: "W5 復盤＋聯名確認",
    title: "Week 5 復盤：IP 系列首發成效追蹤 & 敲定首場聯名企劃",
    hook: "「4 個固定系列全數開播！受眾對『系列編號 EP.1』的回訪明顯提升了。」",
    brief: "檢視 4 檔 IP 的初始互動與收藏表現，與同意合作的創作者對焦拍攝題材、腳本分工與互相標記導流方式。",
    cta: "限動悄悄預告：「下週會有超強來賓一起拍實測企劃！」",
    owner: "企劃", hours: 2.5,
    repurpose: "更新聯名執行排程進度。",
    deliverables: ["完成 W5 KPI 與復盤", "敲定聯名拍攝時間與腳本"]
  },

  // Week 6：聯名互推 & 高收藏攻略矩陣
  {
    day: 38, week: 6, phase: 2, pillar: "food", funnel: "TOFU",
    platforms: ["IG", "TikTok", "XHS"], format: "【實測不踩雷 EP.2】Reels",
    title: "超市／好市多必回購 Top 5 vs 一次就後悔的雷品清單",
    hook: "「逛好市多別再盲買一大袋放到過期！這 3 樣我無限回購，但最後那樣真的母湯。」",
    brief: "以實際結帳收據開場增加真實度，搭配料理／試吃特寫、單價換算與保存期限提醒，極度符合大眾轉發給家人朋友的需求。",
    cta: "你家去好市多必拿什麼？留言推薦，下集直接買來實測！",
    owner: "主持人 / 攝影", hours: 5.0,
    repurpose: "小紅書發高清好物避雷紅黑榜；Threads 發單一最雷品項吐槽。",
    deliverables: ["採買商品與拍攝試吃反應", "換算每份單價標籤", "上架前核對商品正確名稱"]
  },
  {
    day: 39, week: 6, phase: 2, pillar: "wellness", funnel: "MOFU",
    platforms: ["IG", "XHS"], format: "【21天輕自律 EP.2】輪播圖文",
    title: "自律第 7 天真實卡關紀錄：外食聚餐、想吃甜點怎麼辦？",
    hook: "「減脂／自律最容易失敗不是因為懶，而是你把『吃一頓大餐』當成全盤破功！」",
    brief: "公開「80/20 彈性法則」與聚餐隔天補救菜單（多水、高蛋白、清淡蔬菜、散步 20 分鐘），給足情緒價值與實用解法。",
    cta: "轉發給最近一直說『明天再減肥』的朋友，這週一起不焦慮地自律！",
    owner: "社群 / 設計", hours: 4.0,
    repurpose: "Threads 分享「聚餐後千萬別做的 2 件傻事」。",
    deliverables: ["製作彈性法則視覺圖", "更新 21 天打卡限動進度"]
  },
  {
    day: 40, week: 6, phase: 2, pillar: "travel", funnel: "TOFU",
    platforms: ["IG", "YT", "TikTok"], format: "Reels / Shorts 短影音",
    title: "免費但超好拍！城市裡 3 個只有在地人知道的日落散步秘境",
    hook: "「不想人擠人又想拍出像出國的夕陽大片？這 3 個免門票角落直接收藏！」",
    brief: "黃金時刻（Sunset）實拍空鏡＋交通站點與最佳抵達時間（日落前 40 分鐘），視覺衝擊強、收藏率極高。",
    cta: "留言『夕陽』我把精確定位點跟拍攝角度筆記傳給你！",
    owner: "攝影 / 剪輯", hours: 5.0,
    repurpose: "高畫質靜圖同步小紅書與 IG 限動桌布福利。",
    deliverables: ["掌握日落光線時段實拍", "調色呈現暖金電影感", "準備定位資訊私訊模板"]
  },
  {
    day: 41, week: 6, phase: 2, pillar: "style", funnel: "TOFU",
    platforms: ["IG", "TikTok", "YT"], format: "聯名企劃 Reels（Collab 貼文）",
    title: "【創作者聯名】同一件單品！兩種完全不同身高／風格互搭挑戰",
    hook: "「158cm vs 170cm 穿同一件洋裝，到底誰更適合？直接互換穿搭實測！」",
    brief: "使用 IG Collab 共創發布功能，一次性觸及雙方粉絲池！重點展示身材比例修飾技巧與朋友間的自然互動火花。",
    cta: "你更喜歡左邊風格還是右邊風格？順手追蹤我們兩個看下半集！",
    owner: "主持人 / 攝影", hours: 6.0,
    repurpose: "另一位創作者同步發 YT Shorts；Threads 互相轉推幕後花絮。",
    deliverables: ["確認 IG Collab 邀請設定", "雙方同步發布後前 1 小時互評", "交換互導連結"]
  },
  {
    day: 42, week: 6, phase: 2, pillar: "food", funnel: "MOFU",
    platforms: ["IG", "XHS"], format: "IG 輪播圖文（8頁）",
    title: "送禮不踩雷清單：5 款 $500–$1,500 有面子又好吃的質感伴手禮",
    hook: "「拜訪長輩、朋友生日或聚會帶什麼？這 5 盒我送過十幾次，零負評！」",
    brief: "區分族群（長輩／甜點控／不吃甜／職場同事），每款附上保存期限、購買管道、價格與包裝實拍。",
    cta: "先存起來！下次要買禮物再也不用站在百貨公司地下街發呆半小時。",
    owner: "設計 / 社群", hours: 4.0,
    repurpose: "Threads 發「你收過最讓你驚喜的伴手禮是什麼？」",
    deliverables: ["拍攝外盒與內容物特寫", "分類整理對象與預算表"]
  },
  {
    day: 43, week: 6, phase: 2, pillar: "travel", funnel: "BOFU",
    platforms: ["YT", "IG"], format: "YouTube 長片（13分鐘）",
    title: "【48小時微旅行 EP.2】宜蘭溫泉放空提案：不跑打卡點也能充飽電的慢活飯店",
    hook: "「如果這週末只想關掉通知好好睡一覺，我找到一間可以發呆一整天的秘密住宿。」",
    brief: "展現高質感旅宿敘事力（作為未來旅宿業配談價代表作！）：從房間光影、早餐細節、周邊安靜咖啡廳到真實缺點都完整記錄。",
    cta: "你最需要哪一種充電旅行？A 狂吃狂逛 / B 躺飯店發呆。留言告訴我！",
    owner: "剪輯 / 主持人", hours: 6.5,
    repurpose: "剪出 1 支飯店開箱 Shorts；IG 輪播「質感民宿拍照 5 個機位」。",
    deliverables: ["強化旅宿畫面穩定度與調色", "附上訂房建議與交通資訊", "加入未來商案展示清單"]
  },
  {
    day: 44, week: 6, phase: 2, pillar: "strategy", funnel: "BOFU",
    platforms: ["IG", "Threads"], format: "W6 週復盤",
    title: "Week 6 復盤：評估聯名導流轉粉效果與精準受眾留存",
    hook: "「首次 Collab 聯名帶進了多少新粉？看看這組數據就知道值不值得每兩週做一次！」",
    brief: "分析聯名貼文的新增追蹤數、非粉觸及比例與雙方受眾重合度，優化下一位聯名對象挑選標準。",
    cta: "限動感謝新朋友加入，並置頂「新朋友必看 3 篇懶人包」。",
    owner: "企劃", hours: 2.0,
    repurpose: "將聯名成效數據記入團隊合作案例簡報。",
    deliverables: ["完成 W6 KPI 紀錄", "整理聯名導流轉粉率", "鎖定 W7 拍攝行程"]
  },

  // Week 7：搜尋型常青內容 & 深度評論
  {
    day: 45, week: 7, phase: 2, pillar: "food", funnel: "MOFU",
    platforms: ["IG", "XHS"], format: "IG 輪播圖文（9頁）",
    title: "捷運沿線／商圈約會餐廳 6 選：燈光美、不踩雷、價位透明清單",
    hook: "「紀念日或曖昧約會不知道訂哪家？直接幫你按預算分好 $800–$2,500！」",
    brief: "區分氣氛微醺、安靜好聊、高空景觀、平價質感四種場景，清楚標註「是否好訂位、建議提前幾天訂、低消規定」。",
    cta: "傳給那個總是說『都可以』的另一半或朋友！先按收藏不怕訂不到。",
    owner: "企劃 / 設計", hours: 4.5,
    repurpose: "小紅書標題針對搜尋優化「台北約會餐廳推薦」；Threads 發「約會第一餐千萬別點的 2 道菜」。",
    deliverables: ["核對 6 家最新營業時間與低消", "完成預算分級表"]
  },
  {
    day: 46, week: 7, phase: 2, pillar: "wellness", funnel: "TOFU",
    platforms: ["IG", "TikTok", "YT"], format: "【21天輕自律 EP.3】Reels",
    title: "自律第 14 天真實對比：沒節食沒狂操，精神、體態與消費習慣怎麼變？",
    hook: "「堅持兩週後老實說：體重只掉了 1.2 公斤，但這 3 個意想不到的變化超爽！」",
    brief: "誠實公布兩週紀錄（含失敗偷吃那天！），重點放大「睡眠品質、下午不累、減少手搖外送費」等高共鳴收穫。",
    cta: "跟我一起打卡的朋友留言進度！剩最後 7 天了不要放棄！",
    owner: "主持人 / 剪輯", hours: 4.5,
    repurpose: "Threads 分享省下的外送與飲料金額試算。",
    deliverables: ["整理 14 天紀錄畫面剪輯", "強調真實可複製的改變"]
  },
  {
    day: 47, week: 7, phase: 2, pillar: "style", funnel: "TOFU",
    platforms: ["IG", "TikTok", "XHS"], format: "【一衣多穿公式 EP.2】Reels",
    title: "衣櫃裡最便宜但看起來最貴的 3 件單品：質感細節挑選秘訣",
    hook: "「不是買精品才顯高級！看懂領口、縫線跟垂墜度，百元單品也能穿出萬元感。」",
    brief: "微距鏡頭拍攝領口羅紋、扣子材質、面料厚薄與走線，教觀眾「網購看什麼細節不會踩雷」。",
    cta: "收藏起來雙 11／換季下單前拿出來對照一次，直接少花一半冤枉錢！",
    owner: "攝影 / 主持人", hours: 5.0,
    repurpose: "小紅書發高清微距對比照；限動開放貼連結幫粉絲健檢（選 3 件公開分析）。",
    deliverables: ["拍攝面料與五金微距 B-roll", "加上圈選放大動畫"]
  },
  {
    day: 48, week: 7, phase: 2, pillar: "travel", funnel: "TOFU",
    platforms: ["Threads", "IG"], format: "Threads 熱門議題串",
    title: "旅遊預算真實分配：這 3 筆錢絕對值得花，這 2 筆省下來超有感",
    hook: "「出國玩到底要窮遊還是享受？我的原則是：這 3 件事絕不省，但那 2 筆沒必要花。」",
    brief: "列出明確個人立場（例：省機票時段/網紅伴手禮，投資飯店地段/特色體驗/一餐好料），最能引爆跨圈層共鳴轉發。",
    cta: "你是『飯店一定要住很好派』還是『睡覺而已把錢拿去吃派』？",
    owner: "社群編輯", hours: 2.0,
    repurpose: "收集正反論點留作下週 YT 聊天 Podcast 型長片腳本。",
    deliverables: ["發布高討論度觀點串", "精選 3 則神回覆互動"]
  },
  {
    day: 49, week: 7, phase: 2, pillar: "food", funnel: "TOFU",
    platforms: ["IG", "TikTok", "XHS"], format: "【實測不踩雷 EP.3】Reels",
    title: "24 小時只吃超商新品實測：哪幾款真的值得買、哪幾款只是噱頭？",
    hook: "「最近全網狂推的超商聯名新品，我一次掃貨 6 款實吃評分，第 2 款直接封神！」",
    brief: "強時效性熱點選題最容易吃滿當週演算法推薦流量！開箱咬下特寫＋1–10 分真實評價＋熱量價格揭露。",
    cta: "你吃過這波新品了嗎？留言給出你的評分，幫大家省錢避雷！",
    owner: "主持人 / 攝影", hours: 4.5,
    repurpose: "搶在熱度期間同步推 TikTok 與小紅書。",
    deliverables: ["當天採購當天拍剪快閃產線", "標注完整價格與回購分數"]
  },
  {
    day: 50, week: 7, phase: 2, pillar: "style", funnel: "BOFU",
    platforms: ["YT", "IG"], format: "YouTube 長片（12分鐘）",
    title: "小資到輕奢！不同預算的質感生活投資順序（穿搭、家居、飲食）",
    hook: "「剛出社會或預算有限時，到底該先買包包、換寢具、還是吃好一點？我的真實答案。」",
    brief: "建立高階個人觀點與生活品味權威感！依照「每日接觸時間長短 × 帶來的幸福感」排序（床墊/椅子/鞋子/保養/香氛）。",
    cta: "如果你有一筆 $10,000 犒賞預算，現在最想先投資哪一樣？",
    owner: "主持人 / 剪輯", hours: 6.0,
    repurpose: "剪出金句 Shorts 導流；IG 輪播做「幸福感投資金字塔」。",
    deliverables: ["設計金字塔視覺插圖", "完成高質感長片剪輯"]
  },
  {
    day: 51, week: 7, phase: 2, pillar: "strategy", funnel: "BOFU",
    platforms: ["IG", "Threads"], format: "W7 週復盤＋資產盤點",
    title: "Week 7 復盤：建立「常青搜尋型」與「熱點爆款型」雙軌追蹤",
    hook: "「快到第 60 天了，回頭看哪些貼文兩週後每天還在穩定帶來新追蹤？」",
    brief: "把 50 天內容分為「衝短期流量」與「長期搜尋收藏」兩類，確認團隊在 Phase 3 的黃金比例。",
    cta: "籌備 Day 53 免費領取「季節生活大禮包」攻略頁。",
    owner: "企劃", hours: 2.5,
    repurpose: "整理最佳 5 篇代表作截圖更新 Media Kit 草稿。",
    deliverables: ["完成 W7 數據復盤", "挑出長尾流量 Top 5"]
  },

  // Week 8：21 天結案 & 免費清單名單沉澱
  {
    day: 52, week: 8, phase: 2, pillar: "wellness", funnel: "BOFU",
    platforms: ["IG", "YT", "TikTok"], format: "【21天輕自律 完結篇】Reels",
    title: "21 天輕自律真實大結局：Before/After、省下金額與能堅持一輩子的 2 招",
    hook: "「21 天到了！我不講雞湯，直接給你看體力、睡眠、皮膚跟帳單最真實的對比。」",
    brief: "完美收尾連載 IP！公佈前中後真實數據，選出 3 位全程跟跑的粉絲送出小禮物／咖啡券，把鐵粉黏著度拉到頂點。",
    cta: "這次有跟到哪怕 3 天都給自己拍手！留言『完成』抽小禮物，下季想挑戰什麼？",
    owner: "主持人 / 剪輯", hours: 5.5,
    repurpose: "YT 上 8 分鐘完整精華版；Threads 發結案感謝長串文並標記鐵粉。",
    deliverables: ["剪輯 21 天進度蒙太奇", "執行粉絲回饋抽獎", "封存至精選動態里程碑"]
  },
  {
    day: 53, week: 8, phase: 2, pillar: "travel", funnel: "MOFU",
    platforms: ["IG", "XHS", "Threads"], format: "高轉換資源型輪播",
    title: "【重磅整理】全年 12 趟不踩雷美食＋旅遊總地圖（超過 60 個親測點位）",
    hook: "「把這一年親自吃過住過、真正會再訪的 60 個點位全部整理成一張免費地圖！」",
    brief: "Phase 2 最強「拉留言＋拉收藏＋建私域」重磅內容！明確分類咖啡廳、正餐、住宿、秘境，並放上領取教學頁。",
    cta: "留言『口袋清單』＋追蹤，我把這份持續更新的專屬地圖傳給你！",
    owner: "企劃 / 設計", hours: 5.5,
    repurpose: "設為 IG 與 Threads 新置頂貼文之一，承接未來所有爆文導流。",
    deliverables: ["核對 60+ 點位營業狀態", "設計 Notion／Google Maps 領取頁", "設定自動化／快捷回覆"]
  },
  {
    day: 54, week: 8, phase: 2, pillar: "food", funnel: "TOFU",
    platforms: ["IG", "TikTok"], format: "Reels 短影音",
    title: "在家做出咖啡廳水準！3 杯超美氣泡飲／拿鐵低成本公式",
    hook: "「外面一杯賣 $180 的漂亮特調，其實在家做成本不到 $35，還能拍出超強質感！」",
    brief: "極致 ASMR 冰塊碰撞＋倒牛奶漸層慢動作，搭配清楚比例字卡（例：濃縮 40ml＋冰塊 7 分滿＋燕麥奶 150ml）。",
    cta: "你平常每天花多少錢在飲料咖啡上？留言算一下，收藏這支省下一張機票！",
    owner: "攝影 / 剪輯", hours: 4.0,
    repurpose: "小紅書發 3 杯比例公式圖；限動加做「居家咖啡角裝備」介紹。",
    deliverables: ["錄製清晰 ASMR 倒液音效", "標註準確毫升數與成本"]
  },
  {
    day: 55, week: 8, phase: 2, pillar: "style", funnel: "MOFU",
    platforms: ["IG", "XHS"], format: "IG 輪播圖文（8頁）",
    title: "香氛／居室氛圍感入門指南：不撞香又好聞的 5 種木質與花果調選擇",
    hook: "「一個人給你的第一印象，往往不是他穿什麼，而是走過去時那陣剛好的味道。」",
    brief: "用「場景＋個性」代替抽象前中後調（例：雨天窩在家、乾爽白襯衫、下班泡澡放鬆），大幅降低一般受眾閱讀門檻。",
    cta: "你是木質調派、花果調派還是皂香派？留言你的本命香水！",
    owner: "社群 / 設計", hours: 4.0,
    repurpose: "Threads 發「聞過最讓人心動的日常味道」互動串。",
    deliverables: ["情境化視覺排版", "整理試香地點與價位帶"]
  },
  {
    day: 56, week: 8, phase: 2, pillar: "travel", funnel: "TOFU",
    platforms: ["IG", "TikTok"], format: "Reels 短影音",
    title: "出國前最後 48 小時急救檢查：少做這 1 步差點上不了飛機！",
    hook: "「護照效期、網卡、行動電源規定、退稅單…出國前別慌，對著這 6 點念一遍。」",
    brief: "強實用與高轉發屬性！每點用「常見慘案＋正確解方」呈現，特別標記最新航空行動電源與行李規範提醒。",
    cta: "馬上轉發給最近要跟你一起飛的那個人！",
    owner: "企劃 / 剪輯", hours: 3.5,
    repurpose: "小紅書發一頁式出發前 CheckList 截圖卡。",
    deliverables: ["確認最新出入境與航空規範", "加入核對打勾音效"]
  },
  {
    day: 57, week: 9, phase: 2, pillar: "food", funnel: "BOFU",
    platforms: ["YT", "IG"], format: "YouTube 長片（11分鐘）",
    title: "深夜食堂 Q&A：一邊煮療癒宵夜一邊誠實回答你們最常問的 10 題",
    hook: "「全職做自媒體真的很好賺嗎？每天吃外面怎麼不變胖？今天一邊煮湯一邊說實話。」",
    brief: "融合美食畫面與真實人設問答，展現創作者的思考厚度、團隊運作小趣事與未來願景，高度提升鐵粉忠誠度。",
    cta: "留言你還有什麼好奇的問題（感情、工作、理財、探店內幕都可以）！",
    owner: "主持人 / 剪輯", hours: 6.0,
    repurpose: "挑 2 題最具爭議的切出 Shorts；Threads 發問答金句。",
    deliverables: ["篩選 10 個最高頻私訊問題", "完成溫暖夜景拍攝"]
  },
  {
    day: 58, week: 9, phase: 2, pillar: "strategy", funnel: "BOFU",
    platforms: ["IG", "Threads"], format: "W8 復盤＋商案準備",
    title: "Week 8 復盤：盤點免費地圖領取轉換率與商案信箱詢問度",
    hook: "「放量期即將收官！透過免費清單沉澱的互動私訊，已經超過過去 6 個月總和。」",
    brief: "統計 Day 53 資源貼文帶進的留言數、追蹤數與領取點擊率；確認 Phase 3（Day 61–90）要公開展示的 3 類標準商案樣板。",
    cta: "內部完成 Media Kit 初稿與報價結構表。",
    owner: "企劃 / 全團隊", hours: 3.5,
    repurpose: "備份看板 JSON 並檢核 Day 60 里程碑 KPI。",
    deliverables: ["統計地圖貼文領取轉換", "更新 Media Kit 數據頁", "備份 W8 進度"]
  },
  {
    day: 59, week: 9, phase: 2, pillar: "style", funnel: "TOFU",
    platforms: ["IG", "TikTok", "XHS"], format: "Reels 短影音（聯名第二彈）",
    title: "【實測不踩雷 EP.4】朋友衣櫃大改造：不動大錢，1 小時換個人！",
    hook: "「朋友抱怨每次合照都像路人，我只幫他換掉這 3 件，現場直接大喊不敢相信！」",
    brief: "「改造素人／朋友」是全平台轉換與完播最強的常青公式之一，有衝突、有情緒、有驚豔前後對比。",
    cta: "你想報名下次免費改造企劃嗎？留言『想改造』＋最困擾的穿搭痛點！",
    owner: "主持人 / 攝影", hours: 6.0,
    repurpose: "IG 輪播做「改造關鍵 3 步驟解析」；Threads 發改造前後對比照。",
    deliverables: ["敲定改造對象與肖像同意", "拍攝真實 Before/After", "保留自然驚喜反應原音"]
  },
  {
    day: 60, week: 9, phase: 2, pillar: "strategy", funnel: "BOFU",
    platforms: ["IG", "Threads"], format: "Phase 2 總復盤里程碑",
    title: "Day 60 里程碑檢核：全平台成長折線回顧 & Phase 3 變現啟動會",
    hook: "「跑完 2/3 進度！4 檔固定 IP 讓我們終於擺脫每天焦慮『今天拍什麼』。」",
    brief: "比較 Day 1 基準線 vs Day 30 vs Day 60 的所有指標；淘汰仍低效的單一平台玩法，把團隊 80% 精力聚焦於產出最高回報的 3 條支柱。",
    cta: "公開分享一個最實用的團隊工作流，吸引品牌端與同業關注。",
    owner: "企劃 / 全團隊", hours: 4.0,
    repurpose: "更新並定版商業合作提案簡報。",
    deliverables: ["填寫 Day 60 KPI 實際值", "定案 Phase 3 商業樣板清單", "匯出 Phase 2 JSON 備份"]
  },

  // ======================== PHASE 3：社群沉澱與變現規模化期（Day 61–90） ========================
  // Week 9–10：三大商業樣板展示 & 高信任內容
  {
    day: 61, week: 9, phase: 3, pillar: "food", funnel: "BOFU",
    platforms: ["IG", "YT", "XHS"], format: "【商案樣板 #1】美食品牌 Reels",
    title: "把真實生活融入好產品：週末質感野餐／宅家饗宴企劃（飲食合作範本）",
    hook: "「週末不想去餐廳人擠人，花不到 20 分鐘在家裡客廳佈置一場法式微醺小聚。」",
    brief: "示範「不生硬唸稿、先賣生活嚮往再帶入選品」的高階軟性合作拍法，即使非付費也先用愛牌產出標竿作品吸引品牌主。",
    cta: "這桌擺盤你給幾分？想看同款餐具與食物清單留言『野餐』。",
    owner: "攝影 / 主持人", hours: 5.5,
    repurpose: "剪出橫式 4K 精華留作 Media Kit 影音作品集。",
    deliverables: ["高規格打光與佈景", "完成品牌合作級剪輯標準", "列入提案案例庫"]
  },
  {
    day: 62, week: 9, phase: 3, pillar: "travel", funnel: "MOFU",
    platforms: ["IG", "XHS"], format: "IG 輪播圖文（8頁）",
    title: "雨天備案不掃興！6 個室內質感展覽、書店與溫泉放空清單",
    hook: "「難得排休卻下大雨？行程不用直接取消，這 6 個地方下雨天反而更有氛圍！」",
    brief: "解決高頻旅遊痛點，並強化「收藏以備不時之需」心理，穩定貢獻長尾搜尋流量。",
    cta: "趕快收藏起來，下次週末氣象預報下雨就知道去哪！",
    owner: "企劃 / 設計", hours: 4.0,
    repurpose: "小紅書標題優化「雨天好去處」；限動投票徵集各地雨天秘境。",
    deliverables: ["確認場館公休日與票價", "統一雨天冷暖撞色排版"]
  },
  {
    day: 63, week: 9, phase: 3, pillar: "wellness", funnel: "TOFU",
    platforms: ["Threads", "IG"], format: "Threads 深度對話串",
    title: "花了好多冤枉錢後才懂：健康與保養其實只需要做好這 4 件基本功",
    hook: "「以前櫃子塞滿瓶瓶罐罐跟保健品，砍掉 70% 只留這 4 件事後，狀態反而最穩。」",
    brief: "傳遞清醒、不販賣焦慮的質感價值觀，最受高消費力生活品牌與熟齡粉絲喜愛。",
    cta: "你目前每天唯一一定會堅持的健康習慣是什麼？",
    owner: "主持人", hours: 2.0,
    repurpose: "整理高共鳴討論準備 Day 66 好物長片。",
    deliverables: ["發布去繁就簡觀點文", "回覆前 20 則留言"]
  },
  {
    day: 64, week: 10, phase: 3, pillar: "style", funnel: "BOFU",
    platforms: ["IG", "TikTok", "XHS"], format: "【商案樣板 #2】選品穿搭 Reels",
    title: "3 套高 CP 值通勤到約會轉場穿搭：下班不用回家換衣服的秘訣",
    hook: "「早上趕捷運、晚上約會吃飯，只換這一個小配件就能從專業模式無痛切換！」",
    brief: "打造服飾／包袋／飾品品牌最愛買單的「實穿場景＋多套展示＋清楚連結導流」合作樣板。",
    cta: "留言『連結』整理每套單品品牌、顏色與我穿的尺寸給你！",
    owner: "主持人 / 攝影", hours: 5.0,
    repurpose: "建立標準選品導購連結頁（Linktree / Notion）。",
    deliverables: ["標註清楚身高體重與尺碼參考", "建立乾淨整齊的選品清單頁"]
  },
  {
    day: 65, week: 10, phase: 3, pillar: "food", funnel: "TOFU",
    platforms: ["IG", "TikTok", "XHS"], format: "Reels 短影音",
    title: "挑嘴實測！網購評價破千的 4 款冷凍美食／乾拌麵，哪款真的回購？",
    hook: "「廣告打超兇的網購美食，真的跟照片一樣嗎？直接拆開煮給你看無修圖原貌！」",
    brief: "為未來「美食選品團購」鋪陳信任！誠實點評鹹度、麵條Q度、肉量與回購價格帶。",
    cta: "你家冷凍庫常備的神級救星是哪一款？留言推坑，好評多的我幫大家談試吃／開團！",
    owner: "主持人 / 攝影", hours: 5.0,
    repurpose: "同步記下粉絲最想買的品類，作為下一季選品團購選題依據。",
    deliverables: ["拍攝拆封與實際成品特寫", "客觀標注優缺點", "統計留言許願品項"]
  },
  {
    day: 66, week: 10, phase: 3, pillar: "wellness", funnel: "BOFU",
    platforms: ["YT", "IG"], format: "YouTube 長片（13分鐘）",
    title: "年度最誠實空空賞＆生活升級好物：哪 8 樣買了之後幸福感暴增？",
    hook: "「一年買了上百樣東西，如果搬家只能帶走這 8 樣日常升級好物，我會這樣選。」",
    brief: "涵蓋居家睡眠、廚房工具、保養清潔與 3C 配件，長尾搜尋壽命可達 1 年以上，也是極佳的聯盟行銷／團購轉換影片。",
    cta: "資訊欄放上我用過最久的版本整理，你也有這清單裡哪一樣嗎？",
    owner: "剪輯 / 主持人", hours: 6.5,
    repurpose: "切出 2 支單品 Shorts；IG 輪播做「$1,000 內提升幸福感 Top 5」。",
    deliverables: ["確保展示實物真實使用感", "整理資訊欄章節與連結"]
  },
  {
    day: 67, week: 10, phase: 3, pillar: "strategy", funnel: "BOFU",
    platforms: ["IG", "Threads"], format: "W9 復盤＋直播預熱",
    title: "Week 9 復盤：盤點許願團購清單 & 籌備首次粉絲直播茶會",
    hook: "「準備在第 74 天開一場不推銷、只聊生活的直播茶會，你們想先點播什麼主題？」",
    brief: "彙整前 65 天粉絲最常私訊詢問的議題，敲定首次 IG / YT 雙開直播大綱與問答題庫。",
    cta: "限動票選直播主題：A 穿搭健檢 / B 旅遊排行程 / C 自媒體幕後。",
    owner: "企劃 / 社群", hours: 2.5,
    repurpose: "建立直播預熱倒數貼紙。",
    deliverables: ["統計許願好物 Top 5", "擬定直播流程與測試設備"]
  },

  // Week 10–11：深度變現橋樑 & 旅宿樣板
  {
    day: 68, week: 10, phase: 3, pillar: "travel", funnel: "BOFU",
    platforms: ["IG", "YT", "XHS"], format: "【商案樣板 #3】旅宿深度 Reels",
    title: "住進風景裡：質感旅宿 24 小時沉浸式開箱（含訂房省錢時段建議）",
    hook: "「不用飛日本！在台灣也能住到這種早上一睜眼就被山海療癒的空間。」",
    brief: "電影感空鏡＋環境白噪音（窗簾拉開、熱水泡澡、早餐咖啡），同時給出「平日／淡季價差」與「哪個房型景觀最好」的實用情報。",
    cta: "留言『住宿』我把飯店資訊、房型比較與避開客滿的方法傳給你！",
    owner: "攝影 / 剪輯", hours: 6.0,
    repurpose: "留存橫式高解析版本寄給合作旅宿公關作為提案代表作。",
    deliverables: ["高規格收音與穩定運鏡", "整理完整房型比較卡"]
  },
  {
    day: 69, week: 10, phase: 3, pillar: "food", funnel: "MOFU",
    platforms: ["IG", "XHS"], format: "IG 輪播圖文（8頁）",
    title: "新手也能端上桌！朋友來家裡作客 4 道「看起來很費工其實超簡單」菜單",
    hook: "「朋友來家裡聚會別只叫披薩了！這 4 道擺出來氣勢超強，實際備料不到 30 分鐘。」",
    brief: "含前菜、溫沙拉、主食、微醺氣泡飲，並附上「出菜時間排程表」（幾點洗菜、幾點開火），極具分享與收藏價值。",
    cta: "傳給下次要辦家聚的朋友，或直接收藏當作你的招待秘密武器！",
    owner: "企劃 / 設計", hours: 4.5,
    repurpose: "小紅書發布「請客零失敗菜單」關鍵字圖文。",
    deliverables: ["完成 4 道菜擺盤俯拍", "設計出菜時間軸圖表"]
  },
  {
    day: 70, week: 10, phase: 3, pillar: "style", funnel: "TOFU",
    platforms: ["IG", "TikTok"], format: "Reels 短影音",
    title: "一顆包裝進全天人生！從運動、上班到晚餐約會的極簡包款實測",
    hook: "「別再買那種只裝得下口紅跟可愛的小廢包了！實裝 10 樣日常必備給你看容量。」",
    brief: "視覺滿足感超強的「塞好塞滿實裝挑戰」，搭配上身背法（肩背/斜背/手提）比例對比。",
    cta: "你挑包包最在意重量、容量還是顏值？留言排個序！",
    owner: "主持人 / 攝影", hours: 4.0,
    repurpose: "Threads 發「買過最後悔的小廢包經驗」互動。",
    deliverables: ["記錄空包重量與裝入物清單", "拍攝實背動態走路畫面"]
  },
  {
    day: 71, week: 11, phase: 3, pillar: "wellness", funnel: "MOFU",
    platforms: ["IG", "XHS"], format: "IG 輪播圖文（7頁）",
    title: "高壓週的「不花錢自我修復」菜單：15 分鐘、1 小時、一整天三級方案",
    hook: "「累的時候狂滑手機其實越滑越累！收藏這份分級休息清單，真正把電充回來。」",
    brief: "清楚區分低/中/高耗能狀態對應的修復活動（散步不聽 Podcast、熱毛巾敷眼、去圖書館、整理一個抽屜）。",
    cta: "今天你的電力剩幾 %？留言區報個數字，然後挑一個最簡單的方法去試！",
    owner: "社群 / 設計", hours: 3.5,
    repurpose: "做成可轉發的可愛手機桌布放在限動精選。",
    deliverables: ["設計柔和療癒版面", "準備 1 張桌布尺寸彩蛋"]
  },
  {
    day: 72, week: 11, phase: 3, pillar: "travel", funnel: "TOFU",
    platforms: ["Threads", "IG"], format: "Threads 實話串文",
    title: "跟朋友／另一半出國最容易吵架的 5 個瞬間（以及我們怎麼化解）",
    hook: "「再好的朋友，一起自由行 5 天都是友情大考驗！這 5 個地雷先講清楚少吵一半架。」",
    brief: "涵蓋花錢觀、起床時間、想逛的點不同、迷路脾氣與肚子餓低血糖，生活感極強、轉發標籤朋友率超高。",
    cta: "標籤你下一次的旅伴，先互相打好預防針哈哈！",
    owner: "社群編輯", hours: 2.0,
    repurpose: "將高互動回覆收錄到 Day 74 直播互動話題。",
    deliverables: ["發布輕鬆幽默討論串", "同步 IG 限動問答"]
  },
  {
    day: 73, week: 11, phase: 3, pillar: "food", funnel: "BOFU",
    platforms: ["YT", "IG"], format: "YouTube 長片（10分鐘）",
    title: "公開我的每週採買與備餐流程：花 1.5 小時搞定平日 5 頓健康質感午晚餐",
    hook: "「如果你也想省外送費又想吃乾淨，跟著我跑完這 90 分鐘備餐，平日回家只要熱 5 分鐘！」",
    brief: "從超市採買清單、食材清洗分類、一鍋多菜調理到保鮮盒標籤，超高完播＋商案（廚具/保鮮盒/健康食品）最愛類型。",
    cta: "需要這週採買 PDF 清單的在留言區打『備餐』，祝這週吃得開心又省錢！",
    owner: "主持人 / 剪輯", hours: 6.5,
    repurpose: "切出 2 支 Shorts（食材保鮮小撇步＋成品合集）。",
    deliverables: ["拍攝時間快轉俯拍畫面", "附上整理好的採買清單連結"]
  },
  {
    day: 74, week: 11, phase: 3, pillar: "strategy", funnel: "BOFU",
    platforms: ["IG", "YT"], format: "首次粉絲互動直播（45分鐘）",
    title: "【90 天特別企劃】晚間生活直播茶會：行程健檢＋穿搭 Q&A＋許願開團預告",
    hook: "「今晚不趕剪片、泡杯熱茶直接開聊！帶上你的旅遊問題或穿搭煩惱進來！」",
    brief: "利用直播建立最強信任關係！現場幫 3 位觀眾快問快答調整旅遊路線／穿搭建議，最後 5 分鐘自然預告下週精選好物開團或資源大禮包。",
    cta: "直播當晚留言互動送出小驚喜；沒跟到的回放精選會放在限動。",
    owner: "全團隊", hours: 5.0,
    repurpose: "直播回放剪出 3 支精華問答 Shorts / Reels。",
    deliverables: ["彩排燈光收音與網路", "備妥 15 個備案話題", "執行即時截圖與導流"]
  },

  // Week 11–13：爆款複刻、轉化測試與下季藍圖
  {
    day: 75, week: 11, phase: 3, pillar: "strategy", funnel: "BOFU",
    platforms: ["IG", "Threads"], format: "W10–11 復盤",
    title: "直播後數據復盤：整理鐵粉最急需解決的 Top 3 生活痛點",
    hook: "「昨晚直播直接收到上百條真心許願，把最常被問的 3 題排進最後 15 天衝刺！」",
    brief: "把直播聊天室的真實痛點與高頻提問轉為 Day 76–88 的高轉換選題與商案開發切入點。",
    cta: "感謝大家參與直播，把下週會兌現的 3 件事放在限動。",
    owner: "企劃", hours: 2.0,
    repurpose: "將直播精華截圖寄送給潛在合作夥伴展現鐵粉互動品質。",
    deliverables: ["匯整直播峰值人數與提問", "剪出直播精華備發"]
  },
  {
    day: 76, week: 11, phase: 3, pillar: "style", funnel: "MOFU",
    platforms: ["IG", "XHS", "TikTok"], format: "【一衣多穿公式 EP.3】Reels",
    title: "直播點播回應！小資女／上班族「一週 5 天不重複」質感鞋包衣膠囊",
    hook: "「早上再也不用對著衣櫃發呆 10 分鐘！這 6 件單品排列組合，直接穿完週一到週五。」",
    brief: "直接回應 Day 74 直播觀眾痛點！列出精準搭配矩陣（Day 1–5 視覺快切＋單品重穿提示字卡）。",
    cta: "覺得超實用的留言『週一到週五』，並傳給每天都喊沒衣服穿的同事！",
    owner: "主持人 / 攝影", hours: 5.0,
    repurpose: "小紅書發高清五宮格日曆圖。",
    deliverables: ["設計五日穿搭矩陣卡", "套用系列封面編號 EP.3"]
  },
  {
    day: 77, week: 11, phase: 3, pillar: "food", funnel: "TOFU",
    platforms: ["IG", "TikTok", "XHS"], format: "【實測不踩雷 EP.5】Reels",
    title: "復刻第一季最強爆款結構！再訪 3 家高評分早午餐／甜點真實二訪檢驗",
    hook: "「這 3 家去年被我推爆，過了一陣子品質有沒有走鐘？今天突襲二訪老實說！」",
    brief: "把 Phase 1 數據最好的結構做「續集化」——受眾最愛看「紅了之後有沒有退步」的誠實追蹤！",
    cta: "還有哪家曾經很紅但你覺得退步的店？留言幫大家避雷。",
    owner: "主持人 / 攝影", hours: 5.0,
    repurpose: "TikTok 同步發布；小紅書更新舊筆記備註最新狀態。",
    deliverables: ["對比初次與二訪實拍", "給出維持／升級／退步明確標籤"]
  },
  {
    day: 78, week: 12, phase: 3, pillar: "travel", funnel: "MOFU",
    platforms: ["IG", "XHS"], format: "IG 輪播圖文（9頁）",
    title: "國內外旅行訂房省錢攻略：抓準這 4 個訂購細節，一年現省超過 1 萬元",
    hook: "「同一間飯店同一天入住，為什麼朋友硬生生比你少付 $1,800？關鍵在這個動作。」",
    brief: "整理：無痕視窗比價迷思、信用卡疊加回饋、官網直訂隱藏福利、免費取消鎖房策略；資訊扎實、超高收藏。",
    cta: "先按收藏，今年只要訂一次房就回本！你有其他省錢密技也歡迎補充。",
    owner: "企劃 / 設計", hours: 4.0,
    repurpose: "Threads 發「最常被大家忽略的訂房隱藏福利」。",
    deliverables: ["核對最新訂房平台條款", "製作省錢金額試算例表"]
  },
  {
    day: 79, week: 12, phase: 3, pillar: "wellness", funnel: "BOFU",
    platforms: ["IG", "Threads"], format: "質感選品軟性推薦／團購測試",
    title: "粉絲許願精選好物開箱：我連續試用 30 天後，決定推薦它的 3 個真實原因",
    hook: "「答應大家的實測來了！試用完整整一個月，老實講優點跟不適合誰。」",
    brief: "建立高轉換推薦標準範本（可接商業團購／聯盟行銷／自有選品）：講明「適合誰」與「誰不用買」，長期口碑遠勝一次硬銷。",
    cta: "有需要的朋友我把優惠／詳情放在精選連結；有任何問題直接私訊問我！",
    owner: "主持人 / 社群", hours: 4.5,
    repurpose: "限動搭配真實 QA 回覆常見顧慮。",
    deliverables: ["展示 30 天真實使用前後紀錄", "明確標示合規揭露資訊"]
  },
  {
    day: 80, week: 12, phase: 3, pillar: "food", funnel: "BOFU",
    platforms: ["YT", "IG"], format: "YouTube 長片（14分鐘）",
    title: "這 90 天我吃過最好吃的 10 道食物大頒獎！私藏年度榜單一次公開",
    hook: "「從夜市銅板小吃、巷弄早午餐到微醺餐酒館，這 10 樣是讓我回家還念念不忘的冠軍！」",
    brief: "高回顧價值的大盤點長片！節奏明快、美食特寫拉滿，讓新追蹤者在 14 分鐘內快速認識你的品味。",
    cta: "你今年吃過最難忘的一道菜是什麼？留言蓋一座年度美食大樓！",
    owner: "剪輯 / 主持人", hours: 6.5,
    repurpose: "拆成 2 支 Shorts（Top 1–3 懸念版＋甜點榜單）。",
    deliverables: ["剪輯年度最佳美食空鏡合集", "整理 10 間完整地址價位卡"]
  },
  {
    day: 81, week: 12, phase: 3, pillar: "strategy", funnel: "BOFU",
    platforms: ["IG", "Threads"], format: "W12 復盤",
    title: "Week 12 復盤：評估商業轉換點擊率與粉絲回饋溫度",
    hook: "「商案與選品推薦的關鍵從來不是多硬賣，而是你有沒有先用 80 天的價值換到信任。」",
    brief: "檢視 Day 79 推薦文帶來的點擊率、私訊詢問數與退追率（確保未傷害帳號健康），整理最終版商業合作 Media Kit。",
    cta: "內部確認最後 9 天結案內容與下季（Day 91–180）規劃。",
    owner: "企劃", hours: 2.5,
    repurpose: "寄送 Media Kit 給名單上的 5 個目標生活品牌。",
    deliverables: ["完成轉化數據健康檢查", "完成 5 封品牌開發信寄送"]
  },

  // Week 13：90 天里程碑總結 & 下一季起跳
  {
    day: 82, week: 12, phase: 3, pillar: "travel", funnel: "TOFU",
    platforms: ["IG", "TikTok", "XHS"], format: "【48小時微旅行 EP.3】Reels",
    title: "不請特休也能 Reset！一個週末來回的高鐵輕旅行 3 條提案",
    hook: "「週五下班覺得靈魂被掏空？買張高鐵票就能開啟的 3 條 48 小時充電路線！」",
    brief: "精選 3 個不同屬性城市（吃貨系、海景放空系、文青散步系），標明單人預估總預算與車程時間。",
    cta: "這週五晚上你想直接衝哪一條？留言 A / B / C 揪旅伴！",
    owner: "剪輯 / 企劃", hours: 4.5,
    repurpose: "小紅書發高清路線圖；Threads 發「說走就走最需要哪種勇氣」。",
    deliverables: ["核對高鐵車程與建議時段", "加上清晰預算比較標籤"]
  },
  {
    day: 83, week: 12, phase: 3, pillar: "style", funnel: "MOFU",
    platforms: ["IG", "XHS"], format: "IG 輪播圖文（8頁）",
    title: "照片不用修到不像自己！生活感穿搭與探店拍照 6 個不僵硬姿勢公式",
    hook: "「每次站著比 YA 都覺得超尷尬？學會這 6 個『假裝在做事』姿勢，每張都像雜誌截圖！」",
    brief: "實拍「錯誤僵硬版 vs 自然放鬆版」左右對比，加上攝影師站位與手機 2x 焦段小技巧，極適合分享給另一半與閨蜜。",
    cta: "立刻轉發給那個總把你拍成五五身的拍照工具人！",
    owner: "攝影 / 設計", hours: 4.5,
    repurpose: "同步發布小紅書高搜尋標題「顯高顯瘦自然拍照姿勢」。",
    deliverables: ["拍攝左右對比示範圖", "標注相機焦段與站位示意"]
  },
  {
    day: 84, week: 12, phase: 3, pillar: "wellness", funnel: "TOFU",
    platforms: ["IG", "TikTok"], format: "Reels 短影音",
    title: "90 天不間斷更新，我的生活節奏與抗焦慮方法大公開",
    hook: "「全職做自媒體很容易掉進『每天滑數據焦慮』的陷阱，這 3 個界線救了我！」",
    brief: "把團隊化運作、離線時段、不比較他人進度與把留言當朋友聊天的心得拍成治癒短影音，鞏固創作者真實魅力。",
    cta: "不管你正在衝刺什麼目標，留言告訴我一個你最近做得很棒的小事！",
    owner: "主持人 / 剪輯", hours: 4.0,
    repurpose: "Threads 發長文分享 90 天心路歷程。",
    deliverables: ["紀錄真實工作與休息畫面", "剪輯沉穩溫暖節奏"]
  },
  {
    day: 85, week: 13, phase: 3, pillar: "food", funnel: "MOFU",
    platforms: ["IG", "XHS"], format: "IG 輪播圖文（8頁）",
    title: "下一季必吃預告清單！整理網友累積提名的 10 家待訪夢幻名單",
    hook: "「這 90 天收到了破百條私藏推薦！我挑出呼聲最高的 10 家排進下一季踩點表。」",
    brief: "讓粉絲參與下一季選題的「主控權」，留言區勢必再次爆發投票與加碼推薦，完美銜接 Day 91！",
    cta: "留言幫你最想先看到我實測的那家拉票，前 3 名下週直接優先衝！",
    owner: "企劃 / 社群", hours: 3.5,
    repurpose: "彙整成 Day 91–120 探店拍攝排程。",
    deliverables: ["整理各區域呼聲最高名單", "確認未重複已拍店面"]
  },
  {
    day: 86, week: 13, phase: 3, pillar: "travel", funnel: "TOFU",
    platforms: ["Threads", "IG"], format: "Threads 投票＋互動",
    title: "下一季旗艦企劃投票：你們最想看哪一條深度系列？",
    hook: "「90 天企劃倒數 4 天！下一季預算升級，這 3 條大企劃你們投哪一條？」",
    brief: "列出 3 個具體有畫面感的企劃（例：A 海外 5 天 4 夜極致攻略、B 全台老屋民宿評比、C $3,000 一週質感餐桌挑戰）。",
    cta: "投票決定下一季我們的第一支大製作！",
    owner: "企劃 / 社群", hours: 2.0,
    repurpose: "同步開 IG 限動投票，統計全平台最高票。",
    deliverables: ["確認 3 案團隊預算與可行性", "記錄各平台投票結果"]
  },
  {
    day: 87, week: 13, phase: 3, pillar: "style", funnel: "BOFU",
    platforms: ["YT", "IG"], format: "YouTube 季末特別長片",
    title: "90 天生活升級回顧 Vlog：那些改變我審美、效率與快樂的人事物",
    hook: "「把這 90 天拍過最喜歡的瞬間剪成一封信，謝謝一路陪著帳號成長的你們。」",
    brief: "將美食熱氣、旅途風景、穿搭轉場、運動汗水與團隊幕後花絮串聯成 10 分鐘質感紀錄片，創造強大情感錨點。",
    cta: "留言寫下你是從哪一支影片／貼文認識我的！我們下季見。",
    owner: "剪輯 / 主持人", hours: 6.5,
    repurpose: "剪出 60 秒 90 天精華蒙太奇，留作 Day 90 結案 Reels。",
    deliverables: ["精選全季高光素材", "完成配樂起伏與片尾感謝名單"]
  },
  {
    day: 88, week: 13, phase: 3, pillar: "strategy", funnel: "BOFU",
    platforms: ["IG", "Threads"], format: "SOP 與數據資產歸檔",
    title: "團隊內部資產整理日：爆款腳本庫、合作報價與高轉換模板封裝",
    hook: "「把 90 天裡所有跑贏大盤的經驗，封裝成下一個人也能直接上手的 SOP。」",
    brief: "整理：Top 15 爆款 Hook 公式、Top 10 封面模板、剪輯音效素材包、常用廠商聯繫表、標準商案合約檢核清單。",
    cta: "內部完成 SOP 歸檔，釋放團隊每週 20% 重複工時。",
    owner: "全團隊", hours: 5.0,
    repurpose: "整理一頁式專案儀表板成果，提供未來合作與募資/團隊擴編使用。",
    deliverables: ["更新爆款腳本與封面模板庫", "確認各平台常青置頂貼文", "匯出 CSV 總表"]
  },
  {
    day: 89, week: 13, phase: 3, pillar: "strategy", funnel: "BOFU",
    platforms: ["IG", "Threads"], format: "Day 1 vs Day 90 總數據會",
    title: "90 天總復盤會議：KPI 達成檢核與下一季（Day 91–180）成長藍圖",
    hook: "「把 Day 1 的基準線跟今天的數字擺在一起，最清楚的答案全都在這裡。」",
    brief: "完整填入 KPI 頁 Day 90 實際成果，評估每個平台 ROI（投入工時 vs 觸及／轉粉／合作詢問），決定下一季加碼與精簡項目。",
    cta: "拍板下一季核心目標與每月 2–3 檔穩定變現節奏。",
    owner: "企劃 / 全團隊", hours: 4.5,
    repurpose: "產出下一季 90 天新看板起始資料。",
    deliverables: ["完成全平台 KPI 實際值輸入", "填寫 W13 最終復盤", "擬定下一季 3 大目標"]
  },
  {
    day: 90, week: 13, phase: 3, pillar: "strategy", funnel: "BOFU",
    platforms: ["IG", "YT", "TikTok", "Threads", "XHS"], format: "全平台里程碑結案 Reels",
    title: "90 天企劃完賽！公開真實轉變與突破，正式開啟下一章",
    hook: "「90 天前我的帳號卡在原地，今天我們用 4 條欄目跟真實數據走出了這條路！」",
    brief: "發布 Day 87 準備好的 60 秒精華蒙太奇 Reels，真誠感謝團隊與每一位按讚、留言、收藏的粉絲，同步在 Threads 分享「這 90 天最關鍵的 5 個成長結論」。",
    cta: "追蹤不迷路！留言『第二季』一起見證下一個 90 天的新企劃。",
    owner: "全團隊", hours: 3.5,
    repurpose: "匯出最終 JSON 備份與 CSV 歸檔，保留完整紀錄。",
    deliverables: ["全平台同步發布完賽里程碑", "更新最新置頂代表作", "完成最終備份歸檔"]
  }
];
