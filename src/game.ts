import { FishingSound } from "./fishing/sound";
import { Feedback } from "./fishing/feedback";
import { Outfit } from "./fishing/outfit";
import { Landing } from "./fishing/landing";
import { Fishing } from "./fishing/tide";
import { Feeding } from "./feeding";
import { Nursery } from "./breeding";
import { Atlas } from "./atlas";
import { population, total } from "./catalog";
import { Exhibits } from "./exhibits";
import { Hall, type Ledger } from "./hall";
import { Fish, spawn, kinds, clamp } from "./shoal";
const { hypot, sin, cos, random } = Math;
type Point = { x: number; y: number };
type Net = Point & { age: number; r: number; hits: Fish[]; flight: number };
export function netPose(n: Net, p: Point) {
  const t = n.age - n.flight;
  const smooth = (v: number) => {
    v = clamp(v, 0, 1);
    return v * v * (3 - 2 * v);
  };
  const out = smooth(n.age / n.flight),
    back = smooth((t - 0.28) / 0.68);
  const k = out * (1 - back);
  let fx = 0,
    fy = 0;
  for (const f of n.hits) {
    fx += f.pulse * cos(f.beat) * 4;
    fy += f.pulse * sin(f.beat) * 5;
  }
  const weight = Math.sqrt(n.hits.length || 1);
  return {
    x: p.x + (n.x - p.x) * k + fx / weight,
    y: p.y + (n.y - p.y) * k + fy / weight,
    back,
    r: 9 + (n.r - 9) * out * (1 - 0.46 * smooth(t / 0.55) - 0.54 * back),
  };
}
export function catchPose(n: Net, p: Point, i: number) {
  const { x, y, back, r } = netPose(n, p),
    f = n.hits[i];
  const a = clamp((n.age - n.flight) / 0.32, 0, 1),
    offset = (1 - a) ** 2;
  const spread = n.hits.length > 1 ? r * 0.52 : 0,
    theta = (i * 2 * Math.PI) / n.hits.length;
  return {
    x:
      x +
      (f.x - n.x) * offset +
      cos(theta) * spread * (1 - offset) +
      cos(f.beat) * f.pulse * 6,
    y: y + (f.y - n.y) * offset + sin(theta) * spread * (1 - offset),
    scale: 1 - back * 0.68 - a * 0.16,
  };
}
const key = "seabreeze-v1";
function load() {
  try {
    const s = JSON.parse(localStorage.getItem(key) || "null");
    if (s) {
      s.stock = kinds.map((_, i) => s.stock[i] ?? 0);
      return s;
    }
  } catch {}
  return { coins: 0, level: 0, stock: kinds.map(() => 0) };
}
export class Game {
  waters: Feeding[] = [];
  mainWater = new Feeding(true);
  ratio = 1;
  get water() {
    return this.exhibits.index < 0
      ? this.mainWater
      : this.tankWater(this.exhibits.index);
  }
  tankWater(i: number) {
    return (this.waters[i] ??= new Feeding());
  }
  sound = new FishingSound(this);
  effects = new Feedback(this);
  fishing = new Fishing();
  goFishing(z = this.outfit.kit.zone) {
    this.effects.clear();
    this.fishing.enter(this.atlas.page === "book");
    this.atlas.close();
    this.hall.cancel();
    this.outfit.screen = null;
    const changed = this.outfit.kit.zone !== z;
    this.outfit.choose(z);
    if (changed) this.persist();
    this.until = 0;
  }
  returnFromFishing() {
    this.fishing.open = false;
    if (this.fishing.fromBook) this.atlas.page = "book";
  }
  atlas = new Atlas(this);
  zone = 0;
  watching = false;
  controlsUntil = 0;
  save: Ledger = load();
  outfit = new Outfit(this);
  hall = new Hall(this);
  exhibits = new Exhibits(this);
  sea = true;
  time = 0;
  oxygen = 120;
  bag: number[] = [];
  fish: Fish[] = [];
  net: Net | null = null;
  player = { x: 194, y: 360, vx: 0, vy: 0, dir: 1 };
  move = { x: 0, y: 0 };
  aim: Point | null = null;
  charge = 0;
  particles: (Point & {
    vx: number;
    vy: number;
    life: number;
    drop: boolean;
  })[] = [];
  ripples: { x: number; age: number }[] = [];
  msg = "";
  until = 0;
  audio?: AudioContext;
  nursery = new Nursery(this);
  landing = new Landing(this);
  constructor() {
    this.sea = false;
    this.refreshFish();
    this.landing.resume();
  }
  refreshFish() {
    this.fish = [];
    this.exhibits.sync();
  }
  get radius() {
    return 40 + this.save.level * 5 + this.charge * 23;
  }
  persist() {
    try {
      localStorage.setItem(key, JSON.stringify(this.save));
    } catch {
      this.note("浏览器未开放存档");
    }
  }
  note(s: string) {
    this.msg = s;
    this.until = this.time + 2;
  }
  ping(f: number) {
    let a = this.audio;
    if (!a || this.save.quiet || document.hidden) return;
    let o = a.createOscillator(),
      g = a.createGain();
    o.frequency.value = f;
    o.frequency.exponentialRampToValueAtTime(f * 1.7, a.currentTime + 0.13);
    g.gain.value = 0.07;
    g.gain.exponentialRampToValueAtTime(0.001, a.currentTime + 0.19);
    o.connect(g).connect(a.destination);
    o.start(a.currentTime);
    o.stop(a.currentTime + 0.2);
  }
  dive(zone = 0) {
    this.atlas.close();
    this.zone = zone;
    this.hall.cancel();
    this.sea = true;
    this.oxygen = 120;
    this.bag = [];
    this.until = 0;
    this.player.x = 194;
    this.player.y = 360;
    this.fish = spawn(population(zone), true);
  }
  dock() {
    if (this.net) for (const f of this.net.hits) this.bag.push(f.k);
    this.ripples = [];
    this.sea = false;
    this.net = null;
    this.aim = null;
    this.particles = [];
    this.move = { x: 0, y: 0 };
    const rare = this.bag.filter((k) => k >= total).length;
    for (let k of this.bag) this.save.stock[k]++;
    this.note(
      (this.oxygen <= 0 ? "氧气耗尽 · " : "") +
        "已入暂养箱  +" +
        this.bag.length +
        " 尾" +
        (rare ? " · 稀有 " + rare + " 尾" : ""),
    );
    this.bag = [];
    this.refreshFish();
    this.persist();
  }
  upgrade() {
    let s = this.save,
      cost = (s.level + 1) * 25;
    if (s.level >= 4) return;
    if (s.coins < cost) return this.note("还差 " + (cost - s.coins) + " 金币");
    s.coins -= cost;
    s.level++;
    this.note("网口半径 +5");
    this.persist();
  }
  cast(target: Point) {
    if (!this.sea || this.net) return;
    if (this.bag.length >= 10) return this.note("运输箱已满，请返航");
    const p = this.player,
      d = hypot(target.x - p.x, target.y - p.y);
    if (d > 182) return this.note("距离太远，靠近一点");
    p.dir = target.x > p.x ? 1 : -1;
    this.net = {
      ...target,
      age: 0,
      r: this.radius,
      hits: [],
      flight: 0.15 + d / 720,
    };
    this.ping(155);
  }
  burst = (x: number, y: number, drop = false) => {
    if (drop) this.ripples.push({ x, age: 0 });
    for (let i = 0; i < 16; i++)
      this.particles.push({
        x,
        y,
        vx: random() * 145 - 72,
        vy: -random() * 145,
        life: 0.4 + random() * 0.35,
        drop,
      });
  };
  updateNet(dt: number, n: Net) {
    const prev = n.age;
    n.age += dt;
    if (prev < n.flight && n.age >= n.flight) {
      this.burst(n.x, n.y);
      for (let f of this.fish) {
        if (f.air) continue;
        let d = hypot(f.x - n.x, f.y - n.y);
        if (d <= n.r && this.bag.length + n.hits.length < 10) {
          n.hits.push(f);
          f.capture();
          f.fear = 1;
        } else if (d < n.r + 110) f.flee(n.x, n.y);
      }
      this.ping(n.hits.length ? 510 : 95);
    }
    if (n.age >= n.flight + 0.96) {
      for (let f of n.hits) this.bag.push(f.k);
      this.fish = this.fish.filter((f) => !f.trapped);
      this.note(
        n.hits.length
          ? Array.from(new Set(n.hits.map((f) => kinds[f.k])))
              .sort((a, b) => b.length - a.length)
              .slice(0, 2)
              .join(" · ") +
              "  +" +
              n.hits.length
          : "空网 · 试着瞄准鱼头前方",
      );
      this.net = null;
    }
  }
  step(dt: number) {
    this.time += dt;
    if (this.fishing.open) {
      this.fishing.tick(dt);
      this.landing.tick(dt);
      this.effects.tick(dt);
    }
    this.nursery.advance(dt);
    this.atlas.step(dt);
    let p = this.player;
    this.mainWater.step(dt, this.time, [], this.watching ? this.ratio : 1);
    this.exhibits.groups.forEach((group, i) =>
      this.tankWater(i).step(
        dt,
        this.time,
        group,
        this.watching && this.exhibits.index === i ? this.ratio : 1,
      ),
    );
    if (this.sea) {
      this.oxygen -= dt;
      if (this.aim) this.charge = Math.min(1, this.charge + dt * 1.6);
      let a = 1 - Math.exp(-dt * 7);
      p.vx += (this.move.x * 156 - p.vx) * a;
      p.vy += (this.move.y * 156 - p.vy) * a;
      if (Math.abs(p.vx) > 8 && !this.net) p.dir = Math.sign(p.vx);
      p.x = clamp(p.x + p.vx * dt, 32, 373);
      p.y = clamp(p.y + p.vy * dt, 141, 591);
      if (this.net) this.updateNet(dt, this.net);
      if (this.oxygen <= 0 && !this.net) this.dock();
    } else {
      this.hall.step(dt);
      for (const group of this.exhibits.groups)
        for (const f of group) f.update(dt, group, false, () => {});
    }
    for (let f of this.fish)
      f.update(dt, this.fish, this.sea, (x, y) => this.burst(x, y, true));
    this.ripples = this.ripples.filter((r) => (r.age += dt) < 0.72);
    for (let f of this.fish) {
      if ((f.recovery > 0.32 || f.pulse > 0.2) && random() < dt * 22) {
        const source =
          f.trapped && this.net
            ? catchPose(this.net, p, this.net.hits.indexOf(f))
            : f;
        this.particles.push({
          x: source.x + random() * 12 - 6,
          y: source.y,
          vx: random() * 22 - 11,
          vy: -35 - random() * 38,
          life: 0.35,
          drop: false,
        });
      }
    }
    for (let b of this.particles) {
      b.x += dt * b.vx;
      b.y += dt * b.vy;
      b.vy += b.drop ? dt * 440 : 0;
      b.life -= dt;
    }
    this.particles = this.particles.filter(
      (b) => b.life > 0 && (!b.drop || b.y <= 107),
    );
  }
}
