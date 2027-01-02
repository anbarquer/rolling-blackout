// Everything that fits in your pockets: [name, drawing, what you say when you look at it].
import { cat, teddy } from './animals.js';
import { ball, bud, cushion, kebab, kettle, microphone } from './scenery.js';
import { E, L, P, R, T } from './shapes.js';

const paper = (c, t) =>
  `<g transform="rotate(-8)">${R(-19, -13, 38, 26, c, 'rx="2"')}${T(0, 5, 12, '#fff', t)}</g>`;

const kettleWith = w => `<g transform="translate(3 17) scale(.72)">${kettle}</g>${w}`;

const mugWith = c =>
  R(-15, -12, 26, 28, '#fff', 'rx="3" stroke="#a93622" stroke-width="2"') +
  L('M11-6q12 6 0 14', '#a93622', 4) +
  (c ? E(-2, -11, 11, 4, c) : '');

const herbs = (writing = '') =>
  P('M-17-14h34l3 32h-40z', '#c99a62', 'stroke="#8d6434" stroke-width="2"') +
  P('M-17-14l6-6h22l6 6z', '#a87c48') +
  T(0, 7, 7, '#2f5a2a', 'OREGANO') +
  writing;

// A lace-up dancing shoe: c the leather, c2 the toe cap.
const shoe = (x, y, c, c2) =>
  `<g transform="translate(${x} ${y})">${[
    P('M-18 4H20Q21 8 18 8H-7L-8 11H-18Q-19 7-18 4z', '#3a1d10'),
    E(-10.5, -6.5, 7, 2.8, '#3a1d10'),
    P('M-18 5Q-16.5 0-18-6.5Q-11-2.5-4-8.5Q-2-10.5 0-8.5Q4-4.5 11-3.5Q20-2 20 5z', c),
    P('M10-3.7Q20-2 20 5H10Q6.5 1 10-3.7z', c2),
    L('M-3.5-4.5l3-2M-.5-2l3-2.5M2.5 0l2.5-2.5', '#f6ead0', 1.5),
    L('M-15 2Q-9 2.5-6-2.5', '#3a1d10', 1, 'opacity=".5"'),
    L('M13.5-1Q16.5 0 17.5 2', '#fff', 1.6, 'opacity=".8"'),
  ].join('')}</g>`;

