import { $ } from '../../shared/dom.js';
import { BLACK_HOLES, blackHoleById } from '../../data/black-holes/index.js';
import { localized, formatMeasure } from '../cosmic/shared.js';
import { bhText as t } from './i18n.js';
import { horizon, compareSizes, massAtPosition, REFERENCE_DIAMETERS } from './math.js';
import { explorerMarkup, barMarkup } from './view.js';

export function createBlackHoleExplorer(){
  let first=BLACK_HOLES[0].id, second=BLACK_HOLES[1].id;
  let massText=String(BLACK_HOLES[0].massSolar), reference='sun';

  function updateComparison(){
    const a=blackHoleById(first), b=blackHoleById(second);
    const d1=horizon(a.massSolar).diameterKm, d2=horizon(b.massSolar).diameterKm;
    const c=compareSizes(d1,d2);
    $('#bhRatio').textContent='≈ '+formatMeasure(c.ratio,5)+'×';
    $('#bhRatioNames').textContent=d1>=d2 ? localized(a)+' / '+localized(b) : localized(b)+' / '+localized(a);
    $('#bhCompareBars').innerHTML=barMarkup(localized(a),d1,c.first,'first')+
      barMarkup(localized(b),d2,c.second,'second');
  }
  function updateLab(){
    const mass=Number(massText), field=$('#bhMass');
    try{
      if(!massText.trim()) throw new RangeError();
      const h=horizon(mass), ref=REFERENCE_DIAMETERS[reference];
      $('#bhDiameter').textContent='≈ '+formatMeasure(h.diameterKm,6)+' km';
      $('#bhRadius').textContent='≈ '+formatMeasure(h.radiusKm,6)+' km';
      $('#bhAU').textContent='≈ '+formatMeasure(h.diameterAU,5)+' AU';
      $('#bhMassRead').textContent=t('value')+': '+formatMeasure(mass,10)+' M☉';
      $('#bhSlider').value=String(Math.log10(mass));
      $('#bhSlider').setAttribute('aria-valuetext',formatMeasure(mass,10)+' M☉');
      const c=compareSizes(h.diameterKm,ref);
      $('#bhReferenceBars').innerHTML=barMarkup(t('model'),h.diameterKm,c.first,'first')+
        barMarkup(t(reference),ref,c.second,'reference');
      const ordered=h.diameterKm>=ref ? t('model')+' / '+t(reference):t(reference)+' / '+t('model');
      $('#bhReferenceRatio').textContent=ordered+' ≈ '+formatMeasure(c.ratio,5)+'×';
      $('#bhError').textContent='';
      field.removeAttribute?.('aria-invalid');
    }catch{
      for(const id of ['#bhDiameter','#bhRadius','#bhAU','#bhMassRead','#bhReferenceRatio']) $(id).textContent='—';
      $('#bhReferenceBars').innerHTML='';
      $('#bhError').textContent=t('invalid');
      field.setAttribute('aria-invalid','true');
    }
  }
  function select(a,b){
    if(!blackHoleById(a)||!blackHoleById(b))throw new RangeError('Unknown black hole');
    first=a;second=b;
    $('#bhFirst').value=a;$('#bhSecond').value=b;
    updateComparison();
  }
  function setMass(value){
    massText=String(value);
    $('#bhMass').value=massText;
    updateLab();
  }
  function setReference(value){
    if(!Object.hasOwn(REFERENCE_DIAMETERS,value))throw new RangeError('Unknown reference');
    reference=value;$('#bhReference').value=reference;updateLab();
  }
  function render(){
    // Keep the section's panel elements connected so the shared language
    // layout can restore the visible scroll anchor. Replace their contents
    // (and controls) and then restore the user's selections.
    const root=$('#cosmic-black-holes'), markup=explorerMarkup();
    if(root.ownerDocument && root.children.length){
      const translated=root.ownerDocument.createElement('div');
      translated.innerHTML=markup;
      const panels=[...root.children];
      if(panels.length===translated.children.length){
        panels.forEach((panel,i)=>{panel.innerHTML=translated.children[i].innerHTML});
      }else root.innerHTML=markup;
    }else root.innerHTML=markup;
    $('#bhNav').textContent=t('nav');
    $('#bhFirst').value=first;$('#bhSecond').value=second;
    $('#bhMass').value=massText;$('#bhReference').value=reference;
    $('#bhFirst').addEventListener('change',e=>select(e.target.value,second));
    $('#bhSecond').addEventListener('change',e=>select(first,e.target.value));
    $('#bhSwap').addEventListener('click',()=>select(second,first));
    $('#bhMass').addEventListener('input',e=>{massText=e.target.value;updateLab()});
    $('#bhSlider').addEventListener('input',e=>setMass(massAtPosition(Number(e.target.value))));
    $('#bhReference').addEventListener('change',e=>setReference(e.target.value));
    $('#bhOne').addEventListener('click',()=>setMass(1));
    $('#bhTen').addEventListener('click',()=>setMass(10));
    $('#bhSgr').addEventListener('click',()=>setMass(blackHoleById('sagittarius-a').massSolar));
    $('#bhM87').addEventListener('click',()=>setMass(blackHoleById('m87').massSolar));
    updateComparison();updateLab();
  }
  render();
  return {render,select,setMass,setReference,getState:()=>({first,second,massText,reference})};
}
