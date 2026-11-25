// 接禮物引擎：掉落物件、計時、判定接到／漏接、計分、Combo、暫停/繼續。
// 不碰 DOM，只透過 on.* 回呼通知介面；介面每一幀用 setBasket(x) 告訴引擎聖誕襪的位置。
//   spawn(item)              新物件開始掉落：{ id, key, x, fall }（x：0～1 畫面寬度比例；fall：掉到聖誕襪的毫秒）
//   caught(info)             接到物件：{ id, key, good, delta, combo, mult, score }
//   missed(item)             物件掉過聖誕襪沒接到：{ id, key, good }（好物件漏接會讓 Combo 歸零）
//   tick(secondsLeft)        剩餘秒數變動時
//   end(summary)             時間到：{ score, hits, bad, missed, bestCombo, log }
//
// items() 回傳空中所有物件與目前進度（y：0 頂端 → 1 聖誕襪），讓介面畫位置。
// log 是本局的接取紀錄 [{ t: 遊戲內毫秒, k: 物件, x?: 1 表示好物件漏接 }]，
// 活動排行榜的伺服器端會用它重算分數，確認與上傳的分數一致。

class CatchGame {
  constructor({ config, items, on = {} }) {
    this.cfg = config;
    this.defs = items;
    this.on = on;

    const keys = Object.keys(items);
    this.goodKeys = keys.filter((k) => items[k].good);
    this.badKeys = keys.filter((k) => !items[k].good);

    this.running = false;
    this.paused = false;
    this.basketX = 0.5;
    this._reset();
  }

  _reset() {
    this.falling = [];   // { id, key, x, born, fall }
    this.nextId = 1;
    this.lastX = 0.5;
    this.score = 0;
    this.combo = 0;
    this.stats = { hits: 0, bad: 0, missed: 0, bestCombo: 0 };
    this.log = [];
    this.startAt = 0;
    this.pausedAt = 0;
    this.pausedTotal = 0;
    this.lastSec = null;
    this.spawnTimer = null;
    this.loopTimer = null;
  }

  // —— 生命週期 ——
  start() {
    this.stop();
    this._reset();
    this.running = true;
    this.paused = false;
    this.startAt = performance.now();
    this._loop();
    this.loopTimer = setInterval(() => this._loop(), 16);
    this._scheduleSpawn(400);
  }

  // 暫停時空中的物件會留著，繼續後從原位置接著掉
  pause() {
    if (!this.running || this.paused) return;
    this.paused = true;
    this.pausedAt = performance.now();
    clearTimeout(this.spawnTimer);
    clearInterval(this.loopTimer);
  }

  resume() {
    if (!this.running || !this.paused) return;
    this.pausedTotal += performance.now() - this.pausedAt;
    this.paused = false;
    this.loopTimer = setInterval(() => this._loop(), 16);
    this._scheduleSpawn(500);
  }

  // 中途離開（不觸發 end）
  stop() {
    this.running = false;
    this.paused = false;
    clearTimeout(this.spawnTimer);
    clearInterval(this.loopTimer);
    this.falling = [];
  }

  // 聖誕襪的位置（0～1），由介面每一幀更新
  setBasket(x) {
    this.basketX = Math.min(1, Math.max(0, Number(x) || 0));
  }

  // —— 時間 ——
  elapsed() {
    const now = this.paused ? this.pausedAt : performance.now();
    return now - this.startAt - this.pausedTotal;
  }

  // 0 → 1 的遊戲進度，用來讓節奏越來越快
  _progress() {
    return Math.min(1, Math.max(0, this.elapsed() / (this.cfg.duration * 1000)));
  }

  _lerp(a, b) {
    return a + (b - a) * this._progress();
  }

  // 空中物件與進度，給介面畫圖
  items() {
    const now = this.elapsed();
    return this.falling.map((f) => ({ id: f.id, key: f.key, x: f.x, y: (now - f.born) / f.fall }));
  }

