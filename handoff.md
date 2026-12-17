# Handoff — 空英夏令營 2015（2015–2017 三年成果網站）

- **更新時間**：2026-12-17 13:32（Asia/Taipei）
- **正式上線網址**：https://redwoods-camp-2015-2017.eduworksmart.workers.dev
- **Cloudflare 版本 ID**：`58aa4e55-ca57-4c22-9260-d5b2ec4b8a30`
- **Push 狀態**：已建立公開 GitHub 儲存庫並推送至 `origin/main`（https://github.com/eduworksmart-boop/redwoods-camp-2015-2017 ）

## 今日完成內容
1. **專案初始化**：建立 `AGENTS.md`、`ANTIGRAVITY.md`、`README.md`、`.gitignore`、`package.json` 與 Obsidian 專案駕駛艙。
2. **Drive 素材盤點與去個資化**：盤點 Google Drive（`0B83v535ou9tvUmhQbndOcFhFVm8`）2015–2017 三年資料夾與簡報，嚴格排除報名表、名冊、個資與收支單據。
3. **成果網站建置與優化**：
   - 延續「紅杉木聯盟 REDWOODS」自然森林綠視覺語彙，建置響應式三年成果網站（`public/`），不保留捐助／募款區塊，全站用語將「偏鄉」調整為「鄉村」。
   - 納入辦營初衷說明、紅杉木聯盟 6 位創始國小校長群、空中英語教室兩位核心推手（Shirley 李倖惠、阿剛 林志剛含照片）、原始參考網站入口連結（`https://redwoodstainan.wixsite.com/redwoods`）。
   - 整理並壓縮 2015–2017 精選活動照與全部 6 則報紙新聞剪報／新聞照片（含 2015 結盟簽約與 360 人大合照），提供年份篩選與燈箱放大檢視。
4. **Cloudflare 部署上線**：透過 `cf deploy public` 正式部署至 `https://redwoods-camp-2015-2017.eduworksmart.workers.dev`。

## 下一步（選用）
- 若需將原始碼同步至 GitHub 備份，可建立遠端 repo 並執行 `git push -u origin main`。
- 若未來有 YouTube 活動影片連結或新年度補充資料，可隨時加回 `public/index.html` 並再次執行 `cf deploy public`。
