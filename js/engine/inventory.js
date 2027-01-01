// Your pockets.
import { fx } from './audio.js';
import { $, S } from './state.js';

export const has = i => S.inv.includes(i);

export const take = i => {
  if (!has(i)) {
    S.inv.push(i);
    fx('take');
    const m = $('me').classList;
    m.add('reach');
    setTimeout(() => m.remove('reach'), 320);
  }
};

export const drop = (...a) => {
  S.inv = S.inv.filter(i => !a.includes(i));
};
export const swap = (a, b) => {
  S.inv = S.inv.map(i => (i === a ? b : i));
};
