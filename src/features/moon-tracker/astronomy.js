import { Body, Illumination, MoonPhase, SearchMoonPhase, SearchMoonQuarter, NextMoonQuarter, SearchRiseSet, Observer, KM_PER_AU } from '../../vendor/astronomy-engine/astronomy.js';
import { TIME_ZONE } from '../../data/moon/locations.js';
export const DAY=86400000;
export function dateKey(date){
  const parts=new Intl.DateTimeFormat('en-CA',{timeZone:TIME_ZONE,year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(date);
  const p=Object.fromEntries(parts.map(x=>[x.type,x.value]));
  return p.year+'-'+p.month+'-'+p.day;
}
// Use the same fixed Bangladesh standard-time grid (UTC+06:00) for all dates.
export function localDate(key,hour=12,minute=0){
  if(!/^\d{4}-\d{2}-\d{2}$/.test(key)||!Number.isInteger(hour)||hour<0||hour>23||!Number.isInteger(minute)||minute<0||minute>59)return null;
  const d=new Date(key+'T'+String(hour).padStart(2,'0')+':'+String(minute).padStart(2,'0')+':00+06:00');
  return Number.isFinite(d.getTime())&&d.getTime()>=Date.parse('2000-01-01T00:00:00+06:00')&&d.getTime()<=Date.parse('2100-12-31T23:59:59+06:00')&&dateKey(d)===key?d:null;
}
// HTML time inputs use a locale-independent HH:mm value.
export function timeKey(date){
  const parts=new Intl.DateTimeFormat('en-GB',{timeZone:TIME_ZONE,hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(date);
  const p=Object.fromEntries(parts.map(x=>[x.type,x.value]));
  return p.hour+':'+p.minute;
}
export function localDateTime(key,at){
  if(!/^\d{2}:\d{2}$/.test(at))return null;
  const [hour,minute]=at.split(':').map(Number);
  return localDate(key,hour,minute);
}
export function phaseIndex(angle){
  const a=(angle%360+360)%360;
  if(a<=6||a>=354)return 0;
  if(a<84)return 1;
  if(a<=96)return 2;
  if(a<174)return 3;
  if(a<=186)return 4;
  if(a<264)return 5;
  if(a<=276)return 6;
  return 7;
}
export function phaseAt(date){
  const angle=MoonPhase(date), info=Illumination(Body.Moon,date);
  return {angle,index:phaseIndex(angle),fraction:Math.max(0,Math.min(1,info.phase_fraction)),waxing:angle<180,distance:info.geo_dist*KM_PER_AU};
}
export function lunarDetails(date,location){
  const phase=phaseAt(date);
  const last=SearchMoonPhase(0,date,-35);
  const start=localDate(dateKey(date),0);
  const observer=new Observer(location.latitude,location.longitude,0);
  const event=direction=>SearchRiseSet(Body.Moon,observer,direction,start,1)?.date||null;
  const quarters=[];
  let next=SearchMoonQuarter(date);
  for(let i=0;i<4;i++){quarters.push({index:next.quarter*2,date:next.time.date});if(i<3)next=NextMoonQuarter(next);}
  return {...phase,age:last?(date-last.date)/DAY:null,rise:event(+1),set:event(-1),quarters};
}
export function calendarFrom(key,days=30,at="12:00"){
  const start=localDateTime(key,at);if(!start)return [];
  return Array.from({length:days},(_,i)=>{
    const date=new Date(start.getTime()+i*DAY);
    const key=dateKey(date);return {date,key,...phaseAt(date)};
  }).filter(p=>localDate(p.key));
}
