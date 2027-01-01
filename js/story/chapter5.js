// Chapter 5, Lights Out.
import { fx } from '../engine/audio.js';
import { card, curtain, gameOver } from '../engine/card.js';
import { chat, choose, me, say, talk } from '../engine/dialogue.js';
import { drop, has, take } from '../engine/inventory.js';
import { draw, go, stand } from '../engine/stage.js';
import { $, S, calm, chapter6, load, ui, wait } from '../engine/state.js';
import { visit } from './chapter4.js';

export const everyoneUp = () =>
  ['ingridUp', 'coletteUp', 'naomiUp', 'daniUp', 'yusufUp', 'ball', 'fire'].every(f => S.f[f]);

export const together = () => (everyoneUp() ? finale() : undefined);

export const climb = async () => {
  if (S.f.shoes) {
    S.f.shoes = false;
    take('shoes');
    stand();
    draw();
    return talk(
      'ingrid',
      'On my shoulders? In THOSE shoes? Take them off.',
      'me',
      "They're Enzo's. They've seen worse. ...All right, all right.",
      'ingrid',
      'Now. Up you go. Ask me again before I change my mind.'
    );
  }
  await talk(
    'ingrid',
    'Three, two... UP! What have you been EATING?',
    'me',
    'You know exactly what. Wait there!',
    'ingrid',
    'Where would I GO?'
  );
  S.f.out5 = true;
  go('landing', 560);
  await me(
    "Third floor. I know this landing. I've been lost on it before.",
    "Everyone's stuck in the dark. But the stars must be incredible tonight.",
    "That's it. The roof! I'll get everybody up to the roof.",
    "We'll need light, music and something to eat. And company. Starting with whoever's in that lift."
  );
};

const remember = async () => {
  await me('Knock, knock.');
  fx('door');
  await visit('opening', 'enter');
  drop('shoes');
  ui.visit = ['open', '', true];
  fx('take');
  draw();
  await talk(
    'colette',
    'His shoes. You even cleaned them.',
    'me',
    'That was the rain.',
    'colette',
    'Capri, 1974. The lights went out, and everybody went home. Everybody except one sailor in very shiny shoes.',
    'colette',
    'After that, we danced in every power cut. In 1988 there were nine. What a year!',
    'me',
    'I have something in both eyes. Again.',
    'colette',
    'And here I am, hiding from a blackout behind a door. Enzo would laugh at me.'
  );
  S.f.shoes = true;
  S.f.coletteUp = true;
  ui.visit = ['open', ''];
  take('lighter');
  stand();
  draw();
  await talk(
    'colette',
    "Keep the shoes on. Tonight they dance. And take my lighter, you'll need it. I'll see you on the roof!"
  );
  fx('door');
  await visit('closing', 'leave');
  ui.visit = null;
  draw();
};

const LASTLINE = "The lights all went out, but it wasn't my fault...";
const RHYMES = [
  '♪ You plugged in that thing, and it blew up the street!',
  '♪ The whole city stopped like a horse with a halt!',
  '♪ So pass me the kebab, and pass me the salt!',
];

export const finale = async () => {
  S.f.finale = true;
  S.x = 390;
  ui.face = 1;
  stand();
  draw();
  await talk(
    'ingrid',
    'Look up.',
    'me',
    '...Wow. Were they always there?',
    'colette',
    'Always. We just leave the lights on.',
    'me',
    'On Monday I needed four things. Something to smoke, papers, a filter and fire. All for me.',
    'me',
    'Tonight it was light, music, food and company.',
    'colette',
    'Same recipe. Better party.',
    'dani',
    'THE TIE-BREAKER! One verse each. Kevin is the judge.',
    'parrot',
    'I AM THE LAW!',
    'dani',
    ['♪ {0}', LASTLINE]
  );
  for (;;) {
    const k = await choose(RHYMES, ['♪ {0}', LASTLINE]);
    await say('me', RHYMES[k]);
    if (k === 2) break;
    fx('sad');
    await say('parrot', k ? 'A HORSE WITH A WHAT? AGAIN!' : 'THAT DOES NOT RHYME! AGAIN!');
  }
  fx('cheer');
  await talk(
    'parrot',
    "IT'S A DRAW!",
    'dani',
    'A draw? In a TIE-breaker?',
    'me',
    'So we need another tie-breaker.',
    'ingrid',
    'He needs another tie.',
    'dani',
    "Oh! I found this down the back of the sofa. It's the last one in the building. You take it.",
    'me',
    'A joint. After all this.'
  );
  await lastChoice();
};

