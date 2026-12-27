// felt.js: wool. A silhouette becomes a soft volume, the volume is covered with fibres, and fuzz grows out of the edge.
const { sin, cos, PI, abs, floor, max, min, sqrt, hypot, atan2 } = Math;
let g, S = 1.5, PW = 1080, PH = 1920, take = 0;
/** Called by the stage: context, scale, size in pixels, and which version of the fuzz to show */
export const use = (ctx, scale, w, h, boil) => { g = ctx; S = scale; PW = w; PH = h; take = boil; };

// ---- numbers that repeat ----
const seeded = (s) => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
const hash = (x, y) => { let n = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263); n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967296; };
export const noise = (x, y) => { const i = floor(x), j = floor(y), a = x - i, b = y - j, u = a * a * (3 - 2 * a), v = b * b * (3 - 2 * b); return (hash(i, j) * (1 - u) + hash(i + 1, j) * u) * (1 - v) + (hash(i, j + 1) * (1 - u) + hash(i + 1, j + 1) * u) * v; };
const rgb = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)), mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k), css = (c, a = 1) => `rgba(${c.map((v) => max(0, min(255, v | 0)))},${a})`;
const sheet = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const LIGHT = [-0.5, -0.62, 0.6];   // from the upper left
const dye = (c) => { const B = rgb(c); return { B, K: mix(B.map((v) => v * 0.42), [70, 34, 40], 0.3), E: mix(B, [255, 248, 232], 0.42) }; };
const shadeOf = (d, v) => v < 0.62 ? mix(d.K, d.B, max(0, v) / 0.62) : mix(d.B, d.E, min(1, (v - 0.62) / 0.62));

/** A piece of felted wool. draw(q) paints its silhouette in scene coordinates (720x1280). It is made once, the first time it is placed.
    round: how far the edge curves. flat: 1 for a sheet of felt. fuzz: hair on the edge. dir(x, y): direction of the fibres. bumps: size of the
    curls of a boucle yarn. loose: 0..1, raw wool not felted yet. tint(x, y): colour by zone. fold(x, y): extra light, for creases. blur: out of focus */
