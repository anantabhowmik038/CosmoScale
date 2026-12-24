import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import { LIGHT_KM_S,AU_KM,YEAR_SECONDS,LY_KM,PC_KM,UNITS } from '../src/data/cosmic/units.js';
import { LIGHT_ROUTES,routeBetween,targetsFrom } from '../src/data/cosmic/routes.js';
import { HIERARCHY } from '../src/data/cosmic/hierarchy.js';
import { NEBULAE } from '../src/data/nebulae/index.js';
import { PLANETS } from '../src/data/planets/index.js';
import { BODIES,byId } from '../src/data/solar-system.js';
import { convertDistance } from '../src/features/cosmic/units/math.js';
import { lightSeconds,routeTime,splitTime } from '../src/features/cosmic/light/math.js';
import { compareNebulae } from '../src/features/cosmic/nebulae/math.js';
import { relativeGravity,forceNewtons } from '../src/features/cosmic/gravity/math.js';
import { installMockDOM } from './mock-dom.js';
const near=(a,b,tol=1e-9)=>assert(Math.abs(a-b)<=tol*Math.max(1,Math.abs(b)),a+' vs '+b);

test('SI and astronomical unit conversions: every ordered pair and round trip',()=>{
  assert.equal(LIGHT_KM_S,299792.458);assert.equal(AU_KM,149597870.7);
  assert.equal(YEAR_SECONDS,31557600);near(LY_KM,9460730472580.8);
  near(PC_KM/LY_KM,3.2615637771674333);
  near(convertDistance(1,'au','lm'),8.316746397269274);
  near(convertDistance(1,'mpc','pc'),1e6);near(convertDistance(1,'gpc','mpc'),1000);
  for(const a of UNITS)for(const b of UNITS){near(convertDistance(convertDistance(2.5,a.id,b.id),b.id,a.id),2.5)}
  assert.equal(convertDistance(0,'ly','km'),0);
  for(const value of [-1,Infinity,NaN,'1'])assert.throws(()=>convertDistance(value,'au','km'),RangeError);
  assert.throws(()=>convertDistance(1,'invalid','km'),RangeError);
  assert.throws(()=>convertDistance(1e308,'ly','km'),RangeError);
});
test('Eleven reference light routes, reverse routes and known travel times',()=>{
  assert.equal(LIGHT_ROUTES.length,11);
  for(const r of LIGHT_ROUTES){
    assert(r.source.startsWith('https://'));assert.equal(routeBetween(r.to,r.from),r);
    assert(targetsFrom(r.from).some(t=>t.id===r.to));near(routeTime(r.from,r.to),lightSeconds(r.km));
  }
  near(routeTime('sun','earth'),499.00478383615643);
  near(routeTime('earth','moon'),1.282220381912899);
  near(routeTime('earth','proxima')/YEAR_SECONDS,4.24);
  near(routeTime('earth','andromeda')/YEAR_SECONDS,2.5e6);
  assert.deepEqual(splitTime(routeTime('sun','earth')),{days:0,hours:0,minutes:8,seconds:19});
  assert.throws(()=>routeTime('mars','earth'),RangeError);
});
test('Hierarchy descriptions and nebula records distinguish approximate width, distance and image field',async()=>{
  assert.deepEqual(HIERARCHY.map(s=>s.id),['planet','system','galaxy','cluster','web','universe']);
  for(const s of HIERARCHY){assert(s.en&&s.bn&&s.text.length===2&&s.source.startsWith('https://'))}
  assert.equal(NEBULAE.length,4);
  for(const n of NEBULAE){
    assert(n.extentLy>0&&n.distanceLy>n.extentLy&&n.credit&&n.basis.length===2&&n.photoNote.length===2&&n.history.length===2);
    assert(n.source.startsWith('https://')&&n.photoSource.startsWith('https://'));
    const pic=await readFile(new URL('../'+n.image.replace(/^\.\//,''),import.meta.url));
    assert(pic.length>10000&&pic[0]===255&&pic[1]===216&&pic[2]===255);
    for(const b of NEBULAE){
      const c=compareNebulae(n,b);
      near(Math.max(c.first,c.second),1);near(c.ratio,Math.max(n.extentLy,b.extentLy)/Math.min(n.extentLy,b.extentLy));near(c.first/c.second,n.extentLy/b.extentLy);
    }
  }
  assert(NEBULAE.find(n=>n.id==='tarantula').photoNote[0].includes('central region'));
});
test('NASA gravity references for eight planets and the Sun; force and relative gravity',()=>{
  assert.deepEqual(PLANETS.map(b=>b.gravity),[3.7,8.9,9.8,3.7,23.1,9,8.7,11]);
  assert.equal(byId('sun').gravity,274);
  for(const b of BODIES){near(forceNewtons(10,b),b.gravity*10);near(relativeGravity(b,byId('earth')),b.gravity/9.8)}
  near(relativeGravity(byId('earth'),byId('earth')),1);
  assert.throws(()=>forceNewtons(-1,byId('earth')),RangeError);
  assert.throws(()=>forceNewtons(Infinity,byId('earth')),RangeError);
});
test('Cosmic explorer updates all modules, routes, playback controls and both languages',async()=>{
  const dom=installMockDOM();
  const {setLanguage}=await import('../src/i18n/index.js');
  const {createCosmicExplorer}=await import('../src/features/cosmic/index.js');
  const {createPlanetExplorer}=await import('../src/features/planet-explorer/index.js');
  setLanguage('en');const c=createCosmicExplorer();
  assert(dom.get('unitResult').textContent.includes('km'));assert.equal(dom.get('lightTime').textContent,'8 min 19 sec');
  c.units.select(1,'au','lm');assert(dom.get('unitResult').textContent.includes('8.316'));
  c.units.select('','ly','km');assert.equal(dom.get('unitResult').textContent,'—');
  c.units.select(1,'pc','ly');
  c.light.select('earth','moon');assert(dom.get('lightTime').textContent.includes('1.282'));
  c.light.select('sun','earth');c.light.start();dom.step(0);dom.step(2000);near(c.light.getState().p,.25);
  dom.get('lightPlay').listeners.click();assert.equal(c.light.getState().running,false);assert.equal(dom.get('lightPlay').textContent,'Resume');
  c.light.seek(.5);near(c.light.getState().p,.5);dom.get('lightSpeed').listeners.change({target:{value:'4'}});
  c.light.start();dom.step(3000);dom.step(4000);assert.equal(c.light.getState().p,1);assert.equal(dom.get('lightPlay').textContent,'Replay');
  c.light.start();assert.equal(c.light.getState().p,0);c.light.seek(.25);
  c.hierarchy.select(5);assert.equal(dom.get('hierarchyName').textContent,'Observable universe');
  c.nebulae.select('ring','crab');assert.equal(dom.get('nebulaRatio').textContent,'~10×');
  c.gravity.select('jupiter',10);assert.equal(dom.get('gravityForce').textContent,'231 N');
  const atlas=createPlanetExplorer({compare(){}});assert(dom.get('detail').innerHTML.includes('9.8 m/s²'));
  setLanguage('bn');c.render();atlas.renderAtlas();
  assert(dom.get('lightTime').textContent.includes('মিনিট'));
  assert(dom.get('hierarchyName').textContent.includes('মহাবিশ্ব'));
  assert(dom.get('nebulaCards').innerHTML.includes('রিং নীহারিকা'));
  assert(dom.get('gravityRows').innerHTML.includes('বৃহস্পতি'));
  assert(dom.get('detail').innerHTML.includes('অভিকর্ষজ ত্বরণ'));
  assert.equal(c.light.getState().p,.25);assert.equal(c.units.getState().from,'pc');
  dom.get('lightSwap').listeners.click();assert.equal(c.light.getState().from,'earth');assert.equal(c.light.getState().p,0);
});
