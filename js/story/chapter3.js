// Chapter 3, The Ex.
import { fx } from '../engine/audio.js';
import { card } from '../engine/card.js';
import { chat, choose, me, talk } from '../engine/dialogue.js';
import { drop, take } from '../engine/inventory.js';
import { draw, stand } from '../engine/stage.js';
import { S, chapter4, load, since3, ui, wait } from '../engine/state.js';

const PLAIN = 'Condoms, please. CONDOMS.';

export const askRamos = async () => {
  if (S.f.condom) return talk('ramos', 'GOOD LUCK, BATHROBE!', 'me', 'Please stop using the loudspeaker.');
  if (!S.f.msg) return me("I don't need anything from here. Yet. I should find out what Alba wants first.");
  await talk('ramos', 'GOOD EVENING! THE GLASS IS THICK, SO I USE THE LOUDSPEAKER!', 'me', 'Oh no.');
  let tries = 0;
  await chat(
    () => [
      ['Something for... a special evening.', () => talk('ramos', 'CANDLES? THIS IS A PHARMACY.')],
      ['A raincoat. A very, very small one.', () => talk('ramos', 'FOR A DOG?', 'me', 'No. Not for a dog.')],
      [
        'You know. Protection.',
        () => talk('ramos', 'SUNSCREEN! FACTOR FIFTY! AT NIGHT, BUT I DO NOT JUDGE!'),
      ],
      // Being coy never works. After two tries you find the courage.
      tries++ < 2
        ? [
            'Con... condi... conditioner.',
            () => talk('ramos', 'DRY HAIR OR OILY HAIR?', 'me', '...Neither. Give me a second.'),
          ]
        : [PLAIN, null],
    ],
    [
      'ramos',
      'CONDOMS! FINALLY, SOMEONE WHO CAN SAY IT!',
      'me',
      'The whole street heard that.',
      'ramos',
      "BE PROUD! THEY'RE FREE THIS WEEK! NOBODY ASKS, BECAUSE NOBODY SAYS THE WORD!",
      'pigeon',
      'Coo.',
      'me',
      "Don't you start.",
    ]
  );
  S.f.condom = true;
  take('condom');
  draw();
  return talk('ramos', 'SEALED, IN DATE, AND FREE! CHECK THE PACKET, READ THE LEAFLET, HAVE FUN!');
};

export const readPhone = async () => {
  drop('charger');
  S.f.msg = true;
  fx('phone');
  draw();
  await talk(
    'me',
    'Plugged in. It lives! One new message.',
    'alba',
    "'I heard you singing from the street. It was terrible. I've missed terrible.'",
    'alba',
    "'I want to see you tonight. All night, if you feel the same. Number 12, round the corner.'",
    'alba',
    "'Bring a condom, and don't bring kebab breath. My buzzer is the one you'd recognise.'",
    'me',
    "She misses me! Or she misses terrible. I'm fine with either.",
    'me',
    'Condom. Fresh breath. And something to say sorry with. I can do this.'
  );
};

export const buzz = async () => {
  if (S.f.buzz) return me("The door's open. No more hiding behind buttons.");
  await me(
    "No names I know. A label that says 'Gomez', a tiny drawing of a lentil, and 'Institute of Naps'."
  );
  const k = await choose(['Press Gomez', 'Press the lentil', 'Press the Institute of Naps'], 'Which button?');
  fx('buzz');
  if (k === 0)
    return talk('alba', "I'm not Gomez, but I can hear you ringing Gomez. He's asleep. Try again.");
  if (k === 2) return talk('me', 'No answer. They take their work seriously.');
  await talk('alba', 'You remembered the lentil.', 'me', 'I could never forget the lentil.');
  if (!S.f.condom)
    return talk(
      'alba',
      'Did you bring a condom?',
      'me',
      'I brought... enthusiasm.',
      'alba',
      "No condom, no staircase. The pharmacy's open all night."
    );
  if (!S.f.fresh)
    return talk(
      'alba',
      'I can smell the garlic through the intercom.',
      'me',
      'It was a very good kebab.',
      'alba',
      "I'm sure. Come back minty."
    );
  S.f.buzz = true;
  fx('buzz');
  draw();
  await talk(
    'alba',
    'Condom?',
    'me',
    'Yes.',
    'alba',
    'Breath?',
    'me',
    'Like an alpine meadow.',
    'alba',
    'Then come up, before I start thinking about it.'
  );
};

export const giveLentil = async () => {
  drop('lentil');
  S.f.sorry = true;
  draw();
  await talk(
    'me',
    "I brought you this. I'm sorry I said it was only a lentil.",
    'alba',
    'You kept it. All this time.',
    'me',
    "Nobody's touched it. Dani wanted to, in March. I stood guard.",
    'alba',
    "I didn't need the lentil. I needed you to listen. ...But I like the lentil."
  );
};

export const playRecord = async () => {
  if (S.f.record) return me("It's perfect. Don't touch it. I break things I touch.");
  const k = await choose(
    ["'Whale Sounds, Volume Six'", "'Los Boleros de Dolores, Live'", "'Power Ballads for Two'"],
    'Which record?'
  );
  if (k === 0) return talk('me', 'Whoooooo.', 'alba', "That's for my back pain.");
  if (k === 2) return talk('parrot', 'NO MORE SINGING!', 'me', 'Fair.');
  S.f.record = true;
  draw();
  await talk(
    'alba',
    'Our first concert. You stepped on both my feet.',
    'me',
    'I was dancing.',
    'alba',
    'That was dancing?'
  );
};

