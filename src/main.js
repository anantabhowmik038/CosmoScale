import { $ } from './shared/dom.js';
import { lang, setLanguage } from './i18n/index.js';
import { createComparison } from './features/comparison/index.js';
import { createPlanetExplorer } from './features/planet-explorer/index.js';
import { createGalaxyExplorer } from './features/galaxy-explorer/index.js';

import { createMoonTracker } from './features/moon-tracker/index.js';
import { createSunTracker } from './features/sun-tracker/index.js';
import { createCosmicExplorer } from './features/cosmic/index.js';
import { preloadEarthPhoto } from './features/planet-renderer/earth-photo.js';

// Initialize the features once. Language changes redraw each feature's UI.
await preloadEarthPhoto();
setLanguage(lang);
export const comparison = createComparison();
export const planetExplorer = createPlanetExplorer(comparison);
export const galaxyExplorer = createGalaxyExplorer();
export const moonTracker = createMoonTracker();
export const sunTracker = createSunTracker();
export const cosmicExplorer = createCosmicExplorer();
export function language(locale) {
  setLanguage(locale);
  comparison.renderOptions();
  planetExplorer.renderAtlas();
  comparison.renderCompare(false);
  cosmicExplorer.render();
}
$('#en').addEventListener('click',()=>language('en'));
$('#bn').addEventListener('click',()=>language('bn'));
