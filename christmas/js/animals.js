// 可選的動物夥伴（純外觀，不影響分數）。名稱與代表色取自 Circle 動物園的動物夥伴
// （N8N_Rag/workflow_f_animal_companion.json），造型與配色依官方角色卡繪製（扁平、無黑框）。新增動物只要在這裡加一筆。
// team：隊伍名稱用的短名（例「林*華的阿柴隊」）；color：介面點綴色（選動物的框）；
// fur：主要毛色；line：圍巾的細描邊；scarf：圍巾顏色；
// head：頭部 SVG 片段（座標配合 catcher() 的 viewBox 0 0 100 120，頭的中心約在 50,85）。
// ⚠️ key 若要增減，n8n「Team Logic」節點的 ANIMALS 也要一起改（隊名會用到）。

window.XMAS_ANIMALS = {
  // 熱血阿柴：橘毛、白色豆豆眉、圓眼睛、皺眉嘴、白色大臉頰、紅圍巾
  shiba: {
    name: '熱血阿柴',
    team: '阿柴',
    color: '#F08A3C',
    fur: '#ef9d52',
    line: '#c7763a',
    scarf: '#d84f33',
    head: `
      <path d="M27 74 L29 52 L45 64 Z M73 74 L71 52 L55 64 Z" fill="#ef9d52"/>
      <path d="M31 68 L32 58 L40 64 Z M69 68 L68 58 L60 64 Z" fill="#e2833a"/>
      <ellipse cx="50" cy="85" rx="26" ry="21" fill="#ef9d52"/>
      <path d="M24 90 C30 85 40 88 46 83 L54 83 C60 88 70 85 76 90 C76 101 64 108 50 107 C36 108 24 101 24 90 Z" fill="#ffffff"/>
      <ellipse cx="42" cy="74" rx="3.6" ry="5" transform="rotate(-25 42 74)" fill="#ffffff"/>
      <ellipse cx="58" cy="74" rx="3.6" ry="5" transform="rotate(25 58 74)" fill="#ffffff"/>
      <ellipse cx="40" cy="81.5" rx="3.4" ry="3.8" fill="#4a2e22"/>
      <ellipse cx="60" cy="81.5" rx="3.4" ry="3.8" fill="#4a2e22"/>
      <circle cx="41.2" cy="80.2" r="1.2" fill="#ffffff"/>
      <circle cx="61.2" cy="80.2" r="1.2" fill="#ffffff"/>
      <path d="M44.5 87 Q50 84.5 55.5 87 Q54 92.5 50 92.5 Q46 92.5 44.5 87 Z" fill="#4a2e22"/>
      <path d="M43 99 Q46.5 94.5 50 96.5 Q53.5 94.5 57 99" fill="none" stroke="#5a3420" stroke-width="1.8" stroke-linecap="round"/>`,
  },

  // 緊繃長頸鹿：黃毛橘斑、頭頂兩支咖啡色小角、閉眼有點緊張的眉、嘴角叼著一片葉子、綠圍巾
  giraffe: {
    name: '緊繃長頸鹿',
    team: '長頸鹿',
    color: '#E3B23C',
    fur: '#f2c043',
    line: '#24724a',
    scarf: '#2f8f5b',
    head: `
      <path d="M43 67 L40 55 M57 67 L60 55" stroke="#5a2e1a" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="39.5" cy="53.5" r="3.6" fill="#5a2e1a"/>
      <circle cx="60.5" cy="53.5" r="3.6" fill="#5a2e1a"/>
      <ellipse cx="27" cy="74" rx="10" ry="4.6" transform="rotate(-22 27 74)" fill="#f2c043"/>
      <ellipse cx="73" cy="74" rx="10" ry="4.6" transform="rotate(22 73 74)" fill="#f2c043"/>
      <ellipse cx="28" cy="74" rx="5.5" ry="2.2" transform="rotate(-22 28 74)" fill="#e8a33a"/>
      <ellipse cx="72" cy="74" rx="5.5" ry="2.2" transform="rotate(22 72 74)" fill="#e8a33a"/>
      <ellipse cx="50" cy="83" rx="21" ry="20" fill="#f2c043"/>
      <path d="M36 70 Q42 66 45 71 Q42 75 37 74 Z" fill="#e8862a"/>
      <path d="M59 72 Q64 70 66 75 Q62 78 59 76 Z" fill="#e8862a"/>
      <ellipse cx="50" cy="96" rx="15" ry="10" fill="#f7d67a"/>
      <path d="M37.5 80 L44 77.8 M62.5 80 L56 77.8" stroke="#5a2e1a" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M37 84 Q41 87.5 45 84 M55 84 Q59 87.5 63 84" fill="none" stroke="#5a2e1a" stroke-width="2" stroke-linecap="round"/>
      <circle cx="46" cy="94" r="1.3" fill="#9a6a30"/>
      <circle cx="54" cy="94" r="1.3" fill="#9a6a30"/>
      <path d="M44.5 101 Q50 98.5 55.5 101" fill="none" stroke="#5a2e1a" stroke-width="1.8" stroke-linecap="round"/>
      <ellipse cx="58" cy="102.5" rx="4.6" ry="2.6" transform="rotate(25 58 102.5)" fill="#8cbf7a"/>
      <path d="M55 101 L61.5 104.5" stroke="#6a9e5a" stroke-width="0.8" stroke-linecap="round"/>`,
  },

  // 大象媽媽：灰色大臉、兩側大大的淺灰耳朵、瞇眼微笑、粉紅腮紅、捲起的鼻子托著一顆紅蘋果、粉紅圍巾
  elephant: {
    name: '大象媽媽',
    team: '大象',
    color: '#E6A0B8',
    fur: '#c6c6c6',
    line: '#c97f98',
    scarf: '#e6a0b8',
    head: `
      <ellipse cx="27" cy="82" rx="13" ry="16" transform="rotate(-10 27 82)" fill="#dadada" stroke="#bdbdbd" stroke-width="1"/>
      <ellipse cx="73" cy="82" rx="13" ry="16" transform="rotate(10 73 82)" fill="#dadada" stroke="#bdbdbd" stroke-width="1"/>
      <path d="M50 88 C50 98 54 103 61 98" fill="none" stroke="#a9a9a9" stroke-width="10" stroke-linecap="round"/>
      <ellipse cx="50" cy="81" rx="20" ry="20" fill="#c6c6c6"/>
      <path d="M50 88 C50 98 54 103 61 98" fill="none" stroke="#c6c6c6" stroke-width="8" stroke-linecap="round"/>
      <path d="M46.5 93 h7 M47.5 97.5 h6" stroke="#adadad" stroke-width="1" stroke-linecap="round"/>
      <circle cx="63.5" cy="92.5" r="3.8" fill="#e86a6a"/>
      <path d="M63.5 89 q0.5 -2.5 2.5 -3 M63.5 89 q-1.8 -1 -3 0" fill="none" stroke="#6a9e5a" stroke-width="1" stroke-linecap="round"/>
      <path d="M38 79 Q41.5 75.5 45 79 M55 79 Q58.5 75.5 62 79" fill="none" stroke="#3a3a3a" stroke-width="1.9" stroke-linecap="round"/>
      <ellipse cx="37" cy="86" rx="3.8" ry="2.3" fill="#f2b8c4" opacity=".8"/>
      <ellipse cx="63" cy="86" rx="3.8" ry="2.3" fill="#f2b8c4" opacity=".8"/>`,
  },

  // 碎碎念阿浣：灰毛、大大的深灰眼圈、小眼睛有點擔心、白色口鼻、兩側毛蓬蓬
  raccoon: {
    name: '碎碎念阿浣',
    team: '阿浣',
    color: '#E8A87C',
    fur: '#9a999b',
    line: '#7a787b',
    scarf: '#E8A87C',
    head: `
      <path d="M30 72 L31 54 L44 65 Z M70 72 L69 54 L56 65 Z" fill="#a8a7a9"/>
      <path d="M33 66 L34 58 L40 63 Z M67 66 L66 58 L60 63 Z" fill="#f2c9cf"/>
      <path d="M28 82 L17 87 L26 90 L19 96 L30 95 Z M72 82 L83 87 L74 90 L81 96 L70 95 Z" fill="#a8a7a9"/>
      <ellipse cx="50" cy="85" rx="25" ry="21" fill="#a8a7a9"/>
      <ellipse cx="40" cy="83" rx="9.5" ry="8" transform="rotate(-12 40 83)" fill="#807e81"/>
      <ellipse cx="60" cy="83" rx="9.5" ry="8" transform="rotate(12 60 83)" fill="#807e81"/>
      <circle cx="41.5" cy="86" r="2.6" fill="#1d1a24"/>
      <circle cx="58.5" cy="86" r="2.6" fill="#1d1a24"/>
      <circle cx="42.2" cy="85.2" r="0.9" fill="#ffffff"/>
      <circle cx="59.2" cy="85.2" r="0.9" fill="#ffffff"/>
      <path d="M37.5 89.5 Q41.5 91 45 89.5 M55 89.5 Q58.5 91 62.5 89.5" fill="none" stroke="#5f5d61" stroke-width="1.2" stroke-linecap="round"/>
      <ellipse cx="50" cy="97" rx="7.5" ry="6.5" fill="#efeef1"/>
      <ellipse cx="50" cy="94.5" rx="3" ry="2" fill="#1d1a24"/>
      <path d="M50 99 Q52.5 100.5 54.5 98.5" fill="none" stroke="#1d1a24" stroke-width="1.3" stroke-linecap="round"/>`,
  },
};

