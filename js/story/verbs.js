// The Sing and Smoke buttons. They are jokes: no puzzle needs them.
import { act, run } from '../engine/actions.js';
import { me, say } from '../engine/dialogue.js';
import { has } from '../engine/inventory.js';
import { S, in5, ui } from '../engine/state.js';

const SONGS = [
  '♪ Ohhh, lentil! My one and only lentil! ♪',
  "♪ It's the final... kebaaab! ♪",
  '♪ I will always love... lunch! ♪',
  '♪ Total eclipse of the fuse box! ♪',
];

// What people say about it, by their data-who in the drawings.
const CRITICS = {
  dani: [
    'Stop. The basil died for less.',
    'Is that a song, or a cry for help?',
    'The karaoke machine has a volume knob. I wish you did.',
  ],
  colette: [
    'Enzo sang like that. I married him so he would stop.',
    'Louder, child. My good ear is on the other side.',
    'I once slapped a tenor for less.',
  ],
  cat: 'Hssss.',
  yusuf: [
    "I'll give you a free napkin if you stop.",
    "I've burned my hand on the grill, and that was nicer.",
    'The meat has stopped turning.',
  ],
  naomi: [
    'Three chords, and you missed all of them.',
    'People pay me to sing. They would pay you to stop.',
    "You're scaring away my coins.",
  ],
  dog: 'AWOOOOO!',
  ingrid: [
    "You used to sing me that. It's one of the reasons.",
    'Please. Kevin repeats everything.',
    'The neighbours will think I have a second parrot.',
  ],
  jensen: 'THROAT CREAM! AISLE TWO!',
  parrot: [
    'MAKE IT STOP! MAKE IT STOP!',
    'CALL THE POLICE!',
    'I DO THE NOISE HERE!',
  ],
  rao: 'Softly. You will wake the plants.',
  zib: 'HUMAN! IS THAT A WEAPON?',
  zab: 'Our best translator has just resigned.',
  moss: 'Beautiful. I confess. Whatever it was, I confess.',
  brandt: [
    'One night in the cell. Two for the high note.',
    'You have the right to remain silent. Please use it.',
    'I am writing that down as an assault.',
  ],
};

const ALONE = [
  "Silence. I've left them speechless.",
  "It's not me. It's the acoustics.",
  'Somewhere, a neighbour is packing.',
];

const critic = who =>
  who !== 'novak'
    ? CRITICS[who]
    : S.f.novak || in5()
    ? 'Zzz... encore... zzz...'
    : 'Keep it down. Some of us are trying to fall asleep.';

let songs = 0;
const heard = {}; // how often each of them has complained
export const sing = () =>
  run(async () => {
    const here = [...document.querySelectorAll('#scene [data-who]')].map(e => e.dataset.who).filter(critic);
    const n = songs++;
    await say('me', SONGS[n % SONGS.length]);
    if (!here.length) return me(ALONE[n % ALONE.length]);
    const who = here[n % here.length];
    const lines = [critic(who)].flat();
    heard[who] = (heard[who] ?? -1) + 1;
    await say(who, lines[heard[who] % lines.length]);
  });

const EXCUSES = [
  'I pat the left pocket. I pat the right pocket. I pat the left one again, in case it changed its mind.',
  "I'd love to. With what?",
  "I'm on a break. It wasn't my idea.",
  'I roll an invisible one. A bit dry, but smooth.',
  'Smoking is bad for you. Not smoking is worse for everyone around me.',
];

let excuses = 0;
export const smoke = () => {
  ui.sel = null;
  if (S.room === 'balcony' && has('joint')) return act('chairs');
  if (S.room === 'rao' && S.f.tester) return act('crate');
  return run(() =>
    me(
      has('joint')
        ? 'Not in here. A joint like this deserves a balcony and a sunset.'
        : has('weed')
        ? "It's still in the tub. I have to roll it first, at the coffee table."
        : has('hug')
        ? "This jar is Moss's way out of prison. I can look at it. I can't smoke it."
        : has('leaf')
        ? "That's a piece of Gerald. We've been introduced."
        : has('oregano') || has('fake')
        ? "It's oregano. I've made that mistake before."
        : EXCUSES[excuses++ % EXCUSES.length]
    )
  );
};
