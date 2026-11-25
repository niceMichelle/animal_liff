// 可選的動物夥伴（純外觀，不影響分數）。名稱與代表色取自 Circle 動物園的動物夥伴
// （N8N_Rag/workflow_f_animal_companion.json）。新增動物只要在這裡加一筆。
// team：隊伍名稱用的短名（例「林*華的阿柴隊」）；color：圍巾與介面點綴色；
// head：頭部 SVG 片段（座標配合 catcher() 的 viewBox 0 0 100 120，頭的中心約在 50,84）。
// ⚠️ key 若要增減，n8n「Team Logic」節點的 ANIMALS 也要一起改（隊名會用到）。

window.XMAS_ANIMALS = {
  shiba: {
    name: '熱血阿柴',
    team: '阿柴',
    color: '#F08A3C',
    head: `
      <path d="M30 70 L27 48 L44 62 Z M70 70 L73 48 L56 62 Z" fill="#e0782c" stroke="#7a3a12" stroke-width="2" stroke-linejoin="round"/>
      <path d="M32 64 L31 54 L39 61 Z M68 64 L69 54 L61 61 Z" fill="#ffd9b8"/>
      <ellipse cx="50" cy="84" rx="24" ry="22" fill="#f08a3c" stroke="#7a3a12" stroke-width="2"/>
      <path d="M30 88 C32 104 68 104 70 88 C64 96 58 92 50 92 C42 92 36 96 30 88 Z" fill="#fff4e6"/>
      <ellipse cx="41" cy="72" rx="4" ry="2" fill="#fff4e6"/>
      <ellipse cx="59" cy="72" rx="4" ry="2" fill="#fff4e6"/>
      <circle cx="41" cy="80" r="3.2" fill="#2a1a10"/>
      <circle cx="59" cy="80" r="3.2" fill="#2a1a10"/>
      <circle cx="42" cy="79" r="1" fill="#fff"/>
      <circle cx="60" cy="79" r="1" fill="#fff"/>
      <ellipse cx="50" cy="90" rx="4" ry="3" fill="#2a1a10"/>
      <path d="M50 93 Q46 98 43 96 M50 93 Q54 98 57 96" fill="none" stroke="#2a1a10" stroke-width="1.6" stroke-linecap="round"/>
      <ellipse cx="34" cy="90" rx="4" ry="2.5" fill="#ff9bb3" opacity=".6"/>
      <ellipse cx="66" cy="90" rx="4" ry="2.5" fill="#ff9bb3" opacity=".6"/>`,
  },

  rabbit: {
    name: '驚驚小兔',
    team: '小兔',
    color: '#F4B8C4',
    head: `
      <ellipse cx="24" cy="66" rx="7" ry="20" transform="rotate(-62 24 66)" fill="#fff6f8" stroke="#c97b8c" stroke-width="2"/>
      <ellipse cx="76" cy="66" rx="7" ry="20" transform="rotate(62 76 66)" fill="#fff6f8" stroke="#c97b8c" stroke-width="2"/>
      <ellipse cx="24" cy="66" rx="3" ry="14" transform="rotate(-62 24 66)" fill="#f4b8c4"/>
      <ellipse cx="76" cy="66" rx="3" ry="14" transform="rotate(62 76 66)" fill="#f4b8c4"/>
      <ellipse cx="50" cy="85" rx="23" ry="21" fill="#fff6f8" stroke="#c97b8c" stroke-width="2"/>
      <circle cx="41" cy="81" r="4.6" fill="#3a2230"/>
      <circle cx="59" cy="81" r="4.6" fill="#3a2230"/>
      <circle cx="42.5" cy="79.5" r="1.6" fill="#fff"/>
      <circle cx="60.5" cy="79.5" r="1.6" fill="#fff"/>
      <path d="M36 73 l6 -3 M64 73 l-6 -3" stroke="#c97b8c" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M47 89 h6 l-3 3 z" fill="#e2788f"/>
      <ellipse cx="50" cy="97" rx="4" ry="3.5" fill="#fff" stroke="#c97b8c" stroke-width="1.4"/>
      <path d="M50 93.5 V100" stroke="#c97b8c" stroke-width="1.2"/>
      <ellipse cx="34" cy="91" rx="4" ry="2.5" fill="#f4b8c4" opacity=".8"/>
      <ellipse cx="66" cy="91" rx="4" ry="2.5" fill="#f4b8c4" opacity=".8"/>`,
  },

  lion: {
    name: '霸氣獅王',
    team: '獅王',
    color: '#E8973A',
    head: `
      <g fill="#c8641f" stroke="#7a3a12" stroke-width="1.6">
        <circle cx="50" cy="56" r="10"/><circle cx="68" cy="62" r="10"/><circle cx="76" cy="80" r="10"/>
        <circle cx="72" cy="98" r="10"/><circle cx="58" cy="108" r="10"/><circle cx="42" cy="108" r="10"/>
        <circle cx="28" cy="98" r="10"/><circle cx="24" cy="80" r="10"/><circle cx="32" cy="62" r="10"/>
      </g>
      <circle cx="50" cy="83" r="25" fill="#e8973a"/>
      <circle cx="33" cy="64" r="6" fill="#f6c766" stroke="#7a3a12" stroke-width="1.6"/>
      <circle cx="67" cy="64" r="6" fill="#f6c766" stroke="#7a3a12" stroke-width="1.6"/>
      <ellipse cx="50" cy="84" rx="20" ry="19" fill="#f6c766" stroke="#7a3a12" stroke-width="2"/>
      <path d="M38 76 l7 2 M62 76 l-7 2" stroke="#7a3a12" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="42" cy="82" r="3" fill="#2a1a10"/>
      <circle cx="58" cy="82" r="3" fill="#2a1a10"/>
      <ellipse cx="50" cy="94" rx="9" ry="6" fill="#fff1cf"/>
      <path d="M46 89 h8 l-4 4 z" fill="#7a3a12"/>
      <path d="M50 93 Q46 98 43 96 M50 93 Q54 98 57 96" fill="none" stroke="#7a3a12" stroke-width="1.6" stroke-linecap="round"/>`,
  },

  raccoon: {
    name: '碎碎念阿浣',
    team: '阿浣',
    color: '#E8A87C',
    head: `
      <circle cx="32" cy="66" r="8" fill="#8d8a96" stroke="#3d3a46" stroke-width="2"/>
      <circle cx="68" cy="66" r="8" fill="#8d8a96" stroke="#3d3a46" stroke-width="2"/>
      <circle cx="32" cy="66" r="4" fill="#e8a87c"/>
      <circle cx="68" cy="66" r="4" fill="#e8a87c"/>
      <ellipse cx="50" cy="85" rx="24" ry="21" fill="#a9a6b2" stroke="#3d3a46" stroke-width="2"/>
      <path d="M28 82 C32 72 44 74 50 80 C56 74 68 72 72 82 C68 90 58 90 50 86 C42 90 32 90 28 82 Z" fill="#3d3a46"/>
      <circle cx="40" cy="82" r="3.2" fill="#fff"/>
      <circle cx="60" cy="82" r="3.2" fill="#fff"/>
      <circle cx="40.6" cy="82.4" r="1.8" fill="#1d1a24"/>
      <circle cx="60.6" cy="82.4" r="1.8" fill="#1d1a24"/>
      <ellipse cx="50" cy="96" rx="11" ry="7" fill="#f3f1f6"/>
      <ellipse cx="50" cy="92" rx="3.6" ry="2.6" fill="#1d1a24"/>
      <path d="M45 98 q2.5 2 5 0 q2.5 2 5 0" fill="none" stroke="#1d1a24" stroke-width="1.5" stroke-linecap="round"/>`,
  },
};

