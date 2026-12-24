import { LIGHT_KM_S, AU_KM } from '../../data/cosmic/units.js';
import { byId } from '../../data/solar-system.js';

// IAU 2015 Resolution B3 nominal solar GM, converted from m^3/s^2 to km^3/s^2.
// https://arxiv.org/abs/1510.07674
export const SOLAR_GM_KM3_S2 = 1.3271244e11;
export const MIN_MASS = 1;
export const MAX_MASS = 1e11;
export const REFERENCE_DIAMETERS = Object.freeze({
  earth: byId('earth').r*2,
  sun: byId('sun').r*2,
  earthOrbit: 2*AU_KM
});
export function horizon(massSolar){
  if(!Number.isFinite(massSolar)||massSolar<MIN_MASS||massSolar>MAX_MASS)
    throw new RangeError('Mass outside model range');
  const radiusKm = 2*SOLAR_GM_KM3_S2*massSolar/(LIGHT_KM_S*LIGHT_KM_S);
  return {radiusKm,diameterKm:2*radiusKm,diameterAU:2*radiusKm/AU_KM};
}
export function compareSizes(first,second){
  if(!Number.isFinite(first)||!Number.isFinite(second)||first<=0||second<=0)
    throw new RangeError('Invalid diameter');
  const max = Math.max(first,second);
  return {first:first/max,second:second/max,ratio:max/Math.min(first,second)};
}
export function massAtPosition(position){
  if(!Number.isFinite(position)||position<0||position>11) throw new RangeError('Invalid slider');
  return Math.min(MAX_MASS,Math.max(MIN_MASS,Number((10**position).toPrecision(5))));
}
