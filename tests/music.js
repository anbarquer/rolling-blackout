// Checks the songs: every room has one, its parts are complete, and the made-up solos never clash with the chord.
import './fake-browser.js';
import assert from 'node:assert';
const { CHORD, TUNES, solo } = await import('../js/engine/audio.js');
await import('../js/main.js');
const { world } = await import('../js/engine/world.js');

assert.deepEqual(Object.keys(TUNES).sort(), Object.keys(world.rooms).sort());
for (const [room, [, , scale, ...parts]] of Object.entries(TUNES)) {
  assert.equal(parts.length, 2, room);
  for (const [bars, tune] of parts) {
    assert.equal(tune.length % bars.length, 0, `${room}: the chords should fit the tune`);
    for (const bar of tune) assert.match(bar, /^[0-6.]{8}$/, room);
    for (const name of bars) {
      assert(CHORD[name], `${room}: unknown chord ${name}`);
      for (let i = 0; i < 400; i++) {
        const d = solo(scale, CHORD[name], i % 8);
        if (d === '.') continue;
        assert(scale[d], `${room}: no such note ${d}`);
        for (const m of CHORD[name])
          assert(![1, 11].includes(Math.abs(scale[d] - m) % 12), `${room}: the solo clashes with ${name}`);
      }
    }
  }
}
console.log(`PASS: ${Object.keys(TUNES).length} songs, each with two parts`);
process.exit();
