import test from 'node:test';
import assert from 'node:assert/strict';
import { installMockDOM } from './mock-dom.js';
test('Main entrypoint initializes every feature and updates both language modes',async()=>{
  const dom=installMockDOM();
  const { comparison, planetExplorer, galaxyExplorer, moonTracker, sunTracker, language } = await import('../src/main.js');
  assert(comparison&&planetExplorer&&galaxyExplorer&&moonTracker&&sunTracker);
  assert.equal(dom.get('galRatio').textContent,'2.6×');
  language('bn');dom.mutation();
  assert.equal(dom.doc.documentElement.lang,'bn');
  assert(dom.get('atlas').innerHTML.includes('পৃথিবী'));
  assert(dom.get('galaxyCards').innerHTML.includes('অ্যান্ড্রোমেডা'));
  language('en');dom.mutation();
  assert.equal(dom.doc.documentElement.lang,'en');
  assert(dom.get('galaxyCards').innerHTML.includes('Andromeda'));
  assert(dom.get('sunRise').textContent);
  assert(dom.get('sunCalendar').innerHTML.includes('data-sun-date'));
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
