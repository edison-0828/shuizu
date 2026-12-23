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
  const rare = rng() < (d.gear?.colour ?? 0.12);
  const colour = rare ? 250 : 65,
    form = 90 + Math.floor(rng() * 111);
  const skill = Math.max(0, 150 - Math.round(d.penalty));
  return {
    zone,
    id: base + (rare ? total : 0),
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
