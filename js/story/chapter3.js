// Chapter 3, Reliving the Past.
import { fx } from '../engine/audio.js';
import { card, curtain } from '../engine/card.js';
import { chat, choose, me, talk } from '../engine/dialogue.js';
import { drop, take } from '../engine/inventory.js';
import { draw, stand } from '../engine/stage.js';
import { S, chapter4, load, since3, ui, wait } from '../engine/state.js';

const PLAIN = 'Condoms, please. CONDOMS.';

// Which box are they in? The colour is on the poster, the scales know the shelf, and the pigeon counts.
const WRONG = {
  Blue: 'HAEMORRHOID CREAM! FOR A FRIEND, I ASSUME!',
  Green: 'LAXATIVES! THE STRONG ONES!',
  Yellow: 'EARPLUGS! I HEARD YOU SING, I UNDERSTAND!',
  'Bottom shelf': 'DENTURE GLUE! IT HOLDS ALL NIGHT!',
  'The first one': 'FOOT POWDER! VERY ROMANTIC!',
  'The second one': 'A PREGNANCY TEST! YOU ARE A LITTLE EARLY!',
};
const pickBox = async () => {
  await talk('jensen', 'SO! WHICH BOX?');
  for (const [ask, options] of [
    ['Which colour?', ['Blue', 'Green', 'Pink', 'Yellow']],
    ['Which shelf?', ['Top shelf', 'Bottom shelf']],
    ['Which of the pink ones?', ['The first one', 'The second one', 'The third one']],
  ]) {
    const box = options[await choose(options, ask)];
    if (WRONG[box]) {
      fx('sad');
      return talk('jensen', WRONG[box], 'me', 'Not that one! There must be a clue in here somewhere.');
    }
  }
  fx('ding');
  S.f.condom = true;
  take('condom');
  draw();
  return talk('jensen', 'SEALED, IN DATE, AND FREE! CHECK THE PACKET, READ THE LEAFLET, HAVE FUN!');
};

export const askJensen = async () => {
  if (S.f.condom) return talk('jensen', 'GOOD LUCK, BATHROBE!', 'me', 'Please stop using the loudspeaker.');
  if (!S.f.msg) return me("I don't need anything from here. Yet. I should find out what Ingrid wants first.");
  if (S.f.boxes) return pickBox();
  await talk('jensen', 'GOOD EVENING! THE GLASS IS THICK, SO I USE THE LOUDSPEAKER!', 'me', 'Oh no.');
  let tries = 0;
  await chat(
    () => [
      ['Something for... a special evening.', () => talk('jensen', 'CANDLES? THIS IS A PHARMACY.')],
      ['A raincoat. A very, very small one.', () => talk('jensen', 'FOR A DOG?', 'me', 'No. Not for a dog.')],
      [
        'You know. Protection.',
        () => talk('jensen', 'SUNSCREEN! FACTOR FIFTY! AT NIGHT, BUT I DO NOT JUDGE!'),
      ],
      // Being coy never works. After two tries you find the courage.
      tries++ < 2
        ? [
            'Con... condi... conditioner.',
            () => talk('jensen', 'DRY HAIR OR OILY HAIR?', 'me', '...Neither. Give me a second.'),
          ]
        : [PLAIN, null],
    ],
    [
      'jensen',
      'CONDOMS! FINALLY, SOMEONE WHO CAN SAY IT!',
      'me',
      'The whole street heard that.',
      'jensen',
      "BE PROUD! THEY'RE FREE THIS WEEK! NOBODY ASKS, BECAUSE NOBODY SAYS THE WORD!",
      'pigeon',
      'Coo.',
      'me',
      "Don't you start.",
    ]
  );
  S.f.boxes = true;
  return talk(
    'jensen',
    'ONE PROBLEM! THE TRAINEE SORTED THE SHELVES BY MOOD! TELL ME WHICH BOX, AND IT IS YOURS!',
    'me',
    "By mood. Of course. I'll have a look around."
  );
};

export const readPhone = async () => {
  drop('charger');
  S.f.msg = true;
  fx('phone');
  draw();
  await talk(
    'me',
    'Plugged in. It lives! One new message.',
    'ingrid',
    "'I heard you singing from the street. It was terrible. I've missed terrible.'",
    'ingrid',
    "'I want to see you tonight. All night, if you feel the same. 12 Legume Street, round the corner.'",
    'ingrid',
    "'Bring a condom, and don't bring kebab breath. My buzzer is the one you'd recognise.'",
    'me',
    "She misses me! Or she misses terrible. I'm fine with either.",
    'me',
    'Condom. Fresh breath. And something to say sorry with. I can do this.'
  );
};

