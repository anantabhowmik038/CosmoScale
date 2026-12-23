// In size mode, a single sweep measures the larger diameter in units of
// the smaller diameter. Both body radii remain fixed at the common scale.
export function diameterMeasurement(r1, r2, progress, minTickSpacing = 7) {
  const unit = 2 * Math.min(r1, r2);
  const span = 2 * Math.max(r1, r2);
  const p = Math.max(0, Math.min(1, progress));
  const covered = span * p;
  // Suppress crowded ticks instead of implying that one mark = one diameter
  // when a small body is too tiny to resolve on the display.
  const ticks = unit >= minTickSpacing ? Array.from(
    {length: Math.max(0, Math.ceil(span / unit) - 1)}, (_, i) => (i + 1) * unit
  ) : [];
  return {unit, span, covered, ticks};
}

// A dashed true-diameter guide turns into a luminous measured ruler. A
// full tick always represents one small-body diameter; the last segment
// may be fractional. No rings are included in the measured length.
export function drawDiameterRuler(ctx, x, y, radius, measurement, active) {
  const start = x - radius, length = radius * 2;
  const measured = Math.min(length, measurement.covered);
  ctx.save();
  ctx.lineWidth = 1;
  ctx.strokeStyle = '#7f9bc655';
  ctx.setLineDash([3, 5]);
  ctx.beginPath();
  ctx.moveTo(start, y);
  ctx.lineTo(start + length, y);
  ctx.stroke();
  ctx.setLineDash([]);
  if (active) {
    ctx.strokeStyle = '#87a4d9';
    for (const offset of [0, ...measurement.ticks.filter(t => t < length - 1e-7), length]) {
      ctx.strokeStyle = offset <= measured + 1e-7 ? '#c6e6ff' : '#7088ac';
      ctx.beginPath();
      ctx.moveTo(start + offset, y - 4);
      ctx.lineTo(start + offset, y + 4);
      ctx.stroke();
    }
    if (measured > 0) {
      ctx.strokeStyle = '#8edfff';
      ctx.lineWidth = 2.5;
      ctx.shadowColor = '#70c9ff';
      ctx.shadowBlur = 7;
      ctx.beginPath();
      ctx.moveTo(start, y);
      ctx.lineTo(start + measured, y);
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.fillStyle = '#e3f7ff';
      ctx.beginPath();
      ctx.arc(start + measured, y, 2.3, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}
