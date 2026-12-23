import { additions } from "./life/registry";
// IDs 0–5 are in existing save files. Keep IDs stable when adding species.
export const seas = ["阳光浅滩", "彩虹珊瑚礁", "海草森林"];
export const entries = [
  {
    name: "小丑鱼",
    alt: "雪绒",
    zones: [0, 1],
    speed: 36,
    lane: 392,
    habit: "喜欢在珊瑚附近结伴，短距离来回穿梭。",
  },
  {
    name: "蓝倒吊",
    alt: "极光",
    zones: [0, 1],
    speed: 49,
    lane: 295,
    habit: "常在中层巡游，遇到同伴会调整方向跟随。",
  },
  {
    name: "黄金蝶鱼",
    alt: "月白",
    zones: [0, 1],
    speed: 32,
    lane: 421,
    habit: "宽背鳍随水流轻摆，喜欢缓慢巡视礁石。",
  },
  {
    name: "紫拟雀鲷",
    alt: "落日",
    zones: [1, 2],
    speed: 56,
    lane: 468,
    habit: "偏爱低处的岩缝，受惊时会突然加速。",
  },
  {
    name: "飞鱼",
    alt: "星河",
    zones: [0],
    speed: 44,
    lane: 162,
    habit: "贴近水面蓄力，展开胸鳍跃出水面滑翔。",
  },
  {
    name: "红海金鱼",
    alt: "桃霜",
    zones: [0, 2],
    speed: 46,
    lane: 340,
    habit: "习惯在水流中上下摆动，常与同伴同行。",
  },
  {
    name: "旗镰鱼",
    alt: "金缕",
    zones: [1],
    speed: 31,
    lane: 330,
    habit: "背鳍拖着长长的飘带，常在礁顶结伴绕行。",
  },
  {
    name: "斑点鲀",
    alt: "蜜糖",
    zones: [0, 2],
    speed: 23,
    lane: 454,
    habit: "靠小鳍快速划水，常在沙床上方悬停。",
  },
  {
    name: "狮子鱼",
    alt: "冰焰",
    zones: [1],
    speed: 24,
    lane: 480,
    habit: "背刺呈扇形展开，沿珊瑚边缘慢慢滑行。",
  },
  {
    name: "绿鹦嘴鱼",
    alt: "翡翠",
    zones: [1, 2],
    speed: 40,
    lane: 406,
    habit: "偏爱礁石下层，游动时会不时低头探看。",
  },
  {
    name: "银梭鱼",
    alt: "幽蓝",
    zones: [2],
    speed: 73,
    lane: 230,
    habit: "体形细长，常在草丛上方沿直线快速掠过。",
  },
  {
    name: "火焰仙鱼",
    alt: "琉璃",
    zones: [2],
    speed: 43,
    lane: 352,
    habit: "喜欢在水草间穿行，游动时频繁变换高度。",
  },
  ...additions,
];
export const total = entries.length;
export const baseId = (id: number) => id % total;
export const morphs = ["原生色", "异色", "闪耀色", "幻彩色"];
export const accents = ["#89efce", "#b9adff", "#ffda72", "#ff9ddd"];
export const morphOf = (id: number) => Math.floor(id / total);
export const morphName = (id: number) => morphs[morphOf(id)];
export const kinds = [
  ...entries.map((e) => e.name),
  ...entries.map((e) => e.alt + "·" + e.name),
  ...entries.map((e) => "闪耀·" + e.name),
  ...entries.map((e) => "幻彩·" + e.name),
];
export function speciesCount(stock: number[]) {
  return entries.filter((_, i) => morphs.some((_, m) => stock[i + m * total]))
    .length;
}
export function population(zone: number) {
  const ids = entries
    .map((_, i) => i)
    .filter((i) => entries[i].zones.includes(zone));
  const pool = [...ids];
  while (pool.length < 15) {
    const k = ids[Math.floor(Math.random() * ids.length)];
    if (k !== 4) pool.push(k);
  }
  return pool.map((k) => k + (Math.random() < 0.06 ? total : 0));
}
