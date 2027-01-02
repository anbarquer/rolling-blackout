// The roof.
import { cat, dog, kevin } from '../art/animals.js';
import { colette, dani, ingrid, naomi, yusuf } from '../art/people.js';
import { ball, beam, scatter, stars, ufo } from '../art/scenery.js';
import { E, L, NOP, P, R, T, hotspot, placeAt } from '../art/shapes.js';
import { fx } from '../engine/audio.js';
import { me, talk } from '../engine/dialogue.js';
import { drop, take } from '../engine/inventory.js';
import { draw, go } from '../engine/stage.js';
import { S, in6 } from '../engine/state.js';
import { together } from '../story/chapter5.js';

const lit = () => S.f.lit || in6(); // the power is back

// The city behind the roof: left edge, width, top.
const TOWERS = [
  [0, 70, 210],
  [70, 60, 120],
  [130, 80, 190],
  [210, 70, 96],
  [280, 60, 180],
  [340, 80, 140],
  [420, 50, 200],
  [470, 60, 84],
  [530, 90, 160],
  [620, 60, 104],
  [680, 70, 170],
  [750, 80, 90],
  [830, 60, 150],
  [890, 70, 116],
];
// Every window, as one path for each kind: yellow, white and never lit.
const WINDOWS = ['', '', ''];
for (const [x, w, top] of TOWERS)
  for (let y = top + 14; y < 310; y += 22)
    for (let wx = x + 10; wx < x + w - 12; wx += 17) {
      const r = scatter(wx * 7 + y);
      WINDOWS[r < 0.5 ? 0 : r < 0.68 ? 1 : 2] += `M${wx} ${y}h9v12h-9z`;
    }

