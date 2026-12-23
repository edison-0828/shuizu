import type { Individual } from "./life/individuals";
import type { ReturnData } from "./returns";
import type { JournalData } from "./goals";
import { buildCost, upgradeCost, arrivalInterval } from "./economy";
import { pickStop, fatigueLimit, type Pause } from "./visitorStops";
import { seat, blocks, cols, type Interior, type Furnishing } from "./interior";
import {
  FloorCamera,
  bayHeight,
  extensions,
  slots,
  capacity,
} from "./expansion";
import type { Records } from "./fishing/prize";
import { whalePose } from "./patrol";
import type { Brood } from "./breeding";
import { Reputation } from "./appeal";
import type { Exhibit } from "./exhibits";
import type { Game } from "./game";
import { clamp } from "./shoal";
import { wingOf } from "./ranks";
export type Tank = { wing?: number; col: number; row: number; level: number };
export type Ledger = Records & {
  individuals?: Individual[];
  rank?: number;
  catalogSize?: number;
  journal?: JournalData;
  returns?: ReturnData;
  legacyXp?: number;
  decorBuzz?: number;
  scenePhotos?: number;
  decorIncome?: number;
  rests?: number;
  rooms?: Record<number, Interior>;
  wide?: boolean;
  wing?: number;
  quiet?: boolean;
  heldScores?: Record<number, number[]>;
  press?: number;
  premium?: number;
  starPhotos?: number;
  brood?: Brood;
  hatched: number;
  coins: number;
  level: number;

  tanks: Tank[];
  exhibits: Exhibit[];
  tickets: number;
  photos: number;
};
export const X = (col: number) => 46 + 26 * col,
  Y = (row: number) => 222 + 26 * row;
const cell = (col: number, row: number) => row * cols + col;

const front = (t: Tank) => cell(t.col, t.row + 1);
const position = (i: number) => ({
  x: X(i % cols),
  y: Y(Math.floor(i / cols)),
});
const occupied = (i: number, ts: Tank[]) =>
  ts.some(
    (t) =>
      Math.abs((i % cols) - t.col) <= 1 &&
      Math.floor(i / cols) <= t.row &&
      Math.floor(i / cols) >= t.row - 1,
  );
function path(
  from: number,
  to: number,
  ts: Tank[],
  lastRow: number,
  blocked: Set<number>,
) {
  const parents = new Map([[from, -1]]),
    queue = [from];
  for (const i of queue) {
    if (i === to) {
      const route: number[] = [];
      for (let j = i; j !== from; j = parents.get(j)!) route.unshift(j);
      return route;
    }
    for (const j of [i - cols, i + 1, i - 1, i + cols]) {
      if (
        j < 0 ||
        j >= (lastRow + 1) * cols ||
        Math.abs((j % cols) - (i % cols)) > 1 ||
        parents.has(j) ||
        blocked.has(j) ||
        occupied(j, ts)
      )
        continue;
      queue.push(j);
      parents.set(j, i);
    }
  }
  return null;
}
type Phase =
  | "queue"
  | "pay"
  | "enter"
  | "walk"
  | "watch"
  | "photo"
  | "leave"
  | "out"
  | "rest";
