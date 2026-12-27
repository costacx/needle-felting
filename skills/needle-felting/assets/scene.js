// scene.js: the example. A ball of loose wool is felted into a robot in a garden of felt, and says who made it.
import { run, ease, ramp, pop } from './stage.js';
import { wool, place, at, oval, box, path, roll, lump, leaf, moss, letters, bead, needle, backdrop, noise } from './felt.js';
const { sin, cos, PI, abs, floor, max, min, atan2 } = Math, END = 7.3, DUR = 10.3, UP = PI / 2;
const CREAM = '#f3e4c8', ORANGE = '#ee7b2b', NAVY = '#23294f', MINT = '#7ff0e2', GREENS = ['#7fa23a', '#9dbb48', '#5f8a35', '#b0c254', '#4e7a3a'], CANDY = ['#f0705a', '#f7b13c', '#f7e3c0', '#5cbfa5', '#f29ab5', '#6f9fe0'];
const rnd = (i, k = 1) => noise(i * 7.31 + 0.5, k * 13.7 + 0.5);

// ---- the garden ----
const spots = [[90, 520, 42, '#f2a0b8'], [655, 470, 48, '#6f8fe0'], [600, 660, 26, '#f7d06a'], [380, 470, 26, '#f0705a'], [30, 370, 30, '#f4f0e0'], [250, 600, 22, '#f4f0e0'], [470, 580, 18, '#f7d06a']];
const FAR = [leaf(250, 1130, 215, 600, 30, '#3f7d4a', { bend: 30, blur: 5, shadow: 0 }), leaf(470, 1130, 520, 640, 32, '#2f6f5a', { bend: -30, blur: 5, shadow: 0 }), leaf(40, 1130, 80, 560, 36, '#86a045', { bend: 26, blur: 4, shadow: 0 }), leaf(660, 1130, 610, 520, 36, '#4f8f56', { bend: 26, blur: 4, shadow: 0 })];
const LEAVES = [[leaf(60, 1130, -4, 450, 46, '#5d7a32', { bend: -40 }), 60], [leaf(150, 1130, 158, 510, 36, '#1f8a63', { bend: 36 }), 150], [leaf(690, 1130, 726, 480, 46, '#1b7a5e', { bend: 30 }), 690], [leaf(606, 1130, 548, 590, 34, '#6d8f38', { bend: -34 }), 606]];
const SOIL = wool(path('M-20 1120Q160 1060 360 1100Q560 1140 740 1080L740 1300L-20 1300Z'), '#4c3426', { round: 70, flat: 1, bumps: 11, shadow: 0.4, versions: 1 });
const mossAt = (n, x0, x1, y0, y1, r0, r1, k) => Array.from({ length: n }, (_, i) => [x0 + (x1 - x0) * (i + rnd(i, k)) / n, y0 + (y1 - y0) * rnd(i, k + 1), r0 + (r1 - r0) * rnd(i, k + 2)]).sort((a, b) => a[1] - b[1]);
const BACK = moss([...mossAt(13, -10, 215, 1115, 1190, 24, 38, 2), ...mossAt(13, 500, 735, 1110, 1190, 24, 38, 5)], GREENS, { versions: 1 }), FRONT = moss(mossAt(19, -10, 735, 1225, 1285, 28, 44, 9), GREENS, { versions: 1 });
const STEM = wool(roll('M112 1130Q60 900 88 715', 11), '#3f7a3c', { round: 7, fuzz: 0.6 }), HEART = wool(oval(88, 690, 27), '#f6b53a', { round: 27, drop: [3, 5, 7] });
const PETALS = Array.from({ length: 7 }, (_, i) => { const a = i * PI * 2 / 7 - 0.4; return wool(oval(88 + cos(a) * 46, 690 + sin(a) * 45, 38, 25, a), i % 2 ? '#f5a3bd' : '#ef8bab', { round: 18, drop: [4, 7, 8], dir: () => a }); });
const FOOT = wool(path('M556 1140Q572 1010 562 900L640 900Q636 1010 664 1140Z'), '#efe3cf', { round: 44, dir: () => UP }), CAP = wool(path('M452 912Q462 770 600 762Q745 768 762 906Q760 940 606 942Q455 942 452 912Z'), '#d92f2a', { round: 86, dir: (x, y) => atan2(y - 770, x - 604) });
const DOTS = [[520, 846, 24, 19], [590, 800, 27, 17], [668, 836, 30, 23], [600, 884, 25, 18], [540, 905, 14, 9], [694, 900, 22, 14], [650, 786, 12, 7], [484, 893, 11, 12]].map(([x, y, a, b]) => wool(oval(x, y, a, b, 0.1), '#fff6ea', { round: 14, drop: [2, 3, 4], shadow: 0.35 }));
// the bee, drawn around (590, 612)
const WINGS = [wool(oval(596, 560, 34, 20, -0.9), '#e6f0f2', { round: 7, flat: 1, shadow: 0.3 }), wool(oval(560, 556, 32, 18, -1.7), '#d5e6ec', { round: 7, flat: 1, shadow: 0.3 })];
const BEE = wool(oval(590, 612, 58, 40, 0.12), '#f5b52e', { round: 40, tint: (x) => floor((x - 535) / 21) % 2 ? '#4a2c22' : '#f6b62f', dir: () => UP }), FACE = wool(oval(538, 604, 27), '#4a2c22', { round: 27, drop: [3, 5, 7] });
function bee(x, y, t, flip = 1) { at(x, y, () => at(-590, -612, () => { const f = floor(t * 12) % 2; place(WINGS[0], { px: 584, py: 584, r: f ? 0.45 : -0.1 }); place(WINGS[1], { px: 570, py: 584, r: f ? -0.4 : 0.15 }); place(BEE); place(FACE); bead(526, 598, 5.4); bead(541, 594, 5.4); }), { r: 0.08 * sin(t * 5), sx: flip }); }

