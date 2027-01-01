// The cast.
import { kebab } from './scenery.js';
import { E, L, P, R, mouth } from './shapes.js';
import { S, in4 } from '../engine/state.js';

// who: the name used by say(), which moves the mouth, head and arms. Parts: aa and ab arms, b body, hd head, ey eyes, hold what the hand carries.
const person = o => `<g class="p ${o.cls || ''}" data-who="${o.who}" style="--d:-${
  (o.who.charCodeAt(0) % 9) * 0.47 + o.who.length * 0.3
}s">${E(0, 2, 48, 8, '#0005')}
<g class="la">${P('M-24-96h22l-3 88h-17z', o.legs)}${P('M-28-10h26q3 12-3 12h-24q-6-4 1-12z', o.feet)}</g>
<g class="lb">${P('M2-96h22l-2 88h-17z', o.legs)}${L('M13-90l-1 78', '#0002', 4)}${P(
  'M2-10h26q10 5 7 12h-32q-4-5-1-12z',
  o.feet
)}</g>
<g class="b"><g class="aa">${E(-40, -88, 8, 9, o.skin)}${P(
  'M-32-178Q-50-140-47-92l14 1Q-26-130-18-166z',
  o.top
)}</g>
${P('M-34-180Q0-196 34-180Q38-120 44-66Q0-54-44-66Q-38-120-34-180z', o.top)}
${P('M-13-184h26l7 104h-38z', o.shirt)}${o.badge || ''}
${P('M20-182Q38-170 44-66Q34-62 24-61Q32-120 20-182z', '#0002')}
<g class="ab">${o.hold || ''}${E(42, -88, 8, 9, o.skin)}${P(
  'M32-178Q52-140 49-92l-14 1Q28-130 20-166z',
  o.top
)}${P('M32-178Q52-140 49-92l-5 0Q44-136 27-172z', '#0001')}</g>
${R(-8, -196, 16, 16, o.skin)}${P('M-8-186q8 8 16 0v-6h-16z', '#0003')}
<g class="hd">${E(0, -218, 27, 31, o.skin)}${E(27, -216, 5, 8, o.skin)}
${P('M8-248Q34-236 26-205Q20-188 4-187Q22-205 8-248z', '#0002')}
${o.hair}
${
  o.shades
    ? P('M-20-226h18l-2 13q-7 5-14 0zM4-226h20l-3 13q-8 5-14 0z', '#14090d') +
      L('M-22-226h48', '#14090d', 4) +
      L('M-14-223l4 6M10-223l4 6', '#fff8', 2)
    : o.awake
    ? `<g class="ey">${
        E(-9, -219, 6, 6, '#fff') +
        E(13, -219, 6, 6, '#fff') +
        E(-8, -218, 3, 3.5, '#221') +
        E(14, -218, 3, 3.5, '#221')
      }</g>` + L('M-16-230q7-5 13-1M7-231q7-4 13 1', '#0008', 3)
    : `<g class="ey">${
        E(-9, -219, 6, 5, '#fff') +
        E(13, -219, 6, 5, '#fff') +
        E(-8, -218, 2.5, 3, '#221') +
        E(14, -218, 2.5, 3, '#221') +
        P('M-16-224h14v5h-14zM6-224h14v5h-14z', o.skin) +
        L('M-15-219h12M7-219h12', '#0008', 2)
      }</g>` + L('M-14-211q5 3 10 0M8-211q5 3 10 0', '#7a3b4a88', 2.5)
}
${L('M2-215q7 7 0 9', '#0005', 2.5)}${
  o.awake || (o.who === 'me' ? S.f.end === 1 : S.f.end || S.f.finale) ? mouth('M-8-202q9 9 19 0', -198) : mouth('M-6-199q7-4 15 0', -198)
}${o.face || ''}</g>${o.over || ''}</g></g>`;

