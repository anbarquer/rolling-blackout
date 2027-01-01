// The balcony.
import { cat } from '../art/animals.js';
import { dani } from '../art/people.js';
import { moon } from '../art/scenery.js';
import { E, L, NOP, P, R, hotspot, mouth } from '../art/shapes.js';
import { me } from '../engine/dialogue.js';
import { go } from '../engine/stage.js';
import { S, since2 } from '../engine/state.js';
import { finish } from '../story/chapter1.js';

export const art = {
  back: () =>
    R(0, 0, 960, 480, since2() ? 'url(#night)' : 'url(#sky)') +
    (since2()
      ? moon(520, 120)
      : E(520, 206, 150, 150, '#fff0b0', 'opacity=".28"') + E(520, 206, 58, 58, '#fff2b8')) +
    hotspot(
      'view',
      P(
        'M130 300v-70h50v-26h44v26h40v-44h16v-24h6v24h26v60h50v-34l34-22 34 22v40h70v-54h54v30h60v-18h60v30h60v-40h70v54h230v80z',
        '#e98a62'
      ),
      P(
        'M130 330v-54h70v-24h60v36h70v-44h80v30h60v-20l40-26 40 26v32h70v-30h90v34h60v-40h250v100z',
        '#ba4e5c'
      ),
      L('M226 252v-34M216 226h20M218 234h16M600 262v-36M590 232h20', '#893057', 3),
      ...[0, 1, 2, 3, 4, 5, 6, 7].map(i => R(214 + i * 56, 296, 10, 14, i % 3 ? '#ffd27a' : '#893057'))
    ) +
    R(130, 318, 830, 76, '#893057') +
    P('M0 392H960V480H0z', '#cb6752') +
    L(
      'M0 422H960M0 454H960M140 392l-40 88M320 392l-20 88M500 392v88M680 392l20 88M860 392l40 88',
      '#ac4b54',
      3
    ) +
    R(0, 0, 136, 396, '#f0c08a') +
    P('M112 0h24v396h-24z', '#d59a63') +
    hotspot(
      'toLiving3',
      R(14, 84, 92, 308, '#863d48'),
      R(22, 92, 76, 292, '#5a263b'),
      P('M22 92h76L22 220z', '#ffe3a8', 'opacity=".35"')
    ) +
    L('M136 262H960', '#23193a', 9) +
    L('M136 388H960', '#23193a', 6) +
    L(Array.from({ length: 27 }, (_, i) => `M${150 + i * 31} 264V388`).join(''), '#23193a', 4) +
    hotspot(
      'colette',
      R(716, 130, 170, 130, 'transparent'),
      `<g transform="translate(800 366)"><g class="p" data-who="colette" style="--d:-2s">${P(
        'M-54-170Q0-196 54-170L68 26H-68z',
        '#e2648a'
      )}${P('M-14-178h28l-4 40h-20z', '#f3c9a4')}${P(
        'M-20-180L0-130 20-180l14 6L4-100h-8L-34-174z',
        '#ffd9e4'
      )}<g class="hd">${E(0, -206, 29, 32, '#f3c9a4')}${P(
        'M-32-206q-4-40 32-42q36 2 32 42q-8-26-32-26t-32 26z',
        '#cfc6d6'
      )}${[-26, -9, 9, 26].map((x, i) => E(x, i % 3 ? -240 : -228, 9, 8, '#58b8c4')).join('')}${L(
        'M-20-212q8-6 14 0M6-212q8-6 14 0',
        '#5b2e45',
        3
      )}${E(-12, -207, 3, 3, '#231f2f')}${E(13, -207, 3, 3, '#231f2f')}${L(
        'M-18-201h12M7-201h12',
        '#8883',
        3
      )}${mouth('M-9-188q9 6 18 0', -186, '#c4263e', 5)}${E(-29, -196, 4, 5, '#ffc94d')}${E(
        29,
        -196,
        4,
        5,
        '#ffc94d'
      )}</g>${P('M-54-168q-34 34-24 66l40-18-4-14-20 6 24-32z', '#c94d7a')}${E(
        -42,
        -124,
        10,
        9,
        '#f3c9a4'
      )}${L('M-48-130l-18-12', '#fff', 5)}${E(-67, -143, 3, 3, '#ff5a2a')}</g></g>`,
      `<g class="smoke" ${NOP}><circle cx="733" cy="216" r="6" fill="#fff"/><circle cx="733" cy="216" r="9" fill="#fff"/><circle cx="733" cy="216" r="7" fill="#fff"/></g>`,
      S.f.lighter ? cat(862, 262, 0.8) : ''
    ) +
    L('M660 262H960', '#23193a', 9) +
    L(Array.from({ length: 10 }, (_, i) => `M${677 + i * 31} 264V388`).join(''), '#23193a', 4) +
    R(652, 150, 14, 246, '#d59a63') +
    hotspot(
      'plant',
      P('M178 340h64l-8 52h-48z', '#d9733f'),
      R(172, 332, 76, 14, '#e98a52'),
      L('M210 332q-4-40-26-54M210 332q2-50 22-66M210 332v-60M196 298l-22 2M222 296l24 6', '#804b46', 5),
      E(182, 276, 10, 5, '#a16f38'),
      E(234, 264, 10, 5, '#a16f38')
    ) +
    hotspot(
      'chairs',
      ...[330, 520].map(
        x =>
          L(`M${x - 34} 392L${x + 22} 326M${x + 30} 392L${x - 26} 326`, '#e8e0d0', 6) +
          P(`M${x - 38} 322h76l-4 13h-68z`, '#207d7e') +
          P(`M${x - 36} 262h72v44h-72z`, '#207d7e') +
          L(`M${x - 34} 262v64M${x + 34} 262v64`, '#e8e0d0', 6) +
          P(`M${x - 20} 262h14v44h-14zM${x + 8} 262h14v44h-14z`, '#f8e6c0')
      )
    ) +
    (since2() ? R(0, 0, 960, 480, '#0b2b3a', `opacity=".38" ${NOP}`) : '') +
    (S.f.end ? `<g transform="translate(420 446)">${dani()}</g>` : ''),
};

export const things = {
  toLiving3: {
    n: 'the living room',
    x: 120,
    look: 'Shade. Sweet, stale shade.',
    use: () => go('living', 720),
  },

  view: {
    n: 'the city',
    x: 470,
    look: 'The whole city, heading home for dinner. ...What day is it?',
    use: () => me('I waved. A pigeon left.'),
  },

  plant: {
    n: 'a dead plant',
    x: 240,
    look: 'It was basil. Honestly, it was only ever basil. I tried smoking it.',
    use: () => me('Rest in peace, Basil.'),
  },

  chairs: {
    n: 'the folding chairs',
    x: 440,
    look: () =>
      me(
        since2()
          ? 'Good chairs. Good memories. No snacks.'
          : "Two chairs, one sunset. All it's missing is one small thing."
      ),
    use: finish,
    on: { joint: finish, lighter: finish },
  },
};
