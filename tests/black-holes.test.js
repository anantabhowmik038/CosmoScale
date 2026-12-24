import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { BLACK_HOLES, blackHoleById } from '../src/data/black-holes/index.js';
import { horizon, compareSizes, massAtPosition, MIN_MASS, MAX_MASS, REFERENCE_DIAMETERS } from '../src/features/black-hole-explorer/math.js';
import { AU_KM } from '../src/data/cosmic/units.js';
import { installMockDOM } from './mock-dom.js';

const near=(a,b,tol=1e-8)=>assert(Math.abs(a-b)<=tol*Math.max(1,Math.abs(b)),a+' vs '+b);

test('EHT catalog has independent bilingual records, rounded published masses, distances and credited JPEGs',async()=>{
  assert.deepEqual(BLACK_HOLES.map(o=>o.id),['sagittarius-a','m87']);
  assert.deepEqual(BLACK_HOLES.map(o=>o.massSolar),[4e6,6.5e9]);
  assert.deepEqual(BLACK_HOLES.map(o=>o.distanceLy),[27000,55000000]);
  for(const o of BLACK_HOLES){
    assert(o.en&&o.bn&&o.host.length===2&&o.description.length===2&&o.imageAlt.length===2&&o.release.length===2);
    assert(o.credit==='EHT Collaboration' && o.source.startsWith('https://www.eso.org/') && o.imageSource.startsWith('https://www.eso.org/'));
    const bytes=await readFile(new URL('../'+o.image.slice(2),import.meta.url));
    assert(bytes.length>10_000);assert.deepEqual([...bytes.subarray(0,3)],[255,216,255]);
  }
  assert.equal(blackHoleById('missing'),undefined);
  const credits=await readFile(new URL('../src/data/black-holes/IMAGE_CREDITS.md',import.meta.url),'utf8');
  assert(credits.includes('https://creativecommons.org/licenses/by/4.0/'));
});

test('Schwarzschild non-rotating horizon model uses correct radius, diameter and AU conversion',()=>{
  near(horizon(1).radiusKm,2.95325,1e-5);
  near(horizon(10).diameterKm,59.065,1e-5);
  const sgr=horizon(4e6),m87=horizon(6.5e9);
  near(sgr.diameterKm,23.626e6,1e-5);
  near(m87.diameterKm,38.39225e9,1e-5);
  near(m87.diameterAU,m87.diameterKm/AU_KM);
  near(m87.diameterKm/sgr.diameterKm,1625);
  near(REFERENCE_DIAMETERS.earthOrbit,2*AU_KM);
  for(const value of [MIN_MASS,MAX_MASS,2.5])assert(Number.isFinite(horizon(value).diameterKm));
  for(const bad of [0,-1,NaN,Infinity,1e12,'10'])assert.throws(()=>horizon(bad),RangeError);
});

test('Linear radius ratios and logarithmic mass slider preserve the displayed scale',()=>{
  for(const a of BLACK_HOLES)for(const b of BLACK_HOLES){
    const da=horizon(a.massSolar).diameterKm,db=horizon(b.massSolar).diameterKm;
    const c=compareSizes(da,db);
    near(Math.max(c.first,c.second),1);
    near(c.first/c.second,da/db);
    near(c.ratio,Math.max(da,db)/Math.min(da,db));
  }
  near(massAtPosition(0),1);near(massAtPosition(1),10);near(massAtPosition(11),MAX_MASS);
  for(const value of [NaN,Infinity,-1,11.1])assert.throws(()=>massAtPosition(value),RangeError);
  for(const value of [0,NaN,Infinity,-5])assert.throws(()=>compareSizes(value,1),RangeError);
});

test('Black hole UI handles comparisons, mass slider, presets, errors, references and both languages',async()=>{
  const dom=installMockDOM();
  const { setLanguage }=await import('../src/i18n/index.js');
  const { createBlackHoleExplorer }=await import('../src/features/black-hole-explorer/index.js');
  setLanguage('en');const bh=createBlackHoleExplorer();
  assert.equal(dom.get('bhRatio').textContent,'≈ 1,625×');
  assert(dom.get('cosmic-black-holes').innerHTML.includes('EHT Collaboration'));
  assert(dom.get('bhCompareBars').innerHTML.includes('width:100%'));
  dom.get('bhSwap').listeners.click();
  assert.equal(bh.getState().first,'m87');assert.equal(dom.get('bhRatio').textContent,'≈ 1,625×');
  bh.select('m87','m87');assert.equal(dom.get('bhRatio').textContent,'≈ 1×');
  dom.get('bhTen').listeners.click();assert.equal(bh.getState().massText,'10');assert(dom.get('bhDiameter').textContent.includes('59.065'));
  dom.get('bhSlider').listeners.input({target:{value:'3'}});assert.equal(bh.getState().massText,'1000');
  dom.get('bhReference').listeners.change({target:{value:'earthOrbit'}});
  assert(dom.get('bhReferenceRatio').textContent.includes('Earth’s orbit'));
  dom.get('bhMass').listeners.input({target:{value:''}});assert.equal(dom.get('bhDiameter').textContent,'—');assert(dom.get('bhError').textContent);
  dom.get('bhMass').listeners.input({target:{value:'-1'}});assert.equal(dom.get('bhDiameter').textContent,'—');
  dom.get('bhM87').listeners.click();assert.equal(bh.getState().massText,'6500000000');
  const state=bh.getState();
  setLanguage('bn');bh.render();
  assert.deepEqual(bh.getState(),state);assert.equal(dom.get('bhNav').textContent,'ব্ল্যাক হোল');
  assert(dom.get('cosmic-black-holes').innerHTML.includes('ঘটনা দিগন্ত'));
  assert(dom.get('bhReferenceRatio').textContent.includes('পৃথিবীর কক্ষপথ'));
  assert(dom.get('bhDiameter').textContent.includes('৩৮'));
  setLanguage('en');bh.render();assert.deepEqual(bh.getState(),state);
  assert.equal(dom.get('bhError').textContent,'');
});
