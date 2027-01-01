// Director Rao's office.
import { ingrid, rao } from '../art/people.js';
import { E, L, NOP, P, R, T, door, hotspot } from '../art/shapes.js';
import { me, talk } from '../engine/dialogue.js';
import { go } from '../engine/stage.js';
import { S } from '../engine/state.js';
import { askRao, testBatch } from '../story/chapter4.js';

export const art = {
  back: () =>
    R(0, 0, 960, 480, '#2f5a66') +
    R(0, 0, 960, 26, '#1f434d') +
    P('M0 372H960V480H0z', '#7c384e') +
    L('M0 404H960M0 440H960', '#662d42', 3) +
    E(520, 440, 340, 30, '#c95575') +
    E(520, 440, 290, 22, '#d9758a') +
    R(0, 362, 960, 12, '#1f434d') +
    door('toOffice', 24, '#5a2841', '#3d1a2c') +
    hotspot(
      'view2',
      R(196, 64, 150, 120, '#f8e6c0'),
      R(204, 72, 134, 104, 'url(#day)'),
      R(204, 130, 134, 46, '#d9a05a'),
      E(236, 166, 8, 8, '#231f2f'),
      E(278, 166, 8, 8, '#231f2f'),
      P('M236 160q6-10 18-8l10-10h16l4 18-10 6h-28z', '#1ea0a2'),
      L('M240 160l6-26M240 134h14', '#1ea0a2', 4),
      R(268, 72, 6, 104, '#f8e6c0')
    ) +
    hotspot(
      'crate',
      S.f.opened
        ? P('M150 306l-26-34h276l28 34z', '#ae784d') + P('M150 306h278l-10 12H160z', '#5f323f')
        : P('M150 306l12-14h254l12 14z', '#dbb27c'),
      R(150, 306, 278, 80, '#c99a62'),
      R(150, 306, 278, 6, '#ae784d'),
      R(402, 306, 26, 80, '#b6874f'),
      R(170, 324, 216, 44, '#db3948', 'rx="3"'),
      R(174, 328, 208, 36, '#c99a62', 'rx="2"'),
      T(278, 355, 25, '#db3948', 'TOP SECRET')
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
      T(494, 344, 10, '#5b2539', 'GOLDEN'),
      T(494, 357, 10, '#5b2539', 'LEAF')
    ) +
    hotspot(
      'portrait',
      R(820, 60, 112, 142, '#ffc94d'),
      R(830, 70, 92, 122, '#915351'),
      P('M838 192q0-52 38-52t38 52z', '#f1ede0'),
      E(876, 120, 20, 23, '#d9a97f'),
      P('M856 108q0-28 20-28t20 28z', '#e8c67a'),
      E(876, 108, 38, 6, '#d9b05a'),
      L('M866 128q10-6 20 0', '#5c3542', 5)
    ) +
    hotspot('rao', `<g transform="translate(680 412)">${rao()}</g>`) +
    R(580, 290, 210, 136, '#90464e') +
    R(568, 280, 234, 14, '#ae5e4f') +
    R(592, 302, 186, 110, '#6e3247') +
    R(730, 262, 40, 18, '#fff') +
    T(750, 275, 9, '#343041', 'Shhh') +
    (S.f.guest
      ? `<g transform="translate(110 436)" ${NOP} opacity=${S.f.fading ? 0.4 : 1}>${ingrid()}</g>`
      : '') +
    (S.f.asleep // you and Ingrid have just vanished
      ? [110, S.x]
          .map(
            x =>
              E(x, 330, 46, 40, '#f8f4ff', 'opacity=".8"') +
              E(x - 34, 372, 34, 28, '#e4dcf4', 'opacity=".8"') +
              E(x + 34, 364, 36, 32, '#e4dcf4', 'opacity=".8"') +
              E(x + 8, 276, 26, 24, '#e4dcf4', 'opacity=".6"')
          )
          .join('')
      : ''),
};

export const things = {
  toOffice: { n: 'the way out', x: 80, look: 'Back to the whispering.', use: () => go('office', 830) },

  view2: {
    n: 'the window',
    x: 270,
    look: 'A nice yellow building, and a turquoise scooter. Ingrid has one just like it. Small world.',
    use: () => me("I waved at the scooter. I don't know why. It felt familiar."),
  },

  crate: {
    n: 'a long box',
    x: 440,
    look: "A cardboard box, as long as a sofa. 'TOP SECRET', in letters you could read from the metro.",
    use: () =>
      S.f.tester
        ? testBatch()
        : talk(
            'rao',
            'Do not touch the box. It is top secret.',
            'me',
            'It says so. In huge letters.',
            'rao',
            'Exactly. So that nobody looks.'
          ),
  },

  leaf: {
    n: 'a golden leaf',
    x: 440,
    look: "'Employee of the Year.' There's a photo of... me? Red eyes, big smile. It must be somebody who looks like me.",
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
