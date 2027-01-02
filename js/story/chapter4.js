// Chapter 4, Get a Life.
import { fx } from '../engine/audio.js';
import { card, curtain } from '../engine/card.js';
import { chat, choose, me, say, talk } from '../engine/dialogue.js';
import { drop, has, take } from '../engine/inventory.js';
import { draw, go, stand } from '../engine/stage.js';
import { S, chapter5, load, ui, wait } from '../engine/state.js';

export const undressed = () =>
  [
    ['blazer', 'a jacket'],
    ['tie', 'a tie'],
    ['shoes', 'proper shoes'],
  ]
    .filter(([f]) => !S.f[f])
    .map(x => x[1]);

const REVIEW = [
  [
    'What did you do on Monday, exactly?',
    [
      'I rolled a joint. It took all day.',
      'I sourced four parts from different suppliers and built a prototype.',
      'Nothing. And I can prove it.',
    ],
    1,
    'Initiative. On a Monday. I like it.',
  ],
  [
    'And in the evening?',
    [
      'I gave a live presentation. They asked for an encore.',
      'I sang for a kebab.',
      'I had a long talk with a pigeon.',
    ],
    0,
    'An encore! In this company!',
  ],
  [
    'And overnight?',
    [
      'Somebody in a bathrobe never tells.',
      'I slept with my... I slept.',
      'I repaired a key relationship, following every safety procedure.',
    ],
    2,
    'Procedures. Music to my ears.',
  ],
  [
    'Last question. What is your job here?',
    ['I leverage synergies.', "I'm the one who does the... thing.", 'Honestly? I have no idea.'],
    2,
    'At last. An honest answer.',
  ],
];

const FROWN = [
  'Too much detail. Try that again, in office language.',
  'My grandfather is frowning. Look at him. Again.',
  'I nearly raised my voice just then. Try again.',
];

export const askRao = async () => {
  if (S.f.tester) return talk('rao', 'Batch nine, Head of Testing. It is not going to smoke itself.');
  await talk(
    'rao',
    'Close the door. Softly. SOFTLY.',
    'rao',
    'Your card says 8:58. Novak says nine. So, let us talk about your Monday.'
  );
  for (let i = 0, bad = 0; i < REVIEW.length; ) {
    const [q, opts, ok, yes] = REVIEW[i];
    await say('rao', q);
    const k = await choose(opts, q);
    await say('me', opts[k]);
    if (k === ok) {
      i++;
      fx('ding');
      await say('rao', yes);
    } else {
      fx('sad');
      await say('rao', FROWN[bad++ % 3]);
    }
  }
  await talk(
    'rao',
    'You are our weed tester. This is the Green Lab. We pay you to smoke.',
    'me',
    'You pay me... to SMOKE? Yesterday it took me all day to find ONE joint!',
    'me',
    "So that's why everyone's whispering?",
    'rao',
    'They clock in at nine. They smoke at five past. By ten, there is nobody left awake.',
    'rao',
    'Shhh! On Monday, a bank holiday, you built a prototype and tested it at home. Nobody asked you to.',
    'rao',
    'That is a whole evening of voluntary overtime. I have never seen such dedication.',
    'rao',
    'As of today, you are our Head of Testing.'
  );
  fx('door');
  S.f.guest = true;
  draw();
  await talk(
    'ingrid',
    'Can you keep it down in here? These walls are like paper.',
    'me',
    'Ingrid?! What are you doing at my work?',
    'ingrid',
    "I live here. That's my living room, behind the wall.",
    'me',
    'But I took the METRO!',
    'ingrid',
    "It's a circle line. You went all the way round.",
    'me',
    '...Novak. Lentil. Green Lab. It was on the BUZZER.',
    'rao',
    'Shhh. The Head of Testing has work to do.',
    'ingrid',
    "I'll be behind the wall. Try to get promoted more quietly."
  );
  fx('door');
  S.f.guest = false;
  S.f.tester = true;
  draw();
  await talk(
    'me',
    'Right. Yes. Where do I start?',
    'rao',
    'With the box. Batch nine, our new strain. So far, no tester has ever come back to complain.'
  );
};

