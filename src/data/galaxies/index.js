import milkyWay from './milky-way.js';
import andromeda from './andromeda.js';

// Register new galaxies here to add their profile cards automatically.
export const GALAXIES = [milkyWay, andromeda];
export const galaxyById = id => GALAXIES.find(galaxy => galaxy.id === id);
