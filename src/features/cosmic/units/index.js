import { $ } from '../../../shared/dom.js';
import { t } from '../../../i18n/index.js';
import { UNITS,unitById } from '../../../data/cosmic/units.js';
import { optionList,localized,formatMeasure } from '../shared.js';
import { convertDistance } from './math.js';

export function createUnitConverter(){
  let amount='1',from='ly',to='km';
  function update(){
    try{
      if(!amount.trim())throw new RangeError();
      const n=convertDistance(Number(amount),from,to);
      $('#unitResult').textContent=formatMeasure(n,14)+' '+unitById(to).symbol;
      $('#unitEquation').textContent=formatMeasure(Number(amount))+' '+unitById(from).symbol+' ≈ '+formatMeasure(n,14)+' '+unitById(to).symbol;
      $('#unitResult').removeAttribute?.('aria-invalid');
    }catch{
      $('#unitResult').textContent='—';$('#unitEquation').textContent=t('cosmicInvalid');$('#unitResult').setAttribute('aria-invalid','true');
    }
  }
  function render(){
    for(const id of ['#unitFrom','#unitTo'])$(id).innerHTML=optionList(UNITS);
    $('#unitFrom').value=from;$('#unitTo').value=to;$('#unitAmount').value=amount;
    $('#unitReference').innerHTML=UNITS.filter(u=>u.id!=='km').map(u=>'<div><span>'+localized(u)+' <small>('+u.symbol+') </small></span><b>≈ '+formatMeasure(u.km,8)+' km</b></div>').join('');
    update();
  }
  function select(value,a,b){amount=String(value);from=a;to=b;render();}
  $('#unitAmount').addEventListener('input',e=>{amount=e.target.value;update()});
  $('#unitFrom').addEventListener('change',e=>{from=e.target.value;update()});
  $('#unitTo').addEventListener('change',e=>{to=e.target.value;update()});
  $('#unitSwap').addEventListener('click',()=>{[from,to]=[to,from];render()});
  $('#unitLyPreset').addEventListener('click',()=>select(1,'ly','km'));
  $('#unitAuPreset').addEventListener('click',()=>select(1,'au','lm'));
  $('#unitPcPreset').addEventListener('click',()=>select(1,'pc','ly'));
  render();
  return {render,select,getState:()=>({amount,from,to})};
}
