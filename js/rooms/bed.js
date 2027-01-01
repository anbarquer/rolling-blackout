// Your bedroom.
import { teddy } from '../art/animals.js';
import { E, L, NOP, P, R, T, door, hotspot } from '../art/shapes.js';
import { fx } from '../engine/audio.js';
import { me } from '../engine/dialogue.js';
import { drop, has, take } from '../engine/inventory.js';
import { draw, go, stand } from '../engine/stage.js';
import { S, isNight, since2, since3 } from '../engine/state.js';
import { readPhone } from '../story/chapter3.js';

export const art = {
  back: () =>
    R(0, 0, 960, 480, '#1a5165') +
    R(0, 0, 960, 40, '#164354') +
    P('M0 372H960V480H0z', '#6c3549') +
    L('M0 400H960M0 436H960', '#542738', 3) +
    R(0, 362, 960, 12, '#103947') +
    hotspot(
      'window',
      R(62, 56, 216, 176, '#0d323f'),
      R(72, 66, 196, 156, isNight() ? '#17404f' : '#ffb03b'),
      ...Array.from({ length: 9 }, (_, i) => R(70, 66 + i * 18, 200, 11, '#e8d3a0')),
      L('M250 66V262', '#e8d3a0', 3),
      E(250, 266, 5, 8, '#e8d3a0')
    ) +
    hotspot(
      'poster',
      `<g transform="rotate(-3 440 130)">`,
      R(380, 52, 120, 156, '#f1d9a6'),
      R(388, 60, 104, 140, '#db4343'),
      E(440, 122, 34, 20, '#e9b56a'),
      P('M408 116q32-34 64 0q-6 8-32 8t-32-8z', '#f7cf8c'),
      E(428, 108, 3, 3, '#8d354e'),
      E(446, 104, 3, 3, '#8d354e'),
      T(440, 84, 14, '#fff', 'THE ROLLING'),
      T(440, 176, 24, '#fff', 'Scones'),
      '</g>'
    ) +
    hotspot(
      'mirror',
      E(700, 150, 46, 64, '#d49a35'),
      E(700, 150, 38, 56, '#8fc4c0'),
      P('M676 176L716 108l12 8-42 74z', '#fff', 'opacity=".35"')
    ) +
    hotspot(
      'bed',
      R(330, 238, 14, 150, '#7d364c'),
      P('M334 238q0-26 24-26h30v90h-54z', '#94444e'),
      R(340, 316, 290, 56, '#6b2e45'),
      P('M346 300q0-18 18-18h250q18 0 18 18v36H346z', '#f0dcc0'),
      P('M440 286q40-30 90-10q56-18 104 14v62q-50 14-100 2q-60 14-94-6z', '#e0703a'),
      P(
        'M470 300q30 30 20 52M560 290q-20 30 4 62',
        'none',
        'stroke="#b54548" stroke-width="5" stroke-linecap="round"'
      ),
      R(622, 330, 12, 56, '#7d364c'),
      E(384, 282, 40, 18, '#fff4dd')
    ) +
    (S.f.bear ? '' : hotspot('teddy', `<g transform="translate(404 246)">${teddy(!S.f.shades)}</g>`)) +
    hotspot(
      'nightstand',
      R(654, 300, 92, 80, '#7d364c'),
      R(648, 292, 104, 12, '#9c4a4e'),
      R(664, 314, 72, 24, '#61273c'),
      R(664, 344, 72, 24, '#61273c'),
      E(700, 326, 4, 4, '#ffc94d'),
      E(700, 356, 4, 4, '#ffc94d')
    ) +
    hotspot(
      'water',
      R(676, 250, 34, 46, 'transparent'),
      P('M680 256h26l-3 36h-20z', '#dff5f5', 'opacity=".55"'),
      S.f.water ? '' : P('M682 268h22l-2 23h-18z', '#8fd8ea')
    ) +
    hotspot(
      'jacket',
      R(96, 308, 8, 80, '#3a1a26'),
      R(196, 308, 8, 80, '#3a1a26'),
      R(92, 300, 116, 14, '#5b293b'),
      R(98, 212, 8, 92, '#3a1a26'),
      R(194, 212, 8, 92, '#3a1a26'),
      P('M94 214q56-24 112 0l10 88q-26 12-34-2l-4 34q-28 10-56 0l-4-34q-10 14-34 2z', '#3f64a0'),
      L('M150 206v124M122 262h18v18h-18zM162 262h18v18h-18z', '#26406c', 3),
      P('M128 208l22 18 22-18-8-6h-28z', '#e7c9a0')
    ) +
    door('toLiving', 830, '#c98a4b', '#984d4a') +
    (isNight() ? '' : P('M72 232L268 232L520 480L190 480z', '#ffc75a', `opacity=".16" ${NOP}`)),
};

