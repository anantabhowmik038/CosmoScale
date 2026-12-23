import sun from './sun.js';
import mercury from './mercury.js';
import venus from './venus.js';
import earth from './earth.js';
import mars from './mars.js';
import jupiter from './jupiter.js';
import saturn from './saturn.js';
import uranus from './uranus.js';
import neptune from './neptune.js';
import { fb, mix } from '../../../shared/math.js';

const textures = { sun, mercury, venus, earth, mars, jupiter, saturn, uranus, neptune };
// New bodies without a custom texture use a safe, shaded procedural color fallback.
export function rgb(body, x, y, z) {
  const texture = textures[body.id];
  if (texture) return texture(x,y,z);
  const hex = /^#[0-9a-f]{6}$/i.test(body.color) ? body.color : '#9ca9bd';
  const base = [1,3,5].map(i => parseInt(hex.slice(i,i+2),16));
  const noise = fb(x*5+3,y*5+3,z*5+3);
  return mix(base.map(v=>v*.65),base,noise);
}
