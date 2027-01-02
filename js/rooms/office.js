// The Green Lab, where you work.
import { novak } from '../art/people.js';
import { E, L, NOP, P, R, T, door, hotspot } from '../art/shapes.js';
import { fx } from '../engine/audio.js';
import { choose, me, talk } from '../engine/dialogue.js';
import { drop, has, take } from '../engine/inventory.js';
import { draw, go } from '../engine/stage.js';
import { S } from '../engine/state.js';

export const art = {
  back: () =>
    R(0, 0, 960, 480, '#f6d9c2') +
    R(0, 0, 960, 30, '#e3b597') +
    P('M0 372H960V480H0z', '#2f5a66') +
    L('M0 404H960M0 440H960', '#274d58', 3) +
    R(0, 362, 960, 12, '#c98f6e') +
    hotspot(
      'toMetro2',
      R(12, 84, 116, 292, '#c98f6e'),
      R(22, 94, 46, 282, '#aab4b8'),
      R(72, 94, 46, 282, '#aab4b8'),
      T(70, 74, 14, '#93464e', 'Metro')
    ) +
    hotspot(
      'punch',
      R(156, 196, 76, 130, '#6d6683', 'rx="6"'),
      E(194, 230, 24, 24, '#fff'),
      L(S.f.clock ? 'M194 230l-12-3M194 230l-5-18' : 'M194 230l-11-8M194 230l2 18', '#343041', 3),
      R(168, 268, 52, 8, '#231f2f'),
      R(168, 288, 52, 26, '#f8e6c0'),
      T(194, 306, 11, '#343041', 'IN')
    ) +
    hotspot(
      'clock',
      E(300, 112, 50, 50, '#93464e'),
      E(300, 112, 42, 42, '#fff'),
      L(
        Array.from({ length: 12 }, (_, i) => {
          const a = (i * Math.PI) / 6;
          return `M${300 + 34 * Math.sin(a)} ${112 - 34 * Math.cos(a)}L${300 + 39 * Math.sin(a)} ${
            112 - 39 * Math.cos(a)
          }`;
        }).join(''),
        '#343041',
        3
      ),
      L(S.f.clock ? 'M300 112L280 111M300 112L293 79' : 'M300 112L284 97M300 112L304 145', '#343041', 5),
      E(300, 112, 4, 4, '#db3948')
    ) +
    R(384, 124, 142, 8, '#93464e') +
    [6, 7, 8]
      .map((n, i) =>
        hotspot(
          'batch' + n,
          R(394 + i * 44, 82, 34, 42, '#dff5f5', 'rx="5"'),
          R(397 + i * 44, 94, 28, 27, '#4f8f4a', 'rx="4"'),
          R(396 + i * 44, 76, 30, 8, '#6d6683', 'rx="2"'),
          T(411 + i * 44, 114, 15, '#fff', n)
        )
      )
      .join('') +
    hotspot(
      'umbrella',
      P('M250 316h56l-8 68h-40z', '#93464e'),
      S.f.brolly
        ? ''
        : L('M268 322l-10-70q-2-14 10-14', '#5b2539', 5) + P('M262 330l-6-62 14-2 8 64z', '#db3948'),
      L('M290 322l4-44', '#5b2539', 4),
      P('M284 330l6-46 10 2-4 44z', '#1f4f8a')
    ) +
    hotspot(
      'curtains',
      L('M560 110H704', '#93464e', 6),
      ...[0, 1, 2].map(i =>
        P(`M${562 + i * 48} 112h44v250q-6 8-11 0t-11 0t-11 0t-11 0z`, i % 2 ? '#e8a58a' : '#ec8f72')
      ),
      P('M560 362h146v12H560z', '#c98f6e'),
      `<g class="zz">${T(600, 94, 20, '#93464e', 'z')}${T(660, 84, 28, '#93464e', 'Z')}</g>`
    ) +
    hotspot(
      'coffee3',
      R(722, 196, 72, 178, '#443c5d', 'rx="6"'),
      R(730, 206, 56, 36, '#ffe9b8'),
      T(758, 229, 11, '#5b2539', 'DRINKS'),
      ...[0, 1, 2].map(i => E(742 + i * 16, 256, 5, 5, ['#db3948', '#ffc94d', '#fff'][i])),
      R(734, 276, 48, 44, '#27203b'),
      R(748, 300, 18, 20, '#fff')
    ) +
    door('toRao', 834, '#5a2841', '#3d1a2c') +
    R(850, 124, 68, 40, '#ffc94d', `rx="3" ${NOP}`) +
    T(884, 149, 13, '#3d1a2c', 'Dir. Rao', NOP) +
    hotspot(
      'novak',
      `<g transform="translate(450 412)">${novak()}</g>`,
      S.f.novak ? `<g class="zz">${T(492, 160, 24, '#93464e', 'Z')}</g>` : ''
    ) +
    R(356, 290, 190, 136, '#c98a5a') +
    R(346, 280, 210, 14, '#e0a673') +
    R(368, 302, 76, 110, '#b97450') +
    R(458, 302, 76, 110, '#b97450') +
    R(366, 258, 44, 22, '#fff') +
    R(500, 262, 18, 18, '#4aa3b5', 'rx="3"'),
  front: () =>
    hotspot(
      'mydesk',
      R(590, 418, 176, 10, '#e0a673'),
      R(600, 428, 156, 44, '#c98a5a'),
      P('M622 418q-10-26 10-26h60q20 0 10 26z', '#fff'),
      P('M640 404q22 10 42 0', 'none', 'stroke="#d9d2be" stroke-width="4"'),
      E(608, 413, 15, 6, '#656077'),
      E(608, 411, 11, 3, '#443c5d'),
      R(712, 404, 44, 14, '#ffc94d'),
      T(734, 415, 9, '#5b2539', 'YOU')
    ),
};

