// Chapter 1, Smoking Big Doinks.
import { fx } from '../engine/audio.js';
import { card, curtain } from '../engine/card.js';
import { chat, choose, me, say, talk } from '../engine/dialogue.js';
import { drop, has, swap, take } from '../engine/inventory.js';
import { draw, go, stand } from '../engine/stage.js';
import { S, chapter2, load, since2, since3, wait } from '../engine/state.js';

export const roll = async () => {
  if (since2()) return me("The table did its job. Now I'd like it to have food on it.");
  const miss = [
    ['weed', 'something to smoke'],
    ['papers', 'papers'],
    ['flyer', 'some stiff card for a filter'],
  ]
    .filter(([i]) => !has(i))
    .map(m => m[1]);
  if (has('joint')) return me('The work here is done. Now I need fire, and fresh air.');
  if (miss.length) return me(["A good flat surface for rolling. I'm still missing {0}.", miss]);
  await me(
    'Weed. Papers. Card. Table. The planets are aligned.',
    'Right, hands. Stop shaking. How are we doing this?'
  );
  S.f.style = await choose([
    'The classic. Respect the fundamentals.',
    'The tulip. Go big or go back to bed.',
    'The one my cousin taught me at a wedding.',
  ]);
  fx('rustle');
  await me(
    [
      'Tuck... roll... lick... Clean. Almost professional.',
      'It looks like a paper trumpet. It might actually play.',
      'It has a corner. How does it have a corner?',
    ][S.f.style],
    'I made this. With my own two hands. Mum would be so confused.'
  );
  drop('weed', 'papers', 'flyer');
  take('joint');
};

export const finish = async () => {
  if (since2()) return me('One was the plan. My stomach has a new plan.');
  if (!has('joint')) return me("Not without the joint. Otherwise I'm just a person on a balcony.");
  if (!has('lighter')) return me('I have the joint and no fire. This is what Greek tragedy was about.');
  S.f.end = 1;
  fx('flame');
  drop('joint');
  S.x = 560;
  stand();
  draw();
  await talk('me', 'Everyone, quiet please. This is the moment.', 'me', "It's what I got out of bed for.");
  fx('inhale');
  await wait(900);
  await talk(
    'me',
    'Oh, that is worth every single step.',
    'colette',
    [
      'Well rolled, child. Boring, but well rolled.',
      'A tulip! I had one like that in Capri. I married him.',
      'What is that? It looks like a sick bird. Pass it here.',
    ][S.f.style || 0],
    'dani',
    "Didn't you give a speech last night about quitting?",
    'me',
    "I did. That's why it was in the ice.",
    'colette',
    'So you quit tomorrow, then.',
    'dani',
    "That's what they said yesterday.",
    'me',
    'And I meant it yesterday, too.'
  );
  await talk('dog', 'GRRRRROOOOWL.', 'dani', 'Was that a motorbike?', 'me', 'That was my stomach.');
  const n = S.n;
  await curtain(() => {
    load(chapter2(n));
    stand();
    draw();
    card(
      'Slimy, Yet Satisfying',
      [
        'Chapter one took you {0} actions. Now your stomach is making demands, and the kitchen contains one lentil.',
        n,
      ],
      'Find some food'
    );
  }, ['Chapter {0}', 2]);
};

const askForPapers = async () => {
  await talk(
    'dani',
    "One pack. My last one. I've been asleep on it, for safety.",
    'dani',
    'First, a security question. Who won the karaoke last night?'
  );
  const q = [
    ['I did. Obviously.', 'Wrong. Go and take a good look at yourself.'],
    ['It was a draw.', 'A draw! Listen to this. Go and look in a mirror.'],
  ];
  if (S.f.mirror) q.unshift(['You did. I have it in writing, on my forehead.']);
  const k = await choose(q.map(x => x[0]));
  if (q[k][1]) return say('dani', q[k][1]);
  S.f.papers = true;
  take('papers');
  draw();
  await talk(
    'dani',
    'Correct. Two songs to one. The crowd was the cat, but still.',
    'dani',
    'Here. The last papers in the house. Make me proud.'
  );
};