export const buzz = async () => {
  if (S.f.buzz) return me("The door's open. No more hiding behind buttons.");
  await me("No names I know. A label that says 'Novak', a tiny drawing of a lentil, and 'Green Lab'.");
  const k = await choose(['Press Novak', 'Press the lentil', 'Press the Green Lab'], 'Which button?');
  fx('buzz');
  if (k === 0)
    return talk('ingrid', "I'm not Novak, but I can hear you ringing Novak. He's asleep. Try again.");
  if (k === 2) return talk('me', 'No answer. They take their work seriously.');
  await talk('ingrid', 'You remembered the lentil.', 'me', 'I could never forget the lentil.');
  if (!S.f.condom)
    return talk(
      'ingrid',
      'Did you bring a condom?',
      'me',
      'I brought... enthusiasm.',
      'ingrid',
      "No condom, no staircase. The pharmacy's open all night."
    );
  if (!S.f.fresh)
    return talk(
      'ingrid',
      'I can smell the garlic through the intercom.',
      'me',
      'It was a very good kebab.',
      'ingrid',
      "I'm sure. Come back minty."
    );
  S.f.buzz = true;
  fx('buzz');
  draw();
  await talk(
    'ingrid',
    'Condom?',
    'me',
    'Yes.',
    'ingrid',
    'Breath?',
    'me',
    'Like an alpine meadow.',
    'ingrid',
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
    'ingrid',
    'You kept it. All this time.',
    'me',
    "Nobody's touched it. Dani wanted to, in March. I stood guard.",
    'ingrid',
    "I didn't need the lentil. I needed you to listen. ...But I like the lentil."
  );
};

export const playRecord = async () => {
  if (S.f.record) return me("It's perfect. Don't touch it. I break things I touch.");
  const k = await choose(
    ["'Whale Sounds, Volume Six'", "'Ciao Marina, Live'", "'Power Ballads for Two'"],
    'Which record?'
  );
  if (k === 0) return talk('me', 'Whoooooo.', 'ingrid', "That's for my back pain.");
  if (k === 2) return talk('parrot', 'NO MORE SINGING!', 'me', 'Fair.');
  S.f.record = true;
  draw();
  await talk(
    'ingrid',
    'Our first concert. You stepped on both my feet.',
    'me',
    'I was dancing.',
    'ingrid',
    'That was dancing?'
  );
};

export const askIngrid = async () => {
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
          () => talk('ingrid', 'Hi. You came in a bathrobe.', 'me', 'It was this or the other bathrobe.'),
        ],
        [
          "What's written on my forehead?",
          () => talk('ingrid', "'2ND PLACE'. It suits you. I always liked an underdog."),
        ],
        ['Is something wrong?', () => talk('ingrid', ["I'm happy you're here. But {0}.", left])],
        ['Give me a moment.', null],
      ],
      ['ingrid', 'Take your time. You usually do.']
    );
  }
  await talk(
    'ingrid',
    'So.',
    'me',
    'So.',
    'ingrid',
    "I'm sure about this. Are you?",
    'me',
    "Completely. It's the only thing I've been sure of all day.",
    'ingrid',
    'Did you bring it?',
    'me',
    'Sealed, in date, and announced to the whole neighbourhood.',
    'ingrid',
    'I know. I heard it from here.'
  );
  // The door closes, and that is all anybody sees.
  drop('condom');
  S.f.end = 3;
  S.x = 850;
  fx('door');
  stand();
  draw();
  await talk(
    'parrot',
    'SAFETY FIRST! SAFETY FIRST!',
    'me',
    'Is he always like this?',
    'ingrid',
    'Ignore him.'
  );
  fx('rustle');
  await wait(1100);
  await talk('parrot', 'READ THE LEAFLET!', 'ingrid', 'GOODNIGHT, KEVIN!');
  await wait(1200);
  S.f.morning = true;
  S.x = 450;
  ui.face = 1;
  fx('ding');
  stand();
  draw();
  await talk(
    'ingrid',
    'Coffee?',
    'me',
    'Please. Is that soup?',
    'ingrid',
    'Lentil soup.',
    'me',
    'How many lentils?',
    'ingrid',
    'One.'
  );
  fx('phone');
  await talk(
    'me',
    "It's my boss. 'Monday was a bank holiday. See you on Tuesday at nine.'",
    'me',
    "I didn't miss work! I'm a responsible adult!",
    'ingrid',
    "It's Tuesday.",
    'me',
    'What time is it?',
    'ingrid',
    'Twenty to ten.',
    'parrot',
    'LATE! LATE! LATE!'
  );
  const n = S.n;
  await curtain(() => {
    load(chapter4(n));
    stand();
    draw();
    card(
      'Get a Life',
      [
        'It is twenty to ten on Tuesday. {0} actions so far, and you started work forty minutes ago. If only you could remember where.',
        n,
      ],
      'Run'
    );
  }, ['Chapter {0}', 4]);
};

export const bringBack = async () => {
  S.f.dog = false;
  S.f.walked = true;
  stand();
  draw();
  await talk(
    'naomi',
    'Manager! Look at you, all muddy and happy!',
    'dog',
    'WOOF!',
    'me',
    'He found mint, chased a duck and insulted a professor.',
    'naomi',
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
    'naomi',
    "Is that a karaoke cable? That's the most rock and roll lead in town.",
    'naomi',
    "Follow the sign to the park. Don't let him near the duck."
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
      "Right there, in front of the Professor. Well. That's what walks are for."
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
