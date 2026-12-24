import { AU_KM, LY_KM } from './units.js';
export const PLANET_DISTANCE_SOURCE='https://nssdc.gsfc.nasa.gov/planetary/factsheet/';
export const MOON_DISTANCE_SOURCE='https://science.nasa.gov/moon/by-the-numbers/';
export const DEEP_DISTANCE_SOURCE='https://science.nasa.gov/mission/voyager/voyager-1/voyager-1-what-is-a-light-day/';
export const LIGHT_TARGETS=[
  {id:'sun',en:'Sun',bn:'সূর্য'}, {id:'mercury',en:'Mercury',bn:'বুধ'},
  {id:'venus',en:'Venus',bn:'শুক্র'}, {id:'earth',en:'Earth',bn:'পৃথিবী'},
  {id:'mars',en:'Mars',bn:'মঙ্গল'}, {id:'jupiter',en:'Jupiter',bn:'বৃহস্পতি'},
  {id:'saturn',en:'Saturn',bn:'শনি'}, {id:'uranus',en:'Uranus',bn:'ইউরেনাস'},
  {id:'neptune',en:'Neptune',bn:'নেপচুন'}, {id:'moon',en:'Moon',bn:'চাঁদ'},
  {id:'proxima',en:'Proxima Centauri',bn:'প্রক্সিমা সেন্টরি'},
  {id:'andromeda',en:'Andromeda',bn:'অ্যান্ড্রোমেডা'}
];
const distances=[['mercury',57.9e6],['venus',108.2e6],['earth',AU_KM],['mars',228e6],
  ['jupiter',778.5e6],['saturn',1432e6],['uranus',2867e6],['neptune',4515e6]];
export const LIGHT_ROUTES=[
  ...distances.map(([to,km])=>({from:'sun',to,km,kind:'mean',source:PLANET_DISTANCE_SOURCE})),
  {from:'earth',to:'moon',km:384400,kind:'mean',source:MOON_DISTANCE_SOURCE},
  {from:'earth',to:'proxima',km:4.24*LY_KM,kind:'estimate',source:DEEP_DISTANCE_SOURCE},
  {from:'earth',to:'andromeda',km:2.5e6*LY_KM,kind:'estimate',source:DEEP_DISTANCE_SOURCE}
];
export const routeBetween=(a,b)=>LIGHT_ROUTES.find(r=>(r.from===a&&r.to===b)||(r.to===a&&r.from===b));
export const targetsFrom=id=>LIGHT_TARGETS.filter(t=>routeBetween(id,t.id));
export const lightTarget=id=>LIGHT_TARGETS.find(t=>t.id===id);
