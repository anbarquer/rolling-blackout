// Planet Kebab.
import { dog } from '../art/animals.js';
import { dani, naomi, yusuf } from '../art/people.js';
import { gloom, microphone } from '../art/scenery.js';
import { E, L, P, R, T, hotspot } from '../art/shapes.js';
import { fx } from '../engine/audio.js';
import { me, talk } from '../engine/dialogue.js';
import { drop } from '../engine/inventory.js';
import { draw, go } from '../engine/stage.js';
import { S, in5 } from '../engine/state.js';
import { sing } from '../story/chapter2.js';

export const art = {
  back: () =>
    R(0, 0, 960, 480, '#f2c14e') +
    R(0, 214, 960, 160, '#f8ecd0') +
    L(
      Array.from({ length: 25 }, (_, i) => `M${i * 40} 214V374`).join('') + 'M0 254H960M0 294H960M0 334H960',
      '#e3d2a8',
      3
    ) +
    R(0, 206, 960, 10, '#ab2b50') +
    P('M0 372H960V480H0z', '#7c284d') +
    Array.from({ length: 12 }, (_, i) =>
      P(`M${i * 80} 372h40l-${20 - i} 54h-44zM${i * 80 + 18 + i * 2} 426h44l-${20 - i} 54h-48z`, '#a54354')
    ).join('') +
    hotspot(
      'toStreet2',
      R(12, 84, 116, 292, '#5e1036'),
      R(22, 94, 96, 282, '#184357'),
      E(70, 150, 24, 24, '#fff3c4', 'opacity=".5"'),
      R(22, 250, 96, 8, '#5e1036')
    ) +
    hotspot(
      'menu',
      R(560, 36, 370, 96, '#2c101e', 'rx="6"'),
      T(745, 66, 22, '#ffc94d', 'Kebab 5.50'),
      T(745, 92, 18, '#f8e6c0', 'Kebab, sad 5.50'),
      T(745, 117, 18, '#f8e6c0', 'Salad (it is a kebab) 5.50')
    ) +
    (S.f.yusufUp ? '' : hotspot('yusuf', `<g transform="translate(730 412)">${yusuf()}</g>`)) +
    hotspot(
      'spit',
      R(836, 160, 96, 122, '#656077', 'rx="4"'),
      R(844, 168, 80, 106, in5() ? '#312947' : '#ff9a3d'),
      S.f.yusufUp
        ? ''
        : P('M852 178h64l-14 88h-36z', '#8a4a24') +
            L('M858 194q24 8 52 0M861 214q24 8 46 0M865 234q18 8 38 0M869 252q16 6 30 0', '#ca783c', 5),
      L('M884 164v110', '#ddd', 4)
    ) +
    R(560, 282, 400, 142, '#c72d4a') + // covers Yusuf's shadow too
    R(550, 272, 410, 16, '#fff0cf') +
    [0, 1, 2, 3, 4].map(i => P(`M${580 + i * 80} 300h50l-10 96h-30z`, '#db4f49')).join('') +
    hotspot(
      'sauces',
      ...[
        ['#db3948', 0],
        ['#f6ead0', 1],
        ['#7fb04f', 2],
      ].map(([c, i]) => P(`M${566 + i * 22} 272v-30l6-8v-10h4v10l6 8v30z`, c))
    ) +
    P('M330 390h170l14 14H316z', '#4a162c') +
    hotspot(
      'machine',
      R(350, 250, 96, 140, '#0d5a64', 'rx="8"'),
      R(360, 262, 76, 50, S.f.tokenOn && !in5() ? '#7ff0e2' : '#113243'),
      T(
        398,
        293,
        15,
        S.f.tokenOn && !in5() ? '#0d5a64' : '#5e9a99',
        S.f.tokenOn && !in5() ? 'READY' : in5() ? '' : '1 TOKEN'
      ),
      R(380, 326, 36, 7, '#113243'),
      E(398, 358, 22, 20, '#113243'),
      E(398, 358, 9, 9, '#207d7e'),
      L('M472 392V262', '#343041', 5),
      L('M458 392h28', '#343041', 6),
      E(472, 260, 5, 5, '#77767d'),
      S.f.micOn ? microphone(479, 274, -28) : ''
    ) +
    (S.f.crowd && !S.f.naomiUp
      ? hotspot('naomi', `<g transform="translate(250 424)">${naomi()}</g>`) +
        (S.f.dog ? '' : hotspot('dog', dog(170, 430)))
      : hotspot(
          'table2',
          R(196, 318, 110, 10, '#ab2b50', 'rx="4"'),
          L('M251 328v62M226 392h50', '#5e1036', 7),
          R(236, 296, 30, 22, '#f8ecd0'),
          T(251, 312, 10, '#ab2b50', 'napkins')
        )) +
    (S.f.end === 2 ? `<g transform="translate(350 440)">${dani()}</g>` : ''),
  front: () => gloom(),
};

export const things = {
  toStreet2: {
    n: 'the street',
    x: 80,
    look: 'Outside: cold, dark, and free of kebabs.',
    use: () => go('street', 850),
  },

  menu: {
    n: 'the menu',
    x: 620,
    look: 'Everything costs 5.50, including the salad. Which is a kebab.',
    use: () => me("I'm not here to read. I'm here to eat."),
  },

  spit: {
    n: 'the kebab spit',
    x: 840,
    look: 'It turns. I turn my head with it. We are one.',
    use: () => talk('yusuf', 'Hands.', 'me', 'Sorry.'),
  },

  sauces: {
    n: 'the sauces',
    x: 560,
    look: 'Red, white and green. Hot, garlic, and nobody knows.',
    use: () => me("Sauce without a kebab is just soup. I'm not there yet."),
  },

  table2: {
    n: 'an empty table',
    x: 290,
    look: 'A table for an audience. It has no audience.',
    use: () => me("If I sit down I'll only smell it harder."),
  },

  machine: {
    n: 'the karaoke machine',
    x: 520,
    look: "A Singmaster 2000. Mine's the 3000. I try not to be smug.",
    use: sing,
    on: {
      mic: async () => {
        drop('mic');
        S.f.micOn = true;
        fx('click');
        draw();
        await me("It fits! One, two. One, two. That's as far as I can count today.");
      },
      token: async () => {
        drop('token');
        S.f.tokenOn = true;
        fx('coin');
        draw();
        await me("Clunk. 'READY', it says. That makes one of us.");
      },
    },
  },
};
