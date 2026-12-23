# 合誠企業 LINE 電子名片

- `content.js`：名片文字、連結、LIFF ID
- `index.html`：名片網頁與 LINE 分享功能
- `img/`：六頁名片圖片，由 `source/cards.html` 產生

改文字後，將 Noto Sans TC 字型（npm：`@expo-google-fonts/noto-sans-tc` 的 300/400/500/700）放到 `source/fonts/`，再執行 `node source/build.js`（需要 Playwright）。
