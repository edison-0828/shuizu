import { Reputation } from "../../../src/appeal";
import { arrivalInterval } from "../../../src/economy";
import { fatigueLimit } from "../../../src/visitorStops";
import type { Collection } from "../bridge/convert";
import { layout, position, type Point, type Stop } from "./map";

type Phase =
  | "queue"
  | "pay"
  | "enter"
  | "walk"
  | "watch"
  | "photo"
  | "rest"
  | "leave"
  | "out";
function visitor(id: number, x: number, z: number) {
  return {
    id,
    x,
    z,
    phase: "queue" as Phase,
    age: 0,
    look: 0,
    cell: -1,
    path: [] as number[],
    target: null as Stop | null,
    angle: -Math.PI / 2,
    distance: 0,
    pace: 0,
    sideX: 0,
    sideZ: 0,
    visited: [] as number[],
    rested: false,
  };
}
export type Visitor = ReturnType<typeof visitor>;
export const report = () => ({
  sold: 0,
  revenue: 0,
  base: 0,
  premium: 0,
  decor: 0,
  photos: 0,
  rests: 0,
  departed: 0,
});
export function opening() {
  return {
    serial: 0,
    lastSale: 0,
    day: "",
    daily: report(),
    time: 0,
    arrival: 0,
    people: [] as Visitor[],
    rooms: {} as Record<number, Visitor[]>,
    flash: 0,
    amount: 0,
  };
}
export type Shift = ReturnType<typeof opening>;
export const waiting = (p: Visitor) => p.phase === "queue" || p.phase === "pay";
const dt = 1 / 60;
function set(p: Visitor, phase: Phase) {
  p.phase = phase;
  p.age = 0;
}
function face(p: Visitor, angle: number) {
  const a = angle - p.angle;
  p.angle += Math.atan2(Math.sin(a), Math.cos(a)) * 0.155;
}
function move(p: Visitor, dest: Point, through = false) {
  const dx = dest.x - p.x,
    dz = dest.z - p.z,
    d = Math.hypot(dx, dz);
  if (d < 0.001) return true;
  face(p, Math.atan2(dx, dz));
  const speed = 1.32 + (p.id % 4) * 0.106;
  const amount = Math.min(
    d,
    dt * speed * Math.min(1, p.pace + 0.086, through ? 1 : Math.sqrt(d * 3.6)),
  );
  p.x += (amount * dx) / d;
  p.z += (amount * dz) / d;
  p.distance += amount;
  p.pace += (amount / dt / speed - p.pace) * 0.47;
  return d <= amount;
}
export class Business {
  readonly rep: Reputation;
  floor;
  rebuild() {
    this.floor = layout(this.save, this.sample);
    this.rep.refresh();
    this.rep.refreshDecor();
  }
  private remainder = 0;
  constructor(
    readonly save: Collection,
    readonly state: Shift,
    readonly sample = false,
  ) {
    this.rep = new Reputation(save);
    this.floor = layout(save, sample);
    if (!state.serial) {
      const a = this.floor.front;
      for (let i = 0; i < 3; i++)
        state.people.push(visitor(++state.serial, -1.46 + i * 0.94, a + 1.41));
      state.arrival = 2;
    }
  }
  get count() {
    return this.state.people.filter((p) => !waiting(p) && p.phase !== "out")
      .length;
  }
  advance(seconds: number, date: string) {
    const s = this.state;
    if (date !== s.day) {
      s.day = date;
      s.daily = report();
    }
    this.remainder += seconds;
    while (this.remainder + 1e-9 >= dt) {
      this.remainder -= dt;
      this.tick();
    }
  }
  private sale(p: Visitor) {
    const s = this.state,
      r = this.rep,
      b = s.daily;
    // Serial IDs are issued in FIFO order. Each kiosk sale is atomic with the phase change.
    if (p.id > s.lastSale) {
      s.lastSale = p.id;
      s.amount = r.price;
      s.flash = 1.32;
      b.sold++;
      b.revenue += r.price;
      b.base += r.base;
      b.premium += r.premium;
      b.decor += r.decor.fee;
      this.save.coins += r.price;
      this.save.tickets++;
      this.save.premium! += r.premium;
      this.save.decorIncome! += r.decorExtra;
    }
    set(p, "enter");
  }
  private next(p: Visitor) {
    const { stops, seats, route, exit } = this.floor;
    const free = (a: Stop) =>
      !this.state.people.some((v) => v !== p && v.target?.cell === a.cell);
    const choices = stops.filter(
      (a) => free(a) && !p.visited.includes(a.index),
    );
    const weight = (a: Stop) =>
      ((p.id * 137 + a.cell * 43) % 101) +
      Math.min(65, this.rep.power(a.index));
    choices.sort((a, b) => weight(b) - weight(a));
    let dest: Stop | undefined;
    if (p.visited.length && !p.rested && p.distance * 35 >= fatigueLimit(p.id))
      dest = seats
        .filter(free)
        .sort(
          (a, b) => Math.abs(a.cell - p.cell) - Math.abs(b.cell - p.cell),
        )[0];
    if (!dest && p.visited.length < 2 + (p.id % 2)) dest = choices[0];
    p.target = dest ?? null;
    const avoid = new Set(
      this.state.people.flatMap((v) =>
        v !== p && v.target ? [v.target.cell] : [],
      ),
    );
    const end = dest?.cell ?? exit;
    p.path = route(p.cell, end, avoid) ?? route(p.cell, end) ?? [];
    set(p, dest ? "walk" : "leave");
  }
  private tick() {
    const s = this.state,
      { front, entrance } = this.floor;
    s.time += dt;
    s.flash = Math.max(0, s.flash - dt);
    this.rep.tick(dt);
    const queue = s.people.filter(waiting);
    if (
      (s.arrival -= dt) <= 0 &&
      queue.length < 4 &&
      s.people.length <
        13 + Math.ceil(this.rep.value * 0.09) + this.floor.last - 10
    ) {
      const p = visitor(++s.serial, 2.5, front + 1.41);
      s.people.push(p);
      queue.push(p);
      s.arrival =
        arrivalInterval(this.save.wing ?? 0, this.floor.stops.length > 3) /
        this.rep.flow;
    }
    for (const p of s.people) {
      p.age += dt;
      const before = p.distance;
      switch (p.phase) {
        case "queue": {
          const i = queue.indexOf(p);
          if (move(p, { x: -1.46 + i * 0.94, z: front + 1.41 }) && i === 0)
            set(p, "pay");
          break;
        }
        case "pay":
          face(p, -Math.PI / 2);
          if (p.age >= 1.65 / this.rep.flow) this.sale(p);
          break;
        case "enter":
          if (move(p, position(entrance))) {
            p.cell = entrance;
            this.next(p);
          }
          break;
        case "leave":
        case "walk":
          if (p.path.length) {
            if (move(p, position(p.path[0]), p.path.length > 1))
              p.cell = p.path.shift()!;
          } else if (!p.target) set(p, "out");
          else if (p.target.seat) {
            this.save.rests!++;
            s.daily.rests++;
            p.rested = true;
            set(p, "rest");
          } else {
            p.visited.push(p.target.index);
            set(p, "watch");
          }
          break;
        case "watch":
          face(p, p.target!.angle);
          if (p.age > 2 + (p.id % 3) * 0.54) {
            if (
              (p.id + p.visited.length) % 3 ||
              this.rep.power(p.target!.index)
            )
              set(p, "photo");
            else this.next(p);
          }
          break;
        case "photo":
          if (p.age >= 0.68 && p.age < 0.68 + dt) {
            s.daily.photos++;
            this.save.photos++;
            this.rep.photo(p.target!.index);
          }
          if (p.age > 1.5) this.next(p);
          break;
        case "rest":
          face(p, p.target!.angle);
          if (p.age >= 4.2) this.next(p);
          break;
        case "out":
          if (move(p, { x: 3.66, z: front + 2.86 })) {
            s.daily.departed++;
            p.cell = -2;
          }
          break;
      }
      if (before === p.distance) p.pace *= 0.78;
      p.look =
        (p.look ?? 0) * 0.92 +
        (p.phase === "watch" || p.phase === "photo" ? 0.08 : 0);
      // Ease pedestrians into separate passing lanes within a tile.
      let sx = 0,
        sz = 0;
      if (p.pace > 0.1 && !waiting(p))
        for (const other of s.people) {
          if (other === p) continue;
          const dx = p.x - other.x,
            dz = p.z - other.z,
            d = Math.hypot(dx, dz);
          if (d > 1.23) continue;
          const dirX = Math.sin(p.angle),
            dirZ = Math.cos(p.angle);
          const lateral = dx * dirZ - dz * dirX;
          const weight =
            Math.max(0, 1 - Math.abs(lateral) / 0.65) *
            Math.min(1, (1.23 - d) * 1.65);
          sx += dirZ * weight;
          sz -= dirX * weight;
        }
      p.sideX += 0.14 * (0.24 * Math.tanh(sx * 1.6) - p.sideX);
      p.sideZ += 0.14 * (0.24 * Math.tanh(sz * 1.6) - p.sideZ);
    }
    s.people = s.people.filter((p) => p.cell !== -2);
  }
}
