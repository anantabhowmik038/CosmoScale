import { clamp, hash, noise, fb, mix } from '../../../shared/math.js';

// Procedural artistic surface color for jupiter; not a photographic texture.
export default function texture(x, y, z) {
  const n = fb(x*5+3,y*5+3,z*5+3), fine = noise(x*28+9,y*28,z*28);
  let s=Math.sin(y*37+Math.sin(x*4+z*2)*.65+(n-.5)*3.4)*.5+.5,band=Math.sin(y*15+n*.7)*.5+.5;let base=mix([128,75,49],[236,209,173],s*.63+band*.34);let eye=((x-.34)/.24)**2+((y+.25)/.13)**2;if(eye<1.3&&z>.2){let swirl=Math.sin(Math.atan2((y+.25)/.13,(x-.34)/.24)*2+Math.sqrt(eye)*10)*.09+.53; base=mix(base,mix([114,49,30],[225,133,94],swirl),clamp((1.3-eye)*2,0,.94))}return mix(base,[250,234,212],fine*.09)
}