export const art = {
  back: () =>
    R(0, 0, 960, 480, '#0b1236') +
    P('M0 300Q480-120 960 170V60Q480-180 0 190z', '#3a4a8a', 'opacity=".35"') +
    stars(190, 330) +
    (S.f.ball && S.f.fire
      ? '<g class="spots">' +
        Array.from({ length: 46 }, (_, i) =>
          E(
            (scatter(i + 900) * 960) | 0,
            (30 + scatter(i + 1300) * 350) | 0,
            7,
            5,
            ['#ffe9a6', '#ffb0c8', '#a6ffe9'][i % 3],
            'opacity=".5"'
          )
        ).join('') +
        '</g>'
      : '') +
    hotspot(
      'view3',
      ...TOWERS.map(([x, w, top], i) => R(x, top, w, 372 - top, i % 2 ? '#2b3874' : '#354487')),
      P(WINDOWS[0], lit() ? '#ffd27a' : '#18204c'),
      P(WINDOWS[1], lit() ? '#fff3c4' : '#18204c'),
      P(WINDOWS[2], '#18204c') // nobody home, even with the power back
    ) +
    (S.f.ufo ? `<g class="ufo ${S.f.ufo}" ${NOP}>${ufo(390, 66)}</g>` : '') +
    R(0, 330, 960, 50, '#5c394b') +
    R(0, 322, 960, 12, '#7b5164') +
    P('M0 380H960V480H0z', '#45303f') +
    L('M0 420H960M0 454H960', '#38263a', 3) +
    hotspot(
      'toLanding3',
      R(8, 150, 120, 232, '#6b4558'),
      R(0, 138, 136, 16, '#8b5f73'),
      R(22, 172, 80, 210, '#1c1226'),
      L('M34 372l56-60M34 340l40-44', '#c9a24e', 5)
    ) +
    hotspot(
      'winch',
      R(142, 300, 84, 84, '#656077', 'rx="5"'),
      E(184, 338, 28, 28, '#453e5b'),
      E(184, 338, 16, 16, '#8f9a9e'),
      R(179, 333, 10, 10, '#27203b'),
      L('M184 300V236H136', '#aab4b8', 4),
      S.f.winch ? L('M184 338l30-26h16', '#d9a05a', 7) : ''
    ) +
    hotspot(
      'onofre',
      L('M246 300L352 396M262 396L330 322M352 396l20-20', '#c98a5a', 7),
      P('M244 300l96 78 34-4-6 16-36 4-96-78z', '#d9402f'),
      P('M252 296q12-16 26-4l46 44-16 24-52-42z', '#7a5aa0'),
      P('M308 350l16-18 56 34 2 22-16-2z', '#a9c4de'),
      P('M374 364l18-8 4 26-14 6z', '#b5533f'),
      L('M306 340l-4 14', '#ffc94d', 3) + E(301, 357, 4, 5, '#ffc94d'), // the keys to everything
      S.f.crank
        ? P('M226 284q4-18 24-14l20 14-12 24-26-8z', '#3fa7a0')
        : L('M226 302h22v-16h20', '#d9a05a', 8),
      E(250, 272, 22, 24, '#d99f78'),
      P('M229 270q-4-22 10-24q-6 8-4 24zM270 264q2-10-6-16q12 2 11 20z', '#d8d2cc'),
      P('M240 284q6-7 12-2q7-4 11 3q-6 4-11 1q-6 4-12-2z', '#d8d2cc'),
      L('M242 274q5 4 9 0M256 276q5 4 9 0', '#5b2539', 2.5),
      `<g class="zz">${T(222, 236, 22, '#fff', 'z')}${T(206, 212, 30, '#fff', 'Z')}</g>`
    ) +
    L('M410 380V112M930 380V112M410 118Q670 150 930 118', '#c9a24e', 5) +
    hotspot(
      'wire',
      R(560, 112, 80, 70, 'transparent'),
      L('M600 134v14', '#c9a24e', 4),
      S.f.ball ? ball(600, 180, 0.9) : L('M600 148q12 10 0 16q-9 0-8-8', '#c9d0d2', 4)
    ) +
    (S.f.beam ? `<g class="ray" ${NOP}>${beam(390, 88, 446)}</g>` : '') +
    (S.f.ball && S.f.fire ? E(600, 180, 110, 90, 'url(#glow)', NOP) : '') +
    (S.f.coletteUp ? hotspot('colette', placeAt(480, colette)) + hotspot('cat', cat(480, 452, 0.8)) : '') +
    (S.f.ingridUp
      ? hotspot('ingrid', placeAt(572, ingrid)) +
        hotspot('parrot', `<g transform="translate(0 0)">${kevin(918, 440)}</g>`)
      : '') +
    (S.f.naomiUp ? hotspot('naomi', placeAt(662, naomi)) + hotspot('dog', dog(600, 450)) : '') +
    (S.f.yusufUp ? hotspot('yusuf', placeAt(765, yusuf, 404)) : '') +
    (S.f.fire ? E(765, 300, 150, 120, 'url(#glow)', NOP) : '') +
    hotspot(
      'bbq',
      L('M738 348l-14 72M792 348l14 72M765 352v62', '#281f3f', 6),
      S.f.fire
        ? P(
            'M732 322q8-40 20-22q4-44 18-16q10-30 14 4q12-4 12 34z',
            '#ff8a2a',
            'class="fl" style="transform-origin:765px 322px"'
          ) +
            P(
              'M748 322q6-24 14-12q6-22 12 0q8-4 6 12z',
              '#ffe06b',
              'class="fl" style="transform-origin:765px 322px"'
            )
        : '',
      P('M718 318h94q-4 38-47 38t-47-38z', '#362e4f'),
      R(712, 312, 106, 9, '#6a5a72', 'rx="4"'),
      S.f.coal && !S.f.fire ? P('M742 312l6-14h36l4 14z', '#e8d5ae') : '',
      S.f.yusufUp
        ? L('M706 268H824M714 268v44M816 268v44', '#aab4b8', 5) +
            P('M730 252h70l-8 32h-54z', '#8a4a24') +
            L('M736 262h58M738 274h54', '#ca783c', 4)
        : ''
    ) +
    (S.f.daniUp ? hotspot('dani', placeAt(862, dani, 426)) : '') +
    (S.f.haze
      ? R(0, 0, 960, 480, '#9fe0a0', `opacity=".22" ${NOP}`) +
        [0, 1, 2, 3, 4, 5]
          .map(i => E(90 + i * 160, 110 + ((i * 67) % 120), 120, 34, '#e6ffe0', `opacity=".25" ${NOP}`))
          .join('')
      : ''),
};