window.DEFAULT_ANIMAL = 'shiba';

function animalOf(key) {
  return window.XMAS_ANIMALS[key] || window.XMAS_ANIMALS[window.DEFAULT_ANIMAL];
}

function scarfOf(a) {
  return `<path d="M30 104 C40 110 60 110 70 104 L72 112 C60 118 40 118 28 112 Z" fill="${a.scarf}" stroke="${a.line}" stroke-width="1.2"/>`;
}

window.XmasArt = {
  // 畫布左右各多留 30 單位（viewBox -30～130），聖誕襪變大時才不會超出畫布被切掉；
  // CSS 會把 svg 放寬成 160% 並往左移 30%，所以動物在畫面上的大小與位置不變。
  // 動物頭頂著聖誕襪（不畫手），襪口朝上接禮物。接到東西時襪子（.sock）鼓起來、魔法大襪子時外層（.sock-wrap）變寬，動畫都由 CSS 控制
  catcher(key) {
    const a = animalOf(key);
    return `
      <svg viewBox="-30 0 160 120" aria-hidden="true">
        <g class="sock-wrap"><g class="sock">
          <path d="M26 18 H74 V40 C74 46 78 50 86 52 C96 55 94 70 82 70 H56 C38 70 28 60 26 48 Z" fill="#d9283f" stroke="#7d0f22" stroke-width="2" stroke-linejoin="round"/>
          <path d="M40 34 l4 4 l4 -4 l4 4 l4 -4 l4 4 l4 -4" fill="none" stroke="#2f8f5b" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M34 52 l5 5 M44 56 l5 5 M58 58 l5 5" stroke="#ffd7dc" stroke-width="2" stroke-linecap="round" opacity=".55"/>
          <path d="M80 54 C88 56 90 64 84 66" fill="none" stroke="#fffaf0" stroke-width="5" stroke-linecap="round"/>
          <rect x="20" y="6" width="60" height="16" rx="8" fill="#fffaf0" stroke="#d8d2c4" stroke-width="2"/>
          <circle cx="28" cy="10" r="2" fill="#e9e3d6"/><circle cx="44" cy="17" r="2" fill="#e9e3d6"/>
          <circle cx="60" cy="11" r="2" fill="#e9e3d6"/><circle cx="72" cy="17" r="2" fill="#e9e3d6"/>
        </g></g>
        ${a.head}
        ${scarfOf(a)}
        <path d="M60 110 L64 120 L70 118 L66 108 Z" fill="${a.scarf}" stroke="${a.line}" stroke-width="1.2"/>
      </svg>`;
  },

  // 只有頭（選動物、隊伍成員、故事用）
  face(key) {
    const a = animalOf(key);
    return `<svg viewBox="10 46 80 72" aria-hidden="true">${a.head}${scarfOf(a)}</svg>`;
  },

  // 故事主持人：Circle 動物園導覽員史蒂夫（Michelle 提供的圖，放在 christmas/img/Steve.png；GitHub Pages 檔名分大小寫）
  steve: 'img/Steve.png',
};
