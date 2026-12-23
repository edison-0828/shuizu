import { baseId, morphOf, total } from "../catalog";
import { speciesPoints } from "../fishing/grounds";

export type Hatchling = { id: number; origin: string };
export const rareSpecies = (id: number) => speciesPoints[baseId(id)] >= 350;
export const special = (id: number) => rareSpecies(id) || morphOf(id) >= 2;
export const parentChance = 0.2;
const weights = speciesPoints.map((p) => (p >= 350 ? 1 : p >= 280 ? 3 : 6));
const sum = weights.reduce((a, b) => a + b, 0);
// A separate colour roll keeps even two native parents eligible for every morph.
export function colourChances(pair: number[]) {
  const bonus = pair.reduce((n, k) => n + morphOf(k), 0);
  return [880 - 30 * bonus, 90 + 20 * bonus, 24 + 8 * bonus, 6 + 2 * bonus]; // per thousand
}
function weighted(list: number[], value: number) {
  const idx = list.findIndex((w) => (value -= w) < 0);
  return idx < 0 ? list.length - 1 : idx;
}
export function hatch(pair: number[], rng = Math.random): Hatchling {
  const roll = rng();
  const species =
    roll < parentChance
      ? baseId(pair[roll < parentChance / 2 ? 0 : 1])
      : weighted(weights, ((roll - parentChance) * sum) / (1 - parentChance));
  const colour = weighted(colourChances(pair), rng() * 1000);
  const related = pair.some((k) => baseId(k) === species);
  const matching = pair.some((k) => morphOf(k) === colour);
  return {
    id: species + colour * total,
    origin:
      (related ? "亲缘物种" : "随机物种") +
      " · " +
      (matching ? "同源花色" : "新花色"),
  };
}
