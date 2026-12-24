import { tile } from "../../../src/interior";
import type { Cell, Plan, Pose } from "./project";
import { Project, candidate, copy, rect, rotate } from "./project";
import { bounds } from "../tanks/geometry";
import { cells } from "./grid";
import { anchor, drop } from "./reef";
import { cell, type Selection, type DesignView, type Point } from "./view";
type Tool = "select" | "pan" | "floor" | "add" | "plant" | "copy" | "paste";
export class Tools {
  tool: Tool = "select";
  choice = 0;
  reef = -1;
  selected?: Selection;
  draft?: Plan;
  notice = "";
  error = "";
  area?: ReturnType<typeof rect>;
  paste?: ReturnType<typeof copy>;
  private start?: Cell;
  private prev?: Cell;
  private origin?: Point;
  private before?: Selection;
  constructor(
    readonly project: Project,
    readonly view: DesignView,
  ) {}
  get plan() {
    return this.draft ?? this.project.current;
  }
  get target() {
    return this.plan.poses.find((p) => p.i === this.reef);
  }
  get item() {
    return this.selected?.type === "item"
      ? this.plan.room.items[this.selected.i]
      : undefined;
  }
  get tank() {
    return this.selected?.type === "tank"
      ? this.plan.poses.find((p) => p.i === this.selected!.i)
      : undefined;
  }
  get piece() {
    return this.selected?.type === "reef"
      ? this.target?.decor[this.selected.i]
      : undefined;
  }
  select(tool: Tool = "select", choice = 0) {
    this.tool = tool;
    this.choice = choice;
    this.selected = undefined;
    this.notice = this.error = "";
  }
  hit(p: Point): Selection | undefined {
    const t = this.target;
    if (t) {
      const q = this.view.local(t, p),
        b = this.view.display(t);
      let best = Infinity,
        i = -1;
      t.decor.forEach((d, j) => {
        const a = anchor(b, d),
          r = Math.hypot(q.x - a.x, q.z - a.z);
        if (r < Math.max(0.15, a.h * 0.55) && r < best) {
          best = r;
          i = j;
        }
      });
      if (i >= 0) return { type: "reef", i };
      return;
    }
    const { col, row } = cell(p);
    const j = this.plan.room.items.findIndex((a) =>
      cells(a).some((c) => c.col === col && c.row === row),
    );
    if (j >= 0) return { type: "item", i: j };
    for (const pose of this.plan.poses) {
      const b = this.view.display(pose),
        r = bounds(
          { ...this.project.base.save.tanks[pose.i], ...pose },
          b.asset,
        );
      if (col >= r.left && col <= r.right && row >= r.top && row <= r.bottom)
        return { type: "tank", i: pose.i };
    }
  }
  down(pt: Point) {
    this.notice = this.error = "";
    this.origin = pt;
    this.start = cell(pt);
    this.before = this.selected;
    this.draft = structuredClone(this.project.current);
    const { room } = this.draft;
    if (this.tool === "select") this.selected = this.hit(pt);
    if (this.tool === "add") {
      room.items.push({ ...this.start, kind: this.choice });
      this.selected = { type: "item", i: room.items.length - 1 };
    }
    if (this.tool === "plant" && this.target) {
      this.target.decor.push({
        x: 0.5,
        y: 0.71,
        size: 1.36,
        kind: this.choice,
      });
      this.selected = { type: "reef", i: this.target.decor.length - 1 };
    }
    this.move(pt);
  }
  move(pt: Point) {
    const d = this.draft,
      s = this.start;
    if (!d || !s) return;
    const now = cell(pt),
      { col, row } = now;
    if (this.reef < 0 && col === this.prev?.col && row === this.prev.row)
      return;
    this.error = "";
    try {
      if (this.tool === "copy") this.area = rect(s, now);
      else if (this.tool === "paste") {
        d.room = structuredClone(this.project.current.room);
        this.paste!(d.room, now, this.project.last);
      } else if (this.tool === "floor") {
        const a = this.prev ?? s,
          n = Math.max(1, Math.abs(a.col - col), Math.abs(a.row - row));
        for (let i = 0; i <= n; i++) {
          const x = Math.round(a.col + ((col - a.col) * i) / n),
            y = Math.round(a.row + ((row - a.row) * i) / n);
          if (x >= 0 && x <= 28 && y >= 0 && y <= this.project.last)
            d.room.tiles[tile(x, y)] = this.choice;
        }
      } else if (this.piece && this.target) {
        const b = this.view.display(this.target),
          a = this.view.local(this.target, pt);
        if (this.tool === "select") {
          const old = this.project.current.poses.find((p) => p.i === this.reef)!
            .decor[this.selected!.i];
          const start = this.view.local(this.target, this.origin!),
            o = anchor(b, old);
          if (Math.hypot(a.x - start.x, a.z - start.z) < 0.012) return;
          a.x += o.x - start.x;
          a.z += o.z - start.z;
        }
        if (
          Math.abs(a.x - b.x) > b.w / 2 + 0.04 ||
          Math.abs(a.z - b.z) > b.d / 2 + 0.04 ||
          (b.focus === 5 && Math.hypot(a.x - b.x, a.z - b.z) > b.w / 2 + 0.04)
        )
          throw Error("请放在缸内的底砂上");
        drop(b, this.piece, a.x, a.z);
      } else if (this.tank || this.item) {
        const dest = this.tank ?? this.item!;
        const from = this.tank
          ? this.project.current.poses.find((p) => p.i === this.selected!.i)
          : this.project.current.room.items[this.selected!.i];
        dest.col = (from?.col ?? s.col) + col - s.col;
        dest.row = (from?.row ?? s.row) + row - s.row;
      }
      if (
        this.tool === "copy" &&
        (Math.min(s.col, col) < 0 ||
          Math.min(s.row, row) < 0 ||
          Math.max(s.col, col) > 28 ||
          Math.max(s.row, row) > this.project.last)
      )
        throw Error("框选范围超出展厅");
      if (this.reef < 0 && this.tool !== "floor" && this.tool !== "copy")
        candidate(this.project.base, d);
    } catch (e) {
      this.error = (e as Error).message;
    }
    this.prev = now;
  }
  up() {
    if (!this.draft) return;
    if (this.error) {
      this.cancel();
      return;
    }
    try {
      if (this.tool === "copy") {
        this.paste = copy(this.draft.room, this.start!, this.prev!);
        this.select("paste");
        this.notice = "点选要粘贴的左上角 · 仅复制地板与完整家具";
      } else {
        this.project.apply(this.draft);
        if (
          this.tool === "add" ||
          this.tool === "plant" ||
          this.tool === "paste"
        )
          this.tool = "select";
      }
    } catch (e) {
      this.error = (e as Error).message;
      this.selected = this.before;
    }
    this.clear();
  }
  private clear() {
    this.area = this.start = this.prev = this.draft = undefined;
  }
  cancel() {
    if (this.draft) this.selected = this.before;
    this.clear();
  }
  turn() {
    const s = this.selected;
    if (!s) return;
    this.project.edit((d) => {
      if (s.type === "tank")
        rotate(
          d.poses.find((p) => p.i === s.i)!,
          this.project.base,
        );
      if (s.type === "item") {
        const a = d.room.items[s.i];
        a.turn = ((a.turn ?? 0) + 1) % 4;
      }
    });
  }
  remove() {
    const s = this.selected;
    if (!s) return;
    this.project.edit((d) => {
      if (s.type === "item") d.room.items.splice(s.i, 1);
      if (s.type === "reef")
        d.poses.find((p) => p.i === this.reef)!.decor.splice(s.i, 1);
    });
    this.select();
  }
  scale(delta: number) {
    const s = this.selected;
    if (s?.type !== "reef") return;
    this.project.edit((d) => {
      const part = d.poses.find((p) => p.i === this.reef)!.decor[s.i];
      part.size = Math.min(1.94, Math.max(0.52, part.size + delta));
    });
  }
}
