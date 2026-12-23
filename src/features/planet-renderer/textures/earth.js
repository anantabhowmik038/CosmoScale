import { clamp, hash, noise, fb, mix } from '../../../shared/math.js';

// Procedural artistic surface color for earth; not a photographic texture.
export default function texture(x, y, z) {
  const n = fb(x*5+3,y*5+3,z*5+3), fine = noise(x*28+9,y*28,z*28);
  let lon=Math.atan2(x,z),lat=Math.asin(y),land=-1;const shapes=[[-1.2,.5,.66,.55],[-.8,-.35,.36,.61],[-.12,.72,.4,.2],[.55,.54,.85,.45],[.38,-.02,.4,.58],[1.42,.27,.37,.35],[1.6,-.48,.36,.23],[-1.5,.97,.29,.17]];for(const [cx,cy,rx,ry] of shapes){const dx=Math.atan2(Math.sin(lon-cx),Math.cos(lon-cx));land=Math.max(land,1-Math.sqrt((dx/rx)**2+((lat-cy)/ry)**2))}let ocean=mix([9,44,120],[23,108,190],n), terrain=mix([40,103,61],[182,169,110],clamp((n-.35)*2.5,0,1));let base=land+(n-.45)*.6>0?terrain:ocean;if(Math.abs(y)>.91+n*.07)base=mix(base,[220,239,246],.85);let cloud=fb(x*11+Math.sin(y*6)*2,y*13+1,z*11),cl=clamp((cloud-.52)*4.5,0,.83);return mix(base,[230,240,250],cl)
}
