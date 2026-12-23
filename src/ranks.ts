import { levelIncome, reward, xpGoal } from "./economy";
import type { Ledger, Tank } from "./hall";
export const wings = [
  {
    at: 1,
    name: "海风大厅",
    title: "海边小鱼馆",
    tank: "海蓝缸",
    light: "#63edff",
    dark: "#11658e",
  },
  {
    at: 5,
    name: "珊瑚花园",
    title: "人气水族馆",
    tank: "绯珊瑚缸",
    light: "#ffad92",
    dark: "#a54360",
  },
  {
    at: 10,
    name: "翡翠藻林",
    title: "海洋探索馆",
    tank: "翡翠缸",
    light: "#80ffd2",
    dark: "#127765",
  },
  {
    at: 15,
    name: "月光水母厅",
    title: "珍稀鱼类馆",
    tank: "月晶缸",
    light: "#dabaff",
    dark: "#6141aa",
  },
  {
    at: 20,
    name: "深海遗迹",
    title: "海洋博物馆",
    tank: "沉金缸",
    light: "#ffd26b",
    dark: "#98612e",
  },
  {
    at: 30,
    name: "极光鲸湾",
    title: "梦幻海洋世界",
    tank: "极光缸",
    light: "#99ffff",
    dark: "#3856c4",
  },
];
export const wingOf = (t: Tank) => t.wing ?? 0;
export const maxRank = 30;
export const threshold = xpGoal;
export const prize = reward;
export const wingCount = (rank: number) =>
  wings.filter((w) => w.at <= rank).length;
export const rankBonus = levelIncome;

// Derive progress from durable, monotonic milestones. Moving fish or rebuilding
// the view must never grant XP twice. Legacy saves retain their lifetime stats.
export function experience(s: Ledger) {
  return (
    (s.legacyXp ?? 0) +
    s.tickets * 2 +
    s.photos +
    s.hatched * 8 +
    (s.best?.filter(Boolean).length ?? 0) * 24 +
    s.tanks.reduce((n, t) => n + (t.level - 1) * 12, 0) +
    Math.max(0, s.tanks.length - 2) * 18
  );
}
