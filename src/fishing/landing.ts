import { register } from "../life/individuals";
import type { Game } from "../game";
import { kinds, total } from "../catalog";
import { draw, quality, ranks, type Prize } from "./prize";
import { Fish } from "../shoal";
export class Landing {
  age = 0;
  page = 0;
  swapPage = 0;
  tank = -1;
  screen: "card" | "tanks" | "swap" | "confirm" = "card";
  fish?: Fish;
  first = false;
  record = false;
  constructor(private g: Game) {}
  get prize() {
    return this.g.save.pending;
  }
  get rare() {
    return (this.prize?.id ?? 0) >= total;
  }
  get special() {
    return this.rare || (this.prize?.species ?? 0) >= 350;
  }
  get flip() {
    return this.special ? 1.68 : 1.25;
  }
  get done() {
    return this.flip + (this.rare ? 1.58 : 1.12);
  }
  get ready() {
    return this.age >= this.done;
  }
  start(p: Prize) {
    const s = this.g.save;
    this.age = 0;
    this.page = 0;
    this.swapPage = 0;
    this.tank = -1;
    this.screen = "card";
    this.fish = new Fish(p.id, 0, 0, 1);
    this.fish.size = 1;
    this.first = !s.stock[p.id] && !s.best?.[p.id];
    this.record = p.score > (s.best?.[p.id]?.score ?? 0);
    if (!s.pending) this.g.journal.record("catch", [p.id]);
    s.pending = p;
    s.best ??= kinds.map(() => null);
    if (this.record) s.best[p.id] = p;
    this.g.persist();
  }
  resume() {
    if (!this.prize) return;
    this.g.goFishing(this.prize.zone ?? 0);
    this.g.fishing.duel.change("landed");
    this.g.fishing.duel.age = 1;
    this.g.fishing.duel.progress = 1;
    this.start(this.prize);
  }
  tick(dt: number) {
    const d = this.g.fishing.duel;
    if (d.phase !== "landed") return;
    if (!this.prize) this.start(draw(d));
    this.age += dt;
  }
  get report() {
    const p = this.prize;
    if (!p) return null;
    return {
      screen: this.screen,
      age: this.age,
      ready: this.ready,
      page: this.screen === "swap" ? this.swapPage : this.page,
      tank: this.tank,
      ...(this.age >= this.flip
        ? {
            ...p,
            name: kinds[p.id],
            rank: ranks[quality(p.score)],
            first: this.first,
            record: this.record,
          }
        : {}),
    };
  }
  back() {
    if (this.screen === "swap") this.screen = "tanks";
    else this.screen = "card";
  }
  down(x: number, y: number, view: (i: number) => void) {
    const p = this.prize;
    if (!p) return;
    if (!this.ready) {
      if (this.age > 0.72) this.age = this.done;
      return;
    }
    const g = this.g;
    if (this.screen === "card") {
      if (y >= 597 && y <= 663) {
        if (x >= 29 && x <= 148) this.screen = "confirm";
        if (x >= 157 && x <= 376) this.screen = "tanks";
      }
      return;
    }
    if (y >= 606 && y <= 672 && x >= 35 && x <= 151) {
      this.back();
      return;
    }
    if (this.screen === "confirm") {
      if (y >= 606 && y <= 672 && x >= 166 && x <= 370) {
        delete g.save.pending;
        this.fish = undefined;
        g.persist();
        g.fishing.duel.released = p.id;
        g.fishing.duel.change("release");
        g.fishing.hud = true;
      }
      return;
    }
    if (this.screen === "swap" && y >= 540 && y <= 592) {
      this.swapPage = Math.max(
        0,
        Math.min(
          Math.floor((g.exhibits.list[this.tank].residents.length - 1) / 5),
          this.swapPage + (x < 146 ? -1 : x > 258 ? 1 : 0),
        ),
      );
      return;
    }
    if (this.screen === "tanks") {
      if (y >= 606 && y <= 672 && x >= 166 && x <= 370)
        return this.keep(-1, -1, view);
      if (y >= 540 && y <= 592) {
        this.page = Math.min(
          Math.floor((g.hall.tanks.length - 1) / 5),
          Math.max(0, this.page + (x < 146 ? -1 : x > 258 ? 1 : 0)),
        );
        return;
      }
    }
    const j = Math.floor((y - 193) / 67);
    if (j < 0 || j >= 5 || x < 36 || x > 369 || y - 193 - 67 * j > 58) return;
    if (this.screen === "swap") {
      const slot = this.swapPage * 5 + j;
      if (slot < g.exhibits.list[this.tank].residents.length)
        this.keep(this.tank, slot, view);
      return;
    }
    const i = this.page * 5 + j;
    if (!g.hall.tanks[i]) return;
    this.swapPage = 0;
    this.tank = i;
    if (g.exhibits.list[i].residents.length >= g.hall.capacity(i))
      this.screen = "swap";
    else this.keep(i, -1, view);
  }
  private keep(i: number, j: number, view: (i: number) => void) {
    const g = this.g,
      p = this.prize;
    if (!p) return;
    if (i >= 0 && !g.exhibits.receive(i, p.id, j, p.score, p)) return;
    if (i < 0) {
      register(g.save, p.id, "钓获", { prize: p });
      g.exhibits.storeScore(p.id, p.score);
    }
    g.save.stock[p.id]++;
    delete g.save.pending;
    this.fish = undefined;
    g.persist();
    g.fishing.open = false;
    g.ping(784);
    if (i >= 0) view(i);
    else g.note(kinds[p.id] + " 已进入暂养箱");
  }
}
