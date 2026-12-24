import { BLACK_HOLES, blackHoleById } from '../../data/black-holes/index.js';
import { localized, optionList, formatMeasure } from '../cosmic/shared.js';
import { bhText as t } from './i18n.js';
import { horizon, MIN_MASS, MAX_MASS, REFERENCE_DIAMETERS } from './math.js';

const km = value => formatMeasure(value,5)+' km';
const options = () => optionList(BLACK_HOLES);
const source = (url,label) => '<a href="'+url+'" target="_blank" rel="noopener noreferrer">'+label+' ↗</a>';
const stat = (label,value) => '<div><dt>'+label+'</dt><dd>'+value+'</dd></div>';

function card(o){
  return `<article class="bh-card">
    <div class="bh-photo"><img src="${o.image}" alt="${localized(o.imageAlt)}" loading="lazy" decoding="async"></div>
    <div class="bh-card-content"><small class="bh-accent">${localized(o.host)}</small>
    <h4>${localized(o)}</h4><small class="bh-release">${t('released')}: ${localized(o.release)}</small>
    <dl class="cosmic-pair bh-stats">
      ${stat(t('mass'),'≈ '+formatMeasure(o.massSolar)+' M☉')}
      ${stat(t('distance'),'≈ '+formatMeasure(o.distanceLy)+' ly')}
      ${stat(t('horizon'),'≈ '+km(horizon(o.massSolar).diameterKm))}
    </dl>
    <p>${localized(o.description)}</p>
    <div class="bh-credit">${t('photoCredit')}: <strong>${o.credit}</strong> · ${source('https://creativecommons.org/licenses/by/4.0/',t('license'))}</div>
    <div class="cosmic-sources">${source(o.imageSource,t('original'))}${source(o.source,t('source'))}</div></div>
  </article>`;
}

export function explorerMarkup(){
  return `<div class="cosmic-heading"><h3>${t('title')}</h3><p>${t('intro')}</p></div>
    <div class="bh-catalog">${BLACK_HOLES.map(card).join('')}</div>
    <p class="cosmic-muted bh-photo-note">${t('photoNote')}</p>
    <article class="panel cosmic-panel bh-comparison">
      <h4>${t('compare')}</h4>
      <div class="cosmic-form bh-compare-fields">
        <label><span>${t('first')}</span><select id="bhFirst">${options()}</select></label>
        <button type="button" id="bhSwap" class="cosmic-icon-btn">${t('swap')}</button>
        <label><span>${t('second')}</span><select id="bhSecond">${options()}</select></label>
        <div class="nebula-ratio bh-ratio"><small>${t('ratio')}</small><strong id="bhRatio" aria-live="polite"></strong><small id="bhRatioNames"></small></div>
      </div>
      <div class="bh-bars" id="bhCompareBars"></div><p class="cosmic-muted">${t('linear')}</p>
    </article>
    <article class="panel cosmic-panel bh-lab">
      <h4>${t('lab')}</h4><p class="bh-lab-intro">${t('labIntro')}</p>
      <div class="bh-lab-grid">
        <div class="bh-lab-controls">
          <label class="bh-label" for="bhMass">${t('massInput')}</label>
          <input id="bhMass" class="bh-number" type="number" min="${MIN_MASS}" max="${MAX_MASS}" step="any" inputmode="decimal" aria-describedby="bhError">
          <p id="bhError" class="bh-error" aria-live="polite"></p>
          <label class="bh-label" for="bhSlider">${t('slider')}</label>
          <input id="bhSlider" class="bh-slider" type="range" min="0" max="${Math.log10(MAX_MASS)}" step="0.01">
          <div class="bh-slider-labels"><span>${formatMeasure(MIN_MASS)} M☉</span><span>${formatMeasure(MAX_MASS)} M☉</span></div>
          <div class="cosmic-presets bh-presets">
            <button id="bhOne" type="button">${t('one')}</button><button id="bhTen" type="button">${t('ten')}</button>
            <button id="bhSgr" type="button">${localized(blackHoleById('sagittarius-a'))}</button><button id="bhM87" type="button">${localized(blackHoleById('m87'))}</button>
          </div>
          <div class="bh-formula"><span>rₛ = 2GM / c²</span><span>D = 2rₛ</span></div>
        </div>
        <div class="bh-lab-results">
          <div class="cosmic-result bh-primary-result"><small>${t('diameter')}</small><output id="bhDiameter" aria-live="polite"></output><p id="bhMassRead"></p></div>
          <dl class="cosmic-pair bh-lab-stats">${stat(t('radius'),'<span id="bhRadius"></span>')}${stat(t('au'),'<span id="bhAU"></span>')}</dl>
          <div class="cosmic-form"><label><span>${t('reference')}</span><select id="bhReference">${Object.keys(REFERENCE_DIAMETERS).map(k=>'<option value="'+k+'">'+t(k)+'</option>').join('')}</select></label></div>
          <div class="bh-bars" id="bhReferenceBars"></div><p class="bh-reference-ratio" id="bhReferenceRatio" aria-live="polite"></p>
          <p class="cosmic-muted">${t('linearLab')}</p>
        </div>
      </div>
      <p class="cosmic-muted bh-model-note">${t('note')}</p>
      <div class="cosmic-sources">${source('https://arxiv.org/abs/1510.07674',t('constants'))}${source('https://science.nasa.gov/universe/black-holes/anatomy/',t('anatomy'))}</div>
    </article>
    <article class="panel cosmic-panel bh-concepts"><h4>${t('concepts')}</h4>
      <div class="bh-concept-grid">${['event','disk','shadow','types'].map(k=>'<div><h5>'+t(k+'Title')+'</h5><p>'+t(k+'Text')+'</p></div>').join('')}</div>
      <div class="cosmic-sources">${source('https://science.nasa.gov/universe/black-holes/anatomy/',t('anatomy'))}${source('https://science.nasa.gov/universe/black-holes/types/',t('types'))}</div>
    </article>`;
}
export function barMarkup(label,value,fraction,kind='blackhole'){
  return `<div class="bh-bar-row"><div><strong>${label}</strong><span>${km(value)}</span></div><div class="cosmic-track bh-track"><span class="bh-fill bh-fill-${kind}" style="width:${fraction*100}%"></span></div></div>`;
}
