// Music, voices and effects. Everything is synthesised: there are no audio files.
import { paused } from './pause.js';
import { $, KEY, S } from './state.js';

const MUTE = KEY + '-mute';
let ac = null,
  bus,
  music,
  muffle,
  hum,
  muted = false,
  voice = null,
  feet = null;
try {
  muted = localStorage.getItem(MUTE) === '1';
} catch {}
export const isMuted = () => muted;

export const toggleMute = () => {
  muted = !muted;
  try {
    localStorage.setItem(MUTE, muted ? '1' : '0');
  } catch {}
  if (muted) ac?.suspend();
  else wake();
};

export const freeze = () => ac?.suspend(); // wake() goes on from the same note

const hz = m => 440 * 2 ** ((m - 69) / 12); // notes are MIDI numbers
const live = () => ac && !muted && !document.hidden;
const gain = (v, to) => {
  const g = ac.createGain();
  g.gain.value = v;
  g.connect(to);
  return g;
};

export const wake = () => {
  // browsers only allow sound after a click, so this runs on every click
  if (muted || paused || !window.AudioContext) return;
  if (!ac) {
    ac = new AudioContext();
    const end = ac.createDynamicsCompressor();
    end.connect(ac.destination);
    bus = gain(0.8, end);
    muffle = ac.createBiquadFilter();
    muffle.type = 'lowpass';
    muffle.connect(end);
    music = gain(0.3, muffle);
    hum = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
    const a = hum.getChannelData(0);
    for (let i = 0; i < a.length; i++) a[i] = Math.random() * 2 - 1;
    setInterval(band, 90);
  }
  if (ac.state !== 'running') ac.resume();
};

const shape = (src, t, len, vol, to) => {
  const g = ac.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(vol, t + 0.008);
  g.gain.exponentialRampToValueAtTime(0.0001, t + len);
  src.connect(g);
  g.connect(to);
  src.start(t);
  src.stop(t + len + 0.02);
};

const tone = (m, t, len, vol, type = 'triangle', to = bus, slide = m) => {
  const o = ac.createOscillator();
  o.type = type;
  o.frequency.setValueAtTime(hz(m), t);
  if (slide !== m) o.frequency.exponentialRampToValueAtTime(hz(slide), t + len);
  shape(o, t, len, vol, to);
};

const hiss = (t, len, vol, freq, type = 'bandpass', to = bus) => {
  const n = ac.createBufferSource(),
    f = ac.createBiquadFilter();
  n.buffer = hum;
  n.loop = true;
  f.type = type;
  f.frequency.value = freq;
  n.connect(f);
  const g = ac.createGain();
  g.gain.value = 1;
  f.connect(g);
  const e = ac.createGain();
  e.gain.setValueAtTime(0.0001, t);
  e.gain.linearRampToValueAtTime(vol, t + 0.006);
  e.gain.exponentialRampToValueAtTime(0.0001, t + len);
  g.connect(e);
  e.connect(to);
  n.start(t);
  n.stop(t + len + 0.02);
};

const repeat = (n, f) => {
  for (let i = 0; i < n; i++) f(i);
};

