// The park.
import { dog } from '../art/animals.js';
import { moon } from '../art/scenery.js';
import { E, L, P, R, T, hotspot } from '../art/shapes.js';
import { fx } from '../engine/audio.js';
import { me, talk } from '../engine/dialogue.js';
import { drop, has, take } from '../engine/inventory.js';
import { draw, go } from '../engine/stage.js';
import { S } from '../engine/state.js';
import { throwStick } from '../story/chapter3.js';

export const art = {
  back: () =>
    R(0, 0, 960, 480, 'url(#night)') +
    moon(600, 84) +
    P('M0 330q120-70 240-30t260-20t240 10t220-30V400H0z', '#17454c') +
    P('M0 350q200-50 420-20t540-20V400H0z', '#1c5550') +
    P('M0 380H960V480H0z', '#2f6b4a') +
    P('M0 420Q300 380 620 430T960 410V452Q700 470 480 452T0 466z', '#b99a68') +
    P('M340 390q20-90 6-190h52q-8 110 22 190z', '#4a2f1f') +
    E(372, 130, 120, 84, '#245f45') +
    E(300, 170, 64, 48, '#1d5039') +
    E(446, 166, 70, 52, '#1d5039') +
    E(380, 96, 70, 46, '#2f7552') +
    hotspot(
      'toStreet5',
      R(14, 150, 14, 240, '#0f252b'),
      R(110, 150, 14, 240, '#0f252b'),
      P('M14 156Q69 90 124 156l-8 8Q69 112 22 164z', '#0f252b'),
      P('M28 170H110V390H28z', '#ffd978', 'opacity=".3"'),
      T(69, 206, 17, '#fff3c4', 'Street')
    ) +
    hotspot(
      'dispenser',
      R(166, 300, 8, 96, '#59666b'),
      R(148, 240, 44, 64, '#22a0a0', 'rx="5"'),
      T(170, 262, 12, '#fff', 'BAGS'),
      R(160, 272, 20, 6, '#0f343b'),
      P('M164 278h12l3 20h-18z', '#f8e6c0')
    ) +
    hotspot(
      'statue',
      R(226, 330, 110, 64, '#8d9a92'),
      R(216, 320, 130, 14, '#a9b5ad'),
      T(281, 370, 13, '#33464a', 'General Ruiz'),
      P('M252 320q-4-90 28-96q34 6 30 96z', '#a9b5ad'),
      E(281, 206, 19, 22, '#a9b5ad'),
      P('M256 194q25-26 50 0l8 6h-66z', '#8d9a92'),
      P('M304 240l48-34 6 8-46 42z', '#a9b5ad'),
      E(275, 206, 2.5, 3, '#33464a'),
      E(289, 206, 2.5, 3, '#33464a')
    ) +
    hotspot(
      'bench',
      R(500, 330, 130, 10, '#8a5a2e'),
      R(500, 300, 130, 10, '#8a5a2e'),
      R(500, 316, 130, 8, '#8a5a2e'),
      L('M512 300v90M618 300v90', '#33464a', 7)
    ) +
    hotspot(
      'bushes',
      E(690, 350, 44, 40, '#3a8a56'),
      E(740, 336, 50, 50, '#469a62'),
      E(790, 354, 42, 36, '#3a8a56'),
      R(652, 356, 178, 34, '#3a8a56', 'rx="14"'),
      ...(S.f.mint
        ? []
        : [
            [700, 326],
            [736, 312],
            [766, 330],
            [716, 350],
            [752, 352],
          ]
      ).map(([x, y]) => P(`M${x} ${y}q-10-10 0-20q10 10 0 20zM${x} ${y}q10-10 20-2q-8 10-20 2z`, '#a6f0b4'))
    ) +
    hotspot(
      'pond',
      E(866, 432, 92, 28, '#2a7f93'),
      E(866, 428, 80, 20, '#3a9bb0'),
      L('M820 428h30M880 436h34', '#a6e0ea', 3),
      E(850, 416, 20, 10, '#f8e6c0'),
      E(834, 404, 9, 9, '#2f7d74'),
      P('M826 403l-11 3 11 4z', '#ffb03b'),
      E(831, 402, 1.8, 1.8, '#111')
    ) +
    (has('stick') || S.f.mint
      ? ''
      : hotspot(
          'stick',
          R(554, 424, 76, 26, 'transparent'),
          L('M560 442L620 432M592 437l10-13', '#6b4226', 7)
        )) +
    (S.f.poop === 1
      ? hotspot(
          'poop',
          R(286, 412, 56, 46, 'transparent'),
          E(314, 448, 20, 8, '#6b4226'),
          E(314, 440, 14, 7, '#7a4d2d'),
          E(314, 432, 8, 6, '#8a5a36'),
          L('M302 420q-5-6 0-11M326 420q5-6 0-11', '#cfe0a6', 3)
        )
      : '') +
    hotspot('dog2', dog(440, 440)),
};

