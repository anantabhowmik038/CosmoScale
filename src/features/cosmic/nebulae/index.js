import { $ } from '../../../shared/dom.js';
import { t } from '../../../i18n/index.js';
import { NEBULAE,nebulaById } from '../../../data/nebulae/index.js';
import { localized,optionList,formatMeasure } from '../shared.js';
import { compareNebulae } from './math.js';
export function createNebulaExplorer(){
  let a='orion',b='tarantula';
  function photoCard(n){
    return '<article class="nebula-photo-card"><img src="'+n.image+'" alt="'+localized(n)+'" loading="lazy" decoding="async">'+
      '<div class="nebula-photo-copy"><small class="cosmic-accent">'+n.catalog+'</small><h4>'+localized(n)+'</h4>'+
      '<p class="cosmic-muted">'+localized(n.type)+'</p><dl class="cosmic-pair"><div><dt>'+t('nebulaExtent')+'</dt><dd>~'+formatMeasure(n.extentLy)+' ly</dd></div><div><dt>'+t('distanceFromEarth')+'</dt><dd>~'+formatMeasure(n.distanceLy)+' ly</dd></div></dl>'+
      '<p>'+localized(n.detail)+'</p><p class="cosmic-muted">'+localized(n.history)+'</p>'+
      '<small class="nebula-basis">'+localized(n.basis)+'</small><small class="nebula-credit">'+localized(n.photoNote)+' · '+n.credit+'</small>'+
      '<div class="cosmic-sources"><a href="'+n.photoSource+'" target="_blank" rel="noopener">'+t('cosmicPhoto')+' ↗</a><a href="'+n.source+'" target="_blank" rel="noopener">'+t('cosmicSource')+' ↗</a></div></div></article>';
  }
  function render(){
    const x=nebulaById(a),y=nebulaById(b),c=compareNebulae(x,y);
    $('#nebulaA').innerHTML=optionList(NEBULAE);$('#nebulaA').value=a;
    $('#nebulaB').innerHTML=optionList(NEBULAE);$('#nebulaB').value=b;
    $('#nebulaRatio').textContent='~'+formatMeasure(c.ratio,4)+'×';
    $('#nebulaRatioText').textContent=localized(c.big)+' / '+localized(c.small);
    $('#nebulaCards').innerHTML=photoCard(x)+photoCard(y);
    $('#nebulaBars').innerHTML=[[x,c.first],[y,c.second]].map(([n,f])=>'<div class="nebula-bar-row"><div><strong>'+localized(n)+'</strong><span>~'+formatMeasure(n.extentLy)+' ly</span></div><div class="cosmic-track"><span class="nebula-bar-fill" style="width:'+f*100+'%"></span></div></div>').join('');
  }
  function select(x,y){if(!nebulaById(x)||!nebulaById(y))throw new RangeError('Unknown nebula');a=x;b=y;render();}
  $('#nebulaA').addEventListener('change',e=>select(e.target.value,b));
  $('#nebulaB').addEventListener('change',e=>select(a,e.target.value));
  $('#nebulaSwap').addEventListener('click',()=>select(b,a));
  render();
  return {render,select,getState:()=>({a,b})};
}