// ---- the robot: head around (348, 744), feet at y = 1180 ----
const CX = 348, HEAD = wool(box(CX, 744, 336, 262, 112), CREAM, { round: 112 }), GLASS = wool(box(CX, 752, 258, 166, 72), NAVY, { round: 34, drop: [-2, -3, 5], shadow: 0.35 });
const EARS = [-1, 1].map((s) => wool(oval(CX + s * 170, 744, 30, 52), ORANGE, { round: 30 })), WIRE = wool(roll('M348 640Q352 606 342 584', 13), '#8a5a3a', { round: 7 }), BALL = wool(oval(342, 570, 26), ORANGE, { round: 26 });
const SMILE = [-1, 1].map((s) => wool(roll(`M${CX + s * 58 - 28} 768Q${CX + s * 58} 716 ${CX + s * 58 + 28} 768`, 17), MINT, { round: 9, fuzz: 0.6, drop: [2, 3, 3], shadow: 0.4 })), SHUT = [-1, 1].map((s) => wool(roll(`M${CX + s * 58 - 26} 756L${CX + s * 58 + 26} 756`, 13), MINT, { round: 7, fuzz: 0.6, drop: [2, 3, 3], shadow: 0.4 })), CHEEKS = [-1, 1].map((s) => wool(oval(CX + s * 98, 806, 17, 11), '#f2939b', { round: 9, shadow: 0 }));
const NECK = wool(oval(CX, 888, 62, 34), '#d9c6a6', { round: 34, shadow: 0 }), BODY = wool(path('M262 920Q350 880 434 920Q470 1010 446 1086Q350 1136 252 1086Q228 1010 262 920Z'), CREAM, { round: 92 }), BUTTON = wool(box(350, 1010, 72, 60, 20), ORANGE, { round: 24, drop: [3, 5, 6] });
const SHOES = [312, 392].map((x) => wool(oval(x, 1159, 48, 27), ORANGE, { round: 27 })), LEGS = [['M318 1080L314 1140'], ['M384 1080L390 1140']].map(([d]) => wool(roll(d, 48), CREAM, { round: 26, dir: () => UP }));
const ARM = wool((q) => { roll('M268 950Q206 990 214 1052', 46)(q); oval(214, 1062, 31, 30)(q); }, CREAM, { round: 26 }), WAVE = wool((q) => { roll('M432 950Q494 930 500 846', 46)(q); oval(502, 834, 32, 31)(q); }, CREAM, { round: 26 });
/** body, arms, face, extras: 0..1, how much of each part is already made. lift: how far the head still is below its place */
function robot({ body = 1, arms = 1, glass = 1, eyes = 1, extras = 1, lift = 0, wave = 0, blink = 0, tilt = 0, head = HEAD } = {}) {
  if (body) at(0, 1180, () => at(0, -1180, () => { SHOES.forEach((p) => place(p)); LEGS.forEach((p) => place(p)); place(ARM, { px: 268, py: 950, s: arms, r: 0.05 * wave }); place(BODY); place(WAVE, { px: 432, py: 950, s: arms, r: 0.17 * wave }); place(BUTTON, { s: arms }); place(NECK); }), { sy: body, sx: 0.6 + 0.4 * body });
  at(CX, 870 + lift, () => at(-CX, -870, () => { EARS.forEach((p, i) => place(p, { px: CX + (i ? 140 : -140), s: extras })); place(WIRE, { py: 640, s: extras }); place(BALL, { px: 348, py: 640, s: extras }); if (head) place(head); place(GLASS, { s: glass }); (blink ? SHUT : SMILE).forEach((p) => place(p, { s: eyes })); CHEEKS.forEach((p) => place(p, { s: eyes })); }), { r: tilt });
}

