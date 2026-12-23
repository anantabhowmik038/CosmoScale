import { dateKey,timeKey,localDate,localDateTime,lunarDetails,calendarFrom } from './astronomy.js';
import { drawMoon } from './renderer.js';
import { M } from './i18n.js';
import { LOCATIONS,TIME_ZONE } from '../../data/moon/locations.js';
import { PHASES } from '../../data/moon/phases.js';
const $=id=>document.getElementById(id);
export function createMoonTracker({clock=()=>new Date(),schedule=true}={}){
  let selected=null,selectedTime=null,city=LOCATIONS[0],calendarKey=null,calendarTime=null,calendar=[],lastPhase=null;
  const dateInput=$('moonDate'),timeInput=$('moonTime'),locationInput=$('moonLocation'),canvas=$('moonCanvas');
  const locale=()=>document.documentElement.lang==='bn'?'bn':'en';
  const tr=(k)=>M[locale()][k];
  const fmt=(n,d=0)=>new Intl.NumberFormat(locale()==='bn'?'bn-BD':'en-US',{maximumFractionDigits:d}).format(n);
  const illumination = fraction => {
    const percent = fraction * 100;
    if (percent >= 99.95 && percent < 100) return '>' + fmt(99.9, 1) + '%';
    if (percent > 0 && percent < 0.05) return '<' + fmt(0.1, 1) + '%';
    return fmt(percent, 1) + '%';
  };
  // Keep displayed times in a consistent 12-hour format with explicit AM/PM.
  // Native date/time selection and astronomy calculations still use 24-hour values.
  const dt=(date,opts)=>new Intl.DateTimeFormat(locale()==='bn'?'bn-BD':'en-GB',{timeZone:TIME_ZONE,...opts})
    .formatToParts(date).map(part=>part.type==='dayPeriod'?part.value.toUpperCase():part.value).join('');
  const time=date=>date?dt(date,{hour:'numeric',minute:'2-digit',hour12:true}):tr('none');
  const texture=typeof Image==='function'?new Image():null;
  if(texture){texture.onload=()=>{if(lastPhase)drawMoon(canvas,lastPhase,texture)};texture.src=new URL('../../data/moon/lunar-surface.jpg',import.meta.url).href;}
  function render(){
    const now=clock(), date=selected?localDateTime(selected,selectedTime):now;
    if(!date)return;
    const key=dateKey(date);
    document.querySelectorAll('[data-m]').forEach(el=>{el.textContent=tr(el.dataset.m)});
    const lang=locale();
    locationInput.innerHTML=LOCATIONS.map(c=>'<option value="'+c.id+'">'+c[lang]+'</option>').join('');
    locationInput.value=city.id;
    dateInput.value=key;timeInput.value=timeKey(date);
    const phase=lunarDetails(date,city);lastPhase=phase;
    $('moonStatus').textContent=selected?tr('preview'):tr('now');
    $('moonStatus').classList.toggle('is-preview',!!selected);
    $('moonWhen').textContent=dt(date,{dateStyle:'full',timeStyle:'short',hour12:true});
    $('moonPhase').textContent=PHASES[phase.index][lang];
    $('moonDescription').textContent=PHASES[phase.index][lang==='bn'?'descBn':'descEn'];
    $('moonCycleAngle').textContent = new Intl.NumberFormat(lang === 'bn' ? 'bn-BD' : 'en-US', {
      minimumFractionDigits: 2, maximumFractionDigits: 2
    }).format(phase.angle) + '°';
    if (phase.index === 4) {
      $('moonTrend').textContent = tr('fullTrend');
    } else if (phase.index === 0) {
      $('moonTrend').textContent = tr('newTrend');
    } else {
      $('moonTrend').textContent = phase.waxing ? tr('waxing') : tr('waning');
    }
    $('moonIllum').textContent=illumination(phase.fraction);
    $('moonDistance').textContent=fmt(phase.distance)+' '+tr('km');
    $('moonAge').textContent=(phase.age===null?'—':fmt(phase.age,1)+' '+tr('days'));
    $('moonRise').textContent=time(phase.rise);$('moonSet').textContent=time(phase.set);
    $('moonIllumBar').style.width=(100*phase.fraction)+'%';
    canvas.setAttribute('aria-label',PHASES[phase.index][lang]+' · '+illumination(phase.fraction)+' '+tr('illum'));
    drawMoon(canvas,phase,texture);
    $('moonUpcoming').innerHTML=phase.quarters.map(p=>'<div class="moon-event"><span>'+PHASES[p.index][lang]+'</span><strong>'+dt(p.date,{day:'numeric',month:'short',hour:'numeric',minute:'2-digit',hour12:true})+'</strong></div>').join('');
    // Keep the calendar anchored when a day is selected. Each daily snapshot
    // uses the displayed Bangladesh time, whether live or manually chosen.
    const snapshotTime=timeKey(date);
    if(!calendarKey||calendarTime!==snapshotTime){
      calendarKey=calendarKey||key;calendarTime=snapshotTime;
      calendar=calendarFrom(calendarKey,30,calendarTime);
    }
    $('moonCalendarTime').textContent=tr('calendarTime')+' '+time(localDateTime(calendarKey,calendarTime));
    $('moonCalendar').innerHTML=calendar.map((p,i)=>'<button type="button" class="moon-day'+(p.key===key?' selected':'')+'" data-date="'+p.key+'" aria-pressed="'+(p.key===key)+'" aria-label="'+dt(p.date,{dateStyle:'full',timeStyle:'short',hour12:true})+' · '+PHASES[p.index][lang]+' · '+illumination(p.fraction).replace('<', '&lt;')+'"><time datetime="'+p.key+'">'+dt(p.date,{day:'numeric',month:'short'})+'</time><canvas width="60" height="60" aria-hidden="true" id="moonDay'+i+'"></canvas><small>'+illumination(p.fraction).replace('<', '&lt;')+'</small></button>').join('');
    calendar.forEach((p,i)=>drawMoon($('moonDay'+i),p));
  }
  function selectPreview(key,at,resetCalendar=false){
    if(!localDate(key)){dateInput.setCustomValidity?.(tr('error'));dateInput.reportValidity?.();return;}
    dateInput.setCustomValidity?.('');
    if(!localDateTime(key,at)){timeInput.setCustomValidity?.(tr('timeError'));timeInput.reportValidity?.();return;}
    timeInput.setCustomValidity?.('');
    selected=key;selectedTime=at;
    if(resetCalendar)calendarKey=null;
    render();
  }
  dateInput.addEventListener('change',()=>selectPreview(dateInput.value,timeInput.value,true));
  timeInput.addEventListener('change',()=>selectPreview(dateInput.value,timeInput.value));
  locationInput.addEventListener('change',()=>{city=LOCATIONS.find(c=>c.id===locationInput.value)||LOCATIONS[0];render()});
  $('moonLive').addEventListener('click',()=>{
    selected=null;selectedTime=null;calendarKey=null;
    dateInput.setCustomValidity?.('');timeInput.setCustomValidity?.('');render();
  });
  $('moonCalendar').addEventListener('click',e=>{
    const b=e.target.closest('[data-date]');
    if(b&&localDate(b.dataset.date))selectPreview(b.dataset.date,calendarTime||timeKey(clock()));
  });
  const observer=new MutationObserver(render);observer.observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  const refresh=()=>{if(!selected){if(calendarKey!==dateKey(clock()))calendarKey=null;render();}};
  let timer=null;
  if(schedule){timer=setInterval(refresh,60000);timer?.unref?.();}
  render();
  return {render,refresh,dispose(){if(timer!==null)clearInterval(timer);observer.disconnect?.()}};
}
