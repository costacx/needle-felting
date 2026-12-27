// fox.js: the second example. A fox trots through the snow while the set slides past, layer by layer. A snowflake makes it sneeze, and the snow comes down.
import { run, ease, ramp, pop } from './stage.js';
import { wool, place, at, oval, path, roll, letters, bead, noise } from './felt.js';
const { sin, cos, PI, abs, floor, max, min, atan2 } = Math, DUR = 10.3, SNEEZE = 6.55, END = 7.35, GROUND = 1062;
const FUR = '#e8792e', CREAM = '#f6e6cc', DARK = '#4a2c2a', SNOW = '#c3d7f3', RED = '#c8313a', CANDY = ['#ef7b45', '#f6c453', '#6fc3c0', '#e86f7d', '#8fb0ea'];
const rnd = (i, k = 1) => noise(i * 7.31 + 0.5, k * 13.7 + 0.5), many = (n, f) => Array.from({ length: n }, (_, i) => f(i));

// ---- the set: each layer is made once in the middle of the table, and slides at its own speed ----
const MOON = wool(oval(566, 560, 86), '#f4e3b4', { round: 92, fuzz: 1.4, shadow: 0 }), STAR = wool(oval(360, 640, 7), '#f7e6b8', { round: 7, fuzz: 0.7, shadow: 0 });
const RANGE = [wool(path('M-20 900Q60 720 170 790Q260 690 370 800Q470 700 560 770Q660 690 740 860L740 1010H-20Z'), '#5d7bb5', { round: 60, flat: 1, blur: 5, shadow: 0, versions: 1 })];
const tier = (y, w, h, c, o) => wool(path(`M360 ${y - h}Q${360 + w * 0.34} ${y - h * 0.42} ${360 + w} ${y}Q${360 + w * 0.72} ${y + 20} ${360 + w * 0.5} ${y + 3}Q${360 + w * 0.26} ${y + 27} 360 ${y + 7}Q${360 - w * 0.26} ${y + 27} ${360 - w * 0.5} ${y + 3}Q${360 - w * 0.72} ${y + 20} ${360 - w} ${y}Q${360 - w * 0.34} ${y - h * 0.42} 360 ${y - h}Z`), c, { round: 22, flat: 1, fuzz: 0.9, drop: [3, 12, 12], dir: (x, y2) => PI / 2 + (x - 360) / 260, versions: 1, ...o });
const cap = (y, w, h, o) => wool(path(`M360 ${y - h - 8}Q${360 + w * 0.22} ${y - h * 0.6} ${360 + w * 0.46} ${y - h * 0.3}Q${360 + w * 0.3} ${y - h * 0.18} ${360 + w * 0.2} ${y - h * 0.34}Q${360 + w * 0.05} ${y - h * 0.1} ${360 - w * 0.1} ${y - h * 0.32}Q${360 - w * 0.28} ${y - h * 0.12} ${360 - w * 0.46} ${y - h * 0.3}Q${360 - w * 0.22} ${y - h * 0.6} 360 ${y - h - 8}Z`), SNOW, { round: 13, fuzz: 1.2, drop: [2, 5, 6], shadow: 0.35, versions: 1, ...o });
const TIERS = [[990, 158, 210], [880, 130, 190], [775, 100, 170], [680, 68, 140]], TRUNK = wool(roll('M360 960L360 1060', 38), '#6a4432', { round: 18, versions: 1 });
const fir = (c, o = {}) => TIERS.flatMap(([y, w, h]) => [tier(y, w, h, c, o), cap(y, w, h, o)]), FIRS = [fir('#2f7a6c'), fir('#3b8a5c')], FARFIR = fir('#4d79a6', { blur: 4, shadow: 0 });
const tree = (list, x, y, s, r = 0) => at(x, y, () => at(-360, -1060, () => { place(TRUNK); list.forEach((p) => place(p)); }), { s, r });
const MOUND = many(3, (n) => wool((q) => { oval(360, 1150, 230, 86 + n * 9)(q); oval(250 + n * 60, 1130, 120, 70)(q); }, '#b8cdee', { round: 84, fuzz: 1.3, bumps: 17, drop: [2, -4, 14], shadow: 0.3, versions: 1 }));
const LOW = many(2, (n) => wool((q) => { oval(360, 1240, 235, 92)(q); oval(280 + n * 130, 1215, 130, 74)(q); }, '#a9c1e8', { round: 90, fuzz: 1.6, bumps: 14, drop: [0, -8, 18], shadow: 0.34, versions: 1 }));
const FLOOR = wool(path('M-20 1040H740V1300H-20Z'), '#b3c9ec', { round: 40, bumps: 15, fuzz: 1.2, shadow: 0, versions: 1 });
const FLAKES = [wool(oval(360, 640, 8), '#eef4fd', { round: 8, fuzz: 0.8, drop: [3, 6, 5], shadow: 0.25 }), wool(oval(360, 640, 13), '#eef4fd', { round: 13, fuzz: 0.9, drop: [3, 8, 6], shadow: 0.25 }), wool(oval(360, 640, 26), '#eef4fd', { round: 26, fuzz: 1.6, blur: 5, shadow: 0 })];
const LOG = wool(roll('M250 1034L470 1030', 74), '#7a4d36', { round: 37, dir: () => 0 }), RING = wool(oval(478, 1030, 27, 37), '#e0b483', { round: 12, fuzz: 0.7 }), LOGSNOW = wool(path('M222 1006Q250 966 330 984Q400 966 462 990Q486 1010 440 1008Q420 1030 392 1008Q340 1028 316 1008Q270 1026 222 1006Z'), '#e4eefc', { round: 20, fuzz: 1.3 });
const STUMP = wool(path('M304 1080Q318 1000 314 950L406 950Q404 1000 420 1080Z'), '#7a4d36', { round: 40, dir: () => PI / 2 }), STUMPTOP = wool(oval(360, 948, 50, 20), '#e4eefc', { round: 18, fuzz: 1.3 }), DRIFT = wool(path('M280 1092Q296 1056 340 1066Q376 1050 404 1068Q440 1062 444 1092Z'), '#d6e4f8', { round: 18, bumps: 12, fuzz: 1.3, shadow: 0.2 });

