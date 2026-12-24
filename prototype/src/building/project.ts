import type { Record3D, Store } from "../bridge/storage";
import { layout, position, type Floor } from "../simulation/map";
import { inventory } from "../../../src/decorShop";
import { floorPrices, furniturePrices } from "../../../src/economy";
import { floors, furniture, tile } from "../../../src/interior";
import { roomScore } from "../../../src/ambienceScore";
import type { Ornament } from "../../../src/exhibits";
import type { Room } from "./grid";
import { cells, direction } from "./grid";
import { span } from "../tanks/geometry";

export type Pose = {
  id: string;
  i: number;
  col: number;
  row: number;
  turn: number;
  decor: Ornament[];
};
export type Plan = { room: Room; poses: Pose[] };
type Book = { plans?: Record<number, (Plan | null)[]> };
export function snapshot({ save: s }: Record3D): Plan {
  const room = structuredClone(
    s.rooms?.[s.wing!] ?? { base: 0, tiles: {}, items: [] },
  );
  delete room.owned;
  const poses = s.tanks.flatMap((t, i) => {
    if ((t.wing ?? 0) !== s.wing) return [];
    const a = s.fleet.active[i];
    return [
      {
        i,
        id: a.id,
        col: t.col,
        row: t.row,
        turn: a.turn ?? 0,
        decor: structuredClone(s.exhibits[i].decor),
      },
    ];
  });
  return { room, poses };
}
export function rotate(p: Pose, base: Record3D) {
  const a = base.save.fleet.active[p.i],
    old = span({ ...a, turn: p.turn });
  p.turn = (p.turn + 1) % 4;
  const next = span({ ...a, turn: p.turn });
  const last = layout(base.save, base.sample).last;
  p.row = Math.max(
    Math.max(3, next.rows),
    Math.min(
      last - 2,
      p.row - Math.floor((old.rows - 1) / 2) + Math.floor((next.rows - 1) / 2),
    ),
  );
  const half = Math.floor((next.cols - 1) / 2);
  p.col = Math.min(29 - next.cols + half, Math.max(1, half, p.col));
}
export function estimate(base: Record3D, plan: Plan) {
  const s = base.save,
    wing = s.wing!,
    room = plan.room;
  const original = structuredClone(
    s.rooms?.[wing] ?? { base: 0, tiles: {}, items: [] },
  );
  const owned = inventory(original);
  const list: string[] = [];
  let cost = 0;
  for (const k of new Set([room.base, ...Object.values(room.tiles)])) {
    if (!Number.isInteger(k) || !floors[k]) throw Error("地板款式无效");
    if (!owned.floors.includes(k)) {
      owned.floors.push(k);
      list.push(floors[k] + "地板");
      cost += floorPrices[k];
    }
  }
  furniture.forEach((name, k) => {
    const n = room.items.filter((a) => a.kind === k).length;
    const have = Math.max(
      original.items.filter((a) => a.kind === k).length,
      owned.counts[k] ?? 0,
    );
    if (n > have) {
      cost += (n - have) * furniturePrices[k];
      list.push(name + " ×" + (n - have));
    }
    owned.counts[k] = Math.max(n, have);
  });
  return { cost, owned, list, score: roomScore(room, s.rank).score };
}
export function candidate(base: Record3D, plan: Plan) {
  const s = base.save,
    wing = s.wing!,
    { room, poses } = plan;
  const tanks = s.tanks.slice(),
    active = s.fleet.active.slice(),
    exhibits = s.exhibits.slice();
  const ids = new Set<number>();
  for (const p of poses) {
    if (
      !Number.isInteger(p.i) ||
      !active[p.i] ||
      active[p.i].id !== p.id ||
      ids.has(p.i) ||
      (tanks[p.i].wing ?? 0) !== wing
    )
      throw Error("方案与当前展缸不同，请重新设计");
    ids.add(p.i);
    direction(p.turn);
    if (
      !Array.isArray(p.decor) ||
      p.decor.length > 500 ||
      p.decor.some(
        (d) =>
          !Number.isInteger(d.kind) ||
          d.kind < 0 ||
          d.kind > 5 ||
          !(
            d.size > 0 &&
            d.size <= 3 &&
            d.x >= 0 &&
            d.x <= 1 &&
            d.y >= 0 &&
            d.y <= 1
          ) ||
          ![d.size, d.x, d.y].every(Number.isFinite),
      )
    )
      throw Error("缸内造景无效");
    tanks[p.i] = { ...tanks[p.i], col: p.col, row: p.row };
    active[p.i] = { ...active[p.i], turn: p.turn };
    exhibits[p.i] = { ...exhibits[p.i], decor: p.decor };
  }
  if (ids.size !== tanks.filter((t) => (t.wing ?? 0) === wing).length)
    throw Error("方案缺少展缸");
  const save = {
    ...s,
    tanks,
    exhibits,
    fleet: { ...s.fleet, active },
    rooms: { ...s.rooms, [wing]: room },
  };
  const floor = layout(save, base.sample);
  for (const k of Object.keys(room.tiles))
    if (!Number.isInteger(+k) || +k < 0 || +k >= 29 * (floor.last + 1))
      throw Error("地板越界");
  return { save, floor };
}
// Reservations survive construction only if the original stop still exists.
function reroute(shift: Record3D["shift"], f: Floor) {
  const occupied = new Set<number>();
  for (const v of shift.people) {
    if (v.cell < 0 || v.phase === "out") continue;
    const old = v.target;
    const pool = (old?.seat ? f.seats : f.stops).filter(
      (s) => s.index === old?.index && !occupied.has(s.cell),
    );
    const target = pool.find((s) => s.cell === old?.cell) ?? pool[0] ?? null;
    if (target) occupied.add(target.cell);
    v.target = target;
    const blocked = !f.route(f.entrance, v.cell);
    if (
      !blocked &&
      old?.cell === target?.cell &&
      old?.seat?.x === target?.seat?.x &&
      old?.seat?.z === target?.seat?.z &&
      !v.path.some((c) => f.blocked.has(c))
    )
      continue;
    if (blocked) v.cell = f.entrance;
    Object.assign(v, position(v.cell));
    v.path = f.route(v.cell, target?.cell ?? f.exit)!;
    v.age = 0;
    v.phase = target ? "walk" : "leave";
  }
}

