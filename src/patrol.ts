const { sin, cos } = Math;
export function whalePose(t: number) {
  const p = t * 0.255 - 0.46;
  return {
    x: 202 - 79 * sin(p),
    phase: p,
    depth: cos(p),
    lift: sin(t * 0.64) * 5 + sin(p * 2) * 5,
  };
}
