// The police station.
import { dog } from '../art/animals.js';
import { brandt, moss } from '../art/people.js';
import { beam } from '../art/scenery.js';
import { E, L, NOP, P, R, T, hotspot, placeAt } from '../art/shapes.js';
import { fx } from '../engine/audio.js';
import { me, talk } from '../engine/dialogue.js';
import { drop, has } from '../engine/inventory.js';
import { draw, go } from '../engine/stage.js';
import { S } from '../engine/state.js';
import { askBrandt, askMoss, leaveStation, showBag } from '../story/chapter6.js';

const bars = () =>
  L(Array.from({ length: 9 }, (_, i) => `M${720 + i * 25} 78V374`).join(''), '#c3cdd3', 6) +
  L('M706 78H934M706 226H934M706 374H934', '#aab6bd', 8) +
  R(716, 214, 24, 26, '#ffc94d', 'rx="3"') +
  E(728, 227, 4, 5, '#632e3d');

export const art = {
  back: () =>
    R(0, 0, 960, 480, '#a9bccb') +
    R(0, 240, 960, 132, '#5c7c99') +
    R(0, 232, 960, 10, '#3f5d78') +
    R(0, 372, 960, 108, '#8f8d96') +
    L('M0 408H960M0 446H960M140 372l-50 108M340 372l-24 108M560 372l8 108M780 372l40 108', '#7b7887', 3) +
    R(0, 364, 960, 10, '#3f5d78') +
    [330, 640]
      .map(
        x =>
          R(x - 50, 0, 100, 10, '#e9f2f6') +
          P(`M${x - 50} 10h100l60 120h-220z`, '#fff', `opacity=".12" ${NOP}`)
      )
      .join('') +
    hotspot(
      'toOut',
      R(22, 88, 124, 288, '#2f4459'),
      R(32, 98, 104, 278, '#17233a'),
      P('M60 98h48l20 278H40z', '#d8ff9a', 'opacity=".4"'),
      R(80, 98, 8, 278, '#2f4459'),
      R(70, 226, 6, 40, '#c9d0d2') + R(92, 226, 6, 40, '#c9d0d2')
    ) +
    hotspot(
      'poster4',
      R(172, 84, 90, 126, '#f3e5c6', 'stroke="#995a4a" stroke-width="3"'),
      T(217, 106, 14, '#ab2b50', 'WANTED'),
      E(217, 152, 18, 21, '#c9a27a'),
      ...[
        [-16, -14],
        [0, -22],
        [16, -14],
        [-22, 2],
        [22, 2],
      ].map(([x, y]) => E(217 + x, 150 + y, 10, 10, '#302848')),
      L('M209 150h4M221 150h4M210 163q7-4 14 0', '#302848', 2.5),
      L('M184 190h66M194 200h46', '#995a4a', 3)
    ) +
    hotspot(
      'toEvidence',
      R(492, 88, 116, 288, '#2f4459'),
      R(500, 96, 100, 280, S.f.allowed ? '#5f8a6a' : '#8e89a0'),
      R(508, 120, 84, 30, '#ffd83d', 'rx="3"'),
      T(550, 141, 14, '#231f2f', 'EVIDENCE'),
      R(520, 168, 60, 60, '#cfe3ec', 'opacity=".6" rx="3"'),
      E(588, 262, 6, 6, '#ffc94d')
    ) +
    R(700, 70, 240, 306, '#5b5472') +
    R(712, 82, 216, 290, '#433c5a') +
    R(880, 110, 34, 34, '#0b1236') +
    L('M891 110v34M903 110v34', '#8f9a9e', 3) +
    R(716, 320, 90, 12, '#835250') +
    L('M726 332v36M796 332v36', '#623743', 7) +
    P('M880 334h32l-4 36h-24z', '#8f9a9e') +
    L('M880 334q16-18 32 0', '#c9d0d2', 3) +
    (S.f.ray ? `<g class="ray" ${NOP}>${beam(816, 82, 372, 18)}</g>` : '') +
    (S.f.free ? '' : hotspot('moss', R(712, 82, 216, 290, 'transparent'), placeAt(816, moss, 368), bars())) +
    (S.f.free ? bars() : '') +
    hotspot('brandt', placeAt(350, brandt, 404)) +
    hotspot(
      'desk',
      R(252, 296, 206, 122, '#82454c'), // down to the floor, or her feet show
      R(242, 284, 226, 16, '#a15948', 'rx="4"'),
      R(268, 312, 80, 90, '#653241', 'rx="3"') + R(362, 312, 80, 90, '#653241', 'rx="3"'),
      R(262, 262, 44, 22, '#f4efe2') + R(266, 256, 40, 8, '#e0d5b8'),
      R(412, 262, 20, 22, '#fff', 'rx="3"') + L('M432 268q8 4 0 11', '#fff', 3)
    ) +
    hotspot(
      'biscuit',
      dog(
        650,
        440,
        false,
        L('M-23-46q17 8 37-3', '#2f4670', 7) + // his police collar, with a badge
          P('M-8-46l6 3v6l-6 5-6-5v-6z', '#ffc94d', 'stroke="#b9882a" stroke-width="1"')
      ),
      S.f.quiet
        ? E(604, 434, 13, 9, '#ffc94d') +
            E(596, 424, 8, 8, '#ffc94d') +
            P('M589 423l-7 3 7 3z', '#e8701f') +
            E(594, 422, 1.5, 2, '#120e1d')
        : ''
    ),
};

