import { PLANETS } from './planets/index.js';
import { STARS } from './stars/index.js';

export const BODIES = [...STARS, ...PLANETS];
export const byId = id => BODIES.find(body => body.id === id);