const ENDINGS = [
  async () => {
    S.f.smoke = true;
    stand();
    draw();
    fx('flick');
    await talk(
      'me',
      'Ahhh...',
      'me',
      "You know what? It's... fine. It's just a joint.",
      'colette',
      'It always was, child.'
    );
    S.f.lit = true;
    fx('power');
    draw();
    await talk(
      'ingrid',
      'Oh. The lights are back.',
      'naomi',
      'Booo!',
      'yusuf',
      'Turn it off!',
      'dani',
      'Should I... plug the karaoke in again?',
      'parrot',
      'DO IT!'
    );
    S.f.lit = false;
    fx('door');
    draw();
    await talk('me', 'Much better.');
    return [
      'Five chapters and {0} actions for one joint. It was fine. But smoke goes up, and somebody up there was breathing in.',
      S.n,
    ];
  },
  async () => {
    await talk(
      'me',
      'One joint, seven people. Pass it round.',
      'yusuf',
      'Just one. For the meat.',
      'naomi',
      'For the music.',
      'colette',
      'For Enzo.',
      'novak',
      'Zzz... *puff* ...Zzz.',
      'dani',
      "And back to you! Oh. There's nothing left.",
      'ingrid',
      'You did all that, and you gave it away.',
      'me',
      'Best joint I never smoked.',
      'ingrid',
      'Come here, bathrobe.'
    );
    fx('cheer');
    return [
      'You crossed five chapters in {0} actions for one joint, and gave it away. The smoke went even further than the joint did.',
      S.n,
    ];
  },
  async () => {
    await talk(
      'me',
      'No. You know what? I quit.',
      'dani',
      "You CAN'T quit!",
      'me',
      'Watch me. Into the barbecue it goes.'
    );
    S.f.haze = true;
    fx('flick');
    draw();
    await talk(
      'yusuf',
      'The meat has... a new flavour.',
      'pigeon',
      'Cooooooo.',
      'parrot',
      'I CAN SEE THE LENTIL!',
      'novak',
      'Zzz. Hee hee. Zzz.',
      'ingrid',
      'You got the whole neighbourhood high.',
      'me',
      "I've never quit so hard in my life."
    );
    return [
      'You finally quit, after {0} actions, and took the whole neighbourhood with you. The smoke got as far as Saturn. Then Saturn came to you.',
      S.n,
    ];
  },
];

// What 'Game over' adds when you don't smoke the joint.
const OVER = [null, 'You gave it away. That is how you win this one.', 'You quit. The rest of the neighbourhood just started.'];

const abduct = async (text, over) => {
  S.f.ufo = 'coming';
  fx('beam');
  draw();
  await talk(
    'ingrid',
    'Look up. No. MORE up.',
    'dani',
    'Is this still the tie-breaker?',
    'colette',
    'In 1974 they were smaller.',
    'me',
    "It's stopping. Right over my... oh no."
  );
  S.f.ufo = 'here'; // or it would fly in again when the beam is drawn
  S.f.beam = true;
  draw();
  await talk('parrot', 'TAKE THE BATHROBE! LEAVE THE BIRD!', 'me', 'Yusuf! Save me some of that m...');
  fx('beam');
  if (!calm)
    $('me').animate(
      [
        { opacity: 1 },
        { opacity: 1, offset: 0.7 },
        { transform: `translate(${S.x}px,130px) scale(.2)`, opacity: 0 },
      ],
      1700
    );
  await wait(1600);
  S.f.asleep = true; // hides the player
  S.f.beam = false;
  S.f.ufo = 'away';
  stand();
  draw();
  await talk('ingrid', 'Bathrobe?', 'dani', 'So... do I win?');
  const wake = () => {
    load(chapter6(S.n));
    ui.face = 1;
    stand();
    draw();
    card('Take Me to Your Dealer', text, 'Open your eyes');
  };
  await (over ? gameOver(wake, '...or is it?', over) : curtain(wake, ['Chapter {0}', 6]));
};

const lastChoice = async () => {
  const k = await choose(
    ['Smoke it', 'Pass it round', 'Quit, for real this time'],
    'The last joint in the building. What do you do?'
  );
  await abduct(await ENDINGS[k](), OVER[k]);
};

const needScraps = () => !S.f.naomiUp && !has('scrap'); // Yusuf may leave the shop before you ask him

const takeCushion = async () => {
  if (S.f.cushion) return me('One cushion is enough. The others are holding the sofa together.');
  S.f.cushion = true;
  take('cushion');
  draw();
  await me("I'll borrow a cushion. Something down the back of the sofa went 'clink'. Not now.");
};

