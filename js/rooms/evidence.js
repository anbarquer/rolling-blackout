// The evidence room.
import { scatter } from '../art/scenery.js';
import { E, L, NOP, P, R, T, hotspot } from '../art/shapes.js';
import { fx } from '../engine/audio.js';
import { me } from '../engine/dialogue.js';
import { has, take } from '../engine/inventory.js';
import { draw, go } from '../engine/stage.js';
import { S } from '../engine/state.js';
import { swapJar } from '../story/chapter6.js';

const jar = (x, lid, c, mark) =>
  R(x - 20, 262, 40, 46, '#dff3ea', 'rx="6" stroke="#8fb5ad" stroke-width="2"') +
  E(x, 292, 15, 12, c) +
  R(x - 22, 252, 44, 11, lid, 'rx="3"') +
  mark;

export const art = {
  back: () =>
    R(0, 0, 960, 480, '#554e6d') +
    R(0, 372, 960, 108, '#6a647c') +
    L('M0 410H960M0 448H960M220 372l-40 108M480 372v108M740 372l40 108', '#59536e', 3) +
    R(0, 364, 960, 10, '#3c3652') +
    hotspot(
      'toStation',
      R(22, 88, 116, 288, '#39324d'),
      R(30, 96, 100, 280, '#5f8a6a'),
      R(50, 130, 60, 60, '#dfeef4', 'opacity=".7" rx="3"'),
      E(118, 262, 6, 6, '#ffc94d')
    ) +
    hotspot(
      'boxes',
      R(160, 40, 360, 336, '#39324d'),
      ...Array.from({ length: 30 }, (_, i) => {
        const x = 170 + (i % 6) * 58,
          y = 52 + ((i / 6) | 0) * 64,
          gone = i === 15 && S.f.open;
        return gone
          ? R(x, y, 50, 46, '#221c33')
          : R(x, y + scatter(i) * 8, 50, 46 - scatter(i) * 8, ['#b98d5c', '#ae784d', '#c99a62'][i % 3]) +
              R(x + 11, y + 16, 28, 12, '#f4efe2') +
              L(`M${x + 15} ${y + 22}h20`, '#77767d', 2);
      }),
      ...[0, 1, 2, 3, 4].map(j => R(160, 98 + j * 64, 360, 8, '#757186'))
    ) +
    R(330, 0, 360, 10, '#e9f2f6') +
    P('M330 10h360l90 362H240z', '#fff', `opacity=".08" ${NOP}`) +
    hotspot(
      'duck',
      R(560, 150, 130, 10, '#8a97a1', 'rx="3"'),
      has('duck') || S.f.quiet
        ? ''
        : P('M600 126q6 24 30 22q28-2 28-31q-12 9-25 6q-25-6-33 3z', '#ffc94d') +
            E(618, 112, 17, 17, '#ffc94d') +
            P('M603 110l-14 5 14 6z', '#e8701f') +
            E(613, 107, 3, 3.5, '#120e1d'),
      R(604, 162, 44, 16, '#f4efe2') + T(626, 174, 10, '#343041', '7')
    ) +
    hotspot(
      'gnome',
      E(840, 430, 44, 7, '#0004'),
      P('M812 428l6-54h44l6 54z', '#3f6fa8'),
      P('M816 376q24 40 48 0l-8-22h-32z', '#f4f4f0'),
      E(840, 352, 19, 18, '#e9b28a'),
      P('M814 346q8-62 30-76q16 30 22 76q-26-12-52 0z', '#db3948'),
      E(840, 358, 6, 5, '#d98a6a'),
      E(833, 350, 2.5, 3, '#231f2f') + E(848, 350, 2.5, 3, '#231f2f'),
      R(818, 420, 20, 12, '#3c2129', 'rx="4"') + R(844, 420, 20, 12, '#3c2129', 'rx="4"'),
      R(862, 388, 34, 18, '#f4efe2') + T(879, 401, 11, '#343041', '12')
    ) +
    hotspot(
      'evtable',
      R(560, 330, 210, 12, '#8a97a1', 'rx="3"'),
      L('M576 342v58M754 342v58', '#757186', 9),
      S.f.open
        ? ''
        : L('M640 330l24-50M664 280l26 10', '#3c3652', 7) +
            P('M684 280l26 12-14 20-22-12z', '#ffd83d') +
            E(636, 328, 22, 5, '#3c3652')
    ) +
    (S.f.open
      ? hotspot(
          'jars',
          R(578, 308, 174, 10, '#c9d0d2', 'rx="3"'),
          R(590, 318, 150, 14, '#656077', 'rx="3"'),
          R(640, 320, 40, 10, '#161025'),
          E(724, 325, 4, 4, '#ff4a3a', 'class="ray"'),
          jar(
            610,
            '#231f2f',
            '#7fff4a',
            P('M602 276h16l-3 9h-10z', '#231f2f') + E(606, 273, 2, 2, '#fff') + E(614, 273, 2, 2, '#fff')
          ),
          S.f.swap
            ? P('M642 252h46l4 56h-54z', '#c99a62') +
                P('M642 252l8-8h30l8 8z', '#ae784d') +
                T(665, 288, 9, '#2f5a2a', 'OREGANO')
            : jar(665, '#c4628b', '#6f8f6a', P('M665 284q-10-8-5-13q4-2 5 3q1-5 5-3q5 5-5 13z', '#ff8ab0')),
          jar(720, '#4a8442', '#9fd06a', L('M710 280l3-8M718 280l2-10M727 280l2-8', '#4a8442', 3))
        )
      : ''),
};