export const things = {
  toMetro2: {
    n: 'the lift to the metro',
    x: 100,
    look: 'A lift that works. I nearly cried.',
    use: () => go('metro', 740),
  },

  punch: {
    n: 'the clocking-in machine',
    x: 200,
    look: 'It stamps your card with the time on the wall clock. It believes whatever that clock says.',
    use: () => me('It wants my work pass.'),
    on: {
      badge: async () => {
        if (!S.f.clock)
          return me(
            "It'd stamp 10:31. That isn't a time card, that's a confession.",
            'If only that clock on the wall said something kinder.'
          );
        drop('badge');
        take('card');
        fx('stamp');
        draw();
        await me("Clunk! 'Arrived: 8:58.' Two minutes early. I'm practically keen.");
      },
    },
  },

  clock: {
    n: 'the wall clock',
    x: 300,
    look: () =>
      me(S.f.clock ? "8:58. It's a beautiful morning." : '10:31. That clock is trying to get me fired.'),
    use: () =>
      me(S.f.clock ? 'Perfect. Nobody touch it.' : "Too high. I'd need something long, with a hook."),
    on: {
      umbrella: async () => {
        drop('umbrella');
        S.f.clock = true;
        fx('click');
        draw();
        await me(
          'Hook the hand... and back we go. Ten, nine... 8:58!',
          "I've invented time travel. With an umbrella."
        );
      },
    },
  },

  batch6: {
    n: 'the batch six jar',
    x: 340,
    look: "'Batch six. Effects: giggles, hunger, nap.' Some kind of herbal tea, I suppose.",
    use: () => me("Sniff. It smells like my bathrobe. Now I'm homesick."),
  },

  batch7: {
    n: 'the batch seven jar',
    x: 340,
    look: "'Batch seven. Effects: I forgot to write them down.' Funny. That looks like my handwriting.",
    use: () => me("I gave it a little shake. Somebody behind the curtains went 'mmm'."),
  },

  batch8: {
    n: 'the batch eight jar',
    x: 560,
    look: "'Batch eight. Do not open indoors. Do not open outdoors.' Fine. It stays shut.",
    use: () => me("I touched the lid and the snoring stopped. All of it. I'm letting go now."),
  },

  umbrella: {
    n: 'the umbrella stand',
    x: 290,
    look: "Two umbrellas. It hasn't rained in weeks. People leave their hopes here.",
    use: async () => {
      if (S.f.brolly) return me("I'll leave the blue one. It looks like it has a family.");
      S.f.brolly = true;
      take('umbrella');
      draw();
      await me("I'll borrow the red one. It has a hook.");
    },
  },

  curtains: {
    n: 'some curtains',
    x: 620,
    look: 'A row of curtained cubicles. Everyone in there is working very, very quietly.',
    use: () => {
      fx('snore');
      return me("Somebody's snoring in there. Burnout is a serious problem.");
    },
  },

  coffee3: {
    n: 'the drinks machine',
    x: 750,
    look: 'Espresso, decaf, or hot chocolate with eight sugars. The espresso button is covered in dust. The chocolate one is worn away.',
    use: async () => {
      const k = await choose(['Espresso', 'Decaf', 'Hot chocolate, eight sugars'], 'Which drink?');
      if (k === 0) return me("'Out of order since we opened.' What kind of office has no coffee?");
      if (k === 1) {
        fx('pour');
        return me('Slurp. It tastes like water that once met a coffee bean at a party.');
      }
      if (S.f.novak || has('milk')) return me('One is plenty. My teeth hurt just from looking at it.');
      fx('pour');
      take('milk');
      draw();
      await me('Hot chocolate with eight sugars. The spoon is standing up on its own.');
    },
  },

  mydesk: {
    n: 'your desk',
    x: 560,
    look: 'My desk. No computer. Just an ashtray and a pillow. IT must be fixing something.',
    use: () => me("There's a dent in the pillow, exactly the shape of my face. Weird coincidence."),
  },

  toRao: {
    n: "the director's door",
    x: 850,
    look: "'Dir. Rao.' Short for Director. Or Direct. I'm about to find out.",
    use: async () => {
      if (!has('card')) return me("She'll want to see my time card. I'd better clock in first.");
      if (!S.f.novak)
        return talk(
          'novak',
          "She'll ask me when you came in. And I'm in no mood to help.",
          'me',
          'I need Novak on my side before I go in there.'
        );
      go('rao', 130);
      if (!S.f.met) {
        S.f.met = true;
        await me('Deep breath. Blazer straight. Dancing shoes... quiet.');
      }
    },
  },
};
