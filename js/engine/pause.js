// Pausing: holds the timers and the animations, and lets them go on from the same point.
export let paused = false;
const timers = new Set();
let held = [], // the animations that were running
  since = 0,
  lost = 0; // ms spent paused

// Time as the game sees it.
export const clock = () => (paused ? since : performance.now()) - lost;

const run = t => {
  t.at = clock();
  t.id = setTimeout(() => {
    timers.delete(t);
    t.f();
  }, t.left);
};

// Like setTimeout and clearTimeout, but these wait during a pause.
export const after = (f, ms) => {
  const t = { f, left: ms };
  timers.add(t);
  if (!paused) run(t);
  return t;
};
export const cancel = t => {
  clearTimeout(t.id);
  timers.delete(t);
};

export const pause = () => {
  if (paused) return;
  since = performance.now();
  paused = true;
  for (const t of timers) {
    clearTimeout(t.id);
    t.left -= clock() - t.at;
  }
  held = document.getAnimations().filter(a => a.playState === 'running');
  held.forEach(a => a.pause());
};

export const resume = () => {
  if (!paused) return;
  lost += performance.now() - since;
  paused = false;
  timers.forEach(run);
  held.forEach(a => a.play());
};
