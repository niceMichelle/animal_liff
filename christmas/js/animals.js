// 可選的動物夥伴（純外觀，不影響分數）。名稱與代表色取自 Circle 動物園的動物夥伴
// （N8N_Rag/workflow_f_animal_companion.json），造型與配色依官方角色卡繪製（扁平、無黑框）。新增動物只要在這裡加一筆。
// team：隊伍名稱用的短名（例「林*華的阿柴隊」）；color：介面點綴色（選動物的框）；
// fur：手臂與手掌的毛色；line：手掌與圍巾的細描邊；scarf：圍巾顏色；
// head：頭部 SVG 片段（座標配合 catcher() 的 viewBox 0 0 100 120，頭的中心約在 50,85）。
// ⚠️ key 若要增減，n8n「Team Logic」節點的 ANIMALS 也要一起改（隊名會用到）。

window.XMAS_ANIMALS = {
  // 熱血阿柴：橘毛、白色豆豆眉、瞇眼皺眉、白色大臉頰、紅圍巾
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
      <path d="M34 80 Q39 84 44 81 M56 81 Q61 84 66 80" fill="none" stroke="#5a3420" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M44.5 87 Q50 84.5 55.5 87 Q54 92.5 50 92.5 Q46 92.5 44.5 87 Z" fill="#4a2e22"/>
      <path d="M43 99 Q46.5 94.5 50 96.5 Q53.5 94.5 57 99" fill="none" stroke="#5a3420" stroke-width="1.8" stroke-linecap="round"/>`,
  },

  // 驚驚小兔：白毛、粉紅內耳、閉眼睡覺（長眠體質）、小粉鼻、灰色細線
  rabbit: {
    name: '驚驚小兔',
    team: '小兔',
    color: '#F4B8C4',
    fur: '#ffffff',
    line: '#c9cdd2',
    scarf: '#f4b8c4',
    head: `
      <ellipse cx="25" cy="70" rx="7.5" ry="21" transform="rotate(-58 25 70)" fill="#ffffff" stroke="#c9cdd2" stroke-width="1.4"/>
      <ellipse cx="75" cy="70" rx="7.5" ry="21" transform="rotate(58 75 70)" fill="#ffffff" stroke="#c9cdd2" stroke-width="1.4"/>
      <ellipse cx="25" cy="70" rx="3.4" ry="15" transform="rotate(-58 25 70)" fill="#ec9a9a"/>
      <ellipse cx="75" cy="70" rx="3.4" ry="15" transform="rotate(58 75 70)" fill="#ec9a9a"/>
      <ellipse cx="50" cy="86" rx="24" ry="21" fill="#ffffff"/>
      <path d="M46 67 l2 -4 l1.5 4 l2 -3 l1 3.5" fill="none" stroke="#6b6e70" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M34 84 Q39.5 89 45 84 M55 84 Q60.5 89 66 84" fill="none" stroke="#6b6e70" stroke-width="2" stroke-linecap="round"/>
      <ellipse cx="50" cy="92" rx="2.6" ry="1.9" fill="#ec8a9a"/>
      <path d="M47 96 Q50 98.5 53 96" fill="none" stroke="#6b6e70" stroke-width="1.4" stroke-linecap="round"/>
      <path d="M29 92 l-6 1 M71 92 l6 1" stroke="#a7abaf" stroke-width="1.2" stroke-linecap="round"/>
      <ellipse cx="35" cy="93" rx="3.6" ry="2.2" fill="#f4b8c4" opacity=".7"/>
      <ellipse cx="65" cy="93" rx="3.6" ry="2.2" fill="#f4b8c4" opacity=".7"/>`,
  },

  // 霸氣獅王：火焰般的橘色鬃毛、黃色圓角方臉、張大嘴吼叫
  lion: {
    name: '霸氣獅王',
    team: '獅王',
    color: '#E8973A',
    fur: '#f0b51d',
    line: '#d39410',
    scarf: '#2f8f5b',
    head: `
      <path d="M50.0 55.5 L58.0 64.5 L70.3 62.4 L70.3 74.1 L81.1 79.9 L73.1 88.8 L77.4 99.7 L65.1 101.7 L60.8 112.7 L50.0 106.8 L39.2 112.7 L34.9 101.7 L22.6 99.7 L26.9 88.8 L18.9 79.9 L29.7 74.1 L29.7 62.4 L42.0 64.5 Z" fill="#ea8a35" stroke="#ea8a35" stroke-width="3" stroke-linejoin="round"/>
      <path d="M66 66 l5 -5 M73 80 l6 -1 M27 76 l-5 -3" stroke="#f2ab6a" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M35 68 l-2 -7 l5 4 Z M65 68 l2 -7 l-5 4 Z" fill="#f0b51d"/>
      <rect x="29" y="66" width="42" height="38" rx="16" fill="#f0b51d"/>
      <path d="M38 75 l7 -1.5 M55 74.5 l7 1.5" stroke="#6b3a1f" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="41" cy="81" r="3" fill="#6b3a1f"/>
      <circle cx="59" cy="81" r="3" fill="#6b3a1f"/>
      <rect x="45.5" y="85" width="9" height="3.6" rx="1.8" fill="#6b3a1f"/>
      <path d="M40 92 Q50 89 60 92 Q60 103 50 103 Q40 103 40 92 Z" fill="#e0474b"/>
      <path d="M43 98 Q50 94 57 98 Q55 102.5 50 102.5 Q45 102.5 43 98 Z" fill="#e8878a"/>
      <path d="M44 91.5 v2.6 M56 91.5 v2.6" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round"/>`,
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
  // 動物雙手把聖誕襪高舉過頭，襪口朝上接禮物。接到東西時襪子（.sock）鼓起來的動畫由 CSS 控制
  catcher(key) {
    const a = animalOf(key);
    return `
      <svg viewBox="0 0 100 120" aria-hidden="true">
        <path d="M30 86 C22 70 18 40 22 22 M70 86 C78 70 82 40 78 22" fill="none" stroke="${a.fur}" stroke-width="9" stroke-linecap="round"/>
        <g class="sock">
          <path d="M26 18 H74 V40 C74 46 78 50 86 52 C96 55 94 70 82 70 H56 C38 70 28 60 26 48 Z" fill="#d9283f" stroke="#7d0f22" stroke-width="2" stroke-linejoin="round"/>
          <path d="M40 34 l4 4 l4 -4 l4 4 l4 -4 l4 4 l4 -4" fill="none" stroke="#2f8f5b" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M34 52 l5 5 M44 56 l5 5 M58 58 l5 5" stroke="#ffd7dc" stroke-width="2" stroke-linecap="round" opacity=".55"/>
          <path d="M80 54 C88 56 90 64 84 66" fill="none" stroke="#fffaf0" stroke-width="5" stroke-linecap="round"/>
          <rect x="20" y="6" width="60" height="16" rx="8" fill="#fffaf0" stroke="#d8d2c4" stroke-width="2"/>
          <circle cx="28" cy="10" r="2" fill="#e9e3d6"/><circle cx="44" cy="17" r="2" fill="#e9e3d6"/>
          <circle cx="60" cy="11" r="2" fill="#e9e3d6"/><circle cx="72" cy="17" r="2" fill="#e9e3d6"/>
        </g>
        <ellipse cx="21" cy="18" rx="7" ry="6" fill="${a.fur}" stroke="${a.line}" stroke-width="1.4"/>
        <ellipse cx="79" cy="18" rx="7" ry="6" fill="${a.fur}" stroke="${a.line}" stroke-width="1.4"/>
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
