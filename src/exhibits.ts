import { total } from "./catalog";
import { register, reservedId, restoreIndividuals } from "./life/individuals";
import type { Prize } from "./fishing/prize";
import { capacity } from "./expansion";
import type { Game } from "./game";
import { clamp, Fish, spawn, kinds, settle } from "./shoal";
export type Ornament = { kind: number; x: number; y: number; size: number };
export type Exhibit = {
  uids?: number[];
  scores?: number[];
  residents: number[];
  decor: Ornament[];
};
export const pieces = ["红珊瑚", "水草", "礁石", "紫珊瑚", "海藻", "卵石"];
const starters = [0, 2, 1, 0, 1, 2];
export function layout(width: number) {
  const unit = Math.min(1, width / 395);
  return {
    unit,
    center: width / 2,
    scale: Math.min(1.48, width / 390),
    w: Math.min(width - 12, 410),
  };
}
export class Exhibits {
  page = 0;
  index = -1;
  tab: "view" | "fish" | "decor" = "view";
  groups: Fish[][] = [];
  selected = -1;
  tool = -1;
  drag: { id: number; x: number; y: number } | null = null;
  history: Ornament[][] = [];
  constructor(private g: Game) {
    const s = g.save;
    if (!s.exhibits) {
      // Reconstruct the last visible round-robin layout once. Unplaced fish stay in reserve.
      const old = [
        ...s.stock.flatMap((n, k) => Array(Math.min(n, 3)).fill(k)),
        ...starters,
      ];
      s.exhibits = s.tanks.map((t, i) => ({
        residents: old
          .filter((_, j) => j % s.tanks.length === i)
          .slice(0, capacity(t, s.rank)),
        decor: [
          [1, 0.12, 0.68, 1.32],
          [2, 0.22, 0.71, 0.88],
          [0, 0.17, 0.74, 1],
          [4, 0.87, 0.73, 1.2],
          [3, 0.81, 0.77, 1.12],
          [5, 0.68, 0.8, 0.7],
        ].map(([kind, x, y, size]) => ({
          kind: (kind + (i % 2) * 3) % 6,
          x,
          y,
          size,
        })),
      }));
    }
    this.sync();
    restoreIndividuals(s, starters);
  }
  get list() {
    return this.g.save.exhibits;
  }
  get current() {
    return this.list[this.index];
  }
  get capacity() {
    return this.g.hall.capacity(this.index);
  }
  sync() {
    while (this.list.length < this.g.hall.tanks.length)
      this.list.push({ residents: [], uids: [], decor: [] });

    for (const e of this.list) e.scores ??= e.residents.map(() => 0);
    this.g.hall.rep.refresh();
    this.groups = this.list.map(
      (v, i) => this.groups[i] ?? spawn(v.residents, false),
    );
  }
  reserve(k: number) {
    return (
      this.g.save.stock[k] +
      starters.filter((v) => v === k).length -
      this.list.reduce(
        (n, t) => n + t.residents.filter((v) => v === k).length,
        0,
      )
    );
  }
  switchTo(i: number) {
    this.g.hall.cancel();
    this.g.save.wing = this.g.save.tanks[i].wing ?? 0;
    this.g.persist();
    this.index = i;
    this.g.hall.selected = i;
    this.g.hall.camera.focus(this.g.save.tanks[i].row);
    this.g.controlsUntil = this.g.time + 7;
    this.g.until = 0;
    this.selected = this.tool = -1;
    this.history = [];
    this.drag = null;
  }