// The end of the chapter: batch nine takes you, and everyone who breathes it in, somewhere else.
export const testBatch = async () => {
  if (!S.f.opened) {
    S.f.opened = true;
    fx('rustle');
    draw();
    await talk('me', 'All this cardboard... for ONE joint?', 'rao', 'The rest is secrecy.');
  }
  if (await choose(['Smoke it. For science.', 'Give me a minute.'], 'Test batch nine?'))
    return me("I've never been paid for this before. I want to enjoy the moment.");
  S.f.smoke = true;
  stand();
  fx('flick');
  await me('Ahhh... Pine. Lemon. And a hint of... lift music?');
  S.f.guest = true;
  fx('door');
  draw();
  await talk(
    'ingrid',
    "What IS that? It's coming straight through the wall. Kevin's singing.",
    'parrot',
    'GOING UP!'
  );
  S.f.fading = true;
  draw();
  await talk(
    'me',
    'Ingrid? I can see the door through you.',
    'rao',
    'Ah. That will be the side effect.'
  );
  S.f.guest = false;
  S.f.asleep = true; // hides the player
  fx('beam');
  stand();
  draw();
  await wait(1500);
  await talk('rao', 'Magnificent.', 'rao', 'Now... where did they go?');
  const n = S.n;
  await curtain(() => {
    load(chapter5(n));
    stand();
    draw();
    card(
      'Lights Out',
      [
        'It took you {0} actions to get to batch nine. It took batch nine one puff to get to you. Now it is evening. Probably.',
        n,
      ],
      'Open your eyes'
    );
  }, ['Chapter {0}', 5]);
};

export const board = async () => {
  fx('train');
  await wait(900);
  go('office', 130);
  if (!S.f.office) {
    S.f.office = true;
    await me('Mary Jane Street. This is it! ...Why is everyone whispering?');
  }
};

export const takeTrain = async () => {
  if (!S.f.pass) return me("There's a barrier between me and that train. It wants a ticket.");
  if (S.f.wedge) return board();
  fx('beep');
  await talk(
    'tannoy',
    'DOORS CLOSING.',
    'me',
    "Ow! They shut on my nose. Again. They've been doing it all morning.",
    'me',
    "I need something small and hard as stone to hold them open. I feel like I've had this thought before."
  );
};

export const askNovak = () =>
  S.f.novak
    ? talk('novak', 'Zzz.', 'me', "He's working so hard.")
    : talk(
        'novak',
        "Shhh. You're late. And I haven't slept. Some idiot kept ringing buzzers at midnight.",
        'me',
        'Terrible. People are terrible.'
      ).then(() =>
        chat(
          () => [
            [
              'Could you tell the boss I came in at nine?',
              () =>
                talk(
                  'novak',
                  "Lie? Now? I'm crashing. My hands are shaking, and the stapler is starting to look delicious.",
                  'me',
                  'Have you had breakfast?',
                  'novak',
                  'Twice. And then the plant on my desk. I need sugar. A disgusting amount of sugar.'
                ),
            ],
            [
              'What do we do here, exactly?',
              () => talk('novak', 'Ha. Good one.', 'me', 'Ha ha. Yes. But, really.', 'novak', 'Ha.'),
            ],
            ['Hang in there, Novak.', null],
          ],
          ['novak', "I'll hang in. I can't promise anything about the stapler."]
        )
      );

const swapTie = async () => {
  drop('teddy');
  S.f.tie = true;
  fx('take');
  stand();
  draw();
  await talk(
    'me',
    'Slowly... slowly... and swap.',
    'dani',
    'Mmm. Cosy.',
    'me',
    'I have a tie! And Dani has a captain. Everybody wins.'
  );
};

// Madame Colette at her door, see ui.visit.
export const visit = async (...v) => {
  ui.visit = v;
  draw();
  await wait(900);
};

