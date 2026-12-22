/* Six levels, ten slots each, rising. A slot returns {q | word, a, near:[tempting wrong answers]} */
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), P = a => a[R(0, a.length - 1)], M = '−';
const add = (a, b) => ({ q: `${a} + ${b}`, a: a + b, near: [a + b + 10, a + b - 10, a + b + 1, a + b - 1] });
const sub = (a, b) => ({ q: `${a} ${M} ${b}`, a: a - b, near: [a - b + 10, a - b - 10, a - b + 1, a - b - 1] });
const mul = (a, b) => ({ q: `${a} × ${b}`, a: a * b, near: a > 10 && b > 10 ? [a * b + 10, a * b - 10, a * b + 20, a * b - 20, a * b + 100] : [a * (b + 1), a * (b - 1), (a + 1) * b, (a - 1) * b, a * b + 2, a * b - 2] });
const div = (a, b) => ({ q: `${a * b} ÷ ${a}`, a: b, near: [b + 1, b - 1, b + 2, b - 2] });
const hole = (a, b) => ({ q: `▢ × ${a} = ${a * b}`, a: b, near: [b + 1, b - 1, b + 2, b - 2] });
const seq = (arr, a, near) => ({ q: arr.join(', ') + ', ?', a, near, seq: 1 });
const ex = (q, a, near = []) => ({ q, a, near });
const word = (w, a, near = []) => ({ word: w, a, near });

