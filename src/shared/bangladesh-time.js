// Shared Bangladesh calendar helpers (fixed UTC+06:00).
export const TIME_ZONE='Etc/GMT-6';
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