// What the old rooms say and do the morning after. Anything missing here works as it always did.
export const things4 = {
  ingrid: {
    look: 'Ingrid. Morning hair. Best hair.',
    use: () =>
      chat(
        () => [
          S.f.blazer
            ? ['How do I look?', () => talk('ingrid', 'Like a lawyer who lost a bet.')]
            : [
                'Do you have a jacket I could borrow?',
                () => {
                  S.f.asked = true;
                  return talk(
                    'ingrid',
                    'My blazer, behind the bedroom door. It has shoulder pads. Respect them.'
                  );
                },
              ],
          [
            'Do you remember what my job is?',
            () =>
              talk(
                'ingrid',
                'You told me once. I fell asleep.',
                'me',
                'That boring?',
                'ingrid',
                'No, you were just very convincing.'
              ),
          ],
          ['See you tonight?', null],
        ],
        ['ingrid', 'Tonight. Bring a second lentil.']
      ),
  },
  bedroomDoor: {
    look: "The bedroom. There's a blazer hanging behind the door.",
    use: async () => {
      if (S.f.blazer) return me("If I go back in there, I'll never get to work.");
      if (!S.f.asked) return me("I shouldn't go through her things. I'll ask Ingrid first.");
      S.f.blazer = true;
      fx('take');
      stand();
      draw();
      await me('Navy blue, with shoulder pads. I look like I could merge two companies.');
    },
  },
  photo: { look: 'The two of us at our first concert. We should take a new one. Not today.' },
  sofa2: { use: () => me("No sitting. I'm late. I'm so late that sitting has a different name now.") },
  parrot: {
    look: 'Kevin. Still under the blanket. Still counting the minutes.',
    use: () => talk('parrot', 'LATE! LATE! LATE!', 'me', 'Thank you, Kevin.'),
  },
  toPorch2: { look: 'Out into the daylight. On purpose.' },
  window2: {
    n: "Ingrid's window",
    look: "Her window, in the sun. She's waving! No, that's Kevin's blanket.",
    use: () => me("I waved. Novak's window waved back. Strange building."),
  },
  buzzer: {
    look: "'Novak', a lentil, and 'Green Lab'.",
    use: () =>
      me(
        'Novak. Lentil. Green Lab.',
        'Green Lab... Why does that ring a bell?',
        "...Because it's a buzzer. Come on, I'm late."
      ),
  },
  toIngrid: { look: 'Number 12. Half an hour ago I was in there with coffee.' },
  toStreet4: { look: 'Towards home, a tie, and the metro.' },
  corner: { look: "Ingrid's street. I'm smiling at a corner." },
  toPharmacy: {
    n: 'the pharmacy',
    look: "The day shift has a normal voice. I don't trust it.",
    use: () => me('I have everything I need from there. For now.'),
  },
  toShop: {
    look: "'Asleep', says the sign.",
    use: () => me('Closed until noon. So Yusuf does sleep. The spit won, for once.'),
  },
  shop: {
    look: 'Planet Kebab, with the lights off. Like seeing a teacher at the beach.',
    use: () => me("Kebab for breakfast? I'm late. ...I'll come back at noon."),
  },
  poster2: {
    look: "'MONDAY KARAOKE.' It's Tuesday. I'm a former star.",
    use: () => me("Someone has written 'BATHROBE WAS HERE' on it. It wasn't me."),
  },
  pigeon: {
    look: "The pigeon. He's wearing the same thing as yesterday too.",
    use: () => talk('pigeon', 'Coo.', 'me', 'Yes, I know what time it is.'),
  },
  toLanding2: { look: 'Home. Three floors up, then three floors down. Before breakfast.' },
  toStreet: {
    look: 'Daylight comes up the stairs. I can see every step I nearly fell down.',
    use: () => go('street', 90),
  },
  switch: {
    look: () =>
      me(
        S.f.light
          ? 'The crust held all night. The light never went off. Not once.'
          : "Back to normal. It's broken, the way we like it."
      ),
    use: async () => {
      if (!S.f.light) return me("Leave it dark. Madame Colette's finally asleep.");
      S.f.light = false;
      fx('click');
      take('crust');
      draw();
      await me('Out you come. Click. Dark.', "This crust is even harder now. I'm keeping it. It has a gift.");
    },
    on: { crust: () => me("Put it back? She'd never forgive me.") },
  },
  coletteDoor: {
    x: 440, // leaves her room to come out
    use: async () => {
      if (S.f.shoes) return me('I can hear her snoring. She sounds like a small motorbike.');
      if (S.f.light)
        return talk(
          'me',
          'Knock, knock.',
          'colette',
          "WHO IS IT? I haven't slept! Some genius jammed the landing light, and it shines through my keyhole!",
          'me',
          'What a monster. I will... find that person.'
        );
      await me('Knock, knock.');
      fx('door');
      await visit('opening', 'enter');
      await talk(
        'colette',
        'It is dark! At last! Bless you, child. Ask me for anything.',
        'me',
        'Do you have any proper shoes?',
        'colette',
        'Wait there. I have just the pair.'
      );
      await visit('open', 'leave');
      await visit('open', 'enter', true);
      await say(
        'colette',
        "My Enzo's dancing shoes. Capri, 1974. Brown patent leather. Walk like you mean it."
      );
      S.f.shoes = true;
      ui.visit = ['open', ''];
      fx('take');
      stand();
      draw();
      await talk(
        'me',
        "They fit! They're also very loud.",
        'colette',
        "Then go down on tiptoe. I'm off to bed."
      );
      fx('door');
      await visit('closing', 'leave');
      ui.visit = null;
    },
  },
  toKitchen2: { look: 'Flat 3B. No lentils left.' },
  kwindow: { look: "Morning. An actual morning. I'd heard about these." },
  cupboard: {
    look: "Empty. The lentil is soup now. It's what it would have wanted.",
    use: () => me('Empty. Goodbye, little one. You saved a relationship.'),
  },
  fridge: { use: () => me('Breakfast: mustard. No. I have a career to save.') },
  pizza: { use: () => me('No more crusts. One of them has already changed my life.') },
  dani: {
    look: () =>
      me(
        S.f.tie
          ? 'Dani, asleep under Captain Buttons. They look happy together.'
          : "Dani, asleep, with a tie over both eyes. It's the only tie in the flat."
      ),
    use: async () => {
      if (S.f.tie) return talk('dani', 'Mmf... encore...', 'me', 'Sleep well, champion.');
      const k = await choose(
        [
          'Just pull the tie off',
          has('teddy') ? 'Swap the tie for the teddy bear' : 'Swap the tie for my sunglasses',
          'Leave Dani in peace',
        ],
        'Dani is using the only tie as a sleeping mask.'
      );
      if (k === 0)
        return talk(
          'dani',
          'AAAH! LIGHT! Put it back! PUT IT BACK!',
          'me',
          'Sorry! Sorry. It needs to be dark in there.'
        );
      if (k === 2) return me('Peaceful. Untroubled. Fully employed by nobody. I envy that.');
      if (!has('teddy'))
        return me(
          "No. It's sunny out, and I need them more. Something else, then. Something soft to cuddle."
        );
      return swapTie();
    },
    on: { teddy: () => swapTie() },
  },
  teddy: {
    look: 'Captain Buttons. He has no glasses, no job and no worries.',
    use: async () => {
      S.f.bear = true;
      take('teddy');
      draw();
      await me(
        'Come with me, Captain. I have a job for you. That makes one of us who knows what his job is.'
      );
    },
  },
  packet: { use: () => me("Not now. I'm a professional, somewhere.") },
  toBalcony: {
    look: 'The sun is back. It wants its rematch.',
    use: () => me("No time for views. I'm late, and the sun and I aren't speaking again."),
  },
  window: {
    look: 'Morning light. It gets in everywhere, like sand.',
    use: () => me("I'll open them when I retire. Which could be today."),
  },
  jacket: {
    look: 'My denim jacket. My work pass should be in there somewhere.',
    use: async () => {
      if (S.f.badge) return me('Just lint now. Loyal, faithful lint.');
      S.f.badge = true;
      take('badge');
      draw();
      await me(
        "In the inside pocket. My work pass! 'Line 7, Mary Jane Street.'",
        "The rest is under ketchup. I'll find out what I do when I get there."
      );
    },
  },
  nightstand: { use: () => me('Two missed calls from work. They whispered on both of them.') },
  bed: { look: 'My bed. We had a wonderful Monday together.' },
  mirror: {
    look: () => things4.mirror.use(),
    use: () =>
      me(
        undressed().length
          ? "Bed hair, bathrobe, and I'm still in second place. I need to look more like an employee."
          : "Blazer, tie, dancing shoes. From the neck down, I'm a businessman. A bankrupt one."
      ),
  },
  naomi: {
    look: 'Naomi, doing the morning shift. Two shows a day.',
    use: () =>
      chat(
        () => [
          [
            'Good morning! How is business?',
            () => talk('naomi', "People in the morning pay me to stop. It's better money."),
          ],
          S.f.ticket
            ? ['Thanks for the ticket.', () => talk('naomi', 'Go! And watch those doors, they bite.')]
            : [
                'Do you have a spare ticket?',
                async () => {
                  S.f.ticket = true;
                  take('ticket');
                  draw();
                  await talk(
                    'naomi',
                    "One trip left on this one. You walked Manager, so it's yours.",
                    'me',
                    'Naomi, you are the best person in this tunnel.'
                  );
                },
              ],
          ["You don't know where I work, do you?", () => talk('naomi', 'You WORK?')],
          ['Have a good shift.', null],
        ],
        ['naomi', 'Break a leg. Not on the stairs.']
      ),
  },
  dog: {
    look: "Manager. He's asleep on the job. Lucky.",
    use: () => talk('dog', 'Zzz.', 'me', 'A dog after my own heart.'),
  },
};
