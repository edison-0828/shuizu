import { pick } from "./grounds";
import type { Kit } from "./gear";
import { total, kinds } from "../catalog";
import type { Duel } from "./duel";
export const ranks = ["普通", "优良", "稀有", "史诗", "传说"];
export const quality = (score: number) =>
  [550, 640, 760, 900].filter((v) => score >= v).length;
export type Prize = {
  zone?: number;
  id: number;
  species: number;
  colour: number;
  form: number;
  skill: number;
  score: number;
};
export function draw(d: Duel, rng = Math.random): Prize {
  const zone = d.zone ?? 0;
  const [base, , species] = pick(zone, d.gear?.rare ?? 1, rng);
  // Split the existing bait-adjusted special pool 75 / 20 / 5.
  const roll = rng() / (d.gear?.colour ?? 0.12);
  const morph = roll < 0.05 ? 3 : roll < 0.25 ? 2 : roll < 1 ? 1 : 0;
  const colour = [65, 165, 215, 250][morph],
    form = 90 + Math.floor(rng() * 111);
  const skill = Math.max(0, 150 - Math.round(d.penalty));
  return {
    zone,
    id: base + morph * total,
    species,
    colour,
    form,
    skill,
    score: species + colour + form + skill,
  };
}
export type Records = {
  kit?: Kit;
  stock: number[];
  best?: (Prize | null)[];
  pending?: Prize;
};
export const discovered = (s: Records) =>
  kinds.map((_, i) => s.stock[i] || Number(!!s.best?.[i]));