export const things = {
  window: {
    n: 'the blinds',
    x: 210,
    look: () =>
      me(
        since2()
          ? "It's night. I beat the sun. It'll want a rematch."
          : "Behind those blinds is the sun. We're not speaking."
      ),
    use: () => me("Open them? Do I look like I'm ready for that?"),
  },

  poster: {
    n: 'a band poster',
    x: 440,
    look: 'The Rolling Scones. Tribute band. Half music, half bakery.',
    use: () => me("It's covering a hole. The hole has a story. The story is also about karaoke."),
  },

  mirror: {
    n: 'the mirror',
    x: 640,
    look: () => things.mirror.use(),
    use: async () => {
      S.f.mirror = true;
      await me(
        "Oh no. There's marker on my forehead.",
        "It says: '2ND PLACE. Dani 2, You 1.' With a little trophy."
      );
    },
  },

  bed: {
    n: 'your bed',
    x: 520,
    look: 'The last place I was happy.',
    use: () => me("If I lie down again, it'll be Thursday."),
  },

  teddy: {
    n: 'the teddy bear',
    x: 440,
    look: () =>
      S.f.shades
        ? me('Captain Buttons. Without the glasses he looks as bad as me.')
        : me("Captain Buttons. He's wearing my sunglasses, and he's wearing them better."),
    use: async () => {
      if (S.f.shades) return me("He's been through enough.");
      S.f.shades = true;
      draw();
      stand();
      await me('Sorry, Captain. I need these more than you.', "Oh, that's better. The world has a dimmer.");
    },
  },

  nightstand: {
    n: 'the nightstand',
    x: 650,
    look: "Phone: dead. Charger: Dani's. Dignity: not found.",
    use: async () => {
      if (since3())
        return me(
          S.f.msg
            ? "The message is still there. I've read it nine times. Ten, now."
            : "My phone. Dead. It needs a charger, and the only one in this flat is Dani's."
        );
      if (!since2())
        return me(
          has('pill') || S.f.water
            ? 'One sock and a karaoke token. Useless, both of them.'
            : 'One sock, a karaoke token and an empty ibuprofen box. Did I tidy up last night? Into the bin?'
        );
      if (S.f.drawer) return me('Empty. Just dust, and a feeling.');
      S.f.drawer = true;
      take('sock');
      take('token');
      draw();
      await me('One sock and a karaoke token. Your time has come, little ones.');
    },
    on: { charger: readPhone },
  },

  water: {
    n: 'a glass of water',
    x: 660,
    look: () => (S.f.water ? me("Empty. I've never been so proud.") : me('Water. The enemy of my enemy.')),
    use: () =>
      me(
        S.f.water
          ? 'All gone.'
          : has('pill')
          ? 'Not without the ibuprofen. They work as a team.'
          : "Water won't be enough. Not for this head. I need an ibuprofen to go with it."
      ),
    on: {
      pill: async () => {
        drop('pill');
        S.f.water = true;
        fx('drink');
        draw();
        await me(
          'Glug. Glug. Glug.',
          'Ah. The room stopped moving. I thought that was the building.',
          'And the drummer in my skull is packing up. Thank you, ibuprofen.'
        );
      },
    },
  },

  jacket: {
    n: 'your denim jacket',
    x: 170,
    look: 'My jacket. It has its own memories of last night.',
    use: async () => {
      if (has('flyer') || has('joint') || since2()) return me('The pockets are empty now. And a bit sticky.');
      take('flyer');
      take('dead');
      draw();
      await me('One stiff club flyer. And my lighter!');
      fx('flick');
      await me('Click. Click. Click. ...Dead. Of course it is.');
    },
  },

  toLiving: {
    n: 'the living room',
    x: 850,
    look: 'The living room. I hear snoring.',
    use: () => go('living', 150),
  },
};
