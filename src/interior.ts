import { inventory, purchase, type Inventory } from "./decorShop";
import type { Game } from "./game";
export type Furnishing = { col: number; row: number; kind: number };
export type Interior = {
  base: number;
  owned?: Inventory;
  tiles: Record<number, number>;
  items: Furnishing[];
};
export const cols = 29;
export const tile = (x: number, y: number) => x + y * cols;
export const seat = (kind: number) => kind >= 3 && kind < 6;
export function footprint(a: Furnishing) {
  const p = tile(a.col, a.row);
  return seat(a.kind) ? [p - 1, p, p + 1] : [p];
}
export function blocks(list: Furnishing[]) {
  return new Set(list.flatMap(footprint));
}
export const floors = ["本厅石纹", "柚木", "白贝", "碧玉", "星砂", "花砖"];
export const furniture = [
  "棕榈",
  "绣球",
  "蕨丛",
  "长椅",
  "软座",
  "花园椅",
  "铜灯",
  "水母灯",
  "晶灯",
];
export class Designer {
  open = false;
  category = 0;
  choice = 1;
  selected = -1;
  message = "";
  history: { room: string; cost: number }[] = [];
  private gesture?: {
    id: number;
    start: string;
    last: number;
    dx: number;
    dy: number;
  };
  constructor(private g: Game) {}
  get editing() {
    return !!this.gesture;
  }
  get room() {
    return ((this.g.save.rooms ??= {})[this.g.hall.wing] ??= {
      base: 0,
      tiles: {},
      items: [],
    });
  }
  get report() {
    return {
      open: this.open,
      category: this.category,
      choice: this.choice,
      selected: this.selected,
      message: this.message,
      room: this.room,
    };
  }
  enter() {
    this.g.hall.cancel();
    this.g.hall.camera.overview = false;
    inventory(this.room);
    this.open = true;
    this.history = [];
    this.selected = -1;
    this.category = 0;
    this.choice = 1;
    this.message = "";
  }
  close() {
    this.finish();
    this.open = false;
    this.g.hall.rep.refreshDecor();
    this.g.journal?.beauty(this.g.hall.rep.decor.points);
    this.g.hall.repath();
    this.g.persist();
  }
  private load(s: string) {
    this.g.save.rooms![this.g.hall.wing] = JSON.parse(s);
    this.selected = -1;
    this.message = "";
  }
  private record(s: string) {
    if (JSON.stringify(this.room) === s) return;
    const cost = purchase(JSON.parse(s), this.room);
    if (cost > this.g.save.coins) {
      this.load(s);
      this.message = "还差 " + (cost - this.g.save.coins) + " 金 · 未购买";
      return;
    }
    this.g.save.coins -= cost;
    if (cost) this.message = "已支付 " + cost + " 金 · 本次装修可撤销退款";
    this.history.push({ room: s, cost });
    if (this.history.length > 40) this.history.shift();
    this.g.persist();
  }
  action(name: string) {
    if (this.gesture) return;
    const r = this.room,
      before = JSON.stringify(r);
    this.message = "";
    if (name === "undo") {
      const s = this.history.pop();
      if (s) {
        this.load(s.room);
        this.g.save.coins += s.cost;
        if (s.cost) this.message = "已退回 " + s.cost + " 金";
        this.g.persist();
      }
      return;
    }
    if (name === "fill" && this.category === 0) {
      r.base = this.choice;
      r.tiles = {};
    }
    if (name === "remove" && this.selected >= 0) {
      r.items.splice(this.selected, 1);
      this.selected = -1;
    }
    this.record(before);
  }
  down(x: number, y: number, id: number) {
    if (this.gesture) return;
    const h = this.g.hall;
    y += h.camera.offset;
    if (this.category === 4) {
      h.camera.start(id, y - h.camera.offset);
      return;
    }
    let dx = 0,
      dy = 0;
    if (this.category !== 0) {
      this.selected = -1;
      for (let i = this.room.items.length - 1; i >= 0; i--) {
        const a = this.room.items[i],
          u = 46 + 26 * a.col - x,
          v = 222 + 26 * a.row - y;
        if (
          Math.abs(u) < (seat(a.kind) ? 38 : 16) &&
          v >= -9 &&
          v < (seat(a.kind) ? 28 : 48)
        ) {
          this.selected = i;
          dx = u;
          dy = v;
          break;
        }
      }
    }
    this.gesture = { id, start: JSON.stringify(this.room), last: -1, dx, dy };
    this.move(x, y - h.camera.offset, id);
  }
  move(x: number, y: number, id: number) {
    const d = this.gesture,
      h = this.g.hall;
    if (h.camera.drag(id, y)) return;
    if (!d || d.id !== id) return;
    const col = Math.round((x + d.dx - 46) / 26),
      row = Math.round((y + h.camera.offset + d.dy - 222) / 26),
      p = tile(col, row);
    if (col < 0 || col >= cols || row < 0 || row >= h.lastRow || p === d.last)
      return;
    d.last = p;
    this.message = "";
    if (this.category === 0) {
      this.room.tiles[p] = this.choice;
      return;
    }
    const items = this.room.items,
      kind =
        items[this.selected]?.kind ?? (this.category - 1) * 3 + this.choice;
    const next = { col, row, kind },
      others = items.filter((_, i) => i !== this.selected);
    const occupied = blocks(others);
    if (
      row < 1 ||
      (seat(kind) && (col < 1 || col >= cols - 1)) ||
      footprint(next).some((k) => occupied.has(k)) ||
      !h.fits(h.local, [...others, next])
    ) {
      this.message = "请避开展缸和通道";
      return;
    }
    if (this.selected < 0) this.selected = items.length;
    items[this.selected] = next;
  }
  finish(cancel = false) {
    const d = this.gesture;
    this.gesture = undefined;
    this.g.hall.camera.release();
    if (!d) return;
    if (cancel) this.load(d.start);
    else this.record(d.start);
  }
}