// ---- the robin, standing at (360, 930) ----
const ROBIN = wool(oval(360, 890, 40, 38), '#7d6656', { round: 38 }), CHEST = wool(oval(343, 898, 26, 27, 0.2), '#ee6a35', { round: 24, shadow: 0 }), RWING = wool(oval(380, 890, 27, 15, 0.5), '#5f4b40', { round: 12, flat: 1 }), RTAIL = wool(roll('M392 902L424 914', 15), '#5f4b40', { round: 7, flat: 1 }), BEAK = wool(path('M320 878L298 886L320 893Z'), '#f2b33d', { round: 7, fuzz: 0.4, shadow: 0 });
function robin(x, y, { flap = 0, r = 0, flip = 1, s = 1 } = {}) { at(x, y, () => at(-360, -930, () => { place(RTAIL); place(ROBIN); place(CHEST); place(BEAK); place(RWING, { px: 364, py: 884, r: flap }); bead(334, 876, 5.4); }), { r, sx: flip * s, sy: s }); }

// ---- the fox, seen from the side: hips at x 245, chest at x 450, feet at y 1062 ----
const BODY = wool(path('M222 868Q250 806 350 818Q440 812 478 846Q506 900 462 950Q400 976 340 952Q270 968 232 934Q208 904 222 868Z'), FUR, { round: 74, dir: (x) => 0.1 + (x - 350) / 900, tint: (x, y) => y > 930 + 6 * sin(x * 0.08) ? CREAM : FUR });
const LEGS = [[262, 0], [440, 1]].map(([x, front]) => wool(path(`M${x - 24} 900Q${x - 26} 980 ${x - 17} 1036Q${x - 18} 1064 ${x + 8} 1064Q${x + 32} 1064 ${x + 22} 1042Q${x + 16} 1000 ${x + 28} 900Z`), FUR, { round: 23, dir: () => PI / 2, tint: (_, y) => y > 1000 ? DARK : FUR })), LEGSFAR = [[286, 0], [414, 1]].map(([x]) => wool(path(`M${x - 22} 900Q${x - 24} 980 ${x - 16} 1032Q${x - 17} 1058 ${x + 8} 1058Q${x + 30} 1058 ${x + 20} 1038Q${x + 14} 1000 ${x + 25} 900Z`), '#c05f26', { round: 21, dir: () => PI / 2, tint: (_, y) => y > 996 ? DARK : '#c05f26' }));
const TAIL = [wool(path('M250 880Q190 908 128 880Q96 850 120 822Q160 800 206 826Q240 838 262 856Z'), FUR, { round: 46, fuzz: 1.9, dir: () => 0.3 }), wool(path('M150 890Q96 890 62 846Q34 800 44 742Q92 776 130 812Q164 850 150 890Z'), FUR, { round: 48, fuzz: 2, dir: () => 0.9, tint: (x, y) => x * 0.5 + y < 846 + 10 * sin(x * 0.2) ? CREAM : FUR })];
const HEAD = wool(path('M446 800Q450 726 522 716Q586 712 606 768Q640 790 674 812Q684 830 664 838Q600 858 540 872Q462 872 446 800Z'), FUR, { round: 62 }), MUZZLE = wool(path('M508 846Q560 818 616 812Q662 806 676 818Q680 834 660 840Q600 862 546 874Q512 872 508 846Z'), CREAM, { round: 26, shadow: 0.25, drop: [0, -2, 4] });
const EAR = wool(path('M470 748Q462 676 486 628Q530 660 548 724Q510 748 470 748Z'), FUR, { round: 26, tint: (_, y) => y < 662 ? DARK : FUR }), INNER = wool(path('M488 736Q482 694 494 668Q520 692 532 724Q512 738 488 736Z'), '#f3cdb0', { round: 12, shadow: 0.2, drop: [1, 2, 3] }), EARFAR = wool(path('M540 736Q540 672 572 636Q600 676 600 740Q570 752 540 736Z'), '#c05f26', { round: 24, tint: (_, y) => y < 668 ? DARK : '#c05f26' });
const NOSE = wool(oval(674, 812, 15, 12), '#2a1b22', { round: 12, fuzz: 0.4, drop: [2, 3, 3] }), LID = wool(roll('M556 778Q570 790 586 778', 8), DARK, { round: 4, fuzz: 0.4, shadow: 0 }), BLUSH = wool(oval(548, 822, 18, 12), '#f09a7a', { round: 9, shadow: 0 });
const SCARF = wool(roll('M436 826Q452 900 526 926', 42), RED, { round: 21, bumps: 9, fuzz: 1.2, tint: (x, y) => floor((x + y - 1240) / 34) % 3 === 2 ? '#f3dfc0' : RED }), FLAP = [wool(roll('M440 884L372 880', 36), RED, { round: 17, bumps: 9, fuzz: 1.2, tint: (x) => floor((x - 370) / 24) % 3 === 1 ? '#f3dfc0' : RED }), wool(roll('M380 880L312 884', 36), RED, { round: 17, bumps: 9, fuzz: 1.4, tint: (x) => floor((x - 300) / 24) % 3 === 1 ? '#f3dfc0' : RED })];
/** walk: angle of the trot, null standing. air: 0..1, stretched in a jump. head: turn of the head */
function fox(x, y, { walk = null, air = 0, head = 0, blink = 0, t = 0, squash = 0, wind = 1 } = {}) {
  const w = walk ?? 0, on = walk === null ? 0 : 1, bob = on * 7 * abs(sin(w)), swing = (k) => air ? 0 : on * 0.46 * sin(w + k), lift = (k) => 1 - on * 0.13 * max(0, cos(w + k)) * (air ? 0 : 1);
  at(x, y, () => at(-360, -GROUND, () => {
    const leg = (p, px, k, front) => place(p, { px, py: 912, y: -bob, r: swing(k) + air * (front ? -0.95 : 0.95), sy: lift(k) - air * 0.12 });
    leg(LEGSFAR[0], 286, PI, 0); leg(LEGSFAR[1], 414, 0, 1);
    const tail = 0.13 * sin(t * 5) + air * 0.35 - 0.05; at(246, 876 - bob, () => at(-246, -876, () => { place(TAIL[0]); at(140, 860, () => at(-140, -860, () => place(TAIL[1])), { r: 0.16 * sin(t * 5 - 0.9) }); }), { r: -tail });
    place(BODY, { y: -bob, r: on * 0.018 * sin(w * 2) }); leg(LEGS[0], 262, 0, 0); leg(LEGS[1], 440, PI, 1);
    at(438, 884 - bob, () => at(-438, -884, () => { at(378, 880, () => at(-378, -880, () => place(FLAP[1])), { r: wind * (0.3 * sin(t * 7 - 1)) + (1 - wind) * -0.35 }); place(FLAP[0]); }), { r: wind * (0.18 * sin(t * 7)) + (1 - wind) * -1.05 });
    at(480, 850 - bob * 1.2, () => at(-480, -850, () => { place(EARFAR, { px: 570, py: 740, r: 0.06 * sin(t * 6 + 1) }); place(HEAD); place(MUZZLE); place(EAR, { px: 512, py: 742, r: 0.07 * sin(t * 6) }); place(INNER, { px: 512, py: 742, r: 0.07 * sin(t * 6) }); place(BLUSH); place(NOSE); if (blink) place(LID); else { bead(572, 776, 11); } }), { r: head + on * 0.03 * sin(w * 2 + 1) });
    place(SCARF, { y: -bob });
  }), { sy: 1 - squash, sx: 1 + squash });
}

