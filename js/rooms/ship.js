// Inside the flying saucer.
import { moss, zab, zib } from '../art/people.js';
import { beam, stars } from '../art/scenery.js';
import { E, L, NOP, P, R, T, hotspot, placeAt } from '../art/shapes.js';
import { fx } from '../engine/audio.js';
import { choose, me, talk } from '../engine/dialogue.js';
import { drop, take } from '../engine/inventory.js';
import { draw, go } from '../engine/stage.js';
import { S } from '../engine/state.js';
import { askZab, askZib, payday } from '../story/chapter6.js';

export const art = {
  back: () =>
    R(0, 0, 960, 480, '#25305c') +
    P('M0 0H960V90Q480-10 0 90z', '#1a2348') +
    L('M150 42V372M300 22V372M660 22V372M800 42V372', '#303d72', 5) +
    P('M0 372Q480 340 960 372V480H0z', '#3a4470') +
    P('M0 372Q480 340 960 372V384Q480 352 0 384z', '#566399') +
    L('M0 430Q480 400 960 430', '#313a63', 4) +
    Array.from({ length: 9 }, (_, i) =>
      E(50 + i * 108, 68 - Math.abs(4 - i) ** 2 * -2, 9, 6, i % 2 ? '#ffc94d' : '#7ff0e2')
    ).join('') +
    hotspot(
      'map',
      P('M40 372l16-90h170l16 90z', '#48558c'),
      R(48, 130, 186, 140, '#59679f', 'rx="18"'),
      R(60, 142, 162, 116, '#0c1230', 'rx="12"'),
      L(
        'M82 222Q120 150 196 178Q214 200 150 226Q116 236 110 208Q116 188 156 196',
        '#7a5fc0',
        7,
        'opacity=".7"'
      ),
      E(141, 203, 9, 7, '#ffe9a6'),
      ...[
        [84, 168],
        [120, 160],
        [204, 158],
        [202, 236],
        [88, 240],
      ].map(([x, y]) => L(`M${x - 5} ${y - 5}l10 10M${x + 5} ${y - 5}l-10 10`, '#ff7a6a', 3)),
      E(172, 222, 5, 5, '#7ff0e2'),
      ...[0, 1, 2, 3].map(i => E(84 + i * 38, 306, 11, 7, ['#ff7a9c', '#ffc94d', '#7ff0e2', '#b8ff8a'][i])),
      L('M78 336h126', '#303d72', 8)
    ) +
    hotspot(
      'earth',
      E(470, 126, 92, 78, '#59679f'),
      E(470, 126, 80, 66, '#0a0f2a'),
      `<svg x="390" y="60" width="160" height="132" viewBox="200 20 160 132" ${NOP}>${stars(150, 200)}</svg>`,
      E(478, 138, 42, 42, '#3f8fd0'),
      P(
        'M450 118q14-14 28-6q-2 14 8 20q-10 18-22 12q-16-10-14-26zM492 138q14-8 24 2q-2 20-16 28q-12-12-8-30z',
        '#5fae62'
      ),
      L('M446 152q16 8 34 2M478 108q12-2 20 6', '#fff', 5, 'opacity=".8"')
    ) +
    hotspot(
      'lost',
      R(384, 236, 172, 84, '#1a2348', 'rx="8"'),
      R(376, 314, 188, 10, '#7482bd', 'rx="4"'),
      R(376, 270, 188, 8, '#7482bd', 'rx="4"'),
      ...[0, 1, 2, 3, 4].map(i =>
        P(
          `M${394 + i * 26} 242h10v14l8 5q3 6-4 6h-8q-6-1-6-8z`,
          ['#7ff0e2', '#ff8ab0', '#ffc94d', '#b8ff8a', '#fff'][i]
        )
      ),
      P('M520 270l6-24h18l6 24z', '#db3948'),
      E(414, 303, 17, 11, '#8fd8ea') + E(414, 300, 12, 6, '#c9f0f8'),
      E(452, 306, 15, 8, '#ff8ab0'),
      L('M482 312l20-34M492 312l14-32', '#a9554d', 4),
      S.f.pencil ? '' : L('M516 312l24-32', '#ffc94d', 6) + L('M540 280l2-3', '#231f2f', 4)
    ) +
    hotspot('zib', placeAt(330, zib, 426)) +
    hotspot(
      'meter',
      R(682, 250, 84, 122, '#48558c', 'rx="8"'),
      R(674, 158, 100, 100, '#59679f', 'rx="14"'),
      P('M684 228a40 40 0 0 1 80 0z', '#f4fffa'),
      P('M747 198a40 40 0 0 1 17 30h-14z', '#db3948'),
      T(695, 226, 9, '#343041', '1') + T(724, 204, 9, '#343041', '5') + T(752, 222, 9, '#fff', '10'),
      L(S.f.paid ? 'M724 228L770 236' : 'M724 228L694 212', '#231f2f', 4),
      E(724, 228, 6, 6, '#231f2f'),
      T(788, 244, 15, '#ff7a6a', '11'),
      P('M700 284h48l-6 22h-36z', '#1a2348'),
      L('M700 330h48M700 344h48', '#303d72', 5)
    ) +
    hotspot('zab', placeAt(600, zab, 426)) +
    (S.f.free ? hotspot('moss', placeAt(470, moss, 420)) : '') +
    hotspot(
      'toBeam',
      P('M792 40h136l-14 26H806z', '#7482bd'),
      beam(860, 64, 396, 26),
      E(860, 400, 84, 20, '#7482bd'),
      E(860, 396, 68, 14, '#eaffb0')
    ),
};

