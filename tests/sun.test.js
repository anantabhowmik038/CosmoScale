import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { SUN_LOCATIONS } from '../src/data/sun/locations.js';
import { solarDay,solarCalendar,upcomingSunEvent } from '../src/features/sun-tracker/astronomy.js';
import { createSunTracker } from '../src/features/sun-tracker/index.js';
import { S } from '../src/features/sun-tracker/i18n.js';
import { dateKey,localDateTime } from '../src/shared/bangladesh-time.js';
import { installMockDOM } from './mock-dom.js';

test('Sunrise, solar noon and sunset agree with Dhaka seasonal reference times',()=>{
  // Published local, minute-rounded entries: timeanddate.com/sun/bangladesh/dhaka?month=12&year=2026
  // and ?month=6&year=2026. Models and approximate city centers may differ slightly.
  const samples=[
    ['2026-12-24','06:37','11:57','17:18',10*60+40],
    ['2026-06-21','05:12','12:00','18:48',13*60+36]
  ];
  for(const [key,rise,noon,set,dayMins] of samples){
    const day=solarDay(key,SUN_LOCATIONS[0]);
    assert(day);
    for(const [event,expected] of [[day.rise,rise],[day.noon,noon],[day.set,set]]){
      assert(Math.abs(+event-+localDateTime(key,expected))<90000);
    }
    assert(Math.abs(day.daylight/60000-dayMins)<2);
    assert.equal(dateKey(day.rise),key);
    assert(day.nextRise>day.set);
    assert.equal(day.night,+day.nextRise-+day.set);
  }
});
test('All eight cities, date bounds, 30-day rollover and next solar events',()=>{
  assert.equal(SUN_LOCATIONS.length,8);
  assert.equal(new Set(SUN_LOCATIONS.map(c=>c.id)).size,8);
  for(const city of SUN_LOCATIONS){
    const day=solarDay('2026-12-24',city);
    assert(day.rise<day.noon&&day.noon<day.set&&day.set<day.nextRise);
    assert(day.daylight>9*3600000&&day.daylight<15*3600000);
    assert(day.night>9*3600000&&day.night<15*3600000);
    assert.equal(upcomingSunEvent(day,new Date(+day.rise-1)).kind,'rise');
    assert.equal(upcomingSunEvent(day,day.rise).kind,'set');
    assert.equal(upcomingSunEvent(day,day.set).kind,'rise');
    assert.equal(+upcomingSunEvent(day,day.set).date,+day.nextRise);
  }
  assert.notEqual(+solarDay('2026-12-24',SUN_LOCATIONS[0]).rise,+solarDay('2026-12-24',SUN_LOCATIONS[1]).rise);
  const rows=solarCalendar('2026-12-24',SUN_LOCATIONS[0]);
  assert.equal(rows.length,30);
  assert.equal(rows.at(-1).key,'2027-01-22');
  assert.equal(solarCalendar('2100-12-31',SUN_LOCATIONS[0]).length,1);
  assert.equal(solarDay('2026-02-30',SUN_LOCATIONS[0]),null);
  assert.equal(solarDay('1999-12-31',SUN_LOCATIONS[0]),null);
  assert.deepEqual(Object.keys(S.en).sort(),Object.keys(S.bn).sort());
});
test('Archived NASA solar image is bundled as JPEG and credited',async()=>{
  const img=await readFile(new URL('../src/data/sun/sdo-304-2024-02-22.jpg',import.meta.url));
  assert.equal(img[0],0xff);assert.equal(img[1],0xd8);
  assert(img.length>100000);
  const credit=await readFile(new URL('../src/data/sun/IMAGE_CREDIT.md',import.meta.url),'utf8');
  assert(credit.includes('NASA/Solar Dynamics Observatory')&&credit.includes('not a current image'));
});
test('Sun tracker updates date, city, both languages, calendar selection and countdown',()=>{
  const dom=installMockDOM();
  let now=new Date('2026-12-23T22:00:00Z');
  const tracker=createSunTracker({clock:()=>now,schedule:false});
  assert.equal(dom.get('sunDate').value,'2026-12-24');
  assert.equal(dom.get('sunStatus').textContent,S.en.live);
  assert.equal(dom.get('sunNextLabel').textContent,S.en.nextRise);
  assert.match(dom.get('sunCountdown').textContent,/^\d{2}:\d{2}:\d{2}$/);
  assert.equal((dom.get('sunCalendar').innerHTML.match(/data-sun-date=/g)||[]).length,30);
  const initial=dom.get('sunCountdown').textContent;
  now=new Date(+now+1000);tracker.refresh();
  assert.notEqual(dom.get('sunCountdown').textContent,initial);
  const rise=dom.get('sunRise').textContent;
  dom.get('sunLocation').value='chattogram';dom.get('sunLocation').listeners.change();
  assert.notEqual(dom.get('sunRise').textContent,rise);
  dom.get('sunDate').value='2026-06-21';dom.get('sunDate').listeners.change();
  assert.equal(dom.get('sunStatus').textContent,S.en.preview);
  assert.equal(dom.get('sunCountdown').textContent,'—');
  assert(dom.get('sunCalendar').innerHTML.includes('2026-07-20'));
  dom.get('sunCalendar').listeners.click({target:{closest:()=>({dataset:{sunDate:'2026-06-22'}})}});
  assert.equal(dom.get('sunDate').value,'2026-06-22');
  assert(dom.get('sunCalendar').innerHTML.includes('2026-06-21'));
  dom.doc.documentElement.lang='bn';dom.mutation();
  assert.equal(dom.get('sunStatus').textContent,S.bn.preview);
  assert.match(dom.get('sunRise').textContent,/[০-৯]/);
  assert.equal(dom.get('sunPhoto').attrs.alt,S.bn.imageAlt);
  dom.get('sunLive').listeners.click();
  assert.equal(dom.get('sunStatus').textContent,S.bn.live);
  assert.equal(dom.get('sunDate').value,'2026-12-24');
  now=new Date('2026-12-24T18:01:00Z');tracker.refresh();
  assert.equal(dom.get('sunDate').value,'2026-12-25');
  assert(dom.get('sunCalendar').innerHTML.includes('2027-01-23'));
  tracker.dispose();
});
