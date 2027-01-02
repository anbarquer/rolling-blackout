// Moves the player across the room.
import { gait } from '../art/gait.js';
import { side } from '../art/people.js';
import { hushSteps, steps } from './audio.js';
import { clock } from './pause.js';
import { pan, stand } from './stage.js';
import { $, S, calm, ui, wait } from './state.js';

export let leg = null; // the walk in progress: {from,to,t0,ms,at,turns}. at is where in the cycle it began, turns how many cycles it takes

export const forgetWalk = () => {
  leg = null;
};

const twist = () =>
  $('me')
    .querySelector('.p')
    .animate([{ transform: 'scaleX(.55)' }, { transform: 'none' }], 110);

export const walk = async (to, tok, rush) => {
  hushSteps();
  let at = 0.3,
    was = 0; // .3: feet together, where every walk starts and ends
  if (leg) {
    const k = Math.min(1, (clock() - leg.t0) / leg.ms);
    S.x = leg.from + (leg.to - leg.from) * k;
    at = (leg.at + leg.turns * k) % 1;
    was = ui.face;
    leg = null;
  }
  to ??= S.x;
  const d = to - S.x,
    far = Math.abs(d);
  if (far > 4) ui.face = d < 0 ? -1 : 1;
  if (far > 4 && !calm && !rush) {
    const left = (((0.3 - at) % 0.5) + 0.5) % 0.5,
      turns = left + Math.max(left < 0.1 ? 1 : 0, Math.ceil((far / 160 - left) * 2)) / 2,
      ms = turns * 380 + far * 1.4,
      m = $('me');
    stand(side);
    if (was !== ui.face) twist();
    gait(far / turns, ms / turns, at);
    m.getBoundingClientRect();
    leg = { from: S.x, to, t0: clock(), ms, at, turns };
    m.style.transitionDuration = ms + 'ms';
    m.style.transform = `translate(${to}px,446px)`;
    m.classList.add('walk');
    pan(to);
    steps(ms / turns / 2, at, ms);
    await wait(ms);
    if (tok !== ui.turn) return false;
    leg = null;
    S.x = to;
    stand();
    twist();
    return true;
  }
  S.x = to;
  stand();
  return true;
};
