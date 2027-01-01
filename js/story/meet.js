// The first time you talk to some people, they take you for the Dude from The Big Lebowski.
import { talk } from '../engine/dialogue.js';
import { S } from '../engine/state.js';

const GREETINGS = {
  dani: ['dani', 'Relax, Dude. Are you looking for your missing rug?', 'me', 'It really tied the room together.'],
  colette: ['colette', 'Would you like a White Russian, my love?', 'me', "Maybe later. I'd only spill it on the rug."],
  parrot: ['parrot', 'SHUT UP, DONNY! SHUT UP, DONNY!', 'me', "Who's Donny?"],
  rao: ['rao', 'This is not bowling, Dude. This is science. There are rules.', 'me', 'Then mark it zero.'],
  zib: [
    'zib',
    'ARE YOU THE DUDE? WE HAVE ABDUCTED THREE LEBOWSKIS BY MISTAKE!',
    'me',
    'It happens. Usually to my rug.',
  ],
  brandt: [
    'brandt',
    'Another one in a bathrobe. Let me guess: somebody stole your rug.',
    'me',
    'Yes! Any leads?',
    'brandt',
    'Leads? Of course. I have four detectives on it. They work in shifts.',
  ],
};

export const greet = async id => {
  if (!GREETINGS[id] || S.met?.includes(id)) return;
  if (id === 'dani' ? !S.f.awake : id === 'parrot' && S.f.cover) return; // asleep, or under a blanket
  S.met = [...(S.met || []), id]; // the next chapter keeps this list, a new game empties it
  await talk(...GREETINGS[id]);
};
