// Ibiza, 1974.
import { enrique } from '../art/people.js';
import { gloom, stars } from '../art/scenery.js';
import { E, L, NOP, P, R, T, hotspot, placeAt } from '../art/shapes.js';
import { chat, me, talk } from '../engine/dialogue.js';
import { has, take } from '../engine/inventory.js';
import { draw } from '../engine/stage.js';
import { S } from '../engine/state.js';
import { dance } from '../story/chapter5.js';

export const art = {
  back: () =>
    R(0, 0, 960, 480, S.f.lamp ? '#4a2a5a' : '#241a44') +
    stars(120, 230) +
    P('M0 250H960V350H0z', S.f.lamp ? '#2a4a7a' : '#1a2a58') +
    L('M60 276h70M240 300h90M430 272h60M560 310h80M110 326h60', '#5a7ab0', 3) +
    hotspot(
      'sea',
      R(0, 250, 330, 92, 'transparent'),
      P('M60 286h170l-22 30H84z', '#8a3f2a'),
      L('M140 286V196', '#d9a05a', 5),
      P('M146 200l58 74h-58z', '#f4efe2'),
      T(146, 308, 13, '#f4efe2', 'Dolores')
    ) +
    P('M0 340Q300 318 620 342T960 332V480H0z', S.f.lamp ? '#d9a56a' : '#8a6a5a') +
    R(690, 120, 270, 22, '#6b4a1e') +
    P('M670 140H960V172H690z', '#a87a3a') +
    R(716, 172, 14, 210, '#6b4a1e') +
    R(700, 278, 260, 18, '#c98a5a') +
    R(712, 296, 248, 92, '#7a3f2a') +
    T(836, 346, 26, '#ffc94d', 'Bar Sol') +
    R(760, 196, 180, 8, '#6b4a1e') +
    [0, 1, 3, 4]
      .map(i =>
        P(
          `M${776 + i * 36} 196v-22l5-6v-8h6v8l5 6v22z`,
          ['#5f9f52', '#d9402f', '#fff', '#4aa3b5', '#e2648a'][i]
        )
      )
      .join('') +
    hotspot(
      'jukebox',
      P('M350 392V250q0-44 44-44t44 44V392z', '#7a2a4a'),
      P('M362 292V254q0-34 32-34t32 34V292z', '#2a1430'),
      L('M364 310H424M364 326H424M364 342H424', '#c9a24e', 4),
      R(380, 356, 28, 22, '#2a1430')
    ) +
    (S.f.brandyGone
      ? ''
      : hotspot(
          'bottle',
          P('M790 278v-40l7-10v-16h12v16l7 10v40z', '#b5651d'),
          R(791, 246, 24, 18, '#f8e6c0')
        )) +
    hotspot(
      'lantern',
      L('M520 400V170q0-16 16-16h18v14', '#3a2418', 7),
      S.f.lamp ? E(554, 206, 170, 150, 'url(#glow)', NOP) : '',
      R(538, 168, 32, 8, '#c9a24e'),
      R(541, 176, 26, 44, S.f.lamp ? '#ffe06b' : '#3a4a5a', 'rx="4"'),
      R(536, 218, 36, 8, '#c9a24e'),
      S.f.lamp
        ? P('M554 214q-10-12 0-28q10 16 0 28z', '#ff8a2a', 'class="fl" style="transform-origin:554px 214px"')
        : ''
    ) +
    (S.f.dance ? '' : hotspot('enrique', placeAt(650, enrique, 430), R(0, 0, 1, 1, 'none'))) +
    (S.f.dance ? placeAt(390, enrique, 446) : '') +
    (S.f.lamp ? '' : gloom(0.3)),
};

export const things = {
  sea: {
    n: 'the sea',
    x: 200,
    look: "His boat's called Dolores. They're always called Dolores.",
    use: () => me('Flat and black, and full of stars. It was breathing in and out, like something asleep.'),
  },

  jukebox: {
    n: 'the jukebox',
    x: 440,
    look: 'One minute ago it was playing something terrible.',
    use: () => me("No power, no songs. I kicked it. It didn't help, but I enjoyed it."),
  },

  bottle: {
    n: 'a bottle of brandy',
    x: 740,
    look: 'Brandy. The barman has gone to look for a fuse. He never came back.',
    use: async () => {
      S.f.brandyGone = true;
      take('brandy');
      draw();
      await me("I'll pay him tomorrow. ...I never paid him.");
    },
  },

  lantern: {
    n: 'an oil lantern',
    x: 470,
    look: "A lantern full of oil. All it's missing is a flame.",
    use: () => me('It has oil. It needs fire.'),
    on: {
      flame: dance,
      dry: () => me('Click. Click. Empty. It needs something that burns.'),
      brandy: () => me('Waste good brandy on a lamp? Only a little, and not in there.'),
    },
  },

  enrique: {
    n: 'a sailor',
    x: 560,
    look: "White suit, white shoes, sitting out the dark as if he'd paid for a ticket.",
    use: () =>
      chat(
        () => [
          [
            'Do you dance, sailor?',
            () =>
              talk(
                'enrique',
                "In this dark? I'd step on you. These shoes are new.",
                'me',
                "They're very white.",
                'enrique',
                "They're for dancing. I've never dared."
              ),
          ],
          [
            'Do you have a light?',
            () => {
              if (has('dry') || has('flame'))
                return talk('enrique', 'You already have my lighter. Next you will want my boat.');
              take('dry');
              draw();
              return talk(
                'enrique',
                "I have a lighter, but it's empty. I carry it to look interesting.",
                'me',
                'Does it work?',
                'enrique',
                "You're still talking to me."
              );
            },
          ],
          ["Don't go anywhere.", null],
        ],
        ['enrique', "Señorita, I can't see where anywhere is."]
      ),
    on: {
      dry: () => talk('enrique', 'Keep it. It looks better on you.'),
      brandy: () => talk('enrique', 'No, thank you. I get honest.'),
      flame: () => me('Not him. The lantern.'),
    },
  },
};
