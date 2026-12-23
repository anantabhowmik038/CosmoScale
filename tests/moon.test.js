import test from 'node:test';
import assert from 'node:assert/strict';
import { dateKey,timeKey,localDate,localDateTime,phaseAt,lunarDetails,calendarFrom,phaseIndex } from '../src/features/moon-tracker/astronomy.js';
import { LOCATIONS } from '../src/data/moon/locations.js';
import { PHASES } from '../src/data/moon/phases.js';
import { createMoonTracker } from '../src/features/moon-tracker/index.js';
import { installMockDOM } from './mock-dom.js';

test('Moon ephemeris agrees with 12 published USNO primary events',()=>{
  // https://aa.usno.navy.mil/calculated/moon/phases?year=2026
  const known=[
    ['2026-12-09T00:52:00Z',0],['2026-12-17T05:42:00Z',2],
    ['2026-12-24T01:28:00Z',4],['2026-12-30T18:59:00Z',6]
  ];
  const batches=[
    ['2026-12-08T00:00:00Z',known],
    ['2027-01-06T00:00:00Z',[['2027-01-07T20:24:00Z',0],['2027-01-15T20:34:00Z',2],['2027-01-22T12:17:00Z',4],['2027-01-29T10:55:00Z',6]]],
    ['2027-02-05T00:00:00Z',[['2027-02-06T15:56:00Z',0],['2027-02-14T07:58:00Z',2],['2027-02-20T23:23:00Z',4],['2027-02-28T05:16:00Z',6]]]
  ];
  for(const [start,events] of batches){
    const q=lunarDetails(new Date(start),LOCATIONS[0]).quarters;
    q.forEach((p,i)=>{assert.equal(p.index,events[i][1]);assert(Math.abs(p.date-new Date(events[i][0]))<180000)});
  }
  assert(phaseAt(new Date(known[0][0])).fraction<0.005);
  assert(phaseAt(new Date(known[2][0])).fraction>0.99);
  assert(Math.abs(phaseAt(new Date(known[1][0])).fraction-.5)<.015);
});
test('Phase boundaries, 30-day rollover, city rise/set and valid dates',()=>{
  assert.deepEqual([0,45,90,135,180,225,270,315,359].map(phaseIndex),[0,1,2,3,4,5,6,7,0]);
  assert.equal(dateKey(new Date('2026-12-23T18:00:00Z')),'2026-12-24');
  assert.equal(localDate('2026-02-30'),null);assert.equal(localDate('2040-02-29')?.toISOString(),'2040-02-29T06:00:00.000Z');
  assert.equal(localDate('1999-04-01'),null);
  const c=calendarFrom('2026-12-24');assert.equal(c.length,30);assert.equal(c[0].key,'2026-12-24');assert.equal(c.at(-1).key,'2027-01-22');
  c.forEach(p=>{assert(p.fraction>=0&&p.fraction<=1);assert(p.distance>340000&&p.distance<415000)});
  assert(PHASES.every(p=>p.en&&p.bn&&p.descEn&&p.descBn));
  const [a,b]=LOCATIONS.slice(0,2).map(l=>lunarDetails(localDate('2026-12-24'),l));
  assert.equal(a.fraction,b.fraction);assert.notEqual(+a.rise,+b.rise);
  assert.equal(dateKey(a.rise),'2026-12-24');assert.equal(dateKey(a.set),'2026-12-24');
  // USNO one-day data, Dhaka city center, Bangladesh standard time.
  assert(Math.abs(a.rise-new Date('2026-12-24T17:35:00+06:00'))<60000);
  assert(Math.abs(a.set-new Date('2026-12-24T06:48:00+06:00'))<60000);
  assert.equal(Math.round(a.fraction*100),100);
});
test('Moon tracker changes historical date, language, city and returns to live',()=>{
  const dom=installMockDOM();
  const tracker=createMoonTracker({clock:()=>new Date('2026-12-24T02:00:00Z'),schedule:false});
  assert.equal(dom.get('moonDate').value,'2026-12-24');
  assert.equal(dom.get('moonPhase').textContent,'Full Moon');
  assert(dom.get('moonCalendar').innerHTML.includes('2027-01-22'));
  dom.get('moonDate').value='2026-12-09';dom.get('moonDate').listeners.change();
  assert.equal(dom.get('moonPhase').textContent,'New Moon');
  assert.equal(dom.get('moonStatus').textContent,'Date & time preview');
  dom.doc.documentElement.lang='bn';dom.mutation();
  assert.equal(dom.get('moonPhase').textContent,'অমাবস্যা');
  dom.get('moonLocation').value='chattogram';dom.get('moonLocation').listeners.change();
  assert.equal(dom.get('moonLocation').value,'chattogram');
  dom.get('moonLive').listeners.click();assert.equal(dom.get('moonPhase').textContent,'পূর্ণিমা');
  assert.equal(dom.get('moonDate').value,'2026-12-24');tracker.dispose();
});

