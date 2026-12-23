import type { Guest } from "./hall";
import { cols, seat, tile, type Furnishing } from "./interior";
import type { Highlight } from "./ambienceScore";

export type Pause = {
  kind: "seat" | "scenery";
  col: number;
  row: number;
  slot: number;
};
export function fatigueLimit(id: number) {
  return 108 + (id % 5) * 21;
}
// The approach tile belongs to the visitor until they have stood up or lowered the camera.
export function pickStop(
  v: Guest,
  crowd: Guest[],
  items: Furnishing[],
  spots: Highlight[],
  lastRow: number,
  score: number,
  route: (i: number) => number[] | null,
) {
  const tired = !v.rested && v.distance >= fatigueLimit(v.id);
  const camera =
    !v.scenicPhoto && score > 0 && (v.id * 37) % 100 < Math.min(95, 32 + score);
  if (!tired && !camera) return;
  const taken = new Set(
    crowd.filter((other) => other !== v).map((other) => other.slot),
  );
  const free = (p: number) =>
    p >= 0 &&
    p < cols * (lastRow + 1) &&
    !(Math.floor(p / cols) === lastRow && [12, 18].includes(p % cols)) &&
    !taken.has(p);
  const distance = (p: number) =>
    Math.abs((p % cols) - (v.tile % cols)) +
    Math.abs(Math.floor(p / cols) - Math.floor(v.tile / cols));
  const choices: (Pause & { cost: number })[] = [];
  if (tired)
    for (const a of items) {
      if (!seat(a.kind)) continue;
      const slot = tile(a.col, a.row + 1);
      if (free(slot))
        choices.push({
          kind: "seat",
          col: a.col,
          row: a.row,
          slot,
          cost: distance(slot) - 100,
        });
    }
  if (camera)
    for (const a of spots) {
      for (const [dx, dy] of [
        [0, 2],
        [-1, 2],
        [1, 2],
        [0, 1],
      ]) {
        if (a.col + dx < 0 || a.col + dx >= cols) continue;
        const slot = tile(a.col + dx, a.row + dy);
        if (free(slot))
          choices.push({
            kind: "scenery",
            col: a.col,
            row: a.row,
            slot,
            cost:
              distance(slot) - a.weight * 2 + (dx ? 1 : 0) + (dy === 1 ? 2 : 0),
          });
      }
    }
  choices.sort((a, b) => a.cost - b.cost);
  for (const candidate of choices) {
    const steps = route(candidate.slot);
    if (!steps) continue;
    v.pause = candidate;
    v.target = -3;
    v.slot = candidate.slot;
    v.route = [v.tile, ...steps];
    v.excited = false;
    v.set("walk");
    return true;
  }
}
