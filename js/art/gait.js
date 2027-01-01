// The walk cycle.
import { $, leashed } from '../engine/state.js';

/* Walking. u is how far through the cycle a leg is: 0 heel lands, .58 toes leave, 1 heel lands again.
   far is the ground covered in one cycle, so a foot that is down moves back exactly as fast as the body moves on. */
const DOWN = 0.58,
  HIP = -92,
  BONE = 45,
  deg = 180 / Math.PI;

export const foot = (u, far) => {
  const at = (u, a) => {
    const s = Math.sin(a / deg),
      c = Math.cos(a / deg),
      px = a < 0 ? -8 : 14;
    return [far * (DOWN / 2 - u) + px - (px * c - 9 * s), -(px * s + 9 * c), a];
  }; // rolls over the heel, then over the toes
  if (u < DOWN)
    return at(u, u < 0.1 ? -18 * (1 - u / 0.1) : u > 0.36 ? 36 * ((u - 0.36) / (DOWN - 0.36)) ** 1.5 : 0);
  const v = (u - DOWN) / (1 - DOWN),
    e = v * v * (3 - 2 * v),
    a = at(DOWN, 36),
    b = at(0, -18);
  return a.map(
    (n, i) => n + (b[i] - n) * e - (i === 1 ? Math.min(1, far / 120) * 13 * Math.sin(Math.PI * v) : 0)
  );
};

export const pose = (u, far) => {
  const k = Math.min(1, far / 150),
    y = -2 + 3 * k * Math.cos(4 * Math.PI * (u - 0.05)),
    out = {
      up: `translateY(${y}px) rotate(${2 * k}deg)`,
      hw: `rotate(${1.5 * k * Math.cos(4 * Math.PI * (u - 0.12))}deg)`,
    },
    hips = [];
  for (const [n, h] of [
    ['near', u],
    ['far', (u + 0.5) % 1],
  ]) {
    const [ax, ay, tilt] = foot(h, far),
      dy = ay - HIP - y,
      d = Math.min(2 * BONE - 0.2, Math.hypot(ax, dy)),
      line = Math.atan2(-ax, dy) * deg,
      bend = Math.acos(d / 2 / BONE) * deg,
      swing = Math.cos(2 * Math.PI * (h - 0.04));
    hips.push(line - bend);
    out['lg.' + n] = `rotate(${line - bend}deg)`;
    out[n + ' .kn'] = `rotate(${2 * bend}deg)`;
    out[n + ' .ft'] = `rotate(${tilt - line - bend}deg)`;
    const lead = leashed() && n === 'near';
    out['sh.' + n] = `rotate(${lead ? 26 : k * (4 + 27 * swing)}deg)`;
    out[n + ' .el'] = `rotate(${lead ? 0 : -10 - k * (20 - 16 * swing)}deg)`;
  }
  out.fr = `rotate(${Math.min(...hips) * 0.45}deg)`;
  out.bk = `rotate(${Math.max(...hips) * 0.5}deg)`;
  return out;
};

export const gait = (far, ms, from) => {
  const n = 24,
    all = Array.from({ length: n + 1 }, (_, i) => pose((i / n) % 1, far));
  for (const k in all[0])
    $('me')
      .querySelector('.' + k)
      .animate(
        all.map(p => ({ transform: p[k] })),
        { duration: ms, delay: -from * ms, iterations: Infinity }
      );
};
