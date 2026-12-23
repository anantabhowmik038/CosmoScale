import { BODIES, byId } from '../../data/solar-system.js';
import { $, reducedMotion } from '../../shared/dom.js';
import { clamp, hash } from '../../shared/math.js';
import { lang, t, name, num, ratioText } from '../../i18n/index.js';
import { rings, drawPlanet, thumb } from '../planet-renderer/index.js';
import { sizeLayout, volumeRadius } from './layout.js';
import { compareBodies } from './math.js';
import { diameterMeasurement, drawDiameterRuler } from './measurement.js';

export function createComparison() {
let a='earth', b='jupiter', mode='volume', p=0, running=false, speed=1, last=null, frame=0;
const reduced = reducedMotion();
const pair = () => compareBodies(byId(a), byId(b));
let width=0,height=0,dpr=1,canvas=$('#scene'),ctx=canvas.getContext('2d'),points=[],count=0,stars=[],pointRadius=.08;
function buildPoints(){const {vr}=pair();count=Math.max(1,Math.min(270,Math.round(vr)));points=[];pointRadius=Math.min(.87,.78/Math.cbrt(count));let limit=1-pointRadius*.9;
 if(count===1){points=[{x:0,y:0,z:0}];return}
 // A deterministic, bottom-to-top set of 3D sample positions filling the illustrative container.
 const n=count; for(let i=0;i<n;i++){let u=(i+.5)/n,yy=2*u-1;let radius=Math.sqrt(Math.max(0,1-yy*yy));let theta=i*2.399963229728653;let rr=Math.sqrt(hash(i,4,6))*radius;points.push({x:Math.cos(theta)*rr*limit,y:yy*limit,z:Math.sin(theta)*rr*limit})}
}
function resize(){const rect=canvas.getBoundingClientRect();width=Math.max(1,rect.width);height=Math.max(1,rect.height);dpr=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);stars=Array.from({length:Math.round(width*height/2300)},(_,i)=>({x:hash(i,31,7)*width,y:hash(i,7,31)*height,r:.35+hash(i,8,10)*1.1,a:.2+hash(i,4,39)*.7}));draw()}
function background(){ctx.fillStyle='#060a14';ctx.fillRect(0,0,width,height);let g=ctx.createRadialGradient(width*.51,height*.57,10,width*.51,height*.57,Math.max(width,height)*.66);g.addColorStop(0,'#183154');g.addColorStop(.36,'#0d182c');g.addColorStop(1,'#050810');ctx.fillStyle=g;ctx.fillRect(0,0,width,height);for(const star of stars){ctx.globalAlpha=star.a;ctx.fillStyle='#c6dcff';ctx.beginPath();ctx.arc(star.x,star.y,star.r,0,Math.PI*2);ctx.fill()}ctx.globalAlpha=1}
function sphereOutline(x,y,r,body){ctx.save();ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.clip();ctx.globalAlpha=.16;drawPlanet(ctx,body,x,y,r,false,false);ctx.globalAlpha=1;let g=ctx.createRadialGradient(x-r*.2,y-r*.36,0,x,y,r);g.addColorStop(0,'#c5ddff00');g.addColorStop(.7,'#a6c4ff04');g.addColorStop(1,'#bbdcff43');ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);ctx.strokeStyle='#a5c5ed20';ctx.lineWidth=.8;for(let i=-2;i<=2;i++){ctx.beginPath();ctx.ellipse(x,y+i*r*.30,r*Math.sqrt(1-(i*.30)**2),r*.13,0,0,Math.PI*2);ctx.stroke()}ctx.restore();ctx.strokeStyle=body.color+'bb';ctx.lineWidth=1.7;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.stroke()}
function drawVolume(){const {big,small,vr}=pair(),x=width*.5,y=height*.55,r=volumeRadius(width,height,big);if(big.id==='saturn'){ctx.globalAlpha=.52;rings(ctx,x,y,r);ctx.globalAlpha=1}
 sphereOutline(x,y,r,big);const particle=Math.max(2,r*pointRadius),shown=clamp(p,0,1)*count,settled=[];
 for(let i=0;i<count;i++){if(i>Math.floor(shown)&&p<1)break;let q=points[i];let pr=particle*(1+q.z*.17),tx=x+q.x*r,ty=y-q.y*r;let local=clamp(shown-i,0,1),fall=1-(1-local)**2.4;if(local<=0)continue;let startY=y-r-20,dy=ty+(startY-ty)*(1-fall);if(local>.82&&local<1)dy+=Math.sin((local-.82)/.18*Math.PI)*(-3);settled.push({x:tx,y:dy,r:pr,z:q.z})}
 settled.sort((a,b)=>a.z-b.z);
 ctx.save();ctx.beginPath();ctx.arc(x,y,r-.5,0,Math.PI*2);ctx.clip();for(let q of settled){ctx.globalAlpha=.70+(q.z+1)*.15;drawPlanet(ctx,small,q.x,q.y,q.r,false,false)}ctx.restore();ctx.globalAlpha=1;
 // A sample drops from the top just before it enters the illustrative volume.
 if(running&&p<.995&&count>1){let k=clamp(shown-Math.floor(shown),0,1);let dr=Math.max(3,Math.min(particle,r*.14));drawPlanet(ctx,small,x+(Math.sin(Math.floor(shown)*2.4)*r*.22),y-r-14+k*25,dr,false,false)}
 ctx.save();ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.clip();let glass=ctx.createLinearGradient(x-r,y-r,x+r,y+r);glass.addColorStop(0,'#c9ecff22');glass.addColorStop(.40,'#749acc00');glass.addColorStop(.8,'#080d1e00');glass.addColorStop(1,'#c6e2ff28');ctx.fillStyle=glass;ctx.fillRect(x-r,y-r,2*r,2*r);ctx.restore();
 ctx.strokeStyle=big.color+'c0';ctx.lineWidth=1.3;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.stroke();if(big.id==='saturn'){ctx.globalAlpha=.55;rings(ctx,x,y,r,true);ctx.globalAlpha=1}
 // At the initial state, identify the small body as a separate reference sphere.
 if(p===0){const sr=Math.min(r*.16,Math.max(8,r/(vr**(1/3))));drawPlanet(ctx,small,x-r*.85,y-r*.83,sr,false,true);ctx.strokeStyle='#a9c2f577';ctx.setLineDash([3,4]);ctx.beginPath();ctx.moveTo(x-r*.85,y-r*.83+sr+3);ctx.quadraticCurveTo(x-r*.64,y-r*.62,x-r*.44,y-r*.50);ctx.stroke();ctx.setLineDash([])}
}
function drawSize(){
  const {x:a,y:b}=pair(),{cy,diam,r1,r2,x1,x2}=sizeLayout(width,height,a,b);
  const measurement=diameterMeasurement(r1,r2,p),active=running||p>0;
  $('#canvasNote').textContent=Math.min(r1,r2)<3?t('zoom'):t('scaleNote');
  for(const [body,x,r] of [[a,x1,r1],[b,x2,r2]]){
    drawPlanet(ctx,body,x,cy,r,true);
    if(r<3){
      ctx.strokeStyle='#b0c8fb';ctx.lineWidth=1;ctx.beginPath();ctx.arc(x,cy,7,0,Math.PI*2);ctx.stroke();
      drawPlanet(ctx,body,x,cy,r,false,false);
    }
    drawDiameterRuler(ctx,x,cy+r+9,r,measurement,active);
  }
  ctx.strokeStyle='#54709a44';ctx.lineWidth=1;ctx.beginPath();
  ctx.moveTo(width*.07,cy+diam/2+17);ctx.lineTo(width*.93,cy+diam/2+17);ctx.stroke();
}
function draw(){if(!width||!height)return;background();mode==='volume'?drawVolume():drawSize()}
function stop(){
  running=false;last=null;
  if(frame)cancelAnimationFrame(frame);
  frame=0;
}
function loop(ts){
  if(!running)return;
  frame=0;
  if(last!==null)p=clamp(p+(ts-last)/8000*speed,0,1);
  last=ts;
  if(p>=1)stop();
  updateProgress();draw();
  if(running)frame=requestAnimationFrame(loop);
}
function start(){
  if(running)return;
  if(p>=1)p=0;
  running=true;last=null;updateProgress();draw();
  frame=requestAnimationFrame(loop);
}
function updateProgress(){
  const {vr,small,dr}=pair();
  const sizeMode=mode==='size',active=running||p>0;
  $('#progress').value=Math.round(p*1000);
  const percent=num(Math.round(p*100))+'%';
  $('#pct').textContent=percent;
  $('#progress').setAttribute('aria-valuetext',percent);
  $('#counter').textContent=sizeMode?ratioText(dr)+'×':num(vr*p,vr<100?2:0);
  $('#counterUnit').textContent=sizeMode
    ? (active?t('measuredDiameters').replace('{value}',ratioText(dr*p)).replace('{total}',ratioText(dr)).replace('{body}',name(small)):t('diameterRatio').toLowerCase())
    : name(small)+' · '+t('equivalent');
  $('#playIcon').textContent=running?'Ⅱ':p>=1?'↻':'▶';
  $('#playLabel').textContent=t(running?'pause':p>=1?'replay':p>0?'resume':'start');
}
function renderCompare(reset=true){if(reset){stop();p=0;buildPoints()}const {x,y,big,small,dr,vr}=pair();thumb($('#thumbA'),x);thumb($('#thumbB'),y);
 $('#ratio').textContent=ratioText(vr)+'×';$('#ratio').classList.toggle('long-ratio',vr>=100000);$('#diamRatio').textContent=ratioText(dr)+'×';
 $('#ratioText').textContent=lang==='en'?name(big)+' has '+ratioText(vr)+' times the volume of '+name(small)+'.':name(big)+'-এর আয়তন '+name(small)+'-এর '+ratioText(vr)+' গুণ।';
 $('#diamText').textContent=lang==='en'?name(big)+' is '+ratioText(dr)+' times as wide as '+name(small)+'.':name(big)+'-এর গড় ব্যাস '+name(small)+'-এর '+ratioText(dr)+' গুণ।';
 $('#diameters').innerHTML=[x,y].map(o=>`<div><span>${name(o)}</span><b>${num(o.r*2)} ${t('km')}</b></div>`).join('');
 $('#stageHeading').textContent=mode==='volume'?(lang==='en'?name(small)+' volume in '+name(big):name(big)+'-এর আয়তনে '+name(small)):name(x)+'  /  '+name(y);
 $('#sceneMode').textContent=t(mode==='volume'?'volumeView':'sizeView');
 $('#reset').setAttribute('title',t('resetAnimation'));$('#reset').setAttribute('aria-label',t('resetAnimation'));
 $('#progress').setAttribute('aria-label',t('simulationProgress'));$('#speed').setAttribute('aria-label',t('animationSpeed'));
 $('#scene').setAttribute('aria-label',t(mode==='volume'?'volumeCanvas':'sizeCanvas'));
 $('#stageLabels').innerHTML=mode==='volume'?`<div><strong>${name(big)}</strong><small>${t('large')} · ${num(big.r*2)} ${t('km')}</small></div>`:[x,y].map(o=>`<div><strong>${name(o)}</strong><small>${num(o.r*2)} ${t('km')}</small></div>`).join('');
 $('#canvasNote').textContent=mode==='volume'?(vr===1?t('same'):t('represent')):((width*.37/dr<6)?t('zoom'):t('scaleNote'));
 $('#volume').classList.toggle('selected',mode==='volume');$('#volume').setAttribute('aria-pressed',mode==='volume');$('#size').classList.toggle('selected',mode==='size');$('#size').setAttribute('aria-pressed',mode==='size');
 $('#planetA').value=a;$('#planetB').value=b;document.querySelectorAll('.presets button').forEach(el=>el.classList.toggle('selected',(el.dataset.a===a&&el.dataset.b===b)||(el.dataset.a===b&&el.dataset.b===a)));
 updateProgress();draw();
}
function compare(x,y){a=x;b=y;renderCompare();if(!reduced&&mode==='volume')start()}
function renderOptions(){for(const selector of ['#planetA','#planetB']){$(selector).innerHTML=BODIES.map(o=>`<option value="${o.id}">${name(o)}</option>`).join('')}$('#planetA').value=a;$('#planetB').value=b;let presets=[['earth','jupiter'],['jupiter','sun'],['mercury','venus'],['mars','earth']];$('#presets').innerHTML=presets.map(([x,y])=>`<button data-a="${x}" data-b="${y}">${name(byId(x))} / ${name(byId(y))}</button>`).join('');$('#presets').querySelectorAll('button').forEach(btn=>btn.addEventListener('click',()=>compare(btn.dataset.a,btn.dataset.b)))}

function setMode(value) {
  if(mode===value) return;
  mode=value;
  renderCompare();
  if(mode==='volume'&&!reduced) start();
}
function seek(value) {
  stop(); p=clamp(value,0,1); updateProgress(); draw();
}
$('#planetA').addEventListener('change',e=>compare(e.target.value,b));$('#planetB').addEventListener('change',e=>compare(a,e.target.value));$('#swap').addEventListener('click',()=>compare(b,a));
$('#volume').addEventListener('click',()=>setMode('volume'));$('#size').addEventListener('click',()=>setMode('size'));
$('#play').addEventListener('click',()=>{if(running){stop();updateProgress();draw()}else start()});$('#reset').addEventListener('click',()=>seek(0));$('#progress').addEventListener('input',e=>seek(Number(e.target.value)/1000));$('#speed').addEventListener('change',e=>{speed=Number(e.target.value)});
new ResizeObserver(resize).observe(canvas.parentElement);
buildPoints(); renderOptions(); renderCompare(false); resize();
if(!reduced)start();
return { compare, setMode, seek, renderOptions, renderCompare, getState:()=>({a,b,mode,p,running}), pair };
}
