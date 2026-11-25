# 靜息 · LINE LIFF 呼吸引導（MVP）

一個**獨立的 LINE 放鬆/運動頻道**：使用者傳訊息或加好友時，由 **N8N** 回覆一張呼吸練習卡片；點選後開啟 **LIFF** 互動小功能，跟著動畫與柔和音效完成呼吸練習。全部後端邏輯在 N8N 上，**不需要任何後端伺服器（無 Flask）**。

完整願景含三大類（呼吸引導 / 組合有氧 + 手眼協調 / 音樂節律步伐）。目前已完成 **呼吸引導**（`breathing/`）、**音樂節律步伐**（`step/`）與 **認知步行**（`walk/`，結合語言與行走的雙重任務訓練）三支 LIFF App，另有季節限定小遊戲 **Circle 搗蛋夜**（`halloween/`）與 **Circle 聖誕禮物雨**（`christmas/`）：`N8N 接收 → LINE 推送 → LIFF App`。

## 內容物

```
Line_Liff/
├── index.html                 # 根首頁：連到「呼吸練習 / 節律步伐 / 認知步行 / Circle 搗蛋夜 / Circle 聖誕禮物雨」
├── breathing/                 # 呼吸引導 App
│   ├── index.html             # LIFF 進入點（選擇 / 介紹 / 呼吸 / 完成）
│   ├── css/style.css          # 「拂曉星空」視覺：極光背景、發光呼吸圈
│   └── js/
│       ├── patterns.js        # 4 種呼吸模式（4-7-8 / 箱式 / 腹式 / 正念）
│       ├── breathing.js       # 呼吸引擎：階段計時、循環、暫停/繼續
│       ├── audio.js           # Web Audio 階段提示音（免音檔）
│       └── liff-init.js       # LIFF 初始化、解析 ?type=、關閉視窗
├── step/                      # 音樂節律步伐 App
│   ├── index.html             # LIFF 進入點（選單 / 引導 / 完成）
│   ├── css/style.css
│   └── js/                    # patterns / rhythm-audio / rhythm-engine / liff-init
├── walk/                      # 認知步行 App（認知導向步行訓練：結合語言與行走）
│   ├── index.html             # LIFF 進入點（選單 / 題目卡 + 原地踏步 / 完成）
│   ├── css/style.css
│   └── js/                    # patterns / rhythm-audio / rhythm-engine / speech（題目朗讀）/ liff-init
├── halloween/                 # Circle 搗蛋夜（季節限定小遊戲）
│   ├── index.html             # LIFF 進入點（開始 / 遊戲 / 結算）
│   ├── css/style.css          # 夜晚墓園視覺：南瓜橘、燭光黃、薄霧
│   └── js/
│       ├── characters.js      # 角色：黑貓巫師、小蝙蝠、貓頭鷹、南瓜兔子（加分）；骷髏、幽靈（扣分）
│       ├── difficulty.js      # 3 種難度與分數稱號
│       ├── game.js            # 遊戲引擎：冒出、計時、計分、連擊、暫停（不碰 DOM）
│       ├── sfx.js             # Web Audio 遊戲音效（免音檔）
│       ├── liff-init.js       # LIFF 初始化、解析 ?type=、ID Token、分享分數卡、關閉視窗
│       └── event.js           # 「最高分送禮物」活動設定與排行榜 API
├── christmas/                 # Circle 聖誕禮物雨（季節限定小遊戲：接禮物＋個人/小隊排行榜）
│   ├── index.html             # LIFF 進入點（故事 / 開始 / 遊戲 / 結算）＋ 動物園小隊
│   ├── css/style.css          # 雪夜視覺：深藍、雪白、聖誕紅綠、燭光金
│   ├── img/circle-logo.svg    # 禮物盒上的 Circle logo
│   ├── img/Steve.png          # 故事主持人：導覽員史蒂夫的頭像（檔名分大小寫）
│   └── js/
│       ├── items.js           # 掉落物：Circle 禮物、拐杖糖、金鈴鐺（加分）；煤炭、雪球（扣分）
│       ├── animals.js         # 可選的動物夥伴（熱血阿柴、驚驚小兔、霸氣獅王、碎碎念阿浣）與故事主持人史蒂夫
│       ├── difficulty.js      # 練習／挑戰 兩種難度與分數稱號
│       ├── game.js            # 接禮物引擎：掉落、判定接到/漏接、計分、連續、暫停（不碰 DOM）
│       ├── sfx.js             # Web Audio 鈴鐺音效（免音檔）
│       ├── liff-init.js       # LIFF 初始化、解析 ?type= / ?team=、ID Token、分享分數卡與小隊邀請卡
│       └── event.js           # 活動設定與排行榜、小隊 API
└── n8n/
    ├── line-relaxation-router.json   # 可匯入 n8n.cloud 的 workflow（呼吸選單）
    ├── halloween-leaderboard.json    # Circle 搗蛋夜活動排行榜（Webhook × Data Table × Google Sheets）
    ├── halloween-opens.json          # Circle 搗蛋夜開啟統計（每次開啟遊戲記一筆）
    ├── christmas-leaderboard.json    # Circle 聖誕禮物雨：個人與小隊排行榜、組隊（Webhook × Data Table）
    └── christmas-opens.json          # Circle 聖誕禮物雨開啟統計
```

