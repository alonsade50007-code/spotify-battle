/* Flow: menu -> intro -> 10 questions -> win | lose. The scene (rival on the right, question on the left) stays, only its text changes. */
'use strict';
{
  const $ = s => document.querySelector(s), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const LV = [
    { id: 'guy', name: 'גיא', rank: 'טירון', f: '#2f6bff', t: '#fff', c: '#2f6bff', disc: '#7fa5ff', desk: '#152c70', time: 10, track: 'עוד משחק אחד וסיימתי', pitch: 330,
      hi: 'רגע, אני שם את הפלייסטיישן על פאוז.', chat: ['קל.', 'את זה אפילו אני יודע.', 'כבר סיימתי.', 'נו, אני באמצע משחק.'],
      lose: 'אשכרה הפסדת לגיא, יא לוזר', loseSub: 'לגיא. שלא פתח מחברת מאז כיתה ב׳.', laugh: [['laugh1', 1.1], ['laugh2', 1]], gloat: 'חחחחח תחזור לגן!', win: 'גיא חזר לפלייסטיישן כאילו כלום לא קרה.', beat: 'לא פייר, השלט נתקע!' },
    { id: 'inbar', name: 'ענבר', rank: 'מתחיל', f: '#ff8a3d', t: '#21142b', c: '#e8590c', disc: '#ffc08f', desk: '#6d2c0b', time: 12, track: 'שנייה, אני בשיחה', pitch: 430,
      hi: 'שנייה, אני בשיחה. טוב, דבר.', chat: ['פתרתי. תוך כדי שיחה.', 'חברה שלי אומרת שאתה איטי.', 'סיימתי, אתה עוד פה?'],
      lose: 'ענבר ניצחה אותך באמצע שיחת טלפון', loseSub: 'היא אפילו לא ניתקה. די מביך.', laugh: [['laugh2', 1], ['laugh4', .8]], gloat: 'אתם לא מבינים מה קרה פה עכשיו!', win: 'ענבר מספרת על זה לכל אנשי הקשר.', beat: 'רגע, לא הקשבתי!' },
    { id: 'dad', name: 'אבא', rank: 'מתקדם', f: '#f7c92f', t: '#21142b', c: '#c98a00', disc: '#ffe58f', desk: '#6b4d06', time: 14, track: 'תתארגן לסבתא', pitch: 150,
      hi: 'יאללה מהר, צריך להתארגן לסבתא.', chat: ['לוח הכפל, איתי?', 'אני כבר עם נעליים.', 'נו, סבתא מחכה.'],
      lose: 'אבא ניצח, ועוד עם כפכפים', loseSub: 'לא נורא. לוח הכפל עוד יחכה לך בבית.', laugh: [['laugh3', .85]], gloat: 'עכשיו תתארגן לסבתא.', win: 'אבא דורש משחק חוזר אחרי סבתא.', beat: 'מה? בדקתי פעמיים!' },
    { id: 'mom', name: 'אמא', rank: 'מקצוען', f: '#ff5fa2', t: '#21142b', c: '#d91e6e', disc: '#ffabce', desk: '#6d1440', time: 20, track: 'מי השאיר ככה את הסלון', pitch: 290,
      hi: 'קודם חשבון, אחר כך ספוטיפיי.', chat: ['אני מחכה.', 'שב ישר ותפתור.', 'סיימתי. וגם קיפלתי כביסה.'],
      lose: 'אני שולחת אותך לפנימייה!', loseSub: 'אמא כבר ממלאת את הטפסים. אבל הגעת לשלב הרביעי, וזה יפה.', laugh: [['laugh4', .55]], gloat: 'המעטפה כבר על השולחן.', win: 'הפנימייה מבוטלת. בינתיים.', beat: 'מי לימד אותך את זה?!' },
    { id: 'neta', name: 'נטע', rank: 'מאסטר', f: '#8557ff', t: '#fff', c: '#6a35f0', disc: '#c0a8ff', desk: '#2f1874', time: 30, track: 'שערה על הכרית', pitch: 380,
      hi: 'הגעת עד אליי? טוב, תזהר מהשערות.', chat: ['פתרתי בראש, בלי דף.', 'קח את הזמן.', 'סיימתי. יש לך שערה על המסך.'],
      lose: 'נטע הייתה מהירה יותר', loseSub: 'בשלב הזה כבר אין בושה. רוב האנשים היו שולפים מחשבון.', laugh: [['laugh3', .35]], gloat: 'היית קרוב, באמת.', win: 'נטע מודה בזה, אבל רק פעם אחת.', beat: 'וואו. לא ציפיתי.' },
    { id: 'alon', name: 'אלון', rank: 'בני גורן הבא', f: '#21142b', t: '#fff', c: '#e0182d', disc: '#f3ecdf', desk: '#4b3a5c', time: 60, track: 'שוב פעם נגמר הדלק', pitch: 190,
      hi: 'כל הכבוד שהגעת לפה. מכאן זה רק אנחנו.', chat: ['תרגיל יפה, זה.', 'קח נשימה.', 'אני סיימתי. אין לחץ.'],
      lose: 'הפסדת לאלון, וזה כבוד גדול', loseSub: 'מעטים מאוד מגיעים בכלל לשלב הזה. הקהל עומד ומוחא לך כפיים.', laugh: [['clap', 1]], gloat: 'קרב מכובד. לחיצת יד.', win: '', beat: 'בני גורן בעצמו היה גאה בך.' }
  ];
  const STAR = '<svg viewBox="0 0 24 24"><path d="M12 2.800l2.800 6 6.500.8-4.800 4.500 1.300 6.500L12 17.400l-5.800 3.200 1.300-6.500L2.700 9.600l6.500-.8z"/></svg>', stars = n => `<span class="st" role="img" aria-label="רמה ${n} מתוך 6">${STAR.repeat(n)}</span>`;
  const LOCK = '<svg viewBox="0 0 24 24"><rect x="4" y="11" width="16" height="10" rx="2.500" fill="currentColor"/><path d="M8 11V7.500a4 4 0 0 1 8 0V11"/></svg>', OK = '<svg viewBox="0 0 24 24"><path d="M4 13l5.500 5.500L20 6.500"/></svg>';
  const VOL = m => `<svg viewBox="0 0 24 24"><path d="M4 9.500v5h3.500L13 19V5L7.500 9.500z" fill="currentColor"/>${m ? '<path d="M17 9.500l5 5M22 9.500l-5 5"/>' : '<path d="M16.500 9a4 4 0 0 1 0 6M19 6.300a8 8 0 0 1 0 11.400"/>'}</svg>`;

  let won = 0, scr = 'start', lv = 0, qi = 0, cur = null, left = 0, total = 1, running = false, locked = true, fresh = false, tok = 0, spent = 0, lastTick = 0, chatAt = 0, ch = null;
  /* progress lives in localStorage, with a cookie as a second copy. runs[level] = where the player stopped inside a level */
  let runs = {};
  const put = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} try { document.cookie = `${k}=${encodeURIComponent(v)};max-age=31536000;samesite=lax;path=${location.pathname.replace(/[^/]*$/, '')}`; } catch (e) {} };
  const get = k => { let v = null; try { v = localStorage.getItem(k); } catch (e) {} if (v == null) try { const m = document.cookie.match(new RegExp('(?:^|; )' + k + '=([^;]*)')); v = m && decodeURIComponent(m[1]); } catch (e) {} return v; };
  const goodRun = r => r && Number.isInteger(r.qi) && r.qi > 0 && r.qi < 10 && (!r.cur || Array.isArray(r.cur.opts) && r.cur.opts.length === 4 && r.cur.opts.includes(r.cur.a));
  won = Math.min(6, Math.max(0, parseInt(get('spfight-won'), 10) || 0));
  /* some in-app browsers forget everything on exit; CODES[n] brings a player back to n beaten levels */
  const CODES = ['', '7314', '2865', '5092', '6437', '1958', '8206'], codeLine = n => `הקוד שלך להמשך: <b class="code">${CODES[n]}</b>`;
  try { const r = JSON.parse(get('spfight-runs')) || {}; for (let i = 0; i <= Math.min(5, won); i++) if (goodRun(r[i])) runs[i] = r[i]; } catch (e) {}
  const save = () => { put('spfight-won', won); put('spfight-runs', JSON.stringify(runs)); };
  save(); // players from before the cookie existed get their second copy now
  const keep = r => { if (r) runs[lv] = r; else delete runs[lv]; put('spfight-runs', JSON.stringify(runs)); };
  const sleep = ms => { const k = tok; return new Promise(r => setTimeout(() => k === tok && r(), ms)); }; // a stale flow simply never resumes
  const mood = m => ch.dataset.m = m, esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const clock = s => `0:${String(Math.max(0, Math.ceil(s))).padStart(2, '0')}`.replace('0:60', '1:00');

  /* ---------- menu ---------- */
  function drawMenu() {
    $('#bars').innerHTML = LV.map((l, i) => {
      const st = i < won ? 'won' : i === won ? 'play' : 'lock';
      const run = st !== 'lock' && runs[i];
      return `<button class="lvl ${st}${run ? ' run' : ''}" data-i="${i}" style="--i:${i};--f:${l.f};--t:${l.t}" aria-label="שלב ${i + 1}: ${l.name}, ${l.rank}${st === 'lock' ? ', נעול' : run ? `, להמשיך משאלה ${run.qi + 1}` : ''}"><span class="in"><span class="hdw">${drawChar(l.id, true)}</span><b>${l.name}</b><em>${l.rank}</em>${stars(i + 1)}<span class="bdg">${st === 'lock' ? LOCK : run ? `שאלה ${run.qi + 1}` : st === 'won' ? OK + '<span>ניצחת</span>' : 'לשחק'}</span></span></button>`;
    }).join('');
    document.querySelectorAll('.lvl .ch').forEach((s, i) => s.querySelectorAll('.ey,.bob').forEach(e => e.style.animationDelay = -i * 1.1 + 's'));
    $('#who').textContent = won < 6 ? `המוזיקה אצל ${LV[won].name}` : 'המוזיקה אצלך';
  }
  function show(id) { ['start', 'menu', 'stage', 'finale'].forEach(s => $('#' + s).hidden = s !== id); scr = id; }
  function menu() { tok++; running = false; Snd.hush(); Snd.muffle(false); Snd.music('menu'); drawMenu(); show('menu'); P.length = 0; }
  function toast(t) { const e = $('#toast'); e.textContent = t; e.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove('on'), 1900); }

  $('#bars').onclick = e => {
    const b = e.target.closest('.lvl'); if (!b) return; const i = +b.dataset.i;
    if (i > won) { Snd.lock(); b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); toast(`קודם צריך לנצח את ${LV[i - 1].name}`); return; }
    Snd.click(); intro(i);
  };
  $('#bars').onpointerover = e => { const b = e.target.closest('.lvl'); document.querySelectorAll('.lvl').forEach(x => x.querySelector('.ch').dataset.m = x === b ? (+x.dataset.i > won ? 'smug' : 'laugh') : 'idle'); };
  $('#bars').onpointerleave = () => document.querySelectorAll('.lvl .ch').forEach(x => x.dataset.m = 'idle');

  /* ---------- scene helpers ---------- */
  function setScene(i) {
    lv = i; const l = LV[i], s = $('#stage').style;
    for (const [k, v] of [['--f', l.f], ['--t', l.t], ['--c', l.c], ['--disc', l.disc], ['--desk', l.desk]]) s.setProperty(k, v);
    $('#char').innerHTML = drawChar(l.id); ch = $('#char .ch');
    $('#char').style.animation = 'none'; void $('#char').offsetWidth; $('#char').style.animation = '';
    $('#trN').textContent = l.track; $('#trA').textContent = l.name;
    $('#stage').dataset.c = l.id; state('intro'); show('stage'); P.length = 0; talk('');
  }
  /* inline colours would beat the red of [data-s=lose], so they are lifted while it shows */
  function state(s) {
    const e = $('#stage'), l = LV[lv]; e.dataset.s = s;
    for (const [k, v] of [['--f', l.f], ['--t', l.t], ['--disc', l.disc], ['--desk', l.desk]]) s === 'lose' ? e.style.removeProperty(k) : e.style.setProperty(k, v);
    $('.player').classList.remove('hot');
  }
  function talk(t) { const e = $('#say'); e.classList.remove('on'); if (!t) return; e.textContent = t; void e.offsetWidth; e.classList.add('on'); Snd.blab(LV[lv].pitch); }
  function board(v) { const b = ch.querySelector('.bd'); if (v == null) return b.classList.remove('rev'); const t = b.querySelector('.bt'); t.textContent = v; t.setAttribute('font-size', [76, 76, 76, 76, 62, 50][Math.min(5, String(v).length)]); b.classList.add('rev'); }
  function segs(bad) { $('#segs').innerHTML = [...Array(10)].map((_, i) => `<i class="${i < qi ? 'ok' : i === qi ? (bad ? 'x' : 'on') : ''}"></i>`).join(''); $('#qn').textContent = `שאלה ${Math.min(10, qi + 1)} מתוך 10`; }
  function timeUI() { const k = 1 - left / total; $('#tb').style.setProperty('--k', k); $('#t0').textContent = clock(Math.floor(total - left)); $('#t1').textContent = '-' + clock(left); }
  function wipe(color, html, d) { const w = $('#wipe'); w.className = ''; w.style.background = color; w.style.setProperty('--d', d + 'ms'); w.firstElementChild.innerHTML = html; void w.offsetWidth; w.className = 'go'; setTimeout(() => w.className = '', d); }
  function fit(e) { const box = $('#q'), cs = getComputedStyle(box), w = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight); const max = Math.min(150, box.clientHeight * .42); e.style.fontSize = max + 'px'; const r = w / e.scrollWidth; if (r < 1) e.style.fontSize = Math.floor(max * r) + 'px'; }

  /* ---------- flow ---------- */
  function intro(i) {
    tok++; running = false; locked = true; Snd.hush(); setScene(i); const l = LV[i], run = runs[i]; qi = run ? run.qi : 0; segs(); total = left = l.time; timeUI();
    Snd.music(l.id); Snd.muffle(false); Snd.whoosh(); mood('smug');
    $('#q').innerHTML = `<div class="sub"><b>שלב ${i + 1}</b></div><div class="big">${l.name}<br>${l.rank}</div>${stars(i + 1)}<div class="sub">${run ? `עצרת בשאלה ${run.qi + 1}<br>שמרנו לך את המקום` : `10 שאלות<br>${l.time} שניות לשאלה<br>טעות אחת והפסדת`}</div>`;
    $('#a').innerHTML = `<div class="btns"><button class="btn" id="go">${run ? `להמשיך משאלה ${run.qi + 1}` : 'יאללה, מתחילים'}</button>${run ? '<button class="btn gh" id="anew">מהתחלה</button>' : ''}</div>`; $('#go').onclick = () => { Snd.click(); start(true, run); };
    if (run) $('#anew').onclick = () => { Snd.click(); keep(null); start(true); };
    const k = tok; setTimeout(() => k === tok && talk(l.hi), 450);
  }
  async function start(count, run) {
    tok++; Snd.hush(); state('play'); qi = run ? run.qi : 0; spent = run ? +run.spent || 0 : 0; segs(); talk(''); board(null); mood('idle'); Snd.music(LV[lv].id); Snd.muffle(true); total = left = LV[lv].time; timeUI(); $('#a').innerHTML = '';
    if (count) for (const n of [3, 2, 1]) { $('#q').innerHTML = `<div class="cnt">${n}</div>`; Snd.count(); await sleep(520); }
    Snd.count(true); ask(run);
  }
  const mark = () => { if (qi) keep({ qi, cur, left: Math.ceil(left), spent }); };
  function ask(run) {
    const l = LV[lv]; const old = run && run.cur; cur = old || makeQuestion(lv, qi); segs(); board(null); talk(''); mood('write'); $('.player').classList.remove('hot');
    const q = $('#q'), tall = innerWidth < 681 && innerHeight > innerWidth, body = cur.q ? esc(tall ? cur.seq ? cur.q.replace(/^((?:[^,]+, ){3})/, '$1\n') : cur.q.replace(' = ', '\n= ') : cur.q).replace('▢', '<i class="hole"></i>') : '';
    q.innerHTML = (cur.word ? `<div class="wd">${cur.word}</div>` : cur.seq ? '<div class="wd">מה המספר הבא?</div>' : '') + (cur.q ? `<div class="ex">${body}${cur.word || cur.seq || cur.q.includes('=') || tall ? '' : ' = ?'}</div>` : '');
    const ex = q.querySelector('.ex'); if (ex) fit(ex);
    $('#a').innerHTML = `<div class="opts">${cur.opts.map((o, i) => `<button class="op" data-v="${o}"><kbd>${i + 1}</kbd>${o}</button>`).join('')}</div>`;
    total = l.time; left = old ? Math.min(total, Math.max(5, +run.left || total)) : total; lastTick = Math.ceil(left); chatAt = total - left + left * (.35 + Math.random() * .2); mark(); locked = false; running = true; timeUI();
  }
  async function answer(v, btn) {
    if (locked) return; locked = true; running = false; spent += total - left;
    if (v !== cur.a) keep(null); else if (qi < 9) keep({ qi: qi + 1, spent }); else { fresh = lv >= won; won = Math.max(won, lv + 1); delete runs[lv]; save(); }
    if (btn) { Snd.pick(); btn.classList.add('sel'); } $('.opts').classList.add('lk'); talk('');
    if (btn) { Snd.drum(); await sleep(520); }
    board(cur.a); Snd.flip(); mood('smug'); await sleep(620);
    if (v === cur.a) {
      Snd.good(qi % 5); mood('shock'); burst(innerWidth * .3, innerHeight * .5, 26, [LV[lv].disc, '#fff', '#21142b', '#1ed760']);
      wipe('#12a84a', `${P1(['נכון!', 'בול!', 'יפה!', 'מדויק!', 'חזק!'])}<small>${v} = ${cur.a}</small>`, 1050); await sleep(760);
      qi++; if (qi >= 10) return win(); ask();
    } else lose(v);
  }
  const P1 = a => a[Math.random() * a.length | 0];
  async function lose(v) {
    const l = LV[lv], late = v == null; Snd.music(null); Snd.bad(); navigator.vibrate && navigator.vibrate([90, 50, 200]); segs(true);
    wipe('#e0182d', late ? 'נגמר הזמן' : `טעות<small>${v} ≠ ${cur.a}</small>`, 1250); $('#stage').classList.add('shake'); await sleep(520);
    P.length = 0; state('lose'); $('#stage').classList.remove('shake'); const scream = l.id === 'mom'; mood(scream ? 'scream' : l.id === 'alon' ? 'idle' : 'laugh');
    $('#q').innerHTML = `<div class="big">${l.lose}</div><div class="sub">${l.loseSub}</div><div class="sub"><b>נפלת בשאלה ${qi + 1}. התשובה הנכונה: ${cur.a}</b></div>`;
    $('#a').innerHTML = '<div class="btns"><button class="btn lt" id="re">לשחק שוב</button><button class="btn gh" id="qt">יציאה</button></div>';
    $('#re').onclick = () => { Snd.click(); start(false); }; $('#qt').onclick = () => { Snd.click(); menu(); };
    await sleep(420); let wait = 350;
    if (scream) { Snd.scream(); $('#stage').classList.add('shake'); }
    if (Snd.say(l.lose, scream ? 1.25 : 1, scream ? 1.7 : l.id === 'alon' ? .8 : 1)) wait = l.lose.length * 72 + 250; else if (scream) wait = 1500;
    await sleep(wait); $('#stage').classList.remove('shake'); let d = 0;
    for (const [n, vol] of l.laugh) { Snd.sample(n, vol, d); d += n === 'laugh1' ? 5.2 : 2.6; }
    if (scream) { await sleep(500); mood('smug'); } if (l.id === 'alon') mood('smug'); talk(l.gloat);
  }
  async function win() {
    const l = LV[lv], first = fresh, avg = (spent / 10).toFixed(1); segs(); state('win'); Snd.muffle(false);
    if (lv === 5) { $('#a').innerHTML = ''; return finale(); }
    Snd.fanfare(); Snd.sample('cheer', .8, .15); mood('shock'); board(null); const n = LV[lv + 1];
    $('#qn').textContent = '10 מתוך 10';
    $('#q').innerHTML = `<div class="big">ניצחת את ${l.name}!</div><div class="sub">השליטה במוזיקה עברה אליך. ${l.win}</div><div class="sub avg"><b>${avg} שניות לתשובה בממוצע</b></div><div class="sub">${codeLine(won)}</div>`;
    $('#a').innerHTML = `<div class="btns"><button class="btn" id="nx">הבא בתור: ${n.name}</button><button class="btn gh" id="qt">לתפריט</button></div>`;
    $('#nx').onclick = () => { Snd.click(); intro(lv + 1); }; $('#qt').onclick = () => { Snd.click(); menu(); };
    rain(1500); await sleep(500); talk(l.beat); await sleep(700); if (first) Snd.unlock(); 
  }
  function finale() {
    tok++; show('finale'); P.length = 0; Snd.music('mom'); Snd.muffle(false); Snd.fanfare(); Snd.sample('cheer', 1, .2); Snd.sample('clap', .8, 4);
    $('#band').innerHTML = LV.map(l => `<div>${drawChar(l.id, true)}</div>`).join(''); document.querySelectorAll('#band .ch').forEach((c, i) => c.dataset.m = i % 2 ? 'laugh' : 'smug');
    Snd.say('הספוטיפיי שלך. לתמיד.'); rain(6000);
  }

  /* ---------- particles ---------- */
  const P = [], fx = $('#fx'), bg = $('#bg'), fc = fx.getContext('2d'), bc = bg.getContext('2d'); let W = 0, H = 0, rainT = 0, amb = 0;
  function size() { const d = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight; for (const [c, x] of [[fx, fc], [bg, bc]]) { c.width = W * d; c.height = H * d; x.setTransform(d, 0, 0, d, 0, 0); } const e = $('#q .ex'); if (e) fit(e); }
  addEventListener('resize', size);
  const COL = ['#ff4f5e', '#ffd23f', '#2f6bff', '#ff8a3d', '#8557ff', '#fff', '#21142b'];
  function burst(x, y, n, cols) { if (calm) return; for (let i = 0; i < n; i++) { const a = Math.random() * 6.3, v = 200 + Math.random() * 500; P.push({ k: 'rect', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 260, g: 900, r: a, vr: 8 * (Math.random() - .5), s: 9 + Math.random() * 9, c: cols[i % cols.length], l: 1.6 }); } }
  function rain(ms) { if (!calm) rainT = performance.now() + ms; }
  const KIND = { guy: 'ps', inbar: 'heart', dad: 'note', mom: 'note', neta: 'hair', alon: 'drop' };
  function ambient() { const l = LV[lv], k = Math.random() < .5 ? 'note' : KIND[l.id], fall = k === 'hair' || k === 'drop'; P.push({ k, bg: 1, x: Math.random() * W, y: fall ? -20 : H * .8, vx: 30 * (Math.random() - .5), vy: fall ? 70 + Math.random() * 50 : -60 - Math.random() * 60, g: 0, r: Math.random() - .5, vr: (Math.random() - .5) * 1.4, s: 18 + Math.random() * 16, c: k === 'hair' ? '#21142b' : l.disc, l: 6, v: Math.random() * 4 | 0 }); }
  function draw(c, p) {
    c.save(); c.translate(p.x, p.y); c.rotate(p.r); c.globalAlpha = Math.min(1, p.l) * (p.bg ? .75 : 1); c.fillStyle = c.strokeStyle = p.c; c.lineWidth = p.s * .16; c.lineCap = c.lineJoin = 'round'; const s = p.s; c.beginPath();
    if (p.k === 'rect') c.fillRect(-s / 2, -s / 4, s, s / 2);
    else if (p.k === 'note') { c.ellipse(-s * .3, s * .5, s * .26, s * .2, -.3, 0, 7); c.fill(); c.beginPath(); c.moveTo(-s * .07, s * .45); c.lineTo(-s * .07, -s * .6); c.quadraticCurveTo(s * .4, -s * .4, s * .35, 0); c.stroke(); }
    else if (p.k === 'hair') { c.lineWidth = 2; c.moveTo(-s, 0); c.bezierCurveTo(-s * .4, -s, s * .3, s, s, -s * .2); c.stroke(); }
    else if (p.k === 'drop') { c.moveTo(0, -s * .6); c.quadraticCurveTo(s * .55, s * .2, 0, s * .4); c.quadraticCurveTo(-s * .55, s * .2, 0, -s * .6); c.fill(); }
    else if (p.k === 'heart') { c.moveTo(0, s * .5); c.bezierCurveTo(-s, -s * .2, -s * .4, -s * .8, 0, -s * .25); c.bezierCurveTo(s * .4, -s * .8, s, -s * .2, 0, s * .5); c.fill(); }
    else { const q = s * .45; if (p.v === 0) { c.moveTo(0, -q); c.lineTo(q, q * .8); c.lineTo(-q, q * .8); c.closePath(); } else if (p.v === 1) c.arc(0, 0, q, 0, 7); else if (p.v === 2) c.rect(-q, -q, 2 * q, 2 * q); else { c.moveTo(-q, -q); c.lineTo(q, q); c.moveTo(q, -q); c.lineTo(-q, q); } c.stroke(); }
    c.restore();
  }

  /* ---------- frame ---------- */
  let last = performance.now(), scrib = 0;
  function frame(now) {
    const dt = Math.min(.1, (now - last) / 1000); last = now; requestAnimationFrame(frame);
    if (running) {
      left -= dt; timeUI(); const s = Math.ceil(left), hot = left < Math.max(3, total * .25); $('.player').classList.toggle('hot', hot);
      if (s !== lastTick) { lastTick = s; mark(); if (hot) Snd.tick(s <= 3); }
      const done = total - left > chatAt;
      if (!done && (scrib -= dt) < 0) { Snd.scribble(); scrib = .55 + Math.random() * .5; }
      if (done && ch.dataset.m === 'write') { mood('smug'); talk(P1(LV[lv].chat)); }
      if (left <= 0) { left = 0; timeUI(); answer(null); }
    }
    const b = Snd.bands(scr === 'stage' ? 26 : 6);
    if (scr === 'menu') { if (!calm) document.querySelectorAll('.lvl').forEach((e, i) => e.style.setProperty('--p', b[i].toFixed(3))); document.querySelectorAll('.eq b').forEach((e, i) => e.style.setProperty('--v', (.2 + b[i] * .8).toFixed(2))); }
    if (scr === 'finale' || scr === 'start') document.querySelectorAll('.band div').forEach((e, i) => e.style.setProperty('--p', b[(i * 2) % 5].toFixed(3)));
    if (scr === 'stage') {
      bc.clearRect(0, 0, W, H); const w = W / 26; bc.fillStyle = getComputedStyle($('#stage')).getPropertyValue('--disc'); bc.globalAlpha = LV[lv].id === 'alon' && $('#stage').dataset.s !== 'lose' ? .13 : .3;
      if ($('#stage').dataset.s !== 'lose') for (let i = 0; i < 26; i++) { const h = H * (.16 + b[i] * .5); bc.fillRect(i * w + 3, H * .92 - h, w - 6, h); } bc.globalAlpha = 1;
      if (!calm && (amb -= dt) < 0 && $('#stage').dataset.s !== 'lose') { ambient(); amb = .55; }
    }
    if (now < rainT) for (let i = 0; i < 3; i++) P.push({ k: 'rect', x: Math.random() * W, y: -20, vx: 60 * (Math.random() - .5), vy: 160 + Math.random() * 200, g: 120, r: Math.random() * 6, vr: 6 * (Math.random() - .5), s: 10 + Math.random() * 10, c: P1(COL), l: 4 });
    fc.clearRect(0, 0, W, H);
    for (let i = P.length; i--;) { const p = P[i]; p.l -= dt; p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.r += p.vr * dt; if (p.l <= 0 || p.y > H + 40) P.splice(i, 1); else draw(p.bg ? bc : fc, p); }
  }

  /* ---------- controls ---------- */
  $('#a').onclick = e => { const b = e.target.closest('.op'); if (b) answer(+b.dataset.v, b); };
  $('#exit').onclick = () => { Snd.click(); menu(); }; $('#fin').onclick = () => { Snd.click(); rainT = 0; menu(); };
  const mutes = document.querySelectorAll('.mute'), vol = () => mutes.forEach(b => { b.innerHTML = VOL(Snd.muted); b.setAttribute('aria-pressed', Snd.muted); });
  mutes.forEach(b => b.onclick = () => { Snd.mute(); vol(); }); vol();
  const help = $('#help'); let sure = 0; const rs = $('#reset');
  $('#helpB').onclick = () => { Snd.click(); sure = 0; rs.textContent = 'לאפס את ההתקדמות'; $('#mine').hidden = !won; if (won) $('#mine').innerHTML = codeLine(won); help.showModal(); }; $('#helpX').onclick = () => { Snd.click(); help.close(); };
  help.onclick = e => { if (e.target === help) help.close(); };
  rs.onclick = () => { if (!sure++) { rs.textContent = 'בטוח? לחיצה נוספת מאפסת'; return; } won = 0; runs = {}; save(); drawMenu(); help.close(); toast('ההתקדמות אופסה'); };
  addEventListener('keydown', e => {
    if (document.querySelector('dialog[open]') || e.repeat || e.target.id === 'codeB') return;
    if (scr === 'start' && e.key === 'Enter') { e.preventDefault(); return begin(); }
    if (scr === 'stage') { if (/^[1-4]$/.test(e.key)) { const b = document.querySelectorAll('.op')[e.key - 1]; if (b) answer(+b.dataset.v, b); } if (e.key === 'Escape') menu(); if (e.key === 'Enter' && document.activeElement === document.body) { const b = $('#a .btn'); if (b) b.click(); } }
  });
  const wake = () => { Snd.init(); if (scr === 'menu' || scr === 'start') Snd.music('menu'); };
  addEventListener('pointerdown', wake, true); addEventListener('keydown', wake, true);
  document.addEventListener('visibilitychange', () => { Snd.sleep(document.hidden); if (document.hidden) try { speechSynthesis.cancel(); } catch (e) {} });

  $('#crew').innerHTML = LV.map((l, i) => `<div style="--i:${i}">${drawChar(l.id, true)}</div>`).join(''); document.querySelectorAll('#crew .ch').forEach((c, i) => { c.dataset.m = i % 2 ? 'smug' : 'laugh'; });
  const begin = () => { Snd.init(); Snd.click(); Snd.whoosh(); menu(); }; $('#startB').onclick = begin;
  const code = $('#code'), codeI = $('#codeI'); code.onclick = e => { if (e.target === code) code.close(); }; $('#codeX').onclick = () => code.close();
  $('#codeB').onclick = () => { Snd.click(); codeI.value = ''; $('#codeE').textContent = ''; code.showModal(); codeI.focus(); };
  $('#codeF').onsubmit = e => {
    e.preventDefault(); const n = CODES.indexOf(codeI.value.replace(/\D/g, ''));
    if (n < 1) { Snd.lock(); $('#codeE').textContent = 'הקוד לא מוכר. בדוק שוב את ארבע הספרות.'; codeI.select(); return; }
    won = Math.max(won, n); save(); code.close(); begin(); Snd.unlock(); toast(won < 6 ? `ממשיכים. הבא בתור: ${LV[won].name}` : 'כל השלבים פתוחים');
  };
  size(); drawMenu(); requestAnimationFrame(frame);
  /* a new version reloads the page: come back to the same question */
  const hot = window.claude && window.claude.hot;
  if (hot) { hot.snapshot(() => scr === 'stage' && $('#stage').dataset.s === 'play' ? { lv, run: runs[lv] } : {}); const back = d => { if (d && LV[d.lv] && d.lv <= won) { if (goodRun(d.run)) runs[d.lv] = d.run; intro(d.lv); } }; hot.ready ? hot.ready(back) : back(hot.data); }
}
