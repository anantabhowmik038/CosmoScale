import { clamp, hash, noise, fb, mix } from '../../../shared/math.js';

// Procedural artistic surface color for mars; not a photographic texture.
export default function texture(x, y, z) {
  const n = fb(x*5+3,y*5+3,z*5+3), fine = noise(x*28+9,y*28,z*28);
  let v=fb(x*4+11,y*5,z*5);let base=mix([89,44,34],[217,132,76],v*1.45);if(y>.94-n*.03||y<-.967)base=mix(base,[219,216,203],.7);return base
}
