// Chapter 2, Slimy, Yet Satisfying.
import { fx } from '../engine/audio.js';
import { card, curtain } from '../engine/card.js';
import { chat, choose, me, say, talk } from '../engine/dialogue.js';
import { drop, has, take } from '../engine/inventory.js';
import { draw, stand } from '../engine/stage.js';
import { S, chapter3, load, since3, ui } from '../engine/state.js';
import { bringBack, giveMint } from './chapter3.js';

const VERSE = [
  [
    'I woke up this morning and the day was gone...',
    [
      '...so that is why I like potatoes!',
      '...with one sad slipper and my bathrobe on!',
      '...please like and subscribe!',
    ],
    1,
  ],
  [
    'I looked in the freezer, and what did I see?',
    ['...a block of my past looking back at me!', '...it was mostly a freezer!', '...peas!'],
    0,
  ],
  [
    'So hand me that kebab, and hand me it quick...',
    [
      '...my lawyer will be in touch!',
      "...or don't, it's a free country!",
      '...with everything on it, and roll it up thick!',
    ],
    2,
  ],
];

const HECKLE = [
  ['yusuf', "The crowd is two, and one is a dog. You've lost both."],
  ['naomi', "Booo! That didn't rhyme! Even I rhyme!"],
  ['dog', 'Awoooo.'],
];

export const sing = async () => {
  if (since3()) return me('One hit is enough. Always leave them wanting less.');
  const miss = [
    ['micOn', 'a microphone'],
    ['tokenOn', 'a token'],
    ['crowd', 'an audience'],
  ]
    .filter(([f]) => !S.f[f])
    .map(m => m[1]);
  if (miss.length) return me(['A Singmaster 2000. Before I can sing, it needs {0}.', miss]);
  if (!S.f.voice)
    return talk(
      'me',
      'Ahem. KHHRRRKK. Hhhk.',
      'yusuf',
      'The drain makes a better sound. Get something for that throat.',
      'me',
      'I shouted all night. I need a remedy. The old-fashioned, terrifying kind.'
    );
  await talk(
    'yusuf',
    'Ladies, gentlemen and dogs. From the third floor: a person in a bathrobe.',
    'me',
    "This one's called 'Total Eclipse of the Fridge'."
  );
  for (let i = 0, bad = 0; i < VERSE.length; ) {
    const [line, opts, ok] = VERSE[i];
    await say('me', ['♪ {0} ♪', line]);
    const k = await choose(opts, ['♪ {0}', line]);
    await say('me', ['♪ {0} ♪', opts[k]]);
    if (k === ok) {
      i++;
      fx('ding');
    } else {
      fx('boo');
      await talk(...HECKLE[bad++ % 3], 'me', 'Sorry, sorry. From the top of the line.');
    }
  }
  fx('cheer');
  await talk(
    'naomi',
    'WOOOOO! ENCORE!',
    'dog',
    'AWOOOOOO!',
    'yusuf',
    "...I have something in my eye. It's onion. It's not onion.",
    'yusuf',
    'One kebab. With everything. You earned it.'
  );
  S.f.end = 2;
  fx('munch');
  S.x = 520;
  ui.face = 1;
  stand();
  draw();
  await talk(
    'me',
    'It has salad. It has two sauces. I might cry as well.',
    'dani',
    'I heard singing. You came out for food without me?',
    'me',
    'You were horizontal.',
    'dani',
    "So that's one win for you tonight. Two songs all.",
    'me',
    "It's a draw?",
    'dani',
    "It's a draw. Give me a bite and I'll wash your forehead.",
    'yusuf',
    'Same time next Monday?',
    'me',
    'No, no. Tomorrow I quit.',
    'dani',
    'Karaoke?',
    'me',
    "Let's not get carried away."
  );
  const n = S.n;
  await curtain(() => {
    load(chapter3(n));
    stand();
    draw();
    card(
      'Reliving the Past',
      [
        'Two chapters, {0} actions, and a full stomach. It could end here. But someone was listening when you sang.',
        n,
      ],
      'Face the past'
    );
  }, ['Chapter {0}', 3]);
};

export const giveLighter = async () => {
  drop('lighter');
  S.f.voice = true;
  draw();
  await talk(
    'colette',
    "You brought it back! Nobody ever brings it back. But that voice, my love, it's gravel.",
    'colette',
    'Honey, lemon, and something a sailor gave me in Capri. Open.',
    'me',
    'Glk. HHHAAA. I can see through time.',
    'me',
    "La la laaa. Oh! I'm a nightingale!",
    'colette',
    "You're a pigeon. But a loud one."
  );
};

