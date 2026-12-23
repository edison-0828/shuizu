import type { Game } from "../game";
import { freshKit, price, stats } from "./gear";
import { seas } from "../catalog";
export class Outfit {
  screen: "sea" | "gear" | null = null;
  tab = 0;
  selected = 0;
  message = "";
  constructor(private g: Game) {
    g.save.kit ??= freshKit();
  }
  get kit() {
    return this.g.save.kit!;
  }
  get available() {
    const d = this.g.fishing.duel;
    return d.phase === "ready" || (d.phase === "lost" && d.age > 0.85);
  }
  get report() {
    return {
      screen: this.screen,
      tab: this.tab,
      selected: this.selected,
      message: this.message,
      ...stats(this.kit),
    };
  }
  choose(z: number) {
    const g = this.g;
    this.kit.zone = g.zone = z;
    g.fishing.duel.zone = z;
    g.fishing.duel.gear = stats(this.kit);
  }
  open(tab: number) {
    this.tab = tab;
    this.selected = this.kit.active[tab];
    this.message = "";
  }
  down(x: number, y: number) {
    if (!this.screen) {
      if (!this.available) return false;
      if (y >= 630 && y < 704 && (x < 110 || x > 296)) {
        this.screen = x < 110 ? "sea" : "gear";
        this.open(0);
        return true;
      }
      if (y <= 55 && x > 125 && x < 280) {
        this.screen = "sea";
        return true;
      }
      return false;
    }
    if (y < 90 || (y > 626 && this.screen === "sea")) {
      this.screen = null;
      return true;
    }
    const k = this.kit,
      g = this.g;
    if (this.screen === "sea") {
      const z = Math.floor((y - 105) / 173);
      if (x > 20 && x < 385 && seas[z] && y - 105 - z * 173 < 160) {
        this.choose(z);
        g.fishing.duel.reset();
        g.persist();
        g.ping(515);
        this.screen = null;
      }
      return true;
    }
    if (y > 102 && y < 154 && x > 24 && x < 381) {
      this.open(Math.floor((x - 24) / 119));
      return true;
    }
    if (y >= 165 && y < 465 && x > 30 && x < 375) {
      this.selected = Math.floor((y - 165) / 100);
      this.message = "";
      return true;
    }
    if (y >= 598 && y <= 667 && x > 29 && x < 377) {
      const tab = this.tab,
        i = this.selected,
        lv = k.levels[tab][i];
      if (x < 166) {
        if (lv) {
          k.active[tab] = i;
          this.message = "装备已生效";
        } else this.message = "请先解锁这款装备";
      } else if (x > 177 && lv < 5) {
        const cost = price(lv);
        if (g.save.coins < cost) {
          this.message =
            "还差 " + (cost - g.save.coins) + " 金币 · 可通过售票获得";
          return true;
        }
        g.save.coins -= cost;
        k.levels[tab][i]++;
        k.active[tab] = i;
        this.message = lv ? "升级成功 · 已装备" : "解锁成功 · 已装备";
      } else return true;
      this.choose(g.zone);
      g.persist();
      g.ping(650);
    }
    return true;
  }
}
