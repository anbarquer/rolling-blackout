// Draws the room, the player and the pockets.
import { dog } from '../art/animals.js';
import { ITEMS } from '../art/items.js';
import { hero } from '../art/people.js';
import { DEFS } from '../art/scenery.js';
import { L } from '../art/shapes.js';
import { fx } from './audio.js';
import { has } from './inventory.js';
import { language, tr } from './language.js';
import { pixels } from './pixels.js';
import { $, S, calm, leashed, ui } from './state.js';
import { world } from './world.js';

export const pan = (x, jump) => {
  const s = $('stage');
  s.scrollTo({
    left: (x / 960) * $('inner').offsetWidth - s.clientWidth / 2,
    behavior: calm || jump ? 'auto' : 'smooth',
  });
};

export const go = (room, x, sound = 'door') => {
  if (!calm) $('inner').animate([{ opacity: 0 }, { opacity: 1 }], 300);
  fx(sound);
  S.room = room;
  S.x = x;
  stand();
  draw();
  pan(x);
};

const put = (id, html) => {
  const el = $(id);
  if (el._h !== html) {
    const f = document.activeElement?.closest?.('#' + id + ' [data-h]')?.dataset.h;
    el.innerHTML = el._h = html;
    if (f) el.querySelector(`[data-h="${f}"]`)?.focus({ preventScroll: true });
  }
};

export const stand = view => {
  const m = $('me');
  m.style.display = S.f.asleep || (S.f.end === 3 && !S.f.morning) ? 'none' : '';
  m.style.transitionDuration = '0s';
  m.style.transform = `translate(${S.x}px,446px)`;
  m.classList.remove('walk');
  m.innerHTML = `<g style="transform:scaleX(${ui.face})">${
    leashed()
      ? L(view ? 'M-42-98Q-58-40-66-46' : 'M-42-86Q-64-20-74-44', '#111', 3) +
        `<g transform="translate(-88 0) scale(-1 1)">${dog(0, 0, view)}</g>`
      : ''
  }${hero(view)}</g>`;
};

export const label = t => {
  $('line').textContent = tr(t);
};
export const idle = () =>
  label(ui.sel ? ['Use {0} with...', ITEMS[ui.sel][0]] : ui.looking ? 'Look at...' : '');

// A translated sign can be wider than its board, the rectangle drawn before it: make the letters smaller until it fits.
const fitSigns = () =>
  language !== 'en' &&
  document.querySelectorAll('#scene text').forEach(t => {
    let board = t.previousElementSibling;
    const on = (at, size) => {
      const d = t.getAttribute(at) - board.getAttribute(at);
      return d > 0 && d < board.getAttribute(size);
    };
    while (board && !(board.tagName === 'rect' && on('x', 'width') && on('y', 'height')))
      board = board.previousElementSibling;
    t.style.fontSize = '';
    const fit = board ? (board.getAttribute('width') - 8) / t.getComputedTextLength() : 1;
    if (fit < 1) t.style.fontSize = t.getAttribute('font-size') * Math.max(fit, 0.65) + 'px';
  });

export const draw = () => {
  const r = world.rooms[S.room];
  put('back', DEFS + r.back());
  put('front', r.front ? r.front() : '');
  $('scene').classList.toggle('hung', !S.f.water);
  $('scene').classList.toggle('party', !!S.f.finale && !S.f.still);
  if (ui.sel && !has(ui.sel)) ui.sel = null;
  $('inv').innerHTML =
    S.inv
      .map(
        i =>
          `<button data-i="${i}" aria-pressed="${ui.sel === i}" aria-label="${tr(
            ITEMS[i][0]
          )}"><svg viewBox="-26 -28 52 52" aria-hidden="true">${ITEMS[i][1]}</svg></button>`
      )
      .join('') || `<p>${tr('Your pockets: nothing at all.')}</p>`;
  $('look').setAttribute('aria-pressed', ui.looking);
  document.body.classList.toggle('look', ui.looking);
  idle();
  fitSigns();
  pixels();
  document.fonts?.ready.then(() => (fitSigns(), pixels())); // the letters may still be on their way
};
