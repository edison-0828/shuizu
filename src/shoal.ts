import { current } from "./life/motion";
import { bottomDweller, fixedShell } from "./life/registry";
import { pose, gaitFor, drive } from "./swim";
import { baseId, entries } from "./catalog";
export { kinds } from "./catalog";
export const clamp = (n: number, a: number, b: number) =>
  Math.min(b, Math.max(a, n));
const { sin, cos, abs, random, hypot } = Math;
export class Fish {
  density = 1;
  bed = Math.random();
  feeding?: { x: number; y: number };
  chomp = 0;
  vx = 0;
  vy = 0;
  face = 1;
  beat = random() * 6;
  clock = random() * 8;
  fear = 0;
  air = false;
  next = 2.2;
  launch = false;
  recovery = 0;
  pitch = 0;
  tailFace = 1;
  wing = 0;
  effort = 0;
  caughtTime = 0;
  pulse = 0;
  turn = 0;
  coil = 0;
  trunk = 1;
  tipFace = 1;
  tailPitch = 0;
  finBeat = this.beat * 1.3;
  pose(dt: number) {
    pose(this, dt);
  }
  capture() {
    this.trapped = true;
    this.launch = false;
    this.caughtTime = 0;
    this.dir = this.face >= 0 ? 1 : -1;
  }