export const hero = (view = person) =>
  view({
    who: 'me',
    awake: in4(), // smiling, eyes open, in chapter 4; the smile is also there at the end of chapter 1
    skin: '#e9b28a',
    legs: '#7ea0c4',
    feet: S.f.shoes ? '#7a4524' : '#e9d9a8',
    top: S.f.blazer ? '#33405e' : '#c4492f',
    shirt: '#f6ead0',
    shades: S.f.shades,
    badge:
      (S.f.blazer
        ? P('M-43-80Q0-66 43-80L44-66Q0-54-44-66z', '#c4492f') +
          E(-31, -176, 14, 8, '#33405e') +
          E(31, -176, 14, 8, '#33405e') +
          E(20, -112, 3, 3, '#ffc94d') +
          E(21, -96, 3, 3, '#ffc94d')
        : L('M-24-104q24 9 50 0', '#8d2c1b', 7) + L('M4-100l-4 26', '#8d2c1b', 5)) +
      (S.f.tie
        ? P('M-6-184h12l-3 10 7 46-10 12-10-12 7-46z', '#d9402f') +
          L('M-5-160l9-6M-7-146l12-8M-8-132l14-9', '#ffc94d', 3)
        : ''),
    hold:
      S.f.end === 2
        ? kebab(46, -104, 0.9)
        : S.f.end === 1 || S.f.smoke
        ? L('M44-92l20-12', '#fffaf0', 5) +
          E(66, -105, 3, 3, '#ff5a2a') +
          `<g class="smoke">${E(
            0,
            0,
            0,
            0,
            'none'
          )}<circle cx="66" cy="-112" r="6" fill="#fff"/><circle cx="66" cy="-112" r="9" fill="#fff"/></g>`
        : '',
    hair: P(
      'M-28-222Q-40-250-24-252Q-26-268-10-259Q-4-276 8-261Q22-274 22-257Q40-256 28-222Q24-240 10-243Q-14-242-22-232Q-26-228-28-222z',
      '#4a2a1c'
    ),
    belt: S.f.blazer ? '' : L('M-22-108Q0-100 21-106', '#8d2c1b', 7),
    tails: '#c4492f',
    tie: S.f.tie
      ? P('M10-182l6-1 8 34-1 22-7 4-5-10z', '#d9402f') + L('M12-166l6-3M14-152l8-4M14-138l9-4', '#ffc94d', 3)
      : '',
    side: P(
      'M23-238Q36-256 19-257Q14-273 1-262Q-10-277-17-261Q-35-263-30-244Q-40-224-27-202Q-17-198-13-210Q-15-226-4-231Q8-243 23-238z',
      '#4a2a1c'
    ),
  });

// The same person in profile, facing right. Only used while walking; gait() moves the parts.
const dark = c => `color-mix(in srgb,${c} 76%,#1c1238)`;

