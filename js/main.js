// Starts the game: fills in the world, then connects the mouse, the keyboard and the buttons.
import { ITEMS } from './art/items.js';
import { act, pick, run } from './engine/actions.js';
import { freeze, isMuted, toggleMute, wake } from './engine/audio.js';
import { me } from './engine/dialogue.js';
import { LANGUAGES, chooseLanguage, language, startLanguage, tr } from './engine/language.js';
import { pause, paused, resume } from './engine/pause.js';
import { pixels } from './engine/pixels.js';
import { draw, idle, label, stand } from './engine/stage.js';
import { $, S, STARTS, load, save, ui } from './engine/state.js';
import { walk } from './engine/walk.js';
import { nameOf } from './engine/world.js';
import { begin, menu } from './menu.js';
import { HINTS } from './story/hints.js';
import { sing, smoke } from './story/verbs.js';
import { world } from './engine/world.js';
import { rooms, things } from './rooms/index.js';
import { things4 } from './story/chapter4.js';
import { things5 } from './story/chapter5.js';
import { things6 } from './story/chapter6.js';

Object.assign(world, { rooms, things, things4, things5, things6 });
// A save from before a room or an item was renamed can't be played: start a new game.
if (!rooms[S.room] || S.inv.some(i => !ITEMS[i])) load(STARTS[0][1]());
await startLanguage();

// While someone is talking, any click or key moves to the next line and does nothing else, except on the corner menu and the mute icon.
const onMute = e => e.target.closest?.('#help, #pause, #mute, #muted, #more summary');
for (const ev of ['click', 'contextmenu'])
  document.addEventListener(
    ev,
    e => {
      if (paused) return;
      wake();
      if (!e.target.closest?.('#more summary')) $('more').open = false;
      if (ui.skip && !onMute(e)) {
        ui.skip();
        e.stopPropagation();
        e.preventDefault();
      }
    },
    true
  );

document.addEventListener(
  'keydown',
  e => {
    if (paused) return e.key === 'Escape' && goOn();
    if (ui.skip && (e.key === 'Escape' || (['Enter', ' '].includes(e.key) && !onMute(e)))) {
      ui.skip();
      e.stopPropagation();
      e.preventDefault();
    } else if (e.key === 'Escape' && $('more').open) {
      $('more').open = false;
      $('more').firstElementChild.focus();
    }
  },
  true
);

const scene = $('scene'),
  thingAt = e => e.target.closest?.('[data-h]')?.dataset.h;

scene.onclick = e => {
  const id = thingAt(e);
  if (ui.busy) return;
  if (id) return act(id, ui.looking);
  ui.sel = null;
  ui.looking = false;
  draw();
  const b = scene.getBoundingClientRect();
  walk(
    Math.max(
      60,
      Math.min(
        { balcony: 620, landing: 680, metro: S.f.pass ? 900 : 410 }[S.room] || 900,
        ((e.clientX - b.left) / b.width) * 960
      )
    ),
    ++ui.turn
  ).then(ok => ok && save());
};

scene.oncontextmenu = e => {
  e.preventDefault();
  const id = thingAt(e);
  if (id) act(id, true);
};

scene.onkeydown = e => {
  const id = thingAt(e);
  if (id && (e.key === 'Enter' || e.key === ' ')) {
    e.preventDefault();
    act(id, ui.looking);
  }
};

const over = e => {
  const id = thingAt(e);
  if (ui.busy) return;
  if (!id) return idle();
  label(
    ui.sel
      ? ['Use {0} with {1}', ITEMS[ui.sel][0], nameOf(id)]
      : ui.looking
      ? ['Look at {0}', nameOf(id)]
      : nameOf(id)
  );
};

scene.onmouseover = over;
scene.addEventListener('focusin', over);
$('inv').onclick = e => {
  const b = e.target.closest('[data-i]');
  if (b) pick(b.dataset.i);
};

$('inv').oncontextmenu = e => {
  e.preventDefault();
  const b = e.target.closest('[data-i]');
  if (b) pick(b.dataset.i, true);
};

$('inv').onmouseover = e => {
  const b = e.target.closest('[data-i]');
  if (b && !ui.busy)
    label(
      ui.sel && ui.sel !== b.dataset.i
        ? ['Use {0} with {1}', ITEMS[ui.sel][0], ITEMS[b.dataset.i][0]]
        : ITEMS[b.dataset.i][0]
    );
};

$('inv').onmouseleave = () => ui.busy || idle();
$('look').onclick = () => {
  if (ui.busy) return;
  ui.looking = !ui.looking;
  ui.sel = null;
  draw();
};
// The pause and the help: both stop the game until you close them.
let held = null;
const hold = id => {
  pause();
  freeze();
  for (const id of ['stage', 'panel', 'more']) $(id).inert = true;
  held = $(id);
  held.show();
};
const goOn = () => {
  held.close();
  for (const id of ['stage', 'panel', 'more']) $(id).inert = false;
  resume();
  wake();
};
$('pause').onclick = () => hold('paused');
$('help').onclick = () => hold('helping');
$('resume').onclick = $('accept').onclick = goOn;
const muteLabel = () => {
  $('mute').textContent = tr(isMuted() ? 'Unmute' : 'Mute');
  $('muted').hidden = !isMuted();
};
$('mute').onclick = $('muted').onclick = () => {
  toggleMute();
  muteLabel();
};
muteLabel();
const showLanguages = () => {
  $('languages').innerHTML = Object.entries(LANGUAGES)
    .map(([code, name]) => `<button lang="${code}" aria-pressed="${code === language}">${name}</button>`)
    .join('');
};
$('languages').onclick = async e => {
  const code = e.target.closest('button')?.lang;
  if (!code) return;
  await chooseLanguage(code);
  showLanguages();
  muteLabel();
  draw();
  picked ? showPicked() : menu();
  $('languages').querySelector(`[lang=${language}]`).focus({ preventScroll: true });
};
showLanguages();

$('think').onclick = () => {
  if (ui.busy) return;
  ui.turn++;
  run(() => me(HINTS.find(h => h[0]())[1]));
};
for (const [id, verb] of [
  ['sing', sing],
  ['smoke', smoke],
])
  $(id).onclick = () => {
    if (ui.busy) return;
    ui.turn++;
    verb();
  };
$('again').onclick = () => {
  if (!ui.busy) walk(null, ++ui.turn).then(menu); // stop walking first, or the walk ends behind the menu
};

// The first click on a chapter only shows it, the second one starts it. Until then your own game waits in kept, and nothing is saved.
let picked = null,
  kept = null;
const progress = () => kept.n && !kept.f.end;
const showPicked = () => {
  menu();
  if (progress()) {
    $(picked[0]).textContent = tr('Lose your progress?');
    $('go').textContent = tr('Keep going');
  } else if (picked !== STARTS[0]) $('go').textContent = tr('Start');
};
const play = state => {
  if (!state && kept) load(kept);
  picked = kept = null;
  begin(state);
};
$('go').onclick = () => play(picked && !progress() ? picked[1]() : undefined);
for (const chapter of STARTS) {
  const [b, start] = chapter;
  $(b).onclick = e => {
    if (picked === chapter) return e.detail < 2 && play(start()); // a double click is not a yes
    picked = chapter;
    kept ??= { ...S };
    load(start());
    stand();
    draw();
    showPicked();
    $(b).focus({ preventScroll: true });
  };
}
new ResizeObserver(pixels).observe(scene);
draw();
stand();
menu();