const FX = {
  take: t => {
    tone(76, t, 0.1, 0.2);
    tone(83, t + 0.07, 0.2, 0.2);
  },
  pick: t => tone(88, t, 0.05, 0.25),
  door: t => {
    tone(45, t, 0.12, 0.8, 'triangle', bus, 33);
    hiss(t, 0.05, 0.8, 900);
    hiss(t + 0.17, 0.06, 0.6, 1500);
  },
  click: t => {
    hiss(t, 0.025, 0.7, 2600);
    tone(64, t, 0.03, 0.2, 'square');
  },
  flick: t =>
    repeat(3, i => {
      hiss(t + i * 0.35, 0.04, 0.6, 4200);
      hiss(t + i * 0.35 + 0.05, 0.05, 0.25, 2500);
    }),
  trip: t => {
    hiss(t, 0.05, 0.9, 1500);
    tone(62, t + 0.02, 0.35, 0.2, 'sawtooth', bus, 28);
    repeat(4, i => hiss(t + 0.05 + i * 0.06, 0.03, 0.4, 5000));
  },
  power: t => {
    hiss(t, 0.05, 0.8, 1500);
    repeat(4, i => tone(48 + [0, 7, 12, 16][i], t + 0.08 + i * 0.09, 0.7, 0.16));
  },
  drink: t => repeat(3, i => tone(48, t + i * 0.28, 0.14, 0.45, 'sine', bus, 62)),
  pour: t => {
    hiss(t, 1.1, 0.35, 1100);
    repeat(9, i => tone(60 + Math.random() * 14, t + i * 0.11, 0.07, 0.1, 'sine', bus, 80));
  },
  boil: t => {
    hiss(t, 1.7, 0.3, 2200);
    repeat(22, i => tone(50 + Math.random() * 16, t + i * 0.07, 0.06, 0.2, 'sine', bus, 74));
    tone(91, t + 1.7, 0.09, 0.2, 'square');
  },
  crack: t => {
    repeat(6, i => hiss(t + i * 0.13 * Math.random() * 2, 0.03, 0.8, 3200));
    hiss(t + 0.4, 1.6, 0.4, 6000, 'highpass');
  },
  rustle: t => repeat(6, i => hiss(t + i * 0.17, 0.11, 0.3, 3000 + i * 500)),
  flame: t => {
    hiss(t, 0.04, 0.8, 4500);
    hiss(t + 0.12, 0.7, 0.4, 600);
  },
  inhale: t => hiss(t, 1.1, 0.7, 1800),
  coin: t => {
    tone(88, t, 0.07, 0.18, 'square');
    tone(95, t + 0.07, 0.4, 0.18, 'square');
  },
  ding: t => [72, 76, 79, 84].forEach((m, i) => tone(m, t + i * 0.07, 0.25, 0.2)),
  sad: t =>
    [62, 61, 60, 57].forEach((m, i) =>
      tone(m, t + i * 0.22, i === 3 ? 0.7 : 0.2, 0.18, 'sawtooth', bus, m - 0.6)
    ),
  boo: t => [45, 48, 50].forEach(m => tone(m, t, 1, 0.14, 'sawtooth', bus, m - 5)),
  cheer: t => {
    hiss(t, 2.6, 0.5, 1500);
    repeat(50, i => hiss(t + Math.random() * 2.3, 0.025, 0.5, 1200 + Math.random() * 1600));
    [60, 64, 67, 72, 76].forEach((m, i) => tone(m, t + i * 0.1, 0.8, 0.18, 'square'));
  },
  munch: t =>
    repeat(4, i => {
      hiss(t + i * 0.3, 0.07, 0.7, 1900);
      hiss(t + i * 0.3 + 0.07, 0.06, 0.4, 900);
    }),
  croak: t =>
    repeat(9, i => {
      hiss(t + i * 0.06, 0.045, 0.5, 500);
      tone(38 + Math.random() * 4, t + i * 0.06, 0.045, 0.3, 'sawtooth');
    }),
  growl: t =>
    repeat(26, i => tone(29 + 5 * Math.sin(i / 4) + Math.random() * 2, t + i * 0.055, 0.07, 0.4, 'sawtooth')),
  meow: t => {
    tone(69, t, 0.16, 0.2, 'sawtooth', bus, 77);
    tone(77, t + 0.15, 0.4, 0.2, 'sawtooth', bus, 66);
  },
  purr: t => repeat(22, i => hiss(t + i * 0.055, 0.035, 1.4, 260)),
  spit: t => hiss(t, 0.6, 0.5, 5000, 'highpass'),
  coo: t => repeat(3, i => tone(57, t + i * 0.24, 0.2, 0.35, 'sine', bus, i === 1 ? 62 : 55)),
  buzz: t => {
    tone(46, t, 0.6, 0.3, 'square');
    tone(46.4, t, 0.6, 0.3, 'sawtooth');
  },
  phone: t =>
    repeat(2, i => {
      tone(83, t + i * 0.35, 0.1, 0.25, 'square');
      tone(88, t + i * 0.35 + 0.11, 0.16, 0.25, 'square');
    }),
  beep: t => repeat(4, i => tone(86, t + i * 0.16, 0.09, 0.2, 'square')),
  train: t => {
    hiss(t, 2.6, 0.5, 300);
    repeat(8, i => {
      hiss(t + 0.5 + i * 0.24, 0.05, 0.6, 900);
      hiss(t + 0.58 + i * 0.24, 0.04, 0.4, 700);
    });
    tone(40, t, 1.4, 0.25, 'sawtooth', bus, 58);
  },
  beam: t => {
    repeat(3, i => tone(57 + i * 7, t, 1.5, 0.14, 'sine', bus, 81 + i * 7));
    repeat(14, i => tone(84 + (i % 4) * 3, t + i * 0.1, 0.12, 0.06, 'triangle'));
  },
  stamp: t => {
    tone(40, t, 0.1, 0.8, 'triangle', bus, 30);
    hiss(t, 0.06, 0.8, 1200);
    tone(91, t + 0.12, 0.3, 0.15);
  },
  snore: t =>
    repeat(2, i => {
      repeat(12, j => hiss(t + i * 1.5 + j * 0.05, 0.05, 0.5, 170 + j * 8));
      hiss(t + i * 1.5 + 0.8, 0.5, 0.2, 1400);
    }),
  woof: t => {
    tone(58, t, 0.14, 0.8, 'sawtooth', bus, 46);
    hiss(t, 0.09, 0.8, 700);
  },
  howl: t => {
    tone(57, t, 0.35, 0.22, 'triangle', bus, 69);
    tone(69, t + 0.34, 1, 0.22, 'triangle', bus, 64);
  },
};

