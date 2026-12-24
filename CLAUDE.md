# 合誠企業 LINE 電子名片

靜態網頁，用 GitHub Pages 發布，透過 LINE LIFF 分享成 Flex 訊息。沒有框架，也沒有 package.json。

## 回答方式
- 用繁體中文，簡潔、白話，先講結論。
- 只改必要的地方，不順手重構，不加沒要求的功能或套件。
- 需求不清楚時先問清楚再動手。

## 檔案地圖
- `content.js`：所有文字、連結、LIFF ID、頁面順序。改內容先看這裡。
- `index.html`：名片網頁、按鈕、LINE 分享（`buildFlex`、`share`）。`<head>` 的標題與 og 預覽文字是另外寫的，改姓名、職稱或服務項目時要一起檢查。
- `source/cards.html`：名片圖片的版面。
- `source/build.js`：把 `cards.html` 轉成 `img/` 的圖片。
- `img/`：自動產生，不要手動改。
- `liff-sdk.js`：LINE 官方 SDK，不要讀、不要改。

## 頁碼對照
`IMAGES` 是顯示順序，數字是圖片編號，兩者不同：

| 顯示第幾頁 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| 圖片 | card1 | card2 | card3 | card7 | card4 | card5 | card6 |
| `content.js` 區塊 | 姓名、照片 | WHO | SERVICES | URGENT | WHY | WORKS | CONTACT |

- `CARDS`（圖片下方說明）依顯示順序排列。
- 圖片編號依 `cards.html` 內的先後產生。新頁面加在最後，再用 `IMAGES` 調整位置。
- 已發出的名片會連到舊圖片，不要改編號、改檔名或刪除圖片。

## 修改後
- 只改連結、`CARDS` 或 `IMAGES`：不用重新產生圖片。
- 改到圖片上的文字或版面：把 npm `@expo-google-fonts/noto-sans-tc` 的 300/400/500/700 字型放到 `source/fonts/`，執行 `node source/build.js`，再打開改過的圖片，確認字型正確、文字沒有超出或重疊。
- `source/fonts/` 不要提交。
- 電話、地址等資料會出現在多處，修改時搜尋整個專案（排除 `liff-sdk.js`），包含 `TEL_URL`、`MAP_URL`。
