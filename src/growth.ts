import { expansionCost, legacyCredit } from "./economy";
import { milestones, bayHeight } from "./expansion";
import type { Game } from "./game";
import { Hall } from "./hall";
import {
  wings,
  wingOf,
  wingCount,
  experience,
  maxRank,
  threshold,
  prize,
} from "./ranks";
export class Growth {
  open = false;
  celebrate = -1;
  constructor(private g: Game) {
    const s = g.save;
    s.rank ??= 1;
    s.legacyXp ??= legacyCredit(s.rank);
    for (let i = 1; i < this.count; i++) this.addWing(i);
    s.wing = Math.min(s.wing ?? 0, this.count - 1);
  }
  get rank() {
    return this.g.save.rank!;
  }
  get count() {
    return wingCount(this.rank);
  }
  get xp() {
    return experience(this.g.save);
  }
  get due() {
    return this.rank < maxRank && this.xp >= threshold(this.rank + 1);
  }
  get cost() {
    return expansionCost(this.rank + 1);
  }
  get shortage() {
    return Math.max(0, this.cost - this.g.save.coins);
  }
  get progress() {
    return this.rank === maxRank
      ? 1
      : Math.min(
          1,
          Math.max(0, this.xp - threshold(this.rank)) /
            (threshold(this.rank + 1) - threshold(this.rank)),
        );
  }
  get report() {
    return {
      rank: this.rank,
      xp: this.xp,
      next: this.rank < maxRank ? threshold(this.rank + 1) : null,
      ready: this.due && !this.shortage,
      cost: this.cost,
      shortage: this.shortage,
      open: this.open,
      celebrating: this.celebrate >= 0,
      wing: this.g.save.wing,
      unlocked: this.count,
    };
  }
  private addWing(i: number) {
    const g = this.g,
      s = g.save;
    if (!s.tanks.some((t) => wingOf(t) === i)) {
      s.tanks.push({ wing: i, row: 4, col: 14, level: 1 });
      s.exhibits.push({
        residents: [],
        decor: [0, 1, 2, 3, 4].map((n) => ({
          kind: (n + i) % 6,
          x: [0.12, 0.23, 0.3, 0.78, 0.91][n],
          y: 0.71 + 0.04 * (n % 2),
          size: n % 2 ? 0.84 : 1.2,
        })),
      });
      g.exhibits.sync();
    }
    g.halls.push(new Hall(g, i, g.halls[0].rep));
  }
  select(i: number) {
    if (i < 0 || i >= this.count) return;
    this.g.hall.cancel();
    this.g.save.wing = i;
    this.open = false;
    this.celebrate = -1;
    this.g.persist();
  }
  promote() {
    if (!this.due || this.shortage || this.celebrate >= 0) return;
    const g = this.g,
      s = g.save,
      old = this.count;
    s.coins -= this.cost;
    s.rank = this.rank + 1;
    if (milestones.includes(this.rank))
      for (const h of g.halls) h.expand(bayHeight);
    s.coins += prize(this.rank);
    if (this.count > old) this.addWing(old);
    g.hall.rep.refreshDecor();
    g.journal?.beauty(g.hall.rep.decor.points);
    this.celebrate = 0;
    g.persist();
    g.ping(440);
  }
  tick(dt: number) {
    if (this.celebrate < 0) return;
    for (const [i, f] of [554, 659, 880, 1318].entries()) {
      const beat = 0.11 * (i + 1);
      if (this.celebrate < beat && this.celebrate + dt >= beat) this.g.ping(f);
    }
    this.celebrate += dt;
  }
  close() {
    this.open = false;
    this.celebrate = -1;
  }
  down(x: number, y: number) {
    if (this.celebrate >= 0) {
      if (this.celebrate < 0.55) return;
      this.celebrate = -1;
      if (milestones.includes(this.rank)) {
        this.select(0);
        this.g.hall.camera.overview = true;
      } else if (!this.due) this.close();
      return;
    }
    if (y < 95 || y > 674) {
      this.close();
      return;
    }
    if (x < 31 || x > 374) return;
    if (y >= 579 && y <= 644) {
      if (this.due && !this.shortage) this.promote();
      else this.close();
      return;
    }
    const i = Math.floor((y - 222) / 55);
    if (i >= 0 && i < this.count) this.select(i);
  }
}