  trapped = false;
  size = 0.84 + random() * 0.3;
  constructor(
    public k: number,
    public x: number,
    public y: number,
    public dir: number,
  ) {
    this.trunk = this.tipFace = this.tailFace = this.face = dir;
    this.vx = fixedShell(baseId(k)) ? 0 : dir * 32;
  }
  update(
    dt: number,
    group: Fish[],
    sea: boolean,
    splash: (x: number, y: number) => void,
  ) {
    this.clock += dt;
    this.fear = Math.max(0, this.fear - dt * 1.4);
    if (this.trapped) {
      this.caughtTime += dt;
      const t = this.caughtTime;
      this.pulse =
        Math.min(1, t * 18) *
        Math.exp(-t * 1.35) *
        (0.35 + 0.65 * Math.pow(cos((t * 10) / this.size), 2));
      this.vx *= Math.exp(-dt * 7);
      this.vy *= Math.exp(-dt * 7);
      this.pose(dt);
      return;
    }
    this.recovery = Math.max(0, this.recovery - dt);
    if (this.air) {
      this.vy += 386 * dt;
      this.y += this.vy * dt;
      this.x += this.vx * dt;
      if (this.y >= 106) {
        this.air = false;
        this.recovery = 0.72;
        splash(this.x, 106);
      }
      this.pose(dt);
      return;
    }
    const kind = baseId(this.k),
      profile = entries[kind];
    const flying = kind === 4 && sea;
    const top = sea ? 106 : 135,
      bottom = sea ? 594 : 330;
    if (flying) this.next -= dt;
    if (this.x < 58 + Math.max(0, -this.vx) * 0.16) this.dir = 1;
    if (this.x > 347 - Math.max(0, this.vx) * 0.16) this.dir = -1;
    if (
      flying &&
      this.next < 0 &&
      !this.fear &&
      abs(this.vx) > 20 &&
      this.dir * this.vx > 0 &&
      (this.dir === 1
        ? this.x > 101 && this.x < 199
        : this.x < 304 && this.x > 206)
    )
      this.launch = true;
    const t = this.clock;
    const gait = gaitFor(this.k);
    const crowded = !sea && group.length > 5;
    this.density +=
      (Math.max(0.67, 1 - 0.052 * Math.max(0, group.length - 5)) -
        this.density) *
      (1 - Math.exp(-4 * dt)) *
      (sea ? 0 : 1);
    const surge = drive(this) - 1 + gait.coast * 0.625;
    let dx =
        this.dir * (profile.speed * (1 + surge * 0.86) + 5 * cos(t * 0.78)),
      dy = gait.lift * (25 * sin(t * gait.cycle * 0.64) + 16 * cos(t * 0.8));
    for (const b of group) {
      if (b === this || b.trapped || b.air) continue;
      const u = this.x - b.x,
        v = this.y - b.y,
        r = hypot(u, v * (crowded ? 1.55 : 1)) || 1;
      if (crowded && r < 75) {
        dx += (u / r) * (75 - r) * 1.85;
        dy += (v / r) * (75 - r) * 3.1;
      } else if (r < 51) {
        dx += (u / r) * (51 - r) * 2;
        dy += (v / r) * (51 - r) * 2;
      } else if (!crowded && r < 130 && baseId(b.k) === kind) {
        dy += b.vy * 0.2 - v * 0.25;
        dx -= u * 0.18;
      }
    }
    // Build upward velocity under water; cross the surface without teleporting.
    if (sea) dy += (profile.lane - this.y) * 0.58;
    if (kind === 7) {
      dx *= 0.65 + 0.32 * sin(t * 2);
      dy *= 0.7;
    }
    if (kind === 10) dy *= 0.56;
    if (kind === 11) dy += 25 * sin(t * 2.9);
    if (kind === 9) dy += 20 * sin(t * 1.6);
    if (flying) dy = (163 - this.y) * 1.8 + dy * 0.35;
    if (this.launch) {
      dx = 125 * this.dir;
      dy = -183;
    } else {
      if (this.y < top + 44) dy += (top + 44 - this.y) * 3;
      if (this.y > bottom - 38) dy -= (this.y - bottom + 38) * 3;
    }
    if (this.feeding) {
      dx = this.feeding.x;
      dy = this.feeding.y;
      if (abs(dx) > 8) this.dir = Math.sign(dx);
    }
    if (kind >= 12) ({ dx, dy } = current(this, kind, dx, dy, sea));
    const a =
      1 -
      Math.exp(
        -dt *
          (this.feeding
            ? 7
            : this.launch
              ? 7
              : this.recovery > 0.5
                ? 6
                : this.fear
                  ? 3
                  : 4),
      );
    this.vx += (dx - this.vx) * a;
    this.vy += (dy - this.vy) * a;
    this.x = clamp(this.x + this.vx * dt, 26, 379);
    this.y = clamp(this.y + this.vy * dt, top, bottom);
    if (this.launch && this.y <= 106) {
      this.launch = false;
      this.air = true;
      this.next = 6 + random() * 4;
      splash(this.x, 106);
    }
    this.pose(dt);
  }
  flee(x: number, y: number) {
    this.launch = false;
    let a = Math.atan2(this.y - y, this.x - x);
    this.dir = cos(a) > 0 ? 1 : -1;
    this.vx = cos(a) * 182;
    this.vy = sin(a) * 150;
    this.fear = 1;
  }
}
// New bottom residents settle in the widest available gap, keeping fixed shells apart.
export function settle(f: Fish, others: Fish[]) {
  if (!bottomDweller(baseId(f.k))) return f;
  const occupied = others.filter((o) => o !== f && bottomDweller(baseId(o.k)));
  let gap = -1;
  for (let x = 48; x <= 356; x += 7) {
    const space = Math.min(
      ...occupied.map((o) => Math.abs(x - o.x)),
      (fixedShell(baseId(f.k)) ? 136 : 188) - Math.abs(x - 202) * 0.85,
    );
    if (space > gap) {
      gap = space;
      f.x = x;
    }
  }
  f.y = 325 - f.bed * 11;
  return f;
}
export function spawn(list: number[], sea: boolean) {
  const group: Fish[] = [];
  list.forEach((k, i) => {
    const f = new Fish(
      k,
      64 + ((i * 113) % 280),
      sea
        ? baseId(k) === 4
          ? 158
          : clamp(entries[baseId(k)].lane + ((i * 71) % 200) - 100, 188, 555)
        : bottomDweller(baseId(k))
          ? 320
          : 160 + ((i * 59) % 144),
      i % 2 ? 1 : -1,
    );
    group.push(sea ? f : settle(f, group));
  });
  return group;
}