export const things = {
  toStation: {
    n: 'the front desk',
    x: 110,
    look: 'Back to the sergeant, and back to Biscuit.',
    use: () => go('station', 550),
  },

  boxes: {
    n: 'the evidence boxes',
    x: 340,
    look: 'Ten thousand boxes, in perfect order. Somebody in this building loves shelves.',
    use: async () => {
      if (S.f.open) return me('Case 0420 is already on the table. The rest is none of my business. Mostly.');
      if (!S.f.case)
        return me("Every box has a case number, and I don't know Moss's. The police must have written it on something in his flat.");
      S.f.open = true;
      fx('rustle');
      draw();
      await me(
        "Case 0418... 0419... 0420! Of course it's 0420.",
        'Three jars, sitting on a scale. And the scale has a little red light.'
      );
    },
  },

  jars: {
    n: 'the three jars',
    x: 560,
    look: () =>
      me(
        S.f.swap
          ? 'Two jars and a kilo of oregano. Moss is going to have a very confusing trial.'
          : "'Nuclear Dragon', 'Grandma's Hug' and 'Sunday Lawn'. One kilo each, says the scale."
      ),
    use: () =>
      me(
        S.f.swap
          ? 'I have what I came for. Time to leave, slowly, whistling.'
          : "If I pick one up, the alarm goes off. I'd have to put something down that weighs exactly the same."
      ),
    on: { fake: swapJar },
  },

  evtable: {
    n: 'a table',
    x: 560,
    look: () =>
      me(
        S.f.open
          ? 'The box from case 0420. I made a mess of it.'
          : 'A table and a lamp, for looking at clues.'
      ),
    use: () => me('I leaned on it, like a detective. It felt good.'),
    on: { fake: () => (S.f.open ? swapJar() : me("Not yet. I still have to find Moss's box.")) },
  },

  duck: {
    n: () => (has('duck') || S.f.quiet ? 'an empty shelf' : 'a rubber duck'),
    x: 600,
    look: () =>
      me(
        has('duck') || S.f.quiet
          ? 'Exhibit 7 is out on parole.'
          : "'Exhibit 7: rubber duck. Squeaks. Refused to answer questions.'"
      ),
    use: async () => {
      if (has('duck') || S.f.quiet) return me('Nothing left but a small wet ring.');
      take('duck');
      draw();
      await me("Squeak. Sorry. Squeak. Shh! You're free now.");
    },
  },

  gnome: {
    n: 'a garden gnome',
    x: 760,
    look: "'Exhibit 12: garden gnome. Found in eleven different gardens. Never says how.'",
    use: () => me('He winked at me. I need more sleep.'),
  },
};
