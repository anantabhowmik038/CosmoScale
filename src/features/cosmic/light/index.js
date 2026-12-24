import { $ } from '../../../shared/dom.js';
import { t,num } from '../../../i18n/index.js';
import { LIGHT_TARGETS,targetsFrom,routeBetween,lightTarget } from '../../../data/cosmic/routes.js';
import { LY_KM,AU_KM } from '../../../data/cosmic/units.js';
import { byId } from '../../../data/solar-system.js';
import { drawPlanet } from '../../planet-renderer/index.js';
import { hash } from '../../../shared/math.js';
import { localized,optionList,formatMeasure } from '../shared.js';
import { lightSeconds,splitTime } from './math.js';
export function formatTravel(seconds){
  if(seconds===0)return formatMeasure(0)+' '+t('timeSec');
  const v=splitTime(seconds);
  if(v.years!==undefined)return formatMeasure(v.years,5)+' '+t('timeYear');
  const entries=[['days','timeDay'],['hours','timeHour'],['minutes','timeMin'],['seconds','timeSec']];
  return entries.filter(([k])=>v[k]>0).map(([k,key])=>formatMeasure(v[k],4)+' '+t(key)).join(' ');
}
function drawEndpoint(canvas,id){
  const ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height,x=w/2,y=h/2,r=Math.min(w,h)*.32;
  ctx.clearRect(0,0,w,h);
  const body=byId(id);
  if(body){drawPlanet(ctx,body,x,y,body.id==='saturn'?r*.68:r);return}
  if(id==='moon'||id==='proxima'){
    const g=ctx.createRadialGradient(x-r*.28,y-r*.3,1,x,y,r);
    g.addColorStop(0,id==='moon'?'#e4e5e8':'#fff4cc');g.addColorStop(1,id==='moon'?'#707987':'#b73621');
    ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();return;
  }
  for(let i=0;i<450;i++){
    const f=hash(i,3,5),a=i*2.39996+f*3;
    ctx.fillStyle=i%6===0?'#ffdaa8':'#a5caff';
    ctx.globalAlpha=.2+hash(i,4,5)*.65;
    ctx.fillRect(x+Math.cos(a)*f*r*1.4,y+Math.sin(a)*f*r*.53,1.4,1.4);
  }ctx.globalAlpha=1;
}
export function createLightTravel(){
  let from='sun',to='earth',p=0,running=false,last=null,frame=0,speed=1;
  const route=()=>routeBetween(from,to);
  function stop(){running=false;last=null;if(frame)cancelAnimationFrame(frame);frame=0;}
  function update(){
    const s=lightSeconds(route().km);
    $('#lightTime').textContent=formatTravel(s);
    $('#lightElapsed').textContent=formatTravel(s*p);
    $('#lightProgress').value=Math.round(p*1000);
    $('#lightPercent').textContent=num(Math.floor(p*100))+'%';
    $('#lightProgress').setAttribute('aria-label',t('simulationProgress'));
    $('#lightProgress').setAttribute('aria-valuetext',$('#lightPercent').textContent);
    $('#lightBeam').style.width=(p*100)+'%';$('#lightPhoton').style.left=(p*100)+'%';
    $('#lightPlay').textContent=t(running?'pause':p===1?'replay':p>0?'resume':'start');
    $('#lightStatus').textContent=t(p===1?'lightArrived':running?'lightTravelling':p>0?'lightPaused':'lightReady');
  }
  function loop(ts){
    if(!running)return;frame=0;if(last!==null)p=Math.min(1,p+(ts-last)*speed/8000);last=ts;
    if(p===1)stop();update();if(running)frame=requestAnimationFrame(loop);
  }
  function start(){if(running)return;if(p===1)p=0;running=true;last=null;update();frame=requestAnimationFrame(loop);}
  function seek(v){stop();p=Math.max(0,Math.min(1,v));update();}
  function render(){
    const available=targetsFrom(from);
    if(!available.some(x=>x.id===to))to=available[0].id;
    $('#lightFrom').innerHTML=optionList(LIGHT_TARGETS);$('#lightFrom').value=from;
    $('#lightTo').innerHTML=optionList(available);$('#lightTo').value=to;
    $('#lightFromName').textContent=localized(lightTarget(from));$('#lightToName').textContent=localized(lightTarget(to));
    drawEndpoint($('#lightFromArt'),from);drawEndpoint($('#lightToArt'),to);
    const r=route();
    $('#lightDistance').textContent=formatMeasure(r.km,6)+' km';
    $('#lightDistanceAlt').textContent=formatMeasure(r.km>LY_KM?r.km/LY_KM:r.km/AU_KM,5)+(r.km>LY_KM?' ly':' AU');
    $('#lightSource').href=r.source;$('#lightBasis').textContent=t(r.kind==='mean'?'lightMean':'lightEstimate');
    update();
  }
  function select(a,b){if(!routeBetween(a,b))throw new RangeError('Unknown route');stop();p=0;from=a;to=b;render();}
  $('#lightFrom').addEventListener('change',e=>{const a=e.target.value;select(a,targetsFrom(a).some(x=>x.id===to)?to:targetsFrom(a)[0].id)});
  $('#lightTo').addEventListener('change',e=>select(from,e.target.value));
  $('#lightSwap').addEventListener('click',()=>select(to,from));
  $('#lightPlay').addEventListener('click',()=>{if(running){stop();update()}else start()});
  $('#lightReset').addEventListener('click',()=>seek(0));
  $('#lightProgress').addEventListener('input',e=>seek(Number(e.target.value)/1000));
  $('#lightSpeed').addEventListener('change',e=>{speed=Number(e.target.value)});
  render();
  return {render,select,seek,start,stop,getState:()=>({from,to,p,running,speed})};
}
