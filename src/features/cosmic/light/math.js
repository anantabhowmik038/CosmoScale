import { LIGHT_KM_S,YEAR_SECONDS } from '../../../data/cosmic/units.js';
import { routeBetween } from '../../../data/cosmic/routes.js';
export function lightSeconds(km){
  if(!Number.isFinite(km)||km<0)throw new RangeError('Invalid distance');
  return km/LIGHT_KM_S;
}
export function routeTime(from,to){
  const r=routeBetween(from,to);
  if(!r)throw new RangeError('Unknown route');
  return lightSeconds(r.km);
}
export function splitTime(s){
  if(s>=YEAR_SECONDS)return {years:s/YEAR_SECONDS};
  if(s<60)return {seconds:s};
  const n=Math.round(s);
  return {days:Math.floor(n/86400),hours:Math.floor(n/3600)%24,minutes:Math.floor(n/60)%60,seconds:n%60};
}