  // Only scored fish need reserve records. Always move the highest score first.
  storeScore(k: number, score: number) {
    if (!score) return;
    const reserve = (this.g.save.heldScores ??= {});
    const values = (reserve[k] ??= []);
    values.push(score);
    values.sort((a, b) => a - b);
  }
  topScore(k: number) {
    const a = this.g.save.heldScores?.[k];
    return a?.[a.length - 1] ?? 0;
  }
  bestSlot(k: number) {
    const e = this.current;
    return e.residents.reduce(
      (best, id, j) =>
        id === k && (best < 0 || e.scores![j] > e.scores![best]) ? j : best,
      -1,
    );
  }
  // A displaced resident stays in stock and is therefore available in reserve.
  receive(i: number, k: number, swap: number, score = 0, prize?: Prize) {
    const residents = this.list[i].residents,
      group = this.groups[i];
    if (swap < 0 && residents.length >= this.g.hall.capacity(i)) return false;
    if (swap >= residents.length) return false;
    const slot = swap < 0 ? residents.length : swap;

    const scores = this.list[i].scores!;
    if (swap >= 0) this.storeScore(residents[slot], scores[slot]);
    (this.list[i].uids ??= [])[slot] = register(this.g.save, k, "钓获", {
      score,
      prize,
    });
    scores[slot] = score;
    residents[slot] = k;
    this.g.hall.rep.refresh();
    group[slot] = settle(
      new Fish(k, 202, 238, 1),
      group.filter((_, j) => j !== slot),
    );
    return true;
  }
  transfer(k: number, add: boolean) {
    const a = this.current.residents,
      group = this.groups[this.index];
    if (add) {
      if (this.reserve(k) <= 0) return this.g.note("暂养箱里没有" + kinds[k]);
      if (a.length >= this.capacity)
        return this.g.note("缸已满，请先收回一尾或升级");
      const uid = reservedId(this.g.save, k, this.topScore(k));
      if (!uid) return this.g.note("未找到个体档案");
      (this.current.uids ??= []).push(uid);
      this.current.scores!.push(this.g.save.heldScores?.[k]?.pop() ?? 0);
      a.push(k);
      group.push(settle(new Fish(k, 202, 175 + Math.random() * 100, 1), group));
    } else {
      const j = this.bestSlot(k);
      if (j < 0) return this.g.note("本缸没有" + kinds[k]);
      this.storeScore(k, this.current.scores!.splice(j, 1)[0]);
      this.current.uids!.splice(j, 1);
      a.splice(j, 1);
      group.splice(j, 1);
    }
    this.g.until = 0;
    this.g.hall.rep.refresh();
    this.g.persist();
    this.g.ping(add ? 490 : 305);
  }
  remember() {
    this.history.push(this.current.decor.map((d) => ({ ...d })));
    if (this.history.length > 40) this.history.shift();
  }
  down(x: number, y: number, width: number, id: number, exit: () => void) {
    if (this.drag) return;
    const { unit, center, w, scale } = layout(width);
    const u = (x - center) / w + 0.5;
    if (this.tab === "view" && this.g.controlsUntil <= this.g.time) {
      this.g.controlsUntil = this.g.time + 7;
      return;
    }
    if (y < 74) {
      if (x < 96 * unit) {
        if (this.tab === "view") exit();
        else this.done();
        return;
      }
      if (this.tab === "decor") {
        if (x > width - 92 * unit) {
          this.done();
          return;
        }
        if (Math.abs(x - center) < 50 * unit) {
          const previous = this.history.pop();
          if (previous) {
            this.current.decor = previous;
            this.selected = this.tool = -1;
            this.g.persist();
          } else this.g.note("没有可撤销的操作");
        }
      } else if (x > width - 115 * unit) {
        this.switchTo(
          (this.index + this.list.length + (x > width - 59 * unit ? 1 : -1)) %
            this.list.length,
        );
      }
      return;
    }
    if (this.tab === "view") {
      if (
        !this.current.residents.length &&
        Math.abs(x - center) < 106 &&
        Math.abs(y - 300) < 25
      ) {
        this.tab = "fish";
        return;
      }
      if (y > 635 && u >= 0 && u <= 1) {
        if (u < 1 / 3) this.tab = "fish";
        else if (u < 2 / 3) this.tab = "decor";
        else {
          this.g.hall.upgrade();
          this.g.controlsUntil = this.g.time + 7;
        }
      } else this.g.controlsUntil = 0;
      return;
    }
    if (this.tab === "fish") {
      if (u < 0 || u > 1) return;
      if (y >= 126 && y <= 176) {
        const span = total / 6;
        this.page = Math.min(3, Math.floor(u * 4)) * span + (this.page % span);
        return;
      }
      const row = Math.floor((y - 289) / 55);
      if (row >= 0 && row < 6 && u > 0.64)
        this.transfer(this.page * 6 + row, u > 0.816);
      if (y > 632) {
        if (u < 0.26)
          this.page = (this.page + kinds.length / 6 - 1) % (kinds.length / 6);
        else if (u > 0.74) this.page = (this.page + 1) % (kinds.length / 6);
        else this.done();
      }
      return;
    }
    if (y >= 621) {
      if (u >= 0 && u < 1) {
        const k = Math.floor(u * 6);
        this.tool = this.tool === k ? -1 : k;
        this.selected = -1;
      }
      return;
    }
    const a = this.current.decor;
    if (this.selected >= 0 && y < 138 && u > 0.18 && u < 0.82) {
      const d = a[this.selected];
      this.remember();
      if (u > 0.59) {
        a.splice(this.selected, 1);
        this.selected = -1;
      } else d.size = clamp(d.size + (u < 0.39 ? -0.2 : 0.2), 0.5, 2);
      this.g.persist();
      return;
    }
    if (this.tool >= 0) {
      if (y < 350) return this.g.note("请点下方沙床摆放");
      this.remember();
      this.selected = a.length;
      a.push({
        kind: this.tool,
        x: clamp(x / width, 0.04, 0.96),
        y: clamp(y / 720, 0.59, 0.83),
        size: 1,
      });
      this.tool = -1;
      this.drag = { id, x: 0, y: 0 };
      this.g.persist();
      return;
    }
    const nearest = a
      .map((d, i) => {
        const h = [100, 135, 55, 100, 135, 55][d.kind] * d.size * scale;
        return {
          i,
          dist: Math.hypot(
            (x - d.x * width) / Math.max(22, scale * d.size * 48),
            (y - d.y * 720 + h * 0.46) / Math.max(25, h * 0.64),
          ),
        };
      })
      .sort((a, b) => a.dist - b.dist)[0];
    this.selected = nearest && nearest.dist < 1.12 ? nearest.i : -1;
    if (this.selected >= 0) {
      const d = a[this.selected];
      this.remember();
      this.drag = { id, x: d.x * width - x, y: d.y * 720 - y };
    }
  }
  move(x: number, y: number, width: number, id: number) {
    if (this.drag?.id !== id) return;
    const d = this.current.decor[this.selected];
    d.x = clamp((x + this.drag.x) / width, 0.04, 0.96);
    d.y = clamp((y + this.drag.y) / 720, 0.59, 0.83);
  }
  release() {
    if (this.drag) {
      this.drag = null;
      this.g.persist();
    }
  }
  done() {
    this.release();
    this.tab = "view";
    this.tool = this.selected = -1;
    this.g.controlsUntil = this.g.time + 7;
    this.g.until = 0;
  }
}
