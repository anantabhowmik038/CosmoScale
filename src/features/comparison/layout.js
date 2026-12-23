// The ring mesh reaches twice Saturn's body radius, plus its outer stroke.
// Use a conservative circular bound to keep the entire tilted ellipse inside the canvas.
export const SATURN_RING_EXTENT=2.016;
export function bodyVisualExtent(body){return body.id==='saturn'?SATURN_RING_EXTENT:1}
export function sizeLayout(w,h,first,second){
  const maxR=Math.max(first.r,second.r), ratios=[first.r/maxR,second.r/maxR],
    centers=[w*.26,w*.74], padding=Math.min(14,w*.035), gap=Math.min(20,w*.05),
    extents=[ratios[0]*bodyVisualExtent(first),ratios[1]*bodyVisualExtent(second)];
  // A single scale for both bodies preserves their true diameter ratio, even with rings.
  const radius=Math.max(0,Math.min(w*.185,h*.28,
    (Math.min(centers[0],w-centers[0])-padding)/extents[0],
    (Math.min(centers[1],w-centers[1])-padding)/extents[1],
    (centers[1]-centers[0]-gap)/(extents[0]+extents[1])));
  return {x1:centers[0],x2:centers[1],cy:h*.55,r1:radius*ratios[0],r2:radius*ratios[1],diam:2*radius};
}
export function volumeRadius(w,h,body){
  const padding=Math.min(14,w*.035);
  return Math.max(0,Math.min(w*.33,h*.285,(w/2-padding)/bodyVisualExtent(body)));
}
