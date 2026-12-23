import { bottomDweller, fixedShell } from "./life/registry";
import { clamp, type Fish } from "./shoal";
import { baseId, entries } from "./catalog";
import { whalePose } from "./patrol";
const { abs, sin, cos, hypot, exp, random, min, max } = Math;
type Point = { x: number; y: number };
type Crumb = Point & { vx: number; speed: number; seed: number; age: number };
type Event = Point & {
  fish?: Swimmer;
  kind: "bite" | "surface" | "full";
  age: number;
};
type Swimmer = Point & { vx: number; vy: number; face: number; pitch: number };
type Chase = {
  target: Crumb | null;
  bites: number;
  rest: number;
  pause: number;
  dir: number;
};
type Scout = Swimmer & { id: number; j: number; returning: number };
const newChase = (): Chase => ({
  target: null,
  bites: 0,
  rest: 0,
  pause: 0,
  dir: 1,
});
// Virtual water space is shared across portrait, landscape and the hall thumbnails.
export function formation(t: number, id: number, j: number) {
  const a = t * (0.35 + id * 0.055) + id * 2.55 - j * 0.054,
    phase = j * 8.9;
  const x = 405 * (0.5 + 0.36 * sin(a)) + cos(phase) * 22;
  let y =
    [0.32, 0.68, 0.55][id] * 720 +
    sin(a * 2 + id) * 52.56 +
    sin(phase) * 36 +
    sin(t * 2 + phase) * 2;
  if (id === 2) y += clamp((140 - abs(x - whalePose(t).x)) / 86, 0, 1) * 51;
  const face = Math.tanh(cos(a) * 5);
  return { x, y, face, pitch: 0.22 * cos(a * 2 + id) * face };
}
export class Feeding {
  food: Crumb[] = [];
  effects: Event[] = [];
  scouts: Scout[] = [];
  states = new WeakMap<Swimmer, Chase>();
  eaten = 0;
  cooldown = 0;
  last = -10;
  message = "";
  constructor(public main = false) {}
  state(f: Swimmer) {
    let s = this.states.get(f);
    if (!s) {
      s = newChase();
      this.states.set(f, s);
    }
    return s;
  }
  sprinkle(x: number, time: number, fish: Fish[]) {
    if (this.cooldown > 0) return false;
    this.cooldown = 0.38;
    this.last = time;
    this.message = "";
    const count = this.main ? 12 : Math.min(10, 2 + fish.length * 2);
    if (!this.main && !fish.length) {
      this.message = "空缸 · 先放入小鱼";
      return false;
    }
    if (!this.main && fish.every((f) => this.state(f).rest > 0)) {
      this.message = "小鱼吃饱啦，休息一会儿";
      return false;
    }
    if (this.food.length >= count * 2) {
      this.message = "等小鱼吃完再撒吧";
      return false;
    }
    if (this.main) {
      const candidates = [];
      for (let id = 0; id < 3; id++)
        for (let j = 0; j < (id === 1 ? 19 : 14); j++) {
          if (this.scouts.some((s) => s.id === id && s.j === j)) continue;
          const p = formation(time, id, j),
            q = formation(time + 0.01, id, j);
          candidates.push({
            ...p,
            id,
            j,
            vx: (q.x - p.x) * 100,
            vy: (q.y - p.y) * 100,
            returning: 0,
          });
        }
      candidates.sort(
        (a, b) => hypot(a.x - x, a.y - 80) - hypot(b.x - x, b.y - 80),
      );
      for (const f of this.scouts) {
        const u = min(1, f.returning / 4),
          mix = u * u * (3 - 2 * u),
          home = formation(time, f.id, f.j);
        for (const key of ["x", "y", "face", "pitch"] as const)
          f[key] += (home[key] - f[key]) * mix;
        f.returning = 0;
      }
      this.scouts.push(...candidates.slice(0, max(0, 16 - this.scouts.length)));
    }
    const dropX = clamp(x, this.main ? 16 : 54, this.main ? 389 : 351);
    this.effects.push({ x: dropX, y: 82, kind: "surface", age: 0 });
    for (let i = 0; i < count; i++) {
      const spread = (i + random()) / count - 0.5;
      this.food.push({
        x: dropX + spread * 41,
        y: 77,
        vx: spread * 162 + (dropX < 70 ? 70 : dropX > 335 ? -70 : 0),
        speed: 24 + random() * 18,
        age: -random() * 0.25,
        seed: random() * 6.28,
      });
    }
    return true;
  }
  bite(s: Chase, p: Crumb, x: number, fish: Swimmer) {
    this.food.splice(this.food.indexOf(p), 1);
    this.eaten++;
    s.target = null;
    s.bites++;
    s.pause = 0.58 + random() * 0.35;
    s.dir = x < 70 ? 1 : x > 335 ? -1 : x > p.x ? 1 : -1;
    this.effects.push({ x: p.x, y: p.y, kind: "bite", fish, age: 0 });
    if (s.bites >= 2) {
      s.rest = 16 + random() * 6;
      s.bites = 0;
      this.effects.push({ x: p.x, y: p.y, kind: "full", age: 0 });
    }
  }
  steer(f: Swimmer, group: Swimmer[], dt: number, ratio: number) {
    const s = this.state(f),
      small = !this.main;
    s.rest = max(0, s.rest - dt);
    s.pause = max(0, s.pause - dt);
    const px = (v: Swimmer) => (small ? 28.35 + 0.86 * v.x : v.x),
      py = (v: Swimmer) => (small ? 122.4 + (v.y - 135) * 1.735 : v.y);
    const x = px(f),
      y = py(f);
    if (s.pause > 0.52) return { x: f.vx * 0.32, y: f.vy * 0.22 };
    if (s.pause > 0)
      return { x: s.dir * (small ? 64 : 85), y: small ? 49 : 90 };
    if (s.rest > 0 || !this.food.length) {
      s.target = null;
      return;
    }
    if (!s.target || !this.food.includes(s.target)) {
      s.target = null;
      let best = Infinity;
      for (const p of this.food) {
        if (
          small &&
          bottomDweller(baseId((f as Fish).k)) &&
          (p.y < 364 ||
            (fixedShell(baseId((f as Fish).k)) && abs(x - p.x) * ratio > 42))
        )
          continue;
        if (p.age < 0.15 || p.y > (small ? 472 : 545)) continue;
        let d = hypot((x - p.x) * ratio, y - p.y);
        for (const o of group)
          if (this.states.get(o)?.target === p) d += small ? 42 : 15;
        if (d < best) {
          s.target = p;
          best = d;
        }
      }
    }
    const p = s.target;
    if (!p) return;
    if (p.y > (small ? 480 : 550)) {
      s.target = null;
      return;
    }
    const dx = (p.x - x) * ratio,
      dy = p.y - y,
      dist = hypot(dx, dy) || 0.001;
    const radius = small
      ? min(1.48, ratio * 1.04) * 28 * (f as Fish).size * (f as Fish).density
      : 7;
    const threshold = small ? 10 : 5;
    const toward = dx * f.face;
    // Let the last few pixels travel to the mouth after the fish turns to face the food.
    if (
      dist < radius + threshold &&
      ((small && bottomDweller(baseId((f as Fish).k))) ||
        toward >= -3 ||
        dist < threshold) &&
      dy < radius * 0.8 + threshold
    ) {
      this.bite(s, p, x, f);
      return { x: s.dir * 20, y: 16 };
    }
    const speed = small ? 129 + entries[baseId((f as Fish).k)].speed : 151;
    const v = min(speed, 45 + dist * 1.5);
    let vx = (dx / dist) * v,
      vy = (dy / dist) * v + p.speed * 0.67;
    for (const b of group) {
      if (b === f) continue;
      const u = (x - px(b)) * ratio,
        h = y - py(b),
        r = hypot(u, h) || 1,
        space = small ? 51 : 16;
      if (r < space) {
        const push = (space - r) * min(1, dist / 64) * (small ? 2.6 : 4);
        vx += (u / r) * push;
        vy += (h / r) * push;
      }
    }
    return { x: vx / ratio / (small ? 0.86 : 1), y: vy / (small ? 1.735 : 1) };
  }
  step(dt: number, t: number, group: Fish[], ratio: number) {
    this.cooldown = max(0, this.cooldown - dt);
    for (const p of this.food) {
      p.age += dt;
      if (p.age < 0) continue;
      p.vx *= exp(-dt * 2.1);
      p.x = clamp(
        p.x + dt * (p.vx + 7 * sin(p.age * 2 + p.seed) + 3 * cos(t)),
        this.main ? 12 : 52,
        this.main ? 393 : 353,
      );
      p.y +=
        dt * (p.speed * (1 - exp(-p.age * 3)) + 5 * sin(p.seed + p.age * 3));
    }
    if (this.food.length)
      this.food = this.food.filter((p) => p.y < 565 && p.age < 17);
    if (this.effects.length)
      this.effects = this.effects.filter((e) => (e.age += dt) < 1.05);
    if (!this.main) {
      for (const f of group) {
        const prev = this.states.get(f);
        f.feeding =
          prev || this.food.length
            ? this.steer(f, group, dt, ratio)
            : undefined;
        f.chomp = prev && prev.pause > 0 ? min(1, prev.pause * 2) : 0;
      }
      return;
    }
    for (let f of this.scouts) {
      const steer = this.steer(f, this.scouts, dt, ratio);
      const home = formation(t, f.id, f.j);
      f.returning = steer ? 0 : f.returning + dt;
      const a = 1 - exp(-dt * (steer ? 6 : 3));
      f.vx += ((steer?.x ?? clamp((home.x - f.x) * 2, -170, 170)) - f.vx) * a;
      f.vy += ((steer?.y ?? clamp((home.y - f.y) * 2, -180, 180)) - f.vy) * a;
      f.x = clamp(f.x + dt * f.vx, 6, 399);
      f.y = clamp(f.y + dt * f.vy, 72, 630);
      f.face += (Math.tanh(f.vx / 15) - f.face) * a;
      f.pitch +=
        (Math.atan2(f.vy, abs(f.vx) * ratio + 20) * f.face - f.pitch) * a;
    }
    if (this.scouts.length)
      this.scouts = this.scouts.filter(
        (f) => f.returning < 4 || this.state(f).rest > 0,
      );
  }
  report(group: Fish[]) {
    const all = this.main ? this.scouts : group;
    return {
      pellets: this.food.length,
      eaten: this.eaten,
      chasing: all.filter((f) => this.states.get(f)?.target).length,
      full: all.filter((f) => (this.states.get(f)?.rest ?? 0) > 0).length,
    };
  }
}
export function drawFood(
  c: CanvasRenderingContext2D,
  water: Feeding,
  w: number,
  h: number,
  t: number,
  show: boolean,
) {
  const scale = h === 720 ? 1 : 0.42;
  c.save();
  for (const p of water.food) {
    if (p.age < 0) continue;
    c.globalAlpha = clamp(min((565 - p.y) / 90, 17 - p.age), 0, 1);
    const x = (w * p.x) / 405,
      y = (h * p.y) / 720;
    c.fillStyle = "#703522";
    c.fillRect(x - 4 * scale, y - 4 * scale, 8 * scale, 8 * scale);
    c.fillStyle = "#ff9d30";
    c.fillRect(x - 3 * scale, y - 3 * scale, 6 * scale, 6 * scale);
    c.fillStyle = "#fff39b";
    c.fillRect(x - 3 * scale, y - 3 * scale, 4 * scale, 3 * scale);
  }
  for (const e of water.effects) {
    const x = (w * e.x) / 405,
      y = (h * e.y) / 720,
      a = e.age;
    c.globalAlpha = 1 - a / 1.05;
    if (e.fish && a < 0.16) {
      const f = e.fish,
        small = !water.main;
      const cx = small ? 28.35 + 0.86 * f.x : f.x,
        cy = small ? 122.4 + (f.y - 135) * 1.735 : f.y;
      const dist = small
        ? (f as Fish).size * (f as Fish).density * 27 * min(1.48, w / 390)
        : 7;
      const u = a / 0.16,
        blend = u * u * (3 - 2 * u);
      const mx = (cx * w) / 405 + cos(f.pitch) * f.face * dist,
        my = (cy * h) / 720 + sin(f.pitch) * f.face * dist;
      const sx = x + (mx - x) * blend,
        sy = y + (my - y) * blend;
      c.fillStyle = "#ffe48a";
      c.fillRect(
        sx - 3 * scale,
        sy - 3 * scale,
        (7 - 4 * u) * scale,
        (7 - 4 * u) * scale,
      );
      continue;
    }
    if (e.kind === "full") {
      c.fillStyle = "#ff6997";
      c.font = "bold " + 18 * scale + "px sans-serif";
      c.textAlign = "center";
      c.fillText("♥", x, y - (18 + 26 * a) * scale);
    } else {
      c.strokeStyle = "#e2ffff";
      c.lineWidth = 1.6 * scale;
      if (e.kind === "surface")
        for (let i of [0, 1]) {
          let r = (a * 65 + 5) * (1 + i * 0.46) * scale;
          c.beginPath();
          c.ellipse(x, y, r, r * 0.17, 0, 0, 6.29);
          c.stroke();
        }
      for (let i = 1; i <= 6; i++) {
        c.beginPath();
        c.arc(
          x + sin(i * 4) * a * 34 * scale,
          y - (e.kind === "surface" ? sin(a * 5) * 18 : i * a * 8) * scale,
          (1 + (i % 3)) * scale,
          0,
          6.29,
        );
        c.stroke();
      }
    }
  }
  if (show && h === 720 && (t - water.last > 5 || water.message)) {
    c.globalAlpha = 0.89;
    c.fillStyle = "#073456bc";
    c.beginPath();
    c.roundRect(w / 2 - 101, 89, 202, 29, 10);
    c.fill();
    c.fillStyle = "#fff8cc";
    c.font = 'bold 13px "Microsoft YaHei"';
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText(
      t - water.last < 2 && water.message ? water.message : "轻点水面 · 撒鱼食",
      w / 2,
      104,
    );
  }
  c.restore();
}
