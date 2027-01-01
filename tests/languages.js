// Checks the translations: every language has every text of the game, none that is gone, and the same gaps.
import { readFileSync, readdirSync } from 'node:fs';

const files = readdirSync('js', { recursive: true }).filter(
  f => f.endsWith('.js') && !f.startsWith('languages')
);
const source = files.map(f => readFileSync('js/' + f, 'utf8').replace(/^\s*\/\/.*$/gm, '')).join('\n');
const page = readFileSync('index.html', 'utf8').replace(/\s+/g, ' ');
const strings = new Set(
  [...source.matchAll(/'((?:[^'\\\n]|\\.)*)'|"((?:[^"\\\n]|\\.)*)"/g)].map(m =>
    (m[1] ?? m[2]).replace(/\\(.)/g, '$1')
  )
);
// What a player reads: sentences, and the names of things (n: '...').
// shortcut: lower-case fragments and one-word choices are not recognised, switch to a real parser if one is ever missed
const needed = [...strings].filter(
  t => /^[^a-z=<#]*[A-Z][a-z']*(,? |[.!?:]).*[a-z]/.test(t) && !/[<=;]/.test(t)
);
for (const m of source.matchAll(/\bn: '((?:[^'\\]|\\.)*)'/g)) needed.push(m[1].replace(/\\(.)/g, '$1'));

const gaps = t => (t.match(/\{\d\}|♪/g) || []).sort().join();
const problems = [];
const codes = readdirSync('js/languages').map(f => f.replace('.js', ''));
const all = Object.fromEntries(
  await Promise.all(codes.map(async l => [l, (await import(`../js/languages/${l}.js`)).default]))
);
const keys = new Set([...needed, ...codes.flatMap(l => Object.keys(all[l]))]);
for (const l of codes)
  for (const key of keys) {
    const text = all[l][key];
    if (!text) problems.push(`${l}: not translated: ${key}`);
    else if (gaps(text) !== gaps(key)) problems.push(`${l}: different gaps: ${key}`);
    else if (!strings.has(key) && !page.includes(key)) problems.push(`${l}: no longer in the game: ${key}`);
  }
console.log(
  problems.length ? problems.join('\n') : `${codes.join(', ')}: ${keys.size} texts each, all translated`
);
process.exitCode = problems.length ? 1 : 0;