export function wool(draw, color, o = {}) { return { draw, color, o, scale: 0 }; }
let count = 1;
function make(p) {
  const { round = 60, fuzz = 1, flat = 0, dir = null, bumps = 0, loose = 0, tint = null, fold = null, blur = 0, shadow = 0.5, drop = [8, 14, 16], versions = 3 } = p.o, seed = p.o.seed || (count = (count * 131 + 7) % 99991), R = seeded(seed), rr = (a, b) => a + (b - a) * R();
  const m = sheet(PW, PH), q = m.getContext('2d', { willReadFrequently: true }); q.setTransform(S, 0, 0, S, 0, 0); q.fillStyle = q.strokeStyle = '#000'; q.lineJoin = q.lineCap = 'round'; p.draw(q);
  const A = q.getImageData(0, 0, PW, PH).data; let x0 = PW, y0 = PH, x1 = -1, y1 = -1; for (let y = 0; y < PH; y++) for (let x = 0; x < PW; x++) if (A[(x + y * PW) * 4 + 3] > 127) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  p.scale = S; if (x1 < 0) { p.img = null; return; }
  const pad = Math.ceil((loose ? 90 : 26) * S / 1.5 + blur * 3 * S); x0 -= 2; y0 -= 2; x1 += 2; y1 += 2; const bw = x1 - x0 + 1, bh = y1 - y0 + 1, D = new Float32Array(bw * bh), I = (x, y) => x + y * bw;
  // distance to the edge; the border of the picture does not count as an edge
  for (let y = 0; y < bh; y++) for (let x = 0; x < bw; x++) { const X = x + x0, Y = y + y0; D[I(x, y)] = X >= 0 && Y >= 0 && X < PW && Y < PH ? (A[(X + Y * PW) * 4 + 3] > 127 ? 1e4 : 0) : (A[(max(0, min(PW - 1, X)) + max(0, min(PH - 1, Y)) * PW) * 4 + 3] > 127 ? 1e4 : 0); }
  for (let y = 1; y < bh; y++) for (let x = 1; x < bw - 1; x++) { const i = I(x, y); D[i] = min(D[i], D[i - 1] + 1, D[i - bw] + 1, D[i - bw - 1] + 1.414, D[i - bw + 1] + 1.414); }
  for (let y = bh - 2; y >= 0; y--) for (let x = bw - 2; x > 0; x--) { const i = I(x, y); D[i] = min(D[i], D[i + 1] + 1, D[i + bw] + 1, D[i + bw + 1] + 1.414, D[i + bw - 1] + 1.414); }
  // volume: a rounded edge, softened
  const RR = round * S, Z = new Float32Array(bw * bh), T = new Float32Array(bw * bh), b = max(2, floor(min(RR * 0.22, 14))); for (let i = 0; i < Z.length; i++) { const k = 1 - min(1, D[i] / RR); Z[i] = D[i] > 0 ? RR * sqrt(max(0, 1 - k * k)) : 0; }
  for (let n = 0; n < 2; n++) { for (let y = 0; y < bh; y++) { let s = 0; for (let x = -b; x < bw; x++) { s += Z[I(min(bw - 1, x + b), y)]; if (x - b - 1 >= 0) s -= Z[I(x - b - 1, y)]; if (x >= 0) T[I(x, y)] = s / (2 * b + 1); } } for (let x = 0; x < bw; x++) { let s = 0; for (let y = -b; y < bh; y++) { s += T[I(x, min(bh - 1, y + b))]; if (y - b - 1 >= 0) s -= T[I(x, y - b - 1)]; if (y >= 0) Z[I(x, y)] = s / (2 * b + 1); } } }
  let dent = null; if (bumps) { const c = bumps * S; dent = new Float32Array(bw * bh); for (let y = 0; y < bh; y++) for (let x = 0; x < bw; x++) { const X = (x + x0) / c, Y = (y + y0) / c, i = floor(X), j = floor(Y); let d = 9; for (let v = -1; v < 2; v++) for (let u = -1; u < 2; u++) d = min(d, hypot(i + u + 0.15 + 0.7 * hash(i + u, j + v + seed) - X, j + v + 0.15 + 0.7 * hash(j + v, i + u + 99 + seed) - Y)); const k = sqrt(max(0, 1 - d * d * 1.5)); Z[I(x, y)] += k * c * 0.7; dent[I(x, y)] = k; } }
  const [LX, LY, LZ] = LIGHT, light = (x, y) => { const i = I(x, y), gx = ((Z[i + 1] || 0) - (Z[i - 1] || 0)) * 0.5, gy = ((Z[i + bw] || 0) - (Z[i - bw] || 0)) * 0.5, n = (-gx * LX - gy * LY + LZ) / hypot(gx, gy, 1); let l = 0.2 + 0.42 * max(0, n * 0.5 + 0.5) ** 1.3 + 0.2 * max(0, n) + (noise((x + x0) * 0.03, (y + y0) * 0.03) - 0.5) * 0.16 + (noise((x + x0) * 0.1, (y + y0) * 0.1) - 0.5) * 0.2; l -= 0.18 * (1 - min(1, D[i] / (7 * S))); if (dent) l += (dent[i] - 0.62) * 0.6; if (fold) l += fold((x + x0) / S, (y + y0) / S); return l; };
  const plain = dye(p.color), dyes = {}, at = (x, y) => { if (!tint) return plain; const c = tint((x + x0) / S, (y + y0) / S); return dyes[c] || (dyes[c] = dye(c)); };
  const c = sheet(bw + 2 * pad, bh + 2 * pad), k = c.getContext('2d'), im = k.createImageData(bw, bh);
  for (let y = 1; y < bh - 1; y++) for (let x = 1; x < bw - 1; x++) { const i = I(x, y); if (D[i] <= 0) continue; const v = shadeOf(at(x, y), light(x, y) - 0.06 + (hash(x, y) - 0.5) * 0.1); im.data.set([v[0], v[1], v[2], min(255, D[i] * 150)], i * 4); }
  k.putImageData(im, pad, pad); k.translate(pad, pad); k.lineCap = 'round';
  const fibres = (k, N, R) => { const rr = (a, b) => a + (b - a) * R(); for (let n = 0; n < N; n++) { const x = 1 + floor(R() * (bw - 2)), y = 1 + floor(R() * (bh - 2)), i = I(x, y); if (D[i] <= 1) continue; const X = x + x0, Y = y + y0, a = dir ? dir(X / S, Y / S) + rr(-0.5, 0.5) : flat ? R() * 7 : noise(X * 0.012, Y * 0.012) * 9 + rr(-0.7, 0.7), L = rr(5, flat || bumps ? 13 : 22) * S * 0.7; if (D[i] < L * 0.3) continue; const u = rr(-0.5, 0.5) * L, dx = cos(a) * L / 2, dy = sin(a) * L / 2; k.strokeStyle = css(shadeOf(at(x, y), light(x, y) + rr(-0.3, 0.3)), rr(0.3, 0.75)); k.lineWidth = rr(0.33, 1) * S; k.beginPath(); k.moveTo(x - dx, y - dy); k.quadraticCurveTo(x - sin(a) * u, y + cos(a) * u, x + dx, y + dy); k.stroke(); } };
  const fuzzy = (k, R) => { const rr = (a, b) => a + (b - a) * R(); for (let y = 1; y < bh - 1; y++) for (let x = 1; x < bw - 1; x++) { const i = I(x, y); if (D[i] <= 0 || D[i] > 1.5 || R() > 0.93 / S * fuzz) continue; const gx = D[i + 1] + D[i + 1 + bw] + D[i + 1 - bw] - D[i - 1] - D[i - 1 + bw] - D[i - 1 - bw], gy = D[i + bw] + D[i + bw + 1] + D[i + bw - 1] - D[i - bw] - D[i - bw + 1] - D[i - bw - 1], a = atan2(-gy, -gx) + rr(-1.25, 1.25), L = (R() < 0.07 ? rr(10, 24) : rr(2, 9)) * S * 0.72 * (0.6 + 0.4 * min(2, fuzz)), t = rr(-0.6, 0.6) * L; k.strokeStyle = css(shadeOf(at(x, y), (gx * LX + gy * LY > 0 ? 0.55 : 0.85) + rr(0, 0.3)), rr(0.2, 0.6)); k.lineWidth = rr(0.3, 0.67) * S; k.beginPath(); k.moveTo(x - cos(a) * 3, y - sin(a) * 3); k.quadraticCurveTo(x + cos(a) * L * 0.5 - sin(a) * t, y + sin(a) * L * 0.5 + cos(a) * t, x + cos(a + t * 0.02) * L, y + sin(a + t * 0.02) * L); k.stroke(); } };
  const N = bw * bh / 11 * (2.25 / S / S); fibres(k, N * 0.85, R);
  if (!flat && !bumps) for (let n = 0; n < N * 0.02; n++) { const x = 1 + floor(R() * (bw - 2)), y = 1 + floor(R() * (bh - 2)); if (D[I(x, y)] < 6 * S) continue; k.fillStyle = css(plain.K, 0.2); k.beginPath(); k.ellipse(x, y, rr(0.7, 1.4) * S, rr(0.5, 1) * S, 0, 0, 7); k.fill(); }
  // the last fibres and the fuzz change in each version: that is what makes it breathe
  p.img = Array.from({ length: versions }, (_, v) => { const n = sheet(c.width, c.height), z = n.getContext('2d'), Q = seeded(seed * 7 + v * 1013 + 1), r2 = (a, b) => a + (b - a) * Q(); z.drawImage(c, 0, 0); z.translate(pad, pad); z.lineCap = 'round'; fibres(z, N * 0.15, Q); if (fuzz) fuzzy(z, Q);
    if (loose) for (let i = 0; i < 520 * loose; i++) { const a = Q() * 7, e = sqrt(Q()) * 0.98, x = bw / 2 + cos(a) * bw / 2 * e, y = bh / 2 + sin(a) * bh / 2 * e, d = a + PI / 2 * (Q() < 0.5 ? 1 : -1) + r2(-0.8, 0.8), L = r2(24, 70) * S * (0.5 + loose * 0.5), u = r2(-0.7, 0.7); z.strokeStyle = css(shadeOf(plain, r2(0.35, 1.2)), r2(0.25, 0.7)); z.lineWidth = r2(0.4, 1.1) * S; z.beginPath(); z.moveTo(x, y); z.bezierCurveTo(x + cos(d) * L * 0.4, y + sin(d) * L * 0.4, x + cos(d + u) * L * 0.8, y + sin(d + u) * L * 0.8, x + cos(d + u * 2.4) * L, y + sin(d + u * 2.4) * L); z.stroke(); }
    if (!blur) return n; const f = sheet(c.width, c.height), y = f.getContext('2d'); y.filter = `blur(${blur * S}px)`; y.drawImage(n, 0, 0); return f; });
  p.x = (x0 - pad) / S; p.y = (y0 - pad) / S; p.w = c.width / S; p.h = c.height / S; p.cx = (x0 + x1) / 2 / S; p.cy = (y0 + y1) / 2 / S;
  if (shadow) { const e = Math.ceil(drop[2] * 3), f = sheet((p.w + 2 * e) * S / 2, (p.h + 2 * e) * S / 2), y = f.getContext('2d'); y.filter = `blur(${drop[2] * S / 3}px) brightness(0)`; y.drawImage(m, x0, y0, bw, bh, (pad / S + e) * S / 2, (pad / S + e) * S / 2, bw / 2, bh / 2); p.dark = f; p.e = e; p.drop = drop; p.shadow = shadow; }
}
/** Puts a piece on the set. x, y: how far it moves. r: turn. s, sx, sy: size. px, py: the point it turns and grows from (its middle if missing) */
export function place(p, { x = 0, y = 0, r = 0, s = 1, sx = 1, sy = 1, px, py, still = 0, shade = 1 } = {}) {
  if (p.scale !== S) make(p); if (!p.img || s * sx <= 0.01 || s * sy <= 0.01) return; px ??= p.cx; py ??= p.cy; const mirror = (c, a, b, w, h) => { g.save(); g.translate(px + x + a, py + y + b); g.rotate(r); g.scale(s * sx, s * sy); g.drawImage(c, p.x - px - w, p.y - py - w, p.w + 2 * w, p.h + 2 * w); g.restore(); };
  if (p.dark && shade) { g.globalAlpha = p.shadow * shade; mirror(p.dark, p.drop[0], p.drop[1], p.e); g.globalAlpha = 1; } mirror(p.img[still ? 0 : take % p.img.length], 0, 0, 0);
}
/** Moves, turns or scales everything placed inside fn */
export function at(x, y, fn, { r = 0, s = 1, sx = 1, sy = 1 } = {}) { if (s * sx <= 0.01 || s * sy <= 0.01) return; g.save(); g.translate(x, y); g.rotate(r); g.scale(s * sx, s * sy); fn(); g.restore(); }

