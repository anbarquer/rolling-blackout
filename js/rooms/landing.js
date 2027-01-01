// The landing, outside your flat.
import { ITEMS } from '../art/items.js';
import { colette } from '../art/people.js';
import { E, L, NOP, P, R, T, door, hotspot } from '../art/shapes.js';
import { fx } from '../engine/audio.js';
import { me, talk } from '../engine/dialogue.js';
import { drop } from '../engine/inventory.js';
import { draw, go } from '../engine/stage.js';
import { S, in4, in5, ui } from '../engine/state.js';
import { everyoneUp, finale } from '../story/chapter5.js';

export const art = {
  back: () =>
    R(0, 0, 960, 480, '#ecd9a8') +
    R(0, 214, 960, 158, '#b84e53') +
    R(0, 208, 960, 10, '#7c2e4e') +
    P('M0 372H960V480H0z', '#cbb58a') +
    Array.from({ length: 16 }, (_, i) =>
      P(`M${i * 64 - 20} 398l32-18 32 18-32 18zM${i * 64 + 12} 444l32-18 32 18-32 18z`, '#aa3d52')
    ).join('') +
    R(0, 364, 960, 10, '#7c2e4e') +
    L('M430 0V46', '#343041', 3) +
    E(430, 58, 12, 15, '#fff3c4') +
    R(423, 40, 14, 10, '#565263') +
    door('toKitchen2', 40, '#207d7e', '#0d5a64') +
    R(76, 122, 28, 16, '#ffc94d', `rx="2" ${NOP}`) +
    T(90, 135, 13, '#591c38', '3B', NOP) +
    hotspot(
      'coletteDoor',
      R(222, 92, 116, 284, '#6b2a44'),
      ui.visit ? R(230, 100, 100, 276, '#ffd9a0') + R(230, 300, 100, 76, '#e0a070') : '',
      `<g class="leaf ${ui.visit?.[0]}">`,
      R(230, 100, 100, 276, '#c95575'),
      R(244, 116, 72, 104, '#6b2a44', 'opacity=".4" rx="4"'),
      R(244, 236, 72, 124, '#6b2a44', 'opacity=".4" rx="4"'),
      E(280, 168, 20, 20, '#5f8f4f'),
      E(280, 168, 10, 10, '#c95575'),
      E(266, 156, 4, 4, '#ffc94d'),
      E(294, 160, 4, 4, '#ffc94d'),
      E(284, 186, 4, 4, '#ffc94d'),
      E(318, 246, 6, 6, '#ffc94d'),
      '</g>',
      P('M222 378h116l12 16H210z', '#6a4048'),
      T(280, 391, 11, '#f8e6c0', 'WIPE THEM')
    ) +
    hotspot(
      'lift',
      R(490, 84, 150, 292, '#84818f'),
      R(500, 94, 64, 282, '#a9b4b8'),
      R(566, 94, 64, 282, '#97a3a8'),
      R(652, 210, 18, 34, '#84818f', 'rx="3"'),
      E(661, 220, 4, 4, '#db3948'),
      E(661, 234, 4, 4, '#565263'),
      `<g transform="rotate(-6 565 170)">`,
      R(508, 142, 114, 58, '#ffe06b'),
      T(565, 166, 15, '#591c38', 'OUT OF ORDER'),
      T(565, 187, 13, '#591c38', 'since 2009'),
      '</g>'
    ) +
    hotspot(
      'toStreet',
      P('M706 372h254v108H760z', '#3a1725'),
      ...[0, 1, 2, 3].map(i => P(`M${712 + i * 20} ${384 + i * 24}H960v12H${722 + i * 20}z`, '#cbb58a')),
      L('M700 270L960 392M700 270V374', '#5b2539', 10),
      L(
        Array.from({ length: 7 }, (_, i) => `M${734 + i * 36} ${288 + i * 17}V${400 + i * 12}`).join(''),
        '#5b2539',
        4
      ),
      R(780, 120, 110, 44, '#0d5a64', 'rx="4"'),
      T(835, 150, 22, '#f8e6c0', 'EXIT')
    ) +
    (S.f.light ? '' : R(0, 0, 960, 480, '#100524', `opacity="${in4() ? 0.4 : in5() ? 0.5 : 0.72}" ${NOP}`)) +
    (in5()
      ? hotspot(
          'toRoof',
          L('M350 0V372M394 0V372', '#c9a24e', 7) +
            L(
              'M350 30H394M350 72H394M350 114H394M350 156H394M350 198H394M350 240H394M350 282H394M350 324H394',
              '#c9a24e',
              6
            ),
          R(336, 0, 72, 14, '#0a1030'),
          R(344, 0, 56, 8, '#9fb4ff')
        )
      : '') +
    (ui.visit
      ? `<g class="visit ${ui.visit[1]}" ${NOP}><g transform="translate(284 424)">${colette(
          ui.visit[2] && `<g transform="translate(48 -82)">${ITEMS.shoes[1]}</g>`
        )}</g></g>`
      : '') +
    hotspot(
      'switch',
      E(430, 238, 40, 40, 'url(#glow)', S.f.light || in5() ? 'opacity=".2"' : ''),
      R(414, 216, 32, 44, '#f4efe2', 'rx="4"'),
      E(430, 238, 9, 9, S.f.light || in5() ? '#c9b98a' : '#ff8a2a'),
      S.f.light ? P('M420 232q10-12 22 0l-4 10h-16z', '#c98a44') : ''
    ),
};

