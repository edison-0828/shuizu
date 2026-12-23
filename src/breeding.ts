import type { Game } from "./game";
import { total, entries } from "./catalog";
import { clamp } from "./shoal";

export type Brood = {
  parents: number[];
  children: { id: number; origin: string }[];
  started: number;
  elapsed: number;
};
export const duration = 68;
export const stages = ["配对", "产卵", "孵化", "破壳", "成长", "成鱼"];
export function stage(t: number) {
  return [4, 10, 20, 26, duration].filter((n) => t >= n).length;
}
export function odds(pair: number[]) {
  const n = pair.filter((k) => k >= total).length;
  return { inherit: [0, 45, 88][n], mutation: [6, 5, 2][n] };
}
export function offspring(pair: number[], roll: number) {
  const { inherit, mutation } = odds(pair),
    rare = roll < inherit + mutation;
  return {
    id: (pair[0] % total) + (rare ? total : 0),
    origin: roll < inherit ? "稀有遗传" : rare ? "稀有变异" : "原色",
  };
}
export class Nursery {
  open = false;
  species = 0;
  pair = [0, 0];
  replay = -1;
  adultClock = 0;
  constructor(private g: Game) {
    const s = g.save;
    s.hatched ??= 0;
    if (this.brood) {
      this.pair = [...this.brood.parents];
      this.species = this.pair[0] % total;
      this.advance(0);
    } else this.choose(0);
  }
  get brood() {
    return this.g.save.brood;
  }
  get time() {
    return this.replay >= 0 ? this.replay : (this.brood?.elapsed ?? 0);
  }
  count(id: number) {
    return (
      this.g.exhibits.reserve(id) +
      this.g.save.exhibits.reduce(
        (n, e) => n + e.residents.filter((k) => k === id).length,
        0,
      )
    );
  }
  get valid() {
    const [a, b] = this.pair;
    return (
      a % total === b % total &&
      this.count(a) >= (a === b ? 2 : 1) &&
      this.count(b) > 0
    );
  }
  choose(i: number) {
    this.species = (i + total) % total;
    const k = this.species;
    const a = this.count(k),
      b = this.count(k + total);
    this.pair = [a || !b ? k : k + total, b ? k + total : k];
  }
  start() {
    if (this.brood || !this.valid) return;
    this.adultClock = 0;
    this.g.until = 0;
    this.g.save.brood = {
      parents: [...this.pair],
      children: Array.from({ length: 3 }, () =>
        offspring(this.pair, Math.random() * 100),
      ),
      started: Date.now(),
      elapsed: 0,
    };
    this.g.persist();
    this.g.ping(490);
  }
  advance(dt: number) {
    const b = this.brood;
    if (!b) return;
    const before = stage(b.elapsed);
    b.elapsed = clamp(
      Math.max((Date.now() - b.started) / 1000, b.elapsed + dt),
      0,
      duration,
    );
    if (before === 5) this.adultClock += dt;
    if (before !== stage(b.elapsed)) {
      this.g.persist();
      if (this.open) this.g.ping(260 + stage(b.elapsed) * 65);
    }
    if (this.replay >= 0) {
      this.replay += dt * (this.replay < 26 ? 1.5 : 4);
      if (this.replay >= duration) this.replay = -1;
    }
  }
  close() {
    this.open = false;
    this.replay = -1;
    this.g.until = 0;
  }
  collect() {
    const b = this.brood;
    if (!b || b.elapsed < duration || this.replay >= 0) return;
    for (const baby of b.children) this.g.save.stock[baby.id]++;
    this.g.save.hatched += b.children.length;
    this.g.save.brood = undefined;
    this.g.exhibits.page = Math.floor(b.children[0].id / 6);
    this.g.persist();
    this.g.ping(680);
    this.close();
    this.g.note(entries[this.species].name + " × 3 已入暂养箱");
  }
  down(x: number, y: number) {
    if (y < 69 && x < 102) {
      this.close();
      return;
    }
    if (this.brood) {
      if (y >= 625 && y <= 698) {
        if (this.replay >= 0) this.replay = -1;
        else if (this.brood.elapsed >= duration) {
          if (x < 147) this.replay = 0;
          else this.collect();
        } else this.close();
      }
      return;
    }
    if (y >= 72 && y <= 130) {
      if (x < 88) this.choose(this.species - 1);
      else if (x > 317) this.choose(this.species + 1);
      return;
    }
    if (y >= 417 && y <= 535) {
      const slot = x < 202 ? 0 : 1,
        id = this.species + (y >= 477 ? total : 0);
      if (!this.count(id)) return this.g.note("暂未收集这种花色");
      this.pair[slot] = id;
      this.g.until = 0;
      return;
    }
    if (y >= 635 && y <= 695) {
      if (this.valid) this.start();
      else this.g.note("同一尾鱼不能重复配对");
    }
  }
}
