import { dateKey,localDate,TIME_ZONE } from '../../shared/bangladesh-time.js';
import { SUN_LOCATIONS } from '../../data/sun/locations.js';
import { solarDay,solarCalendar,upcomingSunEvent } from './astronomy.js';
import { S } from './i18n.js';

const $ = id => document.getElementById(id);

export function createSunTracker({clock=()=>new Date(),schedule=true}={}) {
  const dateInput=$('sunDate'),cityInput=$('sunLocation'),calendarBody=$('sunCalendar');
  let selected=null,city=SUN_LOCATIONS[0],anchor=null,cacheKey=null,calendar=[],day=null;
  const locale=()=>document.documentElement.lang==='bn'?'bn':'en';
  const localeTag=()=>locale()==='bn'?'bn-BD':'en-GB';
  const tr=key=>S[locale()][key];
  const number=(n,digits=1)=>new Intl.NumberFormat(localeTag(),{minimumIntegerDigits:digits,useGrouping:false}).format(n);
  const dateText=(date,opts)=>new Intl.DateTimeFormat(localeTag(),{timeZone:TIME_ZONE,...opts})
    .formatToParts(date).map(p=>p.type==='dayPeriod'?p.value.toUpperCase():p.value).join('');
  const time=date=>date?dateText(new Date(Math.round(+date/60000)*60000),{hour:'numeric',minute:'2-digit',hour12:true}):'—';
  const duration=ms=>{
    if(!Number.isFinite(ms))return '—';
    const minutes=Math.round(ms/60000);
    return number(Math.floor(minutes/60))+' '+tr('h')+' '+number(minutes%60)+' '+tr('min');
  };
  const countdown=ms=>{
    const seconds=Math.max(0,Math.ceil(ms/1000));
    return [Math.floor(seconds/3600),Math.floor(seconds%3600/60),seconds%60].map(n=>number(n,2)).join(':');
  };
  function updateCountdown(now) {
    if(selected){
      $('sunNextLabel').textContent=tr('countdownPreview');
      $('sunCountdown').textContent='—';
      return;
    }
    const event=upcomingSunEvent(day,now);
    $('sunNextLabel').textContent=tr(event?.kind==='rise'?'nextRise':event?.kind==='set'?'nextSet':'countdownNone');
    $('sunCountdown').textContent=event?countdown(+event.date-+now):'—';
  }
  function render() {
    const now=clock(),key=selected||dateKey(now);
    if(!localDate(key))return;
    document.querySelectorAll('[data-s]').forEach(el=>{el.textContent=tr(el.dataset.s);});
    const lang=locale();
    $('sunPhoto').setAttribute('alt',tr('imageAlt'));
    dateInput.value=key;
    cityInput.innerHTML=SUN_LOCATIONS.map(c=>'<option value="'+c.id+'">'+c[lang]+'</option>').join('');
    cityInput.value=city.id;
    $('sunStatus').textContent=tr(selected?'preview':'live');
    $('sunStatus').classList.toggle('is-preview',!!selected);
    $('sunWhen').textContent=dateText(localDate(key),{dateStyle:'full'});
    if(!anchor||!selected)anchor=key;
    const signature=anchor+'|'+city.id;
    if(cacheKey!==signature){
      calendar=solarCalendar(anchor,city);
      cacheKey=signature;
    }
    day=calendar.find(row=>row.key===key)||solarDay(key,city);
    $('sunRise').textContent=time(day?.rise);
    $('sunSet').textContent=time(day?.set);
    $('sunNoon').textContent=time(day?.noon);
    $('sunDaylight').textContent=duration(day?.daylight);
    $('sunNight').textContent=duration(day?.night);
    calendarBody.innerHTML=calendar.map(row=>'<tr'+(row.key===key?' class="selected"':'')+'><td><button type="button" data-sun-date="'+row.key+'" aria-pressed="'+(row.key===key)+'">'+dateText(row.date,{weekday:'short',day:'numeric',month:'short'})+'</button></td><td>'+time(row.rise)+'</td><td>'+time(row.noon)+'</td><td>'+time(row.set)+'</td><td>'+duration(row.daylight)+'</td></tr>').join('');
    updateCountdown(now);
  }
  function selectDate(key,reset) {
    if(!localDate(key)){
      dateInput.setCustomValidity?.(tr('error'));dateInput.reportValidity?.();
      return;
    }
    dateInput.setCustomValidity?.('');
    selected=key;
    if(reset)anchor=null;
    render();
  }
  dateInput.addEventListener('change',()=>selectDate(dateInput.value,true));
  cityInput.addEventListener('change',()=>{
    city=SUN_LOCATIONS.find(c=>c.id===cityInput.value)||SUN_LOCATIONS[0];render();
  });
  $('sunLive').addEventListener('click',()=>{
    selected=null;anchor=null;dateInput.setCustomValidity?.('');render();
  });
  calendarBody.addEventListener('click',e=>{
    const button=e.target.closest('[data-sun-date]');
    if(button)selectDate(button.dataset.sunDate,false);
  });
  const observer=new MutationObserver(render);
  observer.observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  function refresh(){
    if(selected)return;
    const now=clock();
    if(!day||day.key!==dateKey(now))render();
    else updateCountdown(now);
  }
  let timer=null;
  if(schedule){timer=setInterval(refresh,1000);timer?.unref?.();}
  render();
  return {render,refresh,dispose(){if(timer!==null)clearInterval(timer);observer.disconnect?.();}};
}
