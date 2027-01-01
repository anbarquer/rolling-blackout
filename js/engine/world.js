// Looks up the rooms and the things in them.
import { in4, in5, in6 } from './state.js';

// Every room and every thing in it. main.js fills this in, so that the engine does not depend on the story.
export const world = { rooms: {}, things: {}, things4: {}, things5: {}, things6: {} };

// A thing as it is right now: chapters 4, 5 and 6 change what some of them say and do.
export const spot = id =>
  in6() && world.things6[id]
    ? { ...world.things[id], ...world.things6[id] }
    : in5() && world.things5[id]
    ? { ...world.things[id], ...world.things5[id] }
    : in4() && world.things4[id]
    ? { ...world.things[id], ...world.things4[id] }
    : world.things[id];

export function nameOf(id) {
  const n = spot(id).n;
  return typeof n === 'function' ? n() : n;
}
