// Gives the room the pixels of an old game: of every small square it keeps one point, and grows it to fill the square.
import { $ } from './state.js';

const SIZE = 2; // in units of the room, which is 960 wide

// The letters on signs stay smooth, or the small ones can't be read: these boxes are left out.
const letters = square =>
  Array.from($('scene').querySelectorAll('text'))
    .filter(t => !t.closest('.zz')) // a snore is big enough, and moves
    .map(t => {
      const b = t.getBBox(),
        m = t.getCTM(),
        at = (x, y) => [m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f],
        corners = [at(b.x, b.y), at(b.x + b.width, b.y), at(b.x, b.y + b.height), at(b.x + b.width, b.y + b.height)],
        [x, y] = [0, 1].map(i => Math.floor(Math.min(...corners.map(c => c[i])) / square) * square),
        [x2, y2] = [0, 1].map(i => Math.ceil(Math.max(...corners.map(c => c[i])) / square) * square);
      return `<rect x="${x}" y="${y}" width="${x2 - x}" height="${y2 - y}"/>`;
    })
    .join('');

export const pixels = () => {
  const width = $('scene').clientWidth,
    one = 1 / devicePixelRatio, // whole screen pixels, or gaps appear between the squares
    n = Math.max(2, Math.floor(((width / 960) * SIZE) / one)),
    square = n * one,
    mid = Math.floor(n / 2) * one,
    grow = Math.ceil((n - 1) / 2) * one,
    holes = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${width / 2}">${letters(square)}</svg>`;
  // The last step shows the smooth drawing in the holes, and everywhere in a browser that loses the points.
  $('pixels').innerHTML = `<filter id="pixelate" x="0" y="0" width="100%" height="100%" primitiveUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
    <feFlood x="${mid}" y="${mid}" width="${one}" height="${one}"/>
    <feComposite x="0" y="0" width="${square}" height="${square}"/>
    <feTile result="points"/>
    <feComposite in="SourceGraphic" in2="points" operator="in"/>
    <feMorphology operator="dilate" radius="${grow}" result="squares"/>
    <feImage href="data:image/svg+xml,${encodeURIComponent(holes)}" x="0" y="0" width="${width}" height="${width / 2}" result="holes"/>
    <feComposite in="squares" in2="holes" operator="out" result="cut"/>
    <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="cut"/></feMerge>
  </filter>`;
  $('game').style.setProperty('--pixel', square + 'px');
};
