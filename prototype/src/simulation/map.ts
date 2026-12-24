import { X, Z, shape, visits, checkFloor } from "../tanks/geometry";
export { X, Z };
import { validateItems, access } from "../building/grid";
import { seat, tile } from "../../../src/interior";
import { extensions } from "../../../src/expansion";
import type { Collection } from "../bridge/convert";
export type Point = { x: number; z: number };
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
    blocked = validateItems(items, last);

  const tanks = s.tanks.flatMap((t, i) =>
    (t.wing ?? 0) === wing ? [shape(t, s.fleet.active[i], i)] : [],
  );
  const stops: Stop[] = [12, 14, 16].map((c) => ({
    cell: tile(c, 0),
    index: -1,
    angle: Math.PI,
  }));
  const seats: Stop[] = [],
    occupied = new Set<number>(),
    approaches = new Set<number>();
  for (const b of tanks) {
    const t = s.tanks[b.index];
    checkFloor(t, b.asset, last, 0, occupied, blocked);
    for (const { col, row, angle } of visits(t, b.asset)) {
      if (col < 0 || col > 28 || row < 0 || row > last)
        throw Error("观赏点越界，请预留通道");
      const cell = tile(col, row);
      if (approaches.has(cell)) throw Error("观赏点重叠，请错开展缸");
      approaches.add(cell);
      if (s.exhibits[b.index].residents.length)
        stops.push({
          cell,
          index: b.index,
          angle,
        });
    }
  }
  for (const cell of occupied) blocked.add(cell);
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
        ...access(a, last),
        index: -2,
        seat: { x: X(a.col), z: Z(a.row) },
      });
  const entrance = tile(12, last),
    exit = tile(18, last);
  if (blocked.has(entrance) || blocked.has(exit))
    throw Error("请勿堵住入口或出口通道");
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
    ...approaches,
    ...stops.map((p) => p.cell),
    ...seats.map((p) => p.cell),
  ].filter((cell) => !route(entrance, cell));
  if (unreachable.length)
    throw Error("展厅 " + (wing + 1) + " 通道被阻断，请避开观赏点与座位");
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
