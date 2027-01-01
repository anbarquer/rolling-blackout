// The kitchen.
import { cat } from '../art/animals.js';
import { dim, kettle } from '../art/scenery.js';
import { E, L, P, R, T, door, hotspot } from '../art/shapes.js';
import { fx } from '../engine/audio.js';
import { choose, me, talk } from '../engine/dialogue.js';
import { drop, has, swap, take } from '../engine/inventory.js';
import { draw, go } from '../engine/stage.js';
import { S, isNight, since2, since3 } from '../engine/state.js';
import { meltIce } from '../story/chapter1.js';

export const art = {
  back: () =>
    R(0, 0, 960, 480, '#9fd0b8') +
    L(
      Array.from({ length: 17 }, (_, i) => `M${i * 60} 0V372`).join('') +
        Array.from({ length: 7 }, (_, i) => `M0 ${i * 60}H960`).join(''),
      '#83b9a0',
      3
    ) +
    P('M0 372H960V480H0z', '#e9d8b2') +
    Array.from(
      { length: 12 },
      (_, i) =>
        P(`M${i * 80} 372h40l-${20 - i} 54h-44z`, '#c7524e') +
        P(`M${i * 80 + 20 + i * 2} 426h44l-${20 - i} 54h-48z`, '#c7524e')
    ).join('') +
    R(0, 364, 960, 10, '#478b77') +
    hotspot(
      'toLiving2',
      R(12, 84, 116, 292, '#478b77'),
      R(22, 94, 96, 282, '#c98b2e'),
      R(22, 94, 96, 282, '#31001c', 'opacity=".3"'),
      R(22, 290, 40, 86, '#207d7e')
    ) +
    hotspot(
      'kwindow',
      R(196, 60, 150, 130, '#f4ead0'),
      R(206, 70, 130, 110, isNight() ? '#17404f' : '#ffb978'),
      P('M206 150l30-24 22 16 30-28 48 36v30H206z', '#d9795a'),
      R(268, 70, 6, 110, '#f4ead0'),
      R(190, 186, 162, 10, '#fffaf0')
    ) +
    hotspot(
      'cupboard',
      R(400, 54, 220, 120, '#db4f49'),
      R(408, 62, 98, 104, '#ec6a4c'),
      R(514, 62, 98, 104, '#ec6a4c'),
      R(492, 106, 6, 26, '#fff0cf'),
      R(522, 106, 6, 26, '#fff0cf')
    ) +
    R(160, 288, 480, 90, '#db4f49') +
    [0, 1, 2, 3]
      .map(i => R(168 + i * 118, 300, 108, 70, '#ec6a4c') + R(210 + i * 118, 308, 26, 5, '#fff0cf'))
      .join('') +
    R(152, 274, 496, 16, '#fff0cf') +
    R(152, 286, 496, 5, '#0002') +
    hotspot(
      'sink',
      P('M214 274h112l-8 20h-96z', '#8f9da6'),
      R(204, 268, 132, 9, '#c8d3d8'),
      L('M270 268v-38q0-18 22-18t20 20', '#c8d3d8', 9),
      L('M252 262h16', '#c8d3d8', 7),
      S.f.ice === 1
        ? P('M236 268l6-34h46l8 34z', '#c9f0fa', 'opacity=".9"') +
            R(252, 244, 28, 18, '#5f9f52', 'opacity=".7"')
        : ''
    ) +
    hotspot(
      'base',
      R(380, 210, 76, 68, 'transparent'),
      R(388, 266, 58, 10, '#342d4a', 'rx="3"'),
      L('M446 272q24 2 20-40v-20', '#342d4a', 3),
      has('kettle') || has('kettleFull') || has('kettleHot') || S.f.kettleDone
        ? E(417, 266, 10, 3, '#77767d')
        : `<g transform="translate(417 266)">${kettle}</g>`
    ) +
    hotspot(
      'jar',
      R(484, 226, 40, 50, '#6e3247', 'rx="5"'),
      R(482, 218, 44, 12, '#ffc94d', 'rx="3"'),
      R(488, 240, 32, 20, '#f8e6c0'),
      T(504, 254, 10, '#6e3247', 'coffee')
    ) +
    (S.f.mug
      ? ''
      : hotspot(
          'mug',
          R(556, 244, 34, 32, '#f8e6c0', 'rx="4"'),
          L('M590 252q14 8 0 18', '#f8e6c0', 5),
          T(573, 266, 13, '#c72d4a', '#1')
        )) +
    hotspot(
      'fridge',
      R(690, 176, 160, 212, '#f2efe3', 'rx="10"'),
      R(832, 182, 14, 200, '#0001'),
      R(704, 196, 8, 70, '#9aa'),
      R(740, 216, 44, 34, '#ffe06b'),
      R(790, 240, 34, 40, '#fff'),
      E(762, 212, 4, 4, '#db3948'),
      L('M798 252h18M798 260h18M798 268h10', '#999', 2)
    ) +
    hotspot(
      'freezer',
      R(690, 102, 160, 72, '#fffdf4', 'rx="10"'),
      R(704, 118, 8, 38, '#9aa'),
      R(738, 116, 96, 40, '#ffe06b', 'transform="rotate(-3 786 136)"'),
      T(786, 140, 11, '#591c38', 'DO NOT OPEN', 'transform="rotate(-3 786 136)"')
    ) +
    (S.f.cat ? '' : hotspot('cat', cat(772, 102))) +
    door('toLanding', 858, '#207d7e', '#0d5a64') +
    dim(),
  front: () =>
    `<g transform="translate(-228 84)">${hotspot(
      'bin',
      P('M876 306h60l-6 74h-48z', '#6d6683'),
      R(870, 298, 72, 12, '#878299', 'rx="4"'),
      L('M890 316l3 54M906 316v54M922 316l-3 54', '#564e6d', 3),
      P('M886 298q6-18 18-8q12-14 20 8z', '#e8d5ae')
    )}</g>`,
};

