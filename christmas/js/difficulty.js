// 兩種難度（由 ?type= 指定，預設 normal）。新增難度只要在這裡加一筆。
// fall*：物件從畫面頂端掉到聖誕襪的毫秒（開局 → 結束線性縮短）；gap*：兩次掉落的間隔毫秒；
// badRate：掉出壞物件的機率；maxFalling：同時最多幾個在空中；
// catchW：聖誕襪左右各能接住多寬（畫面寬度的比例）；moveSpeed：動物每秒最多移動幾個畫面寬（只影響操作手感）。
// powers：每局各道具出現幾次（時間在 powerFrom～powerTo 毫秒間隨機）；bigMs／bigMul：魔法大襪子的持續毫秒與接取範圍倍率。
// ⚠️ powers 若要改，n8n「Validate & Rank」的 POWERS（每局上限）也要一起改。
// ⚠️ 計入活動的難度在 js/event.js 的 types 與 n8n「Validate & Rank」的 EVENT_TYPES，兩邊要一致。

window.XMAS_DIFFICULTY = {
  easy: {
    name: '練習',
    desc: '慢慢掉，先熟悉手感（不計入活動）',
    duration: 30,
    fallStart: 2800, fallEnd: 2000,
    gapStart: 1000,  gapEnd: 700,
    badRate: 0.15,
    maxFalling: 2,
    catchW: 0.15,
    moveSpeed: 2.2,
    powers: { bigsock: 1, hat: 1 },
    powerFrom: 8000, powerTo: 22000,
    bigMs: 5000, bigMul: 1.6,
  },
  normal: {
    name: '挑戰',
    desc: '越後面越快，煤炭和雪球也變多',
    duration: 30,
    fallStart: 1700, fallEnd: 900,    // 實測後調快兩次（2300/1350 → 1900/1050 → 1700/900）
    gapStart: 750,   gapEnd: 400,
    badRate: 0.3,
    maxFalling: 3,
    catchW: 0.13,
    moveSpeed: 2.6,
    powers: { bigsock: 1, hat: 1 },
    powerFrom: 8000, powerTo: 22000,
    bigMs: 5000, bigMul: 1.6,
  },
};

window.DEFAULT_PATTERN = 'normal';

// 依分數給稱號（由低到高，取第一個 score < max 的）。加入道具後高分端約多 15～25%，門檻已跟著調高。
window.XMAS_TITLES = [
  { max: 250,      title: '小小聖誕幫手' },
  { max: 550,      title: '襪子收藏家' },
  { max: 1000,     title: '禮物快遞員' },
  { max: Infinity, title: '平安夜英雄' },
];
