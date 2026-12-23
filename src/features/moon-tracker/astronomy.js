import { Body, Illumination, MoonPhase, SearchMoonPhase, SearchMoonQuarter, NextMoonQuarter, SearchRiseSet, Observer, KM_PER_AU } from '../../vendor/astronomy-engine/astronomy.js';
import { DAY,dateKey,localDate,localDateTime,timeKey } from '../../shared/bangladesh-time.js';
export { DAY,dateKey,localDate,localDateTime,timeKey } from '../../shared/bangladesh-time.js';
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
