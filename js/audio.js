// 모든 소리는 Web Audio 로 직접 합성한다 (음원 파일 없음)
// 곡: Jingle Bells (J. Pierpont, 1857), Silent Night (F. Gruber, 1818) — 퍼블릭 도메인

const NOTE = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const midi = (n) => 12 * (Number(n.at(-1)) + 1) + NOTE[n[0]] + (n[1] === '#' ? 1 : n[1] === 'b' ? -1 : 0);
const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);

const CHORDS = {
  C: { v: [55, 60, 64], b: 36 },
  F: { v: [57, 60, 65], b: 41 },
  G: { v: [55, 59, 62], b: 43 },
  G7: { v: [53, 59, 62], b: 43 },
  D7: { v: [54, 57, 60], b: 38 },
  Am: { v: [57, 60, 64], b: 45 },
};

function parse(str) {
  return str.trim().split(/\s+/).map((tok) => {
    const [n, d] = tok.split(':');
    return [n === 'R' ? null : midi(n), Number(d)];
  });
}

const SONGS = [
  {
    bpm: 132,
    bar: 4,
    oct: 12,
    melody: parse(`
      E4:1 E4:1 E4:2  E4:1 E4:1 E4:2  E4:1 G4:1 C4:1.5 D4:0.5  E4:4
      F4:1 F4:1 F4:1.5 F4:0.5  F4:1 E4:1 E4:1 E4:0.5 E4:0.5  E4:1 D4:1 D4:1 E4:1  D4:2 G4:2
      E4:1 E4:1 E4:2  E4:1 E4:1 E4:2  E4:1 G4:1 C4:1.5 D4:0.5  E4:4
      F4:1 F4:1 F4:1.5 F4:0.5  F4:1 E4:1 E4:1 E4:0.5 E4:0.5  G4:1 G4:1 F4:1 D4:1  C4:4`),
    chords: 'C C C C F C D7 G C C C C F C G7 C'.split(' '),
    jingle: true,
  },
  {
    bpm: 84,
    bar: 3,
    oct: 12,
    melody: parse(`
      G4:1.5 A4:0.5 G4:1 E4:3  G4:1.5 A4:0.5 G4:1 E4:3
      D5:2 D5:1 B4:3  C5:2 C5:1 G4:3
      A4:2 A4:1 C5:1.5 B4:0.5 A4:1  G4:1.5 A4:0.5 G4:1 E4:3
      A4:2 A4:1 C5:1.5 B4:0.5 A4:1  G4:1.5 A4:0.5 G4:1 E4:3
      D5:2 D5:1 F5:1.5 D5:0.5 B4:1  C5:3 E5:3
      C5:1 G4:1 E4:1 G4:1.5 F4:0.5 D4:1  C4:6`),
    chords: 'C C C C G7 G7 C C F F C C F F C C G7 G7 C C C G7 C C'.split(' '),
    jingle: false,
  },
];