test('Time previews use the exact selected Bangladesh minute, including midnight',()=>{
  assert.equal(localDateTime('2026-12-25','20:30').toISOString(),'2026-12-25T14:30:00.000Z');
  assert.equal(localDateTime('2026-12-25','00:00').toISOString(),'2026-12-24T18:00:00.000Z');
  assert.equal(timeKey(new Date('2026-12-24T18:00:00Z')),'00:00');
  for(const t of ['24:00','12:60','8:00',''])assert.equal(localDateTime('2026-12-25',t),null);
  assert.equal(localDateTime('2026-02-30','20:30'),null);
  const snapshots=calendarFrom('2026-12-25',30,'20:30');
  assert.equal(snapshots.length,30);assert.equal(snapshots.at(-1).key,'2027-01-23');
  assert(snapshots.every(p=>timeKey(p.date)==='20:30'));
  const morning=lunarDetails(localDateTime('2026-12-25','06:00'),LOCATIONS[0]);
  const evening=lunarDetails(localDateTime('2026-12-25','20:30'),LOCATIONS[0]);
  assert.notEqual(morning.fraction,evening.fraction);
  assert.notEqual(morning.distance,evening.distance);
  assert.equal(+morning.rise,+evening.rise);assert.equal(+morning.set,+evening.set);
});

test('Custom time and calendar stay in sync; live updates resume after reset',()=>{
  const dom=installMockDOM();
  let now=new Date('2026-12-24T02:15:00Z');
  const tracker=createMoonTracker({clock:()=>now,schedule:false});
  assert.equal(dom.get('moonTime').value,'08:15');
  assert.match(dom.get('moonWhen').textContent,/08:15\s+AM/);
  assert.match(dom.get('moonCalendarTime').textContent,/8:15/);
  dom.get('moonTime').value='06:45';dom.get('moonTime').listeners.change();
  assert.equal(dom.get('moonStatus').textContent,'Date & time preview');
  assert.equal(dom.get('moonDate').value,'2026-12-24');
  assert.match(dom.get('moonWhen').textContent,/06:45\s+AM/);
  dom.get('moonDate').value='2026-12-25';dom.get('moonDate').listeners.change();
  assert.equal(dom.get('moonTime').value,'06:45');
  dom.get('moonTime').value='20:30';dom.get('moonTime').listeners.change();
  assert.match(dom.get('moonWhen').textContent,/08:30\s+PM/);
  assert.match(dom.get('moonCalendar').innerHTML,/08:30\s+PM/);
  assert.match(dom.get('moonCalendarTime').textContent,/8:30\s+PM/);
  assert.equal(dom.get('moonIllum').textContent,new Intl.NumberFormat('en-US',{maximumFractionDigits:1}).format(phaseAt(localDateTime('2026-12-25','20:30')).fraction*100)+'%');
  dom.get('moonCalendar').listeners.click({target:{closest:()=>({dataset:{date:'2026-12-26'}})}});
  assert.equal(dom.get('moonDate').value,'2026-12-26');assert.equal(dom.get('moonTime').value,'20:30');
  now=new Date('2026-12-24T02:16:00Z');tracker.refresh();
  assert.equal(dom.get('moonTime').value,'20:30');
  dom.doc.documentElement.lang='bn';dom.mutation();
  assert.equal(dom.get('moonTime').value,'20:30');
  assert.match(dom.get('moonCalendarTime').textContent,/৮:৩০\s+PM/);
  assert.match(dom.get('moonWhen').textContent,/৮:৩০\s+PM/);
  dom.get('moonLive').listeners.click();
  assert.equal(dom.get('moonDate').value,'2026-12-24');assert.equal(dom.get('moonTime').value,'08:16');
  assert.equal(dom.get('moonStatus')['is-preview'],false);
  now=new Date('2026-12-24T18:01:00Z');tracker.refresh();
  assert.equal(dom.get('moonDate').value,'2026-12-25');assert.equal(dom.get('moonTime').value,'00:01');
  assert(dom.get('moonCalendar').innerHTML.includes('2027-01-23'));
  tracker.dispose();
});

