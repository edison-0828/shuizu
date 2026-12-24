import {
  seat,
  tile,
  type Furnishing,
  type Interior,
} from "../../../src/interior";
export type Item = Furnishing & { turn?: number };
export type Room = Omit<Interior, "items"> & { items: Item[] };
export const axes = [
  [0, 1],
  [1, 0],
  [0, -1],
  [-1, 0],
];
export function direction(turn = 0) {
  if (!Number.isInteger(turn) || !axes[turn]) throw Error("朝向无效");
  return axes[turn];
}
export function cells(a: Item) {
  const [dx, dy] = direction(a.turn);
  return (seat(a.kind) ? [-1, 0, 1] : [0]).map((i) => ({
    col: a.col + i * dy,
    row: a.row - i * dx,
  }));
}
export function validateItems(items: Item[], last: number) {
  const blocked = new Set<number>();
  for (const a of items) {
    if (!Number.isInteger(a.kind) || a.kind < 0 || a.kind > 8)
      throw Error("家具类型无效");
    for (const { col, row } of cells(a)) {
      if (
        !Number.isInteger(col) ||
        !Number.isInteger(row) ||
        col < 0 ||
        col > 28 ||
        row < 0 ||
        row > last
      )
        throw Error("家具越界，请向内移动");
      const p = tile(col, row);
      if (blocked.has(p)) throw Error("家具重叠，请换个位置");
      blocked.add(p);
    }
  }
  return blocked;
}
export function access(a: Item, last: number) {
  const [dx, dy] = direction(a.turn),
    x = a.col + dx,
    y = a.row + dy;
  if (x < 0 || x > 28 || y < 0 || y > last) throw Error("座位前方需留出通道");
  return { cell: tile(x, y), angle: ((a.turn ?? 0) * Math.PI) / 2 };
}
