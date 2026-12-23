import { clamp, hash, noise, fb, mix } from '../../../shared/math.js';

// Procedural artistic surface color for mercury; not a photographic texture.
export default function texture(x, y, z) {
  const n = fb(x*5+3,y*5+3,z*5+3), fine = noise(x*28+9,y*28,z*28);
  let g=65+n*135+fine*16;let crater=0;for(let i=0;i<28;i++){let cx=hash(i,2,5)*2-1,cy=hash(i,5,3)*2-1,cz=hash(i,7,2)*2-1;let norm=Math.hypot(cx,cy,cz);cx/=norm;cy/=norm;cz/=norm;let d=Math.hypot(x-cx,y-cy,z-cz),r=.035+hash(i,3,0)*.16;crater+=Math.exp(-((d-r)**2)/.00032)*23-Math.exp(-d*d/(r*r*.6))*24}g+=crater;return [g*1.04,g,g*.95]
}
