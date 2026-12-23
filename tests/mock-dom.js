import assert from 'node:assert/strict';

// A small deterministic DOM/Canvas test double: no browser or network required.
export function installMockDOM({width=850,height=460}={}) {
  let draws=0, nextFrame, cancelled=0;
  const mutationCallbacks=[], intersectionCallbacks=[], resizeCallbacks=[];
  const ctx=new Proxy({},{
    get(t,k){
      if(k==='createImageData') return (w,h)=>({data:new Uint8ClampedArray(w*h*4)});
      if(k==='createRadialGradient'||k==='createLinearGradient')return ()=>({addColorStop(){}});
      return (...args)=>{if(k==='fillRect'||k==='drawImage'){assert(args.slice(-4).filter(v=>typeof v==='number').every(Number.isFinite));draws++;}};
    },set(){return true}
  });
  class Element {
    constructor(){this.dataset={};this.style={};this.width=60;this.height=60;this.value='';this.listeners={};this.attrs={};this.parentElement={querySelector:()=>new Element()};this.classList={toggle:(key,v)=>this[key]=v}}
    getContext(){return ctx}
    getBoundingClientRect(){return {width,height}}
    querySelectorAll(){return []}
    querySelector(){return new Element()}
    setAttribute(k,v){this.attrs[k]=v}
    addEventListener(k,v){this.listeners[k]=v}
    scrollIntoView(){}
  }
  const elements=new Map();
  const get=id=>{if(!elements.has(id)){const e=new Element();if(id.startsWith('moonDay')){e.width=60;e.height=60}if(id==='moonCanvas'){e.width=640;e.height=640}elements.set(id,e)}return elements.get(id)};
  const translations=['nav','headline','scale','equal','variation','future','mw','m31'].map(key=>{const e=new Element();e.dataset.g=key;return e});
  const solarTranslations=['head','navCompare','brandSub','bodyCount'].map(key=>{const e=new Element();e.dataset.i=key;return e});
  const doc={
    documentElement:{lang:'en'},
    getElementById:get,
    querySelector:s=>s.startsWith('#')?get(s.slice(1)):get(s),
    querySelectorAll:s=>s==='[data-g]'?translations:s==='[data-i]'?solarTranslations:[],
    createElement:()=>new Element()
  };
  Object.assign(globalThis,{
    document:doc,window:{IntersectionObserver:true},matchMedia:()=>({matches:true}),
    localStorage:{getItem(){return null},setItem(){}},
    ResizeObserver:class{constructor(cb){resizeCallbacks.push(cb)}observe(){}},
    MutationObserver:class{constructor(cb){mutationCallbacks.push(cb)}observe(){}},
    IntersectionObserver:class{constructor(cb){intersectionCallbacks.push(cb)}observe(){}},
    devicePixelRatio:1,requestAnimationFrame(cb){nextFrame=cb;return 1},cancelAnimationFrame(){cancelled++}
  });
  return {get,doc,translations,solarTranslations,get draws(){return draws},get cancelled(){return cancelled},step(ts){nextFrame(ts)},mutation(){mutationCallbacks.forEach(cb=>cb())},intersection(entries){intersectionCallbacks.forEach(cb=>cb(entries))},resize(){resizeCallbacks.forEach(cb=>cb())}};
}
