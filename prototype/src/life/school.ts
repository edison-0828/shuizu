import { Feeding } from "../../../src/feeding";
import { Fish } from "../../../src/shoal";
import { bottomDweller, fixedShell } from "../../../src/life/registry";
import { baseId, entries } from "../../../src/catalog";
import { gaitFor } from "../../../src/swim";
const { sin, cos, exp, abs } = Math;
const clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));
export type Volume = {
  index: number;
  x: number;
  z: number;
  h: number;
  w: number;
  d: number;
  focus: number;
};
// Feeding and the original turn/fin dampers use virtual water coordinates.
// Z remains independent so two fish can pass one another while following a pellet.
export class School {
  water = new Feeding();
  fish: Fish[];
  time = 0;
  lanes: number[];
  depth: number[];
  heading: number[];
  speed: number[];
  constructor(
    readonly tank: Volume,
    kinds: number[],
  ) {
    this.lanes = kinds.map((_, i) => (i + 0.5) / kinds.length);
    this.depth = kinds.map((_, i) => 0.12 * cos(i * 2.41));
    this.heading = kinds.map((_, i) => (cos(i * 2.41) < 0 ? Math.PI : 0));
    this.speed = kinds.map((k, i) => {
      const id = baseId(k);
      return (
        (bottomDweller(id)
          ? 0.21
          : id === 33
            ? 0.255
            : 0.47 + entries[id].speed * 0.004) *
        (1 + 0.055 * sin(i * 4.62)) *
        Math.min(1, 5 / tank.w)
      );
    });
    this.fish = kinds.map((k, i) => {
      const f = new Fish(
        k,
        202 + 146 * sin(i * 2.41),
        bottomDweller(baseId(k)) ? 330 : 176 + 120 * this.lanes[i],
        1,
      );
      f.size = 1;
      f.dir =
        f.trunk =
        f.tailFace =
        f.tipFace =
        f.face =
          cos(i * 2.41) < 0 ? -1 : 1;
      if (fixedShell(baseId(k))) f.x = 48 + 308 * this.lanes[i];
      f.vx = fixedShell(baseId(k)) ? 0 : cos(i * 2.41) * this.speed[i] * 146;
      f.vy = 0;
      f.clock = i * 1.67;
      return f;
    });
  }
  sprinkle(u: number) {
    return this.water.sprinkle(52 + clamp(u, 0, 1) * 301, this.time, this.fish);
  }
  report() {
    return { ...this.water.report(this.fish), message: this.water.message };
  }
  step(seconds: number) {
    // The pursuit/eating window must not skip over a crumb on a slow frame.
    for (let left = Math.min(seconds, 24); left > 1e-7; left -= 1 / 60)
      this.tick(Math.min(left, 1 / 60));
  }
  private tick(dt: number) {
    const b = this.tank;
    const ratio = clamp(b.w / b.h, 0.8, 2.35);
    this.time += dt;
    this.water.step(dt, this.time, this.fish, ratio);
    this.fish.forEach((f, i) => {
      const k = baseId(f.k),
        still = fixedShell(k),
        bottom = bottomDweller(k),
        g = gaitFor(k);
      const t = this.time,
        a = t * this.speed[i] + i * 2.41 + 0.1 * g.coast * sin(t * g.cycle + i);
      const lane = this.lanes[i];
      const cruiseX = 202 + 145 * sin(a);
      const cruiseY = bottom
        ? 334 + 3 * sin(i + t)
        : 173 +
          121 * lane +
          (10 + 5 * g.lift) * sin(a * 2 + i * 0.67) +
          4 * sin(t * 1.47 + i);
      const chasing = f.feeding !== undefined;
      const dx = still
        ? 0
        : (f.feeding?.x ??
          clamp(
            (cruiseX - f.x) * 1.42 + 145 * this.speed[i] * cos(a),
            -122,
            122,
          ));
      const dy = bottom
        ? clamp((cruiseY - f.y) * 3, -12, 12)
        : (f.feeding?.y ?? clamp((cruiseY - f.y) * 1.45, -68, 68));
      const follow = 1 - exp(-dt * (chasing ? 7 : 3.2));
      f.vx += (dx - f.vx) * follow;
      f.vy += (dy - f.vy) * follow;
      f.x = clamp(f.x + dt * f.vx, 23, 381);
      f.y = clamp(f.y + dt * f.vy, 112, 344);
      if (abs(dx) > 6) f.dir = Math.sign(dx);
      f.clock += dt;
      f.pose(dt);
      if (still) f.face = f.trunk = f.tailFace = f.tipFace = 1;
      const z = still
        ? 0.18 * sin(i * 2.4)
        : chasing
          ? 0.088 * sin(i * 7.36)
          : 0.144 * cos(a) + 0.043 * sin(i * 5 + t * 0.77);
      // Split crossing paths along the glass normal, with an individual depth lane.
      let offset = 0;
      if (!still)
        for (let j = 0; j < this.fish.length; j++) {
          if (j === i) continue;
          const other = this.fish[j];
          const d =
            Math.abs(f.x - other.x) * ratio * 0.45 + Math.abs(f.y - other.y);
          if (d < 60) offset += (1 - d / 60) * (i > j ? 1 : -1) * 0.087;
        }
      const vz =
        (clamp(z + offset, -0.23, 0.23) - this.depth[i]) * (chasing ? 3 : 2.1);
      this.depth[i] += vz * dt;
      const xSpeed = (f.vx * b.w) / 400;
      const target = Math.atan2(-vz * b.d, xSpeed);
      const diff = target - this.heading[i];
      if (!still && Math.hypot(vz * b.d, xSpeed) > 0.022)
        this.heading[i] +=
          Math.atan2(sin(diff), cos(diff)) *
          (1 - exp(-dt * (4.9 + g.turn * 0.29)));
    });
  }
  point(x: number, y: number, depth = 0) {
    const b = this.tank;
    const u = clamp((x - 202.5) / 301, -0.5, 0.5),
      v = clamp((y - 77) / 433, 0, 1);
    const margin = Math.min(0.59, b.w * 0.212);
    const h = 0.72 + b.h;
    return {
      x: b.x + u * (b.w - 2 * margin),
      y: h - 0.04 - v * (b.h - 0.18),
      z: b.z + depth * b.d,
    };
  }
  position(i: number) {
    const b = this.tank,
      f = this.fish[i],
      k = baseId(f.k);
    const p = this.point(
      28.35 + 0.86 * f.x,
      122.4 + (f.y - 135) * 1.735,
      this.depth[i],
    );
    const pad = Math.min(0.42, b.h * 0.195);
    p.y = bottomDweller(k)
      ? 1.066 + 0.022 * sin(this.time + i)
      : clamp(p.y, 0.88 + pad, b.h + 0.72 - pad);
    return p;
  }
}