test('Moon appearance timestamp distinguishes 2:45 AM/PM, midnight and noon',()=>{
  const dom=installMockDOM();
  const tracker=createMoonTracker({clock:()=>new Date('2026-12-26T20:45:00Z'),schedule:false});
  for(const [input,label] of [['02:45','02:45 AM'],['14:45','02:45 PM'],['00:00','12:00 AM'],['12:00','12:00 PM']]){
    dom.get('moonTime').value=input;dom.get('moonTime').listeners.change();
    assert(dom.get('moonWhen').textContent.replace(/\s+/g,' ').endsWith(label),dom.get('moonWhen').textContent);
  }
  tracker.dispose();
});

test('Moon illumination trend labels match the phase in both languages', () => {
  const dom = installMockDOM();
  const tracker = createMoonTracker({
    clock: () => new Date('2026-12-24T02:00:00Z'),
    schedule: false
  });

  const cases = [
    ['2026-12-09', 'Minimum illumination phase', 'আলোকিত অংশ সর্বনিম্ন পর্যায়ে'],
    ['2026-12-13', 'Waxing', 'আলোকিত অংশ বাড়ছে'],
    ['2026-12-24', 'Maximum illumination phase', 'আলোকিত অংশ সর্বোচ্চ পর্যায়ে'],
    ['2026-12-27', 'Waning', 'আলোকিত অংশ কমছে']
  ];

  for (const [date, en, bn] of cases) {
    dom.get('moonDate').value = date;
    dom.get('moonDate').listeners.change();
    dom.doc.documentElement.lang = 'en';
    dom.mutation();
    assert.equal(dom.get('moonTrend').textContent, en);
    dom.doc.documentElement.lang = 'bn';
    dom.mutation();
    assert.equal(dom.get('moonTrend').textContent, bn);
  }

  tracker.dispose();
});

test('Moon calendar and main panel use identical illumination precision', () => {
  const dom = installMockDOM();
  const tracker = createMoonTracker({
    clock: () => new Date('2027-01-22T22:48:00Z'),
    schedule: false
  });
  assert.equal(dom.get('moonIllum').textContent, '99.7%');
  assert(dom.get('moonCalendar').innerHTML.includes('<small>99.7%</small>'));

  dom.doc.documentElement.lang = 'bn';
  dom.mutation();
  assert.equal(dom.get('moonIllum').textContent, '৯৯.৭%');
  assert(dom.get('moonCalendar').innerHTML.includes('<small>৯৯.৭%</small>'));

  dom.doc.documentElement.lang = 'en';
  dom.mutation();
  dom.get('moonDate').value = '2027-01-22';
  dom.get('moonDate').listeners.change();
  dom.get('moonTime').value = '18:17';
  dom.get('moonTime').listeners.change();
  assert.equal(dom.get('moonIllum').textContent, '>99.9%');
  assert(dom.get('moonCalendar').innerHTML.includes('<small>>99.9%</small>'));
  dom.get('moonDate').value = '2027-02-06';
  dom.get('moonDate').listeners.change();
  dom.get('moonTime').value = '21:56';
  dom.get('moonTime').listeners.change();
  assert.equal(dom.get('moonIllum').textContent, '<0.1%');
  assert(dom.get('moonCalendar').innerHTML.includes('<small>&lt;0.1%</small>'));
  tracker.dispose();
});

test('Lunar cycle angle follows the selected moment and language', () => {
  const dom = installMockDOM();
  const tracker = createMoonTracker({
    clock: () => new Date('2026-12-23T22:56:00Z'),
    schedule: false
  });
  assert.equal(dom.get('moonPhase').textContent, 'Full Moon');
  assert.equal(dom.get('moonCycleAngle').textContent, '178.48°');
  dom.doc.documentElement.lang = 'bn';
  dom.mutation();
  assert.equal(dom.get('moonCycleAngle').textContent, '১৭৮.৪৮°');

  dom.get('moonDate').value = '2027-01-23';
  dom.get('moonDate').listeners.change();
  dom.get('moonTime').value = '04:55';
  dom.get('moonTime').listeners.change();
  assert.equal(dom.get('moonPhase').textContent, 'কৃষ্ণপক্ষের প্রায় পূর্ণ চাঁদ');
  assert.equal(dom.get('moonCycleAngle').textContent, '১৮৬.২৫°');
  dom.get('moonLocation').value = 'chattogram';
  dom.get('moonLocation').listeners.change();
  assert.equal(dom.get('moonCycleAngle').textContent, '১৮৬.২৫°');

  dom.doc.documentElement.lang = 'en';
  dom.mutation();
  assert.equal(dom.get('moonCycleAngle').textContent, '186.25°');
  dom.get('moonLive').listeners.click();
  assert.equal(dom.get('moonCycleAngle').textContent, '178.48°');
  tracker.dispose();
});
