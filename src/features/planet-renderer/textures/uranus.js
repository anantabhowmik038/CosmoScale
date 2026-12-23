import { clamp, hash, noise, fb, mix } from '../../../shared/math.js';

// Procedural artistic surface color for uranus; not a photographic texture.
export default function texture(x, y, z) {
  const n = fb(x*5+3,y*5+3,z*5+3), fine = noise(x*28+9,y*28,z*28);
  return mix([80,158,164],[177,228,221],n*.6+.26+Math.sin(y*30)*.022)
}
