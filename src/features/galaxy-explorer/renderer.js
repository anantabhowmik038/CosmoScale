  // Seeded disk, bulge, bar and arm samples. These are illustrative stars (not a catalog).
  export function makeGalaxy(record) {
    const kind = record.visual === 'barred-spiral' ? 'mw' : record.visual === 'ring-spiral' ? 'm31' : 'spiral';
    let seed = record.seed ?? [...record.id].reduce((acc, letter) => (acc * 31 + letter.charCodeAt(0)) >>> 0, 1);
    const random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
    const gauss=()=>Math.sqrt(-2*Math.log(Math.max(1e-6,random())))*Math.cos(random()*Math.PI*2);
    const points=[], nebulas=[], colors=['#d2e6ff','#90b6ff','#7f9af7','#dcd2fa','#fff1cc','#ffe0a3','#e8a8b6'];
    const add=(x,y,z,col,size,alpha)=>points.push({x,y,z,col,size,alpha});
    const major=kind==='mw'?4:2; 
    // Winding arms with star-forming knots; Andromeda also includes a prominent ring.
    for(let i=0;i<9500;i++){
      let r=.12+.88*Math.pow(random(),.76), arm=Math.floor(random()*major);
      if(kind==='mw'&&arm%2&&random()<.48)continue;
      let a=arm*Math.PI*2/major+Math.log(r+.13)*(kind==='mw'?2.48:3.65)+gauss()*(.09+.11*r);
      if(kind==='m31'&&random()<.25){r=.69+gauss()*.055;a=random()*Math.PI*2}
      const x=Math.cos(a)*r,y=Math.sin(a)*r,z=gauss()*(.017+.02*r);
      let col=random()<.69?Math.floor(random()*4):4+Math.floor(random()*3);
      const strength=.22+random()*.54, size=.35+random()*.75;
      add(x,y,z,col,size,strength);
      if(i%11===0)nebulas.push({x,y,z,col,size:.013+random()*.036,alpha:.055+random()*.09});
    }
    for(let i=0;i<3500;i++){
      let r=Math.pow(random(),.62)*.98,a=random()*Math.PI*2;
      add(Math.cos(a)*r,Math.sin(a)*r,gauss()*.029,random()<.64?0:4,.30+random()*.48,.12+random()*.24);
    }
    // Dense warm central bulge; a longer central bar distinguishes the Milky Way.
    for(let i=0;i<3500;i++){
      const x=gauss()*(kind==='mw'?.125:.105), y=gauss()*(kind==='mw'?.050:.10), z=gauss()*.053;
      if(Math.hypot(x,y)>.37)continue;
      add(x,y,z,random()<.5?4:5,.5+random()*1.05,.24+random()*.59);
      if(i%29===0)nebulas.push({x,y,z,col:4,size:.017+random()*.025,alpha:.09});
    }
    for(let i=0;i<250;i++){let a=random()*Math.PI*2,r=.55+random()*.44;add(Math.cos(a)*r,Math.sin(a)*r,gauss()*.04,random()<.8?0:6,.9+random()*1.4,.48+random()*.42)}
    return {kind,points,nebulas,colors};
  }
  const blobs={};
  function glowSprite(color){
    if(blobs[color])return blobs[color];
    let c=document.createElement('canvas');c.width=c.height=64;let g=c.getContext('2d'),grad=g.createRadialGradient(32,32,0,32,32,32);
    grad.addColorStop(0,color);grad.addColorStop(.16,color+'c0');grad.addColorStop(.48,color+'46');grad.addColorStop(1,color+'00');g.fillStyle=grad;g.fillRect(0,0,64,64);return blobs[color]=c;
  }
  export const sky=Array.from({length:150},(_,i)=>({x:Math.abs(Math.sin(i*58.788)*43758)%1,y:Math.abs(Math.sin(i*21.631+5)*8157)%1,r:.32+Math.abs(Math.sin(i*6.34))*1.05,a:.2+Math.abs(Math.cos(i*12.34))*.46}));
  function transform(x,y,z,theta,tilt){
    let X=x*Math.cos(theta)-y*Math.sin(theta),Y=x*Math.sin(theta)+y*Math.cos(theta);
    return [X,Y*Math.cos(tilt)-z*Math.sin(tilt)];
  }
  export function galaxy(ctx,model,cx,cy,R,theta,tilt,mark=false, markerLabel="", viewportWidth=650){
    if(R<1)return;
    const co=Math.cos(theta),si=Math.sin(theta),ct=Math.cos(tilt),st=Math.sin(tilt);
    // Soft stellar disk, before rendering discrete stars and nebulas.
    ctx.save();ctx.translate(cx,cy);ctx.scale(1,Math.max(.16,ct));let diffuse=ctx.createRadialGradient(0,0,0,0,0,R*1.05);
    diffuse.addColorStop(0,'#fff3cc68');diffuse.addColorStop(.15,'#d8bfd853');diffuse.addColorStop(.4,'#897cc32a');diffuse.addColorStop(.76,'#6b87d319');diffuse.addColorStop(1,'#38529a00');
    ctx.fillStyle=diffuse;ctx.fillRect(-R*1.1,-R*1.1,R*2.2,R*2.2);ctx.restore();
    ctx.save();ctx.globalCompositeOperation='screen';
    for(const q of model.nebulas){let X=q.x*co-q.y*si,Y=q.x*si+q.y*co;let px=cx+X*R,py=cy+(Y*ct-q.z*st)*R;let r=Math.max(1.2,q.size*R*1.5);ctx.globalAlpha=q.alpha;ctx.drawImage(glowSprite(model.colors[q.col]),px-r,py-r*Math.max(.3,ct),r*2,r*2*Math.max(.3,ct))}
    // The low-detail view skips a subset of points so brightness stays balanced.
    let step=R<60?2:1;
    for(let i=0;i<model.points.length;i+=step){let q=model.points[i],X=q.x*co-q.y*si,Y=q.x*si+q.y*co,px=cx+X*R,py=cy+(Y*ct-q.z*st)*R;
      let s=Math.max(.43,q.size*Math.min(1.3,R/105));ctx.fillStyle=model.colors[q.col];ctx.globalAlpha=q.alpha*(R<60?.73:.83);ctx.fillRect(px-s/2,py-s/2,s,s);
    }
    const core=Math.max(4,R*.13),g=ctx.createRadialGradient(cx,cy,0,cx,cy,core*1.55);g.addColorStop(0,'#ffffe5ec');g.addColorStop(.14,'#fbe0b0ba');g.addColorStop(.5,'#e1b6a448');g.addColorStop(1,'#e4b9b000');ctx.globalAlpha=.8;ctx.fillStyle=g;ctx.fillRect(cx-core*1.55,cy-core*1.55,core*3.1,core*3.1);ctx.restore();
    if(mark){let [x,y]=transform(.53*Math.cos(2.2),.53*Math.sin(2.2),0,theta,tilt);x=cx+x*R;y=cy+y*R;ctx.save();ctx.strokeStyle='#b8f2ff';ctx.fillStyle='#e8ffff';ctx.lineWidth=1;ctx.beginPath();ctx.arc(x,y,3.2,0,Math.PI*2);ctx.stroke();ctx.beginPath();ctx.arc(x,y,1.3,0,Math.PI*2);ctx.fill();const left=x<cx;const end=x+(left?-15:15),ey=y-15;ctx.beginPath();ctx.moveTo(x,y-4);ctx.lineTo(end,ey);ctx.stroke();if(R>=52){ctx.font=(viewportWidth<520?'10px':'12px')+' system-ui,sans-serif';ctx.textAlign=left?'right':'left';ctx.textBaseline='bottom';ctx.fillStyle='#bbecff';ctx.fillText(markerLabel,end+(left?-3:3),ey)}ctx.restore()}
  }