各 App 的模式由 `?type=` 決定：
- 呼吸（`breathing/`）：`478`（預設）、`box`、`belly`、`mindful`
- 步伐（`step/`）：`march`（預設）、`sidestep`、`box`、`combo`
- 認知步行（`walk/`）：`count`（預設，踏步報數）、`category`（分類說詞）、`stroop`（顏色字反應）
- Circle 搗蛋夜（`halloween/`）：`normal`（預設）、`easy`、`hard`（難度，開始畫面也能切換）
- Circle 聖誕禮物雨（`christmas/`）：`normal`（預設，挑戰）、`easy`（練習）；另可帶 `?team=<隊伍代碼>`（小隊邀請連結）

認知步行會用瀏覽器內建的 `speechSynthesis` 朗讀題目（中文語音，可在畫面上關閉），不需要音檔、也不需要麥克風權限；使用者大聲回答；顏色字反應模式在下一題出現時會揭示上一題的答案，方便自我核對。

新增模式只要在該 App 的 `js/patterns.js` 加一筆資料即可，引擎與 UI 會自動套用。

Circle 搗蛋夜一局 30 秒，越後面越快；連續打中 5／10／15 下分數變成 ×2／×3／×4，打到骷髏或幽靈會扣分、連擊歸零。各難度的最佳紀錄存在瀏覽器（`localStorage`）。新增角色在 `halloween/js/characters.js`、新增難度在 `halloween/js/difficulty.js` 加一筆即可。

Circle 聖誕禮物雨一局 30 秒：玩家挑一位動物夥伴，牠抱著聖誕襪左右移動接住掉下來的禮物（手指按住拖曳，或點一下要去的位置；電腦可用方向鍵）。計分與連續倍率和搗蛋夜相同（接到 5／10／15 個變 ×2／×3／×4），接到煤炭或雪球會扣分、連續歸零，好禮物掉到地上也會讓連續歸零。第一次開啟會播放導覽員史蒂夫的三格故事（可跳過，📖 按鈕可重看）。新增掉落物在 `christmas/js/items.js`、新增動物在 `christmas/js/animals.js` 加一筆即可（改分數或動物要同步 n8n，見〈三之二〉）。

## 架構

```
LINE 用戶 ──webhook──▶ N8N (n8n.cloud)
                          Webhook → Build Breathing Menu (Code) → LINE Reply (Flex)
                                                                      │
                          回覆 4 種呼吸選項（每顆按鈕 = LIFF 連結）  ◀┘
                                          │ 用戶點按
                                          ▼
                  LIFF 開啟 GitHub Pages 靜態 App → 呼吸動畫 + 音效 → 關閉
```

專屬頻道，所以每則訊息（或加好友）都直接回覆呼吸選單；不需轉發、不需簽章處理。

---

## 一、部署 LIFF 靜態網站（建議 GitHub Pages）

LIFF 需要一個**穩定的 HTTPS 網址**。建議用 **GitHub Pages**：免費、自帶 HTTPS、CDN 快、push 即更新，且與 N8N 完全解耦。
（Vercel / Netlify / Cloudflare Pages 也可，純靜態站 GitHub Pages 已足夠。**不建議**用 N8N 當靜態主機——它是工作流工具，不是 CDN。）

