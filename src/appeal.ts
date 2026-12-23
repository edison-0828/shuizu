import { baseId, total } from "./catalog";
import type { Ledger } from "./hall";
import { speciesPoints } from "./fishing/grounds";

// The catalogue record includes released fish. Only an individual's saved
// score travels with a tank slot; unscored fish still earn species/colour points.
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
    diversity: Math.max(0, varieties.size - 3),
  };
}
export class Reputation {
  display: ReturnType<typeof survey>;
  private fade = 0;
  constructor(private save: Ledger) {
    this.display = survey(save);
    save.press ??= 0;
    save.premium ??= 0;
    save.starPhotos ??= 0;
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
    return Math.min(100, this.display.appeal + this.buzz);
  }
  get premium() {
    return Math.ceil(this.value / 10);
  }
  get base() {
    return (
      this.save.tanks.reduce((n, t) => n + t.level, 0) + this.display.diversity
    );
  }
  get price() {
    return this.base + this.premium;
  }
  get flow() {
    return 1 + this.value * 0.01;
  }
  tick(dt: number) {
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
      basePrice: this.base,
      premium: this.premium,
      flow: this.flow,
      ...this.display,
    };
  }
}