export const things = {
  toOut: {
    n: 'the way out',
    x: 110,
    look: 'Outside, there is a flying saucer, parked on a double yellow line.',
    use: leaveStation,
  },

  poster4: {
    n: 'a wanted poster',
    x: 217,
    look: "'WANTED, for turning off the city.' It's a terrible drawing of Dani. But they got the hair exactly right.",
    use: () => me("I can't take it down. But Dani's going to want a copy."),
  },

  brandt: {
    n: 'Sergeant Brandt',
    x: 470,
    look: 'Sergeant Brandt. Alone on the night shift, with a cold coffee and a short temper.',
    use: askBrandt,
    on: {
      oregano: () =>
        talk('brandt', "It says 'OREGANO' on the bag. In big letters. Go home and make a pizza."),
      fake: showBag,
      leaf: () => me("Show a bud to the police? No. That's how Moss met them."),
      duck: () => me("She'd want it back. With a form. In three copies."),
      hug: () => me('No. No, no, no. She stays in my pocket.'),
      pencil: () => talk('brandt', 'So THAT is where my pencil went. Keep it. It has teeth marks.'),
    },
  },

  desk: {
    n: 'the front desk',
    x: 470,
    look: "Forms, a coffee and a little bell. The sign says 'Do not ring'. So why have a bell?",
    use: async () => {
      fx('ding');
      await talk('brandt', 'I am RIGHT HERE.');
    },
  },

  toEvidence: {
    n: 'the evidence room',
    x: 550,
    look: () =>
      me(
        S.f.allowed
          ? 'The evidence room. I have permission. I keep checking that I heard that correctly.'
          : 'The evidence room. Everything the police ever took from anybody fun.'
      ),
    use: () =>
      S.f.allowed
        ? go('evidence', 110)
        : talk('brandt', 'Hey! Only officers and evidence go through that door.'),
  },

  biscuit: {
    n: 'Biscuit, a police dog',
    x: 540,
    look: () =>
      me(
        S.f.quiet
          ? 'Biscuit, off duty for the first time in his life.'
          : 'Biscuit. He looks exactly like Manager, but with a career.'
      ),
    use: () => talk('dog', 'Woof.', 'me', 'Do you have a brother? Plays in the street? Eats socks?'),
    on: {
      duck: async () => {
        drop('duck');
        S.f.quiet = true;
        draw();
        await talk(
          'dog',
          'WOOF! *squeak* *squeak* *SQUEAK*',
          'brandt',
          'Biscuit! That is EVIDENCE!',
          'me',
          "Six years of sniffing, and he only ever wanted a duck. He won't notice anything now."
        );
      },
      oregano: () => talk('dog', '*sniff* *sneeze*', 'me', 'Bless you, officer.'),
      fake: () => talk('dog', '*sniff* *sneeze*', 'me', 'Bless you, officer.'),
      leaf: () => talk('dog', 'GRRR.', 'me', "It's a salad! Honestly!"),
      hug: () => me('That would be a short visit, and a long stay.'),
    },
  },

  moss: {
    n: 'Moss',
    x: 700,
    look: () =>
      me(
        has('hug')
          ? "Moss. He's looking at my pocket like a proud parent."
          : "Moss, behind bars. Beard, woolly hat, and no idea what time it is. So, he's fine."
      ),
    use: askMoss,
    on: {
      oregano: () =>
        talk('moss', "My oregano! Careful with that, it's exactly one kilo. I weigh everything."),
      fake: () => talk('moss', "My oregano! Careful with that, it's exactly one kilo. I weigh everything."),
      leaf: () => talk('moss', 'Gerald! Is he eating well? Is he listening to his jazz?'),
      hug: () => talk('moss', "You've got her! Hide her! Say hello from me. Then hide her!"),
      duck: () => talk('moss', "Not for me. But that dog hasn't had a day off in six years."),
      pencil: () => talk('moss', 'Dig a tunnel with a pencil? I like you, but I like lying down more.'),
    },
  },
};
