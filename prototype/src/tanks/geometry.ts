import { types, type Asset } from "./catalog";
import type { Tank } from "../../../src/hall";
export const X = (c: number) => (c - 14) * 0.73,
  Z = (r: number) => -1.92 + r * 0.74;
import { direction } from "../building/grid";
export function span(a: Asset) {
  const { cols, rows } = types[a.spec];
  return (a.turn ?? 0) % 2 ? { cols: rows, rows: cols } : { cols, rows };
}
export const yaw = (a: Asset) => ((a.turn ?? 0) * Math.PI) / 2;
export function shape(t: Tank, a: Asset, index: number) {
  const { cols, rows } = types[a.spec],
    round = a.spec === "cylinder";
  return {
    index,
    x: X(t.col + (span(a).cols % 2 ? 0 : 0.5)),
    z: Z(t.row - (span(a).rows - 1) / 2),
    w: cols * 0.73 - 0.25,
    d: round ? cols * 0.73 - 0.25 : rows * 0.74 - 0.25,
    h: 1.43 + 0.26 * a.level + 0.24 * (rows - 2) + (round ? 0.5 : 0),
    focus: round ? 5 : 2,
    asset: a,
  };
}
export function bounds(t: Tank, a: Asset) {
  const { cols, rows } = span(a),
    half = Math.floor((cols - 1) / 2);
  return {
    left: t.col - half,
    right: t.col - half + cols - 1,
    top: t.row - rows + 1,
    bottom: t.row,
  };
}
export function visits(t: Tank, a: Asset) {
  const { left, right, top, bottom } = bounds(t, a);
  const [dx, dy] = direction(a.turn),
    half = (types[a.spec].cols - 1) / 2;
  const step = half >= 3 ? 2 : 1;
  const list = [];
  for (let n = -Math.floor(half / step) * step; n <= half; n += step) {
    const col = dx ? (dx > 0 ? right + 1 : left - 1) : t.col + n * dy;
    const row = dy
      ? dy > 0
        ? bottom + 1
        : top - 1
      : (top + bottom) / 2 - n * dx;
    list.push({ col, row, angle: Math.PI + yaw(a) + n * 0.142 });
  }
  return list;
}
export function checkFloor(
  t: Tank,
  a: Asset,
  last: number,
  wing: number,
  occupied: Set<number>,
  furniture: Set<number>,
) {
  const { left, right, top, bottom } = bounds(t, a);
  if (
    !Number.isInteger(t.row) ||
    !Number.isInteger(t.col) ||
    left < 0 ||
    right > 28 ||
    t.col < 1 ||
    t.col > 27 ||
    top < 1 ||
    bottom > last - 2 ||
    bottom < 3
  )
    throw Error(a.id + " 越界，请给主缸和出入口留出通道");
  for (let row = top; row <= bottom; row++)
    for (let col = left; col <= right; col++) {
      const cell = row * 29 + col,
        key = wing * 2000 + cell;
      if (occupied.has(key)) throw Error(a.id + " 与其他展缸重叠");
      if (furniture.has(cell)) throw Error(a.id + " 与家具重叠");
      occupied.add(key);
    }
}
