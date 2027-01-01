// Moss's house, after the police.
import { beam, bud } from '../art/scenery.js';
import { E, L, NOP, P, R, T, hotspot } from '../art/shapes.js';
import { fx } from '../engine/audio.js';
import { me, talk } from '../engine/dialogue.js';
import { has, take } from '../engine/inventory.js';
import { draw, go } from '../engine/stage.js';
import { S } from '../engine/state.js';

const pot = (x, y) =>
  P(`M${x - 18} ${y - 26}h36l-6 26h-24z`, '#bb5b45') +
  E(x, y - 26, 18, 5, '#3c2129') +
  L(`M${x} ${y - 26}v-8`, '#6f7f3a', 4);

export const art = {
  back: () =>
    R(0, 0, 960, 480, '#5f7a4e') +
    Array.from({ length: 16 }, (_, i) => R(i * 62, 0, 30, 372, '#6a8658')).join('') +
    P('M0 372H960V480H0z', '#72424c') +
    L('M0 404H960M0 440H960', '#5c333f', 3) +
    R(0, 362, 960, 12, '#3f5433') +
    hotspot(
      'mossDoor',
      R(32, 92, 116, 284, '#41252d'),
      R(40, 100, 100, 276, '#82454c'),
      E(128, 246, 6, 6, '#ffc94d'),
      `<g transform="rotate(-16 90 190)">${R(18, 178, 146, 20, '#ffd83d')}${T(
        91,
        194,
        14,
        '#231f2f',
        'POLICE'
      )}</g>`,
      `<g transform="rotate(14 90 290)">${R(18, 280, 146, 20, '#ffd83d')}${T(
        91,
        296,
        14,
        '#231f2f',
        'POLICE'
      )}</g>`
    ) +
    hotspot(
      'notice',
      R(168, 120, 92, 112, '#f4efe2', 'stroke="#db3948" stroke-width="4" transform="rotate(3 214 176)"'),
      T(214, 150, 15, '#db3948', 'SEALED', 'transform="rotate(3 214 176)"'),
      L('M184 166h62M184 178h62M184 190h40', '#8a8a8c', 3, 'transform="rotate(3 214 176)"'),
      T(214, 216, 11, '#343041', 'CASE 0420', 'transform="rotate(3 214 176)"')
    ) +
    hotspot(
      'answer',
      R(190, 318, 110, 10, '#8a5a2e', 'rx="3"'),
      L('M202 328v62M288 328v62', '#6f3a4a', 8),
      R(206, 288, 78, 30, '#312a46', 'rx="5"'),
      R(214, 295, 38, 15, S.f.jail ? '#554b71' : '#161025', 'rx="2"'),
      S.f.jail ? E(224, 302, 4, 4, '#ddd') + E(242, 302, 4, 4, '#ddd') : '',
      E(268, 302, 5, 5, S.f.jail ? '#59c26a' : '#ff4a3a'),
      S.f.jail
        ? ''
        : L('M232 304q20 30-8 50t24 46q34 8 20-20t-44-6q-26 24 8 40t66-4q20-22-14-30', '#3a1a26', 4)
    ) +
    hotspot(
      'grow',
      R(350, 92, 250, 14, '#d5d9dc', 'rx="4"'),
      L('M380 0V92M570 0V92', '#4a5a3f', 3),
      L('M376 110v10M420 110v10M470 110v10M520 110v10M574 110v10', '#8e8d93', 4),
      R(340, 300, 270, 12, '#ae784d', 'rx="3"'),
      L('M356 312v78M594 312v78', '#8a5a2e', 9),
      pot(378, 300),
      pot(432, 300),
      `<g transform="translate(66 72) rotate(84 420 300)">${pot(420, 300)}</g>`,
      pot(570, 300),
      E(500, 386, 40, 7, '#3c2129')
    ) +
    hotspot(
      'spices',
      R(630, 190, 130, 10, '#8a5a2e', 'rx="3"'),
      R(638, 160, 16, 30, '#fff', 'rx="3"') + R(638, 156, 16, 7, '#8e8d93'),
      R(660, 160, 16, 30, '#3b3748', 'rx="3"') + R(660, 156, 16, 7, '#8e8d93'),
      has('oregano') || has('fake') || S.f.swap
        ? ''
        : P('M690 126h50l5 64h-60z', '#c99a62') +
            P('M690 126l9-9h32l9 9z', '#ae784d') +
            T(715, 164, 10, '#2f5a2a', 'OREGANO')
    ) +
    hotspot(
      'gerald',
      R(656, 306, 74, 84, '#82454c', 'rx="4"'),
      L('M662 346h62', '#62313f', 4),
      pot(693, 306),
      L('M693 280V262M693 278q-34 0-41-10M693 278q34 0 41-10', '#63a83f', 4),
      bud(651, 258, 0.75),
      has('leaf') || S.f.leaf ? '' : bud(735, 258, 0.75),
      bud(693, 246, 1.6),
      E(685.5, 240, 2.8, 4.4, '#0f0720') + E(700.5, 240, 2.8, 4.4, '#0f0720'),
      L('M681 250Q693 263 705 250', '#0f0720', 3)
    ) +
    P('M792 0l20 22 26-8 24 18 30-14 26 8 22-26z', '#0b1236') +
    L('M792 0l20 22 26-8 24 18 30-14 26 8 22-26', '#3f5433', 5) +
    hotspot('toShip', beam(866, 6, 440, 26)) +
    R(0, 0, 960, 480, '#0a1030', `opacity=".22" ${NOP}`),
  front: () =>
    hotspot(
      'mess',
      `<g transform="translate(300 0)">${E(190, 462, 130, 9, '#0004')}${R(
        90,
        416,
        200,
        42,
        '#8a4863',
        'rx="12"'
      )}${R(100, 402, 180, 22, '#a35c74', 'rx="8"')}${L('M108 402v-16M272 402v-16', '#3a1a26', 9)}</g>`
    ),
};