### GitHub Pages 步驟
1. 把本資料夾推到一個 GitHub repo（例：`line-liff`）。
2. repo → **Settings → Pages** → Source 選 `Deploy from a branch` → Branch 選 `main` / 根目錄 → Save。
3. 得到網址，形如 `https://<你的帳號>.github.io/line-liff/`。
   - LIFF Endpoint 用這個網址即可（LIFF 會自帶 `?type=` 等查詢參數）。

### 本機測試（不需 LINE）
```bash
cd Line_Liff
python3 -m http.server 8080
# 根首頁： http://localhost:8080/
# 呼吸：   http://localhost:8080/breathing/?type=478（或 box / belly / mindful）
# 步伐：   http://localhost:8080/step/?type=march（或 sidestep / box / combo）
# 認知步行：http://localhost:8080/walk/?type=count（或 category / stroop）
# 打地鼠： http://localhost:8080/halloween/?type=normal（或 easy / hard）
# 接禮物： http://localhost:8080/christmas/?type=normal（或 easy）
```
未設定 LIFF ID 時會自動以 standalone 模式運作，方便先看動畫與音效。

### 背景主題（白天 / 夜晚自動切換）
畫面背景會依**裝置當地時間**自動切換白天／夜晚場景：

- **白天（morning）**：06:00–17:59
- **夜晚（night）**：18:00–翌日 05:59

可用網址參數強制指定，方便測試：`?bg=morning`（或 `?bg=day`）、`?bg=night`。
呼吸 App、節律步伐 App（`step/`）與認知步行 App（`walk/`）採用相同切換規則。Circle 搗蛋夜與 Circle 聖誕禮物雨固定為夜晚場景。

---

## 二、建立全新 LINE channel + LIFF App