// ---- silhouettes ----
export const oval = (x, y, a, b = a, r = 0) => (q) => { q.beginPath(); q.ellipse(x, y, a, b, r, 0, 7); q.fill(); };
export const box = (x, y, w, h, r) => (q) => { q.beginPath(); q.roundRect(x - w / 2, y - h / 2, w, h, r); q.fill(); };
export const path = (d) => (q) => q.fill(new Path2D(d));
export const roll = (d, width) => (q) => { q.lineWidth = width; q.stroke(new Path2D(d)); };
/** Between a lumpy ball (k = 0) and a rounded box (k = 1) */
export const lump = (x, y, rx, ry, k = 0, seed = 1) => (q) => { const n = 2 + 2 * k; q.beginPath(); for (let i = 0; i < 90; i++) { const a = i / 90 * 2 * PI, c = cos(a), s = sin(a), w = 1 + (1 - k) * 0.3 * (noise(c * 1.6 + 9 + seed, s * 1.6 + 9) - 0.5); q.lineTo(x + rx * w * Math.sign(c) * abs(c) ** (2 / n), y + ry * w * Math.sign(s) * abs(s) ** (2 / n)); } q.fill(); };

// ---- things for the set ----
/** Leaf cut from a sheet of felt, from (x, y) to the tip (X, Y). bend: curve, w: half width */
export function leaf(x, y, X, Y, w, color, { bend = 0, ...o } = {}) {
  const a = atan2(Y - y, X - x), L = hypot(X - x, Y - y), nx = -sin(a), ny = cos(a), pt = (k, s) => { const v = w * sin(PI * k ** 0.75) * (1 - 0.15 * k) * s * (1 + 0.13 * sin(k * 19 + x + s)), e = bend * sin(k * PI); return [x + cos(a) * L * k + nx * (v + e), y + sin(a) * L * k + ny * (v + e)]; };
  return wool((q) => { q.beginPath(); for (let i = 0; i <= 30; i++) q.lineTo(...pt(i / 30, 1)); for (let i = 30; i >= 0; i--) q.lineTo(...pt(i / 30, -1)); q.closePath(); q.lineWidth = 5; q.fill(); q.stroke(); }, color, { round: 9, flat: 1, fuzz: 0.55, shadow: 0.45, ...o, fold: (u, v) => { const k = ((u - x) * cos(a) + (v - y) * sin(a)) / L, d = (u - x) * nx + (v - y) * ny - bend * sin(max(0, min(1, k)) * PI); return -0.17 * Math.tanh(d / 7) - 0.34 * Math.exp(-d * d / 12) + 0.15 * sin(d * 0.24 + k * 6) * min(1, abs(d) / 10) + 0.1 * sin(k * 16 + d * 0.05); } });
}
/** Clumps of curly yarn: [x, y, size] */
export const moss = (spots, colors, o = {}) => spots.map(([x, y, r], n) => wool((q) => { for (let i = 0; i < 6; i++) oval(x + cos(i * 1.05 + n) * r * 0.5, y + sin(i * 1.05 + n) * r * 0.4, r * 0.62, r * 0.56)(q); }, colors[n % colors.length], { round: r * 0.8, fuzz: 1.5, bumps: 8.5, drop: [2, 6, 7], shadow: 0.55, ...o }));
/** Fat letters, one piece each: place them one by one. Returns [{piece, x, y}] */
export function letters(text, cx, y, size, colors, { font = "100px 'Archivo Black'", gap = 0.055, fat = 0.07, tilt = 0.045, ...o } = {}) {
  const q = sheet(1, 1).getContext('2d'), k = size / 100; q.font = font; const w = [...text].map((c) => q.measureText(c).width * k + gap * size); let x = cx - w.reduce((a, b) => a + b, 0) / 2; const out = [];
  [...text].forEach((c, i) => { const X = x + w[i] / 2, r = tilt * (i % 2 ? 1 : -1) * (0.6 + 0.4 * hash(i, 3)), Y = y + size * 0.03 * (i % 2 ? -1 : 1) * (tilt ? 1 : 0); x += w[i]; if (c !== ' ') out.push({ x: X, y: Y - size * 0.36, piece: wool((q) => { q.save(); q.translate(X, Y); q.rotate(r); q.scale(k, k); q.font = font; q.textAlign = 'center'; q.lineWidth = fat * 100; q.fillText(c, 0, 0); q.strokeText(c, 0, 0); q.restore(); }, colors[i % colors.length], { round: size * 0.14, drop: [size * 0.045, size * 0.08, size * 0.08], shadow: 0.55, ...o }) }); });
  return out;
}
/** Shiny bead: eyes, dew */
export function bead(x, y, r, color = '#0d0b12') { g.fillStyle = color; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.95)'; g.beginPath(); g.arc(x - r * 0.32, y - r * 0.34, r * 0.3, 0, 7); g.fill(); }
/** The felting needle. (x, y) is its tip */
export function needle(x, y, r = 0.42, s = 1) { g.save(); g.translate(x, y); g.rotate(r); g.scale(s, s); const n = g.createLinearGradient(-4, 0, 4, 0); n.addColorStop(0, '#7b8794'); n.addColorStop(0.4, '#fff'); n.addColorStop(1, '#66707c'); g.shadowColor = 'rgba(0,0,0,.4)'; g.shadowBlur = 9 * S; g.shadowOffsetX = 6 * S; g.shadowOffsetY = 8 * S; g.fillStyle = n; g.beginPath(); g.moveTo(0, 0); g.lineTo(3, -40); g.lineTo(4.5, -160); g.lineTo(-4.5, -160); g.lineTo(-3, -40); g.fill(); const w = g.createLinearGradient(-15, 0, 15, 0); w.addColorStop(0, '#c98a4e'); w.addColorStop(0.35, '#e8b377'); w.addColorStop(1, '#8a5227'); g.fillStyle = w; g.beginPath(); g.roundRect(-15, -300, 30, 146, 14); g.fill(); g.restore(); }
/** Out-of-focus garden: coloured blades and flowers. shift: slow sideways movement */
let garden = null;
export function backdrop({ top = '#6fae86', middle = '#2f6a58', bottom = '#15302f', blades = ['#2f7a55', '#1f5a4c', '#7aa653', '#174a45', '#a9b85a', '#3f8f6c'], spots = [], glow = 'rgba(255,240,190,.34)', shift = 0, seed = 7 } = {}) {
  if (!garden || garden.S !== S) { const R = seeded(seed), rr = (a, b) => a + (b - a) * R(), b = sheet(PW, PH), q = b.getContext('2d'); q.scale(S, S); const l = q.createLinearGradient(0, 0, 0, 1280); l.addColorStop(0, top); l.addColorStop(0.45, middle); l.addColorStop(1, bottom); q.fillStyle = l; q.fillRect(0, 0, 720, 1280);
    const blade = (i, w0, w1, a) => { const x = rr(-40, 760), y = rr(300, 1000), h = rr(300, 700), w = rr(w0, w1), k = rr(-120, 120); q.fillStyle = blades[i % blades.length]; q.globalAlpha = a; q.beginPath(); q.moveTo(x - w / 2, 1300); q.quadraticCurveTo(x - w, y, x + k, y - h); q.quadraticCurveTo(x + w, y, x + w / 2, 1300); q.fill(); };
    for (let i = 0; i < 70; i++) blade(i, 14, 40, 0.75); q.globalAlpha = 0.9; for (const [x, y, r, c] of spots) { q.fillStyle = c; for (let i = 0; i < 6; i++) { q.beginPath(); q.ellipse(x + cos(i * 1.05) * r * 0.6, y + sin(i * 1.05) * r * 0.6, r * 0.6, r * 0.45, i * 1.05, 0, 7); q.fill(); } }
    garden = sheet(PW, PH); const z = garden.getContext('2d'); z.filter = `blur(${12 * S}px)`; z.drawImage(b, -30 * S, -30 * S, PW + 60 * S, PH + 60 * S); z.filter = 'none'; const v = z.createRadialGradient(PW * 0.46, PH * 0.34, 80 * S, PW / 2, PH / 2, 840 * S); v.addColorStop(0, glow); v.addColorStop(0.5, 'rgba(255,240,190,0)'); v.addColorStop(1, 'rgba(6,14,26,.55)'); z.fillStyle = v; z.fillRect(0, 0, PW, PH); garden.S = S; }
  g.drawImage(garden, -20 + shift, -20, 760, 1320);
}
