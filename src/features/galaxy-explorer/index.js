import { GALAXIES as galaxyData, galaxyById } from '../../data/galaxies/index.js';
import en from '../../i18n/galaxies/en.js';
import bn from '../../i18n/galaxies/bn.js';
import { makeGalaxy, galaxy, sky } from './renderer.js';

const words = {en,bn};
export function createGalaxyExplorer(){
  const el=id=>document.getElementById(id);
  const mwDiameter=galaxyById('mw').diameter, m31Diameter=galaxyById('m31').diameter, distance=galaxyById('m31').distanceFromEarth;
  const models = new Map(galaxyData.map(record=>[record.id,makeGalaxy(record)]));
  let locale=document.documentElement.lang==='bn'?'bn':'en', display='scale', inclination=32, rotation=0.8, spinning=false, anim=0, prev=0, w=0,h=0;
  const G=k=>k==='count'?(locale==='bn'?'লোকাল গ্রুপ · '+format(galaxyData.length)+'টি গ্যালাক্সি':'LOCAL GROUP · '+format(galaxyData.length)+' GALAXIES'):words[locale][k], format=(v,d=0)=>new Intl.NumberFormat(locale==='bn'?'bn-BD':'en-US',{maximumFractionDigits:d}).format(v);
  const cnv=el('galaxyCanvas'), context=cnv.getContext('2d');

  function drawGalaxyScene(){
    if(!w||!h)return;
    context.fillStyle='#050913';context.fillRect(0,0,w,h);
    let bg=context.createRadialGradient(w*.62,h*.55,10,w*.62,h*.55,w*.64);bg.addColorStop(0,'#15203b');bg.addColorStop(.55,'#0a1122');bg.addColorStop(1,'#050810');context.fillStyle=bg;context.fillRect(0,0,w,h);
    for(const star of sky){context.globalAlpha=star.a;context.fillStyle='#c8d8ee';context.beginPath();context.arc(star.x*w,star.y*h,star.r,0,Math.PI*2);context.fill()}
    context.globalAlpha=1;
    let big=Math.min(w*.25,h*.36),small=display==='scale'?big*mwDiameter/m31Diameter:Math.min(w*.205,h*.32),bigR=display==='scale'?big:small, y=h*.56;
    let c1=display==='scale'?w*.225:w*.27,c2=display==='scale'?w*.69:w*.73;
    let tilt=inclination*Math.PI/180;
    // The same inclination and common scale make the two disks directly comparable.
    galaxy(context,models.get('mw'),c1,y,small,rotation,tilt,true,G('solar'),w);
    galaxy(context,models.get('m31'),c2,y,bigR,rotation+.52,tilt,false);
  }
  function resizeGalaxy(){let r=cnv.getBoundingClientRect();w=r.width;h=r.height;let dpr=Math.min(devicePixelRatio||1,2);cnv.width=Math.max(1,Math.round(w*dpr));cnv.height=Math.max(1,Math.round(h*dpr));context.setTransform(dpr,0,0,dpr,0,0);drawGalaxyScene()}
  function renderCards(){
    el('galaxyCards').innerHTML=galaxyData.map(g=>{let s=g[locale];return `<article class="panel galaxy-card"><div class="galaxy-card-head"><div class="galaxy-card-art"><canvas id="cardGal-${g.id}" width="220" height="220" aria-hidden="true"></canvas></div><div><span class="type">${s.type}</span><h3>${s.name}</h3><span class="alias">${s.alias}</span></div></div><p>${s.description}</p><div class="gal-card-facts"><div><small>${G('diameter')}</small><b>~${format(g.diameter)} ${G('lightYears')}</b></div><div><small>${G('stars')}</small><b>${s.stars}</b></div></div><h4>${G('history')}</h4><p>${s.history}</p><h4>${G('fact')}</h4><p>${s.fact}</p><a href="${g.source}" target="_blank" rel="noopener">${G('read')}</a></article>`}).join('');
    galaxyData.forEach((g,i)=>{let canvas=el('cardGal-'+g.id),c=canvas.getContext('2d');galaxy(c,models.get(g.id),110,110,91,i?.7:.8,i?.78:.42)});
  }
  function updateControls(){
    el('galScale').classList.toggle('selected',display==='scale');el('galScale').setAttribute('aria-pressed',display==='scale');
    el('galEqual').classList.toggle('selected',display==='equal');el('galEqual').setAttribute('aria-pressed',display==='equal');
    cnv.parentElement.querySelector('.galaxy-labels').style.gridTemplateColumns=display==='scale'?'2fr 3fr':'1fr 1fr';
    el('galTilt').value=inclination;el('galTiltValue').textContent=format(inclination)+'°';
    el('galSpinIcon').textContent=spinning?'Ⅱ':'▶';el('galSpinText').textContent=G(spinning?'pause':'rotate');
    el('galModeNote').textContent=G(display==='scale'?'scaleCaption':'equalCaption');
  }
  function translate(){
    locale=document.documentElement.lang==='bn'?'bn':'en';
    document.querySelectorAll('[data-g]').forEach(n=>n.textContent=G(n.dataset.g));
    const brand=document.querySelector('[data-i="brandSub"]');if(brand)brand.textContent=G('brand');
    el('galRatio').textContent=format(m31Diameter/mwDiameter,1)+'×';
    el('galMWsize').textContent='~'+format(mwDiameter)+' '+G('lightYears');
    el('galM31size').textContent='~'+format(m31Diameter)+' '+G('lightYears');
    el('galBarMWval').textContent=format(mwDiameter);el('galBarM31val').textContent=format(m31Diameter);
    el('galDistance').textContent=format(distance);
    el('galDistanceRatio').textContent=format(distance/mwDiameter)+'×';
    el('galDistanceDiagram').setAttribute('aria-label',G('distanceDesc'));
    el('galTilt').setAttribute('aria-label',G('tilt'));
    el('galaxyCanvas').setAttribute('aria-label',G('intro'));
    renderCards();updateControls();drawGalaxyScene();
  }
  function stopSpin(){spinning=false;if(anim)cancelAnimationFrame(anim);anim=0;prev=0;updateControls()}
  function animate(ts){
    if(!spinning)return;
    if(!prev||ts-prev>34){let dt=prev?Math.min(75,ts-prev):0;prev=ts;rotation+=dt*.00012;drawGalaxyScene()}
    anim=requestAnimationFrame(animate);
  }
  el('galScale').addEventListener('click',()=>{display='scale';updateControls();drawGalaxyScene()});
  el('galEqual').addEventListener('click',()=>{display='equal';updateControls();drawGalaxyScene()});
  el('galSpin').addEventListener('click',()=>{if(spinning)stopSpin();else{spinning=true;prev=0;updateControls();anim=requestAnimationFrame(animate)}});
  el('galTilt').addEventListener('input',e=>{inclination=Number(e.target.value);updateControls();drawGalaxyScene()});
  el('galReset').addEventListener('click',()=>{stopSpin();inclination=32;rotation=.8;display='scale';updateControls();drawGalaxyScene()});
  // Stop on exit so that offscreen animation cannot waste processing time.
  if('IntersectionObserver' in window)new IntersectionObserver(entries=>{if(!entries[0].isIntersecting&&spinning)stopSpin()},{threshold:.05}).observe(cnv);
  new MutationObserver(translate).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  new ResizeObserver(resizeGalaxy).observe(cnv.parentElement);
  translate();resizeGalaxy();
  return { translate, renderCards };
}