export const things = {
  toStreet5: {
    n: 'the street',
    x: 90,
    look: 'Street lights. Civilisation. Kebabs.',
    use: () =>
      S.f.poop === 1
        ? me("I can't leave that lying there. I'm many things, but I'm not that person.")
        : go('street', 530),
  },

  dispenser: {
    n: 'a bag dispenser',
    x: 190,
    look: 'Free bags for dog owners. The city believes in us.',
    use: async () => {
      if (S.f.poop === 2) return me('One was enough. I hope.');
      if (has('bag')) return me("I have a bag. Let's not be greedy.");
      take('bag');
      draw();
      await me('One bag. Good dog walkers come prepared.');
    },
  },

  statue: {
    n: 'a statue',
    x: 380,
    look: "General Ruiz. He's pointing at the kebab shop. A man of vision.",
    use: () => me('I saluted. Manager lifted a leg. We each show respect in our own way.'),
  },

  bench: {
    n: 'a bench',
    x: 565,
    look: 'Alba and I had our first kiss on that bench. And our last sandwich.',
    use: () => me("No sitting. If I sit, I'll think. If I think, I'll go home."),
  },

  bushes: {
    n: 'the bushes',
    x: 640,
    look: () =>
      me(
        S.f.mint
          ? 'Just bushes, now. Manager got the good bit.'
          : 'Something in there smells fresh. Like toothpaste, but alive.'
      ),
    use: () =>
      me(
        S.f.mint
          ? "There's nothing left in there but beetles."
          : "I can't see my own hand in there. This is a job for a nose."
      ),
  },

  pond: {
    n: 'the pond',
    x: 740,
    look: 'A pond. A duck. The duck has seen us.',
    use: () =>
      talk(
        'me',
        'I waved at the duck.',
        'dog',
        'Woof.',
        'me',
        "The duck didn't wave back. Nobody ever waves back."
      ),
  },

  stick: {
    n: 'a stick',
    x: 560,
    look: "That's a very good stick. I'm not even a dog.",
    use: async () => {
      take('stick');
      draw();
      await talk('me', 'Got it.', 'dog', 'WOOF! WOOF!', 'me', "I've never been this popular.");
    },
  },

  poop: {
    n: "Manager's contribution",
    x: 380,
    look: "It's... impressive, for a dog that size.",
    use: () => me('Not with my bare hands. The dispenser by the gate has bags.'),
    on: {
      bag: async () => {
        drop('bag');
        S.f.poop = 2;
        fx('rustle');
        draw();
        await me(
          'Warm. Why is it always warm?',
          "Bagged and binned. I'm officially a responsible adult. Twice in one night, if it goes well."
        );
      },
    },
  },

  dog2: {
    n: 'Manager',
    x: 530,
    look: 'Manager. Muddy, free, and extremely happy.',
    use: () =>
      me(
        S.f.mint
          ? "Good boy. Let's get you home."
          : 'He keeps looking at me, then at the ground. He wants me to throw something.'
      ),
    on: {
      stick: throwStick,
      mint: () => me("He found it. He's earned a sniff. Just a sniff."),
      bag: () => me("It isn't for him. It's for what he does."),
    },
  },
};
