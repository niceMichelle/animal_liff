// LIFF 整合：初始化、登入、解析 ?type= / ?team=、分享分數與隊伍邀請、關閉視窗。
// 與 halloween/js/liff-init.js 相同架構，只是讀 XMAS_DIFFICULTY。非 LINE 環境（瀏覽器直開）會 fallback 成 standalone。

// ⬇️ 在 LINE Developers Console 為「Circle 聖誕禮物雨」建立 LIFF App 後，把這裡換成該 LIFF ID。
const LIFF_ID = '2005860539-gcagAgkr';

window.AppLiff = {
  ready: false,
  standalone: true,
  profile: null,

  // 從一段字串取出參數，可吃 "?type=hard"、"type=hard"、"/?type=hard"、"/path?type=hard"。
  _readParam(s, name) {
    if (!s) return null;
    const i = s.indexOf('?');
    const q = i >= 0 ? s.slice(i + 1) : s;
    return new URLSearchParams(q).get(name);
  },

  // 讀網址參數（?type=、?team=、?src= 等）。網址上沒有時，改用外部瀏覽器登入前暫存的值（見 _stashParams）。
  param(name) {
    const v = this._urlParam(name);
    if (v) return v;
    return (this._restored && this._restored[name]) || null;
  },

  // —— 外部瀏覽器登入會弄丟網址參數 ——
  // 在 LINE 以外打開時要先 liff.login()，從 LINE 登入頁回來後網址上的 src／team／type 會不見
  // （實測：帶 ?src= 從外部瀏覽器進來，事件記成未帶 src）。所以登入前先暫存，回來後讀回來、讀完就刪。
  _restored: null,
  _STASH_KEY: 'xmas-liff-params',
  _STASH_NAMES: ['src', 'team', 'type'],
  _STASH_TTL: 15 * 60 * 1000,   // 15 分鐘內登入回來才算數，避免舊的值套到之後無關的開啟

  _stashParams() {
    const p = {};
    this._STASH_NAMES.forEach((k) => { const v = this.param(k); if (v) p[k] = String(v).slice(0, 64); });
    if (!Object.keys(p).length) return;
    try { localStorage.setItem(this._STASH_KEY, JSON.stringify({ at: Date.now(), p })); } catch (_) { /* 不能存就算了 */ }
  },

  _restoreParams() {
    let s = null;
    try {
      s = JSON.parse(localStorage.getItem(this._STASH_KEY) || 'null');
      localStorage.removeItem(this._STASH_KEY);
    } catch (_) { return; }
    const age = s && Date.now() - Number(s.at);
    if (!s || !s.p || typeof s.p !== 'object' || !(age >= 0 && age < this._STASH_TTL)) return;
    if (this._STASH_NAMES.some((k) => this._urlParam(k))) return;   // 網址自己有參數就以網址為準
    const r = {};
    this._STASH_NAMES.forEach((k) => { if (typeof s.p[k] === 'string' && s.p[k]) r[k] = s.p[k].slice(0, 64); });
    this._restored = r;
  },

  // —— IG／FB／Threads 內建瀏覽器 ——
  // 這些 App 常擋掉「自動跳到 LINE App」，直接 liff.login() 會卡在 LINE 的電子郵件登入頁。
  // 所以未登入時不自動登入，init() 設 needsLineGate＝true，由 index.html 顯示「在 LINE 中開啟」畫面讓使用者自己點。
  // 參考 https://developers.line.biz/en/tips/2026/05/07/line-launch-issue/
  needsLineGate: false,

  _inAppBrowser() {
    return /Instagram|FBAN|FBAV|FB_IAB|Barcelona/i.test(navigator.userAgent || '');
  },

  // 「在 LINE 中開啟」的連結：固定連到自己的 LIFF，只帶檢查過格式的 src／team／type。
  // iOS 用 LIFF 網址（Universal Link，要由使用者點擊才容易跳轉）；Android 用 intent 指定 LINE App。
  openInLineUrl() {
    const q = new URLSearchParams();
    const src = this.param('src');
    if (src && /^[\w-]{1,40}$/.test(src)) q.set('src', src);
    if (this.teamCode()) q.set('team', this.teamCode());
    if (this.hasType()) q.set('type', this.getType());
    const path = 'liff.line.me/' + LIFF_ID + (q.toString() ? '?' + q.toString() : '');
    return /Android/i.test(navigator.userAgent || '')
      ? 'intent://' + path + '#Intent;scheme=https;package=jp.naver.line.android;end'
      : 'https://' + path;
  },

  // 留在目前的瀏覽器，用 LINE 登入頁登入（登入前先暫存網址參數）
  loginHere() {
    this._stashParams();
    window.liff.login();
  },

  // 只看網址。透過 https://liff.line.me/{id}?team=xxx 進入時，LINE 會把原始 query 包進 liff.state。
  _urlParam(name) {
    const params = new URLSearchParams(window.location.search);
    let v = params.get(name);

    if (!v) {
      const state = params.get('liff.state');
      if (state) {
        let decoded = state;
        try { decoded = decodeURIComponent(state); } catch (_) { /* 保留原值 */ }
        v = this._readParam(decoded, name);
      }
    }
    if (!v && window.location.hash) {
      v = this._readParam(window.location.hash.replace(/^#/, ''), name);
    }
    return v || null;
  },

  _rawType() {
    const t = this.param('type');
    return (t && window.XMAS_DIFFICULTY[t]) ? t : null;
  },

  hasType() {
    return this._rawType() !== null;
  },

  getType() {
    return this._rawType() || window.DEFAULT_PATTERN;
  },

  // 邀請連結上的隊伍代碼（只接受英數，避免奇怪字元進到請求裡）
  teamCode() {
    const c = this.param('team');
    return c && /^[0-9a-zA-Z]{6,32}$/.test(c) ? c : null;
  },

  async init() {
    const hasSdk = typeof window.liff !== 'undefined';
    const idSet = LIFF_ID && LIFF_ID !== 'YOUR_CHRISTMAS_LIFF_ID';

    if (!hasSdk || !idSet) {
      this.standalone = true;
      this.ready = true;
      return;
    }

    try {
      await window.liff.init({ liffId: LIFF_ID });
      this.standalone = false;

      if (!window.liff.isInClient() && !window.liff.isLoggedIn()) {
        if (this._inAppBrowser()) { this.needsLineGate = true; return; }
        this.loginHere();
        return;
      }
      if (!window.liff.isInClient()) this._restoreParams();
      try {
        this.profile = await window.liff.getProfile();
      } catch (_) {
        this.profile = null;
      }
      this.ready = true;
    } catch (err) {
      console.warn('LIFF init 失敗，改用 standalone 模式：', err);
      this.standalone = true;
      this.ready = true;
    }
  },

  context() {
    if (this.standalone || !window.liff || typeof window.liff.getContext !== 'function') return 'browser';
    try { const c = window.liff.getContext(); return (c && c.type) || 'unknown'; } catch (_) { return 'unknown'; }
  },

  // 活動排行榜與組隊用來證明玩家身分（伺服器會向 LINE 驗證）。需在 LIFF Scope 勾選 openid。
  idToken() {
    if (this.standalone || !window.liff || typeof window.liff.getIDToken !== 'function') return null;
    try { return window.liff.getIDToken() || null; } catch (_) { return null; }
  },

  // ID token 是否還能用（離過期至少 marginMs）。LIFF 只在 init 時拿一次 token、之後不會自己更新，
  // 頁面開久了（或從背景切回來）就會過期，伺服器向 LINE 驗證會得到 invalid_token。
  // 只用來決定要不要換新 token；身分仍以伺服器向 LINE 驗證的結果為準。無法判斷時當作可用，交給伺服器。
  tokenFresh(marginMs = 120000) {
    if (this.standalone || !window.liff || typeof window.liff.getDecodedIDToken !== 'function') return true;
    try {
      const d = window.liff.getDecodedIDToken();
      if (!d || !d.exp) return true;
      return d.exp * 1000 - Date.now() > marginMs;
    } catch (_) { return true; }
  },

  // 換新 token：登出後重新載入頁面，LIFF 重新登入時會拿到新的 token（LINE 內自動完成；外部瀏覽器走 init 裡的 liff.login）。
  // 回傳 true 表示頁面正在重新載入。30 秒內只重試一次，避免換不到新 token 時一直重新載入。
  refreshToken() {
    const KEY = 'xmas-token-refresh';
    let last = 0;
    try { last = Number(sessionStorage.getItem(KEY)) || 0; } catch (_) { /* 不能用 sessionStorage 時照樣重試 */ }
    if (Date.now() - last < 30000) return false;
    try { sessionStorage.setItem(KEY, String(Date.now())); } catch (_) { /* 同上 */ }
    try { window.liff.logout(); } catch (_) { /* 照樣重新載入 */ }
    window.location.reload();
    return true;
  },

  // 需要向伺服器證明身分前呼叫：token 還能用回 true；過期且正在重新載入換新時回 false（呼叫端就不要繼續）
  ensureToken() {
    if (this.tokenFresh()) return true;
    return !this.refreshToken();
  },

  // 是否為官方帳號好友：'y'／'n'；拿不到（瀏覽器直開、LIFF 未連結官方帳號）時回 ''。只用於成效統計。
  async friendship() {
    if (this.standalone || !window.liff || typeof window.liff.getFriendship !== 'function') return '';
    try {
      const r = await window.liff.getFriendship();
      return r && typeof r.friendFlag === 'boolean' ? (r.friendFlag ? 'y' : 'n') : '';
    } catch (_) { return ''; }
  },

  canShare() {
    return !this.standalone && !!window.liff &&
      typeof window.liff.isApiAvailable === 'function' &&
      window.liff.isApiAvailable('shareTargetPicker');
  },

  _myName() {
    return (this.profile && this.profile.displayName) || '我';
  },

  async _share(message) {
    if (!this.canShare()) return 'failed';
    try {
      const res = await window.liff.shareTargetPicker([message], { isMultiple: true });
      return res ? 'sent' : 'cancelled';
    } catch (err) {
      console.warn('shareTargetPicker 失敗：', err);
      return 'failed';
    }
  },

  _card({ altText, eyebrow, lines, big, button, uri }) {
    return {
      type: 'flex',
      altText,
      contents: {
        type: 'bubble',
        size: 'kilo',
        styles: { body: { backgroundColor: '#13233f' }, footer: { backgroundColor: '#13233f' } },
        body: {
          type: 'box', layout: 'vertical', spacing: 'sm', paddingAll: '20px',
          contents: [
            { type: 'text', text: eyebrow, size: 'xs', color: '#ffd76a' },
            ...lines.slice(0, 1).map((t) => ({ type: 'text', text: t, size: 'sm', color: '#cfe0ff', margin: 'md', wrap: true })),
            ...(big ? [{ type: 'text', text: big, size: '4xl', weight: 'bold', color: '#ffffff' }] : []),
            ...lines.slice(1).map((t) => ({ type: 'text', text: t, size: 'sm', color: '#eef4ff', wrap: true })),
          ],
        },
        footer: {
          type: 'box', layout: 'vertical', paddingAll: '12px',
          contents: [{
            type: 'button', style: 'primary', color: '#d9283f', height: 'sm',
            action: { type: 'uri', label: button, uri },
          }],
        },
      },
    };
  },

  // 傳一張分數卡給好友。回傳 'sent' | 'cancelled' | 'failed'。
  shareScore({ score, title, type, diffName, animalName }) {
    const who = this._myName();
    return this._share(this._card({
      altText: who + ' 在 Circle 聖誕禮物雨接到 ' + score + ' 分！來挑戰吧 🎁',
      eyebrow: '🎄 Circle 聖誕禮物雨 · ' + diffName,
      lines: [who + ' 和' + animalName + '的戰績', '稱號：' + title],
      big: String(score),
      button: '我也要挑戰',
      uri: 'https://liff.line.me/' + LIFF_ID + '?type=' + encodeURIComponent(type) + '&src=share',
    }));
  },

  // 動物頭像 PNG 的公開網址（Flex Message 不能顯示 SVG，只能用 HTTPS 的 PNG／JPG）。
  // 圖檔在 christmas/img/faces/<動物>.png（空位是 empty.png），跟遊戲一起部署；不是 HTTPS 時回 null。
  _faceUrl(key) {
    const k = key === 'empty' || (window.XMAS_ANIMALS && window.XMAS_ANIMALS[key]) ? key : window.DEFAULT_ANIMAL;
    const u = new URL('img/faces/' + k + '.png', window.location.href);
    return u.protocol === 'https:' ? u.origin + u.pathname : null;
  },

  // 傳隊伍邀請卡：活動標題（最大字）、誰邀請、隊名、隊員動物頭像（空位顯示虛線圈）、人數、小隊獎品。好友點開後會看到「加入小隊」。
  shareTeamInvite({ code, name, count, size, animals = [], prize = '' }) {
    const who = this._myName();
    const faces = [];
    for (let i = 0; i < size; i++) {
      const url = this._faceUrl(i < animals.length ? animals[i] : 'empty');
      if (url) faces.push({ type: 'image', url, size: 'full', aspectMode: 'fit', aspectRatio: '10:9', flex: 1 });
    }
    const body = [
      { type: 'text', text: '🎄 Circle 聖誕禮物雨\n活動熱烈開跑中！', size: 'lg', weight: 'bold', color: '#ffd76a', wrap: true },
      { type: 'text', text: who + ' 邀請你加入', size: 'sm', color: '#cfe0ff', margin: 'md', wrap: true },
      { type: 'text', text: name, size: 'xl', weight: 'bold', color: '#ffffff', wrap: true },
    ];
    if (faces.length) {
      body.push({ type: 'box', layout: 'horizontal', spacing: 'md', margin: 'lg', contents: faces });
    }
    body.push({ type: 'text', text: '目前 ' + count + '／' + size + ' 人・還差 ' + Math.max(0, size - count) + ' 位夥伴', size: 'sm', color: '#a9bad8', align: 'center', margin: 'sm' });
    if (prize) {
      body.push({
        type: 'box', layout: 'vertical', margin: 'lg', paddingAll: '10px', cornerRadius: '10px',
        backgroundColor: '#3a2e12', borderColor: '#ffd76a', borderWidth: '1px',
        contents: [
          { type: 'text', text: '🏆 小隊第一名有獎', size: 'sm', weight: 'bold', color: '#ffd76a' },
          { type: 'text', text: prize, size: 'sm', color: '#fff3cf', wrap: true, margin: 'xs' },
        ],
      });
    }
    return this._share({
      type: 'flex',
      altText: who + ' 邀請你加入「' + name + '」，小隊第一名有獎品 🎁',
      contents: {
        type: 'bubble',
        size: 'kilo',
        styles: { body: { backgroundColor: '#13233f' }, footer: { backgroundColor: '#13233f' } },
        body: { type: 'box', layout: 'vertical', spacing: 'sm', paddingAll: '20px', contents: body },
        footer: {
          type: 'box', layout: 'vertical', paddingAll: '12px',
          contents: [{
            type: 'button', style: 'primary', color: '#2f8f5b', height: 'sm',
            action: { type: 'uri', label: '加入小隊', uri: 'https://liff.line.me/' + LIFF_ID + '?team=' + encodeURIComponent(code) + '&src=invite' },
          }],
        },
      },
    });
  },

  close() {
    if (!this.standalone && window.liff && window.liff.closeWindow) {
      window.liff.closeWindow();
    } else {
      window.location.href = window.location.pathname;
    }
  },
};