export const askAlba = async () => {
  const left = [
    ['cover', 'the parrot is staring at us'],
    ['record', "it's far too quiet"],
    ['sorry', 'you still owe me an apology'],
  ]
    .filter(([f]) => !S.f[f])
    .map(x => x[1]);
  if (left.length) {
    return chat(
      () => [
        [
          'Hi.',
          () => talk('alba', 'Hi. You came in a bathrobe.', 'me', 'It was this or the other bathrobe.'),
        ],
        [
          "What's written on my forehead?",
          () => talk('alba', "'2ND PLACE'. It suits you. I always liked an underdog."),
        ],
        ['Is something wrong?', () => talk('alba', ["I'm happy you're here. But {0}.", left])],
        ['Give me a moment.', null],
      ],
      ['alba', 'Take your time. You usually do.']
    );
  }
  await talk(
    'alba',
    'So.',
    'me',
    'So.',
    'alba',
    "I'm sure about this. Are you?",
    'me',
    "Completely. It's the only thing I've been sure of all day.",
    'alba',
    'Did you bring it?',
    'me',
    'Sealed, in date, and announced to the whole neighbourhood.',
    'alba',
    'I know. I heard it from here.'
  );
  // The door closes, and that is all anybody sees.
  drop('condom');
  S.f.end = 3;
  S.x = 850;
  fx('door');
  stand();
  draw();
  await talk('parrot', 'SAFETY FIRST! SAFETY FIRST!', 'me', 'Is he always like this?', 'alba', 'Ignore him.');
  fx('rustle');
  await wait(1100);
  await talk('parrot', 'READ THE LEAFLET!', 'alba', 'GOODNIGHT, KEVIN!');
  await wait(1200);
  S.f.morning = true;
  S.x = 450;
  ui.face = 1;
  fx('ding');
  stand();
  draw();
  await talk(
    'alba',
    'Coffee?',
    'me',
    'Please. Is that soup?',
    'alba',
    'Lentil soup.',
    'me',
    'How many lentils?',
    'alba',
    'One.'
  );
  fx('phone');
  await talk(
    'me',
    "It's my boss. 'Monday was a bank holiday. See you on Tuesday at nine.'",
    'me',
    "I didn't miss work! I'm a responsible adult!",
    'alba',
    "It's Tuesday.",
    'me',
    'What time is it?',
    'alba',
    'Twenty to ten.',
    'parrot',
    'LATE! LATE! LATE!'
  );
  const n = S.n;
  load(chapter4(n));
  stand();
  draw();
  card(
    'Late for Work',
    [
      'It is twenty to ten on Tuesday. {0} actions so far, and you started work forty minutes ago. If only you could remember where.',
      n,
    ],
    'Run'
  );
};

export const bringBack = async () => {
  S.f.dog = false;
  S.f.walked = true;
  stand();
  draw();
  await talk(
    'lola',
    'Manager! Look at you, all muddy and happy!',
    'dog',
    'WOOF!',
    'me',
    'He found mint, chased a duck and insulted a general.',
    'lola',
    'So, a normal night. Thank you. Now go and get your girl.'
  );
};

export const leash = async () => {
  if (!S.f.crowd || !since3()) return me("I don't think he wants to sing.");
  drop('cable');
  S.f.dog = true;
  stand();
  draw();
  await talk(
    'me',
    'Come here, boy. This is a lead now.',
    'dog',
    'Woof!',
    'lola',
    "Is that a karaoke cable? That's the most rock and roll lead in town.",
    'lola',
    "The park's just past the lamp post. Don't let him near the duck."
  );
};

export const throwStick = async () => {
  const k = await choose(
    ['Towards the pond', 'At the statue', 'Into the bushes'],
    'Where do you throw the stick?'
  );
  fx('flame');
  if (k === 0)
    await talk(
      'me',
      'Fetch!',
      'dog',
      'WOOF!',
      'me',
      'He came back with the stick, wet feet, and the hatred of one duck.'
    );
  if (k === 1)
    await talk(
      'me',
      'Fetch!',
      'dog',
      'Woof?',
      'me',
      "He came back with the stick and somebody's left shoe. It isn't even mine."
    );
  if (k === 2) {
    drop('stick');
    S.f.mint = true;
    take('mint');
    draw();
    await talk(
      'me',
      'Fetch!',
      'dog',
      'Woof! Sniff, sniff, sniff...',
      'me',
      "He's back! No stick, but a mouthful of... mint! Good boy! Best boy!"
    );
  }
  if (!S.f.poop) {
    S.f.poop = 1;
    draw();
    await talk(
      'dog',
      '...',
      'me',
      "Oh. He's stopped. He's making eye contact.",
      'me',
      "Right there, in front of the General. Well. That's what walks are for."
    );
  }
};

export const giveMint = async () => {
  drop('mint');
  S.f.fresh = true;
  fx('pour');
  draw();
  await talk(
    'yusuf',
    'You found it! Is it... chewed?',
    'me',
    'Lightly.',
    'yusuf',
    'Boiling water forgives everything. Here, mint tea. On the house, for artists.',
    'me',
    'Glug. Oh! I can feel my teeth again.'
  );
};
