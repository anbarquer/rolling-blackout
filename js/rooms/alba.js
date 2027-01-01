// Alba's flat.
import { bird } from '../art/animals.js';
import { alba } from '../art/people.js';
import { E, L, NOP, P, R, T, door, hotspot } from '../art/shapes.js';
import { me, talk } from '../engine/dialogue.js';
import { take } from '../engine/inventory.js';
import { draw, go } from '../engine/stage.js';
import { S } from '../engine/state.js';
import { playRecord } from '../story/chapter3.js';

export const art = {
  back: () =>
    R(0, 0, 960, 480, S.f.morning ? '#4f8fa3' : '#2a5268') +
    R(0, 0, 960, 26, '#1d3d50') +
    P('M0 372H960V480H0z', '#a8643c') +
    L('M0 404H960M0 440H960', '#8d4f2c', 3) +
    E(470, 436, 330, 34, '#e8b04a') +
    E(470, 436, 280, 25, '#f2c56c') +
    R(0, 362, 960, 12, '#1d3d50') +
    door('toPorch2', 24, '#d9a05a', '#8a5a2e') +
    hotspot(
      'photo',
      R(176, 84, 104, 92, '#f2c56c'),
      R(184, 92, 88, 76, '#7fc4c9'),
      E(212, 132, 12, 14, '#e9b28a'),
      P('M196 168q0-22 16-22t16 22z', '#c4492f'),
      P('M200 128q0-14 12-14t12 14z', '#4a2a1c'),
      E(242, 132, 12, 14, '#dfa27c'),
      P('M226 168q0-22 16-22t16 22z', '#e8705a'),
      P('M229 142q-4-30 13-30t13 30l-4-14h-18z', '#1d1a2b')
    ) +
    hotspot(
      'player',
      R(164, 292, 140, 84, '#6b3a20'),
      R(172, 300, 60, 68, '#8a4f2c'),
      R(236, 300, 60, 68, '#8a4f2c'),
      R(170, 270, 128, 24, '#c4391f', 'rx="4"'),
      E(222, 268, 42, 9, '#1b1420'),
      E(222, 267, 12, 3, S.f.record ? '#ffc94d' : '#555'),
      L('M284 262l-34 5', '#ddd', 4),
      P('M170 268v-46h128v46h-6v-40H176v40z', '#a02f1a'),
      S.f.record ? T(320, 238, 28, '#ffd873', '♪') + T(338, 206, 20, '#ffd873', '♫') : ''
    ) +
    R(400, 56, 140, 130, '#f8e6c0') +
    R(408, 64, 124, 114, S.f.morning ? '#ffdf9a' : '#12343f') +
    (S.f.morning ? E(470, 150, 26, 26, '#fff6d0') : E(500, 96, 14, 14, '#f6efcf')) +
    L('M470 64v114M408 120h124', '#f8e6c0', 5) +
    hotspot(
      'sofa2',
      P('M350 268q0-32 32-32h180q32 0 32 32v66H350z', '#d9533a'),
      R(328, 288, 38, 90, '#b93c26', 'rx="15"'),
      R(578, 288, 38, 90, '#b93c26', 'rx="15"'),
      R(362, 320, 220, 48, '#ec6a4c', 'rx="8"'),
      L('M472 244v76M472 324v40', '#b93c26', 4),
      S.f.blanket
        ? ''
        : P('M384 234h70v92q-10 8-18 0t-18 0t-18 0t-16 0z', '#f2c56c') +
            L('M384 256h70M384 280h70M384 304h70', '#2f7d74', 5)
    ) +
    hotspot(
      'parrot',
      L('M716 374V350M690 376h52', '#c9a24e', 7),
      S.f.cover
        ? '<g class="c" data-who="parrot">' +
            P('M664 226q52-60 104 0l10 126q-14 10-24 0t-22 0t-22 0t-22 0t-34 0z', '#f2c56c') +
            L('M664 250q52-14 106 0M662 290q54-12 112 0M660 328q56-10 116 0', '#2f7d74', 5) +
            '</g>'
        : bird
    ) +
    door('bedroomDoor', 812, '#e8b04a', '#a8743a') +
    (S.f.end === 3 && !S.f.morning
      ? R(812, 372, 100, 5, '#ffe9a6') +
        `<g ${NOP}>${L('M842 224l20-18 20 18', '#5a2a1a', 2)}${R(826, 224, 74, 30, '#fff', 'rx="3"')}${T(
          863,
          243,
          12,
          '#a93622',
          'SHHH'
        )}</g>`
      : '') +
    (S.f.end === 3 && !S.f.morning
      ? R(0, 0, 960, 480, '#071a26', `opacity=".6" ${NOP}`)
      : hotspot('alba', `<g transform="translate(${S.f.morning ? 640 : 560} 436)">${alba()}</g>`)),
  front: () =>
    S.f.morning
      ? E(550, 474, 90, 7, '#0005') +
        R(470, 404, 160, 12, '#8a5a2e', 'rx="5"') +
        L('M550 414v56M522 470h56', '#6b3a20', 8) +
        R(492, 384, 20, 20, '#fff', 'rx="3"') +
        R(590, 384, 20, 20, '#fff', 'rx="3"') +
        P('M528 390h46q-4 16-14 16h-18q-10 0-14-16z', '#4aa3b5') +
        E(551, 391, 20, 4, '#f8e6c0') +
        E(553, 391, 2.5, 1.5, '#6b3a20')
      : '',
};

export const things = {
  toPorch2: { n: 'the way out', x: 80, look: "The way out. I'd rather stay.", use: () => go('porch', 480) },

  photo: {
    n: 'a photo',
    x: 240,
    look: "The two of us, years ago. 'Los Boleros de Dolores, live.' Our first concert.",
    use: () => me('She kept it on the wall. Oh. I have something in both eyes.'),
  },

  player: {
    n: 'the record player',
    x: 250,
    look: () =>
      me(
        S.f.record
          ? 'Los Boleros de Dolores. Still the best slow song ever written.'
          : 'A record player and three records. One of them must be the right one.'
      ),
    use: playRecord,
  },

  sofa2: {
    n: 'her sofa',
    x: 400,
    look: () => me(S.f.blanket ? 'A sofa nobody has died on. Luxury.' : 'A real sofa, with a blanket on it.'),
    use: async () => {
      if (S.f.blanket) return me("If I sit down, I'll fall asleep. Not tonight.");
      S.f.blanket = true;
      take('blanket');
      draw();
      await me("I'll borrow the blanket. I have a plan. It involves a bird.");
    },
  },

  bedroomDoor: {
    n: 'the bedroom door',
    x: 850,
    look: 'The bedroom. One thing at a time.',
    use: () => talk('alba', 'Slow down, nightingale. Talk to me first.'),
  },
};