const read = async () => {
  S.f.case = true;
  await me(
    "'SEALED BY THE POLICE. Case 0420. Everything green was taken as evidence.'",
    'They even took the green cushions.'
  );
};

export const things = {
  mossDoor: {
    n: "Moss's front door",
    x: 110,
    look: 'Two strips of police tape. From the inside, it looks like a present.',
    use: () => me("Sealed from the outside. It's lucky I came in through the ceiling."),
  },

  notice: { n: 'a police notice', x: 214, look: read, use: read },

  answer: {
    n: 'an answering machine',
    x: 320,
    look: () =>
      me(
        S.f.jail
          ? 'One message, from Moss, to Moss.'
          : 'A little red light: one message! But the tape has come out. Ten metres of it, all over the floor.'
      ),
    use: () =>
      S.f.jail
        ? talk('moss', "...I'm in the cells at the police station. If I hear this, tell me.")
        : me('The tape needs winding back in. My finger is too fat. I need something long and thin.'),
    on: {
      pencil: async () => {
        S.f.jail = true;
        fx('rustle');
        draw();
        await talk(
          'me',
          'Round, and round, and round... like in 1989.',
          'moss',
          "Hello, it's Moss! They gave me one phone call, so I called home. ...Oh. I'm not home, am I?",
          'moss',
          "Well, if I hear this: I'm in the cells at the police station. Bye, me!",
          'me',
          'So THAT is why nobody could find him. He only told himself.'
        );
      },
    },
  },

  grow: {
    n: 'an empty table',
    x: 480,
    look: 'Empty pots, where a jungle used to be. The police took the plants, the lamps and, for some reason, the kettle.',
    use: () => me('I touched the soil. Even the soil is sad.'),
  },

  spices: {
    n: 'the spice shelf',
    x: 600,
    look: 'Salt, pepper, and a whole kilo of oregano. Moss takes pizza very seriously.',
    use: async () => {
      if (has('oregano') || has('fake') || S.f.swap)
        return me("I have enough herbs. I never thought I'd say that.");
      take('oregano');
      draw();
      await me("A kilo of oregano. It's green, it's leafy, and it has fooled better people than me.");
    },
  },

  gerald: {
    n: 'a smiling plant',
    x: 770,
    look: "A small plant with a big smile. There's a label: 'Gerald'. The police walked right past him.",
    use: async () => {
      if (has('leaf') || S.f.leaf) return me('Gerald has given enough.');
      take('leaf');
      draw();
      await me('May I, Gerald? Just one bud? ...He nodded. It could have been the wind.');
    },
    on: { pencil: () => me("He already has the perfect smile. I can't improve on that.") },
  },

  mess: {
    n: 'a sofa, upside down',
    x: 480,
    look: "They searched the sofa. I know that technique. It's how Dani looks for the remote.",
    use: () => me('Nothing but crumbs, and four of them are officially evidence.'),
  },

  toShip: {
    n: 'the light',
    x: 840,
    look: 'The green light, coming through a hole in the roof. That hole is new. Sorry, Moss.',
    use: () => go('ship', 760, 'beam'),
  },
};
