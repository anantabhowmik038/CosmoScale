export const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

export function hash(x,y,z){const f=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return f-Math.floor(f)}
export function noise(x,y,z){let X=Math.floor(x),Y=Math.floor(y),Z=Math.floor(z);let Xf=x-X,Yf=y-Y,Zf=z-Z;let s=q=>q*q*(3-2*q),u=s(Xf),v=s(Yf),w=s(Zf),l=(a,b,t)=>a+(b-a)*t;return l(l(l(hash(X,Y,Z),hash(X+1,Y,Z),u),l(hash(X,Y+1,Z),hash(X+1,Y+1,Z),u),v),l(l(hash(X,Y,Z+1),hash(X+1,Y,Z+1),u),l(hash(X,Y+1,Z+1),hash(X+1,Y+1,Z+1),u),v),w)}
export function fb(x,y,z){return noise(x,y,z)*.56+noise(x*2.05+4,y*2.05+5,z*2.05)*.27+noise(x*4.1,y*4.1,z*4.1)*.12+noise(x*8.2,y*8.2,z*8.2)*.05}
export function mix(a,b,t){return a.map((v,i)=>v+(b[i]-v)*clamp(t,0,1))}
