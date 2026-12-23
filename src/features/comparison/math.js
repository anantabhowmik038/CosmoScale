// The radii are given in km. Ratios are dimensionless.
export function compareBodies(x, y) {
  const big = x.r >= y.r ? x : y;
  const small = x.r >= y.r ? y : x;
  const dr = big.r / small.r;
  return { x, y, big, small, dr, vr: dr ** 3 };
}