export function createAudio() {
  let ctx = null;
  let comp, musicBus, sfxBus, reverb, noiseBuf;
  let musicOn = true;
  let ducked = false;
  let timer = null;
  const seq = { song: 0, bar: 0, time: 0, events: null };

  function init() {
    if (ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -14;
    comp.ratio.value = 4;
    const master = ctx.createGain();
    master.gain.value = 0.85;
    comp.connect(master).connect(ctx.destination);

    reverb = ctx.createConvolver();
    const len = ctx.sampleRate * 3;
    const ir = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const d = ir.getChannelData(c);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2);
    }
    reverb.buffer = ir;
    const wet = ctx.createGain();
    wet.gain.value = 0.32;
    reverb.connect(wet).connect(comp);

    musicBus = ctx.createGain();
    musicBus.gain.value = musicOn ? 0.42 : 0;
    musicBus.connect(comp);
    musicBus.connect(reverb);
    sfxBus = ctx.createGain();
    sfxBus.gain.value = 0.7;
    sfxBus.connect(comp);
    sfxBus.connect(reverb);

    noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const nd = noiseBuf.getChannelData(0);
    for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
  }

  /* ---------------------------------------------- 악기 */
  function bell(t, m, vel = 0.25, dur = 1.8, dest = musicBus) {
    const f = mtof(m);
    const car = ctx.createOscillator();
    car.frequency.value = f;
    const mod = ctx.createOscillator();
    mod.frequency.value = f * 3.5;
    const mg = ctx.createGain();
    mg.gain.setValueAtTime(f * 2.2, t);
    mg.gain.exponentialRampToValueAtTime(f * 0.05, t + dur * 0.7);
    mod.connect(mg).connect(car.frequency);
    const amp = ctx.createGain();
    amp.gain.setValueAtTime(0, t);
    amp.gain.linearRampToValueAtTime(vel, t + 0.004);
    amp.gain.exponentialRampToValueAtTime(0.0005, t + dur);
    car.connect(amp).connect(dest);
    // 글로켄슈필 배음
    const h = ctx.createOscillator();
    h.frequency.value = f * 2;
    const hg = ctx.createGain();
    hg.gain.setValueAtTime(vel * 0.25, t);
    hg.gain.exponentialRampToValueAtTime(0.0005, t + dur * 0.4);
    h.connect(hg).connect(dest);
    for (const o of [car, mod, h]) { o.start(t); o.stop(t + dur + 0.05); }
  }

  function pad(t, notes, dur) {
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 1100;
    lp.Q.value = 0.4;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.05, t + 0.35);
    g.gain.setValueAtTime(0.05, t + dur - 0.2);
    g.gain.linearRampToValueAtTime(0, t + dur + 0.25);
    lp.connect(g).connect(musicBus);
    for (const n of notes) {
      for (const det of [-7, 7]) {
        const o = ctx.createOscillator();
        o.type = 'sawtooth';
        o.frequency.value = mtof(n);
        o.detune.value = det;
        o.connect(lp);
        o.start(t);
        o.stop(t + dur + 0.3);
      }
    }
  }

  function bass(t, m, dur) {
    const o = ctx.createOscillator();
    o.type = 'triangle';
    o.frequency.value = mtof(m);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.22, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.01, t + dur);
    o.connect(g).connect(musicBus);
    o.start(t);
    o.stop(t + dur + 0.05);
  }

  function noise(t, dur, { type = 'highpass', freq = 6000, q = 0.7, vel = 0.08, dest = musicBus, sweep } = {}) {
    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.frequency.setValueAtTime(freq, t);
    if (sweep) f.frequency.exponentialRampToValueAtTime(sweep, t + dur);
    f.Q.value = q;
    const g = ctx.createGain();
    g.gain.setValueAtTime(vel, t);
    g.gain.exponentialRampToValueAtTime(0.0005, t + dur);
    src.connect(f).connect(g).connect(dest);
    src.start(t, Math.random() * 1.5);
    src.stop(t + dur + 0.02);
  }

  /* ---------------------------------------------- 시퀀서 */
  function prepare(song) {
    const byBar = [];
    let beat = 0;
    for (const [m, d] of song.melody) {
      const bar = Math.floor(beat / song.bar + 1e-6);
      (byBar[bar] ||= []).push({ m, at: beat - bar * song.bar, d });
      beat += d;
    }
    return byBar;
  }

  function scheduleBar() {
    const song = SONGS[seq.song];
    if (!seq.events) seq.events = prepare(song);
    const spb = 60 / song.bpm;
    const t0 = seq.time;
    const chord = CHORDS[song.chords[seq.bar]];
    const barDur = song.bar * spb;
    pad(t0, chord.v, barDur);
    if (song.bar === 4) {
      bass(t0, chord.b, spb * 1.8);
      bass(t0 + spb * 2, chord.b + 7, spb * 1.8);
    } else {
      bass(t0, chord.b, barDur * 0.9);
    }
    for (const e of seq.events[seq.bar] || []) {
      if (e.m === null) continue;
      bell(t0 + e.at * spb, e.m + song.oct, 0.2, Math.max(1.2, e.d * spb * 2));
    }
    if (song.jingle) {
      for (let b = 0; b < song.bar; b++) noise(t0 + (b + 0.5) * spb, 0.12, { vel: 0.05 });
    }
    seq.time += barDur;
    seq.bar++;
    if (seq.bar >= song.chords.length) {
      seq.song = (seq.song + 1) % SONGS.length;
      seq.bar = 0;
      seq.events = null;
      seq.time += spb * 2;
    }
  }

  function tick() {
    if (!ctx) return;
    while (seq.time < ctx.currentTime + 0.6) scheduleBar();
  }

  function startMusic() {
    if (!ctx || timer) return;
    seq.time = ctx.currentTime + 0.2;
    timer = setInterval(tick, 120);
    tick();
  }

  return {
    init() {
      init();
      if (ctx?.state === 'suspended') ctx.resume();
      startMusic();
    },
    get musicOn() { return musicOn; },
    toggleMusic() {
      musicOn = !musicOn;
      if (ctx) musicBus.gain.setTargetAtTime(musicOn && !ducked ? 0.42 : 0, ctx.currentTime, 0.3);
      return musicOn;
    },
    // 보스전 동안 캐럴을 낮춘다
    duck(on) {
      ducked = on;
      if (ctx) musicBus.gain.setTargetAtTime(musicOn && !on ? 0.42 : musicOn ? 0.04 : 0, ctx.currentTime, 0.5);
    },
    rumble(dur = 4) {
      if (!ctx) return;
      const t = ctx.currentTime;
      noise(t, dur, { type: 'lowpass', freq: 160, sweep: 60, q: 1.2, vel: 0.7, dest: sfxBus });
      const o = ctx.createOscillator();
      o.frequency.setValueAtTime(42, t);
      o.frequency.linearRampToValueAtTime(30, t + dur);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.35, t + dur * 0.3);
      g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      o.connect(g).connect(sfxBus);
      o.start(t);
      o.stop(t + dur + 0.05);
    },
    roar() {
      if (!ctx) return;
      const t = ctx.currentTime;
      const o = ctx.createOscillator();
      o.type = 'sawtooth';
      o.frequency.setValueAtTime(95, t);
      o.frequency.exponentialRampToValueAtTime(48, t + 1.5);
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(900, t);
      lp.frequency.exponentialRampToValueAtTime(250, t + 1.5);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.28, t + 0.15);
      g.gain.exponentialRampToValueAtTime(0.001, t + 1.6);
      o.connect(lp).connect(g).connect(sfxBus);
      o.start(t);
      o.stop(t + 1.7);
      noise(t, 1.3, { type: 'bandpass', freq: 400, sweep: 150, q: 0.8, vel: 0.25, dest: sfxBus });
    },
    chime() {
      if (!ctx) return;
      const t = ctx.currentTime;
      [84, 88, 91, 96].forEach((m, i) => bell(t + i * 0.07, m, 0.18, 1.4, sfxBus));
    },
    magic() {
      if (!ctx) return;
      const t = ctx.currentTime;
      [79, 83, 86, 91, 95, 98].forEach((m, i) => bell(t + i * 0.09, m, 0.12, 1.6, sfxBus));
      noise(t, 1.2, { type: 'bandpass', freq: 3000, sweep: 9000, vel: 0.05, dest: sfxBus });
    },
    whoosh() {
      if (!ctx) return;
      noise(ctx.currentTime, 1.1, { type: 'bandpass', freq: 500, sweep: 3500, q: 1.2, vel: 0.12, dest: sfxBus });
    },
    boom() {
      if (!ctx) return;
      const t = ctx.currentTime;
      noise(t, 1.6, { type: 'lowpass', freq: 500, sweep: 80, q: 0.8, vel: 0.5, dest: sfxBus });
      const o = ctx.createOscillator();
      o.frequency.setValueAtTime(110, t);
      o.frequency.exponentialRampToValueAtTime(35, t + 0.5);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.4, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.6);
      o.connect(g).connect(sfxBus);
      o.start(t);
      o.stop(t + 0.65);
      for (let i = 0; i < 14; i++) noise(t + 0.35 + Math.random() * 1.1, 0.03, { freq: 4000, vel: 0.08, dest: sfxBus });
    },
    sleighBells(dur) {
      if (!ctx) return;
      const t = ctx.currentTime;
      for (let s = 0; s < dur * 4; s++) {
        const at = t + s * 0.25 + Math.random() * 0.04;
        const fade = Math.sin((s / (dur * 4)) * Math.PI);
        noise(at, 0.14, { freq: 6500, vel: 0.09 * fade, dest: sfxBus });
        if (s % 2 === 0) bell(at, 96 + (s % 4 ? 4 : 0), 0.05 * fade, 0.4, sfxBus);
      }
    },
    step() {
      if (!ctx) return;
      noise(ctx.currentTime, 0.09, { type: 'bandpass', freq: 1400 + Math.random() * 900, q: 0.9, vel: 0.06, dest: sfxBus });
    },
    blip(kind) {
      if (!ctx) return;
      const t = ctx.currentTime;
      if (kind === 'good') bell(t, 88, 0.12, 0.6, sfxBus);
      else if (kind === 'great') [88, 92, 95, 100].forEach((m, i) => bell(t + i * 0.06, m, 0.12, 0.9, sfxBus));
      else if (kind === 'tick') bell(t, 81, 0.1, 0.4, sfxBus);
      else if (kind === 'miss') noise(t, 0.18, { type: 'lowpass', freq: 900, vel: 0.12, dest: sfxBus });
      else {
        const o = ctx.createOscillator();
        o.type = 'square';
        o.frequency.setValueAtTime(180, t);
        o.frequency.exponentialRampToValueAtTime(70, t + 0.25);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.08, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
        o.connect(g).connect(sfxBus);
        o.start(t);
        o.stop(t + 0.32);
      }
    },
    // 띠용~ 하는 우스운 소리
    boing() {
      if (!ctx) return;
      const t = ctx.currentTime;
      const o = ctx.createOscillator();
      o.type = 'triangle';
      o.frequency.setValueAtTime(220, t);
      o.frequency.exponentialRampToValueAtTime(880, t + 0.12);
      o.frequency.exponentialRampToValueAtTime(330, t + 0.45);
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 14;
      const lg = ctx.createGain();
      lg.gain.value = 40;
      lfo.connect(lg).connect(o.frequency);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.2, t + 0.03);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.6);
      o.connect(g).connect(sfxBus);
      for (const x of [o, lfo]) { x.start(t); x.stop(t + 0.65); }
    },
    fireCast() {
      if (!ctx) return;
      const t = ctx.currentTime;
      noise(t, 0.7, { type: 'bandpass', freq: 300, sweep: 1800, q: 0.8, vel: 0.3, dest: sfxBus });
      noise(t, 0.9, { type: 'lowpass', freq: 400, sweep: 120, vel: 0.25, dest: sfxBus });
    },
    thunder() {
      if (!ctx) return;
      const t = ctx.currentTime;
      noise(t, 0.25, { type: 'highpass', freq: 2500, vel: 0.5, dest: sfxBus });
      noise(t + 0.05, 2.6, { type: 'lowpass', freq: 700, sweep: 60, q: 0.7, vel: 0.8, dest: sfxBus });
      for (let i = 0; i < 6; i++) noise(t + 0.1 + Math.random() * 0.4, 0.06, { freq: 3000, vel: 0.2, dest: sfxBus });
    },
    jump() {
      if (!ctx) return;
      bell(ctx.currentTime, 91, 0.06, 0.4, sfxBus);
    },
  };
}
