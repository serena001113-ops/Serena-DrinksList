# Serena 推薦清單

台灣手搖飲推薦與點單筆記。用瀏覽器開啟 `index.html` 就能預覽。網站使用靜態 HTML、CSS 和 JavaScript，直接上傳原始檔即可部署。

## 更新飲料

在 `drinks.js` 的 `drinkRows` 編輯或新增一列。每列依序填類別、店家、品名、糖冰、客製、備註、偏好標籤。類別用 `奶` 或 `果`，對應鮮奶茶與果茶 / 茶。

```js
["奶", "50 嵐", "重焙烏龍拿鐵", "無糖・微冰", "加波霸", "鮮奶茶加料不用錢", ["咀嚼", "CP 值"]],
```

- 糖冰、客製或備註可填空字串 `""`，標籤可省略。
- 標籤可用 `咀嚼`、`清爽`、`CP 值`。「咀嚼」涵蓋加料、果粒和可選加料的品項。「清爽」依原筆記和飲品風味整理。「CP 值」收錄 Serena 有寫加料不用錢的品項。
- 店家可先留空，網頁會顯示「店家待補」。
- 要更新避雷筆記，編輯同一檔案的 `avoidRows`。
- 主視覺放在 `assets/hero.jpg`。

## 更新彩蛋

十個藏點各顯示一張固定的離職迷因。原有藏點在奶茶杯底的珍珠、避雷圖示、印章愛心、迷你轉盤中心、首頁星星、推薦清單句點和頁尾 Serena 的句點。新增三個藏點在首頁大標題句點、果茶裡的葡萄柚切片和「不知道要喝什麼」的問號。觸發位置在 `index.html` 用 `data-egg` 標記。若替換主圖，可在 `styles.css` 的 `.pearl-trigger` 和 `.grapefruit-trigger` 調整熱區的百分比座標。

標記 `data-taps="3"` 的藏點，要在 2.5 秒內連點三下才會出圖。其餘藏點點一下即可。

在 `app.js` 的 `easterEggs` 可換圖，鍵名對應該藏點的 `data-egg`。用 `image` 填圖片相對路徑或公開網址，並填寫圖片描述 `alt`。外部圖片可填 `source` 作為載入失敗時提供的原貼文網址。

麻糬貓、拉門貓和 Will Ferrell 的 GIF 已存進 `assets`，直接從網站載入。上傳或移動網站時請保留整個 `assets` 資料夾。

## 發布到自己的 GitHub

1. 在 GitHub 建一個公開儲存庫，例如 `serena-drink-guide`。將這個資料夾內的全部檔案與 `assets` 資料夾放進儲存庫根目錄，讓 `index.html` 直接位在 `main` 分支根目錄。
2. 到儲存庫的 **Settings → Pages**。在 **Source** 選 **Deploy from a branch**，分支選 `main`，資料夾選 `/(root)`，按 **Save**。
3. 發布完成後，從 Pages 設定頁複製網址給朋友。以範例儲存庫名稱來說，網址通常是 `https://你的帳號.github.io/serena-drink-guide/`。
4. 後續直接在 GitHub 編輯 `drinks.js` 並提交到發布分支，Pages 就會更新。

[GitHub Pages 官方設定說明](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
