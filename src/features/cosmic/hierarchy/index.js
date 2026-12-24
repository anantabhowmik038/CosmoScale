import { $ } from '../../../shared/dom.js';
import { HIERARCHY } from '../../../data/cosmic/hierarchy.js';
import { localized } from '../shared.js';
import { drawHierarchy } from './draw.js';
export function createHierarchy(){
  let index=0;
  function render(){
    $('#hierarchySteps').innerHTML=HIERARCHY.map((s,i)=>'<button type="button" data-hierarchy="'+i+'" class="'+(index===i?'selected':'')+'" aria-pressed="'+(index===i)+'">'+localized(s)+'</button>').join('');
    const s=HIERARCHY[index];
    $('#hierarchyName').textContent=localized(s);$('#hierarchyExample').textContent=localized(s.example);
    $('#hierarchyFact').textContent=localized(s.fact);$('#hierarchyText').textContent=localized(s.text);
    $('#hierarchySource').href=s.source;
    $('#hierarchyCanvas').setAttribute('aria-label',localized(s.example));
    drawHierarchy($('#hierarchyCanvas'),s.id);
    $('#hierarchyPrev').disabled=index===0;$('#hierarchyNext').disabled=index===HIERARCHY.length-1;
  }
  function select(i){if(Number.isInteger(i)&&i>=0&&i<HIERARCHY.length){index=i;render();}}
  $('#hierarchySteps').addEventListener('click',e=>{const b=e.target.closest?.('[data-hierarchy]');if(b)select(Number(b.dataset.hierarchy))});
  $('#hierarchyPrev').addEventListener('click',()=>select(index-1));
  $('#hierarchyNext').addEventListener('click',()=>select(index+1));
  render();
  return {render,select,getState:()=>index};
}