export const things = {
  toLiving2: { n: 'the living room', x: 110, look: 'Back to the snoring.', use: () => go('living', 850) },

  kwindow: {
    n: 'the kitchen window',
    x: 270,
    look: 'Evening already? Then I skipped the morning. Efficient.',
    use: () => me("It's painted shut. The landlord calls it insulation."),
  },

  cupboard: {
    n: 'the cupboard',
    x: 510,
    look: () =>
      me(
        S.f.lentil ? 'Empty. It looks bigger without the lentil.' : "In there: one lentil. We're saving it."
      ),
    use: async () => {
      if (since3()) {
        if (S.f.lentil) return me('The cupboard is empty now. It echoes.');
        S.f.lentil = true;
        take('lentil');
        draw();
        return me(
          "The last lentil. Ingrid's lentil. The one we broke up over.",
          "Come on, little one. We're going to say sorry."
        );
      }
      return me(
        since2()
          ? "One lentil. That's not a meal, that's a witness."
          : 'The lentil and I looked at each other. I closed the door.'
      );
    },
  },

  sink: {
    n: () => (S.f.ice === 1 ? 'the ice in the sink' : 'the sink'),
    x: 270,
    look: () =>
      me(
        S.f.ice === 1
          ? 'My stash, chilling. It needs something boiling hot.'
          : 'The dishes have formed a government.'
      ),
    use: () =>
      me(
        S.f.ice === 1
          ? "Cold tap water? It'll be ready by Easter. It needs boiling water."
          : 'The tap works. I just need something to fill.'
      ),
    on: {
      kettle: async () => {
        swap('kettle', 'kettleFull');
        fx('pour');
        draw();
        await me('Full. Now it needs its base.');
      },
      ice: async () => {
        drop('ice');
        S.f.ice = 1;
        draw();
        await me('Into the sink you go. Now, how do I melt you before summer?');
      },
      kettleHot: () => (S.f.ice === 1 ? meltIce() : me("I'm not pouring it away. I just boiled it.")),
      kettleFull: () =>
        me(S.f.ice === 1 ? 'Cold water on ice makes wet ice. Boil it first.' : "It's already full."),
      mug: () => me("Wash it? It'd lose its flavour."),
    },
  },

  base: {
    n: () =>
      has('kettle') || has('kettleFull') || has('kettleHot') || S.f.kettleDone
        ? 'the kettle base'
        : 'the kettle',
    x: 417,
    look: () =>
      me(
        S.f.power
          ? 'An electric kettle. The most reliable member of this household.'
          : 'An electric kettle. Very elegant, with no electricity.'
      ),
    use: async () => {
      if (S.f.kettleDone) return me("I've used up all my boiling for the day.");
      if (has('kettleFull')) return things.base.on.kettleFull();
      if (has('kettle') || has('kettleHot')) return me("Just the base. The kettle's with me.");
      take('kettle');
      draw();
      await me("I'll take the kettle. It's empty.");
    },
    on: {
      kettle: () => me('Boil it empty? I did that once. We got a new kettle.'),
      kettleHot: () => me("It's hot enough."),
      kettleFull: async () => {
        if (!S.f.power) return me('Click. Nothing. No power, no hot water.');
        fx('boil');
        await me('Click. Bubble, bubble... done!');
        swap('kettleFull', 'kettleHot');
        draw();
        await me("Careful now. This is the most dangerous thing I've ever held sober.");
      },
    },
  },

  jar: {
    n: 'the coffee jar',
    x: 490,
    look: "Instant coffee. The label says 'notes of'. It doesn't say of what.",
    use: () => me("I'm not eating it with a spoon. Again. I need a mug."),
    on: {
      mug: async () => {
        swap('mug', 'mugCoffee');
        draw();
        await me('Three spoons. Four. Eleven. This is for Dani.');
      },
      mugCoffee: () => me("Any more and it's a weapon."),
      kettleHot: () => me('Not in the jar. In a mug, like a person.'),
    },
  },

  mug: {
    n: 'a mug',
    x: 560,
    look: "'World's #1 Tenant'. We printed it ourselves.",
    use: async () => {
      S.f.mug = true;
      take('mug');
      draw();
      await me("It's mostly clean. The brown bit is structural.");
    },
  },

  fridge: {
    n: 'the fridge',
    x: 730,
    look: 'A photo of us, and a bill. The bill is older.',
    use: () =>
      me(
        since2()
          ? "Mustard and half an onion. I've considered it. Twice."
          : 'Mustard, half an onion, and a light that judges me when it works.'
      ),
  },

  freezer: {
    n: 'the freezer',
    x: 760,
    look: () => me("'DO NOT OPEN.' That's my handwriting.", 'What did I put in there?'),
    use: async () => {
      if (!S.f.cat)
        return talk(
          'cat',
          'Mrrrrrow.',
          'me',
          'The cat put a paw on the handle and looked into my soul.',
          'me',
          "I'm not opening that while he's up there."
        );
      if (S.f.ice || has('ice')) return me('Nothing left but peas and shame.');
      take('ice');
      draw();
      await me(
        "It's my stash! In a tub! ...In a solid block of ice.",
        'I hid it from myself. And I almost won.'
      );
    },
  },

  bin: {
    n: 'the bin',
    x: 880,
    look: "I'm not looking in there. It's looking at me.",
    use: async () => {
      const k = await choose(
        ['Throw a paper ball', 'Have a rummage', 'Leave it alone'],
        'The bin is waiting.'
      );
      if (k === 2) return me('No. I still have one principle left.');
      if (k === 1 && !since2() && !has('pill') && !S.f.water) {
        take('pill');
        draw();
        return me(
          'Pizza boxes, a parking ticket and... an ibuprofen! The last one, still in its foil.',
          "I've eaten worse things off cleaner plates. Come to me, little friend."
        );
      }
      if (k === 1)
        return me(
          "Pizza boxes, a parking ticket, and a shopping list: 'Weed, papers, milk.'",
          "We don't have a car. And I forgot the milk."
        );
      const shot = await choose(['Underarm', 'Hook shot', 'Eyes closed'], 'Three metres. No wind.');
      fx(shot === 2 ? 'ding' : 'sad');
      await me(
        [
          "Short. By a metre. The bin didn't even flinch.",
          'Off the rim! And under the fridge, with all the others.',
          'Straight in! The crowd goes wild. The crowd is a fridge.',
        ][shot]
      );
    },
  },

  toLanding: {
    n: 'the front door',
    x: 900,
    look: "Our front door is in the kitchen. The landlord calls it 'open plan'.",
    use: () =>
      since2()
        ? go('landing', 100)
        : me('Go out? In a bathrobe, sober, in this state? One problem at a time.'),
  },
};