export class Project {
  readonly start: Plan;
  readonly revision: number;
  readonly last: number;
  history: Plan[] = [];
  future: Plan[] = [];
  current: Plan;
  constructor(readonly base: Record3D) {
    this.start = snapshot(base);
    this.current = this.start;
    this.last = layout(base.save, base.sample).last;
    this.revision = base.save.fleet.revision;
  }
  get changed() {
    return JSON.stringify(this.start) !== JSON.stringify(this.current);
  }
  get affected() {
    return this.current.poses
      .filter(
        (p, i) => JSON.stringify(p) !== JSON.stringify(this.start.poses[i]),
      )
      .map((p) => p.id);
  }
  apply(next: Plan) {
    if (JSON.stringify(next) === JSON.stringify(this.current)) return;
    candidate(this.base, next);
    estimate(this.base, next);
    this.history.push(this.current);
    if (this.history.length > 60) this.history.shift();
    this.current = next;
    this.future = [];
  }
  edit(fn: (plan: Plan) => void) {
    const next = structuredClone(this.current);
    fn(next);
    this.apply(next);
  }
  undo() {
    if (this.history.length) {
      this.future.push(this.current);
      this.current = this.history.pop()!;
    }
  }
  redo() {
    if (this.future.length) {
      this.history.push(this.current);
      this.current = this.future.pop()!;
    }
  }
  get slots() {
    return (this.base.save as Book).plans?.[this.base.save.wing!] ?? [];
  }
  saveSlot(store: Store, i: number) {
    this.guard(store);
    const next = structuredClone(this.base),
      book = next.save as Book;
    const slots = ((book.plans ??= {})[next.save.wing!] ??= []);
    slots[i] = structuredClone(this.current);
    this.write(store, next);
  }
  load(i: number) {
    const data = this.slots[i];
    if (!data) throw Error("暂无方案");
    this.apply(structuredClone(data));
  }
  private guard(store: Store) {
    if (store.readOnly) throw Error("请先恢复 3D 进度");
    if (
      store.record !== this.base ||
      this.base.save.fleet.revision !== this.revision
    )
      throw Error("布局已改变，请重新进入");
  }
  private write(store: Store, next: Record3D) {
    if (!store.write(next)) throw Error(store.error || "保存失败");
    Object.assign(this.base.save, next.save);
    Object.assign(this.base.shift, next.shift);
    store.record = this.base;
  }
  commit(store: Store) {
    this.guard(store);
    const plan = structuredClone(this.current),
      { cost, owned } = estimate(this.base, plan);
    if (cost > this.base.save.coins)
      throw Error("还差 " + (cost - this.base.save.coins) + " 金");
    const { save, floor } = candidate(this.base, plan);
    plan.room.owned = owned;
    save.coins -= cost;
    save.fleet.revision++;
    const next = {
      ...this.base,
      save,
      shift: structuredClone(this.base.shift),
    };
    reroute(next.shift, floor);
    this.write(store, next);
  }
}
export type Cell = { col: number; row: number };
export function rect(a: Cell, b: Cell) {
  return {
    col: Math.min(a.col, b.col),
    row: Math.min(a.row, b.row),
    w: Math.abs(a.col - b.col) + 1,
    h: Math.abs(a.row - b.row) + 1,
  };
}
export function copy(room: Room, a: Cell, b: Cell) {
  const { col, row, w, h } = rect(a, b);
  const items = room.items
    .filter((i) =>
      cells(i).every(
        (c) =>
          c.col >= col && c.row >= row && c.col < col + w && c.row < row + h,
      ),
    )
    .map((i) => ({ ...i, col: i.col - col, row: i.row - row }));
  const tiles = Array.from(
    { length: w * h },
    (_, i) =>
      room.tiles[tile(col + (i % w), row + Math.floor(i / w))] ?? room.base,
  );
  return (target: Room, at: Cell, last: number) => {
    if (at.col < 0 || at.row < 0 || at.col + w > 29 || at.row + h > last + 1)
      throw Error("复制区域越界");
    tiles.forEach(
      (k, i) =>
        (target.tiles[tile(at.col + (i % w), at.row + Math.floor(i / w))] = k),
    );
    target.items.push(
      ...items.map((i) => ({ ...i, col: i.col + at.col, row: i.row + at.row })),
    );
  };
}
