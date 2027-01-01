// Just enough of a browser for the game's files to load in Node. Every element accepts anything and does nothing.
const anything = new Proxy(function () {}, {
  get: (_, key) => (key === Symbol.toPrimitive ? () => 0 : key === Symbol.iterator ? undefined : anything),
  set: () => true,
  apply: () => anything,
});
globalThis.document = anything;
globalThis.window = anything;
globalThis.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };
globalThis.matchMedia = () => ({ matches: true });
