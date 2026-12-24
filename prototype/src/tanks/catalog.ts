import { extensions } from "../../../src/expansion";
import type { Ledger } from "../../../src/hall";
export const types = {
  standard: {
    name: "标准玻璃缸",
    cols: 3,
    rows: 2,
    capacity: [3, 5, 8, 12, 16],
    price: 90,
    factor: 1,
  },
  long: {
    name: "长条生态缸",
    cols: 7,
    rows: 3,
    capacity: [6, 10, 15, 22, 30],
    price: 430,
    factor: 1.65,
  },
  cylinder: {
    name: "圆柱水母缸",
    cols: 5,
    rows: 5,
    capacity: [5, 8, 11, 15, 20],
    price: 360,
    factor: 1.4,
  },
  panorama: {
    name: "巨型全景缸",
    cols: 11,
    rows: 4,
    capacity: [12, 19, 30, 44, 60],
    price: 1680,
    factor: 2.9,
  },
};
export type Spec = keyof typeof types;
export const specs = Object.keys(types) as Spec[];
export const tiers = [
  "木质小鱼缸",
  "精致玻璃缸",
  "高级生态缸",
  "豪华展示缸",
  "梦幻水晶缸",
];
export const lights = ["星云紫", "冰川蓝", "琥珀金"];
export type Asset = {
  id: string;
  turn?: number;
  spec: Spec;
  level: number;
  light: number;
};
export type Fleet = {
  version: 1;
  revision: number;
  active: Asset[];
  stock: Asset[];
  upgradeXP: number;
};
export type Installed = Ledger & { tankIds: string[]; fleet: Fleet };
export function limit(a: Asset, rank = 1) {
  // Keep extension rights even where the legacy capacity exceeds the new tier.
  return Math.max(
    types[a.spec].capacity[a.level - 1],
    a.level + 2 + extensions(rank),
  );
}
export function price(a: Asset) {
  return Math.round([60, 320, 840, 1820][a.level - 1] * types[a.spec].factor);
}
export function install(s: Installed, sample = false) {
  const fresh = !s.fleet;
  if (fresh)
    s.fleet = {
      version: 1,
      revision: 0,
      stock: [],
      active: s.tanks.map((t, i) => ({
        id: s.tankIds[i],
        spec: sample ? (i ? "cylinder" : "long") : "standard",
        level: t.level,
        light: 0,
      })),
      upgradeXP: s.tanks.reduce((v, t) => v + (t.level - 1) * 12, 0),
    };
  const f = s.fleet;
  if (
    f.version !== 1 ||
    !Number.isSafeInteger(f.revision) ||
    f.revision < 0 ||
    !Number.isSafeInteger(f.upgradeXP) ||
    f.upgradeXP < 0 ||
    !Array.isArray(f.active) ||
    !Array.isArray(f.stock) ||
    f.active.length !== s.tanks.length
  )
    throw Error("展缸资产版本或数量异常");
  const ids = new Set<string>();
  for (const [i, a] of [...f.active, ...f.stock].entries()) {
    if (
      !a ||
      typeof a.id !== "string" ||
      !/^T\d+$/.test(a.id) ||
      ids.has(a.id) ||
      !specs.includes(a.spec) ||
      !Number.isInteger(a.turn ?? 0) ||
      (a.turn ?? 0) < 0 ||
      (a.turn ?? 0) > 3 ||
      !Number.isInteger(a.level) ||
      a.level < 1 ||
      a.level > (fresh ? 3 : 5) ||
      !Number.isInteger(a.light) ||
      !lights[a.light]
    )
      throw Error("展缸编号、规格或等级异常");
    if (
      i < s.tanks.length &&
      (a.id !== s.tankIds[i] || a.level !== s.tanks[i].level)
    )
      throw Error("展缸资产与展位不匹配");
    ids.add(a.id);
  }
}
