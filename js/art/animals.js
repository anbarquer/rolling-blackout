// The cat, the dog, the pigeon, Kevin the parrot and the teddy bear.
import { E, L, P } from './shapes.js';

export const cat = (x, y, k = 1) =>
  `<g transform="translate(${x} ${y}) scale(${k})"><g class="c" data-who="cat"><g class="tl slow" style="transform-origin:46px -4px">${P(
    'M44-8q34 2 26 26q-4 8-9 3q6-14-19-13z',
    '#c8641f'
  )}</g>${P('M-48 0Q-54-36-14-38Q40-42 50-14Q54 0 46 0z', '#f08a34')}${P(
    'M10-37l-4 14M24-35l-3 14M37-28l-4 12',
    'none',
    'stroke="#c8641f" stroke-width="5" stroke-linecap="round"'
  )}${E(-30, -34, 21, 18, '#f08a34')}${P('M-48-42l-1-21 14 12zM-24-51l13-11 1 20z', '#f08a34')}${P(
    'M-45-46l-1-9 7 6z',
    '#ffc6a0'
  )}${L('M-41-35q4 4 8 0M-28-35q4 4 8 0', '#40150a', 2.5)}${P('M-33-29h6l-3 4z', '#d4455a')}${E(
    -26,
    -3,
    9,
    5,
    '#ffd9ae'
  )}</g></g>`;

// worn: drawn on the sitting dog, and moves with him
export const dog = (x, y, trot, worn = '') =>
  `<g transform="translate(${x} ${y})">${E(
    0,
    2,
    44,
    6,
    '#0005'
  )}<g class="c" data-who="dog"><g class="tl" style="transform-origin:26px ${trot ? -38 : -4}px">${L(
    trot ? 'M26-38q18-4 16-24' : 'M26-4q22-4 18-24',
    '#e9dcc0',
    8
  )}</g>${
    trot
      ? [-14, 22, -20, 16]
          .map((x, i) =>
            L(
              `M${x}-26V-4`,
              i < 2 ? '#c9b994' : '#e9dcc0',
              9,
              `class="pw" style="transform-origin:${x}px -28px;animation-delay:${i % 3 ? 0 : -0.16}s"`
            )
          )
          .join('') +
        E(2, -34, 30, 16, '#e9dcc0') +
        E(10, -38, 13, 9, '#8a5a34') +
        '<g transform="translate(-16 6)">'
      : P('M-26 0q-8-50 14-58q34-6 40 58z', '#e9dcc0') + P('M6-40q18 4 16 24q-14 4-20-8z', '#8a5a34')
  }${E(-14, -66, 22, 19, '#e9dcc0')}${P(
    'M-34-74q-12 8-8 28q10 2 14-18zM2-80q14 4 14 26q-10 4-16-14z',
    '#8a5a34'
  )}${E(-28, -60, 11, 8, '#fff6e2')}${E(-36, -63, 4, 3.5, '#222')}${E(-20, -70, 2.5, 3, '#222')}${E(
    -7,
    -70,
    2.5,
    3,
    '#222'
  )}${L('M-34-54q6 5 12 1', '#5a3a2a', 2)}${
    trot ? '</g>' : E(-20, -1, 9, 5, '#fff6e2') + E(14, -1, 9, 5, '#fff6e2') + worn
  }</g></g>`;

export const pigeon = (x, y) =>
  `<g transform="translate(${x} ${y})"><g class="c" data-who="pigeon">${E(0, 0, 20, 13, '#8fa0ad')}${E(
    -16,
    -12,
    9,
    9,
    '#6f8290'
  )}${P('M-24-12l-9 3 9 3z', '#ffb03b')}${E(-18, -14, 2, 2, '#111')}${P('M16-4l20 6-18 6z', '#6f8290')}${L(
    'M-4 12v5M4 12v5',
    '#d9733f',
    2.5
  )}</g></g>`;

export const bird =
  P('M674 346V226q0-40 42-40t42 40V346z', '#ffe9a6', 'opacity=".25"') +
  L('M694 318h44', '#8a5a2e', 6) +
  '<g class="c" data-who="parrot">' +
  P('M704 318l-4 26 12-8z', '#2f6fb0') +
  E(716, 284, 19, 32, '#d9402f') +
  P('M722 264q22 20 8 50q-14-10-8-50z', '#2f6fb0') +
  E(712, 250, 16, 16, '#d9402f') +
  E(706, 250, 8, 7, '#fff') +
  E(706, 249, 3, 3, '#111') +
  P('M698 246q-14 4-8 18q6-2 10-8z', '#ffc94d') +
  '</g>' +
  L(
    'M674 346V226q0-40 42-40t42 40V346zM688 346V204M702 346V190M716 346V186M730 346V190M744 346V204',
    '#c9a24e',
    3
  );

export const kevin = (x, y) =>
  `<g transform="translate(${x - 716} ${y - 376})">${L('M716 374V350M690 376h52', '#c9a24e', 7)}${bird}</g>`;

// Captain Buttons, with or without the sunglasses.
export const teddy = shades =>
  E(0, 16, 24, 25, '#a9713c') +
  E(0, 22, 14, 16, '#c9935a') +
  E(0, -20, 20, 18, '#a9713c') +
  E(-16, -34, 8, 8, '#a9713c') +
  E(16, -34, 8, 8, '#a9713c') +
  E(0, -13, 9, 7, '#d9ab74') +
  E(0, -16, 3, 2.5, '#2a1510') +
  (shades
    ? P('M-18-29h16l-2 10h-12zM2-29h16l-2 10h-12z', '#14090d') + L('M-20-29h40', '#14090d', 3)
    : E(-7, -24, 2.5, 3, '#2a1510') + E(7, -24, 2.5, 3, '#2a1510'));