export const things = {
  toLanding3: { n: 'the way down', x: 70, look: 'Back down into the dark.', use: () => go('landing', 372) },

  winch: {
    n: 'the lift winch',
    x: 230,
    look: () =>
      me(
        S.f.winch
          ? 'It did its job. That makes one of us.'
          : 'The winch for the lift! It has a square hole, where a handle should be.'
      ),
    use: () =>
      me(
        S.f.winch ? 'Nobody else to rescue. Leave it.' : "I can't turn it with my fingers. I need the handle."
      ),
    on: {
      crank: async () => {
        drop('crank');
        S.f.winch = S.f.ingridUp = true;
        fx('train');
        draw();
        await talk(
          'me',
          'Heave... and heave... and HEAVE...',
          'parrot',
          'THE SKY! IT IS BIGGER THAN I REMEMBER!',
          'ingrid',
          'You did it! You wound us up by hand!',
          'me',
          "You've been winding me up for years."
        );
        await together();
      },
    },
  },

  onofre: {
    n: 'Onofre, the landlord',
    x: 400,
    look: "Onofre, our landlord, asleep in a deckchair. He calls it 'maintenance'.",
    use: () =>
      me(
        S.f.crank
          ? "He's smiling. I've only ever seen him do that on rent day."
          : "His pillow is the handle for the lift. If I just pull it out, he'll wake up and put the rent up."
      ),
    on: {
      cushion: async () => {
        drop('cushion');
        S.f.crank = true;
        take('crank');
        draw();
        await talk(
          'me',
          'Slowly... slowly... and swap.',
          'onofre',
          'Zzz. Five stars. Zzz.',
          'me',
          'Second time this week. I should put it on my CV.'
        );
      },
    },
  },

  view3: {
    n: 'the city',
    x: 470,
    look: () =>
      me(
        lit()
          ? 'Lights, everywhere. What a shame.'
          : 'The whole city, dark. It looks like it finally got some sleep.'
      ),
    use: () => me("I waved. In the dark, maybe somebody waved back. I'm counting it."),
  },

  wire: {
    n: () => (S.f.ball ? 'the disco ball' : 'a washing line'),
    x: 560,
    look: () =>
      me(
        S.f.ball
          ? S.f.fire
            ? "Little lights on every wall for three streets. It's perfect."
            : "It's up. But with no light, it's just a ball having a rest."
          : 'A washing line, with a good strong hook in the middle.'
      ),
    use: () =>
      me(
        S.f.ball
          ? "Leave it. It's finally doing what it was born to do."
          : 'It could hold something. Something round and ridiculous.'
      ),
    on: {
      disco: async () => {
        drop('disco');
        S.f.ball = true;
        fx('ding');
        draw();
        await me(
          S.f.fire
            ? "And... look at that. It's throwing firelight over the whole street."
            : "It's up. Now it needs some light to play with."
        );
        await together();
      },
    },
  },

  bbq: {
    n: 'an old barbecue',
    x: 690,
    look: () =>
      me(
        S.f.fire
          ? 'Real fire. I made that. Me.'
          : S.f.coal
          ? 'Charcoal and a pizza box. Now it needs a flame.'
          : 'A barbecue, still full of charcoal from some lost summer.'
      ),
    use: () =>
      me(
        S.f.fire
          ? "Hot. Ow. Yes. That's how fire works."
          : S.f.coal
          ? "It's ready. All it needs is a light."
          : "Charcoal won't light by itself. I need something that burns easily, and a flame."
      ),
    on: {
      box: async () => {
        drop('box');
        S.f.coal = true;
        fx('rustle');
        draw();
        await me('In goes the pizza box. Goodbye, old friend. You fed us twice.');
      },
      lighter: async () => {
        if (!S.f.coal)
          return me('The charcoal just looks at the flame. It needs something that burns easily under it.');
        drop('lighter');
        S.f.fire = true;
        fx('flick');
        draw();
        await me(
          'Whoosh! ...I still have most of my eyebrows.',
          "I'll give the lighter back to Madame Colette. This time I really will. Now, who do I know with forty kilos of meat?"
        );
        await together();
      },
    },
  },
};
