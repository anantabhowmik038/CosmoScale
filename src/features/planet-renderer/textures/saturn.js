import { clamp, hash, noise, fb, mix } from '../../../shared/math.js';

// Procedural artistic surface color for saturn; not a photographic texture.
export default function texture(x, y, z) {
  const n = fb(x*5+3,y*5+3,z*5+3), fine = noise(x*28+9,y*28,z*28);
  let s=Math.sin(y*36+(n-.5)*4)*.5+.5,band=Math.sin(y*11)*.5+.5;return mix([155,119,70],[235,215,166],s*.30+band*.50+n*.20)
}
