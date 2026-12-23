import { register } from "./life/individuals";
import type { Game } from "./game";
import { hatch, special, type Hatchling } from "./hatchery/genetics";
import {
  stage,
  burstAt,
  intro,
  revealEnd,
  duration,
} from "./hatchery/timeline";
export { duration } from "./hatchery/timeline";

export type Brood = {
  parents: number[];
  parentUids?: number[];
  children: Hatchling[];
  started: number;
  elapsed: number;
  shown?: number;
};
export class Nursery {
  open = false;
  page = 0;
  slot = 0;
  ids: number[] = [];
  replay = -1;
  constructor(private g: Game) {
    const s = g.save;
    s.hatched ??= 0;
    this.ids =
      this.brood?.parentUids?.slice() ??
      this.visible.slice(0, 2).map((a) => a.uid);
    if (this.brood) this.advance(0);
  }
  get brood() {
    return this.g.save.brood;
  }
  get visible() {
    const list = this.g.save.individuals ?? [];
    const end = Math.max(0, list.length - this.page * 6);
    return list.slice(Math.max(0, end - 6), end).reverse();
  }
  get pages() {
    return Math.max(1, Math.ceil((this.g.save.individuals?.length ?? 0) / 6));
  }
  get pair() {
    return (
      this.brood?.parents ??
      this.ids.map(
        (id) => this.g.save.individuals!.find((a) => a.uid === id)!.kind,
      )
    );
  }
  get valid() {
    return (
      this.ids.length === 2 &&
      this.ids[0] !== this.ids[1] &&
      this.ids.every((id) => this.g.save.individuals?.some((a) => a.uid === id))
    );
  }
  get time() {
    return this.replay >= 0 ? this.replay : (this.brood?.shown ?? 0);
  }
  get ready() {
    return (
      this.brood?.elapsed === duration &&
      this.time === duration &&
      this.replay < 0
    );
  }
  get report() {
    const t = this.time;
    return {
      pair: this.pair,
      ids: this.brood ? this.brood.parentUids : this.ids,
      slot: this.slot,
      page: this.page,
      valid: this.valid,
      time: t,
      elapsed: this.brood?.elapsed,
      replay: this.replay,
      ready: this.ready,
      children: this.brood?.children.map((a, i) =>
        t >= burstAt(i) ? a.id : null,
      ),
    };
  }
  pick(uid: number) {
    if (this.brood || !this.g.save.individuals?.some((a) => a.uid === uid))
      return;
    if (this.ids[1 - this.slot] === uid) {
      this.ids.reverse();
      this.slot = 1 - this.slot;
      return;
    }
    this.ids[this.slot] = uid;
    this.slot = 1 - this.slot;
    this.g.ping(460);
  }
  start() {
    if (this.brood || !this.valid) return;
    const parents = this.pair;
    this.g.until = 0;
    this.g.save.brood = {
      parents,
      parentUids: this.ids.slice(),
      children: Array.from({ length: 3 }, () => hatch(parents)),
      started: Date.now(),
      elapsed: 0,
      shown: 0,
    };
    this.g.persist();
    this.g.ping(490);
  }
  advance(dt: number) {
    const b = this.brood;
    if (!b) return;
    if (b.elapsed >= duration && b.shown === duration && this.replay < 0)
      return;
    const prev = this.time,
      old = stage(b.elapsed);
    b.elapsed = Math.min(
      duration,
      Math.max((Date.now() - b.started) / 1000, b.elapsed + dt),
    );
    // Growth uses wall time. Pause unseen reveal scenes while away or offline.
    const shown = b.shown ?? Math.min(b.elapsed, intro);
    if (b.elapsed <= intro || shown >= revealEnd) b.shown = b.elapsed;
    else
      b.shown = Math.min(
        b.elapsed,
        Math.max(intro, shown) +
          (this.open ? Math.min(dt, Math.max(0, b.elapsed - intro)) : 0),
      );
    if (this.replay >= 0) {
      this.replay += dt * (prev < intro ? 2.5 : prev < revealEnd ? 1 : 4);
      if (this.replay >= duration) this.replay = -1;
    }
    if (b.shown >= revealEnd) b.shown = b.elapsed;
    const t = this.time;
    if (this.open && dt > 0) {
      if (stage(prev) !== stage(t)) this.g.ping(280 + stage(t) * 70);
      if (prev < revealEnd && t >= intro)
        b.children.forEach((child, i) => {
          const notes = special(child.id)
            ? [523, 659, 784, 1047, 1319]
            : [440, 660];
          notes.forEach((f, j) => {
            const at = burstAt(i) + j * 0.135;
            if (prev < at && t >= at) this.g.ping(f);
          });
        });
    }
    if (old !== stage(b.elapsed) || stage(prev) !== stage(t)) this.g.persist();
  }
  close() {
    this.open = false;
    this.replay = -1;
    this.g.until = 0;
    if (this.brood) this.g.persist();
  }
  collect() {
    const b = this.brood;
    if (!b || !this.ready) return;
    for (const baby of b.children) {
      this.g.save.stock[baby.id]++;
      register(this.g.save, baby.id, "繁育", {
        parents: b.parents,
        parentUids: b.parentUids,
        origin: baby.origin,
      });
    }
    this.g.save.hatched += b.children.length;
    this.g.journal.record(
      "breed",
      b.children.map((a) => a.id),
    );
    this.g.save.brood = undefined;
    this.g.exhibits.page = Math.floor(b.children[0].id / 6);
    this.page = this.slot = 0;
    this.close();
    this.g.persist();
    this.g.ping(680);
    this.g.note("3 只新伙伴已入暂养箱，图鉴已更新");
  }
  down(x: number, y: number) {
    if (x < 0 || x > 1100) return;
    if (y >= 28 && y < 92 && x < 160) return this.close();
    const b = this.brood;
    if (b) {
      if (y < 603 || y > 678) return;
      if (this.replay >= 0) {
        if (x >= 735) this.replay = -1;
        return;
      }
      if (this.ready) {
        if (x >= 735) this.collect();
        else if (x >= 488 && x < 715) this.replay = 0;
      } else if (x >= 735) {
        if (
          this.time >= intro &&
          this.time < revealEnd &&
          b.elapsed >= revealEnd
        ) {
          b.shown = b.elapsed;
          this.g.persist();
        } else this.close();
      }
      return;
    }
    if (x < 536) {
      if (y >= 152 && y < 410) this.slot = x < 268 ? 0 : 1;
      if (y >= 575 && y <= 651 && x >= 22 && x <= 510) this.start();
      return;
    }
    if (y >= 172 && y < 568) {
      const i = Math.floor((y - 172) / 132) * 2 + (x >= 815 ? 1 : 0);
      const a = this.visible[i];
      if (a) this.pick(a.uid);
    } else if (y >= 583 && y <= 650) {
      if (x < 699) this.page = Math.max(0, this.page - 1);
      if (x >= 932) this.page = Math.min(this.pages - 1, this.page + 1);
    }
  }
}
