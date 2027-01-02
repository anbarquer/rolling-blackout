// Chapter 6, Take Me to Your Dealer.
import { fx } from '../engine/audio.js';
import { card, gameOver } from '../engine/card.js';
import { chat, choose, me, talk } from '../engine/dialogue.js';
import { drop, has, take } from '../engine/inventory.js';
import { draw, go, stand } from '../engine/stage.js';
import { S, save, wait } from '../engine/state.js';

export const askZib = () =>
  chat(
    () => [
      [
        'What exactly do you want?',
        () =>
          talk(
            'zib',
            'The strongest weed on this planet. Not strong. STRONGEST.',
            'zab',
            'We had a little left from home. Then Zib sneezed.',
            'zib',
            'WE DO NOT TALK ABOUT THE SNEEZE.'
          ),
      ],
      S.f.guy
        ? [
            'Why me?',
            () =>
              talk(
                'zib',
                'We followed the smoke. You were standing under it.',
                'me',
                "That's what they'll write on my gravestone."
              ),
          ]
        : [
            'I know a guy.',
            async () => {
              S.f.guy = true;
              await talk(
                'me',
                'I know a guy. Moss. If it has leaves, Moss has sung to it.',
                'zib',
                'TAKE US TO THE MOSS!',
                'me',
                "There's a problem. The police raided his house, and nobody has seen him since.",
                'zab',
                'Our light can put you down inside his house. It does not ring the bell.'
              );
            },
          ],
      ['Let me think.', null],
    ],
    ['zib', 'THINK FASTER.']
  );

export const askZab = () =>
  chat(
    () => [
      [
        'What does that machine do?',
        () =>
          talk(
            'zab',
            'It measures weed. One is a lawn. Ten is a legend. We need an eleven.',
            'me',
            'But it stops at ten.',
            'zab',
            'Yes. That is why we are sad.'
          ),
      ],
      [
        'Is that shelf full of OUR things?',
        () =>
          talk(
            'zab',
            'One sock from every washing machine on Earth. We study them.',
            'me',
            'So it was YOU!',
            'zab',
            'We never take both. We are not monsters.'
          ),
      ],
      ["I'll be back.", null],
    ],
    ['zab', 'Please hurry. Yesterday we tried to smoke a comet.']
  );

// Zab tests the jar, and the aliens keep their promise.
export const payday = async () => {
  drop('hug');
  S.f.paid = true;
  fx('ding');
  draw();
  await talk(
    'zab',
    'Six... nine... ELEVEN! The needle is crying!',
    'zib',
    'Nine galaxies. Forty years. And it was in a jar with a little heart on it.',
    'me',
    "A deal's a deal. Now get my friend out of that cell.",
    'zib',
    'Tell him to hold on to something.',
    'me',
    'He has a bucket.'
  );
  S.f.asleep = true; // you are still up in the ship
  S.f.ray = true;
  go('station', 600, 'beam');
  await talk('moss', 'Ooh. Is it morning already?', 'brandt', 'What is that light? Moss? MOSS!');
  S.f.free = true;
  fx('beam');
  draw();
  await wait(900);
  S.f.ray = false;
  draw();
  await talk('dog', 'Woof?', 'brandt', '...', 'brandt', 'I am NOT writing that down.');
  S.f.asleep = false;
  go('ship', 760, 'beam');
  await talk(
    'moss',
    "I've been arrested AND abducted. In one week!",
    'zab',
    "You are the one who made Grandma's Hug?",
    'moss',
    'I just water it. And sing. Mostly I sing.',
    'zib',
    'Come with us. Our planet has two suns and no police.',
    'moss',
    'No police?',
    'zib',
    'We had to look up the word.',
    'moss',
    "Then I'm in! Down there my house is a crime scene. Up there I'd have TWO SUNS.",
    'me',
    "You're sure?",
    'moss',
    'I packed in my head while we were talking. Look after Gerald for me. He likes jazz.',
    'me',
    'And me?',
    'zib',
    'We will put you back exactly where we found you.',
    'zab',
    'More or less.'
  );
  S.f.ufo = 'here';
  go('roof', 390, 'beam');
  await me('Goodbye, Moss! Write to me! Or sing!');
  S.f.ufo = 'away';
  fx('beam');
  draw();
  await wait(1700);
  await me(
    "And he's gone. No rent, no police, two suns. He's finally a free man.",
    "Onofre slept through the whole thing. Just as well. He'd have charged them for parking.",
    'Right. Home.'
  );
  S.f.ufo = '';
  S.f.home = true;
  go('living', 110);
  await me("Everyone must be worried sick. There'll be posters. Tears. Maybe a candle.");
};

export const theEnd = () =>
  card(
    'The End',
    [
      "Six chapters, {0} actions, one joint, two aliens and a jailbreak. Nobody will ever believe you. Dani didn't even ask.",
      S.n,
    ],
    'Get out of bed',
    true
  );