export const fx = n => {
  if (live()) FX[n](ac.currentTime + 0.01);
};

const hush = g => {
  if (g) {
    g.gain.setTargetAtTime(0, ac.currentTime, 0.008); // a sudden stop would pop
    setTimeout(() => g.disconnect(), 50);
  }
  return null;
};

// Voices are babble: one wave and one pitch per person. [wave, note, volume, cutoff]
// Low sawtooth and square waves crackle. A cutoff, in Hz, rounds them off and makes their syllables longer.
const VOICE = {
  me: ['triangle', 52, 0.3],
  dani: ['square', 59, 0.17, 900],
  colette: ['sawtooth', 64, 0.2],
  yusuf: ['sawtooth', 45, 0.26, 600],
  naomi: ['triangle', 66, 0.25],
  ingrid: ['triangle', 62, 0.3],
  jensen: ['square', 50, 0.2, 800],
  parrot: ['sawtooth', 80, 0.14],
  novak: ['sawtooth', 48, 0.2, 600],
  onofre: ['sawtooth', 42, 0.22, 500],
  rao: ['triangle', 59, 0.2],
  tannoy: ['square', 55, 0.14],
  zib: ['square', 74, 0.12, 1400],
  zab: ['sine', 79, 0.24],
  moss: ['triangle', 46, 0.34],
  brandt: ['square', 57, 0.17, 900],
};

const SONG = [69, 72, 74, 76, 76, 74, 72, 74, 76, 79, 76, 74, 72, 69, 72];

const NOISES = [
  [/^Zzz/, 'snore'],
  [/^Coo\b/, 'coo'],
  [/GRR/, 'growl'],
  [/Prr/, 'purr'],
  [/Hss/, 'spit'],
  [/AWOO|Awoo/, 'howl'],
  [/Burp/, 'croak'],
  [/KHH|Glk/, 'croak'],
];

export const speak = (who, text, shown) => {
  if (!live()) return;
  const f = NOISES.find(n => n[0].test(text));
  if (f) return fx(f[1]);
  if (!VOICE[who]) return fx(who === 'cat' ? 'meow' : 'woof');
  const [type, note, vol, cutoff] = VOICE[who],
    t = ac.currentTime + 0.02;
  let out = bus;
  if (cutoff) {
    out = ac.createBiquadFilter();
    out.type = 'lowpass';
    out.frequency.value = cutoff;
    out.connect(bus);
  }
  voice = gain(1, out);
  if (text[0] === '♪')
    return repeat(Math.min(15, shown.split(' ').length + 3), i =>
      tone(SONG[i] - (who === 'me' ? 5 : 0), t + i * 0.2, 0.24, 0.2, 'sawtooth', voice)
    );
  let at = t;
  for (const w of shown.split(' ').slice(0, 26)) {
    repeat(Math.ceil(w.length / 3), () => {
      const n = note + Math.random() * 6 - (/[.,]$/.test(w) ? 3 : 0) + (/\?/.test(w) ? 5 : 0);
      tone(n, at, cutoff ? 0.16 : 0.075, vol, type, voice, n - 1.5);
      at += 0.085;
    });
    at += /[.,!?]/.test(w) ? 0.16 : 0.035;
  }
};

export const hushSteps = () => {
  feet = hush(feet);
};
export const hushVoice = () => {
  voice = hush(voice);
};

