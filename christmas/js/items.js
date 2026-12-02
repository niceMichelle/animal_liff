// Circle 聖誕禮物雨的掉落物。新增物件只要在這裡加一筆，引擎與圖鑑會自動套用。
// good：接到加分（加入 Combo 倍率）；bad：接到扣分、Combo 歸零。
// power：道具（不加分、不影響 Combo、沒接到也沒關係），每局出現次數固定，由 difficulty.js 的 powers 設定；desc：圖鑑說明。
// weight：同一陣營內被抽中的機率權重；fallMul：掉落時間倍率（越小掉越快）。
// svg：viewBox 0 0 100 100。
// ⚠️ 分數（points、good）若要改，n8n「Validate & Rank」節點的 ITEMS 也要一起改，否則成績會被判定異常；
//    道具的 key 與每局次數則對應該節點的 POWERS。

// 禮物盒正面的 Circle logo（由 Michelle 提供 SVG，放在 christmas/img/circle-logo.svg）。
// 用 <image> 載入：以圖片方式載入的 SVG 不會執行檔案裡的腳本。
const CIRCLE_LOGO = 'img/circle-logo.svg';

window.XMAS_ITEMS = {
  gift: {
    name: 'Circle 禮物',
    good: true,
    points: 10,
    weight: 4,
    fallMul: 1,
    svg: `
      <svg viewBox="0 0 100 100">
        <path d="M50 22 C40 8 24 10 28 20 C31 27 44 25 50 22 Z M50 22 C60 8 76 10 72 20 C69 27 56 25 50 22 Z" fill="#e8455a" stroke="#ffd7dc" stroke-width="2" stroke-linejoin="round"/>
        <rect x="12" y="24" width="76" height="18" rx="4" fill="#c7243f" stroke="#ffd7dc" stroke-width="2"/>
        <rect x="18" y="42" width="64" height="48" rx="4" fill="#e8455a" stroke="#ffd7dc" stroke-width="2"/>
        <rect x="44" y="24" width="12" height="66" fill="#ffd76a"/>
        <circle cx="50" cy="66" r="16" fill="#fffaf0"/>
        <image href="${CIRCLE_LOGO}" x="37" y="53" width="26" height="26" preserveAspectRatio="xMidYMid meet"/>
      </svg>`,
  },

  candy: {
    name: '拐杖糖',
    good: true,
    points: 10,
    weight: 3,
    fallMul: 1,
    svg: `
      <svg viewBox="0 0 100 100">
        <path d="M62 92 V34 C62 14 36 12 34 32" fill="none" stroke="#fffaf0" stroke-width="16" stroke-linecap="round"/>
        <path d="M62 92 V34 C62 14 36 12 34 32" fill="none" stroke="#e8455a" stroke-width="16" stroke-linecap="round" stroke-dasharray="7 9"/>
        <path d="M62 92 V34 C62 14 36 12 34 32" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="4" stroke-linecap="round" transform="translate(-3 0)"/>
      </svg>`,
  },

  bell: {
    name: '金鈴鐺',
    good: true,
    points: 20,
    weight: 1,
    fallMul: 0.82,
    svg: `
      <svg viewBox="0 0 100 100">
        <path d="M38 12 C30 6 24 14 30 18 M62 12 C70 6 76 14 70 18" fill="none" stroke="#2f8f5b" stroke-width="5" stroke-linecap="round"/>
        <circle cx="50" cy="16" r="6" fill="#e8455a"/>
        <path d="M50 20 C30 20 26 40 26 56 C26 66 18 72 16 78 H84 C82 72 74 66 74 56 C74 40 70 20 50 20 Z" fill="#ffcf4a" stroke="#fff1b8" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M36 34 C34 44 34 54 33 62" fill="none" stroke="#fff6cf" stroke-width="4" stroke-linecap="round" opacity=".7"/>
        <rect x="14" y="76" width="72" height="8" rx="4" fill="#e8b02e"/>
        <circle cx="50" cy="90" r="7" fill="#c98f1c"/>
      </svg>`,
  },

  coal: {
    name: '煤炭',
    good: false,
    points: 15,
    weight: 1,
    fallMul: 1,
    svg: `
      <svg viewBox="0 0 100 100">
        <path d="M20 58 L28 30 L52 18 L76 28 L86 54 L74 80 L44 86 L22 76 Z" fill="#2a2830" stroke="#6d6878" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M28 30 L46 44 L52 18 M46 44 L86 54 M46 44 L44 86" fill="none" stroke="#4a4654" stroke-width="2"/>
        <circle cx="38" cy="58" r="4" fill="#ff5d6e"/>
        <circle cx="62" cy="58" r="4" fill="#ff5d6e"/>
        <path d="M40 70 Q50 64 60 70" fill="none" stroke="#ff5d6e" stroke-width="3" stroke-linecap="round"/>
      </svg>`,
  },

  snowball: {
    name: '雪球',
    good: false,
    points: 10,
    weight: 1,
    fallMul: 1.1,
    svg: `
      <svg viewBox="0 0 100 100">
        <circle cx="50" cy="52" r="34" fill="#eef4ff" stroke="#9fb6e0" stroke-width="2.5"/>
        <path d="M28 44 C34 30 48 24 60 26" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".9"/>
        <circle cx="62" cy="62" r="5" fill="#c9d7f2"/>
        <circle cx="40" cy="70" r="3.5" fill="#c9d7f2"/>
        <path d="M38 52 l6 -4 M62 48 l-6 -4" stroke="#5b6d94" stroke-width="3" stroke-linecap="round"/>
        <path d="M42 62 Q50 58 58 62" fill="none" stroke="#5b6d94" stroke-width="3" stroke-linecap="round"/>
      </svg>`,
  },

  // —— 道具 ——
  bigsock: {
    name: '魔法大襪子',
    power: true,
    desc: '5 秒變大',
    points: 0,
    weight: 0,
    fallMul: 1.05,
    svg: `
      <svg viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="46" fill="#fff3b0" opacity=".35"/>
        <path d="M30 18 H66 V44 C66 50 70 54 78 56 C90 59 88 78 74 78 H50 C36 78 30 68 30 56 Z" fill="#2f8f5b" stroke="#c9f0d6" stroke-width="2.5" stroke-linejoin="round"/>
        <circle cx="48" cy="42" r="11" fill="#fffaf0"/>
        <image href="${CIRCLE_LOGO}" x="38" y="32" width="20" height="20" preserveAspectRatio="xMidYMid meet"/>
        <rect x="24" y="10" width="48" height="14" rx="7" fill="#fffaf0" stroke="#d8d2c4" stroke-width="2"/>
        <path d="M84 14 l2.5 6 l6 2.5 l-6 2.5 l-2.5 6 l-2.5 -6 l-6 -2.5 l6 -2.5 Z M14 62 l2 4.5 l4.5 2 l-4.5 2 l-2 4.5 l-2 -4.5 l-4.5 -2 l4.5 -2 Z" fill="#ffe27a"/>
      </svg>`,
  },

  hat: {
    name: '暖暖帽',
    power: true,
    desc: '擋 1 次',
    points: 0,
    weight: 0,
    fallMul: 1.05,
    svg: `
      <svg viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="46" fill="#fff3b0" opacity=".35"/>
        <path d="M22 70 C22 40 36 22 58 20 C72 19 80 30 82 40 L74 44 C70 36 64 34 60 38 C70 46 78 58 78 70 Z" fill="#d9283f" stroke="#ffd7dc" stroke-width="2.5" stroke-linejoin="round"/>
        <circle cx="76" cy="44" r="9" fill="#fffaf0" stroke="#d8d2c4" stroke-width="2"/>
        <rect x="16" y="66" width="68" height="16" rx="8" fill="#fffaf0" stroke="#d8d2c4" stroke-width="2"/>
        <circle cx="28" cy="74" r="2" fill="#e9e3d6"/><circle cx="46" cy="73" r="2" fill="#e9e3d6"/><circle cx="64" cy="75" r="2" fill="#e9e3d6"/>
      </svg>`,
  },
};
