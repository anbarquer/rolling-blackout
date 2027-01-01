// Director Rao's office.
import { ingrid, rao } from '../art/people.js';
import { E, L, NOP, P, R, T, door, hotspot } from '../art/shapes.js';
import { me, talk } from '../engine/dialogue.js';
import { go } from '../engine/stage.js';
import { S } from '../engine/state.js';
import { askRao } from '../story/chapter4.js';

export const art = {
  back: () =>
    R(0, 0, 960, 480, '#2f5a66') +
    R(0, 0, 960, 26, '#1f434d') +
    P('M0 372H960V480H0z', '#7a3f2a') +
    L('M0 404H960M0 440H960', '#653322', 3) +
    E(520, 440, 340, 30, '#c9566f') +
    E(520, 440, 290, 22, '#d9758a') +
    R(0, 362, 960, 12, '#1f434d') +
    door('toOffice', 24, '#5a2a3a', '#3d1b27') +
    hotspot(
      'view2',
      R(196, 64, 150, 120, '#f8e6c0'),
      R(204, 72, 134, 104, 'url(#day)'),
      R(204, 130, 134, 46, '#d9a05a'),
      E(236, 166, 8, 8, '#222'),
      E(278, 166, 8, 8, '#222'),
      P('M236 160q6-10 18-8l10-10h16l4 18-10 6h-28z', '#22a0a0'),
      L('M240 160l6-26M240 134h14', '#22a0a0', 4),
      R(268, 72, 6, 104, '#f8e6c0')
    ) +
    hotspot(
      'testbed',
      R(150, 240, 12, 146, '#8a5a2e'),
      R(162, 316, 260, 54, '#6b3a20'),
      P('M162 304q0-14 14-14h232q14 0 14 14v24H162z', '#fff'),
      E(206, 282, 38, 17, '#fff6e2'),
      S.f.asleep
        ? P('M240 300q10-50 60-46q80-8 122 40v30H240z', '#4aa3b5') +
            E(212, 264, 22, 24, '#e9b28a') +
            P('M188 262q0-28 26-26q24 2 20 18q-20-6-34 0z', '#4a2a1c') +
            L('M204 266q5 4 9 0M218 266q5 4 9 0', '#5a2a1a', 2.5) +
            L('M209 277q7 5 13 0', '#5a2020', 2.5) +
            `<g class="zz">${T(250, 226, 26, '#fff', 'z')}${T(276, 196, 36, '#fff', 'Z')}</g>`
        : P('M250 304q0-16 20-16h132q20 0 20 16v24H250z', '#4aa3b5'),
      R(416, 326, 12, 60, '#8a5a2e')
    ) +
    hotspot(
      'leaf',
      R(464, 306, 60, 74, '#f8e6c0'),
      R(456, 298, 76, 12, '#fff'),
      L('M494 284v14', '#b9882a', 3),
      ...[-75, -38, 0, 38, 75].map(a =>
        P('M494 286q-9-20 0-38q9 18 0 38z', '#ffc94d', `transform="rotate(${a} 494 286)"`)
      ),
      R(456, 240, 76, 58, '#dff5f5', 'opacity=".35"'),
      T(494, 344, 10, '#5a2a1a', 'GOLDEN'),
      T(494, 357, 10, '#5a2a1a', 'LEAF')
    ) +
    hotspot(
      'portrait',
      R(820, 60, 112, 142, '#ffc94d'),
      R(830, 70, 92, 122, '#8a5a3a'),
      P('M838 192q0-52 38-52t38 52z', '#f1ede0'),
      E(876, 120, 20, 23, '#d9a97f'),
      P('M856 108q0-28 20-28t20 28z', '#e8c67a'),
      E(876, 108, 38, 6, '#d9b05a'),
      L('M866 128q10-6 20 0', '#5a3a2a', 5)
    ) +
    hotspot('rao', `<g transform="translate(680 412)">${rao()}</g>`) +
    R(580, 290, 210, 136, '#8a4f2c') +
    R(568, 280, 234, 14, '#a8643c') +
    R(592, 302, 186, 110, '#6b3a20') +
    R(730, 262, 40, 18, '#fff') +
    T(750, 275, 9, '#333', 'Shhh') +
    (S.f.end === 4 ? `<g transform="translate(110 436)">${ingrid()}</g>` : '') +
    (S.f.asleep ? R(0, 0, 960, 480, '#0b2030', `opacity=".42" ${NOP}`) : ''),
};

export const things = {
  toOffice: { n: 'the way out', x: 80, look: 'Back to the whispering.', use: () => go('office', 830) },

  view2: {
    n: 'the window',
    x: 270,
    look: 'A nice yellow building, and a turquoise scooter. Ingrid has one just like it. Small world.',
    use: () => me("I waved at the scooter. I don't know why. It felt familiar."),
  },

  testbed: {
    n: 'a bed',
    x: 390,
    look: 'A bed. In an office. She must work very long hours.',
    use: () => me('No! Not in front of the boss. Think about cold water. Think about taxes.'),
  },

  leaf: {
    n: 'a golden leaf',
    x: 440,
    look: "'Employee of the Year.' There's a photo of... me? Asleep? It must be somebody who looks like me.",
    use: () => talk('rao', 'Do not touch the leaf.'),
  },

  portrait: {
    n: 'a portrait',
    x: 800,
    look: 'Professor Rao! The one from the park. He looks hungry here, too.',
    use: () => talk('rao', 'My grandfather. He founded this laboratory. Then he forgot where he had put it.'),
  },

  rao: {
    n: 'Director Rao',
    x: 560,
    look: 'Director Rao. Lab goggles on her forehead, and a stare that could iron a shirt.',
    use: askRao,
    on: { card: askRao },
  },
};
