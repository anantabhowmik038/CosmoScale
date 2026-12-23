// NASA/LROC color map projected to a standard north-up mean lunar face.
// The calculated illuminated fraction defines the exact disk segment area;
// lunar libration, eclipse shadows and observer-specific roll are not simulated.
export function drawMoon(canvas,phase,texture=null){
  const ctx=canvas.getContext('2d'); if(!ctx)return;
  const w=canvas.width,h=canvas.height,r=Math.min(w,h)*.465,cx=w/2,cy=h/2;
  ctx.clearRect(0,0,w,h);
  ctx.save();
  ctx.beginPath();ctx.arc(cx,cy,r,0,Math.PI*2);ctx.clip();
  const hasTexture=texture&&texture.complete&&texture.naturalWidth>0;
  const disk=()=>{
    if(hasTexture)ctx.drawImage(texture,cx-r,cy-r,r*2,r*2);
    else {ctx.fillStyle='#c3c8d0';ctx.fillRect(cx-r,cy-r,r*2,r*2);}
  };
  disk();ctx.fillStyle='rgba(3,8,17,.92)';ctx.fillRect(cx-r,cy-r,r*2,r*2);
  const f=Math.max(0,Math.min(1,phase.fraction)), sign=phase.waxing?1:-1;
  // Draw the bright limb, then return along the elliptical terminator.
  ctx.beginPath();
  const steps=80;
  for(let i=0;i<=steps;i++){
    const y=-1+2*i/steps,q=Math.sqrt(Math.max(0,1-y*y));
    const x=cx+sign*r*q;
    if(i===0)ctx.moveTo(x,cy+y*r);else ctx.lineTo(x,cy+y*r);
  }
  for(let i=steps;i>=0;i--){
    const y=-1+2*i/steps,q=Math.sqrt(Math.max(0,1-y*y));
    ctx.lineTo(cx+sign*r*(1-2*f)*q,cy+y*r);
  }
  ctx.closePath();ctx.clip();disk();
  ctx.restore();
  ctx.beginPath();ctx.arc(cx,cy,r,0,Math.PI*2);ctx.strokeStyle='rgba(174,191,217,.16)';ctx.lineWidth=Math.max(.5,r*.003);ctx.stroke();
}
