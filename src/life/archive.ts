import type { Game } from "../game";
import { baseId, total, morphOf } from "../catalog";
import { Fish } from "../shoal";
import { locations, type Individual } from "./individuals";
import { screenFit } from "../viewport";

export class Archive {
  open = false;
  filter = 0;
  page = 0;
  row = 0;
  items: Individual[] = [];
  slots = new Map<number, number>();
  model = new Fish(0, 0, 0, 1);
  get selected() {
    return this.items[this.page * 6 + this.row];
  }
  get pages() {
    return Math.max(1, Math.ceil(this.items.length / 6));
  }
  show(g: Game, filter = 0) {
    this.open = true;
    this.filter = filter;
    this.slots = locations(g.save);
    this.items = (g.save.individuals ?? [])
      .filter(
        (a) =>
          filter === 0 ||
          (filter === 1
            ? baseId(a.kind) === g.atlas.index
            : this.slots.has(a.uid) === (filter === 2)),
      )
      .reverse();
    this.select(0, 0);
  }
  select(page: number, row: number) {
    this.page = page;
    this.row = row;
    if (this.selected) {
      this.model = new Fish(this.selected.kind, 0, 0, 1);
      this.model.size = 1;
    }
  }
  down(g: Game, u: number, y: number) {
    const x = u - screenFit.width / 2 + 540;
    if (x < 0 || x > 1080) return;
    if (y >= 38 && y < 103 && x < 170) {
      this.open = false;
      return;
    }
    if (x < 526) {
      if (x >= 24 && x <= 510 && y > 588 && y < 657 && this.selected) {
        g.atlas.morph = morphOf(this.selected.kind);
        g.atlas.select(baseId(this.selected.kind));
        this.open = false;
      }
      return;
    }
    if (y >= 118 && y < 176) {
      const i = Math.floor((x - 536) / 129);
      if (i >= 0 && i < 4 && (i !== 1 || g.atlas.index !== total))
        this.show(g, i);
    } else if (y >= 188 && y < 596) {
      const r = Math.floor((y - 188) / 68);
      if (this.items[this.page * 6 + r]) this.select(this.page, r);
    } else if (y >= 599 && y < 658) {
      if (x < 683 && this.page > 0) this.select(this.page - 1, 0);
      if (x > 910 && this.page + 1 < this.pages) this.select(this.page + 1, 0);
    }
  }
}
