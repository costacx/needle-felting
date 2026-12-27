// stage.js: the miniature set, the stop-motion clock and the capture hook.
import { use } from './felt.js';
export const W = 720, H = 1280;   // scene units; the output can be any 9:16 size
export const ease = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
export const ramp = (t, start, dur) => Math.min(1, Math.max(0, (t - start) / dur));
/** 0 -> 1 with a small overshoot */
export const pop = (t, start, dur = 0.45) => { const k = ramp(t, start, dur), u = k - 1; return k <= 0 ? 0 : 1 + 2.4 * u * u * u + 1.4 * u * u; };

/** paint(g, t) places the pieces for one pose. poses: pictures per second. boil: how many times a second the fuzz changes.
    light: brightness, contrast and saturation of the photo */
export async function run({ paint, dur = 8, poses = 12, sounds = [], boil = 6, light = [1.13, 1.14, 1.12], vignette = 0.42 }) {
  const Q = new URLSearchParams(location.search), [w, h] = (Q.get('size') || '1080x1920').split('x').map(Number), S = w / W;
  await Promise.all([document.fonts.load("40px 'Archivo Black'"), document.fonts.load('800 40px Poppins')]);
  const make = () => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }, set = make(), s = set.getContext('2d'), c = make(), g = c.getContext('2d'); document.body.appendChild(c);
  const shade = g.createRadialGradient(w * 0.42, h * 0.4, w * 0.28, w * 0.5, h * 0.5, w * 1.2); shade.addColorStop(0, 'rgba(255,236,200,.06)'); shade.addColorStop(1, `rgba(10,8,30,${vignette})`);
  let t = 0, pose = -1, drawn = -2; const step = () => { const n = Math.floor(t * poses + 1e-4); if (n === pose) return 0; pose = n; return 1; };
  const draw = () => { if (drawn === pose) return; drawn = pose; s.setTransform(S, 0, 0, S, 0, 0); use(s, S, w, h, Math.floor(pose * boil / poses)); paint(s, pose / poses); g.filter = `brightness(${light[0]}) contrast(${light[1]}) saturate(${light[2]})`; g.drawImage(set, 0, 0); g.filter = 'none'; g.fillStyle = shade; g.fillRect(0, 0, w, h); };
  const restart = () => { t = 0; pose = -1; drawn = -2; step(); }; restart(); draw();
  window.__stage = { dur, poses, sounds, restart, advance: (x) => { t += x; return step(); }, paint: draw }; window.__ready = 1;
  if (!Q.has('capture')) { let p = 0; const loop = (now) => { t += Math.min(0.1, (now - (p || now)) / 1000); p = now; if (t > dur) restart(); step(); draw(); requestAnimationFrame(loop); }; requestAnimationFrame(loop); }
}