// ---- the walk ----
const SPEED = 330, STOP = 5.15, SLOW = 0.75, travel = (t) => { const u = max(0, t - STOP); return SPEED * (min(t, STOP) + (u < SLOW ? u - u * u / 2 / SLOW : SLOW / 2)); }, LAST = travel(9), JUMP = [2.75, 3.5];
const wrap = (v, w) => ((v % w) + w) % w, TITLE = [...letters('FIRST', 360, 230, 132, CANDY, { gap: 0.1 }), ...letters('SNOW', 360, 382, 132, [2, 3, 1, 4].map((i) => CANDY[i]), { gap: 0.1 })];
function snowfall(t, X, layer) { const n = [34, 20, 6][layer], v = [120, 175, 260][layer], k = [0.35, 0.8, 1.5][layer]; for (let i = 0; i < n; i++) place(FLAKES[layer], { x: wrap(rnd(i, layer + 3) * 1900 - X * k + 26 * sin(t * 1.6 + i), 820) - 410, y: wrap(rnd(i, layer + 8) * 3100 + t * v * (0.8 + 0.4 * rnd(i, 4)), 1360) - 680 }); }
/** Night sky with a glow around the moon */
function night(g) {
  const l = g.createLinearGradient(0, 0, 0, 1000); l.addColorStop(0, '#22356f'); l.addColorStop(0.55, '#3f5da6'); l.addColorStop(1, '#93abe0'); g.fillStyle = l; g.fillRect(0, 0, 720, 1280);
  const m = g.createRadialGradient(566, 560, 60, 566, 560, 420); m.addColorStop(0, 'rgba(255,236,186,.5)'); m.addColorStop(0.3, 'rgba(255,232,190,.17)'); m.addColorStop(1, 'rgba(255,232,190,0)'); g.fillStyle = m; g.fillRect(0, 0, 720, 1280);
}
function forest(g, t) {
  const X = travel(t), going = t < STOP + SLOW - 0.15;
  night(g);
  for (let i = 0; i < 26; i++) { const x = rnd(i, 21) * 760 - 380, y = rnd(i, 22) * 560 - 620; place(STAR, { x, y, s: 0.5 + 0.7 * rnd(i, 23) + 0.25 * sin(t * 4 + i * 2) }); }
  place(MOON, { r: 0.02 * sin(t) }); place(RANGE[0], { x: -8 * sin(X / 1400) });
  for (let i = 0; i < 6; i++) tree(FARFIR, wrap(i * 190 + 60 * rnd(i, 31) - X * 0.22, 1140) - 200, 985, 0.42 + 0.16 * rnd(i, 32));
  for (let i = 0; i < 4; i++) tree(FIRS[i % 2], wrap(i * 420 + 120 - X * 0.5, 1680) - 320, 1046, 0.74 + 0.2 * rnd(i, 35), 0.012 * sin(t * 2 + i)); snowfall(t, X, 0);
  for (let i = 0; i < 7; i++) place(MOUND[i % 3], { x: wrap(i * 220 - X * 0.72, 1540) - 780, y: -96 + 26 * rnd(i, 37), s: 0.95 }); place(FLOOR);
  const world = (wx, fn) => { const x = wx - X; if (x > -260 && x < 980) at(x, 0, () => at(-360, 0, fn)); };
  world(330 + travel((JUMP[0] + JUMP[1]) / 2) + 25, () => { place(LOG); place(RING); place(LOGSNOW); at(-40, 0, () => place(DRIFT)); });
  const scared = ramp(t, SNEEZE, 0.6), hop = t > 5.6 && t < 6.3 ? 16 * abs(sin(t * 9)) : 0; world(LAST + 632, () => { place(STUMP); place(STUMPTOP); place(DRIFT); if (scared < 0.9) robin(360 + 200 * scared, 936 - hop - 520 * ease(scared), { flap: scared ? (floor(t * 12) % 2 ? -1.6 : 0.5) : hop ? -0.4 : 0, r: scared ? 0.25 : 0.05 * sin(t * 3), flip: scared ? -1 : 1 }); });
  // the fox
  const j = ramp(t, JUMP[0], JUMP[1] - JUMP[0]), air = j > 0 && j < 1 ? sin(PI * j) : 0, land = max(0, 1 - abs(t - JUMP[1] - 0.06) / 0.12), up = ease(ramp(t, 5.75, 0.3)), draw = ease(ramp(t, SNEEZE - 0.32, 0.3)), blow = ramp(t, SNEEZE, 0.12) * (1 - ease(ramp(t, SNEEZE + 0.3, 0.3)));
  fox(300 - 62 * ease(ramp(t, STOP - 0.2, 1.1)) - 8 * draw + 14 * blow - 6 * (1 - ease(ramp(t, 0, 0.5))) * 70, GROUND + 18 - 118 * air, { walk: going ? X / 47 : null, air: air > 0.25 ? min(1, (air - 0.25) * 1.8) : 0, head: -0.1 * up * (1 - draw) - 0.3 * draw * (1 - ramp(t, SNEEZE, 0.08)) + 0.3 * blow - 0.12 * air, blink: t % 1.9 > 1.76 || (t > SNEEZE - 0.25 && t < SNEEZE + 0.4), t, squash: 0.07 * land + 0.05 * blow, wind: 1 - 0.92 * ease(ramp(t, STOP, SLOW)) });
  // snow kicked up by the paws and by the landing
  for (let i = 0; i < 9; i++) { const u = t - JUMP[1] - 0.02; if (u > 0 && u < 0.55) place(FLAKES[1], { x: 40 + (i - 4) * 42 * u * 3 - X * 0 - 330 * u, y: 425 - 330 * u * (0.5 + rnd(i, 51)) + 620 * u * u, s: 1.5 * (1 - u) }); }
  if (going && !air) for (let i = 0; i < 6; i++) { const u = wrap(t * 2.1 + i / 6, 1); place(FLAKES[0], { x: -150 + 160 * rnd(i, 55) - 150 * u, y: 432 - 46 * sin(PI * u) * (0.4 + rnd(i, 56)), s: 1.3 * (1 - u) }); }
  // the snowflake that lands on its nose
  if (t > 5.0 && t < SNEEZE) { const k = ramp(t, 5.0, 1.0), e = 1 - (1 - k) ** 1.4; place(FLAKES[1], { x: 190 + 60 * sin(k * 9) * (1 - k), y: -640 + 787 * e, s: 1.35 }); } else if (t >= SNEEZE && t < SNEEZE + 0.5) for (let i = 0; i < 8; i++) { const u = t - SNEEZE; place(FLAKES[0], { x: 230 + 520 * u * (0.5 + rnd(i, 61)), y: 190 + 300 * u * (rnd(i, 62) - 0.4), s: 1.4 * (1 - u * 1.6) }); }
  for (let i = 0; i < 6; i++) place(LOW[i % 2], { x: wrap(i * 270 - X * 1.35, 1620) - 800, y: 6 + 14 * rnd(i, 41) }); snowfall(t, X, 1); snowfall(t, X, 2);
  TITLE.forEach(({ piece }, i) => { const k = ramp(t, 0.35 + i * 0.09, 0.5), off = ease(ramp(t, 4.7 + i * 0.05, 0.4)); if (k > 0 && off < 1) place(piece, { y: -520 * (1 - ease(k)) + 3 * sin(t * 2.4 + i) - 640 * off, r: 0.4 * (1 - k) * sin(k * 9 + i) + 0.02 * sin(t * 3 + i) }); });
}