export class Guest {
  pause?: Pause;
  distance = 0;
  rested = false;
  scenicPhoto = false;
  excited = false;
  extra = false;
  phase: Phase = "queue";
  timer = 0;
  route: number[] = [];
  slot = -1;
  target = -1;
  visited: number[] = [];
  stride = 0;
  age = 0;
  elapsed = 0;
  pace = 0;
  facing = 0;
  front = 0;
  approach = 0;
  gaze = 0;
  sx: number;
  sy: number;
  private travelled = 0;
  // Keep the route authoritative; the illustrated body follows through corners.
  animate(dt: number, crowd: Guest[], tanks: Tank[]) {
    const ease = (speed: number) => 1 - Math.exp(-speed * dt);
    this.age += dt;
    this.elapsed += dt;
    this.pace +=
      ((this.travelled > 0 ? 1 : 0) - this.pace) *
      ease(this.travelled ? 17 : 13);
    this.stride +=
      this.travelled * (Math.PI / (this.id % 4 === 2 ? 10.7 : 12.8));
    this.travelled = 0;
    this.facing +=
      ((Math.abs(this.dir) === 1 ? this.dir : 0) - this.facing) * ease(15);
    this.front += ((this.dir === 2 ? 1 : 0) - this.front) * ease(15);
    this.approach +=
      ((this.phase === "watch" || this.phase === "photo" ? 1 : 0) -
        this.approach) *
      ease(6);
    // Pass on the open side of a viewing spot without changing the path grid.
    let sideX = 0,
      sideY = 0;
    if (this.phase === "walk" || this.phase === "leave") {
      for (const tank of tanks) {
        const dx = this.x - X(tank.col),
          dy = this.y - Y(tank.row);
        const gap = Math.abs(dx);
        if (gap >= 50 && gap < 64 && dy < 23 && dy > -95)
          sideX +=
            Math.sign(dx) *
            (64 - gap) *
            Math.min(1, (23 - dy) / 25, (dy + 95) / 21);
      }
      for (const other of crowd) {
        if (other === this) continue;
        const dx = this.x - other.x,
          dy = this.y - other.y;
        const near = clamp(1 - (dx * dx + dy * dy) / 1444, 0, 1);
        if (!near) continue;
        const still =
          other.phase === "watch" ||
          other.phase === "photo" ||
          other.phase === "rest";
        const room = still ? 24 : 12;
        if (Math.abs(this.dir) === 1) {
          sideY +=
            (Math.abs(dy) > 10 ? Math.sign(dy) : still ? 1 : this.dir) *
            near *
            room;
        } else {
          sideX +=
            (Math.abs(dx) > 10
              ? Math.sign(dx)
              : still
                ? other.x > 410
                  ? -1
                  : 1
                : this.dir === 0
                  ? 1
                  : -1) *
            near *
            room;
        }
      }
    }
    this.sx += (this.x + clamp(sideX, -21, 21) - this.sx) * ease(16);
    this.sy += (this.y + clamp(sideY, -20, 23) - this.sy) * ease(16);
  }
  dir = 0;
  constructor(
    public id: number,
    public x: number,
    public y: number,
  ) {
    this.sx = x;
    this.sy = y;
  }
  set(phase: Phase, time = 0) {
    this.elapsed = 0;
    this.phase = phase;
    this.timer = time;
  }
  get tile() {
    return cell(
      clamp(Math.round((this.x - 46) / 26), 0, cols - 1),
      Math.max(0, Math.round((this.y - 222) / 26)),
    );
  }
  walk(x: number, y: number, dt: number) {
    const dx = x - this.x,
      dy = y - this.y,
      d = Math.hypot(dx, dy),
      approach =
        this.pause && this.route.length === 1
          ? 0.45 + 0.55 * Math.min(1, d / 23)
          : 1,
      speed = dt * (54 + (this.id % 4) * 5) * approach;
    this.travelled += Math.min(d, speed);
    if (this.phase === "walk") this.distance += Math.min(d, speed);
    if (d <= speed) {
      this.x = x;
      this.y = y;
      return true;
    }

    this.dir = Math.abs(dx) > Math.abs(dy) ? Math.sign(dx) : dy < 0 ? 0 : 2;
    this.x += (speed * dx) / d;
    this.y += (speed * dy) / d;
    return false;
  }
}
export class Hall {
  camera = new FloorCamera(() => this.extra);
  get extra() {
    return extensions(this.g.save.rank) * bayHeight;
  }
  get lastRow() {
    return 10 + this.extra / 26;
  }
  get limit() {
    return slots(this.g.save.rank);
  }
  capacity(i: number) {
    return capacity(this.tanks[i], this.g.save.rank);
  }
  get size() {
    let fish = 0,
      space = 0;
    this.tanks.forEach((t, i) => {
      if (wingOf(t) === this.wing) {
        fish += this.g.save.exhibits[i].residents.length;
        space += this.capacity(i);
      }
    });
    return {
      fish,
      space,
      tanks: this.local.length,
      limit: this.limit,
      offset: this.camera.offset,
      extra: this.extra,
      overview: this.camera.overview,
    };
  }
  expand(delta: number) {
    for (const v of this.guests) {
      if (["queue", "pay", "enter", "out"].includes(v.phase)) {
        v.y += delta;
        v.sy += delta;
      } else if (v.phase === "leave") this.route(v, -2);
    }
    this.floats.length = 0;
  }
  scroll(dt: number) {
    const a = this.camera.edge;
    if (!a || !this.grab || !this.preview) return;
    const speed = clamp((a.y - 506) / 64, 0, 1) - clamp((154 - a.y) / 64, 0, 1);
    if (speed) {
      this.camera.jump(this.camera.offset + dt * 245 * speed);
      this.move(a.x, a.y, a.id);
    }
  }
  rep: Reputation;
  reportOpen = false;
  flashes: {
    x: number;
    y: number;
    age: number;
    scenic?: boolean;
    gain: number;
  }[] = [];
  guests: Guest[] = [];
  counter = 0;
  arrival = 0;
  selected = -1;
  preview: Tank | null = null;
  grab: { x: number; y: number; dx: number; dy: number; id: number } | null =
    null;
  floats: { x: number; y: number; text: string; life: number }[] = [];
  constructor(
    private g: Game,
    readonly wing = 0,
    shared?: Reputation,
  ) {
    const s = g.save;
    if (!s.wide) {
      s.tanks?.forEach((t) => (t.col += 8));
      s.wide = true;
    }
    s.tanks ??= [
      { col: 10, row: 4, level: 1 },
      { col: 18, row: 4, level: 1 },
    ];
    s.tickets ??= 0;
    s.photos ??= 0;
    this.rep = shared ?? new Reputation(s);
    if (wing) return;
    for (let i = 0; i < 3; i++)
      this.guests.push(
        new Guest(this.counter++, 349, this.extra + 529 + 36 * i),
      );
    for (let i = 0; i < 3; i++) {
      const v = new Guest(
        this.counter++,
        X(i === 2 ? 14 : this.tanks[i].col),
        i === 2 ? Y(0) : Y(this.tanks[i].row + 1),
      );
      v.target = i === 2 ? -1 : i;
      v.slot = v.tile;
      v.set("watch", 1 + i);
      this.guests.push(v);
    }
  }
  get local() {
    return this.tanks.filter((t) => wingOf(t) === this.wing);
  }
  get tanks() {
    return this.g.save.tanks;
  }
  get price() {
    return this.rep.price;
  }
  get cost() {
    return buildCost(this.local.length, this.wing);
  }
  get active() {
    return this.tanks[this.selected];
  }
  get valid() {
    const p = this.preview;
    if (!p) return false;
    const others = this.tanks.filter(
      (t, i) => wingOf(t) === this.wing && i !== this.selected,
    );
    if (
      others.some(
        (t) => Math.abs(t.col - p.col) < 4 && Math.abs(t.row - p.row) < 4,
      )
    )
      return false;
    return this.fits([...others, p], this.items);
  }
  get items() {
    return this.g.save.rooms?.[this.wing]?.items ?? [];
  }
  fits(ts: Tank[], items: Furnishing[]) {
    const blocked = blocks(items);
    for (const i of blocked) {
      const row = Math.floor(i / cols);
      if (
        ts.some(
          (t) =>
            Math.abs(t.col - (i % cols)) <= 2 &&
            row >= t.row - 3 &&
            row <= t.row + 1,
        )
      )
        return false;
    }
    const approaches = items
      .filter((a) => seat(a.kind))
      .map((a) => cell(a.col, a.row + 1));
    if (
      approaches.some(
        (i) => i === cell(12, this.lastRow) || i === cell(18, this.lastRow),
      )
    )
      return false;
    return [
      cell(18, this.lastRow),
      cell(14, 0),
      ...ts.map(front),
      ...approaches,
    ].every(
      (i) =>
        path(cell(12, this.lastRow), i, ts, this.lastRow, blocked) !== null,
    );
  }
  cancel() {
    this.camera.release();
    this.reportOpen = false;
    this.preview = null;
    this.selected = -1;
    this.grab = null;
  }
  upgrade() {
    const tank = this.active;
    if (!tank || tank.level >= 3 || !this.spend(upgradeCost(tank.level)))
      return;
    const old = this.price;
    tank.level++;
    this.g.persist();
    this.g.note(
      "容量 +1" +
        (this.price > old
          ? " · 票价 +" + (this.price - old) + " 金"
          : " · 升级成功"),
    );
  }
  spend(n: number) {
    if (this.g.save.coins < n) {
      this.g.note("还差 " + (n - this.g.save.coins) + " 金币");
      return false;
    }
    this.g.save.coins -= n;
    return true;
  }
  place() {
    if (!this.valid || !this.preview) return this.g.note("请留出观赏通道");
    if (this.selected === this.tanks.length && !this.spend(this.cost)) return;
    this.tanks[this.selected] = this.preview;
    this.g.exhibits.sync();
    this.repath();
    this.cancel();
    this.g.persist();
    this.g.note("展缸已就位");
  }
  repath() {
    for (const v of this.guests) {
      if (!["walk", "watch", "photo", "rest", "leave"].includes(v.phase))
        continue;
      if (
        !path(
          v.tile,
          cell(18, this.lastRow),
          this.local,
          this.lastRow,
          blocks(this.items),
        ) ||
        occupied(v.tile, this.local) ||
        blocks(this.items).has(v.tile)
      ) {
        const q = position(cell(12, this.lastRow));
        v.x = v.sx = q.x;
        v.y = v.sy = q.y;
      }
      if (
        v.phase === "rest" &&
        v.pause &&
        v.tile === v.slot &&
        this.items.some(
          (a) =>
            seat(a.kind) && a.col === v.pause?.col && a.row === v.pause.row,
        )
      )
        continue;
      if (v.pause) {
        v.pause = undefined;
        v.slot = -1;
        this.next(v);
      } else this.route(v, v.phase === "leave" ? -2 : v.target);
    }
  }
  quickBuild() {
    const p = this.camera.pan;
    if (!p || p.dragged || this.preview || this.local.length >= this.limit)
      return;
    const y = p.y + this.camera.offset;
    const j = Math.floor((y - 441) / bayHeight);
    if (
      j < 0 ||
      j >= this.extra / bayHeight ||
      Math.abs(y - 441 - j * bayHeight - 72) > 33
    )
      return;
    const col = [2, 6, 10, 14, 18, 22, 26].find(
      (n) => Math.abs(p.x - X(n)) < 40,
    );
    if (!col) return;
    this.selected = this.tanks.length;
    this.preview = { wing: this.wing, col, row: 13 + j * 5, level: 1 };
    if (!this.valid) this.cancel();
  }
  build() {
    if (this.local.length >= this.limit)
      return this.g.note(
        this.limit === slots(30)
          ? "本厅已满，可切换展厅"
          : "本厅已满，升级水族馆可扩建",
      );
    this.selected = this.tanks.length;
    const last = this.lastRow - 2;
    const rows = new Set([
      8,
      4,
      ...Array.from({ length: this.extra / bayHeight }, (_, j) => 13 + 5 * j),
      ...Array.from({ length: last - 2 }, (_, n) => n + 3),
    ]);
    for (let row of rows)
      for (let col of [
        14,
        6,
        22,
        10,
        18,
        2,
        26,
        ...Array.from({ length: 27 }, (_, i) => 1 + i),
      ]) {
        this.preview = { row, col, level: 1, wing: this.wing };
        if (this.valid) {
          this.camera.focus(row);
          return;
        }
      }
    this.cancel();
    this.g.note("缸位不足，请调整布局或升级扩建");
  }
  down(x: number, y: number, id: number) {
    if (y >= 642) {
      if (this.preview) {
        if (x < 200) this.cancel();
        else this.place();
        return;
      }
      if (this.active) {
        if (x < 98) this.cancel();
        else if (x < 200) this.preview = { ...this.active };
        else this.upgrade();
      } else if (x < 201) this.build();
      else this.g.goFishing();
      return;
    }
    const screenY = y;
    y += this.camera.offset;
    const hit = this.tanks.findIndex(
      (t) =>
        wingOf(t) === this.wing &&
        Math.abs(X(t.col) - x) < 49 &&
        y > Y(t.row) - 86 &&
        y < Y(t.row) + 9,
    );
    if (this.preview) {
      const on =
        Math.abs(X(this.preview.col) - x) < 49 &&
        Math.abs(Y(this.preview.row) - 38 - y) < 48;
      this.grab = {
        x,
        y,
        dx: on ? X(this.preview.col) - x : 0,
        dy: on ? Y(this.preview.row) - y : 38,
        id,
      };
      this.move(x, screenY, id);
      return;
    }
    if (hit < 0 && this.extra) this.camera.start(id, screenY, x);
    this.selected = hit;
    if (this.active)
      this.grab = {
        x,
        y,
        dx: X(this.active.col) - x,
        dy: Y(this.active.row) - y,
        id,
      };
  }
  move(x: number, y: number, id: number) {
    if (this.camera.drag(id, y)) return;
    const a = this.grab;
    if (!a || a.id !== id) return;
    this.camera.edge = { x, y, id };
    y += this.camera.offset;
    if (!this.preview && Math.hypot(x - a.x, y - a.y) < 6) return;
    this.preview = {
      wing: this.wing,
      level: this.preview?.level ?? this.active.level,
      col: clamp(Math.round((x + a.dx - 46) / 26), 1, cols - 2),
      row: clamp(Math.round((y + a.dy - 222) / 26), 3, this.lastRow - 2),
    };
  }