window.DEFAULT_ANIMAL = 'shiba';

window.XmasArt = {
  // 動物雙手把聖誕襪高舉過頭，襪口朝上接禮物。接到東西時襪子（.sock）鼓起來的動畫由 CSS 控制
  catcher(key) {
    const a = window.XMAS_ANIMALS[key] || window.XMAS_ANIMALS[window.DEFAULT_ANIMAL];
    return `
      <svg viewBox="0 0 100 120" aria-hidden="true">
        <path d="M30 86 C22 70 18 40 22 22 M70 86 C78 70 82 40 78 22" fill="none" stroke="${a.color}" stroke-width="9" stroke-linecap="round"/>
        <g class="sock">
          <path d="M26 18 H74 V40 C74 46 78 50 86 52 C96 55 94 70 82 70 H56 C38 70 28 60 26 48 Z" fill="#d9283f" stroke="#7d0f22" stroke-width="2" stroke-linejoin="round"/>
          <path d="M40 34 l4 4 l4 -4 l4 4 l4 -4 l4 4 l4 -4" fill="none" stroke="#2f8f5b" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M34 52 l5 5 M44 56 l5 5 M58 58 l5 5" stroke="#ffd7dc" stroke-width="2" stroke-linecap="round" opacity=".55"/>
          <path d="M80 54 C88 56 90 64 84 66" fill="none" stroke="#fffaf0" stroke-width="5" stroke-linecap="round"/>
          <rect x="20" y="6" width="60" height="16" rx="8" fill="#fffaf0" stroke="#d8d2c4" stroke-width="2"/>
          <circle cx="28" cy="10" r="2" fill="#e9e3d6"/><circle cx="44" cy="17" r="2" fill="#e9e3d6"/>
          <circle cx="60" cy="11" r="2" fill="#e9e3d6"/><circle cx="72" cy="17" r="2" fill="#e9e3d6"/>
        </g>
        <ellipse cx="21" cy="18" rx="7" ry="6" fill="${a.color}" stroke="#3d2a1e" stroke-width="1.6"/>
        <ellipse cx="79" cy="18" rx="7" ry="6" fill="${a.color}" stroke="#3d2a1e" stroke-width="1.6"/>
        ${a.head}
        <path d="M30 104 C40 110 60 110 70 104 L72 112 C60 118 40 118 28 112 Z" fill="${a.color}" stroke="#3d2a1e" stroke-width="1.6"/>
        <path d="M60 110 L64 120 L70 118 L66 108 Z" fill="${a.color}" stroke="#3d2a1e" stroke-width="1.4"/>
      </svg>`;
  },

  // 只有頭（選動物、隊伍成員用）
  face(key) {
    const a = window.XMAS_ANIMALS[key] || window.XMAS_ANIMALS[window.DEFAULT_ANIMAL];
    return `<svg viewBox="10 46 80 72" aria-hidden="true">${a.head}
      <path d="M30 104 C40 110 60 110 70 104 L72 112 C60 118 40 118 28 112 Z" fill="${a.color}" stroke="#3d2a1e" stroke-width="1.6"/></svg>`;
  },

  // 故事主持人：Circle 動物園導覽員史蒂夫（戴著聖誕帽）
  steve: `
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <path d="M22 100 C22 80 34 72 50 72 C66 72 78 80 78 100 Z" fill="#4c7a52" stroke="#2a4a2e" stroke-width="2"/>
      <path d="M42 72 L50 84 L58 72" fill="#f3e9d2" stroke="#2a4a2e" stroke-width="1.6"/>
      <circle cx="50" cy="52" r="20" fill="#f6d2b0" stroke="#8a5a3a" stroke-width="2"/>
      <path d="M30 40 C32 18 70 14 72 38 C70 30 60 26 50 28 C40 26 32 32 30 40 Z" fill="#d9283f" stroke="#7d0f22" stroke-width="2"/>
      <path d="M68 34 C78 28 84 34 86 42" fill="none" stroke="#d9283f" stroke-width="7" stroke-linecap="round"/>
      <circle cx="87" cy="45" r="5" fill="#fffaf0"/>
      <rect x="27" y="36" width="46" height="8" rx="4" fill="#fffaf0"/>
      <circle cx="43" cy="52" r="2.4" fill="#3a2a20"/>
      <circle cx="57" cy="52" r="2.4" fill="#3a2a20"/>
      <path d="M40 62 C44 58 56 58 60 62 C56 66 44 66 40 62 Z" fill="#8a5a3a"/>
      <path d="M44 66 Q50 70 56 66" fill="none" stroke="#8a5a3a" stroke-width="1.6" stroke-linecap="round"/>
      <ellipse cx="38" cy="58" rx="3.5" ry="2" fill="#ff9bb3" opacity=".6"/>
      <ellipse cx="62" cy="58" rx="3.5" ry="2" fill="#ff9bb3" opacity=".6"/>
      <rect x="32" y="84" width="14" height="9" rx="2" fill="#fffaf0" stroke="#2a4a2e" stroke-width="1.2"/>
      <circle cx="39" cy="88.5" r="2.6" fill="none" stroke="#4c7a52" stroke-width="1.4"/>
    </svg>`,
};
