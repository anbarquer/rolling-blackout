// The street.
import { dog, pigeon } from '../art/animals.js';
import { naomi } from '../art/people.js';
import { gloom, moon, stars, sun } from '../art/scenery.js';
import { E, L, NOP, P, R, T, hotspot } from '../art/shapes.js';
import { fx } from '../engine/audio.js';
import { me } from '../engine/dialogue.js';
import { go } from '../engine/stage.js';
import { S, in4, in5, since3 } from '../engine/state.js';
import { undressed } from '../story/chapter4.js';

export const art = {
  back: () =>
    R(0, 0, 960, 480, in4() ? 'url(#day)' : 'url(#night)') +
    (in4() ? sun(470, 42) : (in5() ? stars(70, 200) : '') + moon(470, 40)) +
    R(0, 0, 280, 392, '#c9795b') +
    R(272, 0, 14, 392, '#aa5555') +
    L('M0 44H272M0 60H272', '#aa5555', 4) +
    hotspot(
      'toLanding2',
      R(24, 92, 120, 300, '#5b2539'),
      R(34, 102, 100, 290, '#0d5a64'),
      R(46, 116, 34, 150, '#ffe3a8', 'opacity=".55"'),
      R(88, 116, 34, 150, '#ffe3a8', 'opacity=".55"'),
      E(124, 286, 5, 5, '#ffc94d'),
      T(84, 84, 20, '#f8e6c0', 'No. 7')
    ) +
    hotspot(
      'atm',
      R(172, 170, 86, 140, '#dfe6e4', 'rx="5"'),
      R(182, 182, 66, 46, '#113243'),
      T(215, 212, 20, '#7ff0e2', 'ATM'),
      R(184, 238, 40, 34, '#9aa7a8'),
      L('M190 246h28M190 255h28M190 264h28', '#dfe6e4', 2),
      R(232, 242, 16, 5, '#343041'),
      R(184, 286, 64, 8, '#343041')
    ) +
    hotspot('pigeon', pigeon(222, 154)) +
    R(623, 60, 337, 332, '#8d224f') +
    R(617, 52, 351, 14, '#5e1036') +
    hotspot(
      'shop',
      R(640, 78, 306, 66, '#2c101e', 'rx="10"'),
      T(793, 122, 38, '#ff7a9c', 'Planet Kebab'),
      R(646, 176, 156, 150, '#ffd978'),
      P('M646 176h156v28H646z', '#ffeeb8'),
      R(646, 290, 156, 36, '#db4f49'),
      P('M730 202h34l-7 84h-20z', '#8a4a24'),
      L('M747 194v96', '#565263', 4),
      R(638, 326, 172, 10, '#5e1036')
    ) +
    hotspot(
      'poster2',
      `<g transform="rotate(3 670 250)">`,
      R(644, 212, 62, 84, '#f8e6c0'),
      T(675, 232, 12, '#ab2b50', 'MONDAY'),
      T(675, 252, 12, '#ab2b50', 'KARAOKE'),
      E(675, 268, 8, 8, '#ab2b50'),
      L('M675 274v14', '#ab2b50', 5),
      '</g>'
    ) +
    hotspot(
      'toShop',
      R(822, 170, 104, 222, '#5e1036'),
      R(832, 180, 84, 212, '#ffd978'),
      R(832, 300, 84, 92, '#db4f49'),
      R(902, 270, 6, 34, '#fff0cf'),
      R(848, 210, 52, 24, '#0d5a64', 'rx="3"'),
      T(874, 227, in4() ? 13 : 15, '#f8e6c0', in4() ? 'Asleep' : 'Open')
    ) +
    P('M0 392H960V480H0z', '#6c6780') +
    L('M0 392H960M0 456H960', '#524a6c', 5) +
    L('M120 392l-30 64M300 392l-14 64M480 392v64M660 392l14 64M840 392l30 64', '#5d5673', 3) +
    P('M646 392h280l60 88H590z', '#ffd978', `opacity=".22" ${NOP}`) +
    R(286, 66, 337, 326, '#e9efe6') +
    R(286, 52, 331, 14, '#b9c9bd') +
    hotspot(
      since3() ? 'toPharmacy' : 'shutter',
      R(286, 60, 337, 332, 'transparent'),
      R(302, 78, 306, 66, since3() ? '#005a5a' : '#807c8e', 'rx="10"'),
      P('M329 88h16v15h15v16h-15v15h-16v-15h-15v-16h15z', since3() ? '#4be08f' : '#a9b5ad'),
      T(486, 122, 36, since3() ? '#d8fff0' : '#c3ccc5', 'Pharmacy'),
      ...(since3()
        ? [
            R(350, 170, 128, 222, '#005a5a'),
            R(358, 178, 112, 214, '#d8fff0'),
            L('M414 178V392', '#005a5a', 5),
            R(496, 176, 112, 116, '#005a5a'),
            R(503, 183, 98, 102, '#d8fff0'),
            ...['#ffb8c6', '#4aa3b5', '#ffd27a', '#22b573'].map((c, i) =>
              R(509 + i * 23, 253 - (i % 2) * 10, 17, 32 + (i % 2) * 10, c)
            ),
          ]
        : [
            R(350, 170, 128, 222, '#8d9a92'),
            L(Array.from({ length: 13 }, (_, i) => `M350 ${185 + i * 16}h128`).join(''), '#807c8e', 3),
            R(496, 176, 112, 116, '#8d9a92'),
            L(Array.from({ length: 7 }, (_, i) => `M496 ${190 + i * 16}h112`).join(''), '#807c8e', 3),
          ])
    ) +
    (since3() ? P('M350 392h128l22 88H328z', '#d8fff0', `opacity=".2" ${NOP}`) : '') +
    (S.f.crowd
      ? ''
      : hotspot('naomi', `<g transform="translate(400 430)">${naomi()}</g>`) + hotspot('dog', dog(486, 434))),
  front: () =>
    hotspot(
      'corner',
      R(234, 334, 9, 138, '#5f323f'),
      P('M234 338H134l-18 18 18 18h100z', '#8a5a2e'),
      R(126, 338, 106, 36, 'none'), // the board, for fitSigns
      T(180, 363, 18, '#f8e6c0', 'Legume St.')
    ) +
    hotspot('toPark', P('M243 338h76l18 18-18 18h-76z', '#8a5a2e'), T(284, 363, 18, '#f8e6c0', 'Park')) +
    hotspot(
      'toMetro',
      R(605, 330, 12, 66, '#443c5d'),
      P('M611 256l62 48-62 48-62-48z', '#db3948'),
      R(545, 290, 132, 28, '#fff'),
      T(611, 311, 21, '#1f4f8a', 'METRO'),
      R(556, 388, 224, 86, '#443c5d', 'rx="6"'),
      ...['#281f3e', '#382f4f', '#4e4668', '#67617d', '#827e91'].map((c, i) =>
        R(584 - i * 3, 398 + i * 15, 168 + i * 6, 16, c)
      ),
      L('M566 388v-26h204v26M634 362v26M702 362v26', '#c9d0d2', 6),
      in4()
        ? ''
        : L('M584 398L620 412M752 398L716 412', '#c9d0d2', 3) +
            R(604, 410, 128, 36, '#f8e6c0', 'rx="4"') +
            T(668, 435, 21, '#ab2b50', 'CLOSED')
    ) +
    gloom(0.5),
};

