import { byId, BODIES } from '../../../data/solar-system.js';
import { drawPlanet } from '../../planet-renderer/index.js';
import { hash } from '../../../shared/math.js';
function galaxy(ctx,x,y,r,seed=0){
  for(let i=0;i<500;i++){
    const q=Math.sqrt(hash(i,seed+5,3)),a=i%2*Math.PI+q*6+hash(i,seed+1,5)*.9;
    ctx.globalAlpha=.25+hash(i,3,seed+7)*.7;ctx.fillStyle=q<.2?'#ffdda5':'#a4c9ff';
    ctx.beginPath();ctx.arc(x+Math.cos(a)*q*r,y+Math.sin(a)*q*r*.57,Math.max(.55,r*.009),0,Math.PI*2);ctx.fill();
  }ctx.globalAlpha=1;
}
export function drawHierarchy(canvas,id){
  const ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height,x=w/2,y=h/2;
  ctx.clearRect(0,0,w,h);
  const bg=ctx.createRadialGradient(x,y,8,x,y,w*.65);bg.addColorStop(0,'#192c4a');bg.addColorStop(1,'#060b17');ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);
  for(let i=0;i<140;i++){ctx.globalAlpha=.2+hash(i,4,2)*.5;ctx.fillStyle='#bcd6fb';ctx.fillRect(hash(i,8,9)*w,hash(i,9,8)*h,1.2,1.2)}
  ctx.globalAlpha=1;
  if(id==='planet'){drawPlanet(ctx,byId('earth'),x,y,h*.35);return;}
  if(id==='system'){
    const bodies=BODIES.filter(b=>b.id!=='sun');
    for(let i=0;i<bodies.length;i++){
      const rx=w*(.085+i*.045),ry=h*(.125+i*.039),a=i*2.4;
      ctx.strokeStyle='#5879ad66';ctx.lineWidth=.9;ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.stroke();
      drawPlanet(ctx,bodies[i],x+Math.cos(a)*rx,y+Math.sin(a)*ry,[5,8,9,6,17,13,10,10][i]);
    }
    drawPlanet(ctx,byId('sun'),x,y,19);return;
  }
  if(id==='galaxy'){galaxy(ctx,x,y,Math.min(w*.37,h*.77));return;}
  if(id==='cluster'){
    [[.25,.32,45],[.52,.43,82],[.75,.26,64],[.37,.78,38],[.78,.76,36],[.16,.73,30],[.58,.78,30]].forEach(([a,b,r],i)=>galaxy(ctx,a*w,b*h,r,i));
    return;
  }
  if(id==='web'){
    const nodes=Array.from({length:48},(_,i)=>({x:hash(i,3,2)*w,y:hash(i,2,3)*h}));
    for(let i=0;i<nodes.length;i++){
      for(let j=i+1;j<nodes.length;j++){
        const a=nodes[i],b=nodes[j],d=Math.hypot(a.x-b.x,a.y-b.y);
        if(d<w*.16){ctx.strokeStyle='rgba(127,165,255,'+(.35*(1-d/(w*.16)))+')';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();}
      }
      galaxy(ctx,nodes[i].x,nodes[i].y,8,i);
    }return;
  }
  // Symbolic observation horizon, not a physical boundary of the entire universe.
  ctx.save();ctx.beginPath();ctx.arc(x,y,h*.43,0,Math.PI*2);ctx.clip();
  for(let i=0;i<900;i++){const a=hash(i,5,2)*Math.PI*2,r=Math.sqrt(hash(i,2,5))*h*.44;ctx.globalAlpha=.2+hash(i,4,5)*.8;ctx.fillStyle=i%4?'#9ebafa':'#ffca8b';ctx.fillRect(x+Math.cos(a)*r,y+Math.sin(a)*r,1.5,1.5)}
  ctx.restore();ctx.globalAlpha=1;ctx.strokeStyle='#a0c3ff';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(x,y,h*.43,0,Math.PI*2);ctx.stroke();
}
