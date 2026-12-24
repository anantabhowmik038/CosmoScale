import { lang } from '../../i18n/index.js';
export const localized=value=>Array.isArray(value)?value[lang==='bn'?1:0]:value[lang];
export function formatMeasure(n,digits=10){
  if(!Number.isFinite(n))return '—';
  const scientific=n!==0&&(Math.abs(n)<1e-5||Math.abs(n)>=1e16);
  return new Intl.NumberFormat(lang==='bn'?'bn-BD':'en-US',{
    maximumSignificantDigits:digits,notation:scientific?'scientific':'standard'
  }).format(n);
}
export const optionList=items=>items.map(x=>'<option value="'+x.id+'">'+localized(x)+(x.symbol?' ('+x.symbol+')':'')+'</option>').join('');
