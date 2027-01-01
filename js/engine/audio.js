// Music, voices and effects. Everything is synthesised: there are no audio files.
import { $, KEY, S } from './state.js';

const MUTE = KEY + '-mute';
let ac = null,
  bus,
  music,
  muffle,
  echo,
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
  if (muted || !window.AudioContext) return;
  if (!ac) {
    ac = new AudioContext();
    const end = ac.createDynamicsCompressor();
    end.connect(ac.destination);
    bus = gain(0.8, end);
    muffle = ac.createBiquadFilter();
    muffle.type = 'lowpass';
    muffle.connect(end);
    music = gain(0.3, muffle);
    const d = ac.createDelay(1);
    d.delayTime.value = 0.23;
    d.connect(gain(0.45, d));
    d.connect(end);
    echo = gain(0, d);
    bus.connect(echo);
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
  wave: t =>
    repeat(2, i => {
      hiss(t + i * 1.4, 1.1, 0.5, 500);
      hiss(t + 0.5 + i * 1.4, 0.8, 0.3, 1400);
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
    g.gain.cancelScheduledValues(0);
    g.gain.value = 0;
    setTimeout(() => g.disconnect(), 50);
  }
  return null;
};

// Voices are babble: one wave and one pitch per person. [wave, note, volume]
const VOICE = {
  me: ['triangle', 52, 0.3],
  dani: ['square', 59, 0.17],
  carmen: ['sawtooth', 64, 0.2],
  yusuf: ['sawtooth', 43, 0.26],
  lola: ['triangle', 66, 0.25],
  alba: ['triangle', 62, 0.3],
  ramos: ['square', 46, 0.2],
  parrot: ['sawtooth', 80, 0.14],
  gomez: ['sawtooth', 47, 0.2],
  ruiz: ['triangle', 59, 0.2],
  tannoy: ['square', 55, 0.14],
  young: ['triangle', 68, 0.26],
  enrique: ['triangle', 48, 0.3],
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
  const [type, note, vol] = VOICE[who],
    t = ac.currentTime + 0.02;
  voice = gain(1, bus);
  if (text[0] === '♪')
    return repeat(Math.min(15, shown.split(' ').length + 3), i =>
      tone(SONG[i] - (who === 'me' ? 5 : 0), t + i * 0.2, 0.24, 0.2, 'sawtooth', voice)
    );
  let at = t;
  for (const w of shown.split(' ').slice(0, 26)) {
    repeat(Math.ceil(w.length / 3), () => {
      const n = note + Math.random() * 6 - (/[.,]$/.test(w) ? 3 : 0) + (/\?/.test(w) ? 5 : 0);
      tone(n, at, 0.075, vol, type, voice, n - 1.5);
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

// One loop per room: tempo, style, one chord per bar, then a tune of eight steps per bar (digits are notes of the scale, dots are rests).
const CHORD = {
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

const TUNES = {
  bed: [63, 'pad', ['Am', 'F', 'Dm', 'E'], MINOR, ['3..2..1.', '....1.2.', '3...4.3.', '2.......']],
  living: [
    76,
    'skank',
    ['Am', 'Dm', 'G', 'C'],
    MINOR,
    ['0.2.3...', '..3.2.1.', '2..2.1..', '1.......', '0.2.3.4.', '5..4.3..', '2.3.2.1.', '0.......'],
  ],
  kitchen: [92, 'skank', ['C', 'Am', 'F', 'G'], MINOR, ['1.3.4.3.', '3.2.0...', '1.2.3.5.', '4..2....']],
  balcony: [
    72,
    'pad',
    ['F', 'C', 'Dm', 'Am'],
    MINOR,
    ['5...4.3.', '4.......', '3...2.1.', '3.......', '6...5.4.', '5.......', '3.2.1.2.', '0.......'],
  ],
  landing: [56, 'pad', ['Am', 'Am', 'Dm', 'E'], MINOR, ['........', '3.......', '........', '2.......']],
  street: [96, 'pluck', ['G', 'D', 'C', 'C'], MAJOR, ['........', '....4.3.', '2...1...', '0.......']],
  pharmacy: [84, 'skank', ['C', 'F', 'Dm', 'G'], MINOR, ['1.2.3.2.', '4...3...', '2.3.4.3.', '5...4...']],
  park: [88, 'pluck', ['C', 'G', 'Am', 'F'], MINOR, ['..3...2.', '1...2...', '0..1.2..', '....3...']],
  metro: [96, 'pluck', ['G', 'D', 'C', 'C'], MAJOR, ['4...3...', '....4.3.', '2...1...', '0..1.2..']],
  office: [54, 'pad', ['C', 'F', 'C', 'G'], MINOR, ['4...3...', '2.......', '1...2...', '........']],
  ruiz: [58, 'pad', ['Am', 'F', 'C', 'G'], MINOR, ['3.......', '2...1...', '4.......', '2.......']],
  lift: [60, 'pad', ['Am', 'E', 'Am', 'E'], MINOR, ['0...0...', '4.......', '0...0...', '3.......']],
  roof: [84, 'skank', ['C', 'G', 'Am', 'F'], MINOR, ['1.2.3...', '4...3.2.', '3.4.5...', '4..3.2..']],
  ibiza: [74, 'pluck', ['Am', 'G', 'F', 'E'], MINOR, ['3...4.3.', '2...1...', '0..1.2..', '1.......']],
  porch: [66, 'pad', ['Dm', 'Am', 'F', 'E'], MINOR, ['4...3...', '3.2.....', '2...1...', '2.......']],
  alba: [
    69,
    'skank',
    ['Am', 'Dm', 'E', 'Am'],
    MINOR,
    ['3..4.3..', '4..5.6..', '5..4.2..', '3.......', '0..2.3..', '4..3.2..', '2..1.2..', '0.......'],
  ],
  shop: [116, 'disco', ['Am', 'F', 'C', 'G'], MINOR, ['3.3.23..', '3.3.45..', '4.4.3.1.', '2.2.1.2.']],
};

let beat = 0,
  due = 0,
  playing = '';

const band = () => {
  if (!live() || ac.state !== 'running' || !$('card').hidden) return;
  if (playing !== S.room) {
    playing = S.room;
    beat = 0;
  }
  if (S.room === 'roof' && !S.f.lolaUp) return; // no power, so no music until Lola comes up
  if (S.room === 'alba' && !S.f.record) return; // her record player is the music
  if (due < ac.currentTime) due = ac.currentTime + 0.05;
  // Until you drink some water, you hear the music through a hangover.
  muffle.frequency.setTargetAtTime(S.room === 'landing' ? 800 : S.f.water ? 6500 : 480, ac.currentTime, 0.3);
  echo.gain.value = S.room === 'landing' ? 0.5 : 0;
  while (due < ac.currentTime + 0.25) {
    const [bpm, kind, bars, scale, tune] = TUNES[S.room],
      n = beat >> 3,
      k = beat % 8,
      t = due,
      len = 30 / bpm,
      c = CHORD[bars[n % bars.length]];
    const style = S.room === 'street' && S.f.crowd ? 'pad' : kind; // the street guitar is Lola's: it leaves with her
    const root = c[0] - 12;
    if (style === 'disco') tone(root + (k % 2 ? 12 : 0), t, len * 0.8, 0.3, 'sawtooth', music);
    else if ([0, 3, 6].includes(k) && (style !== 'pad' || k === 0))
      tone(root, t, len * (style === 'pad' ? 6 : 2), 0.5, 'triangle', music);
    if (style === 'pad' && k === 0) c.forEach(m => tone(m, t, len * 8, 0.13, 'triangle', music));
    if (style === 'skank' && k % 2)
      c.forEach(m => tone(m + (m < 57 ? 12 : 0), t, 0.1, 0.09, 'square', music));
    if (style === 'pluck')
      tone(c[[0, 1, 2, 1, 0, 2, 1, 2][k]] + (k === 0 ? 0 : 12), t, 0.5, 0.3, 'triangle', music);
    if (style === 'disco' && k % 2) c.forEach(m => tone(m + 12, t, 0.12, 0.06, 'sawtooth', music));
    if (style === 'skank') {
      if (k === 4) tone(45, t, 0.16, 0.8, 'sine', music, 26);
      hiss(t, 0.03, k % 2 ? 0.16 : 0.08, 7000, 'highpass', music);
    }
    if (style === 'disco') {
      if (k % 2 === 0) tone(48, t, 0.14, 0.8, 'sine', music, 26);
      else hiss(t, 0.05, 0.2, 7000, 'highpass', music);
      if (k % 4 === 2) hiss(t, 0.12, 0.3, 1900, 'bandpass', music);
    }
    const d = tune[n % tune.length][k];
    if (d !== '.')
      tone(
        scale[+d],
        t,
        len * 1.7,
        style === 'disco' ? 0.09 : 0.2,
        style === 'disco' ? 'square' : 'sine',
        music
      );
    due += len;
    beat++;
  }
};

document.addEventListener('visibilitychange', () => {
  if (ac && !muted) document.hidden ? ac.suspend() : ac.resume();
});
