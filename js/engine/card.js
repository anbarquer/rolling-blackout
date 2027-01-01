// The title card, which takes the place of the controls.
import { fx } from './audio.js';
import { relabel, tr } from './language.js';
import { pan } from './stage.js';
import { $, KEY, S, STARTS, in4, in5, in6, since2, since3, wait } from './state.js';

// The furthest chapter ever reached. It is kept apart from the saved game, so replaying chapter 1 doesn't lock the rest again.
const REACHED = KEY + '-reached';
let reached = 0;
try {
  reached = +localStorage.getItem(REACHED) || 0;
} catch {}
if (new URLSearchParams(location.search).has('debug')) reached = STARTS.length - 1; // ?debug opens every chapter

export const card = (title, text, go, picker) => {
  // takes the place of the controls; picker: also offer the chapters
  const now = in6() ? 5 : in5() ? 4 : in4() ? 3 : since3() ? 2 : since2() ? 1 : 0;
  $('ct').textContent = tr(title);
  $('cp').textContent = tr(text);
  $('go').textContent = tr(go);
  if (now > reached) {
    reached = now;
    try {
      localStorage.setItem(REACHED, reached);
    } catch {}
  }
  relabel(); // a chapter button may still be asking 'Lose your progress?'
  STARTS.forEach(([b], i) => {
    $(b).setAttribute('aria-current', i === now);
    $(b).disabled = i > reached;
  });
  $('picker').hidden = !picker;
  $('ch').hidden = $('swipe').hidden = !picker || !!S.f.end;
  $('game').classList.add('menu');
  $('stage').inert = true;
  $('card').hidden = false;
  $('go').focus({ preventScroll: true });
  pan(S.x, true);
};

// Fades to black with a title, changes the scene behind it, and fades back. With more lines to read, it waits for a click.
export const curtain = async (next, title, ...lines) => {
  const over = $('over'),
    [big, small, go] = over.children;
  big.textContent = tr(title);
  small.textContent = lines.map(tr).join('\n');
  go.hidden = !lines.length;
  over.classList.add('on');
  await wait(1500); // dark now, and a click meant for the last line can't skip it
  if (lines.length) {
    go.focus();
    await new Promise(r => (over.onclick = r));
  } else await wait(1100);
  next();
  over.classList.remove('on');
};
export const gameOver = (next, ...lines) => {
  fx('sad');
  return curtain(next, 'Game over', ...lines);
};