export const askDani = async () => {
  if (since3()) {
    return chat(
      () => [
        [
          'Can I borrow your phone charger?',
          () =>
            S.f.charger
              ? talk('dani', "You have it already. It's the one that's mostly tape.")
              : talk('dani', 'Maybe. Did somebody promise me a bite of kebab?'),
        ],
        [
          'What do you think about Ingrid?',
          () =>
            talk(
              'dani',
              "You broke up over a lentil. She'd saved the last one, and you said 'it's only a lentil'.",
              'dani',
              'It was not only a lentil.'
            ),
        ],
        [
          'Any advice for tonight?',
          () =>
            talk(
              'dani',
              'Be kind, be honest, use a condom.',
              'me',
              "That's... really good advice.",
              'dani',
              "I contain depths. They're just horizontal."
            ),
        ],
        ['Sleep well.', null],
      ],
      ['dani', "I'll be here. I'm always here."]
    );
  }
  if (since2()) {
    return chat(
      () => [
        [
          'Is there any food in this flat?',
          () =>
            talk(
              'dani',
              'One lentil.',
              'me',
              'And after the lentil?',
              'dani',
              'After the lentil, we eat the sofa.'
            ),
        ],
        [
          'Can you lend me some money?',
          () =>
            talk(
              'dani',
              'I have eleven cents and a gym voucher.',
              'me',
              'Keep them. You might need the voucher.',
              'dani',
              "I won't."
            ),
        ],
        [
          'Do you want to come out for food?',
          () => talk('dani', "I'm horizontal, inside and out. Bring me a bite."),
        ],
        ['Never mind.', null],
      ],
      ['dani', 'Take care of the stairs. The light out there hates people.']
    );
  }
  return chat(
    () => [
      ...(S.f.papers ? [] : [['Do you have any rolling papers?', askForPapers]]),
      [
        'What happened last night?',
        () =>
          talk(
            'dani',
            'Karaoke. Then you found your stash, and gave a speech about discipline.',
            'dani',
            'Then you froze it in a block of ice so you could never touch it again.',
            'me',
            'That sounds like me.',
            'dani',
            'You cried. It was moving.'
          ),
      ],
      [
        "Was that the neighbour's cat?",
        () =>
          talk(
            'dani',
            'Bijou. He came for the pizza and stayed on the fridge.',
            'dani',
            "He won't let anyone near the freezer. He'd sell his soul for an anchovy, though."
          ),
      ],
      ['Go back to resting.', null],
    ],
    ['dani', "I'm not resting. I'm being horizontal inside."]
  );
};

export const askColette = async () => {
  if (since3()) {
    return chat(
      () => [
        [
          "I'm seeing Ingrid tonight.",
          () => talk('colette', 'The lentil girl! I liked her. She laughed like a broken trumpet.'),
        ],
        [
          'Any advice?',
          () =>
            talk(
              'colette',
              'Listen more than you talk. And protection, my love, always. Wait, I have one here from 1974.',
              'me',
              "Colette, that's an antique.",
              'colette',
              'It was expensive!',
              'me',
              "They expire! I'll go to the pharmacy."
            ),
        ],
        ['Goodnight, Colette.', null],
      ],
      ['colette', "Goodnight. I'll want to hear everything. Well, not everything."]
    );
  }
  if (since2()) {
    return chat(
      () => [
        [
          'Have you got anything to eat?',
          () =>
            talk(
              'colette',
              "At this hour? The kitchen's closed, and I'm in rollers.",
              'colette',
              "Go down to Yusuf. It's Monday, he does the karaoke."
            ),
        ],
        [
          'My throat is destroyed. Any remedy?',
          () =>
            S.f.voice
              ? talk('colette', 'Another spoonful? No. The last man who had two is still in Capri.')
              : talk('colette', 'For you, always. First, my lighter. I counted it.'),
        ],
        ['Go back to resting.', null],
      ],
      ['colette', "I'm not resting. I'm supervising the street."]
    );
  }
  return chat(
    () => [
      [
        'Good morning, Colette.',
        () => talk('colette', "It's ten to seven, my love. In the evening.", 'me', 'Good evening, Colette.'),
      ],
      [
        'Could I borrow your lighter?',
        () =>
          S.f.lighter
            ? talk('colette', 'You have it already. Look in your pockets, angel.')
            : talk(
                'colette',
                "My lighter? This lighter has seen things. I don't lend it to just anyone.",
                'colette',
                "But my Bijou has been missing since your concert began. He can't stand power ballads.",
                'colette',
                "Bring him home and we'll talk. He'll follow anyone with an anchovy."
              ),
      ],
      [
        'How bad was the singing?',
        () =>
          talk(
            'colette',
            'Your friend, not so bad. You? I turned my hearing aid off.',
            'me',
            'You wear a hearing aid?',
            'colette',
            'I bought it so I could turn it off.'
          ),
      ],
      ['I should go.', null],
    ],
    ['colette', 'Drink some water, you look like a boiled sock.']
  );
};

export const giveCat = async () => {
  drop('cat', 'dead');
  S.f.lighter = true;
  take('lighter');
  draw();
  await talk(
    'colette',
    'BIJOU! My emperor! You smell of anchovies and bad decisions.',
    'me',
    'He smells like that because of me. Sorry.',
    'colette',
    "Take the lighter. And bring it back, or I'll sing."
  );
};

export const needShades = async () => {
  if (S.f.shades) {
    go('balcony', 190);
    if (!S.f.out) {
      S.f.out = true;
      await me("With sunglasses, it's merely painful. I can do painful.");
    }
    return;
  }
  await me(
    "AAARGH. The sun. It's right there, and it's furious.",
    "I'm not going out without something over my eyes."
  );
};

export const meltIce = async () => {
  fx('pour');
  S.f.ice = 2;
  S.f.melted = true;
  take('weed');
  tidy();
  draw();
  await me('Goodbye, discipline.');
  fx('crack');
  await me('Crack... hiss... and there it is. One small tub, still sealed. Hello, old friend.');
};

const tidy = () => {
  if (S.f.melted && S.f.brewed) {
    drop('kettleHot');
    S.f.kettleDone = true;
  }
};

export const brew = async () => {
  swap('mugCoffee', 'coffee');
  fx('pour');
  S.f.brewed = true;
  tidy();
  draw();
  await me("Coffee. Technically. I wouldn't let a dentist see it.");
};
