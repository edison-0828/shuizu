export type Kit = { active: number[]; levels: number[][]; zone: number };
export const freshKit = (): Kit => ({
  active: [0, 0, 0],
  levels: [
    [1, 1, 0],
    [1, 1, 0],
    [1, 1, 0],
  ],
  zone: 0,
});
export const categories = ["鱼竿", "鱼线", "鱼饵"];
export const items = [
  ["金竹竿", "潮汐软竿", "赤焰快竿"],
  ["银丝线", "碧波弹力线", "紫晶编织线"],
  ["鲜虾饵", "萤光藻饵", "珍珠贝饵"],
];
export const colors = [
  ["#ffcc5a", "#44f8d9", "#ff6654"],
  ["#eafffc", "#55ffe6", "#f8a1ff"],
  ["#ff894f", "#70ffad", "#ffb6f5"],
];
export const price = (level: number) => [45, 12, 25, 45, 75][level] ?? 0;
export function bonus(slot: number, id: number, lv: number) {
  const n = Math.max(1, lv) - 1;
  return [
    [7 * n, 20 + 10 * n, 15 + 6 * n],
    [8 * n, 10 + 5 * n, 5 + 2 * n],
    [10 * n, 25 + 10 * n, 5 + 3 * n],
  ][slot][id];
}
export function description(slot: number, id: number, lv: number) {
  const b = bonus(slot, id, lv);
  if (!b) return ["标准收线速度", "标准过载容忍", "标准等鱼时间"][slot];
  return [
    ["收线速度 +" + b + "%", "提竿窗口 +" + b + "%", "收线速度 +" + b + "%"],
    ["过载容忍 +" + b + "%", "卸力速度 +" + b + "%", "受力减免 " + b + "%"],
    [
      "等鱼时间 −" + b + "%",
      "稀有鱼种权重 +" + b + "%",
      "稀有花色概率 " + (12 + b) + "%",
    ],
  ][slot][id];
}
export function stats(k: Kit) {
  const [rod, line, bait] = k.active;
  const [r, l, b] = k.active.map(
    (id, i) => bonus(i, id, k.levels[i][id]) / 100,
  );
  return {
    rod,
    line,
    bait,
    speed: rod === 1 ? 1 : 1 + r,
    window: rod === 1 ? 1 + r : 1,
    limit: line === 0 ? 1 + l : 1,
    relief: line === 1 ? 1 + l : 1,
    load: line === 2 ? 1 - l : 1,
    wait: bait === 0 ? 1 - b : 1,
    rare: bait === 1 ? 1 + b : 1,
    colour: 0.12 + (bait === 2 ? b : 0),
  };
}
