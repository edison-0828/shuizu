import type { Game } from "../../../src/game";
import { Fishing } from "../../../src/fishing/tide";
import { Outfit } from "../../../src/fishing/outfit";
import { Feedback } from "../../../src/fishing/feedback";
import { Landing } from "../../../src/fishing/landing";
import { Nursery } from "../../../src/breeding";
import { Atlas } from "../../../src/atlas";
import { bookPoint } from "../../../src/folio";
import { screenFit } from "../../../src/viewport";
import { gearTap } from "../../../src/fishing/wideOutfit";
import { kinds } from "../../../src/catalog";
import type { Store } from "../bridge/storage";
import {
  LedgerSession,
  keep,
  collect,
  holdings,
  validBrood,
  validCard,
} from "./ledger";
import { limit } from "../tanks/catalog";
export type Mode = "fish" | "book" | "breed";
// The original views expect Game. Only this facade crosses that boundary.
// It never constructs Game, starts its lifecycle, or accesses its save key.
export class Voyage extends LedgerSession {
  readonly legacy = this as unknown as Game;
  time = 0;
  until = 0;
  zone = 0;
  fishing = new Fishing();
  outfit = new Outfit(this.legacy);
  landing = new Landing(this.legacy);
  effects = new Feedback(this.legacy);
  readonly pages: Game;
  atlas: Atlas;
  nursery?: Nursery;
  sound = { play: () => {} };
  ping() {}
  journal = { record: () => {} };
  exhibits = { page: 0 };
  message = "";
  finished = false;
  destination = -1;
  collected: number[] = [];
  private opening = true;
  constructor(store: Store, mode: Mode) {
    super(store);
    const self = this;
    // Original stock excludes founder gifts, which still belong in this museum.
    const atlasGame = (this.pages = Object.create(this) as Game);
    const counts = holdings(this.save);
    Object.defineProperty(atlasGame, "nursery", {
      get() {
        return self.nursery ?? { open: false };
      },
    });
    Object.defineProperty(atlasGame, "save", {
      get() {
        return { ...self.save, stock: counts };
      },
    });
    atlasGame.goFishing = (z) => self.goFishing(z);
    this.atlas = new Atlas(atlasGame);
    if (mode === "fish") {
      if (this.save.pending) {
        if (!validCard(this.save.pending))
          throw Error("待揭晓卡片不完整，已保留进度");
        this.landing.resume();
      } else this.goFishing();
    } else if (mode === "book") this.atlas.page = "book";
    else {
      if (this.save.brood && !validBrood(this.save.brood))
        throw Error("繁育记录不完整，已保留进度");
      const n = (this.nursery = new Nursery(this.legacy));
      n.open = true;
      n.collect = () => {
        if (!n.ready) return;
        const ids = collect(this.save);
        this.commit();
        this.collected = ids;
        this.message = "3 只新伙伴已进入暂养箱 · 选择展缸接回";
        this.finished = true;
      };
    }
    this.opening = false;
  }
  persist() {
    if (!this.opening) this.commit();
  }
  goFishing(z = this.outfit.kit.zone) {
    if (this.save.pending && !this.opening) {
      if (!validCard(this.save.pending)) throw Error("待揭晓卡片不完整");
      this.fishing.enter(true);
      this.atlas.page = "closed";
      this.outfit.choose(this.save.pending.zone ?? 0);
      this.fishing.duel.change("landed");
      this.fishing.duel.progress = 1;
      this.landing.start(this.save.pending);
      return;
    }
    this.effects.clear();
    this.fishing.enter(this.atlas.page === "book");
    this.atlas.page = "closed";
    this.atlas.archive.open = false;
    this.outfit.screen = null;
    const changed = this.outfit.kit.zone !== z;
    this.outfit.choose(z);
    if (changed) this.persist();
  }
  back() {
    const f = this.fishing;
    if (f.open) {
      if (this.landing.prize) {
        if (this.landing.screen !== "card") {
          this.landing.back();
          return;
        }
        this.finished = true;
        return;
      }
      if (this.outfit.screen) {
        this.outfit.screen = null;
        return;
      }
      if (!f.hud) {
        f.hud = true;
        return;
      }
      f.open = false;
      if (f.fromBook) {
        this.atlas.page = "book";
        return;
      }
    } else if (this.nursery) this.nursery.close();
    else if (this.atlas.page !== "closed") this.atlas.close();
    this.closeIfDone();
  }
  private closeIfDone() {
    if (
      !this.fishing.open &&
      this.atlas.page === "closed" &&
      !this.nursery?.open
    )
      this.finished = true;
  }
  tick(dt: number) {
    this.time += dt;
    if (this.fishing.open) {
      for (let rest = dt; rest > 1e-8; rest -= 1 / 120) {
        const step = Math.min(rest, 1 / 120);
        this.fishing.tick(step);
        const landed = this.landing.prize;
        this.landing.tick(step);
        if (
          !landed &&
          this.landing.first &&
          this.save.pending &&
          this.pages.save.stock[this.save.pending.id]
        )
          this.landing.first = false;
        this.effects.tick(step);
      }
    } else if (this.nursery) {
      this.nursery.advance(dt);
    } else this.atlas.step(Math.min(0.05, dt));
  }
  settle(i: number, uid?: number) {
    if (!this.landing.ready || this.finished) return;
    const p = this.save.pending!;
    keep(this.save, i, uid);
    this.commit();
    this.message =
      kinds[p.id] +
      (i < 0 ? " 已送入暂养箱" : " 已入住 " + this.save.tankIds[i]);
    this.destination = i;
    this.finished = true;
  }
  target(i: number) {
    const e = this.save.exhibits[i],
      asset = this.save.fleet.active[i];
    if (e.residents.length >= limit(asset, this.save.rank)) {
      this.landing.tank = i;
      this.landing.screen = "swap";
    } else this.settle(i);
  }
  tap(x: number, y: number, id: number) {
    const w = screenFit.width,
      f = this.fishing;
    if (f.open) {
      if (this.landing.prize) {
        if (["tanks", "swap"].includes(this.landing.screen)) return;
        this.landing.down(x - (w - 405) / 2, y, () => {});
      } else if (!f.hud) f.hud = true;
      else if (this.outfit.screen) gearTap(this.legacy, x, y);
      else if (y < 88) {
        if (x < 175) this.back();
        else if (x > w - 140) f.hud = false;
        else if (Math.abs(x - w / 2) < 130) this.outfit.down(200, 30);
      } else if (this.outfit.available && y > 596 && x < 353)
        this.outfit.down(x < 185 ? 50 : 350, 651);
      else if (y > 530 || ["fight", "bite"].includes(f.duel.phase))
        f.duel.press(id);
    } else if (this.nursery) this.nursery.down(x - w / 2 + 550, y);
    else if (this.atlas.archive.open)
      this.atlas.archive.down(this.legacy, x, y);
    else {
      const p = bookPoint(this.legacy, x, y);
      if (p?.shelf !== undefined) this.atlas.select(p.shelf * 12);
      else if (p) this.atlas.down(p.x, p.y);
    }
    this.closeIfDone();
  }
  report() {
    const a = this.atlas;
    return {
      width: screenFit.width,
      height: 720,
      mode: this.fishing.open ? "fish" : this.nursery ? "breed" : "book",
      fishing: this.fishing.report,
      gear: this.outfit.report,
      card: this.landing.report,
      brood: this.nursery?.report,
      atlas: {
        id: a.index,
        color: a.morph,
        archive: a.archive.open,
        card: a.card,
        shelf: a.shelf,
      },
    };
  }
}