export const steps = (gap, at, ms) => {
  hushSteps();
  if (live()) {
    const first = (1 - ((at * 2) % 1)) * gap;
    feet = gain(1, bus);
    repeat(Math.ceil((ms - first) / gap), i => {
      hiss(ac.currentTime + (first + i * gap) / 1000, 0.05, 0.22, i % 2 ? 420 : 520, 'bandpass', feet);
    });
  }
};

// One song per room: tempo, style, scale, then two parts, A and B. A part is one chord per bar and a tune of eight steps per bar
// (digits are notes of the scale, dots are rests). FORM is the order the parts are played in, over and over.
export const CHORD = {
  Am: [57, 60, 64],
  C: [48, 64, 67],
  D: [50, 66, 69],
  Dm: [50, 65, 69],
  E: [52, 64, 68],
  Em: [52, 67, 71],
  F: [53, 65, 69],
  G: [55, 62, 67],
};

const MINOR = [69, 72, 74, 76, 79, 81, 84],
  MAJOR = [67, 69, 71, 74, 76, 79, 81];

export const TUNES = {
  bed: [
    63,
    'pad',
    MINOR,
    [
      ['Am', 'F', 'Dm', 'E'],
      ['3..2..1.', '....1.2.', '3...4.3.', '2.......'],
    ],
    [
      ['C', 'G', 'F', 'E'],
      ['4...3.1.', '2...4...', '1..0..1.', '3.......'],
    ],
  ],
  living: [
    76,
    'skank',
    MINOR,
    [
      ['Am', 'Dm', 'G', 'C'],
      ['0.2.3...', '..3.2.1.', '2..2.1..', '1.......', '0.2.3.4.', '5..4.3..', '2.3.2.1.', '0.......'],
    ],
    [
      ['F', 'G', 'Am', 'Am'],
      ['1.0.1...', '2.4..2..', '3..5.3.1', '0.......'],
    ],
  ],
  kitchen: [
    92,
    'skank',
    MINOR,
    [
      ['C', 'Am', 'F', 'G'],
      ['1.3.4.3.', '3.2.0...', '1.2.3.5.', '4..2....'],
    ],
    [
      ['Dm', 'G', 'C', 'Am'],
      ['2.5..2..', '4.2.4...', '3.4.1.3.', '0..1.3..'],
    ],
  ],
  balcony: [
    72,
    'pad',
    MINOR,
    [
      ['F', 'C', 'Dm', 'Am'],
      ['5...4.3.', '4.......', '3...2.1.', '3.......', '6...5.4.', '5.......', '3.2.1.2.', '0.......'],
    ],
    [
      ['Am', 'G', 'F', 'C'],
      ['3...1...', '2..4....', '5...1.0.', '1.......'],
    ],
  ],
  landing: [
    56,
    'pad',
    MINOR,
    [
      ['Am', 'Am', 'Dm', 'E'],
      ['........', '3.......', '........', '2.......'],
    ],
    [
      ['Dm', 'Am', 'E', 'Am'],
      ['2.......', '..1.....', '3.......', '0.......'],
    ],
  ],
  street: [
    96,
    'pluck',
    MAJOR,
    [
      ['G', 'D', 'C', 'C'],
      ['........', '....4.3.', '2...1...', '0.......'],
    ],
    [
      ['Em', 'C', 'G', 'D'],
      ['4...2...', '4.5.4...', '3...2...', '1.......'],
    ],
  ],
  pharmacy: [
    84,
    'skank',
    MINOR,
    [
      ['C', 'F', 'Dm', 'G'],
      ['1.2.3.2.', '4...3...', '2.3.4.3.', '5...4...'],
    ],
    [
      ['Am', 'F', 'Dm', 'G'],
      ['3.1.3.5.', '5...1...', '2.0.2.5.', '4...2...'],
    ],
  ],
  park: [
    88,
    'pluck',
    MINOR,
    [
      ['C', 'G', 'Am', 'F'],
      ['..3...2.', '1...2...', '0..1.2..', '....3...'],
    ],
    [
      ['F', 'C', 'Dm', 'G'],
      ['5...1...', '..4.3...', '2..0..2.', '4.......'],
    ],
  ],
  metro: [
    96,
    'pluck',
    MAJOR,
    [
      ['G', 'D', 'C', 'C'],
      ['4...3...', '....4.3.', '2...1...', '0..1.2..'],
    ],
    [
      ['C', 'G', 'Am', 'D'],
      ['5..4....', '3...2...', '1...4...', '3.1.....'],
    ],
  ],
  office: [
    54,
    'pad',
    MINOR,
    [
      ['C', 'F', 'C', 'G'],
      ['4...3...', '2.......', '1...2...', '........'],
    ],
    [
      ['F', 'Am', 'Dm', 'G'],
      ['1...0...', '3.......', '2...5...', '4.......'],
    ],
  ],
  rao: [
    58,
    'pad',
    MINOR,
    [
      ['Am', 'F', 'C', 'G'],
      ['3.......', '2...1...', '4.......', '2.......'],
    ],
    [
      ['Dm', 'Am', 'F', 'E'],
      ['5...2...', '3.......', '1..0....', '3.......'],
    ],
  ],
  lift: [
    60,
    'pad',
    MINOR,
    [
      ['Am', 'E', 'Am', 'E'],
      ['0...0...', '4.......', '0...0...', '3.......'],
    ],
    [
      ['Dm', 'Am', 'E', 'Am'],
      ['2...2...', '1.......', '3...3...', '0.......'],
    ],
  ],
  roof: [
    84,
    'skank',
    MINOR,
    [
      ['C', 'G', 'Am', 'F'],
      ['1.2.3...', '4...3.2.', '3.4.5...', '4..3.2..'],
    ],
    [
      ['F', 'G', 'C', 'Am'],
      ['5.5.1...', '4.2.4...', '3.4.6...', '5..3.1..'],
    ],
  ],
  ship: [
    80,
    'pad',
    MINOR,
    [
      ['Am', 'E', 'F', 'E'],
      ['0..3..5.', '4.......', '5..3..1.', '2.......'],
    ],
    [
      ['Dm', 'Am', 'F', 'G'],
      ['2.5.2.5.', '3.......', '1.5.1.5.', '4.......'],
    ],
  ],
  moss: [
    64,
    'skank',
    MINOR,
    [
      ['Am', 'G', 'F', 'E'],
      ['3...2...', '2.4.2...', '1...0...', '3.......'],
    ],
    [
      ['C', 'G', 'Dm', 'Am'],
      ['4..3..1.', '2...4...', '5..2..0.', '0.......'],
    ],
  ],
  station: [
    72,
    'pluck',
    MINOR,
    [
      ['Dm', 'Dm', 'Am', 'E'],
      ['2.2.5...', '2.2.0...', '3.3.1...', '3.......'],
    ],
    [
      ['F', 'Dm', 'E', 'Am'],
      ['1..1..5.', '2...0...', '3..3..2.', '0.......'],
    ],
  ],
  evidence: [
    104,
    'pluck',
    MINOR,
    [
      ['Am', 'Am', 'Dm', 'E'],
      ['0.0.1.0.', '3...0...', '2.2.5.2.', '3.......'],
    ],
    [
      ['F', 'Dm', 'Am', 'E'],
      ['5...1...', '2...5...', '3.1.3.0.', '2.......'],
    ],
  ],
  porch: [
    66,
    'pad',
    MINOR,
    [
      ['Dm', 'Am', 'F', 'E'],
      ['4...3...', '3.2.....', '2...1...', '2.......'],
    ],
    [
      ['F', 'C', 'Dm', 'E'],
      ['1...5...', '4.3.....', '2...0...', '3.......'],
    ],
  ],
  ingrid: [
    69,
    'skank',
    MINOR,
    [
      ['Am', 'Dm', 'E', 'Am'],
      ['3..4.3..', '4..5.6..', '5..4.2..', '3.......', '0..2.3..', '4..3.2..', '2..1.2..', '0.......'],
    ],
    [
      ['F', 'C', 'Dm', 'E'],
      ['5..1.0..', '3..4.6..', '5..2.0..', '3.......'],
    ],
  ],
  shop: [
    116,
    'disco',
    MINOR,
    [
      ['Am', 'F', 'C', 'G'],
      ['3.3.23..', '3.3.45..', '4.4.3.1.', '2.2.1.2.'],
    ],
    [
      ['F', 'G', 'Am', 'Am'],
      ['1.1.01..', '2.2.42..', '3.5.3.1.', '0.0.13..'],
    ],
  ],
};