export const side = o => {
  const leg = (k, c) =>
      `<g class="lg ${k}">${L('M0-90V-48', c(o.legs), 22)}<g class="kn">${L(
        'M0-47V-12',
        c(o.legs),
        19
      )}<g class="ft">${P('M-10-10Q0-14 9-9Q22-5 21 5q0 2-3 2h-26q-5-8-2-17z', c(o.feet))}</g></g></g>`,
    arm = (k, c, hold = '') =>
      `<g class="sh ${k}">${L('M-2-168V-132', c(o.top), 19)}<g class="el">${hold}${E(
        0,
        -87,
        8,
        9,
        c(o.skin)
      )}${P('M-11-131L-12-94h21l-2-37z', c(o.top))}${E(-2, -131, 9.5, 9.5, c(o.top))}${L(
        'M-8-131L-10-96',
        '#0002',
        3
      )}</g>${L('M-10-166L-9-134', '#0002', 3)}</g>`;
  return `<g class="p" data-who="${o.who}">${E(0, 2, 44, 8, '#0005')}<g class="up">${arm('far', dark)}${leg(
    'far',
    dark
  )}${leg('near', c => c)}
<g class="sk bk">${P('M-23-112H8L9-62Q-12-54-33-62z', dark(o.tails))}</g><g class="sk fr">${P(
    'M-20-112H21L28-62Q6-54-19-61z',
    o.tails
  )}</g>
${P('M-12-187Q-30-162-23-118L-25-84Q0-76 23-84L21-118Q25-164 9-187z', o.top)}${P(
    'M3-187h6Q25-164 21-118L22-98Q16-94 11-97Q16-150 3-187z',
    o.shirt
  )}${o.tie || ''}${o.belt || ''}
<g class="hw">${R(-9, -200, 16, 18, o.skin)}${P('M-9-188q10 6 16-3v-5h-16z', '#0003')}${E(
    0,
    -218,
    26,
    31,
    o.skin
  )}${P('M23-225q13 9 12 14q-4 4-13 2z', o.skin)}${L('M33-209q-4 3-8 1', '#0003', 2)}
${o.side}${E(-7, -214, 5, 8, o.skin)}${L('M-8-218q4 3 1 8', '#0004', 2)}
${
  o.shades
    ? P('M7-228h20l-3 14q-8 4-14-1z', '#14090d') +
      L('M-7-222L8-226H27', '#14090d', 4) +
      L('M13-225l4 6', '#fff8', 2)
    : `<g class="ey">${
        E(15, -219, 5, 6, '#fff') +
        E(17, -218, 2.5, 3.5, '#221') +
        (o.awake ? '' : P('M9-226h12v6h-12z', o.skin) + L('M10-220h10', '#0008', 2))
      }</g>` + (o.awake ? L('M10-231q6-4 11 0', '#0008', 3) : L('M11-210q5 3 8 0', '#7a3b4a88', 2.5))
}
${L(o.awake ? 'M8-201q5 6 12 2' : 'M9-198q5-5 11-2', '#5a2020', 3)}</g>
${arm('near', c => c, o.hold ? `<g transform="translate(-42 0)">${o.hold}</g>` : '')}</g></g>`;
};

export const dani = () =>
  person({
    who: 'dani',
    awake: S.f.daniUp, // the rooftop party cheers everyone up
    skin: '#a96c47',
    legs: '#3b3f5c',
    feet: '#eee',
    top: '#1f8f8a',
    shirt: '#ffd35c',
    hair:
      E(-20, -242, 17, 16, '#251418') +
      E(0, -252, 20, 17, '#251418') +
      E(21, -242, 17, 16, '#251418') +
      E(-28, -224, 9, 14, '#251418') +
      E(29, -226, 8, 12, '#251418'),
  });

export const naomi = () =>
  person({
    who: 'naomi',
    awake: S.f.naomiUp, // the rooftop party cheers everyone up
    skin: '#d79a70',
    legs: '#4a5a3f',
    feet: '#7a3f22',
    top: '#d99a2b',
    shirt: '#f6ead0',
    hair:
      P(
        'M-27-214Q-42-252-6-256Q40-258 30-206Q28-176 36-160Q18-168 22-206Q22-238 2-238Q-22-238-27-214z',
        '#a83a22'
      ) + P('M-30-232q30-26 62 0l-4-14q-26-22-54 0z', '#1f5a55'),
    cls: 'busk',
    over:
      E(-10, -100, 30, 26, '#b5713a') +
      E(16, -108, 22, 20, '#b5713a') +
      E(4, -104, 8, 8, '#4a2412') +
      P('M26-116l62-34 5 9-62 34z', '#5a2e18') +
      R(84, -160, 16, 15, '#3a1d10', 'transform="rotate(-28 92 -152)"') +
      L('M-18-94L88-148', '#f6ead0', 1.5),
  }) + (S.f.crowd ? R(4, -22, 20, 12, '#7ff0e2') : P('M5-20h18v9H5z', '#d79a70'));

