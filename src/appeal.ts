import {
  ticketPremium,
  sceneryHeatLimit,
  traffic,
  varietyIncome,
  exhibitIncome,
} from "./economy";
import { interiors } from "./ambienceScore";
import { extensions, schoolBonus } from "./expansion";
import { baseId, total } from "./catalog";
import type { Ledger } from "./hall";
import { speciesPoints } from "./fishing/grounds";

// The catalogue record includes released fish. Only an individual's saved
// score travels with a tank slot; unscored fish still earn species/colour points.
import { rankBonus } from "./ranks";
export function appeal(k: number, score = 0) {
  const species = speciesPoints[baseId(k)] >= 350 ? 12 : 0;
  const colour = k >= total ? 16 : 0;
  const grade = score >= 640 ? 6 + Math.floor((score - 640) / 20) : 0;
  return { species, colour, grade, points: species + colour + grade };
}
export function survey(save: Ledger) {
  const varieties = new Set<number>();
  const tanks = (save.exhibits ?? []).map((e) => {
    let power = 0;
    const fish = e.residents.map((id, slot) => {
      varieties.add(baseId(id));
      const score = e.scores?.[slot] ?? 0;
      const a = appeal(id, score);
      power += a.points;
      return { id, score, slot, ...a };
    });
    const star = fish
      .filter((f) => f.points > 0)
      .sort((a, b) => b.points - a.points || b.score - a.score)[0];
    return { power, star, fish };
  });
  return {
    tanks,
    appeal: tanks.reduce((n, t) => n + t.power, 0),
    stockBonus: schoolBonus(tanks.reduce((n, t) => n + t.fish.length, 0)),
    diversity: varietyIncome(varieties.size),
  };
}
export class Reputation {
  display: ReturnType<typeof survey>;
  decor: ReturnType<typeof interiors>;
  private decorFade = 0;
  private fade = 0;
  constructor(private save: Ledger) {
    this.display = survey(save);
    this.decor = interiors(save);
    save.decorBuzz = Math.min(sceneryHeatLimit, save.decorBuzz ?? 0);
    save.scenePhotos ??= 0;
    save.rests ??= 0;
    save.decorIncome ??= 0;
    save.press ??= 0;
    save.premium ??= 0;
    save.starPhotos ??= 0;
  }
  refreshDecor() {
    this.decor = interiors(this.save);
    if (!this.decor.points) {
      this.save.decorBuzz = 0;
      this.decorFade = 0;
    }
  }
  get decorHeat() {
    return this.save.decorBuzz ?? 0;
  }
  get decorExtra() {
    return (
      this.decor.fee +
      this.premium -
      ticketPremium(this.display.appeal + this.buzz)
    );
  }
  snapScene() {
    this.save.scenePhotos!++;
    this.save.decorBuzz = Math.min(sceneryHeatLimit, this.decorHeat + 1);
  }
  refresh() {
    this.display = survey(this.save);
    if (!this.display.appeal) {
      this.save.press = 0;
      this.fade = 0;
    }
  }
  power(i: number) {
    return this.display.tanks[i]?.power ?? 0;
  }
  get buzz() {
    return this.save.press ?? 0;
  }
  get value() {
    return Math.min(
      100,
      this.display.appeal + this.buzz + this.decor.popularity + this.decorHeat,
    );
  }
  get premium() {
    return ticketPremium(this.value);
  }
  get bonus() {
    return rankBonus(this.save.rank);
  }
  get base() {
    const levels = this.save.tanks.reduce(
      (n, t, i) =>
        n + (this.save.exhibits?.[i]?.residents.length ? t.level : 0),
      0,
    );
    return (
      3 +
      exhibitIncome(levels) +
      this.display.diversity +
      this.display.stockBonus +
      this.bonus
    );
  }
  get price() {
    return this.base + this.premium + this.decor.fee;
  }
  get flow() {
    return traffic(this.value, extensions(this.save.rank));
  }
  tick(dt: number) {
    if (this.decorHeat > 0 && (this.decorFade += dt) >= 10) {
      this.decorFade = 0;
      this.save.decorBuzz = this.decorHeat - 1;
    }
    if (this.buzz > 0 && (this.fade += dt) >= 8) {
      this.fade = 0;
      this.save.press = this.buzz - 1;
    }
  }
  photo(i: number) {
    if (!this.power(i)) return;
    this.save.starPhotos!++;
    this.save.press = Math.min(15, this.buzz + 2);
  }
  get report() {
    return {
      popularity: this.value,
      photoBuzz: this.buzz,
      decor: {
        fee: this.decor.fee,
        extra: this.decorExtra,
        popularity: this.decor.popularity,
        heat: this.decorHeat,
        ratings: this.decor.rooms.map((r) => r.score),
      },
      basePrice: this.base,
      premium: this.premium,
      flow: this.flow,
      ...this.display,
    };
  }
}
