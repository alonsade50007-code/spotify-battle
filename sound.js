/* All sound: recorded crowds from snd/, everything else is synthesised here */
const Snd = (() => {
  let ac, master, mus, filt, sfx, ana, noiseBuf, heVoice = null, muted = false, live = null;
  const bufs = {}, FILES = ['laugh1', 'laugh2', 'laugh3', 'laugh4', 'clap', 'cheer'];
  try { muted = localStorage.getItem('spfight-mute') === '1'; } catch (e) {}
  const hz = m => 440 * 2 ** ((m - 69) / 12);

  function init() {
    if (ac) { if (ac.state !== 'running') ac.resume(); return; }
    const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
    ac = new A();
    master = ac.createGain(); master.gain.value = muted ? 0 : .9;
    const lim = ac.createDynamicsCompressor(); lim.threshold.value = -10; lim.ratio.value = 8;
    master.connect(lim); lim.connect(ac.destination);
    sfx = ac.createGain(); sfx.connect(master);
    mus = ac.createGain(); mus.gain.value = .55; filt = ac.createBiquadFilter(); filt.type = 'lowpass'; filt.frequency.value = 18000;
    ana = ac.createAnalyser(); ana.fftSize = 128; ana.smoothingTimeConstant = .75;
    mus.connect(ana); mus.connect(filt); filt.connect(master);
    noiseBuf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
    const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    FILES.forEach(f => fetch('snd/' + f + '.mp3').then(r => r.arrayBuffer()).then(b => ac.decodeAudioData(b, x => bufs[f] = x, () => {})).catch(() => {}));
    ac.resume(); setInterval(tick, 40);
  }
  function env(g, t, vol, dur, att = .005) { g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + att); g.gain.exponentialRampToValueAtTime(.0001, t + dur); }
  function tone(type, f0, f1, dur, vol, at = 0, out = sfx, cut = 0) {
    if (!ac) return; const t = Math.max(ac.currentTime, at || 0), o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.setValueAtTime(f0, t); if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t + dur);
    env(g, t, vol, dur); let n = o; if (cut) { const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = cut; o.connect(f); n = f; }
    n.connect(g); g.connect(out); o.start(t); o.stop(t + dur + .03);
  }
  function noise(f0, f1, q, dur, vol, at = 0, out = sfx, type = 'bandpass') {
    if (!ac) return; const t = Math.max(ac.currentTime, at || 0), s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
    s.buffer = noiseBuf; s.loop = true; f.type = type; f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur);
    env(g, t, vol, dur); s.connect(f); f.connect(g); g.connect(out); s.start(t, Math.random() * .5); s.stop(t + dur + .03);
  }
  function sample(name, vol = 1, delay = 0) {
    if (!ac || !bufs[name]) return; const s = ac.createBufferSource(), g = ac.createGain(); g.gain.value = vol; s.buffer = bufs[name]; s.connect(g); g.connect(sfx); s.start(ac.currentTime + delay);
    (live = live || []).push(s); s.onended = () => live = live.filter(x => x !== s);
  }
  function hush() { (live || []).forEach(s => { try { s.stop(); } catch (e) {} }); try { speechSynthesis.cancel(); } catch (e) {} }

  /* ---- music: one little loop per family member ---- */
  const kick = (t, v = .9) => tone('sine', 150, 42, .22, v, t, mus), snare = (t, v = .4) => { noise(1800, 1500, .7, .14, v, t, mus); tone('triangle', 220, 150, .09, v * .6, t, mus); },
    hat = (t, v = .16, d = .04) => noise(9000, 9000, .8, d, v, t, mus, 'highpass'), clap = (t, v = .4) => { noise(1400, 1300, 1.4, .13, v, t, mus); noise(1400, 1300, 1.4, .05, v * .7, t + .02, mus); };
  const n = (type, m, d, v, t, cut) => tone(type, hz(m), hz(m), d, v, t, mus, cut);
  const chord = (type, root, minor, d, v, t, cut) => [0, minor ? 3 : 4, 7].forEach(i => n(type, root + i, d, v, t, cut));
  const T = {
    menu: { bpm: 112, f(s, t) { const r = [45, 45, 41, 43][s >> 4 & 3], b = s & 15; if (b % 4 === 0) kick(t); if (b % 8 === 4) clap(t); if (b % 4 === 2) hat(t); if ([0, 3, 6, 10, 11, 14].includes(b)) n('sawtooth', r - (b === 10 ? 0 : 12), .15, .4, t, 700); if ([2, 5, 8, 13].includes(b)) chord('triangle', r + 12, r === 45, .16, .16, t); } },
    guy: { bpm: 146, f(s, t) { const r = [60, 55, 57, 53][s >> 4 & 3], b = s & 15, m = r === 57 ? [0, 3, 7, 12] : [0, 4, 7, 12]; n('square', r + 12 + m[[0, 1, 2, 3, 2, 1, 3, 2][b & 7]], .08, .13, t); if (b % 2 === 0) n('triangle', r - 24 + (b % 4 ? 12 : 0), .11, .5, t); if (b % 8 === 0) kick(t, .6); if (b % 8 === 4) noise(4000, 2000, .5, .07, .25, t, mus); } },
    inbar: { bpm: 122, f(s, t) { const r = [53, 55, 57, 60][s >> 4 & 3], b = s & 15; if (b % 4 === 0) kick(t, .8); if (b % 8 === 4) clap(t); if (b % 4 === 2) hat(t, .2, .08); if ([0, 3, 6, 8, 11, 14].includes(b)) chord('sawtooth', r + 12, r === 57, .13, .07, t, 2600); n('triangle', r - 12, .1, b % 4 === 2 ? .5 : .0002, t); if (s % 32 > 15 && [0, 2, 4, 7, 10, 12].includes(b)) n('sine', [81, 79, 76, 72, 76, 79][[0, 2, 4, 7, 10, 12].indexOf(b)], .16, .22, t); } },
    dad: { bpm: 104, f(s, t) { const b = s & 15, H = [62, 63, 66, 67, 69, 70, 72, 74]; if (b === 0 || b === 6 || b === 8) tone('sine', 130, 62, .2, .9, t, mus); if ([2, 3, 10, 12, 14].includes(b)) noise(3200, 2600, 2, .05, .34, t, mus); if (b % 2) hat(t, .07); const L = [0, -1, 2, 1, 0, -1, 1, 2, 3, -1, 4, 3, 2, 1, 2, -1, 4, -1, 5, 4, 3, 4, 3, 2, 3, 2, 1, -1, 0, -1, 0, -1][s & 31]; if (L >= 0) { n('sawtooth', H[L] + 12, .13, .14, t, 2200); n('sawtooth', H[L] + 12.12, .13, .1, t, 2200); } if (b % 4 === 0) n('triangle', 38, .2, .5, t); } },
    mom: { bpm: 120, f(s, t) { const r = [45, 50, 43, 48][s >> 4 & 3], b = s & 15; if (b % 4 === 0) kick(t); if (b % 8 === 4) { clap(t); snare(t, .2); } if (b % 4 === 2) hat(t, .24, .13); if (b % 2 === 0) n('sawtooth', r - 12 + (b % 4 ? 12 : 0), .12, .36, t, 900); if ([3, 6, 9, 14].includes(b)) chord('sawtooth', r + 24, r === 45 || r === 50, .1, .06, t, 3200); if (b === 0) { n('sawtooth', r + 31, 1.7, .05, t, 2600); n('sawtooth', r + 31.1, 1.7, .05, t, 2600); } } },
    neta: { bpm: 125, f(s, t) { const r = [48, 48, 44, 46][s >> 4 & 3], b = s & 15; if (b % 4 === 0) kick(t); if (b % 8 === 4) clap(t, .3); if (b % 4 === 2) hat(t, .2, .1); if (b % 2) hat(t, .06); if ([0, 3, 6, 9, 12].includes(b)) [0, 3, 7, 10].forEach(i => n('triangle', r + 12 + (r === 48 ? i : i === 3 ? 4 : i === 10 ? 11 : i), .14, .15, t)); if ([2, 5, 7, 10, 14].includes(b)) n('square', r - 12, .1, .22, t, 500); } },
    alon: { bpm: 142, f(s, t) { const r = [38, 38, 34, 36][s >> 4 & 3], b = s & 15; if (b === 0 || b === 10 || (s & 31) === 23) { kick(t); tone('sine', hz(r), hz(r - 1), .55, .7, t, mus); } if (b === 8) { snare(t, .6); clap(t, .3); } if (b % 2 === 0 || (s & 31) > 27) hat(t, .14); if (b % 4 === 0) { n('sawtooth', r + 36, .3, .07, t, 1800); n('sawtooth', r + 39, .3, .06, t, 1800); } if (b % 8 === 0) n('sawtooth', r + 43, .6, .08, t, 1500); if ([0, 3, 6].includes(b)) n('triangle', [74, 77, 81][b / 3], .3, .2, t); } }
  };
  let cur = null, step = 0, next = 0;
  function tick() { if (!cur || !ac || ac.state !== 'running') return; if (next < ac.currentTime) next = ac.currentTime + .05; while (next < ac.currentTime + .16) { T[cur].f(step, next); next += 15 / T[cur].bpm; step++; } }
  function music(name) { if (name === cur) return; cur = name; step = 0; next = 0; }
  /* muffled = the rival still holds the speaker; open = it is yours */
  function muffle(on) { if (ac) filt.frequency.setTargetAtTime(on ? 1100 : 18000, ac.currentTime, .12); }

  /* ---- speech ---- */
  function voices() { try { heVoice = speechSynthesis.getVoices().find(v => /^(he|iw)/i.test(v.lang)) || null; } catch (e) {} }
  try { voices(); speechSynthesis.addEventListener('voiceschanged', voices); } catch (e) {}
  function say(text, rate = 1.05, pitch = 1) { if (muted) return false; voices(); if (!heVoice) return false; try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.voice = heVoice; u.lang = heVoice.lang; u.rate = rate; u.pitch = pitch; speechSynthesis.speak(u); return true; } catch (e) { return false; } }

  const now = () => ac ? ac.currentTime : 0, S = {
    click() { tone('triangle', 520, 780, .07, .3); },
    hover() { tone('sine', 900, 1000, .04, .06); },
    lock() { tone('square', 150, 110, .12, .2, 0, sfx, 900); tone('square', 150, 100, .14, .2, now() + .13, sfx, 900); },
    pick() { tone('triangle', 330, 660, .1, .4); noise(3000, 800, 1, .07, .2); },
    tick(hot) { tone('square', hot ? 1500 : 1050, hot ? 1400 : 1000, .035, hot ? .2 : .1); },
    scribble() { for (let i = 0; i < 4; i++) noise(3500 + Math.random() * 2500, 2500, 3, .06, .07, now() + i * .09); },
    drum() { for (let i = 0; i < 12; i++) noise(320, 260, 1, .05, .12 + i * .025, now() + i * .042); },
    flip() { noise(500, 5000, 1.2, .16, .35); tone('triangle', 200, 140, .1, .5, now() + .17); },
    good(k = 0) { [0, 4, 7, 12].forEach((i, j) => { tone('triangle', hz(67 + k + i), hz(67 + k + i), .28, .32, now() + j * .06); tone('sine', hz(79 + k + i), hz(79 + k + i), .3, .12, now() + j * .06); }); },
    bad() { noise(300, 4200, 3, .13, .6); noise(4200, 260, 3, .24, .6, now() + .13); tone('sawtooth', 185, 170, .28, .35, now() + .42, sfx, 1400); tone('sawtooth', 138, 65, .75, .4, now() + .72, sfx, 1200); },
    boom() { tone('sine', 120, 32, .6, 1); noise(900, 80, .6, .4, .5); },
    count(go) { tone('square', go ? 880 : 440, go ? 880 : 440, go ? .4 : .13, .2, 0, sfx, 3000); if (go) S.boom(); },
    unlock() { [72, 76, 79, 84, 88].forEach((m, i) => tone('square', hz(m), hz(m), .13, .16, now() + i * .07, sfx, 4000)); noise(5000, 11000, 1, .5, .12, now() + .2); },
    pop() { tone('sine', 300 + Math.random() * 300, 900, .07, .22); },
    whoosh() { noise(300, 3000, .9, .32, .4); },
    fanfare() { [[60, 0], [60, .12], [60, .24], [67, .36], [64, .6], [67, .72], [72, .9]].forEach(([m, t], i) => [0, 4, 7].forEach(k => tone('sawtooth', hz(m + k), hz(m + k), i > 5 ? .9 : .16, .13, now() + t, sfx, 3200))); },
    blab(p) { for (let i = 0; i < 6; i++) { const f = p * (1 + Math.random() * .35); tone('square', f, f * .92, .055, .1, now() + i * .075, sfx, 1600); } },
    scream() {
      if (!ac) return; const t = now(), g = ac.createGain(); env(g, t, 1.6, 1.5, .08); g.connect(sfx);
      [[1, 'sawtooth'], [1.007, 'sawtooth'], [2.01, 'square']].forEach(([k, ty]) => {
        const o = ac.createOscillator(), l = ac.createOscillator(), lg = ac.createGain(); o.type = ty; l.frequency.value = 27; lg.gain.value = 45 * k; l.connect(lg); lg.connect(o.frequency);
        o.frequency.setValueAtTime(420 * k, t); o.frequency.exponentialRampToValueAtTime(980 * k, t + .18); o.frequency.setValueAtTime(980 * k, t + .9); o.frequency.exponentialRampToValueAtTime(500 * k, t + 1.45);
        [900, 1500, 2900].forEach((fr, i) => { const f = ac.createBiquadFilter(), q = ac.createGain(); f.type = 'bandpass'; f.frequency.value = fr; f.Q.value = 5; q.gain.value = [.9, .7, .5][i] / k; o.connect(f); f.connect(q); q.connect(g); });
        o.start(t); l.start(t); o.stop(t + 1.6); l.stop(t + 1.6);
      }); noise(2500, 3500, .6, 1.2, .12);
    }
  };
  const freq = new Uint8Array(64);
  return {
    sleep(on) { if (ac) on ? ac.suspend() : ac.resume(); },
    init, music, muffle, say, sample, hush, ...S,
    get muted() { return muted; },
    mute() { muted = !muted; try { localStorage.setItem('spfight-mute', muted ? '1' : '0'); } catch (e) {} if (master) master.gain.setTargetAtTime(muted ? 0 : .9, ac.currentTime, .02); if (muted) try { speechSynthesis.cancel(); } catch (e) {} return muted; },
    /* 0..1 per band, for everything on screen that dances */
    bands(k) { const out = []; if (ana && cur && ac.state === 'running') { ana.getByteFrequencyData(freq); for (let i = 0; i < k; i++) out.push(freq[1 + Math.floor((i / k) ** 1.4 * 34)] / 255); } else { const t = performance.now() / 1000; for (let i = 0; i < k; i++) out.push(.22 + .16 * Math.sin(t * 2.2 + i * 1.3) + .08 * Math.sin(t * 5 + i * 2.1)); } return out; }
  };
})();
