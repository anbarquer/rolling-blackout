// The saved game, the chapter starts, and small questions about where the story is.

export const $ = i => document.getElementById(i);
export const KEY = 'rolling-blackout';
export const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const chapter1 = () => ({ room: 'bed', x: 560, inv: [], f: {}, n: 0 });

// Chapter 2 starts from everything chapter 1 leaves behind.
export const chapter2 = (n = 0) => ({
  room: 'living',
  x: 690,
  inv: ['lighter'],
  n,
  f: {
    munch: true,
    water: true,
    shades: true,
    out: true,
    mirror: true,
    unplug: true,
    power: true,
    fish: true,
    cat: true,
    ice: 2,
    melted: true,
    mug: true,
    brewed: true,
    kettleDone: true,
    awake: true,
    papers: true,
    lighter: true,
  },
});

export const chapter3 = (n = 0) => ({
  room: 'shop',
  x: 480,
  inv: ['half'],
  n,
  f: {
    ...chapter2().f,
    ex: true,
    hungry: true,
    tried: true,
    light: true,
    street: true,
    contest: true,
    mic: true,
    drawer: true,
    crowd: true,
    voice: true,
    micOn: true,
    tokenOn: true,
  },
});

export const chapter4 = (n = 0) => ({
  room: 'ingrid',
  x: 450,
  inv: [],
  n,
  f: {
    ...chapter3().f,
    work: true,
    morning: true,
    awake: false,
    told: true,
    charger: true,
    msg: true,
    condom: true,
    fresh: true,
    needMint: true,
    mint: true,
    cable: true,
    walked: true,
    poop: 2,
    lentil: true,
    buzz: true,
    cover: true,
    blanket: true,
    record: true,
    sorry: true,
  },
});

export const chapter5 = (n = 0) => ({
  room: 'lift',
  x: 440,
  inv: [],
  n,
  f: {
    ...chapter4().f,
    work: false,
    morning: false,
    cover: false,
    ran: false,
    awake: true,
    power: false,
    light: false,
    blazer: true,
    tie: true,
    shoes: true,
    shades: false,
    badge: true,
    dark: true,
  },
});

export const chapter6 = (n = 0) => ({
  room: 'ship',
  x: 760,
  inv: [],
  n,
  f: {
    ...chapter5().f,
    dark: false,
    power: true,
    light: true,
    alien: true,
  },
});

export const S = chapter1(); // the saved game: room, x (where you stand), inv (pockets), f (flags: everything that has happened), n (actions so far)

export const load = state => Object.assign(S, state);

// What the player is doing right now. None of it is saved.
export const ui = {
  sel: null, // the item in your hand
  looking: false, // the next click looks instead of uses
  busy: false, // something is happening: ignore clicks
  skip: null, // ends the line being said
  turn: 0, // goes up with each click, so an old walk knows it was interrupted
  face: 1, // 1 right, -1 left
  visit: null, // Madame Colette at her door: [how the door moves, how she moves, whether she holds the shoes]
};

try {
  const s = JSON.parse(localStorage.getItem(KEY));
  if (s && s.f && !s.f.end) {
    load(s);
    // Older saves can be past the barrier without a ticket.
    if (S.room === 'metro' && !S.f.pass) S.x = Math.min(S.x, 410);
  }
} catch {}

export const since2 = () => S.f.munch; // chapter 2 and later: it is night
export const since3 = () => S.f.ex; // chapter 3 and later: the ex
export const in4 = () => S.f.work; // chapter 4 only: late for work, the next morning
export const in5 = () => S.f.dark; // chapter 5: the blackout, Tuesday night
export const in6 = () => S.f.alien; // chapter 6: the aliens, later that night
export const isNight = () => since2() && !in4(); // night outside

export const wait = ms => new Promise(r => setTimeout(r, ms));
export const leashed = () => S.f.dog && S.room !== 'park'; // in the park Manager is off the lead

export const save = done => {
  try {
    done ? localStorage.removeItem(KEY) : localStorage.setItem(KEY, JSON.stringify(S));
  } catch {}
};

export const STARTS = [
  ['fresh', chapter1],
  ['two', chapter2],
  ['three', chapter3],
  ['four', chapter4],
  ['five', chapter5],
  ['six', chapter6],
];
