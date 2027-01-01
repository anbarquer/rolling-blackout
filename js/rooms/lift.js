// The stuck lift.
import { kevin } from '../art/animals.js';
import { ingrid } from '../art/people.js';
import { gloom } from '../art/scenery.js';
import { E, L, P, R, T, hotspot, placeAt } from '../art/shapes.js';
import { fx } from '../engine/audio.js';
import { me, talk } from '../engine/dialogue.js';
import { drop } from '../engine/inventory.js';
import { draw } from '../engine/stage.js';
import { S } from '../engine/state.js';
import { climb } from '../story/chapter5.js';

export const art = {
  back: () =>
    R(0, 0, 960, 480, '#171027') +
    P('M150 40H810V392H150z', '#8b979c') +
    P('M150 40L60 0V480L150 392zM810 40L900 0V480L810 392z', '#757183') +
    P('M60 480L150 392H810L900 480z', '#42395b') +
    P('M60 0H900L810 40H150z', '#645f76') +
    L('M315 40V392M480 40V392M645 40V392', '#817e8f', 4) +
    R(150, 282, 660, 10, '#c9a24e') +
    hotspot(
      'hatch',
      P('M400 4H560L548 34H412z', S.f.hatch ? '#0a1030' : '#9aa7ad', 'stroke="#403858" stroke-width="5"'),
      S.f.hatch
        ? P('M426 8h108l-6 10H432z', '#9fb4ff', 'opacity=".5"')
        : E(420, 11, 4, 4, '#403858') + E(540, 11, 4, 4, '#403858') + E(480, 24, 5, 5, '#403858')
    ) +
    hotspot(
      'panel',
      R(196, 150, 70, 122, '#c9d0d2', 'rx="6"'),
      ...[0, 1, 2, 3].map(
        i =>
          E(217 + (i % 2) * 28, 178 + (i >> 1) * 30, 10, 10, '#8f9a9e') +
          T(217 + (i % 2) * 28, 183 + (i >> 1) * 30, 12, '#343041', ['3', '2', '1', '0'][i])
      ),
      E(231, 248, 12, 12, '#db3948')
    ) +
    hotspot(
      'plate',
      R(338, 120, 118, 70, '#ffe06b', 'rx="4"'),
      T(397, 145, 13, '#591c38', 'MAX 4 PEOPLE'),
      T(397, 163, 13, '#591c38', 'OR 1 PIANO'),
      T(397, 181, 10, '#591c38', 'checked: 2009')
    ) +
    hotspot('ingrid', placeAt(610, ingrid, 430)) +
    hotspot('parrot', kevin(735, 430)) +
    gloom(0.34),
};

export const things = {
  hatch: {
    n: 'the hatch',
    x: 480,
    look: () =>
      me(
        S.f.hatch
          ? 'Open. And much too high for one person.'
          : "An escape hatch. It's screwed shut. Somebody really didn't want anyone to escape."
      ),
    use: () => (S.f.hatch ? climb() : me("It's screwed shut. I need something small and pointy.")),
    on: {
      pin: async () => {
        drop('pin');
        S.f.hatch = true;
        fx('click');
        draw();
        await me(
          "Twist... twist... and it's open! That hairpin should be in a museum.",
          "It's a long way up, though. I'll need a lift. ANOTHER lift."
        );
      },
      shoes: () => me("Throw the shoes out first? No. They've never travelled alone."),
    },
  },

  panel: {
    n: 'the buttons',
    x: 250,
    look: 'Four floors and one alarm. None of them are speaking to me.',
    use: () => {
      fx('click');
      return me('I pressed the alarm. Nothing. Even the emergency is out of order.');
    },
  },

  plate: {
    n: 'a sign',
    x: 390,
    look: "'Maximum: four people, or one piano. Last checked: 2009.' I have questions about the piano.",
    use: () => talk('ingrid', 'Is there a piano?', 'me', 'No piano.', 'ingrid', "Then we're fine."),
  },
};
