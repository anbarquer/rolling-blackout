// Speech bubbles and choices.
import { hushVoice, speak } from './audio.js';
import { tr } from './language.js';
import { after, cancel } from './pause.js';
import { pan } from './stage.js';
import { $, S, calm, in5, in6, leashed, ui } from './state.js';

const WHO = {
  me: ['#ffd873'],
  dani: ['#7ff0e2', 520, 160],
  colette: ['#ffb3c8', 800, 112],
  cat: ['#ffffff', 760, 34],
  yusuf: ['#ffc48a', 730, 136],
  naomi: ['#ffb08f'],
  dog: ['#ffffff'],
  ingrid: ['#ffc2b0', 560, 170],
  jensen: ['#a6ffd6', 640, 150],
  parrot: ['#ff9a8a', 716, 170],
  pigeon: ['#dfe9ef', 470, 226],
  novak: ['#ffe08a', 450, 160],
  onofre: ['#d8c4ff', 250, 236],
  rao: ['#ffc6d6', 680, 136],
  tannoy: ['#bfe0ff', 560, 90],
  zib: ['#b8ff8a', 330, 150],
  zab: ['#e2b0ff', 600, 150],
  moss: ['#d6e08a', 470, 170],
  brandt: ['#a9c8ff', 350, 140],
};

// Where people stand in chapters 5 and 6.
const PLACES5 = {
  lift: { ingrid: [610, 170], parrot: [735, 230] },
  roof: {
    ingrid: [572, 150],
    colette: [480, 146],
    naomi: [662, 150],
    yusuf: [765, 136],
    dani: [862, 160],
    parrot: [880, 240],
    onofre: [250, 236],
    cat: [480, 410],
    dog: [600, 370],
    pigeon: [700, 300],
  },
  landing: { ingrid: [565, 220], parrot: [565, 220] },
  street: { jensen: [414, 160] },
};

const PLACES6 = {
  station: { moss: [810, 170], dog: [650, 350] },
  moss: { moss: [240, 270] }, // his voice, on the answering machine
};

// People who are not always in the same place.
const moved = w =>
  in5() && PLACES5[S.room]?.[w]
    ? PLACES5[S.room][w]
    : in6() && PLACES6[S.room]?.[w]
    ? PLACES6[S.room][w]
    : w === 'dani' && S.f.end
    ? [S.f.end === 2 ? 350 : 420, 180]
    : w === 'colette' && S.room === 'landing'
    ? [280, 100]
    : w === 'naomi'
    ? [{ shop: 250, metro: 240 }[S.room] || 400, 170]
    : w === 'dog'
    ? leashed()
      ? [S.x - ui.face * 88, 340]
      : [S.room === 'shop' ? 170 : S.room === 'park' ? 440 : S.room === 'metro' ? 150 : 486, 340]
    : w === 'ingrid' && S.room !== 'ingrid'
    ? S.room === 'rao'
      ? [110, 170]
      : [S.room === 'porch' ? 617 : S.x, 196]
    : w === 'ingrid' && (S.f.end || S.f.morning)
    ? [S.f.morning ? 640 : 850, 170]
    : null;

export const say = (who, text) =>
  new Promise(r => {
    const shown = tr(text);
    if (Array.isArray(text)) text = text[0]; // the English line decides the voice and the gesture in every language
    const c = WHO[who][0],
      [px = S.x, py = 196] = moved(who) || WHO[who].slice(1),
      s = $('say');
    s.textContent = shown;
    s.style.color = c;
    s.style.left = `clamp(min(170px,46vw),${px / 9.6}%,calc(100% - min(170px,46vw)))`;
    s.style.bottom = `min(${(480 - py) / 4.8}%,calc(100% - ${shown.length > 75 ? 110 : 60}px))`;
    pan(px);
    speak(who, text, shown);
    // Turn to whoever is talking, unless the dog's lead would swing round too.
    if (who !== 'me' && !S.f.dog && Math.abs(px - S.x) > 30) {
      ui.face = px < S.x ? -1 : 1;
      const g = $('me').firstElementChild;
      if (g) g.style.transform = `scaleX(${ui.face})`;
    }
    if (!calm)
      s.animate(
        [
          { scale: 0.85, opacity: 0 },
          { scale: 1, opacity: 1 },
        ],
        120
      );
    const mood = text[0] === '♪' ? 'sing' : /\?$/.test(text) ? 'ask' : /!$/.test(text) ? 'loud' : 'plain';
    const bodies = /^Zzz/.test(text) ? [] : [...document.querySelectorAll(`#scene [data-who="${who}"]`)];
    const still = () => bodies.forEach(b => b.classList.remove('talk', mood));
    bodies.forEach(b => b.classList.add('talk', mood));
    const t = after(() => ui.skip && ui.skip(), 1500 + shown.length * 60),
      quiet = after(still, 400 + shown.length * 38); // the mouth stops when the voice does
    ui.skip = () => {
      cancel(t);
      cancel(quiet);
      still();
      ui.skip = null;
      hushVoice();
      s.textContent = '';
      r();
    };
  });

export const talk = async (...a) => {
  for (let i = 0; i < a.length; i += 2) await say(a[i], a[i + 1]);
};
export const me = (...t) => talk(...t.flatMap(x => ['me', x]));

export const choose = (opts, ask = 'What do you say?') =>
  new Promise(r => {
    $('row').hidden = true;
    $('opts').hidden = false;
    $('line').textContent = tr(ask);
    $('opts').innerHTML = opts.map((o, i) => `<button data-o="${i}">${tr(o)}</button>`).join('');
    $('opts').firstChild.focus({ preventScroll: true });
    $('opts').onclick = e => {
      const b = e.target.closest('[data-o]');
      if (!b) return;
      $('row').hidden = false;
      $('opts').hidden = true;
      $('line').textContent = '';
      r(+b.dataset.o);
    };
  });

export const chat = async (options, bye) => {
  for (;;) {
    // options: [what you say, what happens]; the last one leaves
    const o = options();
    if (!o.length) return; // the scene has moved on
    const f = o[await choose(o.map(x => x[0]))][1];
    if (!f) return talk(...bye);
    await f();
  }
};
