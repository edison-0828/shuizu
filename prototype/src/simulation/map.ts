import { blocks, seat, tile } from "../../../src/interior";
import { extensions } from "../../../src/expansion";
import type { Collection } from "../bridge/convert";
export type Point = { x: number; z: number };
export const X = (c: number) => (c - 14) * 0.73,
  Z = (r: number) => -1.92 + r * 0.74;
export const position = (cell: number) => ({
  x: X(cell % 29),
  z: Z(Math.floor(cell / 29)),
});
export type Stop = { cell: number; index: number; angle: number; seat?: Point };
export function layout(s: Collection, sample: boolean) {
  const wing = s.wing ?? 0,
    last = 10 + (sample ? 0 : 5 * extensions(s.rank)),
    front = Z(last),
    extra = front - 5.48 + 0.95;
  const items = s.rooms?.[wing]?.items ?? [],
    blocked = blocks(items);
  const tanks = s.tanks.flatMap((t, i) => {
    if ((t.wing ?? 0) !== wing) return [];
    const round = sample && i === 1;
    const x = sample ? (i ? 7 : -7) : X(t.col),
      z = sample ? 1.84 : Z(t.row - 0.5);
    return [
      {
        x,
        z,
        w: sample ? (round ? 3.8 : 4.6) : 2.12,
        d: sample ? (round ? 3.8 : 3.3) : 1.34,
        h: sample ? (round ? 3.88 : 3.1) : 1.56 + t.level * 0.31,
        focus: round ? 5 : 2,
        index: i,
      },
    ];
  });
  const stops: Stop[] = [12, 14, 16].map((c) => ({
    cell: tile(c, 0),
    index: -1,
    angle: Math.PI,
  }));
  const seats: Stop[] = [];
  for (const b of tanks) {
    if (s.exhibits[b.index].residents.length) {
      if (sample)
        for (const r of [3, 5, 7])
          stops.push({
            cell: tile(b.index ? 20 : 9, r),
            index: b.index,
            angle: b.index ? Math.PI / 2 : -Math.PI / 2,
          });
      else
        for (const offset of [-1, 0, 1])
          stops.push({
            cell: tile(s.tanks[b.index].col + offset, s.tanks[b.index].row + 1),
            index: b.index,
            angle: Math.PI + offset * 0.42,
          });
    }
    for (let r = 0; r <= last; r++)
      for (let c = 0; c < 29; c++)
        if (
          Math.abs(X(c) - b.x) < b.w / 2 + 0.36 &&
          Math.abs(Z(r) - b.z) < b.d / 2 + 0.36
        )
          blocked.add(tile(c, r));
  }
  for (const side of [-1, 1]) {
    const c = 14 + side * 9;
    seats.push({
      cell: tile(c, last),
      index: -2,
      angle: Math.PI,
      seat: { x: X(c), z: front + 1.08 },
    });
  }
  for (const a of items)
    if (seat(a.kind))
      seats.push({
        cell: tile(a.col, a.row + 1),
        index: -2,
        angle: 0,
        seat: { x: X(a.col), z: Z(a.row) },
      });
  if (sample)
    for (let r = 0; r <= last; r++)
      for (let c = 0; c < 29; c++) if (c < 3 || c > 25) blocked.add(tile(c, r));
  const entrance = tile(12, last),
    exit = tile(18, last);
  function route(start: number, end: number, avoid?: Set<number>) {
    if (blocked.has(start) || blocked.has(end)) return null;
    const parent = new Int32Array(29 * (last + 1)).fill(-1),
      queue = [start];
    parent[start] = start;
    for (const a of queue) {
      if (a === end) {
        const result: number[] = [];
        for (let n = end; n !== start; n = parent[n]) result.push(n);
        return result.reverse();
      }
      for (const b of [a - 29, a + 29, a - 1, a + 1]) {
        if (
          parent[b] !== -1 ||
          (b !== end && avoid?.has(b)) ||
          blocked.has(b) ||
          Math.abs((a % 29) - (b % 29)) > 1
        )
          continue;
        parent[b] = a;
        queue.push(b);
      }
    }
    return null;
  }
  const unreachable = [
    exit,
    ...stops.map((p) => p.cell),
    ...seats.map((p) => p.cell),
  ].filter((cell) => !route(entrance, cell));
  if (unreachable.length)
    throw Error("展厅 " + (wing + 1) + " 通道被阻断，请检查原版布局");
  return {
    tanks,
    seats,
    stops,
    items,
    front,
    extra,
    entrance,
    exit,
    route,
    blocked,
    last,
  };
}
export type Floor = ReturnType<typeof layout>;
