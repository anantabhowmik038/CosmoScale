export const relativeGravity=(body,earth)=>body.gravity/earth.gravity;
export function forceNewtons(kg,body){
  if(typeof kg!=='number'||!Number.isFinite(kg)||kg<0||!Number.isFinite(body?.gravity)||!Number.isFinite(kg*body.gravity))throw new RangeError('Invalid mass');
  return kg*body.gravity;
}
