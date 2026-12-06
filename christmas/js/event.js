// 「個人＋隊伍排行榜」活動設定與 API。
// 分數與組隊真正的判定（活動期間、身分、好友、防作弊、排名、隊伍人數）都在 n8n（n8n/christmas-leaderboard.json），
// 這裡的期間只用來決定畫面要不要顯示活動區塊、要不要上傳分數。
// ⚠️ start／end／types／teamSize 若要改，n8n 的「Prepare Session」「Validate & Rank」「Team Logic」也要一起改。

window.XMAS_EVENT = {
  start: '2026-12-01T00:00:00+08:00', // ⚠️ 測試用（正式活動 12/10 開始）：上線前改回 '2026-12-10T00:00:00+08:00'，n8n 三個節點也要一起改
  end: '2027-01-01T00:00:00+08:00',   // 不含：12/31 23:59:59 為最後一刻
  label: '12/10（四）～ 12/31（四）',
  types: ['normal'],                   // 計入活動的難度
  teamSize: 3,                         // 每隊最多幾人
  // ⬇️ 禮物名稱（會顯示在活動區塊與活動辦法）
  prizes: {
    solo: 'Circle 暖心戒一只',                                  // ⬅️ 個人排行榜第一名
    team: 'Kodak 柯達千禧版鑰匙圈數位相機盲盒（每位隊員一份，最多三份）', // ⬅️ 隊伍排行榜第一名（統一寄給隊長，見活動辦法）
  },

  // ⬇️ 官方帳號加好友連結（組隊需要先加好友），例如 'https://line.me/R/ti/p/@你的帳號'
  friendUrl: 'https://lin.ee/sGertEL',

  // ⬇️ n8n Webhook 的網址前綴（不含最後的 /session、/score、/team、/event），
  //    例如 'https://你的帳號.app.n8n.cloud/webhook/xmas'
  api: 'https://circle--n8n--cg72dwtmgvbz.code.run/webhook/xmas',
};

window.XmasEvent = {
  // 'upcoming' | 'active' | 'ended'
  phase(now = Date.now()) {
    const e = window.XMAS_EVENT;
    if (now < Date.parse(e.start)) return 'upcoming';
    if (now < Date.parse(e.end)) return 'active';
    return 'ended';
  },

  configured() {
    const api = window.XMAS_EVENT.api;
    return !!api && api !== 'YOUR_N8N_WEBHOOK_BASE';
  },

  friendUrl() {
    const u = window.XMAS_EVENT.friendUrl;
    return u && /^https:\/\//.test(u) ? u : null;
  },

  counts(type) {
    return window.XMAS_EVENT.types.indexOf(type) >= 0;
  },

  // 能不能和伺服器互動（排行榜、組隊）：活動中、在 LINE 裡登入、拿得到 ID Token
  online() {
    return this.configured() &&
      this.phase() === 'active' &&
      !window.AppLiff.standalone &&
      !!window.AppLiff.idToken();
  },

  // 這一局會不會計入排行榜
  eligible(type) {
    return this.online() && this.counts(type);
  },

  async _post(path, body) {
    const res = await fetch(window.XMAS_EVENT.api + path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    let data = null;
    try { data = await res.json(); } catch (_) { /* 非 JSON 回應 */ }
    if (!res.ok || !data || data.error) throw new Error((data && data.error) || ('HTTP ' + res.status));
    return data;
  },

  // —— 成效追蹤（n8n/christmas-events.json → Data Table xmas_events）——
  // 事件：open（開啟）、play_end（一局結束）、play_quit（中途回首頁）、share_score（分享成績）、
  //       share_invite（傳小隊邀請）、friend_click（點加入好友）。
  // extra 可帶 type、score、animal、result（sent／cancelled／failed）、friend（y／n）。
  // 每個事件都會附上入口來源 src 與開啟環境 context。不等回應，失敗也不影響遊戲。
  track(event, extra = {}) {
    const liff = window.AppLiff;
    if (!this.configured() || !liff.ready) return;
    try {
      fetch(window.XMAS_EVENT.api + '/event', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        keepalive: true,
        body: JSON.stringify(Object.assign({
          idToken: liff.idToken() || '',
          event,
          src: String(liff.param('src') || (liff.teamCode() ? 'invite' : '')).slice(0, 40),
          type: liff.getType(),
          context: liff.context(),
        }, extra)),
      }).catch(() => { /* 統計失敗不影響遊戲 */ });
    } catch (_) { /* 同上 */ }
  },

  // 記錄一次開啟，順便記下是否已是官方帳號好友（用來算「遊戲帶來的新好友」）
  async logOpen() {
    if (!this.configured() || !window.AppLiff.ready) return;
    const friend = await window.AppLiff.friendship();
    this.track('open', { friend });
  },

  startSession() {
    return this._post('/session', { idToken: window.AppLiff.idToken() })
      .then((d) => d.session);
  },

  // 上傳一局成績，回傳
  // { ok, reason?, me: { rank, best, name }, top: [...], total,
  //   team: { me: { rank, name, score } | null, top: [{ rank, name, score, me }], total } }
  submit(session, type, summary) {
    return this._post('/score', {
      idToken: window.AppLiff.idToken(),
      session,
      type,
      score: summary.score,
      hits: summary.hits,
      bad: summary.bad,
      bestCombo: summary.bestCombo,
      animal: summary.animal || '',
      log: summary.log,
    });
  },

  // —— 禮物攔截小隊 ——
  // 都回傳 { ok, friend, team, invite? }：
  //   friend：是否已加官方帳號好友
  //   team：{ code, name, leader, size, score, rank, total, members: [{ name, animal, best, me }] } 或 null
  //   invite：邀請連結上那隊的資訊 { code, name, count, full } 或 null
  // 失敗時丟出錯誤，message 為代碼（not_friend、in_team、team_full、no_team、out_of_window、invalid_token…）
  _team(action, extra) {
    return this._post('/team', Object.assign({ idToken: window.AppLiff.idToken(), action }, extra));
  },

  myTeam(inviteCode) {
    return this._team('me', { code: inviteCode || '' });
  },

  createTeam(animal) {
    return this._team('create', { animal });
  },

  joinTeam(code, animal) {
    return this._team('join', { code, animal });
  },
};
