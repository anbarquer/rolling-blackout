// Light, sky and objects that appear in several places.
import { E, L, NOP, P, R } from './shapes.js';
import { S, in5 } from '../engine/state.js';

export const dim = () => (S.f.power ? '' : R(0, 0, 960, 480, '#1c1238', `opacity=".38" ${NOP}`));

export const moon = (x, y) =>
  E(x, y, 34, 34, '#f6efcf') +
  E(x - 9, y - 6, 7, 6, '#dcd3ab') +
  E(x + 11, y + 8, 9, 7, '#dcd3ab') +
  E(x + 6, y - 14, 4, 4, '#dcd3ab') +
  [
    [190, 60],
    [300, 34],
    [402, 92],
    [640, 50],
    [720, 100],
    [850, 38],
    [910, 110],
  ]
    .map(([a, b]) => E(a, b, 2, 2, '#f6efcf'))
    .join('');

export const sun = (x, y) => E(x, y, 70, 70, '#fff6d0', 'opacity=".45"') + E(x, y, 36, 36, '#fff6d0');

export const kebab = (x, y, k = 1) =>
  `<g transform="translate(${x} ${y}) scale(${k})">${P('M-13-6L13-6L6 34q-6 5-12 0z', '#fff')}${P(
    'M-12 4h24l-2 9h-20zM-9 20h18l-2 8h-14z',
    '#d9402f'
  )}${P('M-17-6q0-16 17-16t17 16q-17 7-34 0z', '#e2b36a')}${P(
    'M-13-10q5-9 9-1q5-10 10 0q5-7 8 2z',
    '#8a4a24'
  )}${L('M-12-14q5-6 9 0q5-7 10 0', '#7fb04f', 4)}${E(6, -16, 4, 4, '#d9402f')}</g>`;

export const bud = (x, y, k = 1) =>
  `<g transform="translate(${x} ${y}) scale(${k})">${[
    [0, 9, 13, 9, '#63a83f'],
    [-8, 2, 9, 9, '#82c450'],
    [8, 2, 9, 9, '#63a83f'],
    [0, -3, 11, 10, '#82c450'],
    [5, -11, 7, 8, '#63a83f'],
    [-4, -11, 7, 8, '#a2db68'],
    [0, -19, 5, 7, '#a2db68'],
  ]
    .map(e => E(...e))
    .join('')}${L('M-11 5q-4-3-6 0M12-2q4-4 6 0M-7-13q-4-3-6 0M8-13q3-3 5-1M5 14q4 2 6-1M-6 13q-3 3-6 1', '#e8862a', 1.5)}${[
    [-9, -3],
    [9, 6],
    [-3, -17],
    [6, -8],
    [-4, 11],
  ]
    .map(([a, b]) => E(a, b, 1, 1, '#f1ffe0'))
    .join('')}</g>`;

// The thick outlines, in the same colour, round off the corners.
export const cushion =
  P('M-15-14Q0-12 15-14Q13 0 15 14Q0 12-15 14Q-13 0-15-14z', '#f7c24d', 'stroke="#f7c24d" stroke-width="8" stroke-linejoin="round"') +
  P('M15-12Q13 0 15 14Q0 12-13 14Q10 11 15-12z', '#e0a033', 'stroke="#e0a033" stroke-width="8" stroke-linejoin="round"') +
  P('M-13-13Q0-11 11-13Q9 7-13 11Q-11 0-13-13z', '#f7c24d', 'stroke="#f7c24d" stroke-width="6" stroke-linejoin="round"') +
  L('M-4-4Q-7-6-9-10M4-4Q7-6 9-10M-4 4Q-7 6-9 10M4 4Q7 6 9 10', '#be752a', 1.6) +
  L('M-15-13Q-12-15-6-14', '#ffe6a8', 2) +
  E(0, 0, 3.6, 3.6, '#d9533a');

