import test from 'node:test';
import assert from 'node:assert/strict';
import { installMockDOM } from './mock-dom.js';
test('Main entrypoint initializes every feature and updates both language modes',async()=>{
  const dom=installMockDOM();
  const { comparison, planetExplorer, galaxyExplorer, moonTracker, sunTracker, cosmicExplorer, language } = await import('../src/main.js');
  assert(comparison&&planetExplorer&&galaxyExplorer&&moonTracker&&sunTracker&&cosmicExplorer);
  assert.equal(dom.get('galRatio').textContent,'2.6×');
  language('bn');dom.mutation();
  assert.equal(dom.doc.documentElement.lang,'bn');
  assert(dom.get('atlas').innerHTML.includes('পৃথিবী'));
  assert(dom.get('galaxyCards').innerHTML.includes('অ্যান্ড্রোমেডা'));
  assert.equal(dom.get('bhNav').textContent,'ব্ল্যাক হোল');
  assert(dom.get('cosmic-black-holes').innerHTML.includes('স্যাজিটেরিয়াস এ*'));
  language('en');dom.mutation();
  assert.equal(dom.doc.documentElement.lang,'en');
  assert(dom.get('galaxyCards').innerHTML.includes('Andromeda'));
  assert(dom.get('sunRise').textContent);
  assert(dom.get('sunCalendar').innerHTML.includes('data-sun-date'));
  assert(dom.get('nebulaCards').innerHTML.includes('Orion Nebula'));
  assert(cosmicExplorer.blackHoles);
  assert(dom.get('cosmic-black-holes').innerHTML.includes('Sagittarius A*'));
  assert.equal(dom.get('bhNav').textContent,'Black holes');
  assert(dom.get('gravityRows').innerHTML.includes('Earth'));
  sunTracker.dispose();
  moonTracker.dispose();
});

test('Language changes preserve the visible section anchor',async()=>{
  const {visibleAnchor,scrollDelta}=await import('../src/i18n/layout.js');
  const element=(top,bottom)=>({isConnected:true,rect:{top,bottom},getBoundingClientRect(){return this.rect}});
  const section=element(-400,1200),panel=element(-45,450),next=element(460,800);
  const anchor=visibleAnchor([section,panel,next],90);
  assert.equal(anchor.element,panel);
  panel.rect.top=-115;
  assert.equal(scrollDelta(anchor),-70);
  panel.isConnected=false;
  assert.equal(scrollDelta(anchor),0);
  assert.equal(visibleAnchor([next],90),null);
  const heading=element(145,250);
  assert.equal(visibleAnchor([section,heading],90).element,heading);
});

test('Live navigation keeps stationary emoji separate from bilingual labels',async()=>{
  const {readFile}=await import('node:fs/promises');
  const html=await readFile(new URL('../index.html',import.meta.url),'utf8');
  const css=await readFile(new URL('../src/styles/live-nav.css',import.meta.url),'utf8');
  const {M}=await import('../src/features/moon-tracker/i18n.js');
  const {S}=await import('../src/features/sun-tracker/i18n.js');
  for(const [id,key,emoji,translations] of [['moon','m','🌙',M],['sun','s','☀️',S]]){
    assert(html.includes('<a href="#'+id+'" class="live-nav '+id+'-nav"><span class="live-nav-emoji" aria-hidden="true">'+emoji+'</span><span class="live-nav-label" data-'+key+'="nav">'+translations.en.nav+'</span></a>'));
    assert(translations.bn.nav.startsWith('লাইভ '));
    assert(!translations.bn.nav.includes(emoji));
    assert(css.includes('.nav nav .'+id+'-nav'));
  }
  assert(css.includes('animation:live-nav-breathe 2.5s ease-in-out infinite'));
  assert(css.includes('@media(prefers-reduced-motion:reduce)'));
  assert(css.includes('.nav nav .live-nav::before{animation:none'));
});
