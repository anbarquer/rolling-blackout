// The living room.
import { teddy } from '../art/animals.js';
import { cushion, dim, microphone } from '../art/scenery.js';
import { E, L, NOP, P, R, T, door, hotspot, mouth } from '../art/shapes.js';
import { fx } from '../engine/audio.js';
import { me } from '../engine/dialogue.js';
import { has, take } from '../engine/inventory.js';
import { draw, go } from '../engine/stage.js';
import { S, in4, isNight, since2, since3 } from '../engine/state.js';
import { needShades, roll } from '../story/chapter1.js';

export const art = {
  back: () =>
    R(0, 0, 960, 480, '#c98b2e') +
    Array.from({ length: 12 }, (_, i) =>
      P(
        `M${i * 84} 0q42 40 0 80t0 80t0 80t0 80v60h34v-60q42-40 0-80t0-80t0-80t0-80z`,
        '#bf762b',
        'opacity=".5"'
      )
    ).join('') +
    P('M0 372H960V480H0z', '#5a283e') +
    E(480, 436, 350, 38, '#8f3455') +
    E(480, 436, 300, 30, '#aa4559') +
    R(0, 362, 960, 12, '#863d48') +
    L('M456 0V54', '#454153', 3) +
    (S.f.disco
      ? ''
      : hotspot(
          'disco',
          E(456, 88, 36, 36, '#9aa7b8'),
          P('M456 52q34 6 36 36q-6 30-36 36q26-34 0-72z', '#77718d'),
          L(
            'M422 78h68M421 96h70M432 62h48M434 114h44M456 52v72M440 55q-14 33 0 66M472 55q14 33 0 66',
            '#dfe6ee',
            1.5
          ),
          R(436, 66, 10, 10, '#fff')
        )) +
    door('toBed', 26, '#94404d', '#5e253a') +
    hotspot(
      'fuse',
      R(158, 120, 70, 88, '#d7d2c4', 'rx="4"'),
      R(164, 126, 58, 76, '#efeade', 'rx="3"'),
      R(172, 146, 42, 36, '#3e3852'),
      ...[0, 1, 2].map(i => R(176 + i * 13, S.f.power ? 150 : 164, 9, 14, S.f.power ? '#59c26a' : '#e43f43')),
      P('M193 130l-6 10h5l-3 8 9-11h-5l4-7z', '#e8a020')
    ) +
    hotspot(
      'karaoke',
      R(168, 268, 96, 108, '#2f2a4c', 'rx="6"'),
      E(216, 336, 32, 30, '#19162c'),
      E(216, 336, 14, 13, '#57508a'),
      R(180, 278, 72, 20, S.f.unplug ? '#1b1830' : '#4a3a6e'),
      T(216, 293, 13, '#ff8ab0', 'SING!'),
      S.f.mic
        ? ''
        : L('M238 264q38-6 38 24t-22 30', '#120e1d', 3) +
            E(254, 318, 4, 4, '#bbb') +
            R(226, 260, 22, 9, '#120e1d', 'rx="3"') +
            microphone(236, 264, 14),
      S.f.cable
        ? ''
        : S.f.unplug
        ? L('M168 356q-30 20-16 26q14 6 28 2', '#120e1d', 4) + R(178, 378, 14, 9, '#eee')
        : L('M168 356q-24 0-18-60v-90', '#120e1d', 4)
    ) +
    hotspot(
      'sofa',
      P('M300 262q0-34 34-34h252q34 0 34 34v70H300z', '#207d7e'),
      R(276, 284, 42, 96, '#12666c', 'rx="16"'),
      R(602, 284, 42, 96, '#12666c', 'rx="16"'),
      R(312, 318, 296, 50, '#33948f', 'rx="8"'),
      L('M460 236v82M460 322v44', '#12666c', 4),
      R(292, 372, 14, 14, '#3a1a26'),
      R(614, 372, 14, 14, '#3a1a26')
    ) +
    (S.f.awake && !S.f.cushion // Dani sleeps on it
      ? hotspot('cushion', `<g transform="translate(354 292) rotate(-10) scale(1.7)">${cushion}</g>`)
      : '') +
    (S.f.daniUp
      ? ''
      : S.f.awake
      ? hotspot(
          'dani',
          `<g transform="translate(520 398)"><g class="p" data-who="dani" style="--d:-1s">`,
          P('M-26-104h52l26 66q2 14-14 14h-74q-18 0-14-16z', '#3b3f5c'),
          P('M-32-178Q0-194 32-178L42-86Q0-74-42-86z', '#1f8f8a'),
          P('M-13-182h26l7 90h-40z', '#ffd35c'),
          '<g class="hd">',
          E(0, -216, 26, 30, '#a96c47'),
          E(-20, -240, 17, 16, '#251418'),
          E(0, -250, 20, 17, '#251418'),
          E(21, -240, 17, 16, '#251418'),
          E(-28, -222, 9, 14, '#251418'),
          E(29, -224, 8, 12, '#251418'),
          '<g class="ey">',
          E(-9, -216, 4, 4, '#fff'),
          E(11, -216, 4, 4, '#fff'),
          E(-9, -216, 2, 2.5, '#120e1d'),
          E(11, -216, 2, 2.5, '#120e1d'),
          '</g>',
          mouth('M-7-198q8 5 16 0', -196, '#49172e'),
          '</g>',
          R(20, -140, 26, 24, '#f6ead0', 'rx="3"'),
          L('M46-134q10 6 0 13', '#f6ead0', 4),
          E(18, -124, 9, 8, '#a96c47'),
          '</g></g>'
        )
      : hotspot(
          'dani',
          P('M330 330q-6-36 44-42q70-26 130 0q80-8 84 40v14H330z', '#e75442'),
          P('M330 330q60-16 120 0t138 0v14H330z', '#bb324e'),
          L('M400 296q20 14 14 34M490 290q-10 20 6 40', '#bb324e', 4),
          E(346, 300, 24, 22, '#251418'),
          E(332, 290, 15, 14, '#251418'),
          E(360, 288, 16, 14, '#251418'),
          P('M352 304q18-6 20 10q-6 12-20 8z', '#a96c47'),
          P('M584 326q26-22 32 2q2 14-14 16h-18z', '#a96c47'),
          in4()
            ? S.f.tie
              ? `<g transform="translate(364 298) rotate(82) scale(.66)">${teddy()}</g>`
              : P('M340 299l38 7-2 12-38-7z', '#d9402f') +
                L('M348 301l-2 11M358 303l-2 11M368 305l-2 11', '#ffc94d', 3)
            : '',
          `<g class="zz">${T(312, 262, 24, '#fff', 'z')}${T(296, 238, 32, '#fff', 'Z')}</g>`
        )) +
    hotspot(
      'toBalcony',
      R(682, 84, 132, 292, '#863d48'),
      R(692, 94, 112, 274, '#fff3c4'),
      P('M692 94h112v274H692z', isNight() ? '#17404f' : 'url(#glare)'),
      R(745, 94, 6, 274, '#863d48'),
      R(738, 226, 6, 30, '#ffc94d')
    ) +
    hotspot(
      'toKitchen',
      R(852, 84, 108, 292, '#863d48'),
      R(862, 94, 98, 282, '#7fb8a2'),
      R(862, 94, 98, 282, '#123', 'opacity=".35"'),
      R(900, 216, 60, 160, '#dfe9dc'),
      R(894, 208, 66, 12, '#b06449')
    ) +
    (isNight() ? '' : P('M692 368L804 368L700 480L480 480z', '#fff0b0', `opacity=".3" ${NOP}`)) +
    dim(),
  front: () =>
    hotspot(
      'table',
      E(516, 470, 130, 9, '#0005'),
      R(410, 420, 12, 52, '#401927'),
      R(610, 420, 12, 52, '#401927'),
      R(392, 408, 250, 18, '#7a3f22', 'rx="6"'),
      R(392, 408, 250, 6, '#a9554d', 'rx="3"')
    ) +
    (S.f.box
      ? ''
      : hotspot(
          'pizza',
          P('M414 408l10-14h92l8 14z', '#e8d5ae'),
          P('M424 394l-6-44h92l6 44z', '#f3e5c6'),
          T(465, 382, 18, '#c4391f', 'PIZZA'),
          S.f.fish ? '' : L('M438 402q8-4 14 0M462 401q8 4 16 0', '#5e7484', 4)
        )) +
    hotspot(
      'packet',
      R(546, 384, 52, 26, 'transparent'),
      P('M552 408l6-16h34l-4 16z', '#c4391f'),
      T(572, 405, 9, '#fff', 'papers')
    ),
};

