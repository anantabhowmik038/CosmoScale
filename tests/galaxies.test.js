import test from 'node:test';
import assert from 'node:assert/strict';
import { GALAXIES, galaxyById } from '../src/data/galaxies/index.js';
import { installMockDOM } from './mock-dom.js';

test('Galaxy catalog has separate bilingual records and source metadata',()=>{
  assert.equal(GALAXIES.length,2);
  assert.equal(galaxyById('mw').diameter,100000);
  assert.equal(galaxyById('m31').distanceFromEarth,2500000);
  for(const g of GALAXIES)for(const locale of ['en','bn'])assert(g[locale].name&&g[locale].description&&g[locale].history&&g[locale].stars);
});
test('Galaxy relative scale, distance, close-up, tilt, rotation, reset and languages',async()=>{
const dom=installMockDOM();
const { createGalaxyExplorer }=await import('../src/features/galaxy-explorer/index.js');
createGalaxyExplorer();
assert.equal(dom.get('galRatio').textContent,'2.6×');
assert.equal(dom.get('galDistanceRatio').textContent,'25×');
assert.equal(dom.get('galDistance').textContent,'2,500,000');
assert(dom.get('galaxyCards').innerHTML.includes('Milky Way')&&dom.get('galaxyCards').innerHTML.includes('Andromeda'));
assert.equal(dom.get('galScale').attrs['aria-pressed'],true);
assert(dom.draws>10000);
dom.get('galEqual').listeners.click();
assert.equal(dom.get('galEqual').attrs['aria-pressed'],true);
assert(dom.get('galModeNote').textContent.includes('Not the same scale'));
dom.get('galTilt').listeners.input({target:{value:'70'}});
assert.equal(dom.get('galTiltValue').textContent,'70°');
dom.get('galSpin').listeners.click();
assert.equal(dom.get('galSpinText').textContent,'Pause');
dom.step(1000);dom.step(1050);
dom.intersection([{isIntersecting:false}]);assert.equal(dom.get('galSpinText').textContent,'Rotate');assert(dom.cancelled>0);
dom.get('galReset').listeners.click();
assert.equal(dom.get('galTiltValue').textContent,'32°');assert.equal(dom.get('galScale').attrs['aria-pressed'],true);
dom.doc.documentElement.lang='bn';dom.mutation();
assert.equal(dom.get('galRatio').textContent,'২.৬×');
assert.equal(dom.get('galDistanceRatio').textContent,'২৫×');
assert(dom.get('galaxyCards').innerHTML.includes('অ্যান্ড্রোমেডা')&&dom.get('galaxyCards').innerHTML.includes('মিল্কিওয়ে'));
assert.equal(dom.translations[0].textContent,'গ্যালাক্সি');assert.equal(dom.get('galSpinText').textContent,'ঘোরাও');
dom.doc.documentElement.lang='en';dom.mutation();assert.equal(dom.get('galSpinText').textContent,'Rotate');

});
