// The street.
import { dog, pigeon } from '../art/animals.js';
import { lola } from '../art/people.js';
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
    (in4() ? sun(470, 84) : (in5() ? stars(70, 200) : '') + moon(470, 70)) +
    P('M120 380V150h70v-30h60v40h50v-50h80v70h60v-50h70v60h60v210z', in4() ? '#8fbcb4' : '#17454c') +
    (in5() ? [] : [0, 1, 2, 3, 4, 5, 6, 7])
      .map(i => R(200 + i * 42, 190 + (i % 3) * 30, 12, 16, i % 2 ? '#ffd27a' : '#0f343b'))
      .join('') +
    R(0, 0, 280, 392, '#c9795a') +
    R(272, 0, 14, 392, '#a65b40') +
    L('M0 44H272M0 60H272', '#a65b40', 4) +
    hotspot(
      'toLanding2',
      R(24, 92, 120, 300, '#5a2a1a'),
      R(34, 102, 100, 290, '#1f5a55'),
      R(46, 116, 34, 150, '#ffe3a8', 'opacity=".55"'),
      R(88, 116, 34, 150, '#ffe3a8', 'opacity=".55"'),
      E(124, 286, 5, 5, '#ffc94d'),
      T(84, 84, 20, '#f8e6c0', 'No. 7')
    ) +
    hotspot(
      'atm',
      R(172, 170, 86, 140, '#dfe6e4', 'rx="5"'),
      R(182, 182, 66, 46, '#0f343b'),
      T(215, 204, 14, '#7ff0e2', 'HELLO,'),
      T(215, 220, 12, '#7ff0e2', 'oh. you.'),
      R(184, 238, 40, 34, '#9aa7a8'),
      L('M190 246h28M190 255h28M190 264h28', '#dfe6e4', 2),
      R(232, 242, 16, 5, '#333'),
      R(184, 286, 64, 8, '#333')
    ) +
    hotspot('pigeon', pigeon(222, 154)) +
    R(590, 60, 370, 332, '#8d2c1b') +
    R(582, 52, 386, 14, '#5f180e') +
    hotspot(
      'shop',
      R(610, 78, 336, 66, '#2c1119', 'rx="10"'),
      T(778, 122, 38, '#ff7a9c', 'Planet Kebab'),
      R(620, 176, 176, 150, '#ffd978'),
      P('M620 176h176v28H620z', '#ffeeb8'),
      R(620, 290, 176, 36, '#d9533a'),
      P('M690 202h34l-7 84h-20z', '#8a4a24'),
      L('M707 194v96', '#555', 4),
      R(612, 326, 192, 10, '#5f180e')
    ) +
    hotspot(
      'poster2',
      `<g transform="rotate(3 640 250)">`,
      R(614, 212, 62, 84, '#f8e6c0'),
      T(645, 232, 12, '#a93622', 'MONDAY'),
      T(645, 252, 12, '#a93622', 'KARAOKE'),
      E(645, 268, 8, 8, '#a93622'),
      L('M645 274v14', '#a93622', 5),
      '</g>'
    ) +
    hotspot(
      'toShop',
      R(822, 170, 104, 222, '#5f180e'),
      R(832, 180, 84, 212, '#ffd978'),
      R(832, 300, 84, 92, '#d9533a'),
      R(902, 270, 6, 34, '#fff0cf'),
      R(848, 210, 52, 24, '#1f5a55', 'rx="3"'),
      T(874, 227, in4() ? 13 : 15, '#f8e6c0', in4() ? 'Asleep' : 'Open')
    ) +
    P('M0 392H960V480H0z', '#5c6f72') +
    L('M0 392H960M0 456H960', '#40545a', 5) +
    L('M120 392l-30 64M300 392l-14 64M480 392v64M660 392l14 64M840 392l30 64', '#4c5f63', 3) +
    P('M620 392h306l60 88H560z', '#ffd978', `opacity=".22" ${NOP}`) +
    R(292, 176, 118, 216, '#e9efe6') +
    R(286, 168, 130, 12, '#b9c9bd') +
    (since3()
      ? hotspot(
          'toPharmacy',
          R(292, 176, 118, 216, 'transparent'),
          R(306, 236, 90, 156, '#1f5a4a'),
          R(312, 242, 78, 150, '#d8fff0'),
          L('M351 242V392', '#1f5a4a', 4),
          P('M341 184h20v14h14v20h-14v14h-20v-14h-14v-20h14z', '#22b573'),
          E(351, 208, 54, 44, 'url(#glow)', 'opacity=".35"')
        ) +
        hotspot(
          'corner',
          P('M424 392L446 250H500L524 392z', '#0a2229'),
          P('M452 392L464 292H484L500 392z', '#5c6f72'),
          R(462, 262, 14, 18, '#ffd27a'),
          R(434, 206, 84, 28, '#1f5a55', 'rx="4"'),
          T(476, 226, 15, '#f8e6c0', 'No. 12'),
          L('M476 234v26', '#0f252b', 5)
        )
      : R(306, 236, 90, 156, '#8d9a92') +
        L(Array.from({ length: 9 }, (_, i) => `M306 ${250 + i * 16}h90`).join(''), '#76837b', 3) +
        P('M341 184h20v14h14v20h-14v14h-20v-14h-14v-20h14z', '#8fa096')) +
    L('M540 392V120q0-20-22-20h-14', '#0f252b', 9) +
    E(496, 108, 20, 9, in5() ? '#555' : '#fff3c4') +
    (in4() || in5() ? '' : P('M480 112L512 112L590 440L380 440z', '#fff3c4', `opacity=".12" ${NOP}`)) +
    (S.f.crowd
      ? ''
      : hotspot('lola', `<g transform="translate(400 430)">${lola()}</g>`) + hotspot('dog', dog(486, 434))),
  front: () =>
    in4()
      ? hotspot(
          'toMetro',
          R(530, 440, 96, 34, '#33464a', 'rx="5"'),
          L('M540 440v-34h76v34', '#c9d0d2', 5),
          R(574, 344, 8, 64, '#33464a'),
          P('M578 296l44 30-44 30-44-30z', '#d9402f'),
          R(530, 316, 96, 20, '#fff'),
          T(578, 331, 15, '#1f4f8a', 'METRO')
        )
      : since3()
      ? hotspot(
          'toPark',
          R(560, 350, 9, 122, '#5a3a1f'),
          P('M528 338h82l18 18-18 18h-82z', '#8a5a2e'),
          T(570, 363, 18, '#f8e6c0', 'Park')
        ) + gloom(0.5)
      : '',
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
    x: 640,
    look: "'MONDAY KARAOKE. Sing for your supper.' Is it still Monday? It feels like it.",
    use: () => me("I'll leave it up. Yusuf drew that microphone himself."),
  },

  shop: {
    n: 'Planet Kebab',
    x: 710,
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
    x: 530,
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
    x: 530,
    look: 'The metro. My pass should say which stop is mine.',
    use: () => {
      const m = undressed();
      if (m.length) return me(["I can't turn up at work like this. I still need {0}.", m]);
      if (!S.f.badge) return me("Which stop, though? I need my work pass. I think it's in my denim jacket.");
      return go('metro', 130);
    },
  },

  toPharmacy: {
    n: 'the night pharmacy',
    x: 350,
    look: "A night pharmacy. The green cross says: 'We know why you're here.'",
    use: () => go('pharmacy', 110),
  },

  corner: {
    n: 'the corner',
    x: 476,
    look: "Number 12 is round that corner. Alba's street.",
    use: () =>
      S.f.dog
        ? me("With Manager? No. Three's a crowd, and he'd tell everyone. I'll take him back to Lola first.")
        : S.f.msg
        ? go('porch', 100)
        : me(
            "Alba lives round there, somewhere. I'm not wandering about shouting her name. Again.",
            "She said to charge my phone. I'll start with that."
          ),
  },
};
