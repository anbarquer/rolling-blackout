// Using one item on another. The two names are in alphabetical order.
import { fx } from '../engine/audio.js';
import { me } from '../engine/dialogue.js';
import { swap } from '../engine/inventory.js';
import { draw } from '../engine/stage.js';
import { S } from '../engine/state.js';
import { brew, finish } from './chapter1.js';

export const combos = {
  'ice+kettleHot': () => me("Here? I'd scald my slippers. The ice should go in the sink first."),
  'kettleHot+mugCoffee': brew,
  'kettleHot+mug': () => me('Hot water in a mug. Very sad. It needs coffee first.'),
  'kettleFull+mugCoffee': () => me("Cold instant coffee? I'm hungover, not a monster."),
  'joint+lighter': () =>
    S.room === 'balcony'
      ? finish()
      : me('Not indoors. House rule, and I want to see the sky. To the balcony!'),
  'dead+joint': () => me('Click. Click. Nothing. Cruel.'),
  'cat+fish': () => me("He's had enough. Actually, he disagrees."),
};

combos['oregano+pencil'] = async () => {
  swap('oregano', 'fake');
  fx('rustle');
  draw();
  await me(
    "'DEFINITELY NOT'... and there. 'DEFINITELY NOT OREGANO.'",
    'Now it looks like the crime of the century.'
  );
};

combos['fake+pencil'] = () => me("It's perfect. One more word and nobody would believe it.");

combos['condom+lentil'] = () => me("I don't know what I expected. It's a very safe lentil.");

for (const k of ['flyer+papers', 'flyer+weed', 'papers+weed'])
  combos[k] = () => me('Not standing up, with these hands. I need a proper table.');

const NOPE = [
  "That won't work. Trust me, I'm an expert in things that don't work.",
  'My brain says yes. Physics says no.',
  "I'm hungover, not that hungover.",
  'Interesting idea. Wrong, but interesting.',
];

export const nope = () => me(NOPE[S.n % NOPE.length]);
