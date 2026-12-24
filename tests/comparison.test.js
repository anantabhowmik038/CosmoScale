import test from 'node:test';
import assert from 'node:assert/strict';
import { BODIES, byId } from '../src/data/solar-system.js';
import { sizeLayout, volumeRadius, bodyVisualExtent, SATURN_RING_EXTENT } from '../src/features/comparison/layout.js';
import { compareBodies } from '../src/features/comparison/math.js';
import { diameterMeasurement } from '../src/features/comparison/measurement.js';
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
    for(const progress of [0,.5,1]){
      cmp.seek(progress);assert.equal(cmp.getState().p,progress);
      assert(!dom.get('play').disabled&&!dom.get('progress').disabled&&!dom.get('speed').disabled&&!dom.get('reset').disabled);
    }
  }
  setLanguage('bn');cmp.renderOptions();cmp.renderCompare(false);atlas.renderAtlas();
  assert.equal(dom.doc.documentElement.lang,'bn');
  assert(dom.get('planetA').innerHTML.includes('শনি'));
  assert(dom.get('atlas').innerHTML.includes('পৃথিবী'));
  setLanguage('en');cmp.renderOptions();cmp.renderCompare(false);atlas.renderAtlas();
  assert(dom.get('planetA').innerHTML.includes('Saturn'));
  assert(dom.draws>0);
});


test('Diameter rulers preserve the exact scale and measure all ordered pairs',()=>{
  for(const width of [240,320,400,650,840,1200])for(const a of BODIES)for(const b of BODIES){
    const {r1,r2}=sizeLayout(width,440,a,b);
    const ratio=compareBodies(a,b).dr;
    for(const p of [0,.25,.5,.999,1]){
      const m=diameterMeasurement(r1,r2,p);
      assert(Math.abs(m.span/m.unit-ratio)<1e-8);
      assert(Math.abs(m.covered/m.unit-ratio*p)<1e-8);
      assert(m.ticks.every((tick,i)=>Math.abs(tick/m.unit-(i+1))<1e-8&&tick<m.span+1e-8));
      if(m.unit<7)assert.equal(m.ticks.length,0);
      if(p===1)assert.equal(m.covered,m.span);
    }
  }
});

test('Play, pause, resume, seek, reset, speed and replay work in both modes',async()=>{
  const dom=installMockDOM();
  const {setLanguage,ratioText}=await import('../src/i18n/index.js');
  const {createComparison}=await import('../src/features/comparison/index.js');
  setLanguage('en');
  const cmp=createComparison();
  const click=id=>dom.get(id).listeners.click();
  const change=(id,value,event='change')=>dom.get(id).listeners[event]({target:{value:String(value)}});
  const approx=(actual,expected)=>assert(Math.abs(actual-expected)<1e-9);
  for(const mode of ['volume','size']){
    cmp.setMode(mode);cmp.compare('earth','jupiter');
    for(const id of ['play','speed','progress','reset'])assert(!dom.get(id).disabled);
    assert.equal(dom.get('playLabel').textContent,'Start simulation');
    change('speed',1);click('play');assert(cmp.getState().running);
    dom.step(0);dom.step(2000);approx(cmp.getState().p,.25);
    click('play');assert(!cmp.getState().running);assert.equal(dom.get('playLabel').textContent,'Resume');
    dom.step(5000);approx(cmp.getState().p,.25);
    click('play');dom.step(6000);dom.step(7000);approx(cmp.getState().p,.375);
    change('speed',2);dom.step(8000);approx(cmp.getState().p,.625);
    change('speed',.5);dom.step(9000);approx(cmp.getState().p,.6875);
    change('speed',4);dom.step(10000);approx(cmp.getState().p,1);
    assert(!cmp.getState().running);assert.equal(dom.get('playLabel').textContent,'Replay');
    click('play');approx(cmp.getState().p,0);assert(cmp.getState().running);
    change('progress',500,'input');approx(cmp.getState().p,.5);assert(!cmp.getState().running);
    if(mode==='size'){
      assert.equal(dom.get('counter').textContent,ratioText(cmp.pair().dr)+'×');
      assert(dom.get('counterUnit').textContent.includes('Earth diameters'));
    }
    setLanguage('bn');cmp.renderOptions();cmp.renderCompare(false);approx(cmp.getState().p,.5);
    assert.equal(dom.get('playLabel').textContent,'চালিয়ে যাও');
    assert.equal(dom.get('reset').attrs['aria-label'],'অ্যানিমেশন রিসেট');
    if(mode==='size')assert(dom.get('counterUnit').textContent.includes('মাপা হয়েছে'));
    setLanguage('en');cmp.renderOptions();cmp.renderCompare(false);
    click('reset');approx(cmp.getState().p,0);assert.equal(dom.get('playLabel').textContent,'Start simulation');
  }
  click('play');dom.step(12000);dom.step(13000);cmp.compare('saturn','earth');
  approx(cmp.getState().p,0);assert(!cmp.getState().running);
  click('play');cmp.setMode('volume');approx(cmp.getState().p,0);assert(!cmp.getState().running);
});

test('Earth photo asset, source and graceful failed-load fallback',async()=>{
  const {readFile}=await import('node:fs/promises');
  const {EARTH_PHOTO,preloadEarthPhoto,earthPhotoReady,drawEarthPhoto}=await import('../src/features/planet-renderer/earth-photo.js');
  const jpeg=await readFile(new URL(EARTH_PHOTO.url));
  assert.deepEqual([...jpeg.subarray(0,3)],[255,216,255]);
  assert(jpeg.length>100000 && EARTH_PHOTO.source.startsWith('https://science.nasa.gov/'));
  assert(!earthPhotoReady());
  class FailedImage{set src(value){this.onerror()}}
  assert.equal(await preloadEarthPhoto(FailedImage),false);
  assert.equal(drawEarthPhoto({},10,10,5),false);
  class StalledImage{set src(value){}}
  assert.equal(await preloadEarthPhoto(StalledImage,5),false);
  assert(!earthPhotoReady());
});

test('Shared renderer draws the real Earth photo at the exact requested radius',async()=>{
  const {EARTH_PHOTO,preloadEarthPhoto,earthPhotoReady}=await import('../src/features/planet-renderer/earth-photo.js');
  const {drawPlanet,thumb}=await import('../src/features/planet-renderer/index.js');
  let loaded=0;
  class LoadedImage{
    naturalWidth=1200;naturalHeight=1200;
    set src(value){assert.equal(value,EARTH_PHOTO.url);loaded++;queueMicrotask(()=>this.onload?.())}
  }
  assert.deepEqual(await Promise.all([preloadEarthPhoto(LoadedImage),preloadEarthPhoto(LoadedImage)]),[true,true]);
  assert.equal(loaded,1);
  assert(earthPhotoReady());
  let arcs=[],images=[],saves=0,restores=0;
  const ctx={save(){saves++},restore(){restores++},beginPath(){},clip(){},arc(...args){arcs.push(args)},drawImage(...args){images.push(args)},clearRect(){}};
  for(const radius of [.5,12,100,220]){
    drawPlanet(ctx,byId('earth'),300,250,radius);
    assert.deepEqual(arcs.at(-1).slice(0,3),[300,250,radius]);
    assert.deepEqual(images.at(-1).slice(-4),[300-radius,250-radius,2*radius,2*radius]);
    assert(images.at(-1)[0] instanceof LoadedImage);
  }
  thumb({width:60,getContext:()=>ctx},byId('earth'));
  assert.deepEqual(arcs.at(-1).slice(0,3),[30,30,60*.42]);
  assert.equal(saves,restores);
});