export const things5 = {
  ingrid: {
    x: () => (S.room === 'roof' ? 500 : 520),
    look: () =>
      me(
        S.room === 'roof'
          ? "Ingrid, looking at the stars. I'm looking at Ingrid."
          : "Ingrid. Calm in a crisis. She's had practice. With me."
      ),
    use: () =>
      S.room === 'roof'
        ? talk('ingrid', everyoneUp() ? "Everyone's here." : "It's beautiful up here. Who else can we get?")
        : chat(
            () =>
              [
                S.f.hatch
                  ? [
                      'Can you lift me up to the hatch?',
                      async () => {
                        await climb();
                      },
                    ]
                  : [
                      'Do you have something small and pointy?',
                      () => {
                        if (has('pin'))
                          return talk('ingrid', "You have my hairpin. That's all the pointy I've got.");
                        take('pin');
                        draw();
                        return talk(
                          'ingrid',
                          'A hairpin. My hair will never be the same.',
                          'me',
                          'Your hair is heroic.'
                        );
                      },
                    ],
                ['Are you scared?', () => talk('ingrid', 'Of the dark? No. Of Kevin in a small space? Yes.')],
                ["We'll be fine.", null],
              ].filter(() => !S.f.out5),
            ['ingrid', 'Said the person who got lost on a landing.']
          ),
  },
  parrot: {
    n: 'Kevin',
    x: () => (S.room === 'roof' ? 800 : 640),
    look: 'Kevin. He was quiet for a whole second, once.',
    use: () =>
      S.room === 'roof'
        ? talk('parrot', 'FREEDOM! ...IT IS COLD!')
        : talk('parrot', 'PRESS THE BUTTON! PRESS ALL THE BUTTONS!'),
  },
  toKitchen2: {
    n: 'your flat',
    look: "Home. Dani's in there, in the dark, feeling guilty.",
  },
  coletteDoor: {
    x: 440, // leaves her room to come out
    look: "Madame Colette's door. There's a tiny orange glow through the keyhole.",
    use: () =>
      S.f.coletteUp
        ? me("She's already on the roof. Eighty-one, and she took the ladder two steps at a time.")
        : talk(
            'me',
            'Knock, knock. Blackout party on the roof!',
            'colette',
            "No, thank you. I don't go out in the dark. Not since Enzo.",
            'me',
            'She sounds sad. And I still have something of his.'
          ),
    on: { shoes: remember },
  },
  lift: {
    look: () =>
      me(
        S.f.ingridUp
          ? 'Empty. It did one good thing, and now it can rest.'
          : 'The doors are shut, and the lift is stuck just below. I can hear Kevin.'
      ),
    use: () =>
      S.f.ingridUp
        ? me("I think we'll all take the stairs for a few years.")
        : talk(
            'me',
            'Are you two all right in there?',
            'parrot',
            'NO!',
            'ingrid',
            'There must be a way to wind this thing up by hand. Try the roof!'
          ),
  },
  switch: {
    look: "Dead. And for once, it isn't because of my crust.",
    use: () => me("Click. Click. Nothing. The whole street's out."),
    on: {},
  },
  toStreet: {
    look: 'Three floors down in total darkness. My knees know the way by now.',
    use: () => go('street', 90),
  },
  toLanding2: { look: 'Number 7. Dark, like all the other numbers.' },
  atm: {
    look: "The screen's black. So is my balance.",
    use: () => me("No power. For one night, nobody can tell me I'm broke."),
  },
  pigeon: {
    look: "The pigeon. Even he's looking up.",
    use: () => talk('pigeon', 'Coo.', 'me', 'I know. Lots of them.'),
  },
  toPharmacy: {
    look: "Closed. No loudspeaker tonight. He's shouting by hand.",
    use: () => talk('jensen', 'WE ARE CLOSED! MIND THE STEP!'),
  },
  corner: {
    look: "Ingrid's street. But Ingrid's in my lift.",
    use: () => me("There's nobody home. She's stuck in my lift, and that's where I'm needed."),
  },
  toPark: {
    look: 'The park was total darkness BEFORE the blackout.',
    use: () => me('No. The duck can have it tonight.'),
  },
  poster2: { look: "'MONDAY KARAOKE.' I can't read it in the dark. I just know it by heart." },
  shop: {
    look: "Planet Kebab without its sign. It's just a planet now.",
    use: () => me("It's dark in there, but something still smells wonderful."),
  },
  toShop: { look: "Open. It's always open. He doesn't know another way." },
  yusuf: {
    x: () => (S.room === 'roof' ? 690 : 600),
    look: () =>
      me(
        S.room === 'roof'
          ? "Yusuf, with real fire. I've never seen anyone so happy."
          : 'Yusuf. Turning forty kilos of meat by hand.'
      ),
    use: () => {
      if (S.room === 'roof') {
        if (!needScraps()) return talk('yusuf', 'Real fire! Tonight, everybody eats. No tokens.');
        take('scrap');
        draw();
        return talk(
          'yusuf',
          'Real fire! Tonight, everybody eats. No tokens.',
          'me',
          'Do you have any scraps for a dog?',
          'yusuf',
          'For Manager? The best. Go and get him, and Naomi too!'
        );
      }
      return chat(
        () =>
          [
            [
              'What happens to all that meat?',
              () =>
                talk(
                  'yusuf',
                  'No power, no spit. I turn it by hand. In one hour it stops being dinner and becomes a science project.'
                ),
            ],
            S.f.fire
              ? [
                  "There's a real fire on the roof!",
                  async () => {
                    fx('cheer');
                    await talk(
                      'yusuf',
                      "REAL fire? Like my grandfather? Out of my way! Tonight it's free for everybody!"
                    );
                    S.f.yusufUp = true;
                    fx('door');
                    draw();
                    await talk('me', 'He ran. With a whole kebab on his shoulder. He RAN.');
                  },
                ]
              : [
                  'Bring it up to our roof! We have a barbecue.',
                  () =>
                    talk(
                      'yusuf',
                      'Is it lit?',
                      'me',
                      '...Not yet.',
                      'yusuf',
                      "A cold barbecue is just a sad table. Light it, and I'll bring the whole spit."
                    ),
                ],
            S.f.naomiUp
              ? [
                  "Nice night, isn't it?",
                  () => talk('yusuf', 'First time I see stars from this door. I thought they closed.'),
                ]
              : [
                  'Do you have any scraps for a dog?',
                  () => {
                    if (has('scrap')) return talk('yusuf', 'You already have some. Unless YOU ate them.');
                    take('scrap');
                    draw();
                    return talk('yusuf', 'For Manager? The best. He is my most honest customer.');
                  },
                ],
            ['Keep turning!', null],
          ].filter(() => !S.f.yusufUp),
        ['yusuf', 'I have been turning since 1993.']
      );
    },
    on: {},
  },
  spit: {
    look: () =>
      me(
        S.f.yusufUp
          ? "An empty spit. It's gone to a better place. Our roof."
          : "It's only turning because Yusuf is."
      ),
    use: () => {
      if (S.f.yusufUp && needScraps()) {
        take('scrap');
        draw();
        return me('Yusuf left some scraps in the tray. Manager would follow these anywhere.');
      }
      return S.f.yusufUp ? me('Nothing left but the smell.') : talk('yusuf', 'Hands.', 'me', 'Sorry.');
    },
  },
  machine: {
    look: 'The Singmaster 2000. Dark and silent.',
    use: () => me('No power. The rematch will have to happen without it.'),
  },
  table2: { look: 'An empty table. Everybody has somewhere better to be.' },
  naomi: {
    x: () => (S.room === 'roof' ? 700 : 360),
    look: "Naomi. She's the only thing on this street that still works.",
    use: () =>
      S.room === 'roof'
        ? talk('naomi', "Best stage I've ever had. No exit, but still.")
        : chat(
            () => [
              [
                'Come and play on our roof! We need music.',
                () =>
                  talk(
                    'naomi',
                    "A roof, in a blackout? I'd love to. But Manager's afraid of dark stairs, and I don't leave without Manager.",
                    'naomi',
                    "He'd only follow you for one thing, and it's on that spit."
                  ),
              ],
              [
                'Where did everyone go?',
                () =>
                  talk('naomi', 'Home, to look for candles. They left their chips. Manager handled that.'),
              ],
              ['Stay here.', null],
            ],
            ['naomi', "Where would I go? The metro's stopped in a circle."]
          ),
    on: {},
  },
  dog: {
    x: () => (S.room === 'roof' ? 540 : 360),
    look: () =>
      me(
        S.room === 'roof'
          ? 'Manager. Head of security, asleep on my foot.'
          : "Manager. He's looking at the dark, then at me. He isn't convinced by either."
      ),
    on: {
      scrap: async () => {
        drop('scrap');
        draw();
        await talk(
          'dog',
          'WOOF! *munch* WOOF!',
          'naomi',
          "He's off! Up the stairs! Wait for me, you fluffy traitor!"
        );
        S.f.naomiUp = true;
        fx('door');
        draw();
      },
    },
  },
  toStreet2: { look: 'Outside: cold, dark, and for once, full of stars.' },
  disco: {
    look: "The disco ball. Without light, it's just a ball with ideas.",
    use: () => me('Too high for me. Dani hung it up there at four in the morning, and only Dani knows how.'),
  },
  toBed: {
    look: "My room. It's warm and dark in there. It's a trap.",
    use: () => me("If I go in there, I'll lie down, and this story ends in bed. Again."),
  },
  toBalcony: {
    look: 'You can see some of the stars from there. I want all of them.',
    use: () => me("The balcony's too small for what I have in mind."),
  },
  fuse: {
    look: "All the switches are fine. It isn't us. It's EVERYONE.",
    use: () => me("I can't fix a whole city from here. I can hardly fix toast."),
  },
  karaoke: {
    look: 'The Singmaster 3000. It has finally defeated the city.',
    use: () => me("It's still warm. I'm not touching it. It knows what it did."),
  },
  cushion: { use: takeCushion },
  sofa: {
    look: () =>
      me(
        S.f.cushion
          ? "The sofa, minus one cushion. You can see things down there. I won't."
          : 'Good cushions, this sofa. One of them is even clean.'
      ),
    use: takeCushion,
  },
  pizza: {
    look: 'An empty pizza box. The crusts have all found work.',
    use: async () => {
      S.f.box = true;
      take('box');
      draw();
      await me('Dry card, soaked in old cheese. This would burn for a week.');
    },
  },
  packet: {
    look: "Empty. It's been empty since chapter one.",
    use: () => me('Still empty. I check it the way other people check their phones.'),
  },
  toLiving2: { look: 'The living room. It smells of burnt karaoke.' },
  kwindow: { look: 'Not one light in the whole street. Even the neighbours have gone quiet.' },
  dani: {
    n: 'Dani',
    x: () => (S.room === 'roof' ? 790 : 380),
    look: () =>
      me(
        S.room === 'roof'
          ? 'Dani. Forgiven, and already bragging about it.'
          : 'Dani, sitting very still, next to a smoking karaoke machine.'
      ),
    use: () =>
      S.room === 'roof'
        ? talk('dani', "I turned off a city, and it's the best party I've ever thrown.")
        : chat(
            () =>
              [
                [
                  'What did you DO?',
                  () =>
                    talk(
                      'dani',
                      'I plugged in the karaoke. Then the street went dark. Then the next street. Then all of them. It was like a wave.',
                      'me',
                      'At a concert?',
                      'dani',
                      'At a very sad concert.'
                    ),
                ],
                S.f.naomiUp
                  ? [
                      "Naomi's on the roof. The tie-breaker is ON!",
                      async () => {
                        await talk(
                          'dani',
                          "Live music? No machine? Then I can't break anything!",
                          'dani',
                          'Wait. We need the disco ball. Hold the sofa.'
                        );
                        S.f.disco = true;
                        take('disco');
                        draw();
                        await talk('dani', "Got it! You carry the ball, I'll carry the guilt.");
                        S.f.daniUp = true;
                        fx('door');
                        draw();
                      },
                    ]
                  : [
                      'Come up to the roof!',
                      () =>
                        talk(
                          'dani',
                          "No power, no music. No music, no tie-breaker. And without a tie-breaker, I'm just the person who broke the city.",
                          'me',
                          'What if I find you some music?',
                          'dani',
                          'Real music? Then maybe.'
                        ),
                    ],
                ["Don't touch anything.", null],
              ].filter(() => !S.f.daniUp),
            ['dani', "I'm sitting on my hands."]
          ),
    on: {},
  },
  novak: {
    x: 400,
    look: "Novak, asleep in a deckchair. Nobody can ring his buzzer tonight. It's the best night of his life.",
    use: () =>
      me(
        S.f.crank
          ? "He's smiling. I've never seen his teeth before."
          : "His pillow is an iron handle. If I just pull it out, he'll wake up, and then he'll be Novak again."
      ),
    on: {
      cushion: async () => {
        drop('cushion');
        S.f.crank = true;
        take('crank');
        draw();
        await talk(
          'me',
          'Slowly... slowly... and swap.',
          'novak',
          'Zzz. Five stars. Zzz.',
          'me',
          'Second time this week. I should put it on my CV.'
        );
      },
    },
  },
  colette: {
    x: 420,
    look: 'Madame Colette, in the dark, on a roof, tapping one foot.',
    use: () =>
      talk(
        'colette',
        everyoneUp() ? 'Now, THIS is a blackout.' : "Lovely. Now hurry up with the rest, I'm eighty-one."
      ),
    on: {},
  },
  cat: {
    n: 'the cat',
    x: 430,
    look: "He isn't our cat. He isn't hers either. He came for the meat.",
    use: () => talk('cat', 'Prrr.'),
    on: {},
  },
};
