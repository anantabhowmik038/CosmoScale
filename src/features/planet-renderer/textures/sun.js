import { clamp, hash, noise, fb, mix } from '../../../shared/math.js';

// Procedural artistic surface color for sun; not a photographic texture.
export default function texture(x, y, z) {
  const n = fb(x*5+3,y*5+3,z*5+3), fine = noise(x*28+9,y*28,z*28);
  let m=fb(x*15+9,y*15,z*15),v=clamp((m-.23)*2.1,0,1);return mix([173,47,9],[255,226,133],v)
}
