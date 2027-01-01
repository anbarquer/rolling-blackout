// Chapter 4, Late for Work.
import { fx } from '../engine/audio.js';
import { card } from '../engine/card.js';
import { chat, choose, me, say, talk } from '../engine/dialogue.js';
import { drop, take } from '../engine/inventory.js';
import { draw, go, stand } from '../engine/stage.js';
import { S, chapter5, load, wait } from '../engine/state.js';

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

export const askRuiz = async () => {
  await talk(
    'ruiz',
    'Close the door. Softly. SOFTLY.',
    'ruiz',
    'Your card says 8:58. Gomez says nine. So, let us talk about your Monday.'
  );
  for (let i = 0, bad = 0; i < REVIEW.length; ) {
    const [q, opts, ok, yes] = REVIEW[i];
    await say('ruiz', q);
    const k = await choose(opts, q);
    await say('me', opts[k]);
    if (k === ok) {
      i++;
      fx('ding');
      await say('ruiz', yes);
    } else {
      fx('sad');
      await say('ruiz', FROWN[bad++ % 3]);
    }
  }
  await talk(
    'ruiz',
    'You are our sleep tester. This is the Institute of Naps. We pay you to sleep.',
    'me',
    'You pay me... to SLEEP?',
    'ruiz',
    'Shhh! On Monday, a bank holiday, you slept until seven in the evening. Nobody asked you to.',
    'ruiz',
    'That is eleven hours of voluntary overtime. I have never seen such dedication.',
    'ruiz',
    'As of today, you are our Head of Siesta.'
  );
  fx('door');
  drop('card');
  S.f.end = 4;
  stand();
  draw();
  await talk(
    'alba',
    'Can you keep it down in here? These walls are like paper.',
    'me',
    'Alba?! What are you doing at my work?',
    'alba',
    "I live here. That's my living room, behind the wall.",
    'me',
    'But I took the METRO!',
    'alba',
    "It's a circle line. You went all the way round.",
    'me',
    '...Gomez. Lentil. Institute of Naps. It was on the BUZZER.',
    'ruiz',
    'Shhh. The Head of Siesta has work to do.',
    'me',
    'Right. Yes. Where do I start?',
    'ruiz',
    'Lie down.'
  );
  S.f.asleep = true;
  S.x = 300;
  stand();
  draw();
  fx('snore');
  await wait(2600);
  await talk(
    'ruiz',
    'Magnificent.',
    'alba',
    'He even snores in tune.',
    'parrot',
    'GOODNIGHT, HEAD OF SIESTA!'
  );
  const n = S.n;
  load(chapter5(n));
  stand();
  draw();
  card(
    'Lights Out',
    [
      'You slept through Tuesday and got paid for it. Now it is evening, {0} actions in. Dani is ready for the karaoke tie-breaker, and the lift at home is working for the first time since 2009. What could go wrong?',
      n,
    ],
    'Get in the lift'
  );
};

export const board = async () => {
  fx('train');
  await wait(900);
  go('office', 130);
  if (!S.f.office) {
    S.f.office = true;
    await me('Siesta Street. This is it! ...Why is everyone whispering?');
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

export const askGomez = () =>
  S.f.gomez
    ? talk('gomez', 'Zzz.', 'me', "He's working so hard.")
    : talk(
        'gomez',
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
                  'gomez',
                  "I'm too tired to lie. I have a very important eleven o'clock, and I'm wide awake!",
                  'me',
                  "Isn't that good?",
                  'gomez',
                  "It's a disaster. If only I had something warm, and sweet, and boring."
                ),
            ],
            [
              'What do we do here, exactly?',
              () => talk('gomez', 'Ha. Good one.', 'me', 'Ha ha. Yes. But, really.', 'gomez', 'Ha.'),
            ],
            ['Hang in there, Gomez.', null],
          ],
          ['gomez', "I can't hang. I'm much too awake to hang."]
        )
      );

