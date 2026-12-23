import test from 'node:test';
import assert from 'node:assert/strict';
import { BODIES, byId } from '../src/data/solar-system.js';
import { sizeLayout, volumeRadius, bodyVisualExtent, SATURN_RING_EXTENT } from '../src/features/comparison/layout.js';
import { compareBodies } from '../src/features/comparison/math.js';
import { rgb } from '../src/features/planet-renderer/textures/index.js';
import { installMockDOM } from './mock-dom.js';

test('Solar catalog covers eight planets and one star with bilingual information',()=>{
  assert.equal(BODIES.length,9);
  assert.equal(new Set(BODIES.map(o=>o.id)).size,9);
  for(const o of BODIES){
    assert(o.en&&o.bn&&o.r>0&&o.mass>0&&o.url.startsWith('https://'));
    assert(o.history.length===2&&o.fact.length===2&&o.type.length===2);
  }
  assert(Math.abs(compareBodies(byId('earth'),byId('jupiter')).vr-1321)<2);
  assert(Math.abs(compareBodies(byId('sun'),byId('jupiter')).vr-986)<5);
  assert(compareBodies(byId('sun'),byId('earth')).vr>1300000);
  assert.equal(compareBodies(byId('earth'),byId('earth')).vr,1);
  assert(rgb({id:'future-body',color:'#aa7777'},0,0,1).every(Number.isFinite));
});

test('1458 responsive layouts preserve scale and keep Saturn ring within canvas',()=>{
  let count=0;
  for(const w of [240,320,400,650,840,1200])for(const h of [320,440,575])for(const first of BODIES)for(const second of BODIES){
    const {x1,x2,cy,r1,r2}=sizeLayout(w,h,first,second), e1=r1*bodyVisualExtent(first),e2=r2*bodyVisualExtent(second);
    assert(r1>0&&r2>0);assert(Math.abs(r1/r2-first.r/second.r)<1e-8);
    assert(x1-e1>=-1e-8&&x2+e2<=w+1e-8&&x1+e1<=x2-e2+1e-8);
    assert(cy-r1>=0&&cy+r1<=h&&cy-r2>=0&&cy+r2<=h);
    const ring=volumeRadius(w,h,byId('saturn'))*SATURN_RING_EXTENT;
    assert(w/2-ring>=0&&w/2+ring<=w);
    count++;
  }
  assert.equal(count,1458);
});
test('All 81 ordered pairs and both visualization modes render with native modules',async()=>{
  const dom=installMockDOM();
  const { setLanguage }=await import('../src/i18n/index.js');
  const { createComparison }=await import('../src/features/comparison/index.js');
  const { createPlanetExplorer }=await import('../src/features/planet-explorer/index.js');
  setLanguage('en');
  const cmp=createComparison(), atlas=createPlanetExplorer(cmp);
  for(const a of BODIES)for(const b of BODIES){
    cmp.setMode('volume');cmp.compare(a.id,b.id);
    assert(cmp.pair().vr>=1&&Number.isFinite(cmp.pair().dr));
    cmp.seek(0);cmp.seek(.5);cmp.seek(1);
    cmp.setMode('size');assert.equal(cmp.getState().mode,'size');
  }
  setLanguage('bn');cmp.renderOptions();cmp.renderCompare(false);atlas.renderAtlas();
  assert.equal(dom.doc.documentElement.lang,'bn');
  assert(dom.get('planetA').innerHTML.includes('শনি'));
  assert(dom.get('atlas').innerHTML.includes('পৃথিবী'));
  setLanguage('en');cmp.renderOptions();cmp.renderCompare(false);atlas.renderAtlas();
  assert(dom.get('planetA').innerHTML.includes('Saturn'));
  assert(dom.draws>0);
});