export const things = {
  toLanding2: {
    n: 'your building',
    x: 90,
    look: 'Number 7. Third floor, no lift. The architect hated knees.',
    use: () => go('landing', 760),
  },

  atm: {
    n: 'the cash machine',
    x: 215,
    look: 'It greeted me by sighing.',
    use: () => {
      fx('sad');
      return me('Balance: minus fourteen euros. It printed a receipt with a little sad face.');
    },
  },

  pigeon: {
    n: 'a pigeon',
    x: 240,
    look: "That's the pigeon that left when I waved. Now it's awkward.",
    use: () => me('He looked at my slippers and shook his head.'),
  },

  poster2: {
    n: 'a poster',
    x: 670,
    look: "'MONDAY KARAOKE. Sing for your supper.' Is it still Monday? It feels like it.",
    use: () => me("I'll leave it up. Yusuf drew that microphone himself."),
  },

  shop: {
    n: 'Planet Kebab',
    x: 740,
    look: "Planet Kebab. Warm light, turning meat. It's the most beautiful thing I've seen all day.",
    use: () => me('I pressed my face against the window. The door might work better.'),
  },

  toShop: {
    n: 'the shop door',
    x: 860,
    look: "It's open. It's always open. I don't think it has a lock.",
    use: () => go('shop', 110),
  },

  toPark: {
    n: 'the park',
    x: 300,
    look: 'The park. Trees, a statue, and at night, total darkness.',
    use: () =>
      S.f.dog
        ? go('park', 150)
        : me(
            S.f.walked
              ? "We've walked. We've bonded. The duck needs a rest."
              : "The park, at night, alone, in a bathrobe? That's how legends start. Bad ones."
          ),
  },

  toMetro: {
    n: 'the metro',
    x: 500,
    look: () =>
      me(
        in4()
          ? 'The metro. My pass should say which stop is mine.'
          : 'The metro. Closed. Even the trains get to lie down.'
      ),
    use: () => {
      if (!in4()) return me("Closed. My legs will have to do. They've been warned.");
      const m = undressed();
      if (m.length) return me(["I can't turn up at work like this. I still need {0}.", m]);
      if (!S.f.badge) return me("Which stop, though? I need my work pass. I think it's in my denim jacket.");
      return go('metro', 130);
    },
  },

  shutter: {
    n: 'the pharmacy',
    x: 414,
    look: 'The pharmacy. The shutter is down.',
    use: () => me("Nobody answers. And they don't sell kebabs, so I'm not that sad."),
  },

  toPharmacy: {
    n: 'the night pharmacy',
    x: 414,
    look: "A night pharmacy. The green cross says: 'We know why you're here.'",
    use: () => go('pharmacy', 110),
  },

  corner: {
    n: 'Legume Street',
    x: 180,
    look: () =>
      me(
        since3()
          ? "Legume Street is round that corner. Ingrid's street. Of course it is."
          : "An arrow to Legume Street. I don't know anyone on Legume Street. I think."
      ),
    use: () =>
      !since3()
        ? me('I need food, not a walk. My slippers agree.')
        : S.f.dog
        ? me("With Manager? No. Three's a crowd, and he'd tell everyone. I'll take him back to Naomi first.")
        : S.f.msg
        ? go('porch', 100)
        : me(
            "Ingrid lives round there, somewhere. I'm not wandering about shouting her name. Again.",
            "She said to charge my phone. I'll start with that."
          ),
  },
};
