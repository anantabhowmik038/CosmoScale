// Preserve the visible content block, rather than an absolute scroll coordinate,
// when translated text naturally wraps to a different number of lines.
const BLOCKS = [
  'main > section','.section-intro','.section-title','.workspace','.atlas','#detail',
  '.galaxy-workspace','.gal-distance-panel','#galaxyCards','.galaxy-future','.galaxy-sources',
  '.cosmic-heading','.cosmic-panel','.bh-catalog','.moon-toolbar','.moon-grid','.moon-calendar-panel','.sun-toolbar','.sun-grid','.sun-calendar-panel','.science-grid','.site-footer',
].join(',');

export function visibleAnchor(blocks, referenceY) {
  let best=null, bestTop=-Infinity, next=null, nextTop=Infinity;
  for (const el of blocks) {
    const rect=el.getBoundingClientRect();
    // Section headings just below the header are the destination when using nav links.
    if(rect.top>referenceY && rect.top<=referenceY+120 && rect.top<nextTop) {
      next=el;nextTop=rect.top;
    }
    if(rect.top<=referenceY && rect.bottom>referenceY && rect.top>=bestTop) {
      best=el;bestTop=rect.top;
    }
  }
  if(next && (!best || referenceY-bestTop>120))return {element:next,top:nextTop};
  return best ? {element:best,top:bestTop}:null;
}

export function scrollDelta(anchor) {
  return anchor?.element.isConnected ? anchor.element.getBoundingClientRect().top-anchor.top : 0;
}

export function installLanguageLayout(doc,win) {
  let pending=null;
  doc.addEventListener('click',event=>{
    const button=event.target.closest?.('.lang button');
    if(!button||!['en','bn'].includes(button.id)||doc.documentElement.lang===button.id)return;
    if(pending!==null)win.cancelAnimationFrame(pending);
    const header=doc.querySelector('.header');
    const referenceY=Math.max(0,header?.getBoundingClientRect().bottom??0)+12;
    const anchor=visibleAnchor(doc.querySelectorAll(BLOCKS),referenceY);
    if(!anchor)return;
    // Language handlers and MutationObservers render synchronously before this frame.
    pending=win.requestAnimationFrame(()=>{
      pending=null;
      const delta=scrollDelta(anchor);
      if(Math.abs(delta)>1)win.scrollBy({top:delta,left:0,behavior:'instant'});
    });
  },true);
}
if(typeof document!=='undefined'&&typeof window!=='undefined'&&document.addEventListener)installLanguageLayout(document,window);
