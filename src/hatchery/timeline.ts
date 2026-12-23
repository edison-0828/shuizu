export const duration = 68;
export const intro = 20;
export const revealEnd = 32;
export const burstAt = (i: number) => intro + 4 * i + 1.55;
export const stages = ["配对", "产卵", "孵化", "破壳", "成长", "成年"];
export function stage(t: number) {
  return [4, 10, intro, revealEnd, duration].filter((v) => t >= v).length;
}
export function smooth(n: number) {
  const u = Math.min(1, Math.max(0, n));
  return u * u * (3 - 2 * u);
}
