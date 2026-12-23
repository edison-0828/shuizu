import { additions } from "../life/registry";
import { entries } from "../catalog";
// [species, relative frequency, species score]. The atlas owns the distribution.
const weights = [
  [30, 24, 14, 0, 4, 19, 0, 9, 0, 0, 0, 0],
  [14, 18, 16, 19, 0, 0, 9, 0, 5, 19, 0, 0],
  [0, 0, 0, 25, 0, 23, 0, 13, 0, 24, 10, 5],
];
export const speciesPoints = [
  180,
  220,
  285,
  235,
  400,
  245,
  360,
  350,
  400,
  290,
  365,
  400,
  ...additions.map((a) => a.points),
];
export const grounds = weights.map((w, z) =>
  entries.flatMap((e, id) =>
    e.zones.includes(z)
      ? [[id, w[id] ?? additions[id - 12].weight, speciesPoints[id]]]
      : [],
  ),
);
export function pick(zone: number, boost: number, rng: () => number) {
  const pool = grounds[zone];
  const weight = ([, w, s]: number[]) => w * (s >= 350 ? boost : 1);
  let roll = rng() * pool.reduce((a, b) => a + weight(b), 0);
  return pool.find((v) => (roll -= weight(v)) < 0) ?? pool[0];
}
