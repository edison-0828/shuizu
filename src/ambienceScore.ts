import { decorBenefits } from "./economy";
import { cols, seat, tile, type Interior } from "./interior";
import { extensions } from "./expansion";
import type { Ledger } from "./hall";
import { wingCount } from "./ranks";
export type Highlight = { col: number; row: number; weight: number };
export function roomScore(room: Interior | undefined, rank = 1) {
  const items = room?.items ?? [],
    rows = 10 + 5 * extensions(rank);
  const floorAt = (x: number, y: number) =>
    room?.tiles[tile(x, y)] ?? room?.base ?? 0;
  let painted = 0;
  const patterns = new Set<number>();
  const spots: Highlight[] = [];
  for (let y = 0; y < rows; y++)
    for (let x = 0; x < cols; x++) {
      const k = floorAt(x, y);
      if (!k) continue;
      painted++;
      patterns.add(k);
      if (x % 5 === 2 && y % 4 === 2) spots.push({ col: x, row: y, weight: 1 });
    }
  if (painted && !spots.length) {
    const p = Number(Object.keys(room!.tiles).find((i) => room!.tiles[+i] > 0));
    if (Number.isFinite(p))
      spots.push({ col: p % cols, row: Math.floor(p / cols), weight: 1 });
  }
  const flooring = painted
    ? Math.min(
        16,
        Math.ceil((12 * painted) / (cols * rows)) +
          Math.min(4, (patterns.size - 1) * 2),
      )
    : 0;
  const category = (n: number) => {
    const group = items.filter((a) => Math.floor(a.kind / 3) === n);
    return Math.min(
      18,
      new Set(group.map((a) => a.kind)).size * 4 +
        Math.min(6, group.length * 2),
    );
  };
  const greenery = category(0),
    comfort = category(1),
    lighting = category(2);
  const lights = items.filter((a) => a.kind >= 6);
  const plants = items.filter((a) => a.kind < 3);
  let pairs = 0;
  for (const a of items) {
    if (seat(a.kind)) continue;
    const match = (a.kind < 3 ? lights : plants).some(
      (b) => (a.col - b.col) ** 2 + (a.row - b.row) ** 2 <= 16,
    );
    if (match && a.kind < 3) pairs++;
    spots.push({
      col: a.col,
      row: a.row,
      weight: 3 + (match ? 5 : 0) + (floorAt(a.col, a.row) ? 1 : 0),
    });
  }
  const harmony = Math.min(
    30,
    Math.min(pairs, lights.length) * 8 +
      (comfort && lighting && greenery ? 6 : 0),
  );
  const score = flooring + greenery + comfort + lighting + harmony;
  return { score, flooring, greenery, comfort, lighting, harmony, spots };
}
export function interiors(save: Ledger) {
  const rooms = Array.from({ length: wingCount(save.rank ?? 1) }, (_, i) =>
    roomScore(save.rooms?.[i], save.rank),
  );
  const points = rooms.reduce((n, r) => n + r.score, 0);
  return { rooms, points, ...decorBenefits(points) };
}