// ---- from loose wool to a head: one piece per stage ----
const JABS = [0.35, 0.65, 0.95, 1.22, 1.48, 1.72, 1.94], stages = JABS.map((_, i) => i / (JABS.length)).concat(1).map((k) => wool(lump(CX, 744, 128 + 40 * k, 140 - 9 * k, k, 3), CREAM, { round: 118, fuzz: 2.6 - 1.6 * k, loose: 1 - k, versions: 2, seed: 41 }));
const TITLE = [...letters('NEEDLE', 360, 226, 126, CANDY, { gap: 0.1 }), ...letters('FELTING', 360, 370, 118, [4, 5, 1, 0, 2, 3, 1].map((i) => CANDY[i]), { gap: 0.09 })];
const word = (list, t, a, gap = 0.06) => list.forEach(({ piece }, i) => { const k = pop(t, a + i * gap, 0.34); if (k) place(piece, { s: k, r: 0.5 * (1 - k) + 0.02 * sin(t * 3 + i * 1.7), y: 2.5 * sin(t * 2.4 + i * 0.9) }); });

function garden(t) {
  backdrop({ spots, shift: 8 * sin(t * 0.5) }); FAR.forEach((p, i) => place(p, { py: 1130, r: 0.02 * sin(t * 1.1 + i * 2) })); LEAVES.forEach(([p, x], i) => place(p, { px: x, py: 1130, r: 0.022 * sin(t * 1.6 + i * 1.3) }));
  // flower and mushroom grow
  const f = pop(t, 3.35, 0.6), sway = 0.03 * sin(t * 1.9); if (f) at(112, 1130, () => at(-112, -1130, () => { place(STEM); PETALS.forEach((p, i) => place(p, { px: 88, py: 690, s: pop(t, 3.65 + i * 0.05, 0.35) })); place(HEART, { s: pop(t, 3.6, 0.3) }); }), { s: f, r: sway });
  const m = pop(t, 3.7, 0.6); if (m) at(610, 1140, () => at(-610, -1140, () => { place(FOOT); place(CAP); DOTS.forEach((p, i) => place(p, { s: pop(t, 4.05 + i * 0.05, 0.3) })); }), { sy: m, sx: 0.5 + 0.5 * m });
  place(SOIL); BACK.forEach((p) => place(p));
  // the wool, the needle, and then the robot
  const made = 2.12, up = ease(ramp(t, 2.85, 0.4)), hop = 30 * sin(PI * ramp(t, 2.85, 0.5)), LOW = 262;
  if (t < made) { let n = 0; JABS.forEach((a) => { if (t >= a) n++; }); const since = t - (JABS[n - 1] ?? -9), sq = since < 0.09 ? 0.93 : 1, k = pop(t, 0, 0.3); place(stages[n], { y: LOW + 10, py: 875, s: k, sy: sq, sx: 2 - sq, r: 0.05 * sin(n * 2.4) * (1 - n / 7) }); }
  else robot({ body: up, arms: pop(t, 3.2, 0.35), glass: pop(t, 2.15, 0.35), eyes: pop(t, 2.45, 0.3), extras: pop(t, 2.62, 0.35), lift: (LOW + 10) * (1 - up) - hop, wave: t > 3.6 ? sin(t * 8) : 0, blink: t % 1.9 > 1.76, tilt: t > 3.5 ? 0.03 * sin(t * 2.2) : 0 });
  if (t < 2.4) { const i = JABS.findIndex((a) => t < a + 0.05), a = JABS[i < 0 ? 6 : i], b = JABS[(i < 0 ? 6 : i) - 1] ?? 0, k = i < 0 ? 1 : ramp(t, b, a - b), high = i < 0 ? 200 + 900 * ramp(t, 2, 0.35) : 170 * sin(PI * min(1, k)) , x = CX + 105 * sin((i < 0 ? 6 : i) * 2.1), y = 958 + 46 * cos((i < 0 ? 6 : i) * 1.7); needle(x + high * 0.42, y - high, 0.42, 1.15); }
  if (t > 4.2) { const k = ramp(t, 4.2, 2.1), e = ease(k); bee(800 - 214 * e + 90 * sin(k * PI * 2) * (1 - k), 480 + 130 * e + 70 * sin(k * PI * 3) * (1 - k) + 7 * sin(t * 6), t); }
  FRONT.forEach((p) => place(p)); word(TITLE, t, 0.08);
}

