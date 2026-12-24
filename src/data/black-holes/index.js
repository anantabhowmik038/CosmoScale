import sagittariusA from './sagittarius-a.js';
import m87 from './m87.js';

export const BLACK_HOLES = Object.freeze([sagittariusA, m87]);
export const blackHoleById = id => BLACK_HOLES.find(body=>body.id===id);