export const ITEMS = {
  flyer: [
    'a stiff club flyer',
    paper('#7d2a8a', 'CLUB'),
    "A flyer for tonight's... no, last night's party. Good stiff card. I'd call that filter grade.",
  ],
  pill: [
    'an ibuprofen',
    `<g transform="rotate(-28)">${R(-18, -9, 36, 18, '#fff', 'rx="9"')}${P(
      'M0-9h9a9 9 0 0 1 0 18H0z',
      '#d9402f'
    )}${L('M-11-4h6', '#dff3ea', 3)}</g>`,
    'One ibuprofen, the last of its kind. It needs a glass of water. So do I.',
  ],
  dead: [
    'a dead lighter',
    R(-8, -8, 16, 26, '#3a7bd0', 'rx="3"') + R(-7, -16, 14, 8, '#999'),
    'Out of gas. We have that in common.',
  ],
  fish: [
    'some anchovies',
    L('M-14-4q10-9 22 0l8-6v12l-8-6q-12 9-22 0z', '#48616f', 3) + L('M-12 10q12-8 24 0', '#48616f', 5),
    'Cold anchovies. They smell like the sea gave up.',
  ],
  cat: [
    'Bijou, a cat',
    `<g transform="translate(-2 16) scale(.42)">${cat(0, 0)}</g>`,
    "Six kilos of contempt. He's vibrating slightly.",
  ],
  ice: [
    'a block of ice',
    P('M-18 14l4-28h28l5 28z', '#8fd8ea') + R(-8, -6, 17, 13, '#5f9f52', 'opacity=".8"'),
    'My stash, in a tub, in a brick of ice. Past me was committed.',
  ],
  kettle: ['an empty kettle', kettleWith(''), 'A kettle. Empty, like my wallet.'],
  kettleFull: [
    'a kettle of cold water',
    kettleWith(E(0, 0, 5, 7, '#3a9bd0')),
    'Full of cold water. It needs its base, and some electricity.',
  ],
  kettleHot: [
    'a kettle of boiling water',
    kettleWith(L('M-10-20q-4-4 0-8M2-20q-4-4 0-8M14-20q-4-4 0-8', '#d9492c', 3)),
    "Boiling hot. I'm legally not awake enough to carry this.",
  ],
  mug: ['a mug', mugWith(''), "It says 'World's #1 Tenant'. We printed it ourselves."],
  mugCoffee: [
    'a mug with coffee powder',
    mugWith('#8a5a34'),
    'Instant coffee, dry. Just needs boiling water.',
  ],
  coffee: [
    'a hot coffee',
    mugWith('#3f1d10') + L('M-8-18q-3-4 0-7M3-18q-3-4 0-7', '#a93622', 2),
    'Hot, black and brutal. This could wake the dead. Or Dani.',
  ],
  weed: [
    'a small tub of weed',
    R(-15, -8, 30, 22, '#bfe3d0', 'rx="4" stroke="#2f7d74" stroke-width="2"') +
      R(-17, -13, 34, 7, '#2f7d74', 'rx="2"') +
      E(-4, 4, 7, 5, '#5f9f52') +
      E(5, 5, 6, 5, '#4a8442'),
    'There you are. Slightly damp, but among friends.',
  ],
  papers: [
    'rolling papers',
    paper('#c4391f', 'paper'),
    "Dani's emergency papers. King size. Long live the king.",
  ],
  joint: [
    'the joint',
    `<g transform="rotate(-35)">${P(
      'M-20-2L16-5v10L-20 3z',
      '#fffaf0',
      'stroke="#8a6a4a" stroke-width="1.5"'
    )}${R(-22, -2, 8, 5, '#7d2a8a')}</g>`,
    "It's beautiful. It leans a bit. So do I.",
  ],
  lighter: [
    "Colette's lighter",
    R(-10, -6, 20, 24, '#d4a53a', 'rx="2"') +
      R(-10, -16, 20, 9, '#b9882a', 'rx="2"') +
      T(0, 11, 12, '#6b3a20', 'C'),
    "Engraved: 'Colette, Capri, 1974'. I have questions.",
  ],
  crust: [
    'a stale pizza crust',
    L('M-16 8q16-26 32-6', '#b9742f', 11) + L('M-14 5q15-20 28-6', '#e2a75a', 4),
    'Pizza crust. Too hard to eat. You could prop up a building with it.',
  ],
  sock: [
    'one sock',
    P('M-8-18h15v20l10 8q4 8-6 8h-10q-9-2-9-12z', '#7ff0e2') +
      R(-8, -18, 15, 6, '#c4391f') +
      P('M7 2l10 8q4 8-6 8l-3-6z', '#c4391f'),
    'One sock, clean-ish. Its twin went out for milk and never came back.',
  ],
  token: [
    'a karaoke token',
    E(0, 0, 16, 16, '#ffc94d', 'stroke="#b9882a" stroke-width="3"') + T(0, 6, 17, '#8a5a14', 'K'),
    "A karaoke token. 'Good for one song. No refunds, no dignity.'",
  ],
  mic: ['a microphone', microphone(-15, 18, 40, 0.85), 'My own microphone. It smells of last night.'],
  half: [
    'half a kebab',
    `<g transform="translate(0 -6)">${kebab(0, 0, 0.95)}</g>`,
    "Half a kebab. I promised Dani a bite, and I'm a person of honour. Mostly.",
  ],
  charger: [
    "Dani's charger",
    R(-14, -16, 18, 18, '#fff', 'rx="3" stroke="#59666b" stroke-width="2"') +
      L('M-9-16v-7M-1-16v-7', '#59666b', 3) +
      L('M-5 2q0 16 12 10q12-6 12 8', '#59666b', 3) +
      R(15, 16, 8, 8, '#59666b'),
    "Dani's charger. There's tape on it. The tape has tape on it.",
  ],
  lentil: [
    'the lentil',
    E(0, 0, 8, 5, '#a8702f') + E(-2, -1.5, 4, 2, '#d99a4f'),
    'One lentil. It was never just a lentil.',
  ],
  condom: [
    'a condom',
    `<g transform="rotate(-10)">${R(-17, -17, 34, 34, '#4aa3b5', 'rx="3"')}${L(
      'M-17-11h34M-17 11h34',
      '#d8f4f8',
      2
    )}${T(0, 5, 11, '#fff', 'SAFE')}</g>`,
    "One condom. Sealed, and in date. I checked twice, because I'm a grown-up now.",
  ],
  cable: [
    'the karaoke cable',
    L('M-14 14q-8-26 8-26t10 16t12 0t0-18', '#222', 5) + R(8, -22, 12, 9, '#8a959c'),
    'Three metres of cable. It once blacked out a flat. Now it wants to be useful.',
  ],
  stick: [
    'a good stick',
    L('M-18 12L18-10M2-1l4-13', '#6b4226', 7),
    "An excellent stick. I'd fetch it myself.",
  ],
  bag: [
    'a dog bag',
    P('M-13-12h26l4 28q-17 8-34 0z', '#22a0a0') + L('M-8-12q8-12 16 0', '#1f5a55', 4),
    'One small bag, for one small duty.',
  ],
  mint: [
    'fresh mint',
    L('M0 18V-14', '#3a8a56', 4) +
      [
        [-1, -14, 0],
        [-1, -4, 1],
        [-1, 6, 1],
      ]
        .map(
          ([x, y]) =>
            E(x - 8, y, 9, 5, '#59c26a', 'transform="rotate(24 ' + (x - 8) + ' ' + y + ')"') +
            E(x + 10, y, 9, 5, '#59c26a', 'transform="rotate(-24 ' + (x + 10) + ' ' + y + ')"')
        )
        .join(''),
    "Fresh mint, slightly chewed. The best smell I've met all day.",
  ],
  pin: [
    'a hairpin',
    L('M-14 14L10-12q8-6 8 2L-8 17', '#ffc94d', 4),
    "Ingrid's hairpin. Small, pointy, and slightly disappointed in me.",
  ],
  teddy: [
    'the teddy bear',
    `<g transform="scale(.46)">${teddy()}</g>`,
    'Captain Buttons. Soft, round, and no light gets through him.',
  ],
  shoes: [
    "Enzo's brown shoes",
    shoe(-4, -6, '#7a4524', '#96592f') + shoe(3, 8, '#9a5a2e', '#bd7a43'),
    "Brown patent leather. Capri, 1974. Madame Colette's husband danced in these. They should go home.",
  ],
  cushion: [
    'a sofa cushion',
    cushion,
    'Soft, warm, and it smells of five years of Sundays.',
  ],
  crank: [
    'an iron handle',
    L('M-18 12H0V-10H18', '#d9a05a', 7) + E(18, -10, 4, 6, '#8a5a2e'),
    'Heavy, square at one end. Something somewhere is missing this.',
  ],
  scrap: [
    'some kebab scraps',
    P('M-16 6q6-16 16-8q12-10 16 6q-4 12-16 10t-16-8z', '#8a4a24') +
      L('M-8 4q6-6 10 0M4 2q4-4 8 2', '#c9793a', 3),
    "Yusuf's finest scraps. I'm not going to eat them. I'm NOT going to eat them.",
  ],
  disco: [
    'the disco ball',
    ball(0, 0, 0.6),
    "Four kilos of pure elegance. Don't drop it. Don't drop it. Don't drop it.",
  ],
  box: [
    'an empty pizza box',
    P('M-20 12L-14-8H14L20 12z', '#e8d5ae') + T(0, 7, 10, '#c4391f', 'PIZZA'),
    "Dry cardboard and old grease. It isn't rubbish, it's a firelighter.",
  ],
  badge: [
    'your work pass',
    R(-18, -12, 36, 26, '#fff', 'rx="3" stroke="#1f4f8a" stroke-width="3"') +
      E(-8, -1, 6, 7, '#e9b28a') +
      L('M3-4h10M3 2h10', '#888', 3) +
      E(6, 8, 8, 4, '#d9402f') +
      R(-5, -20, 10, 8, '#1f4f8a'),
    "My work pass. 'Line 7, Mary Jane Street.' There's ketchup over the company name and my job. Of course there is.",
  ],
  ticket: [
    'a metro ticket',
    `<g transform="rotate(-8)">${R(-20, -10, 40, 20, '#ffc94d', 'rx="2"')}${T(
      0,
      5,
      13,
      '#8d2c1b',
      'x 1'
    )}</g>`,
    'One trip left. Same as me.',
  ],
  umbrella: [
    'an umbrella',
    L('M-14 16L12-12q8-8 10 0', '#5a2a1a', 4) + P('M-16 18l6-16 16-14 8 8-14 16z', '#d9402f'),
    'A long umbrella with a hooked handle. For reaching things that should stay out of reach.',
  ],
  card: [
    'a stamped time card',
    R(-14, -19, 28, 38, '#f8e6c0', 'stroke="#8d4f2c" stroke-width="2"') +
      T(0, -4, 11, '#d9402f', '8:58') +
      L('M-8 4h16M-8 10h16', '#8d4f2c', 2),
    "'Arrived 8:58.' The clock said so, and clocks don't lie. People with umbrellas do.",
  ],
  // called milk because it used to be, and saved games still say so
  milk: [
    'hot chocolate with eight sugars',
    mugWith('#6b3a22') + L('M-8-18q-3-4 0-7M3-18q-3-4 0-7', '#ffc94d', 2),
    "Hot chocolate with eight sugars. It isn't a drink, it's a decision.",
  ],
  pencil: [
    'a pencil',
    `<g transform="rotate(-40)">${R(-18, -4, 28, 8, '#ffc94d')}${R(-24, -4, 7, 8, '#ff8ab0')}${P(
      'M10-4l12 4-12 4z',
      '#d9a05a'
    )}${P('M17-1.7l5 1.7-5 1.7z', '#222')}</g>`,
    "A pencil. It fell behind a sofa in 1996, and went to space. It's done more than me.",
  ],
  leaf: [
    "one of Gerald's buds",
    L('M0 20V8', '#4a8442', 3) + bud(0, 2),
    'One bud. Gerald was very brave about it.',
  ],
  oregano: ['a bag of oregano', herbs(), 'A kilo of oregano. It says so, in big, honest letters.'],
  fake: [
    'a very suspicious bag',
    herbs(L('M-13-5q3-4 5 0t5 0t5 0t5 0t5 0M-11-10q3-4 5 0t5 0t5 0', '#1f4f8a', 1.5)),
    "'DEFINITELY NOT OREGANO.' It has never looked more guilty.",
  ],
  duck: [
    'a rubber duck',
    P('M-18 4q4 16 20 15q18-1 18-20q-8 6-16 4q-16-4-22 1z', '#ffc94d') +
      E(-6, -6, 11, 11, '#ffc94d') +
      P('M-16-7l-9 3 9 4z', '#e8701f') +
      E(-9, -9, 2, 2.5, '#111'),
    'Squeak. He still refuses to answer questions.',
  ],
  hug: [
    "a jar of Grandma's Hug",
    R(-14, -12, 28, 30, '#dff3ea', 'rx="5" stroke="#8fb5ad" stroke-width="2"') +
      E(0, 6, 11, 9, '#6f8f6a') +
      E(-3, 2, 5, 4, '#8fae86') +
      R(-15, -19, 30, 8, '#c4638a', 'rx="2"') +
      P('M0 12q-8-6-4-10q3-2 4 2q1-4 4-2q4 4-4 10z', '#ff8ab0'),
    "Grey, lumpy and humble. It doesn't smell strong. It smells like being told to eat more.",
  ],
  blanket: [
    'a blanket',
    R(-19, -14, 38, 28, '#f2c56c', 'rx="4"') + L('M-19-5h38M-19 5h38', '#2f7d74', 4),
    'A soft blanket. Exactly one parrot wide.',
  ],
};
