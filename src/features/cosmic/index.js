import { createUnitConverter } from './units/index.js';
import { createLightTravel } from './light/index.js';
import { createHierarchy } from './hierarchy/index.js';
import { createNebulaExplorer } from './nebulae/index.js';
import { createGravityExplorer } from './gravity/index.js';
export function createCosmicExplorer(){
  const units=createUnitConverter(),light=createLightTravel(),hierarchy=createHierarchy(),nebulae=createNebulaExplorer(),gravity=createGravityExplorer();
  return {units,light,hierarchy,nebulae,gravity,render(){for(const feature of [units,light,hierarchy,nebulae,gravity])feature.render();}};
}