export const things = {
  disco: {
    n: 'the disco ball',
    x: 456,
    look: 'We rent a flat with a leaking tap and a professional disco ball.',
    use: () => me("It isn't the reason my head's spinning. But it isn't helping."),
  },

  toBed: {
    n: 'your bedroom',
    x: 110,
    look: 'My room. It smells of regret and denim.',
    use: () => go('bed', 830),
  },

  fuse: {
    n: 'the fuse box',
    x: 200,
    look: () =>
      S.f.power
        ? me("All green. I'm basically an electrician.")
        : me("The main switch is down. So that's why the flat's dark."),
    use: async () => {
      if (S.f.power) return me('It works. Nobody touch it. Nobody breathe on it.');
      if (!S.f.unplug)
        return (
          fx('trip'),
          me(
            'Up you go... CLACK. It went straight back down.',
            'Something plugged in is tripping it. Something big, stupid, and probably mine.'
          )
        );
      S.f.power = true;
      fx('power');
      draw();
      await me('CLACK. Let there be light! ...Less light, please.');
    },
  },

  karaoke: {
    n: 'the karaoke machine',
    x: 260,
    look: () =>
      me(
        S.f.unplug
          ? 'Silent at last. The neighbours will send flowers.'
          : "The Singmaster 3000. It's still plugged in, and it smells of burnt toast."
      ),
    use: async () => {
      if (since2() && !S.f.mic) {
        S.f.mic = true;
        take('mic');
        draw();
        return me("I'll borrow the microphone. It unscrews... or it just broke. Same result.");
      }
      if (since3() && !S.f.cable) {
        S.f.cable = true;
        take('cable');
        draw();
        return me("I'll take the cable as well. It's long, it's strong, and nobody will miss it.");
      }
      if (S.f.unplug) return me("It stays unplugged. It's for the community.");
      S.f.unplug = true;
      fx('trip');
      draw();
      await me("Out with the plug. It went 'fzzt' at me.", 'That thing could black out a small town.');
    },
  },

  sofa: {
    n: 'the sofa',
    x: 600,
    look: 'Three people died on that sofa. Not really, but look at it.',
    use: () => me('No sitting. Sitting is a trap.'),
  },

  cushion: {
    n: 'a sofa cushion',
    x: 340,
    look: 'Good cushions, this sofa. One of them is even clean.',
    use: () => me("I don't need a cushion. Not yet."),
  },

  toBalcony: {
    n: 'the balcony',
    x: 730,
    look: () =>
      me(
        since2()
          ? 'Dark out there at last. We can be friends again.'
          : 'The balcony. A rectangle of pure violence.'
      ),
    use: needShades,
  },

  toKitchen: {
    n: 'the kitchen',
    x: 890,
    look: 'The kitchen. Brave the smell.',
    use: () => go('kitchen', 150),
  },

  table: {
    n: 'the coffee table',
    x: 560,
    look: 'Flat, low, and sturdy. The finest rolling surface in the building.',
    use: roll,
    on: { weed: roll, papers: roll, flyer: roll },
  },

  pizza: {
    n: 'a pizza box',
    x: 470,
    look: () =>
      me(S.f.fish ? 'Just crusts now.' : 'Pizza with anchovies. Nobody ordered it. Nobody ever orders it.'),
    use: async () => {
      if (since2() && !S.f.light && !has('crust')) {
        take('crust');
        draw();
        return me("I tried to bite a crust. The crust won. I'll keep it, as a tool.");
      }
      if (S.f.fish) return me('Crusts. I still have standards. Low ones, but still.');
      S.f.fish = true;
      take('fish');
      draw();
      await me("I'll take the anchovies. I don't want to know why.");
    },
  },

  packet: {
    n: 'an empty packet of papers',
    x: 590,
    look: 'Rolling papers. Empty. Dani always keeps a spare pack, though.',
    use: () => me('Empty. I even checked for a false bottom.'),
  },
};
