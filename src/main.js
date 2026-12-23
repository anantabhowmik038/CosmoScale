import { $ } from './shared/dom.js';
import { lang, setLanguage } from './i18n/index.js';
import { createComparison } from './features/comparison/index.js';
import { createPlanetExplorer } from './features/planet-explorer/index.js';
import { createGalaxyExplorer } from './features/galaxy-explorer/index.js';

// Initialize the three features once. Language changes redraw each feature's UI.
setLanguage(lang);
export const comparison = createComparison();
export const planetExplorer = createPlanetExplorer(comparison);
export const galaxyExplorer = createGalaxyExplorer();
export function language(locale) {
  setLanguage(locale);
  comparison.renderOptions();
  planetExplorer.renderAtlas();
  comparison.renderCompare(false);
}
$('#en').addEventListener('click',()=>language('en'));
$('#bn').addEventListener('click',()=>language('bn'));