// solo: part A with a new tune made up each time. rest: part A without a tune or drums.
const FORM = ['A', 'solo', 'B', 'A', 'rest', 'B', 'solo'];
const RHYTHMS = ['x..x..x.', 'x...x.x.', '..x.x...', 'x.x...x.', 'x.......', '..x...x.', 'x.xx..x.'];
const any = list => list[Math.floor(Math.random() * list.length)];

let rhythm = RHYTHMS[0],
  last = 3; // the note the solo is on
export const solo = (scale, chord, k) => {
  if (k === 0) rhythm = any(RHYTHMS);
  if (rhythm[k] === '.') return '.';
  // no note a semitone away from the chord, and no big jumps
  const fits = [...scale.keys()].filter(i => !chord.some(m => [1, 11].includes(Math.abs(scale[i] - m) % 12)));
  const near = fits.filter(i => i !== last && Math.abs(i - last) <= 2);
  return (last = any(near.length ? near : fits));
};

const songs = {}; // how far each room's song has got
let due = 0,
  playing = '';

const band = () => {
  if (!live() || ac.state !== 'running' || !$('card').hidden) return;
  if (playing !== S.room) {
    playing = S.room;
    // Coming back goes on to the next part, so short visits don't always hear the same bars.
    const song = (songs[S.room] ??= { part: -1 });
    song.part++;
    song.beat = 0;
  }
  if (S.room === 'roof' && !S.f.naomiUp) return; // no power, so no music until Naomi comes up
  if (S.room === 'ingrid' && !S.f.record) return; // her record player is the music
  if (due < ac.currentTime) due = ac.currentTime + 0.05;
  // Until you take the ibuprofen, you hear the music through a hangover.
  muffle.frequency.setTargetAtTime(S.room === 'landing' ? 800 : S.f.water ? 6500 : 480, ac.currentTime, 0.3);
  while (due < ac.currentTime + 0.25) {
    const song = songs[S.room],
      part = FORM[song.part % FORM.length],
      [bpm, kind, scale, a, b] = TUNES[S.room],
      [bars, tune] = part === 'B' ? b : a,
      n = song.beat >> 3,
      k = song.beat % 8,
      t = due,
      len = 30 / bpm,
      c = CHORD[bars[n % bars.length]];
    const style = S.room === 'street' && S.f.crowd ? 'pad' : kind; // the street guitar is Naomi's: it leaves with her
    const root = c[0] - 12;
    if (style === 'disco') tone(root + (k % 2 ? 12 : 0), t, len * 0.8, 0.3, 'sawtooth', music);
    else if ([0, 3, 6].includes(k) && (style !== 'pad' || k === 0))
      tone(root, t, len * (style === 'pad' ? 6 : 2), 0.5, 'triangle', music);
    if (style === 'pad' && k === 0) c.forEach(m => tone(m, t, len * 8, 0.13, 'triangle', music));
    if (style === 'pad' && part !== 'A' && k % 2)
      tone(c[[0, 1, 2, 1][k >> 1]] + (k === 1 ? 24 : 12), t, len * 2, 0.06, 'triangle', music);
    if (style === 'skank' && k % 2)
      c.forEach(m => tone(m + (m < 57 ? 12 : 0), t, 0.1, 0.09, 'square', music));
    if (style === 'pluck')
      tone(c[[0, 1, 2, 1, 0, 2, 1, 2][k]] + (k === 0 ? 0 : 12), t, 0.5, 0.3, 'triangle', music);
    if (style === 'disco' && k % 2) c.forEach(m => tone(m + 12, t, 0.12, 0.06, 'sawtooth', music));
    if (style === 'skank' && part !== 'rest') {
      if (k === 4) tone(45, t, 0.16, 0.8, 'sine', music, 26);
      hiss(t, 0.03, k % 2 ? 0.16 : 0.08, 7000, 'highpass', music);
    }
    if (style === 'disco' && part !== 'rest') {
      if (k % 2 === 0) tone(48, t, 0.14, 0.8, 'sine', music, 26);
      else hiss(t, 0.05, 0.2, 7000, 'highpass', music);
      if (k % 4 === 2) hiss(t, 0.12, 0.3, 1900, 'bandpass', music);
    }
    const d = part === 'rest' ? '.' : part === 'solo' ? solo(scale, c, k) : tune[n][k];
    if (d !== '.')
      tone(
        scale[d],
        t,
        len * 1.7,
        style === 'disco' ? 0.09 : 0.2,
        style === 'disco' ? 'square' : part === 'B' ? 'triangle' : 'sine',
        music
      );
    due += len;
    if (++song.beat === tune.length * 8) {
      song.beat = 0;
      song.part++;
    }
  }
};

document.addEventListener('visibilitychange', () => {
  if (ac && !muted && !paused) document.hidden ? ac.suspend() : ac.resume();
});
