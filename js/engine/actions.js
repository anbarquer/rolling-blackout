// What a click on a thing or an item does.
import { ITEMS } from '../art/items.js';
import { fx } from './audio.js';
import { me } from './dialogue.js';
import { draw, label } from './stage.js';
import { $, S, save, ui } from './state.js';
import { leg, walk } from './walk.js';
import { nameOf, spot } from './world.js';
import { combos, nope } from '../story/combos.js';
import { greet } from '../story/meet.js';

let bound = null; // the exit you are walking to; clicking it again goes straight there

export const run = async f => {
  ui.busy = true;
  document.body.dataset.busy = 1;
  S.n++;
  if (leg) await walk(null, ui.turn);
  try {
    await f();
  } finally {
    ui.busy = false;
    document.body.dataset.busy = 0;
    draw();
    if (!S.f.end) save();
  }
};

export const act = async (id, look) => {
  if (ui.busy) return;
  const h = spot(id),
    item = ui.sel,
    tok = ++ui.turn;
  if (look) {
    ui.looking = false;
    return run(() => (typeof h.look === 'string' ? me(h.look) : h.look()));
  }
  label(item ? ['Use {0} with {1}', ITEMS[item][0], nameOf(id)] : nameOf(id));
  const rush = leg && bound === id;
  bound = /^to/.test(id) ? id : null;
  if (!(await walk(typeof h.x === 'function' ? h.x() : h.x, tok, rush))) return;
  ui.sel = null;
  await run(async () => {
    if (!item) await greet(id);
    return !item ? h.use() : h.on?.[item] ? h.on[item]() : /^to/.test(id) ? h.use() : nope();
  });
};

export const pick = (i, look) => {
  if (ui.busy) return;
  if (look || ui.looking) {
    ui.looking = false;
    ui.turn++;
    return run(() => me(ITEMS[i][2]));
  }
  if (!ui.sel || ui.sel === i) {
    fx('pick');
    ui.sel = ui.sel === i ? null : i;
    draw();
    $('inv').querySelector(`[data-i="${i}"]`)?.focus();
    return;
  }
  const k = [ui.sel, i].sort().join('+');
  ui.sel = null;
  ui.turn++;
  run(combos[k] || nope);
};
