import { BODIES, byId } from '../../data/solar-system.js';
import { $, reducedMotion } from '../../shared/dom.js';
import { lang, t, name, li, num } from '../../i18n/index.js';
import { thumb } from '../planet-renderer/index.js';

export function createPlanetExplorer({ compare }) {
let selected='earth';
const reduced = reducedMotion();
function renderAtlas(){let el=$('#atlas');el.innerHTML=BODIES.map(o=>`<button class="planet-card ${o.id===selected?'selected':''}" data-id="${o.id}" aria-pressed="${o.id===selected}"><canvas width="120" height="120" aria-hidden="true"></canvas><strong>${name(o)}</strong><small>${o.type[li()]}</small></button>`).join('');el.querySelectorAll('button').forEach(btn=>{thumb(btn.querySelector('canvas'),byId(btn.dataset.id));btn.addEventListener('click',()=>{selected=btn.dataset.id;el.querySelectorAll('button').forEach(c=>{const v=c.dataset.id===selected;c.classList.toggle('selected',v);c.setAttribute('aria-pressed',v)});renderDetail();$('#detail').scrollIntoView({behavior:reduced?'instant':'smooth',block:'nearest'})})});renderDetail()}
function renderDetail(){let o=byId(selected);$('#detail').innerHTML=`<div class="detail-art"><canvas id="detailPlanet" width="256" height="256" aria-label="${name(o)}"></canvas></div><div><span class="type">${o.type[li()]}</span><h3>${name(o)} <span style="font-size:15px;color:#9cadd0;font-weight:500">${lang==='en'?o.bn:o.en}</span></h3><p><strong>${o.fact[li()]}</strong></p><p><b>${t('history')}:</b> ${o.history[li()]}</p><div class="facts"><div class="fact"><small>${t('diameter')}</small><b>${num(o.r*2)} ${t('km')}</b></div><div class="fact"><small>${t('mass')}</small><b>${num(o.mass,3)} × 10²⁴ kg</b></div><div class="fact"><small>${t('orbit')}</small><b>${o.period?num(o.period,1)+' '+t('days'):t('noOrbit')}</b></div><div class="fact"><small>${t('gravityAcceleration')}</small><b>${num(o.gravity,1)} m/s²</b><small>${num(o.gravity/byId('earth').gravity,2)}× ${t('gravityEarth')}</small></div></div><div class="detail-actions"><button class="compare-btn" id="compareDetail">${o.id==='earth'?t('compareSun'):t('compareEarth')}</button><a href="${o.url||'https://science.nasa.gov/'+o.id+'/'}" target="_blank" rel="noopener">${t('readNASA')} ↗</a><a href="#cosmic-gravity">${t('cosmicGravity')} ↗</a></div></div>`;thumb($('#detailPlanet'),o);$('#compareDetail').addEventListener('click',()=>{compare(o.id,o.id==='earth'?'sun':'earth');$('#compare').scrollIntoView({behavior:reduced?'instant':'smooth'})})}
renderAtlas();
return { renderAtlas, renderDetail };
}
