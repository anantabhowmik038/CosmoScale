import ring from './ring.js';
import crab from './crab.js';
import orion from './orion.js';
import tarantula from './tarantula.js';
export const NEBULAE=[ring,crab,orion,tarantula];
export const nebulaById=id=>NEBULAE.find(n=>n.id===id);