// Stands on the end of its handle, leaning a degrees.
export const microphone = (x, y, a = 0, k = 1) =>
  `<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})">${P('M-4 0L-7-32h14L4 0z', '#2c2342')}${L(
    'M-2-3L-4-29',
    '#5a5470',
    2
  )}${R(-2, -24, 5, 8, '#d9402f', 'rx="2"')}${E(0, -45, 11, 12, '#aeb9be')}${L(
    'M-9-51l15 15M-4-56l14 14M9-51l-15 15M4-56l-14 14',
    '#767285',
    1.5
  )}${E(-4, -50, 3, 4, '#fff9')}${R(-9, -37, 18, 6, '#e3e8ea', 'rx="2"')}</g>`;

export const ufo = (x, y) =>
  `<g transform="translate(${x} ${y})">${E(0, -22, 50, 36, '#a6ffe9', 'opacity=".75"')}${E(
    -14,
    -36,
    12,
    9,
    '#fff',
    'opacity=".5"'
  )}${E(0, 2, 132, 26, '#6a759c')}${E(0, -6, 132, 20, '#b4bedb')}${E(0, -12, 54, 10, '#8a95b8')}${[
    -100, -62, -22, 22, 62, 100,
  ]
    .map((a, i) => E(a, 2 - Math.abs(a) / 14, 8, 6, i % 2 ? '#ffc94d' : '#ff7a9c'))
    .join('')}${E(0, 20, 44, 9, '#eaffb0')}</g>`;

// The light of the flying saucer, from (x, y) down to the ground.
export const beam = (x, y, y2, w = 50) =>
  P(`M${x - 34} ${y}h68L${x + 34 + w} ${y2}H${x - 34 - w}z`, '#d8ff9a', 'opacity=".42"') +
  E(x, y2, 34 + w, 12, '#eaffb0', 'opacity=".5"');

export const scatter = n => {
  const v = Math.abs(Math.sin(n * 12.9898) * 43758.5453);
  return v - Math.floor(v);
}; // scattered, but the same every time it is drawn

export const stars = (n, h) =>
  Array.from({ length: n }, (_, i) =>
    E(
      (scatter(i + 1) * 960) | 0,
      (scatter(i + 501) * h) | 0,
      i % 7 ? 1.4 : 2.6,
      i % 7 ? 1.4 : 2.6,
      i % 5 ? '#fff' : '#ffe9a6'
    )
  ).join('');

export const gloom = (o = 0.42) => (in5() ? R(0, 0, 960, 480, '#0a1030', `opacity="${o}" ${NOP}`) : '');

export const ball = (x, y, k = 1) =>
  `<g transform="translate(${x} ${y}) scale(${k})">${E(0, 0, 36, 36, '#9aa7b8')}${P(
    'M0-36q34 6 36 36q-6 30-36 36q26-34 0-72z',
    '#77718d'
  )}${L(
    'M-34-10h68M-35 8h70M-24-26h48M-22 26h44M0-36v72M-16-33q-14 33 0 66M16-33q14 33 0 66',
    '#dfe6ee',
    1.5
  )}${R(-20, -22, 10, 10, '#fff')}</g>`;

export const kettle =
  P('M-26 0q-6-34 8-46h36q14 12 8 46z', '#e2e7ea') +
  P('M8-46h10q14 12 8 46H10q8-24-2-46z', '#aab4ba') +
  L('M-14-46q14-20 28 0', '#342d4a', 6) +
  P('M-24-32l-16-12 4-6 16 6z', '#e2e7ea') +
  L('M-16-30v18', '#fff', 4);

export const DEFS =
  '<defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#4fa3b5"/><stop offset=".6" stop-color="#ffb25c"/></linearGradient><radialGradient id="glare"><stop stop-color="#fff"/><stop offset="1" stop-color="#ffd86b"/></radialGradient><linearGradient id="night" x2="0" y2="1"><stop stop-color="#0d2f3b"/><stop offset=".8" stop-color="#256a7b"/></linearGradient><linearGradient id="day" x2="0" y2="1"><stop stop-color="#7fc8d6"/><stop offset=".85" stop-color="#ffe9b8"/></linearGradient><radialGradient id="glow"><stop stop-color="#ffe9a6" stop-opacity=".75"/><stop offset="1" stop-color="#ffe9a6" stop-opacity="0"/></radialGradient></defs>';