  _loop() {
    const now = this.elapsed();

    // 掉到聖誕襪高度的物件：判定接到或漏接
    const landed = this.falling.filter((f) => now - f.born >= f.fall);
    if (landed.length) {
      this.falling = this.falling.filter((f) => now - f.born < f.fall);
      landed.sort((a, b) => (a.born + a.fall) - (b.born + b.fall));
      landed.forEach((f) => this._land(f));
    }

    const remain = this.cfg.duration * 1000 - now;
    const sec = Math.max(0, Math.ceil(remain / 1000));
    if (sec !== this.lastSec) {
      this.lastSec = sec;
      this.on.tick && this.on.tick(sec);
    }
    if (remain <= 0) this._finish();
  }

  _finish() {
    if (!this.running) return;
    this.stop();
    this.on.end && this.on.end({ score: this.score, ...this.stats, log: this.log });
  }

  // —— 掉落 ——
  _scheduleSpawn(delay) {
    clearTimeout(this.spawnTimer);
    this.spawnTimer = setTimeout(() => this._spawn(), delay);
  }

  _pickKey() {
    const pool = (Math.random() < this.cfg.badRate && this.badKeys.length) ? this.badKeys : this.goodKeys;
    const total = pool.reduce((s, k) => s + this.defs[k].weight, 0);
    let r = Math.random() * total;
    for (const k of pool) {
      r -= this.defs[k].weight;
      if (r < 0) return k;
    }
    return pool[pool.length - 1];
  }

  // 新物件的位置：左右留邊，盡量不要和上一個掉在同一處
  _pickX() {
    let x = 0.5;
    for (let i = 0; i < 6; i++) {
      x = 0.08 + Math.random() * 0.84;
      if (Math.abs(x - this.lastX) > 0.18) break;
    }
    this.lastX = x;
    return x;
  }

  _spawn() {
    if (!this.running || this.paused) return;

    // 快結束時不再丟新的，避免掉到一半時間就到了
    const remain = this.cfg.duration * 1000 - this.elapsed();
    const fall0 = this._lerp(this.cfg.fallStart, this.cfg.fallEnd);
    if (this.falling.length < this.cfg.maxFalling && remain > fall0 * 0.9) {
      const key = this._pickKey();
      const item = {
        id: this.nextId++,
        key,
        x: this._pickX(),
        born: this.elapsed(),
        fall: Math.round(fall0 * this.defs[key].fallMul),
      };
      this.falling.push(item);
      this.on.spawn && this.on.spawn({ id: item.id, key, x: item.x, fall: item.fall });
    }

    const gap = this._lerp(this.cfg.gapStart, this.cfg.gapEnd) * (0.8 + Math.random() * 0.4);
    this._scheduleSpawn(gap);
  }

  _land(f) {
    const def = this.defs[f.key];
    const t = Math.round(f.born + f.fall);
    const inside = Math.abs(f.x - this.basketX) <= this.cfg.catchW;

    if (!inside) {
      if (def.good) {
        this.combo = 0;
        this.stats.missed++;
        this.log.push({ t, k: f.key, x: 1 });
      }
      this.on.missed && this.on.missed({ id: f.id, key: f.key, good: def.good });
      return;
    }

    this.log.push({ t, k: f.key });
    let delta, mult = 1;
    if (def.good) {
      this.combo++;
      this.stats.hits++;
      this.stats.bestCombo = Math.max(this.stats.bestCombo, this.combo);
      mult = CatchGame.multiplier(this.combo);
      delta = def.points * mult;
      this.score += delta;
    } else {
      this.combo = 0;
      this.stats.bad++;
      const before = this.score;
      this.score = Math.max(0, this.score - def.points);
      delta = this.score - before;
    }

    this.on.caught && this.on.caught({
      id: f.id, key: f.key, good: def.good, delta, combo: this.combo, mult, score: this.score,
    });
  }

  // 連續接到 5 個 ×2、10 個 ×3、15 個以上 ×4（與 Circle 搗蛋夜相同）
  static multiplier(combo) {
    return 1 + Math.min(3, Math.floor(combo / 5));
  }
}

window.CatchGame = CatchGame;
