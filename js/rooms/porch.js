// Ingrid's front door.
import { moon, sun } from '../art/scenery.js';
import { E, L, P, R, T, hotspot } from '../art/shapes.js';
import { me } from '../engine/dialogue.js';
import { go } from '../engine/stage.js';
import { S, in4 } from '../engine/state.js';
import { buzz } from '../story/chapter3.js';

export const art = {
  back: () =>
    R(0, 0, 960, 480, in4() ? 'url(#day)' : 'url(#night)') +
    (in4() ? sun(60, 70) : moon(110, 64)) +
    R(150, 0, 810, 392, '#d9a05a') +
    R(150, 0, 12, 392, '#b97c43') +
    L('M162 196H960M162 206H960', '#b97c43', 4) +
    [200, 420, 620]
      .map(
        x =>
          R(x, 40, 90, 120, '#8a5a2e') +
          R(x + 8, 48, 74, 104, '#244254') +
          L(`M${x + 45} 48v104M${x + 8} 98h74`, '#8a5a2e', 4)
      )
      .join('') +
    hotspot(
      'window2',
      R(790, 40, 120, 120, '#8a5a2e'),
      R(798, 48, 104, 104, '#ffd978'),
      P('M798 48h34q-4 60-30 104h-4zM902 48h-34q4 60 30 104h4z', '#e8705a'),
      P('M836 152q-6-40 14-46q22 6 14 46z', '#1f1537', 'opacity=".75"'),
      R(782, 160, 136, 10, '#8a5a2e')
    ) +
    hotspot(
      'toIngrid',
      P('M410 392V260q0-54 70-54t70 54V392z', '#6b2a44'),
      P('M422 392V262q0-44 58-44t58 44V392z', '#aa3d52'),
      L('M480 218V392', '#6b2a44', 4),
      R(434, 270, 34, 100, '#8e3250', 'rx="4"'),
      R(492, 270, 34, 100, '#8e3250', 'rx="4"'),
      E(472, 312, 5, 5, '#ffc94d'),
      E(488, 312, 5, 5, '#ffc94d'),
      T(480, 248, 24, '#f8e6c0', '12')
    ) +
    hotspot(
      'buzzer',
      R(584, 226, 66, 104, '#c9d0d2', 'rx="5"'),
      R(592, 234, 50, 22, '#656077'),
      L('M598 240h38M598 245h38M598 250h38', '#443c5d', 2),
      ...[0, 1, 2].map(i => R(592, 264 + i * 20, 32, 14, '#fff') + E(636, 271 + i * 20, 5, 5, '#db3948')),
      T(608, 275, 9, '#343041', 'Novak'),
      E(608, 291, 4, 3, '#b2683f'),
      T(608, 315, 8, '#343041', 'LAB')
    ) +
    hotspot(
      'flowers',
      P('M210 340h150l-12 52H222z', '#8e3250'),
      R(202, 330, 166, 14, '#aa3d52'),
      L('M230 330v-30M262 330v-44M294 330v-32M326 330v-42M350 330v-24', '#4f8a4a', 5),
      ...[
        [230, 296],
        [262, 282],
        [294, 294],
        [326, 284],
        [350, 302],
      ].map(
        ([x, y], i) =>
          E(x - 7, y, 8, 8, i % 2 ? '#ffb8c6' : '#f8e6c0') +
          E(x + 7, y, 8, 8, i % 2 ? '#ffb8c6' : '#f8e6c0') +
          E(x, y - 8, 8, 8, i % 2 ? '#ffb8c6' : '#f8e6c0') +
          E(x, y + 6, 8, 8, i % 2 ? '#ffb8c6' : '#f8e6c0') +
          E(x, y, 5, 5, '#ffc94d')
      )
    ) +
    P('M0 392H960V480H0z', '#6c6780') +
    L('M0 392H960M0 456H960', '#524a6c', 5) +
    L('M200 392l-20 64M420 392l-8 64M640 392l8 64M840 392l20 64', '#5d5673', 3) +
    hotspot(
      'toStreet4',
      R(14, 282, 124, 140, 'transparent'),
      L('M80 310V416', '#5f323f', 9), // not R: fitSigns would take the post for the board
      P('M130 292H40l-18 18 18 18h90z', '#8a5a2e'),
      T(82, 317, 18, '#f8e6c0', 'Home')
    ) +
    hotspot(
      'scooter',
      E(740, 408, 26, 26, '#231f2f'),
      E(740, 408, 11, 11, '#9aa7a8'),
      E(888, 408, 26, 26, '#231f2f'),
      E(888, 408, 11, 11, '#9aa7a8'),
      P('M742 396q10-26 50-22l24 14 14-40q40-8 62 34l4 16h-50l-20 16h-60z', '#1ea0a2'),
      R(822, 338, 66, 14, '#5b2539', 'rx="7"'),
      L('M748 400l22-96', '#1ea0a2', 12),
      L('M756 300h34', '#231f2f', 7),
      E(766, 322, 9, 9, '#fff3c4')
    ),
};

export const things = {
  toStreet4: { n: 'the way back', x: 70, look: 'Back towards Planet Kebab.', use: () => go('street', 180) },

  toIngrid: {
    n: 'the front door',
    x: 480,
    look: () =>
      me(
        S.f.buzz
          ? "It's open. My knees aren't sure about this, but the rest of me is."
          : "Number 12. Locked. There's a buzzer."
      ),
    use: () => (S.f.buzz ? go('ingrid', 110) : me('Locked. I should try the buzzer, like a normal visitor.')),
  },

  buzzer: {
    n: 'the buzzer',
    x: 560,
    look: "Three buttons: 'Novak', a tiny drawing of a lentil, and 'Green Lab'.",
    use: buzz,
  },

  flowers: {
    n: 'some flowers',
    x: 290,
    look: 'Very pretty. They belong to the building.',
    use: () => me('Give her flowers from her own building? I did that once. She recognised them.'),
  },

  scooter: {
    n: 'a scooter',
    x: 700,
    look: "Ingrid's scooter. My helmet's still hanging in there, somewhere.",
    use: () => me('It never did like me. It once threw me into a hedge.'),
  },

  window2: {
    n: 'a lit window',
    x: 760,
    look: "Her window. Somebody's behind the curtain, pretending not to look.",
    use: () => me("Throw a pebble? I'd hit Novak. I always hit Novak."),
  },
};
