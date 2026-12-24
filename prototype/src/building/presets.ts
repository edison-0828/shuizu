import type { Plan } from "./project";
import { tile } from "../../../src/interior";
import type { Record3D } from "../bridge/storage";

// Only the two original demo footprints are guaranteed to fit both routes.
export function canTour(r: Record3D) {
  const [left, right] = r.save.fleet.active;
  return r.sample && left?.spec === "long" && right?.spec === "cylinder";
}
export function tour(plan: Plan, corridor: boolean) {
  const [left, right] = plan.poses;
  const room = (plan.room = { items: [], base: 0, tiles: {} } as Plan["room"]);
  const put = (kind: number, col: number, row: number, turn = 0) =>
    room.items.push({ kind, col, row, turn });
  if (corridor) {
    Object.assign(left, { col: 6, row: 8, turn: 1 });
    Object.assign(right, { col: 22, row: 7, turn: 3 });
    for (let r = 0; r < 10; r++)
      for (let c = 11; c <= 17; c++)
        room.tiles[tile(c, r)] =
          c === 11 || c === 17 || r === 0 || r === 9 ? 5 : 2;
    for (const s of [-1, 1]) {
      const x = 14 + 4 * s;
      put(3, x, 5, s < 0 ? 1 : 3);
      put(7, x, 2);
      put(6, x, 8);
      put(1, 14 + s * 5, 8);
      put(0, 14 + s * 5, 2);
      put(0, 14 + s * 12, 5);
    }
  } else {
    Object.assign(left, { col: 5, row: 5, turn: 0 });
    Object.assign(right, { col: 23, row: 5, turn: 0 });
    for (let r = 0; r < 10; r++)
      for (let c = 0; c < 29; c++) {
        const radius = Math.hypot(c - 14, r - 5);
        if (radius >= 3.6 && radius < 5.8)
          room.tiles[tile(c, r)] = radius >= 5.15 ? 3 : 2;
        if ((c < 9 || c > 19) && (r === 7 || r === 8))
          room.tiles[tile(c, r)] = r === 7 ? 2 : 3;
      }
    for (const s of [-1, 1]) {
      put(4, 14 + s * 3, 7);
      put(7, 14 + s * 5, 7);
      put(1, 14 + s * 6, 7);
      put(0, 14 + s * 5, 2);
      put(6, 14 + s * 4, 2);
      put(0, 14 + s * 12, 7);
    }
  }
}
