// The metro station.
import { dog } from '../art/animals.js';
import { naomi } from '../art/people.js';
import { E, L, P, R, T, hotspot } from '../art/shapes.js';
import { fx } from '../engine/audio.js';
import { me, talk } from '../engine/dialogue.js';
import { drop } from '../engine/inventory.js';
import { draw, go } from '../engine/stage.js';
import { S } from '../engine/state.js';
import { board, takeTrain } from '../story/chapter4.js';

const light = () => (S.f.pass ? '#59c26a' : '#db3948');

export const art = {
  back: () =>
    R(0, 0, 960, 480, '#f1ede0') +
    L(
      Array.from({ length: 20 }, (_, i) => `M${i * 50} 60V372`).join('') +
        'M0 110H960M0 160H960M0 210H960M0 260H960M0 310H960',
      '#d9d2be',
      3
    ) +
    R(0, 0, 960, 60, '#1f4f8a') +
    T(300, 40, 26, '#fff', 'Professor Rao Square') +
    P('M0 372H960V480H0z', '#8a8795') +
    L('M0 420H450M150 372l-30 108M330 372l-20 108', '#767285', 3) +
    hotspot(
      'toStreet6',
      R(12, 96, 110, 280, '#443c5d'),
      ...[0, 1, 2, 3, 4, 5].map(i =>
        R(20 + i * 6, 330 - i * 38, 94 - i * 12, 38, i % 2 ? '#aab4b8' : '#c3cbce')
      ),
      R(20, 100, 94, 28, '#1f4f8a'),
      T(67, 120, 16, '#fff', 'Way out')
    ) +
    hotspot(
      'map',
      R(150, 96, 150, 110, '#fff', 'stroke="#1f4f8a" stroke-width="5"'),
      E(225, 146, 52, 30, 'none', 'stroke="#db3948" stroke-width="6"'),
      ...[0, 1, 2, 3, 4, 5, 6].map(i =>
        E(
          225 + 52 * Math.cos(i * 0.9),
          146 + 30 * Math.sin(i * 0.9),
          5,
          5,
          '#fff',
          'stroke="#343041" stroke-width="2"'
        )
      ),
      T(225, 151, 16, '#db3948', 'Line 7'),
      T(225, 195, 11, '#343041', 'circle line')
    ) +
    hotspot('naomi', `<g transform="translate(240 424)">${naomi()}</g>`) +
    hotspot('dog', dog(150, 432)) +
    '<g transform="translate(50 0)">' +
    hotspot(
      'train',
      R(500, 104, 470, 276, '#db4f49', 'rx="18"'),
      R(500, 250, 470, 40, '#fff3dc'),
      R(524, 136, 92, 92, '#bfe6ea', 'rx="8"'),
      R(800, 136, 140, 92, '#bfe6ea', 'rx="8"'),
      E(570, 196, 20, 24, '#443c5d', 'opacity=".5"'),
      E(860, 200, 22, 26, '#443c5d', 'opacity=".5"'),
      R(640, 128, 136, 244, '#8d224f'),
      ...(S.f.wedge
        ? [
            R(646, 134, 20, 238, '#c9d0d2'),
            R(750, 134, 20, 238, '#c9d0d2'),
            R(666, 134, 84, 238, '#ffe9b8'),
            L('M672 366q10-18 22-4', '#c98a44', 9),
          ]
        : [
            R(646, 134, 60, 238, '#c9d0d2'),
            R(710, 134, 60, 238, '#c9d0d2'),
            R(656, 150, 40, 90, '#bfe6ea', 'rx="5"'),
            R(720, 150, 40, 90, '#bfe6ea', 'rx="5"'),
          ]),
      R(500, 372, 470, 16, '#443c5d')
    ) +
    P('M470 388H960V400H470z', '#ffc94d') +
    // The far side of the barrier, and the gate itself when it is shut. You walk in front of these...
    hotspot(
      'gate',
      R(404, 296, 88, 104, '#aeb8bb', 'rx="6"'),
      R(404, 296, 88, 14, '#dfe5e6', 'rx="6"'),
      R(414, 318, 18, 12, light()),
      S.f.pass
        ? ''
        : P('M420 222L484 250V480L420 400z', '#ffc94d') +
            P('M420 222L484 250V264L420 236z', '#443c5d') +
            E(452, 302, 20, 27, '#db3948') +
            P('M437 292L467 305V314L437 301z', '#fff')
    ) +
    '</g>',
  // ...and behind this, the near side, which reaches the bottom of the screen.
  front: () =>
    `<g data-h="gate" transform="translate(50 0)">${
      E(450, 480, 74, 10, '#0005') +
      R(388, 356, 124, 136, '#c9d0d2', 'rx="8"') +
      P('M388 366q0-10 10-10h104q10 0 10 10v12H388z', '#eef2f2') +
      R(500, 378, 12, 114, '#0002') +
      R(402, 394, 34, 24, '#443c5d', 'rx="4"') +
      R(407, 399, 24, 14, light(), 'rx="2"') +
      R(446, 402, 40, 7, '#443c5d', 'rx="3"') +
      T(450, 454, 15, '#1f4f8a', 'Tickets')
    }</g>`,
};

export const things = {
  toStreet6: {
    n: 'the way out',
    x: 100,
    look: 'Up to the street. Away from responsibility.',
    use: () => go('street', 500),
  },

  map: {
    n: 'the metro map',
    x: 230,
    look: "Line 7. It's a circle. Whatever happens, you end up where you started.",
    use: () =>
      me(
        'Professor Rao Square, six more stops, then Mary Jane Street. The long way round, by the look of it.'
      ),
  },

  gate: {
    n: 'the ticket barrier',
    x: 410,
    look: () =>
      me(
        S.f.pass
          ? "Green light. I'm a citizen again."
          : "It wants a ticket. It's the only thing awake down here."
      ),
    use: () =>
      me(S.f.pass ? "It's open. I shouldn't push my luck." : 'I pushed it. It pushed back. I need a ticket.'),
    on: {
      ticket: async () => {
        drop('ticket');
        S.f.pass = true;
        fx('ding');
        draw();
        await me('Beep! Welcome aboard. Now, the train.');
      },
      badge: () => me("Wrong card. This one only opens a job I can't remember."),
    },
  },

  train: {
    n: 'the train',
    x: () => (S.f.pass ? 740 : 410),
    look: "Line 7. The doors open for one second, then slam. It's a very ambitious train.",
    use: takeTrain,
    on: {
      crust: async () => {
        if (!S.f.pass) return me('Good idea, but I have to get past the barrier first.');
        drop('crust');
        S.f.wedge = true;
        fx('click');
        draw();
        await talk(
          'me',
          'Crust, do your thing.',
          'tannoy',
          'DOORS CLOS... DOORS... OH, FORGET IT.',
          'me',
          'Undefeated. That crust deserves a pension.'
        );
        await board();
      },
    },
  },
};
