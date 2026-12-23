import test from 'node:test';
import assert from 'node:assert/strict';
import { installMockDOM } from './mock-dom.js';
test('Main entrypoint initializes every feature and updates both language modes',async()=>{
  const dom=installMockDOM();
  const { comparison, planetExplorer, galaxyExplorer, moonTracker, language } = await import('../src/main.js');
  assert(comparison&&planetExplorer&&galaxyExplorer&&moonTracker);
  assert.equal(dom.get('galRatio').textContent,'2.6×');
  language('bn');dom.mutation();
  assert.equal(dom.doc.documentElement.lang,'bn');
  assert(dom.get('atlas').innerHTML.includes('পৃথিবী'));
  assert(dom.get('galaxyCards').innerHTML.includes('অ্যান্ড্রোমেডা'));
  language('en');dom.mutation();
  assert.equal(dom.doc.documentElement.lang,'en');
  assert(dom.get('galaxyCards').innerHTML.includes('Andromeda'));
  moonTracker.dispose();
});