// ---- the snow comes down, and the fox looks out of it ----
const WALL = wool(path('M-20 -20H740V1300H-20Z'), '#a9c3ea', { round: 20, bumps: 26, fuzz: 1, shadow: 0, versions: 1 }), CLUMPS = many(3, (n) => wool((q) => { for (let i = 0; i < 7; i++) oval(360 + 92 * cos(i * 0.9 + n), 640 + 62 * sin(i * 0.9 + n), 74, 62)(q); }, ['#bdd2f1', '#cddef6', '#b3caee'][n], { round: 80, fuzz: 1.6, bumps: 17, drop: [4, 12, 18], shadow: 0.34, versions: 1 }));
const PILE = many(40, (i) => { const row = floor(i / 4), x = (i % 4) * 230 - 350 + (row % 2) * 100 + 40 * (rnd(i, 71) - 0.5); return [x, 640 - row * 138 + 26 * rnd(i, 72), row]; });
const FACE = wool(path('M210 830Q214 730 360 724Q506 730 510 830Q506 900 440 934Q400 962 360 964Q320 962 280 934Q214 900 210 830Z'), FUR, { round: 96 }), CHEEKS = [-1, 1].map((s) => wool(path(`M${360 + s * 6} 858Q${360 + s * 60} 822 ${360 + s * 140} 846Q${360 + s * 134} 900 ${360 + s * 78} 934Q${360 + s * 40} 958 ${360 + s * 2} 958Z`), CREAM, { round: 40, shadow: 0.2, drop: [0, 3, 5] })), EARS = [-1, 1].map((s) => [wool(path(`M${360 + s * 54} 760Q${360 + s * 80} 660 ${360 + s * 136} 620Q${360 + s * 168} 700 ${360 + s * 146} 806Z`), FUR, { round: 34, tint: (_, y) => y < 664 ? DARK : FUR }), wool(path(`M${360 + s * 84} 758Q${360 + s * 100} 700 ${360 + s * 130} 672Q${360 + s * 146} 724 ${360 + s * 132} 778Z`), '#f3cdb0', { round: 14, shadow: 0.2, drop: [1, 2, 3] })]), SNOUT = wool(oval(360, 892, 22, 16), '#2a1b22', { round: 14, fuzz: 0.4, drop: [2, 3, 4] }), LIDS = [-1, 1].map((s) => wool(roll(`M${360 + s * 66 - 20} 846Q${360 + s * 66} 862 ${360 + s * 66 + 20} 846`, 9), DARK, { round: 4, fuzz: 0.4, shadow: 0 }));
const HATSNOW = wool(path('M286 742Q300 700 362 704Q424 700 436 744Q410 762 384 748Q356 768 332 750Q306 764 286 742Z'), '#eef4fd', { round: 24, fuzz: 1.4 });
const NAME = letters('COSTACX', 360, 330, 122, [0, 1, 3, 2, 0, 1, 3].map((i) => ['#e8652e', '#f0a92f', '#2f8f8c', '#d8475a'][i]), { gap: 0.08 }), BY = letters('MADE BY', 360, 186, 72, ['#2c4580'], { tilt: 0.02 }), WEB = letters('costacx.com', 360, 1226, 88, ['#2c4580'], { font: '800 100px Poppins', tilt: 0, gap: 0.075, fat: 0.001, fuzz: 0.6, round: 9 });
function buried(t) {
  const a = SNEEZE + 0.3, u = t - END; if (t < a) return; if (u >= 0) place(WALL);
  if (u < 0.35) PILE.forEach(([x, y, row], i) => { const k = ramp(t, a + row * 0.045 + 0.05 * rnd(i, 75), 0.22), rest = 1 - (1 - k) ** 2; if (k > 0) place(CLUMPS[i % 3], { x, y: y - 1300 * (1 - k) * (1 - k * 0.3), r: rnd(i, 76) - 0.5, s: 1.12, sy: 1 - 0.1 * sin(PI * rest) }); });
  else PILE.forEach(([x, y], i) => { if (i % 2 === 0 || y > 300) place(CLUMPS[i % 3], { x, y, r: rnd(i, 76) - 0.5, s: 1.12 }); });
  if (u < 0) return;
  const out = pop(t, END + 0.75, 0.5), shake = t > END + 1.35 && t < END + 1.75 ? 0.09 * sin((t - END) * 38) : 0.02 * sin(t * 2.4), blink = t % 1.9 > 1.76 || (t > END + 1.35 && t < END + 1.75);
  if (out) at(360, 972 + 330 * (1 - out), () => at(-360, -1000, () => { EARS.forEach(([p, q], i) => { const o = { px: 360 + (i ? 100 : -100), py: 780, r: (i ? 1 : -1) * 0.05 * sin(t * 6) + shake }; place(p, o); place(q, o); }); place(FACE); CHEEKS.forEach((p) => place(p)); place(SNOUT); if (blink) LIDS.forEach((p) => place(p)); else for (const s of [-1, 1]) bead(360 + s * 66, 842, 14); const off = ease(ramp(t, END + 1.4, 0.4)); if (off < 1) place(HATSNOW, { x: 260 * off, y: -60 * off + 330 * off * off, r: off }); if (t > END + 1.95) { const f = ease(ramp(t, END + 1.95, 0.45)); robin(360 + 330 * (1 - f), 742 - 300 * (1 - f) - (f < 1 ? 0 : 5 * abs(sin(t * 6))), { flap: f < 1 ? (floor(t * 12) % 2 ? -1.6 : 0.5) : 0, s: 0.95 }); } }), { r: shake });
  [[-260, 0.2], [-60, 1.4], [150, 2.2], [330, 0.8]].forEach(([x, r], i) => place(CLUMPS[(i + 1) % 3], { x, y: 425 + 14 * (i % 2), r, s: 1.12 })); 
  const word = (list, a0, gap) => list.forEach(({ piece }, i) => { const k = pop(t, END + a0 + i * gap, 0.34); if (k) place(piece, { s: k, r: 0.4 * (1 - k) + 0.018 * sin(t * 3 + i * 1.7) }); }); word(BY, 0.2, 0.03); word(NAME, 0.4, 0.06); word(WEB, 1.0, 0.03);
}
function paint(g, t) { if (t < END) forest(g, t); buried(t); }
const steps = many(14, (i) => [0.25 + i * 0.355, 'tick', 0.45]).filter(([a]) => a < 5.4 && (a < JUMP[0] || a > JUMP[1]));
const sounds = [[0, 'wave', 0.5], ...many(9, (i) => [0.75 + i * 0.09, 'pop', 0.35]), ...steps, [JUMP[0], 'whoosh', 0.6], [JUMP[1], 'thud', 0.8], [4.7, 'whoosh', 0.35], [6.0, 'blip', 0.35], [SNEEZE, 'scratch', 1], [SNEEZE + 0.05, 'pop', 0.7], [SNEEZE + 0.3, 'wave', 0.9], [END - 0.1, 'thud', 1], ...many(7, (i) => [END + 0.42 + i * 0.06, 'pop', 0.5]), [END + 0.8, 'pop', 0.9], [END + 1.4, 'scratch', 0.4], [END + 2.35, 'chime', 0.7]];   // [second, type, volume]
run({ paint, dur: DUR, sounds, light: [1.12, 1.12, 1.1], vignette: 0.4 });