export const yusuf = () =>
  person({
    who: 'yusuf',
    awake: S.f.yusufUp, // the rooftop party cheers everyone up
    skin: '#c98a5e',
    legs: '#333',
    feet: '#222',
    top: '#f4efe2',
    shirt: '#c4391f',
    hair:
      P('M-28-226q-2-34 28-34t28 34q-28-10-56 0z', '#c4391f') +
      P('M-30-224q30-12 60 0l-1 7q-29-10-58 0z', '#8d2415'),
    face: P('M-14-200q8-10 16-4q8-6 16 4q-8 5-16 0q-8 5-16 0z', '#2a1a12'),
  });

export const ingrid = () =>
  person({
    who: 'ingrid',
    skin: '#dfa27c',
    legs: '#33405e',
    feet: '#d9533a',
    top: '#e8705a',
    shirt: '#fff3dc',
    awake: true,
    hair:
      P(
        'M-29-206Q-44-256 0-258Q46-256 32-204Q40-180 28-172Q18-196 25-222Q4-226-8-244Q-14-228-25-222Q-19-196-27-172Q-40-180-29-206z',
        '#1d1a2b'
      ) +
      E(-29, -190, 3, 5, '#ffc94d') +
      E(30, -190, 3, 5, '#ffc94d'),
  });

export const jensen = () =>
  person({
    who: 'jensen',
    skin: '#f0c6a2',
    legs: '#555',
    feet: '#222',
    top: '#fff',
    shirt: '#4aa3b5',
    awake: true,
    badge: R(-28, -150, 16, 20, '#e6efef') + R(-23, -154, 3, 10, '#1f9a63'),
    hair:
      P('M-27-226q-12 14-4 30l6-4v-24zM27-226q12 14 4 30l-6-4v-24z', '#c9ccd2') +
      L('M-19-218a9 9 0 1 0 18 0a9 9 0 1 0-18 0M4-218a9 9 0 1 0 18 0a9 9 0 1 0-18 0M-1-219h5', '#333', 2.5),
  });

export const novak = () =>
  person({
    who: 'novak',
    cls: S.f.novak ? 'shut' : '',
    skin: '#d99f78',
    legs: '#444',
    feet: '#222',
    top: '#8a7a5a',
    shirt: '#fff',
    badge: P('M-5-182h10l-2 9 5 34-8 10-8-10 5-34z', '#4aa3b5'),
    hair: P('M-28-218q-2-22 8-28q4 10 20 8t20-8q10 8 8 28l-5-10q-22-8-46 0z', '#2a211c'),
  });

export const rao = () =>
  person({
    who: 'rao',
    skin: '#c99068',
    legs: '#333',
    feet: '#222',
    top: '#5a2a3a',
    shirt: '#f6ead0',
    awake: true,
    hair:
      P(
        'M-30-206Q-40-258 0-260Q40-258 30-206Q34-196 28-190L25-226Q0-240-25-226L-28-190Q-34-196-30-206z',
        '#cfc6c0'
      ) +
      E(0, -264, 15, 12, '#cfc6c0') +
      L('M-29-233H29', '#1f4f5a', 5) +
      E(-12, -234, 10, 8, '#dff5f5', 'stroke="#4aa3b5" stroke-width="4"') +
      E(12, -234, 10, 8, '#dff5f5', 'stroke="#4aa3b5" stroke-width="4"'),
  });

export const colette = hold =>
  person({
    who: 'colette',
    hold,
    skin: '#f3c9a4',
    legs: '#f3c9a4',
    feet: '#c4263e',
    top: '#e2648a',
    shirt: '#ffd9e4',
    awake: true,
    hair:
      P('M-30-210q-6-44 30-46q36 2 30 46q-8-26-30-26t-30 26z', '#cfc6d6') +
      [-24, -8, 9, 25].map((x, i) => E(x, i % 3 ? -244 : -232, 9, 8, '#58b8c4')).join('') +
      E(-29, -200, 4, 5, '#ffc94d') +
      E(30, -200, 4, 5, '#ffc94d'),
  });

