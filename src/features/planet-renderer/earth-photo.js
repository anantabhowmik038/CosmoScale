// NASA/JSC astronaut photograph AS17-148-22727, 7 December 1972.
// The original full-disc JPEG is bundled locally; crop only surrounding space.
// https://science.nasa.gov/resource/the-blue-marble/
export const EARTH_PHOTO = Object.freeze({
  url: new URL('../../assets/planets/earth-blue-marble.jpg', import.meta.url).href,
  source: 'https://science.nasa.gov/resource/the-blue-marble/',
  credit: 'NASA Johnson Space Center · Apollo 17 (1972)',
  // Measured disc bounds in the bundled 1200 × 1200 rendition.
  crop: Object.freeze([34/1200,32/1200,1124/1200,1132/1200])
});

let photo = null;
let pending = null;

export function earthPhotoReady(){return photo !== null;}

// Preload before drawing the first frame. On failure/timeout retain the existing
// procedural visual so a missing image cannot block the website.
export function preloadEarthPhoto(ImageType = globalThis.Image, timeoutMs = 4000){
  if(photo) return Promise.resolve(true);
  if(pending) return pending;
  if(typeof ImageType !== 'function') return Promise.resolve(false);
  pending = new Promise(resolve=>{
    const img = new ImageType();
    let settled = false;
    const timer = setTimeout(()=>finish(false), timeoutMs);
    function finish(ok){
      if(settled) return;
      settled = true;
      clearTimeout(timer);
      img.onload = img.onerror = null;
      if(ok) photo = img;
      resolve(ok);
    }
    img.onload = ()=>finish(img.naturalWidth > 0 && img.naturalHeight > 0);
    img.onerror = ()=>finish(false);
    img.src = EARTH_PHOTO.url;
  }).finally(()=>{pending=null});
  return pending;
}

// Fit the photographed disc to exactly the requested comparison radius.
// The surrounding black space is clipped, never painted over the star field.
export function drawEarthPhoto(ctx,x,y,r){
  if(!photo || !(r>0)) return false;
  const [sx,sy,sw,sh] = EARTH_PHOTO.crop;
  ctx.save();
  ctx.beginPath();
  ctx.arc(x,y,r,0,Math.PI*2);
  ctx.clip();
  ctx.drawImage(photo,sx*photo.naturalWidth,sy*photo.naturalHeight,
    sw*photo.naturalWidth,sh*photo.naturalHeight,x-r,y-r,2*r,2*r);
  ctx.restore();
  return true;
}
