import { clamp } from '../../shared/math.js';
import { rgb } from './textures/index.js';
import { drawEarthPhoto } from './earth-photo.js';

const cache = {};
function sprite(body){if(cache[body.id])return cache[body.id];let c=document.createElement('canvas'),S=256;c.width=c.height=S;let ctx=c.getContext('2d'),img=ctx.createImageData(S,S),d=img.data;
for(let j=0;j<S;j++)for(let i=0;i<S;i++){let x=(i+.5-S/2)/(S/2-2),y=-(j+.5-S/2)/(S/2-2),q=x*x+y*y;if(q>1)continue;let z=Math.sqrt(1-q),base=rgb(body,x,y,z),light=clamp(x*(-.50)+y*.58+z*.68,0,1),shade=body.id==='sun'?(.83+.18*z):(.12+light*.93),rim=(body.id==='earth'||body.id==='neptune'||body.id==='uranus')?Math.pow(1-z,8)*.4:0;let idx=(j*S+i)*4;d[idx]=clamp(base[0]*shade+rim*100,0,255);d[idx+1]=clamp(base[1]*shade+rim*151,0,255);d[idx+2]=clamp(base[2]*shade+rim*240,0,255);d[idx+3]=clamp((1-Math.sqrt(q))*S*100,0,255)}ctx.putImageData(img,0,0);cache[body.id]=c;return c}

export function rings(ctx,x,y,r,front=false){ctx.save();ctx.translate(x,y);ctx.rotate(-.24);ctx.scale(1,.34);if(front){ctx.beginPath();ctx.rect(-2.3*r,0,4.6*r,2.3*r);ctx.clip()}else{ctx.beginPath();ctx.rect(-2.3*r,-2.3*r,4.6*r,2.3*r);ctx.clip()}for(let i=0;i<29;i++){let R=r*(1.16+i*.030);ctx.beginPath();ctx.arc(0,0,R,0,Math.PI*2);ctx.strokeStyle=i===12||i===13?'rgba(90,92,99,.15)':`rgba(${190+i*1.4},${167+i*1.3},${125+i},${.27+.22*Math.sin(i*1.4)**2})`;ctx.lineWidth=r*.032;ctx.stroke()}ctx.restore()}
export function drawPlanet(ctx,body,x,y,r,withRings=true,glow=true){if(r<=0)return;if(body.id==='earth'&&drawEarthPhoto(ctx,x,y,r))return;if(glow&&body.id==='sun'&&r>12){let g=ctx.createRadialGradient(x,y,r*.65,x,y,r*1.5);g.addColorStop(0,'#ff9d3b00');g.addColorStop(.55,'#ff98095b');g.addColorStop(1,'#ff620000');ctx.fillStyle=g;ctx.fillRect(x-r*1.5,y-r*1.5,r*3,r*3)}if(body.id==='saturn'&&withRings)rings(ctx,x,y,r);ctx.drawImage(sprite(body),x-r,y-r,2*r,2*r);if(body.id==='saturn'&&withRings)rings(ctx,x,y,r,true)}
export function thumb(canvas,body){let ctx=canvas.getContext('2d'),s=canvas.width;ctx.clearRect(0,0,s,s);drawPlanet(ctx,body,s/2,s/2,s*(body.id==='saturn'?.235:.42))}