const finish = async () => {
  await talk(
    'me',
    "Why didn't you try to find me after the abduction?",
    'dani',
    'You always disappear, and somehow you always end up back in your room, safe and sound. Why bother?'
  );
  S.f.end = 6;
  save(true);
  await gameOver(theEnd, 'This time, for real.');
};

export const askBrandt = () =>
  chat(
    () => [
      [
        "I'm here to see a friend.",
        () =>
          talk(
            'brandt',
            'The cell is over there. No touching, no keys, and no singing. ESPECIALLY no singing.'
          ),
      ],
      [
        'Quiet tonight, is it?',
        () =>
          talk(
            'brandt',
            'Everyone is out looking for whoever turned off the city. We have a drawing.',
            'me',
            "...No. I've never seen that person in my life."
          ),
      ],
      S.f.allowed
        ? [
            'Can I go back in there?',
            () => talk('brandt', 'Yes, yes. But shut the door. It is the only room with heating.'),
          ]
        : [
            "I'd like to see the evidence room.",
            () =>
              talk(
                'brandt',
                'Only officers and evidence go through that door. Are you an officer?',
                'me',
                'No.',
                'brandt',
                'Are you evidence?',
                'me',
                'Not tonight.'
              ),
          ],
      ['Good night, Sergeant.', null],
    ],
    ['brandt', 'It really is not.']
  );

export const showBag = async () => {
  if (S.f.allowed) return talk('brandt', 'I have seen it. Take it to the evidence room.');
  S.f.allowed = true;
  await talk(
    'me',
    'I found this in the street, Sergeant. I am a very good citizen.',
    'brandt',
    "'DEFINITELY NOT OREGANO.' ...That is EXACTLY what a criminal would write.",
    'brandt',
    "I can't leave the desk. Take it to the evidence room yourself, and put it on a shelf. I'm trusting you.",
    'me',
    'People keep making that mistake.'
  );
};

export const askMoss = () =>
  chat(
    () => [
      [
        'Moss! Everyone is looking for you!',
        () =>
          talk(
            'moss',
            'Really? I left a message.',
            'me',
            'On your OWN machine.',
            'moss',
            'And did I call back? No. Typical.'
          ),
      ],
      S.f.expert
        ? [
            'Which jar was it again?',
            () => talk('moss', "Small. Sweet. You can't get off the sofa. And she KNITS, my friend."),
          ]
        : [
            "What's the strongest weed on Earth?",
            async () => {
              S.f.expert = true;
              await talk(
                'moss',
                "Shh! Mine. The police have it: three jars, a kilo each. But I can't say which one. She's listening.",
                'brandt',
                'I am not listening.',
                'moss',
                "In code, then. The strongest never shows off. Think of somebody small and sweet, who feeds you until you can't get off the sofa.",
                'me',
                'That could be anyone.',
                'moss',
                'She also knits. And watch out for the scale. It screams if it loses weight. Like me.'
              );
            },
          ],
      [
        'Do you want to get out of here?',
        () =>
          talk(
            'moss',
            "Very much. But there's only one door, and I'm on the wrong side of it.",
            'me',
            'How do you feel about ceilings?',
            'moss',
            'About what?',
            'me',
            'Nothing. Keep your shoes on.'
          ),
      ],
      ['Hang in there, Moss.', null],
    ],
    ['moss', "I've got a bench and a bucket. It's basically camping."]
  );

// The bag of oregano takes the place of one of the three jars.
export const swapJar = async () => {
  if (!S.f.expert)
    return me("One jar for one bag. But which jar? I need an expert, and there's one in the cell outside.");
  const k = await choose(['Nuclear Dragon', "Grandma's Hug", 'Sunday Lawn'], 'Which jar do you take?');
  if (k === 0) return me("It has a skull on it, and flames, and it glows. It's trying much too hard.");
  if (k === 2) return me('*sniff* It smells of lawn. I think it IS lawn.');
  drop('fake');
  S.f.swap = true;
  take('hug');
  draw();
  await me(
    'One... two... three... swap! ...Silence. Beautiful silence.',
    "'Grandma's Hug.' I only read the label, and I already need to sit down."
  );
};

export const leaveStation = async () => {
  if (!has('hug') || S.f.quiet) return go('ship', 760, 'beam');
  await talk(
    'dog',
    'WOOF! WOOF! WOOF!',
    'brandt',
    'Biscuit smells something. What have you got in your pocket?',
    'me',
    "An old kebab. A VERY old kebab. I'll just... check that shelf again."
  );
  go('evidence', 110);
};

// Home again. Only Dani matters now.
const home = {
  look: "Exactly as I left it. Nobody even tidied up. I'm a little offended.",
  use: () => me("I've travelled enough for one week. And Dani's right there, on the sofa."),
  on: {},
};

export const things6 = {
  ...Object.fromEntries(
    'disco toBed fuse karaoke sofa cushion toBalcony toKitchen table pizza packet'.split(' ').map(id => [id, home])
  ),
  dani: {
    n: 'Dani',
    look: "Dani, on the sofa. Not worried. Not even a little bit. I'm looking very closely.",
    use: finish,
    on: {},
  },
};