// What the old rooms say and do the morning after. Anything missing here works as it always did.
export const things4 = {
  alba: {
    look: 'Alba. Morning hair. Best hair.',
    use: () =>
      chat(
        () => [
          S.f.blazer
            ? ['How do I look?', () => talk('alba', 'Like a lawyer who lost a bet.')]
            : [
                'Do you have a jacket I could borrow?',
                () => {
                  S.f.asked = true;
                  return talk(
                    'alba',
                    'My blazer, behind the bedroom door. It has shoulder pads. Respect them.'
                  );
                },
              ],
          [
            'Do you remember what my job is?',
            () =>
              talk(
                'alba',
                'You told me once. I fell asleep.',
                'me',
                'That boring?',
                'alba',
                'No, you were just very convincing.'
              ),
          ],
          ['See you tonight?', null],
        ],
        ['alba', 'Tonight. Bring a second lentil.']
      ),
  },
  bedroomDoor: {
    look: "The bedroom. There's a blazer hanging behind the door.",
    use: async () => {
      if (S.f.blazer) return me("If I go back in there, I'll never get to work.");
      if (!S.f.asked) return me("I shouldn't go through her things. I'll ask Alba first.");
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
    n: "Alba's window",
    look: "Her window, in the sun. She's waving! No, that's Kevin's blanket.",
    use: () => me("I waved. Gomez's window waved back. Strange building."),
  },
  buzzer: {
    look: "'Gomez', a lentil, and 'Institute of Naps'.",
    use: () =>
      me(
        'Gomez. Lentil. Institute of Naps.',
        'Institute of Naps... Why does that ring a bell?',
        "...Because it's a buzzer. Come on, I'm late."
      ),
  },
  toAlba: { look: 'Number 12. Half an hour ago I was in there with coffee.' },
  toStreet4: { look: 'Towards home, a tie, and the metro.' },
  corner: { look: "Alba's street. I'm smiling at a corner." },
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
      if (!S.f.light) return me("Leave it dark. Doña Carmen's finally asleep.");
      S.f.light = false;
      fx('click');
      take('crust');
      draw();
      await me('Out you come. Click. Dark.', "This crust is even harder now. I'm keeping it. It has a gift.");
    },
    on: { crust: () => me("Put it back? She'd never forgive me.") },
  },
  carmenDoor: {
    use: async () => {
      if (S.f.shoes) return me('I can hear her snoring. She sounds like a small motorbike.');
      if (S.f.light)
        return talk(
          'me',
          'Knock, knock.',
          'carmen',
          "WHO IS IT? I haven't slept! Some genius jammed the landing light, and it shines through my keyhole!",
          'me',
          'What a monster. I will... find that person.'
        );
      S.f.shoes = true;
      fx('take');
      stand();
      draw();
      await talk(
        'carmen',
        'It is dark! At last! Bless you, child. Ask me for anything.',
        'me',
        'Do you have any proper shoes?',
        'carmen',
        "My Enrique's dancing shoes. Ibiza, 1974. White patent leather. Walk like you mean it.",
        'me',
        "They fit! They're also very loud."
      );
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
          ? 'Dani, asleep in my sunglasses. They suit Dani. Annoying.'
          : "Dani, asleep, with a tie over both eyes. It's the only tie in the flat."
      ),
    use: async () => {
      if (S.f.tie) return talk('dani', 'Mmf... encore...', 'me', 'Sleep well, champion.');
      const k = await choose(
        ['Just pull the tie off', 'Swap the tie for my sunglasses', 'Leave Dani in peace'],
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
      S.f.tie = true;
      S.f.shades = false;
      fx('take');
      stand();
      draw();
      await talk(
        'me',
        'Slowly... slowly... and swap.',
        'dani',
        'Mmm. Cosy.',
        'me',
        'I have a tie! And I can see colours again. Were the walls always this yellow?'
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
        "In the inside pocket. My work pass! 'Line 7, Siesta Street.'",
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
  lola: {
    look: 'Lola, doing the morning shift. Two shows a day.',
    use: () =>
      chat(
        () => [
          [
            'Good morning! How is business?',
            () => talk('lola', "People in the morning pay me to stop. It's better money."),
          ],
          S.f.ticket
            ? ['Thanks for the ticket.', () => talk('lola', 'Go! And watch those doors, they bite.')]
            : [
                'Do you have a spare ticket?',
                async () => {
                  S.f.ticket = true;
                  take('ticket');
                  draw();
                  await talk(
                    'lola',
                    "One trip left on this one. You walked Manager, so it's yours.",
                    'me',
                    'Lola, you are the best person in this tunnel.'
                  );
                },
              ],
          ["You don't know where I work, do you?", () => talk('lola', 'You WORK?')],
          ['Have a good shift.', null],
        ],
        ['lola', 'Break a leg. Not on the stairs.']
      ),
  },
  dog: {
    look: "Manager. He's asleep on the job. Lucky.",
    use: () => talk('dog', 'Zzz.', 'me', 'A dog after my own heart.'),
  },
};