export const askYusuf = async () => {
  if (since3()) {
    return chat(
      () => [
        [
          'My breath could strip paint.',
          () =>
            S.f.fresh
              ? talk('yusuf', 'You smell like a garden. Go!')
              : has('mint')
              ? giveMint()
              : ((S.f.needMint = true),
                talk(
                  'yusuf',
                  "Extra garlic was your choice. You need my mint tea. But I'm out of mint.",
                  'yusuf',
                  "It grows wild in the park. In the dark you'd never find it, unless you had a very good nose with you."
                )),
        ],
        [
          'Do you believe in second chances?',
          () => talk('yusuf', 'My friend, I reheat things for a living.'),
        ],
        ['Goodnight, Yusuf.', null],
      ],
      ['yusuf', 'Goodnight. Stand up straight. It helps with everything.']
    );
  }
  return chat(
    () => [
      [
        'One kebab, please.',
        () =>
          talk(
            'yusuf',
            'Five fifty.',
            'me',
            'I have... a bathrobe.',
            'yusuf',
            "I can see that. It isn't worth five fifty."
          ),
      ],
      [
        'Is there any other way to get a kebab?',
        async () => {
          S.f.contest = true;
          await talk(
            'yusuf',
            'Monday is karaoke night. You sing, the audience claps, you eat for free.',
            'me',
            'What audience?',
            'yusuf',
            "Philosophically, that's your problem.",
            'yusuf',
            "Also, someone stole the microphone, and the machine only takes tokens. I'm out of tokens.",
            'me',
            'So I need a microphone, a token, and an audience.'
          );
        },
      ],
      ['Do you ever sleep?', () => talk('yusuf', 'The spit turns. I turn. One day, one of us will stop.')],
      ["I'll be back.", null],
    ],
    ['yusuf', 'Go with garlic, my friend.']
  );
};

export const askNaomi = async () => {
  if (since3()) {
    if (S.f.dog)
      return S.f.mint
        ? bringBack()
        : talk('naomi', "Back already? Look at that tail. He hasn't had his walk yet.");
    return chat(
      () => [
        [
          'What did she say, exactly?',
          () =>
            talk(
              'naomi',
              "She had kind eyes, that girl. And she knew all the words. She said: 'Tell the bathrobe to charge its phone.'"
            ),
        ],
        S.f.walked
          ? [
              'How is Manager?',
              () => talk('naomi', 'Asleep on his feet. You have a gift.', 'dog', 'Zzz. Woof.'),
            ]
          : [
              'Can I take Manager for a walk?',
              () =>
                talk(
                  'naomi',
                  "Would you? He's been cooped up all night, and I've got a second set to play.",
                  'naomi',
                  "One problem. He ate his lead. Find me something long and strong, and he's all yours."
                ),
            ],
        ['Goodnight, Naomi.', null],
      ],
      ['naomi', 'Goodnight, bathrobe.']
    );
  }
  if (S.f.crowd) return talk('naomi', 'Go on, sing! My foot and I are ready.');
  return chat(
    () => [
      ['Nice song.', () => talk('naomi', "It's three chords. I'm saving up for a fourth.")],
      [
        'Would you come and watch me sing?',
        () =>
          talk(
            'naomi',
            "I'd love to. But my dog ate my left sock, and I can't feel that foot.",
            'dog',
            'Burp.',
            'naomi',
            "I'm not walking anywhere until this foot is dressed."
          ),
      ],
      [
        "What's your dog called?",
        () =>
          talk(
            'naomi',
            'Manager. He takes twenty percent.',
            'me',
            'Of the money?',
            'naomi',
            'Of the sandwiches.'
          ),
      ],
      ['See you later.', null],
    ],
    ['naomi', 'Mind the pigeon. He holds grudges.']
  );
};

export const giveSock = async () => {
  drop('sock');
  await talk(
    'naomi',
    "A sock! It doesn't match the other one at all. It's perfect.",
    'naomi',
    "I owe you one. Where's warm around here?",
    'me',
    'The kebab shop. There might be a show later. I might be the show.',
    'naomi',
    "Manager, get your coat. We're an audience."
  );
  S.f.crowd = true;
  draw();
};

export const giveHalf = async () => {
  drop('half');
  S.f.charger = true;
  take('charger');
  draw();
  await talk(
    'dani',
    'You saved me half? HALF? I take back everything I wrote on your forehead.',
    'me',
    'I need your charger. Ingrid left me a message.',
    'dani',
    'Lentil Ingrid? Take it. Take anything. Go!'
  );
};
