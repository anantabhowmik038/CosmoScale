export function compareNebulae(a,b){
  if(!(a?.extentLy>0&&b?.extentLy>0))throw new RangeError('Invalid nebula width');
  const max=Math.max(a.extentLy,b.extentLy),min=Math.min(a.extentLy,b.extentLy);
  return {ratio:max/min,first:a.extentLy/max,second:b.extentLy/max,big:a.extentLy>=b.extentLy?a:b,small:a.extentLy>=b.extentLy?b:a};
}
