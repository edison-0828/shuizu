import type { Records } from "./fishing/prize";
import { whalePose } from "./patrol";
import type { Brood } from "./breeding";
import { Reputation } from "./appeal";
import type { Exhibit } from "./exhibits";
import type { Game } from "./game";
import { clamp } from "./shoal";
export type Tank = { col: number; row: number; level: number };
export type Ledger = Records & {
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
const cell = (col: number, row: number) => row * 13 + col;
const start = cell(4, 10),
  exit = cell(10, 10);
const front = (t: Tank) => cell(t.col, t.row + 1);
const position = (i: number) => ({ x: X(i % 13), y: Y(Math.floor(i / 13)) });
const occupied = (i: number, ts: Tank[]) =>
  ts.some(
    (t) =>
      Math.abs((i % 13) - t.col) <= 1 &&
      Math.floor(i / 13) <= t.row &&
      Math.floor(i / 13) >= t.row - 1,
  );
function path(from: number, to: number, ts: Tank[]) {
  const parents = new Map([[from, -1]]),
    queue = [from];
  for (const i of queue) {
    if (i === to) {
      const route: number[] = [];
      for (let j = i; j !== from; j = parents.get(j)!) route.unshift(j);
      return route;
    }
    for (const j of [i - 13, i + 1, i - 1, i + 13]) {
      if (
        j < 0 ||
        j >= 143 ||
        Math.abs((j % 13) - (i % 13)) > 1 ||
        parents.has(j) ||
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
  "queue" | "pay" | "enter" | "walk" | "watch" | "photo" | "leave" | "out";
export class Guest {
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
        const still = other.phase === "watch" || other.phase === "photo";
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
                ? other.x > 202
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
      clamp(Math.round((this.x - 46) / 26), 0, 12),
      clamp(Math.round((this.y - 222) / 26), 0, 10),
    );
  }
  walk(x: number, y: number, dt: number) {
    const dx = x - this.x,
      dy = y - this.y,
      d = Math.hypot(dx, dy),
      speed = dt * (54 + (this.id % 4) * 5);
    this.travelled += Math.min(d, speed);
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
  rep: Reputation;
  reportOpen = false;
  flashes: { x: number; y: number; age: number; gain: number }[] = [];
  guests: Guest[] = [];
  counter = 0;
  arrival = 0;
  selected = -1;
  preview: Tank | null = null;
  grab: { x: number; y: number; dx: number; dy: number; id: number } | null =
    null;
  floats: { x: number; y: number; text: string; life: number }[] = [];
  constructor(private g: Game) {
    const s = g.save;
    s.tanks ??= [
      { col: 2, row: 4, level: 1 },
      { col: 10, row: 4, level: 1 },
    ];
    s.tickets ??= 0;
    s.photos ??= 0;
    this.rep = new Reputation(s);
    for (let i = 0; i < 3; i++)
      this.guests.push(new Guest(this.counter++, 141, 529 + 36 * i));
    for (let i = 0; i < 3; i++) {
      const v = new Guest(
        this.counter++,
        X(i === 2 ? 6 : this.tanks[i].col),
        i === 2 ? Y(0) : Y(this.tanks[i].row + 1),
      );
      v.target = i === 2 ? -1 : i;
      v.slot = v.tile;
      v.set("watch", 1 + i);
      this.guests.push(v);
    }
  }
  get tanks() {
    return this.g.save.tanks;
  }
  get price() {
    return this.rep.price;
  }
  get cost() {
    return 30 + 15 * (this.tanks.length - 2);
  }
  get active() {
    return this.tanks[this.selected];
  }
  get valid() {
    const p = this.preview;
    if (!p) return false;
    const others = this.tanks.filter((_, i) => i !== this.selected);
    if (
      others.some(
        (t) => Math.abs(t.col - p.col) < 4 && Math.abs(t.row - p.row) < 4,
      )
    )
      return false;
    const ts = [...others, p];
    return [exit, cell(6, 0), ...ts.map(front)].every(
      (i) => path(start, i, ts) !== null,
    );
  }
  cancel() {
    this.reportOpen = false;
    this.preview = null;
    this.selected = -1;
    this.grab = null;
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
    for (const v of this.guests) {
      if (!["walk", "watch", "photo", "leave"].includes(v.phase)) continue;
      if (occupied(v.tile, this.tanks)) {
        const q = position(front(this.preview));
        v.x = q.x;
        v.y = q.y;
      }
      this.route(v, v.phase === "leave" ? -2 : v.target);
    }
    this.cancel();
    this.g.persist();
    this.g.note("展缸已就位");
  }
  build() {
    this.selected = this.tanks.length;
    for (let row of [8, 3, 4, 5, 6, 7])
      for (let col of [6, 2, 10, 1, 5, 9, 3, 7, 11, 4, 8]) {
        this.preview = { row, col, level: 1 };
        if (this.valid) return;
      }
    this.cancel();
    this.g.note("场地已满，先调整展缸位置");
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
        else if (this.active.level < 3 && this.spend(25 * this.active.level)) {
          this.active.level++;
          this.g.persist();
          this.g.note("升级成功 · 票价 +1");
        }
      } else if (x < 201) this.build();
      else this.g.goFishing();
      return;
    }
    const hit = this.tanks.findIndex(
      (t) =>
        Math.abs(X(t.col) - x) < 49 && y > Y(t.row) - 86 && y < Y(t.row) + 9,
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
      this.move(x, y, id);
      return;
    }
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
    const a = this.grab;
    if (!a || a.id !== id) return;
    if (!this.preview && Math.hypot(x - a.x, y - a.y) < 6) return;
    this.preview = {
      level: this.preview?.level ?? this.active.level,
      col: clamp(Math.round((x + a.dx - 46) / 26), 1, 11),
      row: clamp(Math.round((y + a.dy - 222) / 26), 3, 8),
    };
  }

  // Reserve a reachable viewing tile for the whole approach and visit.
  private options(target: number, v: Guest) {
    const goal = target < 0 ? cell(6, 0) : front(this.tanks[target]);
    return [goal, goal - 1, goal + 1].filter(
      (slot) =>
        !occupied(slot, this.tanks) &&
        !this.guests.some((o) => o !== v && o.slot === slot),
    );
  }
  route(v: Guest, target: number): void {
    v.target = target;
    v.set(target === -2 ? "leave" : "walk");
    const goal =
      target === -2
        ? exit
        : target === -1
          ? cell(6, 0)
          : front(this.tanks[target]);

    v.excited = false;
    if (target !== -2) {
      for (const tile of this.options(target, v)) {
        const steps = path(v.tile, tile, this.tanks);
        if (steps) {
          v.slot = tile;
          v.route = [v.tile, ...steps];
          return;
        }
      }
      return this.route(v, -2);
    }
    v.slot = -1;
    v.route = [v.tile, ...(path(v.tile, goal, this.tanks) ?? [])];
  }
  next(v: Guest) {
    v.extra = false;
    if (v.visited.length >= 2) {
      this.route(v, -2);
      return;
    }
    let pick = -2,
      max = -Infinity;
    for (const i of [-1, ...this.tanks.map((_, i) => i)]) {
      if (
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
    this.rep.tick(dt);
    for (const f of this.flashes) f.age += dt;
    while (this.flashes[0]?.age > 1.02) this.flashes.shift();
    this.floats = this.floats.filter((f) => (f.life -= dt) > 0);
    const queue = this.guests.filter(
      (v) => v.phase === "queue" || v.phase === "pay",
    );
    if (
      (this.arrival -= dt) <= 0 &&
      queue.length < 3 &&
      this.guests.length < 13 + Math.ceil(this.rep.value * 0.09)
    ) {
      this.guests.push(new Guest(this.counter++, 141, 660));
      this.arrival = 2.5 / this.rep.flow;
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
          if (v.walk(141, 529 + 36 * i, dt) && i === 0) {
            v.dir = -1;
            v.set("pay", 1.65 / this.rep.flow);
          }
          break;
        }
        case "pay":
          if (v.timer <= 0) {
            this.g.save.premium! += this.rep.premium;
            this.g.save.coins += this.price;
            this.g.save.tickets++;
            this.g.persist();
            this.floats.push({
              x: 84,
              y: 473,
              text: "+" + this.price,
              life: 1.2,
            });
            v.set("enter");
          }
          break;
        case "enter":
          if (v.walk(X(4), Y(10), dt)) this.next(v);
          break;
        case "walk":
        case "leave": {
          if (v.route.length) {
            const q = position(v.route[0]);
            if (v.walk(q.x, q.y, dt)) v.route.shift();
          } else if (v.phase === "leave") v.set("out");
          else {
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
        case "watch":
          if (v.timer <= 0) {
            v.set("photo", 1.35);
          }
          break;
        case "photo":
          if (v.timer <= 0.69 && v.timer + dt > 0.69) {
            const before = this.rep.buzz;
            this.rep.photo(v.target);
            if (this.rep.power(v.target) > 0)
              this.flashes.push({
                x: v.sx,
                y: v.sy - 49,
                gain: this.rep.buzz - before,
                age: 0,
              });
            this.g.save.photos++;
            this.g.persist();
          }
          if (v.timer <= 0) {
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
          v.walk(X(10), 672, dt);
          break;
      }
      if (v.phase === "watch" || v.phase === "photo") {
        const star = this.rep.display.tanks[v.target]?.star;
        v.excited = !!star;
        const fish = this.g.exhibits.groups[v.target];
        const focus =
          v.target < 0
            ? whalePose(this.g.time).x
            : fish?.length
              ? fish[star?.slot ?? v.id % fish.length].x
              : 202;
        const view =
          v.target < 0
            ? focus
            : X(this.tanks[v.target].col) + (focus - 202) * 0.18;
        v.gaze +=
          (Math.tanh((view - v.x) / 23) - v.gaze) * (1 - Math.exp(-dt * 4));
      }
      v.animate(dt, this.guests, this.tanks);
    }
    this.guests = this.guests.filter((v) => v.y < 670);
  }
}
