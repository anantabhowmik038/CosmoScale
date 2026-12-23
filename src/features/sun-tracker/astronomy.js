// Solar times are calculated locally; no web service or API key is needed.
import { Body,Observer,SearchRiseSet,SearchHourAngle } from '../../vendor/astronomy-engine/astronomy.js';
import { DAY,dateKey,localDate } from '../../shared/bangladesh-time.js';

export function solarDay(key,city) {
  const start=localDate(key,0);
  if(!start || !city || !Number.isFinite(city.latitude) || !Number.isFinite(city.longitude)) return null;
  const observer=new Observer(city.latitude,city.longitude,0);
  const event=(direction,from=start)=>SearchRiseSet(Body.Sun,observer,direction,from,1)?.date||null;
  const rise=event(+1),set=event(-1);
  const noon=SearchHourAngle(Body.Sun,observer,0,start).time.date;
  if(!rise||!set||dateKey(rise)!==key||dateKey(set)!==key||dateKey(noon)!==key||!(rise<noon&&noon<set))return null;
  const nextRise=event(+1,new Date(+set+1000));
  const daylight=+set-+rise;
  return {key,date:start,rise,set,noon,nextRise,daylight,night:nextRise?+nextRise-+set:null};
}

export function solarCalendar(key,city,days=30) {
  const start=localDate(key,0);
  if(!start)return [];
  const rows=[];
  for(let i=0;i<days;i++){
    const day=solarDay(dateKey(new Date(+start+i*DAY)),city);
    if(day)rows.push(day);
  }
  return rows;
}

export function upcomingSunEvent(day,now) {
  if(!day||!Number.isFinite(+now))return null;
  if(now<day.rise)return {kind:'rise',date:day.rise};
  if(now<day.set)return {kind:'set',date:day.set};
  if(day.nextRise&&now<day.nextRise)return {kind:'rise',date:day.nextRise};
  return null;
}