const places = () => [
  ["Moss's place", 'moss', 800],
  ...(S.f.jail ? [['The police station', 'station', 110]] : []),
];

export const things = {
  zib: {
    n: 'Zib',
    x: 420,
    look: 'Zib, the commander. Two antennas, four buttons and no patience.',
    use: askZib,
    on: {
      leaf: () => talk('zib', 'GIVE IT TO ZAB! I ONLY DO THE SHOUTING.'),
      hug: payday,
    },
  },

  zab: {
    n: 'Zab',
    x: 520,
    look: 'Zab, the scientist. The third eye is the friendly one.',
    use: askZab,
    on: {
      leaf: async () => {
        drop('leaf');
        S.f.leaf = true;
        fx('sad');
        draw();
        await talk(
          'zab',
          'Two. On our planet, this is a salad.',
          'zib',
          'A SMALL SALAD!',
          'me',
          "Don't tell Gerald."
        );
      },
      oregano: () => talk('zab', 'Zero. But now I want something called pizza.'),
      fake: () => talk('zab', "'Definitely not oregano.' Then why is my machine laughing?"),
      pencil: () => talk('zab', 'Keep it. We have eleven million.'),
      hug: payday,
    },
  },

  map: {
    n: 'a map of the galaxy',
    x: 150,
    look: "'Mars: dust. Venus: headache. Pluto: closed.' Every planet has a red cross and a one-star review.",
    use: () => talk('zib', 'DO NOT TOUCH! You almost ordered a moon.'),
  },

  earth: {
    n: 'the Earth',
    x: 470,
    look: "Home. From up here you can't see the rent, and you can hardly hear Kevin.",
    use: () => me('I waved. Somewhere down there, Madame Colette waved back. I know she did.'),
  },

  lost: {
    n: 'a shelf of lost things',
    x: 490,
    look: "Single socks, pencils, umbrellas, and lids without boxes. Everything the world ever lost. It's all HERE.",
    use: async () => {
      if (S.f.pencil) return me("I'll leave the socks. I'd never find the other ones.");
      S.f.pencil = true;
      take('pencil');
      draw();
      await me("A pencil! With my teeth marks on it. I'm taking you home, little one.");
    },
  },

  meter: {
    n: "Zab's machine",
    x: 700,
    look: () =>
      me(
        S.f.paid
          ? 'Eleven. The needle will never be the same.'
          : 'A dial from one to ten. Somebody has added an eleven next to it, by hand, with hope.'
      ),
    use: () => talk('zab', 'It only works with weed. I tried it on myself once. I am a three.'),
    on: { hug: payday, leaf: () => things.zab.on.leaf(), oregano: () => things.zab.on.oregano() },
  },

  toBeam: {
    n: 'the light',
    x: 790,
    look: 'A beam of green light, going down. Forty kilometres, and no handrail.',
    use: async () => {
      if (!S.f.guy) return me("I don't even know where I'm going yet. I should talk to Zib first.");
      const to = places();
      const k = await choose([...to.map(p => p[0]), 'Stay here'], 'Where should the light put you down?');
      if (to[k]) go(to[k][1], to[k][2], 'beam');
    },
  },
};