1. [LINE Developers Console](https://developers.line.biz/) → 建立（或選用）一個 **Provider** → **Create a Messaging API channel**（這是放鬆/運動專用的新頻道）。
2. 在該 channel 的 **Messaging API** 分頁：
   - 取得 **Channel access token**（之後填到 N8N）。
   - 關閉「自動回覆訊息 / 加入好友的歡迎訊息」等預設回覆，避免和 N8N 的回覆衝突。
3. 在該 channel 的 **LIFF** 分頁 → **Add**（每支 App 各建一個 LIFF）：
   - 呼吸 **Endpoint URL**：`https://<帳號>.github.io/line-liff/breathing/`
   - 步伐 **Endpoint URL**：`https://<帳號>.github.io/line-liff/step/`
   - 認知步行 **Endpoint URL**：`https://<帳號>.github.io/line-liff/walk/`
   - Circle 搗蛋夜 **Endpoint URL**：`https://<帳號>.github.io/line-liff/halloween/`，並開啟 **shareTargetPicker**（結算畫面的「傳給好友挑戰」需要它；沒開時按鈕會自動隱藏）
   - Circle 聖誕禮物雨 **Endpoint URL**：`https://<帳號>.github.io/line-liff/christmas/`，開啟 **shareTargetPicker**；Scope 勾 `openid`、`profile`；**Add friend option** 設為 `On (Aggressive)`（開啟時就提示加好友，組隊需要）
   - **Size**：`Full`；Scope 至少勾 `profile`
4. 取得各 **LIFF ID**（形如 `2006xxxxxx-xxxxxxxx`），填到對應位置：
   - 呼吸：`breathing/js/liff-init.js` 的 `const LIFF_ID = '...'`
   - 步伐：`step/js/liff-init.js` 的 `const LIFF_ID = '...'`
   - 認知步行：`walk/js/liff-init.js` 的 `const LIFF_ID = '...'`
   - Circle 搗蛋夜：`halloween/js/liff-init.js` 的 `const LIFF_ID = '...'`（分享卡的「我也要挑戰」連結也用它）
   - Circle 聖誕禮物雨：`christmas/js/liff-init.js` 的 `const LIFF_ID = '...'`（分享卡與小隊邀請卡的連結也用它）
   - `n8n/line-relaxation-router.json` 內 **Build Breathing Menu** 節點的 `const LIFF_ID = '...'`（或匯入後在 n8n 介面改）

> 部署網址（含 `/breathing/`、`/step/`、`/walk/`、`/halloween/`、`/christmas/` 子路徑）或 LIFF ID 變更後，記得同步更新這些位置。

---

## 三、匯入並設定 N8N（n8n.cloud）

1. n8n → **Workflows → Import from File** → 選 `n8n/line-relaxation-router.json`。
2. **Build Breathing Menu**（Code 節點）：確認 `LIFF_ID` 已填。
3. **LINE Reply (Flex)**（HTTP 節點）：把 `Authorization` 標頭的 `YOUR_CHANNEL_ACCESS_TOKEN` 換成你的 **Channel access token**（建議改用 n8n Credentials 儲存，勿明文）。
4. **Activate** workflow → 複製 **LINE Webhook** 節點的 *Production URL*。
5. 回 LINE Developers Console → 該 channel → **Messaging API** → **Webhook URL** 填這個 n8n Production URL，開啟 *Use webhook*。

### 節點流程
```
LINE Webhook → Build Breathing Menu (Code) → LINE Reply (Flex)
   收事件          有可回覆對象才產出項目        回覆 4 種呼吸選項
                   （否則回傳空陣列，下游不執行）
```

---

## 三之一、Circle 搗蛋夜：最高分送禮物活動

活動期間（預設 2026/10/25–10/31，台灣時間）玩「標準」或「惡夢」難度，成績會上傳到 n8n。兩個難度**分開排名、各送第一名一份禮物**；結算畫面顯示該難度的前 10 名（名稱遮蔽，例如「林*華」）與自己的名次，活動結束後由你通知得獎者。

**同分規則**：排行榜同分時依達到該分數的先後排名，越早達到者名次越前面（以伺服器收到成績的時間為準）；每個難度只有排行榜第一名，也就是「第一位達到最高分」的玩家得獎。

**每人限領一份**：同一位玩家同時是兩個難度的第一名時，只頒發「惡夢」難度的禮物（不提供選擇），「標準」難度的禮物改由該難度第二名遞補。優先順序設定在 `event.js` 的 `prizeOrder`。

```
開局 ─▶ POST /halloween/session ─▶ 向 LINE 驗證 ID Token ─▶ 簽發場次憑證（記下開始時間）
結束 ─▶ POST /halloween/score   ─▶ 向 LINE 驗證 ─▶ 讀取所有成績 ─▶ 檢查並重算分數
                                   ─▶ 寫入 Data Table（＋Google Sheets 備份）─▶ 回傳排行榜
```

**防作弊**：伺服器會依打擊紀錄重算分數，並拒絕以下成績：憑證偽造或過期（30 分鐘）、同一張憑證重複上傳、開局到上傳不足約 30 秒、難度不是標準或惡夢、連點快於 60 毫秒、分數與紀錄不符。被拒絕的成績照樣寫入（`status=rejected`、`reason` 寫原因）方便稽核，但不列入排行。分數終究是在手機上算的，**頒獎前請人工看一下前幾名的紀錄**（例如分數明顯高於其他人、或在很短時間內刷了很多局）。

### 設定步驟
1. **LIFF 權限**：LINE Developers → Circle 搗蛋夜的 LIFF → Scope 勾選 **`openid`** 與 `profile`（沒有 openid 拿不到 ID Token，成績不會上傳）。
2. **Channel ID**：LIFF 所在的 LINE Login channel → Basic settings → **Channel ID**。之後填到 n8n 兩個「LINE Verify」節點的 `client_id`。
   > 這個 LINE Login channel 必須和官方帳號的 Messaging API channel 在**同一個 Provider** 底下，取得的 userId 才能拿來推播通知得獎者。
3. **建立 Data Table**：n8n → Overview → Data tables → 建立 **`halloween_scores`**，欄位如下（名稱要完全一致）：
   | 欄位 | 型別 | 欄位 | 型別 |
   |---|---|---|---|
   | `playedAt` | String | `hits` | Number |
   | `type` | String（`normal`／`hard`） | `bad` | Number |
   | `userId` | String | `bestCombo` | Number |
   | `name` | String | `status` | String |
   | `score` | Number | `reason` | String |
   | | | `nonce` | String |
4. **建立 Crypto 憑證**（簽發與檢查場次憑證用）：n8n → Credentials → Create → 選 **Crypto** → 在 **Hmac Secret** 填一串長隨機字串（可用 `openssl rand -hex 32` 產生），其他欄位留空，命名例如 `Halloween HMAC`。
5. **匯入 workflow**：Import from File → `n8n/halloween-leaderboard.json`，然後：
   - 兩個 Crypto 節點（**Sign Session (HMAC)**、**Check Session (HMAC)**）都選第 4 步的**同一個**憑證。
   - 兩個 **LINE Verify** 節點的 `client_id` 換成第 2 步的 Channel ID。
   - **Activate** workflow。
   > 簽章用的是 n8n 內建的 Crypto 節點，Code 節點不需要 `crypto` 模組，n8n.cloud 與自架都能直接執行。
6. **Google Sheets 備份（選用）**：建立試算表，分頁命名為 `scores`，第一列填上第 3 步的 11 個欄位名稱；在 **Append Score (Google Sheets)** 節點設定 Google 憑證與試算表網址，再**啟用該節點**（匯入時預設停用，沒設定也不影響排行榜）。
7. **遊戲端設定** `halloween/js/event.js`：
   - `api`：n8n Webhook 的 Production URL 去掉最後的 `/session`，例如 `https://你的帳號.app.n8n.cloud/webhook/halloween`
   - `prizes.normal`／`prizes.hard`：「標準」與「惡夢」第一名各自的禮物名稱（會顯示在橫幅與活動辦法）
   - 若要改活動期間，`event.js` 的 `start`／`end`／`label` 與兩個 Code 節點（**Prepare Session**、**Validate & Rank**）的 `EVENT_START`／`EVENT_END` 要一起改。
   - 若要改計分難度，`event.js` 的 `types` 與 **Validate & Rank** 節點的 `EVENT_TYPES` 要一起改。
8. **活動辦法**寫在 `halloween/index.html` 的 `buildRules()`（通知期限、個資刪除時間等），請依實際做法調整。

### 開啟統計（多少人點開遊戲）
遊戲每次開啟都會送一筆紀錄到 n8n（不影響遊戲，失敗也不會提示），存進 Data Table `halloween_opens`。這是**獨立的 workflow**，加裝時不需要動到排行榜流程。

**設定**
1. n8n 建立 Data Table **`halloween_opens`**，欄位都是 String：`openedAt`、`userId`、`src`、`type`、`context`。
2. 匯入 `n8n/halloween-opens.json`，**LINE Verify (open)** 節點的 `client_id` 填和排行榜相同的 Channel ID，然後 **Activate**。
3. （選用）Google Sheets 備份：在同一份試算表新增分頁 `opens`，第一列填上述 5 個欄位名稱，設定並**啟用** **Append Open (Google Sheets)** 節點。
4. 遊戲端不用另外設定：沿用 `event.js` 的 `api`。

**欄位說明**
| 欄位 | 內容 |
|---|---|
| `openedAt` | 開啟時間（UTC，台灣時間要 +8 小時） |
| `userId` | LINE 使用者識別碼；在外部瀏覽器或未登入時是空白 |
| `src` | 連結上的 `?src=` 參數，用來分辨入口 |
| `type` | 開啟時帶的難度 |
| `context` | 在 LINE 的哪裡開啟：`utou`（一對一聊天）、`group`、`room`、`external`（外部瀏覽器）、`browser`（不是用 LIFF 開的） |

**分辨入口**：在各處連結後面加上 `src`，例如
- 圖文選單：`https://liff.line.me/<LIFF ID>?src=richmenu`
- FB 貼文：`https://liff.line.me/<LIFF ID>?src=fb`
- IG 個人檔案：`https://liff.line.me/<LIFF ID>?src=ig`

要同時指定難度時寫成 `?type=hard&src=fb`。

**在 Google Sheets 看數字**（假設 `opens` 分頁的 A～E 欄依序是上面 5 個欄位）
| 想看的 | 公式 |
|---|---|
| 總開啟次數 | `=COUNTA(opens!A2:A)` |
| 不重複的 LINE 使用者 | `=COUNTUNIQUE(FILTER(opens!B2:B, opens!B2:B<>""))` |
| 某個入口的開啟次數 | `=COUNTIF(opens!C2:C, "fb")` |
| 開啟後有玩完並上傳成績的人數 | `=COUNTUNIQUE(FILTER(scores!C2:C, scores!I2:I="ok"))`（`scores` 分頁 C 欄 `userId`、I 欄 `status`，依實際欄位調整） |

> 同一個人重新整理或關掉再開都會再記一筆，所以「總開啟次數」會大於「不重複使用者」。

### 成績上傳失敗時的代碼
結算畫面會顯示「成績上傳失敗（代碼：…）」，對照如下：

| 代碼 | 原因 | 怎麼修 |
|---|---|---|
| `out_of_window` | 伺服器認為不在活動期間 | **Prepare Session**、**Validate & Rank** 的 `EVENT_START`／`EVENT_END` 與 `event.js` 不一致 |
| `invalid_token` | LINE 不認這個身分 | 兩個 **LINE Verify** 節點的 `client_id` 不是 LIFF 所在 channel 的 Channel ID |
| `HTTP_404` | 找不到 Webhook | workflow 沒 Activate，或 `event.js` 的 `api` 填錯（要用 `/webhook/`，不是 `/webhook-test/`） |
| `HTTP_500` | n8n 流程執行出錯 | 到 n8n 的 **Executions** 看是哪個節點出錯（常見：沒選 Crypto 憑證、找不到 `halloween_scores`） |
| `network` | 連不到 n8n | 網路問題，或 `api` 網址打錯 |
| `no_session` | 沒拿到場次憑證 | 同 `HTTP_500`，到 Executions 查看 |

若畫面顯示「這局未列入排行：…」，代表上傳成功、但成績被防作弊規則擋下（例如重複上傳、時間不足）。

### 活動結束後
1. 打開 Google Sheets（或 n8n 的 `halloween_scores`），篩選 `status = ok`，**分別**篩選 `type = normal` 與 `type = hard`，依 `score` 由高到低、`playedAt` 由早到晚排序，各自的第一列就是該難度的第一名（同分時 `playedAt` 較早者得獎）。
   - **先決定「惡夢」得主**：`type = hard` 的第一名。
   - **再決定「標準」得主**：`type = normal` 由上往下，第一位**不是**惡夢得主的玩家（同一人兩邊第一時，就是標準的第二名）。
   - 同一位玩家可能有多筆成績，請以 `userId` 判斷是否為同一人，並以每人的最高分排名。
2. 人工檢查前幾名的紀錄是否合理。
3. 用 Messaging API 推播通知得獎者（需對方已加好友）：
   ```bash
   curl -X POST https://api.line.me/v2/bot/message/push \
     -H 'Authorization: Bearer <Channel access token>' -H 'Content-Type: application/json' \
     -d '{"to":"<得獎者 userId>","messages":[{"type":"text","text":"恭喜你獲得 Circle 搗蛋夜第一名！"}]}'
   ```
4. 依活動辦法的承諾刪除成績資料。

---

## 三之二、Circle 聖誕禮物雨：個人＋動物園小隊排行榜

活動期間（預設 2026/12/19–12/25，台灣時間）玩「挑戰」難度，成績會上傳到 n8n，同時有兩個排行榜：

- **個人排行榜**：每人取自己的最高分；第一名獲得個人獎。
- **動物園小隊排行榜**：玩家可建立小隊，用 LINE 傳邀請卡給朋友加入。每隊最多 5 人，**小隊分數＝隊員各自最高分的加總**；第一名小隊全隊每人一份小隊獎。
- 同一位玩家可同時拿個人獎與小隊獎。同分依達到時間先後排名（小隊以最後一位隊員達到其最高分的時間計）。

**組隊規則**（伺服器端強制）：
- 建立或加入小隊前，必須**已加官方帳號好友**（n8n 用 Messaging API 查詢，非好友會回 `not_friend`）。
- 每人只能在一隊，加入後不能更換或退出；隊長也是隊員。
- 隊名自動產生（「隊長遮蔽名稱＋的＋動物＋隊」，例如「林*華的阿柴隊」），不開放自訂，免審核不當名稱。
- 隊伍代碼由 n8n Crypto 節點產生 16 碼隨機字串，猜不到。
- 若兩人幾乎同時加入造成超過 5 人，只計算最早加入的 5 位，第 6 位會被視為未入隊、可另外加入或建立別隊。

```
開局   ─▶ POST /xmas/session ─▶ 向 LINE 驗證 ID Token ─▶ 簽發場次憑證
結束   ─▶ POST /xmas/score   ─▶ 驗證 ─▶ 讀取成績與隊員 ─▶ 重算分數 ─▶ 寫入 xmas_scores ─▶ 回傳個人與小隊排行
小隊   ─▶ POST /xmas/team    ─▶ 驗證 ─▶ 查好友 ─▶ 產生隊伍代碼 ─▶ 讀取隊員與成績
                               ─▶ 查詢／建立／加入 ─▶ 寫入 xmas_members ─▶ 回傳小隊資料
```

**防作弊**：與搗蛋夜相同（HMAC 場次憑證、一次性編號、遊戲時間至少約 30 秒、伺服器依接取紀錄重算分數），連點檢查改成「一秒內接到超過 6 個就拒絕」（物件掉落有間隔，正常不可能）。頒獎前請人工檢查前幾名的個人紀錄，以及前幾名小隊的成員（例如同一時段大量新好友加入同一隊、隊員分數異常接近）。

### 設定步驟
1. **LIFF 權限**：見〈二〉的 Circle 聖誕禮物雨設定（`openid`、`profile`、shareTargetPicker、Add friend option）。
2. **Channel ID**：LIFF 所在的 LINE Login channel 的 Channel ID，填到 n8n 三個「LINE Verify」節點（session／score／team）的 `client_id`。這個 LINE Login channel 必須和官方帳號的 Messaging API channel 在**同一個 Provider** 底下，好友查詢與推播通知才查得到同一個 userId。
3. **建立 Data Tables**（名稱與欄位要完全一致）：
   - **`xmas_scores`**：欄位同〈三之一〉的 `halloween_scores`（`playedAt`、`type`、`userId`、`name`、`score`、`hits`、`bad`、`bestCombo`、`status`、`reason`、`nonce`；分數類為 Number，其餘 String）。
   - **`xmas_members`**：全部 String：`joinedAt`、`userId`、`name`、`teamCode`、`teamName`、`role`（`leader`／`member`）、`animal`。
   - （選用）**`xmas_opens`**：同 `halloween_opens` 的 5 個欄位。
4. **憑證**（n8n → Credentials）：
   - **Crypto**：可沿用搗蛋夜的 HMAC 憑證，或另建一個；給 **Sign Session (HMAC)**、**Check Session (HMAC)** 兩個節點用（兩個要選**同一個**）。**Generate Team Code** 節點不需要憑證。
   - **Header Auth**（好友查詢用）：Name 填 `Authorization`，Value 填 `Bearer <官方帳號的 Channel access token>`，命名例如 `LINE OA Bot Token`，選到 **Check Friendship** 節點。這個 token 只存在 n8n 憑證裡，**不要**寫進 workflow JSON 或 repo。
5. **匯入 workflow**：`n8n/christmas-leaderboard.json`，設定上面的憑證與 `client_id` 後 **Activate**。（選用）匯入 `n8n/christmas-opens.json`，`LINE Verify (open)` 的 `client_id` 同上，**Activate**。
6. **遊戲端設定** `christmas/js/event.js`：
   - `api`：Webhook Production URL 去掉最後的 `/session`，例如 `https://你的帳號.app.n8n.cloud/webhook/xmas`
   - `friendUrl`：官方帳號加好友連結，例如 `https://line.me/R/ti/p/@你的帳號`（非好友時小隊區塊會顯示「加入好友」按鈕）
   - `prizes.solo`／`prizes.team`：個人與小隊第一名的禮物名稱
7. **圖片**：`christmas/img/circle-logo.svg` 是 Circle logo、`christmas/img/Steve.png` 是史蒂夫頭像，要換圖時直接覆蓋（檔名不變，GitHub Pages 檔名分大小寫）。禮物盒以 `<image>` 載入，SVG 裡的腳本不會被執行。
8. **活動辦法**寫在 `christmas/index.html` 的 `buildRules()`，請依實際做法調整（通知期限、資料刪除時間等）。

**要兩邊一起改的設定**（`event.js` ↔ n8n Code 節點）：
| 設定 | 遊戲端 | n8n |
|---|---|---|
| 活動期間 | `event.js` 的 `start`／`end`／`label` | **Prepare Session**、**Validate & Rank**、**Team Logic** 的 `EVENT_START`／`EVENT_END` |
| 計分難度 | `event.js` 的 `types` | **Validate & Rank**、**Team Logic** 的 `EVENT_TYPES` |
| 隊伍人數 | `event.js` 的 `teamSize` | **Validate & Rank**、**Team Logic** 的 `TEAM_SIZE` |
| 掉落物分數 | `items.js` 的 `points`／`good` | **Validate & Rank** 的 `ITEMS` |
| 可選動物 | `animals.js` 的 key 與 `team` | **Team Logic** 的 `ANIMALS` |

### 錯誤代碼
成績上傳的代碼同〈三之一〉（`out_of_window`、`invalid_token`、`HTTP_404`、`HTTP_500`、`network`、`no_session`）。小隊區塊另有：

| 代碼 | 畫面顯示 | 原因 |
|---|---|---|
| `not_friend` | 要先加入官方帳號好友 | 尚未加好友；或 **Check Friendship** 的 Header Auth token 錯誤（會被當成非好友） |
| `in_team` | 你已經在一支小隊裡了 | 每人只能一隊 |
| `team_full` | 這支小隊已經滿 5 人 | — |
| `no_team` | 找不到這支小隊 | 邀請連結不完整 |
| `bad_animal` | 請先選一位動物夥伴 | `animals.js` 與 **Team Logic** 的 `ANIMALS` 不一致 |
| `code_error` | 操作失敗 | 隊伍代碼產生失敗（看 **Generate Team Code** 節點），請再按一次 |

### 活動結束後
1. **個人獎**：`xmas_scores` 篩 `status = ok`、`type = normal`，以 `userId` 取每人最高分，依 `score` 由高到低、`playedAt` 由早到晚排序，第一名得獎。
2. **小隊獎**：`xmas_members` 依 `teamCode` 分組，每隊依 `joinedAt` 取最早的 5 位（同一 `userId` 只認最早一筆），加總每位隊員在上一步的最高分；總分最高者得獎（同分以「隊員最高分的最晚時間」較早者為準）。遊戲結算畫面「小隊」分頁的排名即為同一套計算。
3. 人工檢查前幾名個人與小隊的紀錄是否合理。
4. 用 Messaging API 推播通知得獎者（小隊獎要通知全隊每位隊員；隊員都已加好友）。推播前請先確認名單。
5. 依活動辦法的承諾刪除 `xmas_scores`、`xmas_members`、`xmas_opens` 資料。

---

## 四、端到端驗證

1. **LIFF App**：瀏覽器逐一開 `?type=478/box/belly/mindful`，確認呼吸圈擴縮秒數與「吸/屏/吐」文字、倒數同步，音效在階段轉換時響起，完成畫面與「再做一次 / 換一種 / 關閉」可用。
2. **N8N**：在 n8n 用 *Execute / Test*，或從 LINE 傳任意訊息 → 收到 4 選項 Flex 卡片（可看 n8n 執行紀錄確認）。
3. **整合**：加好友或傳訊息 → 收到卡片 → 點「4-7-8」→ LIFF 開啟 → 完成一輪 → 關閉。

---

## 後續階段（尚未實作）

- **組合有氧 + 手眼協調遊戲**：比照 `breathing/`、`step/` 的結構新增獨立 LIFF 頁面與 `?type=`，並在選單加按鈕。
  （**音樂節律步伐** 已完成，見 `step/`。）
- **AI 意圖/情緒判斷**：把 Code 節點的規則換成 AI 分類，依情緒給不同引導。
- **健康數據排程主動推送**：另開 n8n Schedule workflow，讀取穿戴/戒指數據達閾值時用 `push_message` 主動發送（需先確認數據來源 API）。
