// The night pharmacy.
import { pigeon } from '../art/animals.js';
import { jensen } from '../art/people.js';
import { E, L, NOP, P, R, T, hotspot } from '../art/shapes.js';
import { me, talk } from '../engine/dialogue.js';
import { go } from '../engine/stage.js';
import { S } from '../engine/state.js';
import { askJensen } from '../story/chapter3.js';

export const art = {
  back: () =>
    R(0, 0, 960, 480, '#dff3ea') +
    R(0, 0, 960, 44, '#1f9a63') +
    R(0, 372, 960, 108, '#b9d3c8') +
    L(
      'M0 408H960M0 448H960M120 372l-40 108M320 372l-20 108M520 372v108M720 372l20 108M920 372l40 108',
      '#a0bfb2',
      3
    ) +
    R(0, 364, 960, 10, '#1f7a50') +
    hotspot(
      'toStreet3',
      R(12, 84, 116, 292, '#005a5a'),
      R(22, 94, 96, 282, '#184357'),
      E(70, 150, 24, 24, '#fff3c4', 'opacity=".5"'),
      R(22, 250, 96, 8, '#005a5a')
    ) +
    hotspot(
      'campaign',
      R(160, 96, 150, 190, '#fff', 'stroke="#1f9a63" stroke-width="5"'),
      T(235, 132, 17, '#1f7a50', 'HEALTH WEEK'),
      R(205, 146, 60, 60, '#ffb8c6', 'rx="8" transform="rotate(8 235 176)"'),
      E(235, 176, 20, 20, 'none', 'stroke="#db4f49" stroke-width="4"'),
      T(235, 238, 18, '#ab2b50', 'FREE!'),
      T(235, 264, 15, '#1f7a50', 'Just ask.')
    ) +
    hotspot(
      'scale',
      R(196, 366, 92, 16, '#6d6683', 'rx="5"'),
      R(236, 300, 12, 68, '#8c889c'),
      E(242, 304, 24, 24, '#dfe6e4', 'stroke="#6d6683" stroke-width="5"'),
      L('M242 304l10-12', '#db3948', 3)
    ) +
    hotspot(
      'shelves',
      R(370, 70, 520, 120, '#fff'),
      ...[0, 1].map(j => R(370, 122 + j * 62, 520, 8, '#b9d3c8')),
      ...Array.from({ length: 26 }, (_, i) =>
        i === 12 && S.f.condom // the third pink box on the top shelf is the one you got
          ? ''
          : R(
              380 + (i % 13) * 39,
              (i < 13 ? 84 : 146) + ((i * 7) % 3) * 4,
              28,
              38 - ((i * 7) % 3) * 4,
              ['#4aa3b5', '#ffb8c6', '#22b573', '#ffd27a', '#e8705a'][(i * 3) % 5],
              'rx="2"'
            )
      )
    ) +
    hotspot('jensen', `<g transform="translate(640 412)">${jensen()}</g>`) +
    R(440, 176, 410, 110, '#bfeeff', `opacity=".28" ${NOP}`) +
    L('M440 176V284M850 176V284M440 176H850', '#8fb5ad', 6, NOP) +
    P('M460 270L540 184h30L490 270z', '#fff', `opacity=".35" ${NOP}`) +
    R(420, 284, 450, 140, '#1f9a63') +
    R(408, 274, 474, 16, '#f4fffa') +
    P('M630 312h30v18h18v30h-18v18h-30v-18h-18v-30h18z', '#fff') +
    hotspot(
      'speaker',
      R(738, 214, 70, 58, '#443c5d', 'rx="6"'),
      E(773, 243, 20, 20, '#27203b'),
      E(773, 243, 7, 7, '#6f6986'),
      L('M820 226q10 16 0 32M832 218q14 24 0 48', '#443c5d', 4)
    ) +
    hotspot('pigeon2', pigeon(470, 257)),
};

const choosing = () => S.f.boxes && !S.f.condom; // the pharmacist is waiting to hear which box

export const things = {
  toStreet3: {
    n: 'the street',
    x: 90,
    look: "The street. It's quieter than in here.",
    use: () => go('street', 414),
  },

  jensen: {
    n: 'the pharmacist',
    x: 500,
    look: "His badge says 'Jensen'. His loudspeaker says it louder.",
    use: askJensen,
    on: {
      condom: () => talk('jensen', 'NO RETURNS!'),
      half: () => talk('jensen', 'THAT IS NOT MEDICINE. ALTHOUGH...'),
    },
  },

  campaign: {
    n: 'a health poster',
    x: 240,
    look: "'HEALTH WEEK. Free condoms. Just ask.' Just ask. As if it were that easy.",
    use: () =>
      me(
        choosing()
          ? 'The packet on the poster is pink. For once, I hope the advert is telling the truth.'
          : "I'll leave it there. Somebody shy might need it. Somebody else shy."
      ),
  },

  scale: {
    n: 'the scales',
    x: 300,
    look: 'The kind that prints your weight and your fortune.',
    use: () =>
      me(
        choosing()
          ? "It says: 'Well spoken. Now aim for the top shelf.' These scales know too much."
          : "It says: 'One kebab heavier. Love is near. Speak clearly.'"
      ),
  },

  shelves: {
    n: 'the shelves',
    x: 480,
    look: () =>
      me(
        choosing()
          ? 'Two shelves, five colours and no labels. One of those boxes is mine.'
          : "Something for every problem. Nothing for 'said it was only a lentil'."
      ),
    use: () => me("They're behind the glass. So is my dignity."),
  },

  speaker: {
    n: 'the loudspeaker',
    x: 700,
    look: "It's pointed at the street. Why is it pointed at the street?",
    use: () => talk('jensen', 'DO NOT TOUCH THE LOUDSPEAKER!'),
  },

  pigeon2: {
    n: 'the pigeon',
    x: 440,
    look: "The same pigeon. He's following my life like a series.",
    use: () =>
      choosing()
        ? talk(
            'pigeon',
            'Coo. Coo. Coo.',
            'me',
            'Three coos, staring at the pink boxes. Is he... helping me?'
          )
        : talk('pigeon', 'Coo.', 'me', "He's judging me. In a pharmacy. He's a pigeon."),
  },
};