const LEVELS = [
  [ // גיא
    () => add(R(1, 4), R(1, 4)), () => add(R(3, 6), R(2, 4)), () => sub(R(6, 9), R(1, 4)), () => add(10, R(2, 9)),
    () => { const a = R(3, 9); return ex(`${a} + ${a}`, 2 * a, [2 * a + 1, 2 * a - 1, 2 * a + 2]); },
    () => sub(R(11, 15), R(2, 5)), () => add(R(6, 9), R(5, 8)), () => { const a = R(2, 4), b = R(1, 4), c = R(2, 5); return ex(`${a} + ${b} + ${c}`, a + b + c, [a + b, a + b + c + 1]); },
    () => mul(2, R(3, 6)), () => { const a = R(3, 7), b = R(3, 8); return { q: `▢ + ${a} = ${a + b}`, a: b, near: [b + 1, b - 1, a + b] }; }
  ],
  [ // ענבר
    () => add(R(12, 18), R(4, 9)), () => mul(R(3, 5), R(3, 5)), () => add(R(23, 38), R(14, 29)), () => sub(R(30, 45), R(6, 9)),
    () => mul(5, R(6, 9)), () => { const s = R(2, 6), d = R(3, 5); return seq([0, 1, 2, 3].map(i => s + i * d), s + 4 * d, [s + 4 * d + 1, s + 5 * d, s + 4 * d - 1]); },
    () => sub(R(52, 71), R(15, 28)), () => mul(R(3, 4), R(7, 9)), () => { const a = R(3, 5), b = R(4, 6), c = R(3, 9); return ex(`${a} × ${b} + ${c}`, a * b + c, [a * (b + c), a * b + c + 1, a * b]); }, () => div(R(3, 6), R(5, 8))
  ],
  [ // אבא
    () => mul(6, R(6, 8)), () => mul(9, R(6, 9)), () => div(R(7, 9), R(6, 9)), () => mul(8, R(7, 9)), () => hole(R(6, 9), R(6, 9)),
    () => mul(7, P([7, 8, 9])), () => add(R(125, 260), R(48, 97)), () => { const a = R(6, 8), b = R(6, 9), c = R(4, 9); return ex(`${a} × ${b} ${M} ${c}`, a * b - c, [a * b + c, a * b - c - 10, a * b - c + 1]); },
    () => mul(11, R(7, 12)), () => mul(9, 12 - R(0, 1))
  ],
  [ // אמא
    () => mul(R(13, 16), R(4, 6)), () => div(12, R(8, 12)), () => { const a = R(7, 15), b = R(4, 8), c = R(6, 9); return ex(`${a} + ${b} × ${c}`, a + b * c, [(a + b) * c, a + b * c + 10, a + b * c - 1]); },
    () => { const n = R(3, 12) * 20; return word(`כמה זה 25% מתוך ${n}?`, n / 4, [n / 2, n / 4 + 5, n / 5]); }, () => sub(R(310, 520), R(135, 189)),
    () => { const a = R(11, 14); return { q: `${a}²`, a: a * a, near: [a * 2, (a + 1) ** 2, a * a + 10, a * a - 10] }; }, () => mul(R(17, 19), R(6, 9)),
    () => { const s = R(2, 4); return seq([1, 2, 4, 8].map(k => s * k), s * 16, [s * 14, s * 12, s * 16 + 2, s * 18]); },
    () => { const a = R(21, 29), b = R(8, 14), c = R(5, 8); return ex(`(${a} ${M} ${b}) × ${c}`, (a - b) * c, [a - b * c, (a - b + 1) * c, (a - b) * c + 10].filter(x => x > 0)); }, () => hole(R(7, 9), R(13, 17))
  ],
  [ // נטע
    () => mul(12, R(13, 17)), () => { const x = R(11, 19), a = R(3, 6), b = R(7, 19); return { word: 'כמה שווה x?', q: `${a}x + ${b} = ${a * x + b}`, a: x, near: [x + 1, x - 1, x + 2, x - 2] }; },
    () => mul(14, R(16, 19)), () => { const p = P([15, 35, 45]), n = R(6, 14) * 20; return word(`כמה זה ${p}% מתוך ${n}?`, p * n / 100, [p * n / 100 + 10, p * n / 100 - 5, (p + 5) * n / 100]); },
    () => { const a = R(16, 24); return { q: `${a}²`, a: a * a, near: [a * a + 10, a * a - 10, (a + 1) ** 2, (a - 1) ** 2] }; },
    () => { const k = P([40, 20, 10, 50]), v = P([60, 90, 120]); return word(`רכב נוסע ${v} קמ״ש. כמה קילומטרים הוא יעבור ב־${k} דקות?`, v * k / 60, [v * k / 60 + 5, v * k / 60 + 10, v - k > 0 ? v - k : k]); },
    () => { const s = R(2, 5), a = [s]; for (let i = 0; i < 4; i++) a.push(a[i] * 2 + 1); return seq(a.slice(0, 4), a[4], [a[4] - 1, a[4] + 2, a[3] * 2, a[4] + 10]); },
    () => { const k = R(11, 19) * 8; return word(`כמה זה 3/8 מתוך ${k}?`, k * 3 / 8, [k * 3 / 8 + 3, k / 2, k * 3 / 8 - 6, k / 4]); },
    () => { const a = R(13, 17), b = R(6, 9), c = R(24, 58); return ex(`${a} × ${b} + ${c} × 3`, a * b + c * 3, [(a * b + c) * 3, a * b + c * 3 + 10, a * b + c * 3 - 10, a * b + c]); },
    () => mul(R(16, 18), R(18, 24))
  ],
  [ // אלון
    () => mul(R(23, 38), R(32, 47)), () => { const a = R(29, 48); return { q: `√${a * a}`, a, near: [a + 10, a - 10, a % 10 && a % 10 !== 5 ? a - a % 10 + 10 - a % 10 : a + 2, a + 1, a - 1] }; },
    () => { const p = R(8, 19) * 15; return word(`אחרי 20% הנחה הרמקול עולה ${p * .8} ₪. כמה הוא עלה לפני ההנחה?`, p, [Math.round(p * .96), p + 15, p - 15, p * .8 + 20]); },
    () => { const s = R(2, 4), c = R(1, 9), f = i => i * (i + 1) + c; return seq([s, s + 1, s + 2, s + 3, s + 4].map(f), f(s + 5), [f(s + 5) + 2, f(s + 5) - 2, f(s + 5) + 10]); },
    () => { const a = R(24, 36), b = R(13, 18), c = R(12, 16), d = R(12, 17); return ex(`${a} × ${b} ${M} ${c} × ${d}`, a * b - c * d, [a * b - c * d + 10, a * b - c * d - 10, a * b - c * d + 100]); },
    () => { const n = R(11, 18); return word(`${n} אנשים בחדר, וכל שניים לוחצים ידיים פעם אחת. כמה לחיצות ידיים היו?`, n * (n - 1) / 2, [n * (n - 1), n * (n + 1) / 2, n * (n - 1) / 2 + 10, n * n / 2 | 0]); },
    () => { const n = P([30, 40, 50, 60]); return { word: 'כמה זה בסך הכול?', q: `1 + 2 + 3 + … + ${n}`, a: n * (n + 1) / 2, near: [n * n / 2, n * (n - 1) / 2, n * (n + 1) / 2 + 10, n * (n + 1)] }; },
    () => { const x = R(17, 24), y = R(11, 16); return { word: 'כמה זה x × y?', q: `x + y = ${x + y}\nx ${M} y = ${x - y}`, a: x * y, near: [x * y + 10, x * y - 10, (x + 1) * (y - 1), (x + y) * (x - y)] }; },
    () => { const h = R(2, 5); const a = Math.abs(h * 30 + 15 - 180), v = a > 180 ? 360 - a : a; return word(`השעה ${h}:30 בדיוק. כמה מעלות יש בין המחוגים, בזווית הקטנה?`, v, [v + 15, Math.abs(v - 15), v + 30, v + 10]); },
    () => { const a = R(11, 13), b = R(18, 28); return ex(`${a}³ ${M} ${b}²`, a ** 3 - b * b, [a ** 3 - b * b + 10, a ** 3 - b * b - 10, a ** 3 - b * b + 100, a ** 3 - b * b - 100]); }
  ]
];

function makeQuestion(level, i) {
  const x = LEVELS[level][i](), set = new Set();
  for (const v of x.near.sort(() => Math.random() - .5)) if (set.size < 3 && Number.isInteger(v) && v >= 0 && v !== x.a) set.add(v);
  for (let k = 1; set.size < 3; k++) for (const v of [x.a + k * (level > 3 ? 10 : 1), x.a - k * (level > 3 ? 10 : 1)]) if (set.size < 3 && v >= 0 && v !== x.a) set.add(v);
  return { ...x, opts: [x.a, ...set].sort(() => Math.random() - .5) };
}
