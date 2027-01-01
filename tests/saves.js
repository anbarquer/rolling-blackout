// Checks what is kept between visits: a save that no longer fits starts a new game, and the language picked last wins.
import './fake-browser.js';
import assert from 'node:assert';

const saved = { room: 'living', x: 400, inv: ['lighter'], f: { munch: true }, n: 9 };
const written = {};
let game = JSON.stringify(saved);
globalThis.localStorage = {
  getItem: key => (key === 'rolling-blackout' ? game : null),
  setItem: (key, value) => (written[key] = value),
  removeItem() {},
};
const { S, STARTS, load } = await import('../js/engine/state.js');
await import('../js/main.js');
assert.equal(S.room, 'living', 'a good save should be kept');
for (const [i, old] of [{ room: 'renamed' }, { inv: ['lighter', 'renamed'] }].entries()) {
  load({ ...structuredClone(saved), ...old });
  await import('../js/main.js?' + i); // starts the game again
  assert.deepEqual(S, { room: 'bed', x: 560, inv: [], f: {}, n: 0 });
}

// First meetings happen once, sleepers wait, and the next chapter remembers them.
const { greet } = await import('../js/story/meet.js');
load({ ...STARTS[0][1](), met: [] });
greet('dani'); // asleep
S.f.awake = true;
greet('dani');
greet('dani');
load(STARTS[1][1]());
assert.deepEqual(S.met, ['dani']);

const lang = await import('../js/engine/language.js');
await import('../js/languages/de.js'); // German is ready, French still has to load
await Promise.all([lang.chooseLanguage('fr'), lang.chooseLanguage('de')]);
assert.equal(lang.language, 'de');
assert.equal(written['rolling-blackout-language'], 'de');
console.log('PASS: old saves and quick language changes');
process.exit();