// ---- the signature on a curtain of felt ----
const wave = (x, y) => 0.09 * sin(x * 0.06 + 1.5 * sin(y * 0.004)) + 0.05 * sin(x * 0.021 + 2), SHEETS = [wool(path('M-20 -20H360V1300H-20Z'), '#1f6f66', { round: 12, flat: 1, fuzz: 1.2, versions: 1, fold: wave, drop: [10, 4, 22] }), wool(path('M360 -20H740V1300H360Z'), '#1f6f66', { round: 12, flat: 1, fuzz: 1.2, versions: 1, fold: wave, drop: [-10, 4, 22] })];
const BY = letters('MADE BY', 360, 150, 72, ['#f7e3c0'], { tilt: 0.02 }), NAME = letters('COSTACX', 360, 290, 118, [1, 0, 4, 2, 3, 5, 1].map((i) => CANDY[i]), { gap: 0.08 }), WEB = letters('costacx.com', 360, 1240, 86, ['#f7e3c0'], { font: '800 100px Poppins', tilt: 0, gap: 0.075, fat: 0.001, fuzz: 0.6, round: 9 });
const HILL = moss(mossAt(17, -10, 735, 1120, 1150, 34, 48, 21), GREENS, { versions: 1 });
function curtain(t) {
  const k = ease(ramp(t, END - 0.45, 0.45)), u = t - END; if (!k) return; place(SHEETS[0], { x: -390 * (1 - k) }); place(SHEETS[1], { x: 390 * (1 - k) }); if (u < 0) return;
  const p = pop(t, END + 0.1, 0.45); at(360, 1150, () => at(-CX, -1180, () => robot({ wave: sin(t * 9), blink: u % 1.5 > 1.36, tilt: 0.04 * sin(t * 3) })), { s: 0.98 * p }); HILL.forEach((m, i) => place(m, { py: 1300, y: 260 * (1 - ease(ramp(u, 0.02 * (i % 5), 0.35))) }));
  word(BY, t, END + 0.3, 0.03); word(NAME, t, END + 0.5, 0.06); word(WEB, t, END + 0.95, 0.03);
}
function paint(g, t) { if (t < END) garden(t); curtain(t); }
const sounds = [...TITLE.map((_, i) => [0.1 + i * 0.06, 'pop', 0.35]), ...JABS.map((a) => [a, 'scratch', 0.9]), ...JABS.map((a) => [a, 'tick', 0.8]), [2.15, 'pop'], [2.45, 'blip', 0.5], [2.62, 'pop'], [2.85, 'whoosh', 0.7], [3.25, 'thud', 0.6], [3.4, 'pop'], [3.7, 'pop'], [4.1, 'chime', 0.5], [4.4, 'wave', 0.5], [END - 0.45, 'whoosh', 1.1], [END, 'thud', 0.6], ...NAME.map((_, i) => [END + 0.52 + i * 0.06, 'pop', 0.5]), [END + 1.3, 'chime', 0.7]];   // [second, type, volume]
run({ paint, dur: DUR, sounds });
