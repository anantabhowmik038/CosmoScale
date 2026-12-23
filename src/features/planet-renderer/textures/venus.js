import { clamp, hash, noise, fb, mix } from '../../../shared/math.js';

// Procedural artistic surface color for venus; not a photographic texture.
export default function texture(x, y, z) {
  const n = fb(x*5+3,y*5+3,z*5+3), fine = noise(x*28+9,y*28,z*28);
  let v=fb(x*4+Math.sin(y*9)*.3,y*7,z*4);let band=Math.sin(y*25+n*3)*.07;return mix([139,94,48],[247,218,158],clamp(v*1.25+band,0,1))
}
