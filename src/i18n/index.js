import en from './en.js';
import bn from './bn.js';
import { PLANETS } from '../data/planets/index.js';
import { STARS } from '../data/stars/index.js';

export const I18N = { en, bn };
export let lang = 'en';
try { if (localStorage.getItem('cosmoscale-lang') === 'bn') lang = 'bn'; } catch {}
export function t(key) {
  if (key === 'bodyCount') return lang === 'bn' ? num(PLANETS.length)+'টি গ্রহ · '+num(STARS.length)+'টি নক্ষত্র' : num(PLANETS.length)+' PLANETS · '+num(STARS.length)+(STARS.length===1?' STAR':' STARS');
  return I18N[lang][key] || key;
}
export const name = body => body[lang];
export const li = () => lang === 'en' ? 0 : 1;
export const num = (value, decimals = 0) => new Intl.NumberFormat(lang === 'bn' ? 'bn-BD' : 'en-US', { maximumFractionDigits: decimals }).format(value);
export const ratioText = value => num(value, value < 100 ? 2 : 0);
export function setLanguage(locale) {
  lang = locale === 'bn' ? 'bn' : 'en';
  document.documentElement.lang = lang;
  try { localStorage.setItem('cosmoscale-lang', lang); } catch {}
  document.querySelectorAll('[data-i]').forEach(element => {
    const key = element.dataset.i;
    if (key === 'head') element.innerHTML = t(key);
    else element.textContent = t(key);
  });
  for (const key of ['en', 'bn']) {
    const button = document.getElementById(key);
    button.classList.toggle('selected', key === lang);
    button.setAttribute('aria-pressed', key === lang);
  }
}