// The aliens look as tired as you did in chapter 1, until they get what they came for.
export const zib = () =>
  person({
    who: 'zib',
    awake: S.f.paid,
    skin: '#7fc46a',
    legs: '#4a2f7a',
    feet: '#2f1d52',
    top: '#5a3a8a',
    shirt: '#c9b0f0',
    badge: E(-32, -176, 15, 8, '#ffc94d') + E(32, -176, 15, 8, '#ffc94d') + E(0, -150, 9, 9, '#ffc94d'),
    hair:
      E(0, -240, 40, 30, '#7fc46a') +
      P('M14-268Q48-254 36-226Q30-216 24-214Q30-242 14-268z', '#0002') +
      L('M-16-264q-4-16-18-22M16-264q4-16 18-22', '#5fa34c', 5) +
      E(-35, -287, 7, 7, '#ffc94d') +
      E(35, -287, 7, 7, '#ffc94d') +
      E(-22, -250, 5, 4, '#5fa34c') +
      E(-10, -258, 3, 2.5, '#5fa34c'),
  });

export const zab = () =>
  person({
    who: 'zab',
    awake: S.f.paid,
    skin: '#b98ad6',
    legs: '#3f6f78',
    feet: '#24474e',
    top: '#eef4f2',
    shirt: '#4a9aa0',
    badge: R(-32, -140, 16, 20, '#d5dfdc') + L('M-28-146v12M-22-146v12', '#d9402f', 3),
    hair:
      P('M-32-226Q-34-292 0-294Q34-292 32-226Q18-238 0-236Q-18-238-32-226z', '#b98ad6') +
      P('M12-292Q36-284 32-226L24-232Q28-268 12-292z', '#0002') +
      L('M0-292v-18M-14-288l-8-16M14-288l8-16', '#9a68b8', 5) +
      E(0, -313, 6, 6, '#7ff0e2') +
      E(-24, -307, 6, 6, '#7ff0e2') +
      E(24, -307, 6, 6, '#7ff0e2') +
      E(0, -256, 11, 9, '#fff') +
      E(0, -255, 4, 5, '#221'),
  });

export const moss = () =>
  person({
    who: 'moss',
    awake: S.f.free,
    skin: '#dca985',
    legs: '#6a5a3a',
    feet: '#4a3a2a',
    top: '#5f7f3f',
    shirt: '#e8d9b0',
    hair:
      P(
        'M-29-206Q-44-252 0-254Q46-252 32-204Q40-176 28-168Q18-196 25-222Q0-232-25-222Q-19-196-27-168Q-40-176-29-206z',
        '#9a8a6a'
      ) +
      P('M-30-226Q-30-266 0-266Q30-266 30-226z', '#d9792f') +
      R(-32, -234, 64, 11, '#b85a1c', 'rx="5"'),
    face:
      P('M-25-204Q-24-170 1-160Q26-170 27-204Q18-191 1-191Q-16-191-25-204z', '#9a8a6a') +
      P('M-12-205q7-7 13-2q6-5 13 2q-6 3-13 0q-7 3-13 0z', '#857654'),
  });

export const brandt = () =>
  person({
    who: 'brandt',
    skin: '#a8704c',
    legs: '#1d2b4a',
    feet: '#111',
    top: '#2f4670',
    shirt: '#a9c4e6',
    badge: P('M-4-184h9l-2 9 5 32-7 9-7-9 4-32z', '#1d2b4a') + P('M-30-152l6-5 6 5v8l-6 5-6-5z', '#ffc94d'),
    hair:
      P('M-28-212Q-36-250 0-250Q36-250 29-208L24-226H-24z', '#2a1a14') +
      E(30, -236, 11, 11, '#2a1a14') +
      P('M-34-240Q-34-266 0-266Q34-266 34-240L28-228H-28z', '#2f4670') +
      P('M-30-231q30-9 60 0l4 7q-34-8-68 0z', '#111') +
      P('M-6-252l6-5 6 5v7l-6 5-6-5z', '#ffc94d'),
  });
