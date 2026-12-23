import { clamp, hash, noise, fb, mix } from '../../../shared/math.js';

// Procedural artistic surface color for neptune; not a photographic texture.
export default function texture(x, y, z) {
  const n = fb(x*5+3,y*5+3,z*5+3), fine = noise(x*28+9,y*28,z*28);
  return mix([39,70,156],[122,170,225],n*.62+.2+Math.sin(y*26+n*3)*.08)
}
