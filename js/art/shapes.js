// The pieces every drawing is made of. They return SVG as text, and their names are short because drawings use hundreds of them:
// R rectangle, P filled path, L line, E ellipse, T text.
import { tr } from '../engine/language.js';
import { nameOf } from '../engine/world.js';

export const R = (x, y, w, h, f, o = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${o}/>`;

export const P = (d, f, o = '') => `<path d="${d}" fill="${f}" ${o}/>`;

export const L = (d, s, w = 3, o = '') =>
  `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;

export const E = (x, y, a, b, f, o = '') =>
  `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${o}/>`;

export const T = (x, y, s, f, t, o = '') =>
  `<text x="${x}" y="${y}" font-size="${s}" fill="${f}" text-anchor="middle" font-family="Shrikhand,Georgia,serif" ${o}>${tr(
    t
  )}</text>`;

export const hotspot = (id, ...a) =>
  `<g data-h="${id}" tabindex="0" role="button" aria-label="${tr(nameOf(id))}">${a.join('')}</g>`;

export const NOP = 'pointer-events="none"';

export const mouth = (d, y, c = '#5a2020', w = 3) =>
  L(d, c, w, 'class="ml"') +
  `<g class="mo">${E(1.5, y, 7, 6, '#591236')}${E(1.5, y + 3, 4, 2.5, '#d95f6d')}</g>`;

export const door = (id, x, c, c2) =>
  hotspot(
    id,
    R(x - 8, 92, 116, 284, c2),
    R(x, 100, 100, 276, c),
    R(x + 14, 116, 72, 104, c2, 'opacity=".55" rx="4"'),
    R(x + 14, 236, 72, 124, c2, 'opacity=".55" rx="4"'),
    E(x + 88, 246, 6, 6, '#ffc94d')
  );

export const placeAt = (x, f, y = 412) => `<g transform="translate(${x} ${y})">${f()}</g>`;
