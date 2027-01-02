// Checks that a pause holds a timer and lets it run only for the time it had left.
import assert from 'node:assert';
import { setTimeout as sleep } from 'node:timers/promises';
import './fake-browser.js';

const calls = [];
globalThis.document = { getAnimations: () => [{ playState: 'running', pause: () => calls.push('pause'), play: () => calls.push('play') }] };
const { after, cancel, clock, pause, resume } = await import('../js/engine/pause.js');

let rang = false;
after(() => (rang = true), 200);
cancel(after(() => assert.fail('a cancelled timer rang'), 50));
await sleep(100);
pause();
pause(); // twice is the same as once
const at = clock();
await sleep(300);
assert(!rang, 'a timer rang during the pause');
assert.equal(clock(), at, 'the clock should stand still');
resume();
await sleep(30);
assert(!rang, 'the timer should still have some time left');
await sleep(170);
assert(rang, 'the timer never rang');
assert.deepEqual(calls, ['pause', 'play']);
console.log('PASS: a pause holds the timers');