  // Reserve a reachable viewing tile for the whole approach and visit.
  private options(target: number, v: Guest) {
    const goal = target < 0 ? cell(14, 0) : front(this.tanks[target]);
    return [goal, goal - 1, goal + 1].filter(
      (slot) =>
        !blocks(this.items).has(slot) &&
        !occupied(slot, this.local) &&
        !this.guests.some((o) => o !== v && o.slot === slot),
    );
  }
  route(v: Guest, target: number): void {
    v.pause = undefined;
    v.target = target;
    v.set(target === -2 ? "leave" : "walk");
    const goal =
      target === -2
        ? cell(18, this.lastRow)
        : target === -1
          ? cell(14, 0)
          : front(this.tanks[target]);

    v.excited = false;
    if (target !== -2) {
      for (const tile of this.options(target, v)) {
        const steps = path(
          v.tile,
          tile,
          this.local,
          this.lastRow,
          blocks(this.items),
        );
        if (steps) {
          v.slot = tile;
          v.route = [v.tile, ...steps];
          return;
        }
      }
      return this.route(v, -2);
    }
    v.slot = -1;
    v.route = [
      v.tile,
      ...(path(v.tile, goal, this.local, this.lastRow, blocks(this.items)) ??
        []),
    ];
  }
  private detour(v: Guest) {
    const rating = this.rep.decor.rooms[this.wing];
    if (!rating?.score) return false;
    const rooms = this.local,
      blocked = blocks(this.items);
    return pickStop(
      v,
      this.guests,
      this.items,
      rating.spots,
      this.lastRow,
      rating.score,
      (i) =>
        blocked.has(i) || occupied(i, rooms)
          ? null
          : path(v.tile, i, rooms, this.lastRow, blocked),
    );
  }
  next(v: Guest) {
    v.extra = false;
    if (this.detour(v)) return;
    if (v.visited.length >= 2) {
      this.route(v, -2);
      return;
    }
    let pick = -2,
      max = -Infinity;
    for (const i of [-1, ...this.tanks.map((_, i) => i)]) {
      if (
        (i >= 0 && wingOf(this.tanks[i]) !== this.wing) ||
        v.visited.includes(i) ||
        (i >= 0 && this.g.save.exhibits?.[i]?.residents.length === 0)
      )
        continue;
      const free = this.options(i, v).length;
      if (!free) continue;
      // Stable preferences keep visiting decisions independent of frame rate.
      const preference = Math.sin(
        v.id * 17.44 + (i + 2) * 6.91 + v.visited.length * 2.7,
      );
      const interest =
        this.rep.power(i) * 0.18 + free * 1.05 + preference * 1.58;
      if (interest > max) {
        pick = i;
        max = interest;
      }
    }
    this.route(v, pick);
  }
  step(dt: number) {
    if (this.preview) return;
    if (!this.wing) this.rep.tick(dt);
    for (const f of this.flashes) f.age += dt;
    while (this.flashes[0]?.age > 1.02) this.flashes.shift();
    this.floats = this.floats.filter((f) => (f.life -= dt) > 0);
    const local = this.local;
    const queue = this.guests.filter(
      (v) => v.phase === "queue" || v.phase === "pay",
    );
    if (
      (this.arrival -= dt) <= 0 &&
      queue.length < 3 &&
      this.guests.length <
        13 +
          this.extra / 26 +
          Math.ceil(this.rep.value * 0.09) +
          Math.min(8, this.items.length)
    ) {
      this.guests.push(new Guest(this.counter++, 349, this.extra + 660));
      this.arrival =
        arrivalInterval(
          this.wing,
          local.some(
            (t) =>
              this.g.save.exhibits?.[this.tanks.indexOf(t)]?.residents.length,
          ),
        ) / this.rep.flow;
    }
    for (const v of this.guests) {
      v.timer -= dt;
      if (
        v.target >= 0 &&
        this.g.save.exhibits?.[v.target]?.residents.length === 0 &&
        ["walk", "watch", "photo"].includes(v.phase)
      ) {
        v.visited.push(v.target);
        this.next(v);
      }
      switch (v.phase) {
        case "queue": {
          const i = queue.indexOf(v);
          if (i < 0) break;
          if (v.walk(349, this.extra + 529 + 36 * i, dt) && i === 0) {
            v.dir = -1;
            v.set("pay", 1.65 / this.rep.flow);
          }
          break;
        }
        case "pay":
          if (v.timer <= 0) {
            this.g.save.premium! += this.rep.premium;
            this.g.save.decorIncome! += this.rep.decorExtra;
            this.g.save.coins += this.price;
            this.g.save.tickets++;
            this.g.journal?.record("sales");
            this.g.persist();
            this.floats.push({
              x: 292,
              y: this.extra + 473,
              text: "+" + this.price,
              life: 1.2,
            });
            v.set("enter");
          }
          break;
        case "enter":
          if (v.walk(X(12), Y(this.lastRow), dt)) this.next(v);
          break;
        case "walk":
        case "leave": {
          if (v.route.length) {
            const q = position(v.route[0]);
            if (v.walk(q.x, q.y, dt)) {
              v.route.shift();
              // On longer walks, break at a tile boundary and resume sightseeing after rest.
              if (
                v.phase === "walk" &&
                !v.pause &&
                !v.rested &&
                v.distance >= fatigueLimit(v.id) &&
                v.route.length > 4 &&
                v.route.length % 6 === 0 &&
                this.items.length
              )
                this.detour(v);
            }
          } else if (v.phase === "leave") v.set("out");
          else if (v.pause?.kind === "seat") {
            v.dir = 2;
            v.set("rest", 3.8 + (v.id % 3) * 0.47);
          } else if (v.pause?.kind === "scenery") {
            v.dir = 0;
            v.set("watch", 1.05 + 0.15 * (v.id % 3));
          } else {
            v.dir = 0;
            v.set(
              "watch",
              1.8 +
                (v.id % 3) * 0.4 +
                Math.min(1.65, this.rep.power(v.target) * 0.06),
            );
          }
          break;
        }
        case "rest":
          if (!v.rested && v.elapsed >= 0.72) {
            v.rested = true;
            v.distance = 0;
            this.g.save.rests!++;
            this.g.persist();
          }
          if (v.timer <= 0) {
            v.pause = undefined;
            v.slot = -1;
            this.next(v);
          }
          break;
        case "watch":
          if (v.timer <= 0) {
            v.set("photo", 1.35);
          }
          break;
        case "photo":
          if (v.timer <= 0.69 && v.timer + dt > 0.69) {
            if (v.pause?.kind === "scenery") {
              const before = this.rep.decorHeat;
              this.rep.snapScene();
              this.g.journal?.record("decor");
              v.scenicPhoto = true;
              this.flashes.push({
                x: v.sx,
                y: v.sy - 52,
                age: 0,
                gain: this.rep.decorHeat - before,
                scenic: true,
              });
            } else {
              const before = this.rep.buzz;
              this.rep.photo(v.target);
              if (this.rep.power(v.target) > 0)
                this.flashes.push({
                  x: v.sx,
                  y: v.sy - 49,
                  gain: this.rep.buzz - before,
                  age: 0,
                });
            }
            this.g.save.photos++;
            this.g.persist();
          }
          if (v.timer <= 0) {
            if (v.pause) {
              v.pause = undefined;
              v.slot = -1;
              this.next(v);
              break;
            }
            if (!v.extra && this.rep.power(v.target) >= 16 && v.id % 3 === 0) {
              v.extra = true;
              v.set("watch", 0.82);
              break;
            }
            v.visited.push(v.target);
            this.next(v);
          }
          break;
        case "out":
          v.walk(X(18), this.extra + 672, dt);
          break;
      }
      if (v.phase === "watch" || v.phase === "photo") {
        const star = this.rep.display.tanks[v.target]?.star;
        v.excited = !!star || !!v.pause;
        const fish = this.g.exhibits.groups[v.target];
        const focus =
          v.target < 0
            ? whalePose(this.g.time).x
            : fish?.length
              ? fish[star?.slot ?? v.id % fish.length].x
              : 202;
        const view = v.pause
          ? X(v.pause.col)
          : v.target < 0
            ? focus + 208
            : X(this.tanks[v.target].col) + (focus - 202) * 0.18;
        v.gaze +=
          (Math.tanh((view - v.x) / 23) - v.gaze) * (1 - Math.exp(-dt * 4));
      }
      v.animate(dt, this.guests, local);
    }
    this.guests = this.guests.filter((v) => v.y < this.extra + 670);
  }
}
