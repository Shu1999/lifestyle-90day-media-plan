# 生活風格自媒體｜90 天成長突破企劃專案

這是一個專為**全職／團隊運作的生活風格自媒體（美食、旅遊、穿搭、健康）**打造的完整企劃套件，包含**展示網站、互動專案看板、網頁簡報與可編輯 PowerPoint 簡報（.pptx）**，目標為**優化選題結構、突破帳號停滯、提升觸及與互動率**。

## 專案檔案總覽

| 檔案 | 用途說明 |
|---|---|
| [`website.html`](website.html) | **企劃展示網站**：適合對外展示或團隊快速理解整體架構的雜誌風單頁網站（含篩選代表選題、KPI 圖表、一魚多吃矩陣與產線視覺化） |
| [`index.html`](index.html) | **90 天互動專案看板**：含總覽儀表板、格狀／清單／看板三視圖、滑出式編輯抽屜、成效自動計算、A/B 測試、鉤子庫、KPI 與週復盤（自動存 `localStorage`） |
| [`presentation.html`](presentation.html) | **14 頁互動網頁簡報**：16:9 寬螢幕提案簡報，支援鍵盤翻頁、目錄跳轉、全螢幕與列印／另存 PDF |
| [`lifestyle-90day-presentation.pptx`](lifestyle-90day-presentation.pptx) | **可編輯 PPTX 簡報**：14 頁原生 PowerPoint 簡報（含真實可編輯文字、表格與原生圖表），支援 PowerPoint / Keynote / Google Slides |
| `data.js` / `calendar-data.js` | 核心策略資料與 Day 1–90 逐日獨立選題資料庫 |
| `app.js` / `styles.css` | 互動看板邏輯與暖調編輯雜誌風樣式 |

## 快速開啟方式

- 直接雙擊開啟 [`website.html`](website.html)（推薦從展示網站出發，可一鍵切換至簡報與看板），或在本資料夾執行：
  ```bash
  python3 -m http.server 8080
  ```
  再瀏覽：
  - 展示網站：`http://localhost:8080/website.html`
  - 執行看板：`http://localhost:8080/index.html`
  - 互動簡報：`http://localhost:8080/presentation.html`

## 簡報快捷鍵

- `←` / `→` / `Space`：上下頁切換
- `G`：開啟 14 頁目錄總覽
- `F`：切換全螢幕
- 列印 / PDF：點擊控制列「列印 / PDF」即可輸出 1 頁 1 張橫式簡報 PDF