export const things = {
  toKitchen2: { n: 'your flat', x: 90, look: 'Flat 3B. Home sweet lentil.', use: () => go('kitchen', 880) },

  coletteDoor: {
    n: "Madame Colette's door",
    x: 280,
    look: "The doormat says 'WIPE THEM'. It doesn't say what.",
    use: () => talk('me', 'Knock, knock.', 'colette', "I'm on the balcony! I'm always on the balcony!"),
  },

  lift: {
    n: 'the lift',
    x: 565,
    look: 'Out of order since 2009. We hold a small party every year.',
    use: () => {
      fx('click');
      return me('I pressed the button. Somewhere far below, something sighed.');
    },
  },

  switch: {
    n: 'the light switch',
    x: 420,
    look: () =>
      me(
        S.f.light
          ? 'The crust is holding. Finally, some use for that pizza.'
          : 'A timer switch. It gives you light for about as long as a sneeze.'
      ),
    use: async () => {
      if (S.f.light) return me("Don't touch the crust. The crust is structural.");
      S.f.tried = true;
      S.f.light = true;
      fx('click');
      draw();
      await me('Click. Let there be...');
      S.f.light = false;
      fx('click');
      draw();
      await me(
        '...dark. The button pops straight back out.',
        'If I could jam something in there. Something small and hard as stone.'
      );
    },
    on: {
      crust: async () => {
        drop('crust');
        S.f.light = true;
        fx('click');
        draw();
        await me(
          'One stale crust, wedged in tight... and it stays on!',
          "Three years of rent, and I'm the first to fix something here."
        );
      },
      mic: () => me("Too big. And I'd rather not electrocute myself before the show."),
    },
  },

  toStreet: {
    n: 'the stairs',
    x: 740,
    look: () =>
      me(
        S.f.light
          ? 'Three floors down to the street. Then, sadly, three back up.'
          : 'I can see one step. Statistically, there are more.'
      ),
    use: async () => {
      if (!S.f.light)
        return me("In the dark, in slippers? I'd arrive quickly, but in pieces. I need that light on.");
      go('street', 90);
      if (!S.f.street) {
        S.f.street = true;
        await me("Fresh air! I'm in a bathrobe and sunglasses at night. It's called a look.");
      }
    },
  },

  toRoof: {
    n: 'the ladder',
    x: 372,
    look: "A ladder to the roof. Has that always been there? I've never looked up.",
    use: async () => {
      go('roof', 170);
      if (everyoneUp()) return finale();
      if (!S.f.seen) {
        S.f.seen = true;
        await me(
          'Oh. OH. Look at that. Nobody told me we had a sky.',
          'This is the place. Now: light, music, food and company.'
        );
      }
    },
  },
};
