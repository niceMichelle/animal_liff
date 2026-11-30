// 用 Web Audio API 生成遊戲音效，免外部音檔（改自 halloween/js/sfx.js，換成鈴鐺音色）。
// 瀏覽器要求使用者手勢後才能啟動 AudioContext，故由「開始」按鈕呼叫 unlock()。

class XmasSfx {
  constructor() {
    this.ctx = null;
    this.enabled = true;
  }

  async unlock() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
    }
    if (this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }
  }

  setEnabled(on) {
    this.enabled = on;
  }

  // 播放一個音。type：波形；slideTo：結束時滑到的音高（Hz，可省略）；delay：延遲秒數。
  tone(freq, duration = 0.15, { type = 'sine', volume = 0.16, slideTo = null, delay = 0 } = {}) {
    if (!this.enabled || !this.ctx) return;
    const now = this.ctx.currentTime + delay;

    const osc = this.ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain).connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  // 鈴鐺：基音加上不和諧泛音，短促起音、長尾音
  bell(freq, { volume = 0.14, delay = 0, duration = 0.5 } = {}) {
    this.tone(freq, duration, { type: 'sine', volume, delay });
    this.tone(freq * 2.76, duration * 0.6, { type: 'sine', volume: volume * 0.35, delay });
    this.tone(freq * 5.4, duration * 0.3, { type: 'sine', volume: volume * 0.15, delay });
  }

  // 接到好物件：Combo 越高音越高（沿 C 大調音階往上爬）
  catch(combo = 1) {
    const scale = [0, 2, 4, 5, 7, 9, 11, 12, 14, 16, 17, 19];
    const step = scale[Math.min(combo - 1, scale.length - 1)];
    this.bell(784 * Math.pow(2, step / 12), { volume: 0.13, duration: 0.4 });
  }

  // 接到煤炭或雪球：悶悶的下滑
  bad() {
    this.tone(196, 0.3, { type: 'triangle', volume: 0.14, slideTo: 98 });
    this.tone(147, 0.25, { type: 'square', volume: 0.04, slideTo: 80 });
  }

  // 好物件掉到地上
  miss() {
    this.tone(392, 0.14, { type: 'sine', volume: 0.06, slideTo: 300 });
  }

  // 接到道具：往上爬的閃亮琶音
  power() {
    [1047, 1319, 1568, 2093].forEach((f, i) => this.bell(f, { volume: 0.1, duration: 0.35, delay: i * 0.06 }));
  }

  // 暖暖帽擋下壞物件：軟軟的「噗」加一聲輕鈴
  block() {
    this.tone(330, 0.18, { type: 'triangle', volume: 0.12, slideTo: 440 });
    this.bell(1319, { volume: 0.07, duration: 0.3, delay: 0.08 });
  }

  tick() {
    this.bell(988, { volume: 0.1, duration: 0.3 });
  }

  go() {
    this.bell(1319, { volume: 0.14, duration: 0.6 });
    this.bell(1568, { volume: 0.08, duration: 0.6, delay: 0.06 });
  }

  hurry() {
    this.tone(1175, 0.06, { type: 'triangle', volume: 0.05 });
  }

  // 時間到：「叮叮噹」三個音
  end() {
    [1319, 1319, 1568, 1047, 1175, 1319].forEach((f, i) => {
      this.bell(f, { volume: 0.12, duration: 0.45, delay: [0, 0.18, 0.36, 0.6, 0.72, 0.84][i] });
    });
  }

  // 故事翻頁
  page() {
    this.bell(1047, { volume: 0.07, duration: 0.25 });
  }
}

window.XmasSfx = XmasSfx;
