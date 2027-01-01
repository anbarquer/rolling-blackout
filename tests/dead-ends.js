// Visits every situation a player can reach in each chapter and fails if the ending can't be reached from one of them.
import { registerHooks } from 'node:module';
import './fake-browser.js';

let path, menuAt, won;
class Ask {}
// These six are replaced while the files load: lines and waits take no time, and choices are made by this test.
globalThis.REPLACED = {
  say: async () => {},
  wait: async () => true,
  fx: () => {},
  curtain: async next => next(),
  card: () => {
    won = true;
  },
  choose: async (opts, ask) => {
    if (path.length) return path.shift();
    menuAt = [opts, ask];
    throw new Ask();
  },
};
const replaced = new Set();
registerHooks({
  load(url, context, next) {
    const result = next(url, context);
    if (!url.includes('/js/')) return result;
    const source = String(result.source).replace(/^export const (say|wait|fx|card|curtain|choose) =/gm, (_, name) => {
      replaced.add(name);
      return `export const ${name} = REPLACED.${name}; const original_${name} =`;
    });
    return { ...result, source };
  },
});
await import('../js/main.js');
const { S, STARTS, load } = await import('../js/engine/state.js');
const { spot, world } = await import('../js/engine/world.js');
const { combos } = await import('../js/story/combos.js');
if (replaced.size !== 6) throw Error('only found ' + [...replaced]);

const clone = s => JSON.parse(JSON.stringify(s));
const get = () => clone(S);
const set = load;
const key = s =>
  JSON.stringify([
    s.room,
    [...s.inv].sort(),
    Object.keys(s.f)
      .filter(k => s.f[k])
      .sort()
      .map(k => [k, s.f[k]]),
  ]);

// Everything that one click can lead to, following each dialogue choice once.
async function results(state, act) {
  const out = [],
    todo = [[]],
    seen = new Set();
  while (todo.length) {
    const tried = todo.pop();
    set(clone(state));
    path = [...tried];
    won = false;
    try {
      await act();
      out.push(won ? 'WON' : get());
    } catch (e) {
      if (!(e instanceof Ask)) throw e;
      const k = key(get()) + menuAt + Math.min(tried.length, 3); // some people only give in after a few tries
      if (!seen.has(k)) {
        seen.add(k);
        menuAt[0].forEach((_, i) => todo.push([...tried, i]));
      }
    }
  }
  return out;
}

let bad = 0;
for (const [name, start] of STARTS) {
  const first = start(),
    states = new Map([[key(first), first]]),
    cameFrom = new Map(),
    how = new Map(),
    queue = [key(first)],
    winners = new Set();
  for (const k of queue) {
    const s = states.get(k);
    set(clone(s));
    const room = world.rooms[s.room],
      ids = new Set(
        [...(room.back() + (room.front ? room.front() : '')).matchAll(/data-h="(\w+)"/g)].map(m => m[1])
      );
    const acts = [];
    for (const id of ids) {
      const h = spot(id);
      acts.push([id, () => spot(id).use()]);
      for (const i of s.inv) if (h.on?.[i]) acts.push([i + ' on ' + id, () => spot(id).on[i]()]);
    }
    for (const a of s.inv)
      for (const b of s.inv)
        if (a < b && combos[a + '+' + b]) acts.push([a + '+' + b, () => combos[a + '+' + b]()]);
    for (const [label, act] of acts)
      for (const to of await results(s, act)) {
        if (to === 'WON') {
          winners.add(k);
          continue;
        }
        const t = key(to);
        if (t === k) continue;
        if (!states.has(t)) {
          states.set(t, clone(to));
          how.set(t, [k, label]);
          queue.push(t);
        }
        if (!cameFrom.has(t)) cameFrom.set(t, new Set());
        cameFrom.get(t).add(k);
      }
    if (states.size > 2e6) throw Error(name + ': too many situations');
  }
  const ok = new Set(winners),
    back = [...winners];
  for (const k of back)
    for (const p of cameFrom.get(k) || [])
      if (!ok.has(p)) {
        ok.add(p);
        back.push(p);
      }
  const dead = queue.filter(k => !ok.has(k));
  console.log(`${name}: ${states.size} situations, ${dead.length} dead ends`);
  if (dead.length || !winners.size) {
    bad++;
    const steps = [];
    for (let k = dead[0]; how.has(k); k = how.get(k)[0]) steps.unshift(how.get(k)[1]);
    console.log('  shortest way in: ' + steps.join(' > '));
  }
}
process.exit(bad ? 1 : 0);
