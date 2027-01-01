// The language of the game. The code is written in English, and js/languages/ has one file per translation: { English: translation }.
import { $ } from './state.js';

export const LANGUAGES = { en: 'English', es: 'Español', fr: 'Français', pt: 'Português', de: 'Deutsch' };
const LANG_KEY = 'rolling-blackout-language';
let texts = {};
export let language = 'en';

// Text in the player's language. To fill in gaps, pass a list: ['I still need {0}.', what]. What goes in a gap is translated too.
export const tr = text => {
  if (!Array.isArray(text)) return texts[text] ?? String(text);
  const [line, ...gaps] = text;
  return tr(line).replace(/\{(\d)\}/g, (_, i) =>
    Array.isArray(gaps[i]) ? gaps[i].map(tr).join(tr(', and ')) : tr(gaps[i])
  );
};

// The fixed texts of the page are marked with data-t in index.html.
const english = new Map();
export const relabel = () =>
  document.querySelectorAll('[data-t]').forEach(el => {
    if (!english.has(el))
      english.set(el, [el.children.length ? '' : clean(el), el.getAttribute('aria-label')]);
    const [text, label] = english.get(el);
    if (text) el.textContent = tr(text);
    if (label) el.setAttribute('aria-label', tr(label));
  });
export const clean = el => el.textContent.replace(/\s+/g, ' ').trim();

let wanted; // the language picked last
export const setLanguage = async code => {
  wanted = code;
  const loaded = code === 'en' ? {} : (await import(`../languages/${code}.js`)).default;
  if (wanted !== code) return; // another one was picked while this one was loading
  texts = loaded;
  language = code;
  document.documentElement.lang = code === 'pt' ? 'pt-BR' : code;
  relabel();
};

export const chooseLanguage = async code => {
  await setLanguage(code);
  try {
    localStorage.setItem(LANG_KEY, language);
  } catch {}
};

// At the start: the language chosen last time, or else the browser's.
export const startLanguage = async () => {
  let saved;
  try {
    saved = localStorage.getItem(LANG_KEY);
  } catch {}
  const code = [saved, ...(navigator.languages || []).map(l => l.slice(0, 2))].find(l => l in LANGUAGES);
  await setLanguage(code || 'en').catch(() => {}); // stay in English if the file can't be loaded
};
