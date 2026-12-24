import { $ } from '../../../shared/dom.js';
import { BODIES,byId } from '../../../data/solar-system.js';
import { PLANETS } from '../../../data/planets/index.js';
import { t } from '../../../i18n/index.js';
import { localized,optionList,formatMeasure } from '../shared.js';
import { forceNewtons,relativeGravity } from './math.js';
export function createGravityExplorer(){
  let selected='earth',mass='1';
  function update(){
    const b=byId(selected),rel=relativeGravity(b,byId('earth'));
    $('#gravityValue').textContent=formatMeasure(b.gravity)+' m/s²';
    $('#gravityRelative').textContent=formatMeasure(rel,3)+'× '+t('gravityEarth');
    try{
      if(!mass.trim())throw new RangeError();
      $('#gravityForce').textContent=formatMeasure(forceNewtons(Number(mass),b),7)+' N';
      $('#gravityError').textContent='';
    }catch{$('#gravityForce').textContent='—';$('#gravityError').textContent=t('cosmicInvalid')}
  }
  function render(){
    $('#gravityBody').innerHTML=optionList(BODIES);$('#gravityBody').value=selected;$('#gravityMass').value=mass;
    const max=Math.max(...PLANETS.map(p=>p.gravity));
    $('#gravityRows').innerHTML=PLANETS.map(p=>'<div class="gravity-row"><span>'+localized(p)+'</span><div class="cosmic-track"><span style="width:'+p.gravity/max*100+'%;background:'+p.color+'"></span></div><b>'+formatMeasure(p.gravity)+' m/s²</b><small>'+formatMeasure(relativeGravity(p,byId('earth')),3)+'×</small></div>').join('');
    update();
  }
  function select(id,kg=mass){if(!byId(id))throw new RangeError('Unknown body');selected=id;mass=String(kg);render();}
  $('#gravityBody').addEventListener('change',e=>{selected=e.target.value;update()});
  $('#gravityMass').addEventListener('input',e=>{mass=e.target.value;update()});
  render();
  return {render,select,getState:()=>({selected,mass})};
}
