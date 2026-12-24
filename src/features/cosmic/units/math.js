import { unitById } from '../../../data/cosmic/units.js';
export function convertDistance(value,from,to){
  const a=unitById(from),b=unitById(to);
  if(typeof value!=='number'||!Number.isFinite(value)||value<0||!a||!b)throw new RangeError('Invalid distance or unit');
  const result=value*(a.km/b.km);
  if(!Number.isFinite(result))throw new RangeError('Distance exceeds numeric range');
  return result;
}
