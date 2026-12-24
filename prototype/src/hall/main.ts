import { feeding } from "../life/feed";
import { journey } from "../life/journey";
import { designer } from "../ui/designer";
import { designView } from "../building/view";
import { furnishings } from "../building/furniture";
import { Store } from "../bridge/storage";
import { Business } from "../simulation/business";
import { dashboard } from "../ui/dashboard";
import * as T from "three";
import { Blocks, day } from "./solids";
import { interior } from "./interior";
import { studio } from "../tanks/studio";
import { guests } from "./guests";
import { marble } from "./marble";
import { orbit } from "./orbit";
import { shared } from "../light";
const root = document.querySelector("main")!,
  canvas = document.querySelector("canvas")!;
const capture = new URLSearchParams(location.search).has("capture");
if (
  !canvas.getContext("webgl2", { alpha: true, preserveDrawingBuffer: capture })
) {
  root.textContent = "观赏大厅需要 WebGL 2，请开启硬件加速";
  throw Error("WebGL2 unavailable");
}
const renderer = new T.WebGLRenderer({
  alpha: true,
  canvas,
  preserveDrawingBuffer: capture,
});
renderer.info.autoReset = false;
const scene = new T.Scene(),
  world = new T.Group(),
  g = new Blocks();
scene.add(world);
const store = new Store(),
  record = store.record;
const sim = new Business(record.save, record.shift, record.sample);
const gallery = new T.Group();
world.add(gallery);
const peopleLayer = new T.Group();
gallery.add(peopleLayer);
const visitors = guests(peopleLayer, sim),
  draw = marble(
    scene,
    world,
    renderer,
    sim.floor.extra,
    sim.save.rooms?.[sim.save.wing!],
    sim.floor.tanks,
  );
const furnish = furnishings(gallery);
furnish(sim.floor.items);
const rear = interior(gallery, g, sim.floor, sim.sample);
const $ = (id: string) => document.getElementById(id)!;
let night = false,
  paused = false,
  time = record.shift.time;
const rig = orbit(
  canvas,
  (p) => {
    if (editor.active) return;
    if (feeder.active) {
      feeder.tap(p);
      return;
    }
    if (hud.open) {
      hud.close();
      return;
    }
    const ray = new T.Raycaster();
    ray.setFromCamera(p, rig.camera);
    const hit = ray.intersectObjects(tanks.panes, false)[0];
    if (!hit) {
      root.classList.toggle("hide");
      return;
    }
    hud.tank(hit.object.userData.index);
  },
  sim.floor.extra,
);
const tanks = studio(world, gallery, canvas, sim, rig, () =>
  draw.paint(sim.save.rooms?.[sim.save.wing!], false, sim.floor.tanks),
);
const hud = dashboard(
  store,
  sim,
  tanks,
  (i) => editor.open(i),
  (i) => {
    hud.close();
    feeder.open(i);
  },
  (focus) => {
    if (!store.write()) return;
    const state = [
      time,
      +night,
      +paused,
      ...Object.values(tanks.overview),
      hud.selected ?? -1,
    ].join(",");
    location.href =
      "bay.html?focus=" + focus + "&night=" + Number(night) + "#" + state;
  },
);
const editor = designer(
  store,
  tanks,
  designView(world, gallery, canvas, sim, tanks, rig, draw.paint, furnish),
  rig,
  hud.close,
);
const feeder = feeding(canvas, tanks, rig);
const life = journey(renderer, store, tanks, hud);
const state = location.hash.slice(1).split(",").map(Number);
if (
  (state.length === 8 || state.length === 9) &&
  state.every(Number.isFinite)
) {
  const [t, n, p, yaw, pitch, zoom, x, z] = state;
  time = t;
  night = !!n;
  paused = !!p;
  Object.assign(rig.goal, { yaw, pitch, zoom, x, z });
  Object.assign(rig.view, rig.goal);
  day.value = night ? 0 : 1;
  if (state[8] >= 0 && sim.sample && state[8] < 2 && Number.isInteger(state[8]))
    hud.tank(state[8]);
  history.replaceState(null, "", location.pathname + location.search);
}
function ui() {
  root.classList.toggle("night", night);
  root.classList.toggle("pause", paused);
}
ui();
$("sun").onclick = () => {
  night = !night;
  ui();
};
$("pause").onclick = () => {
  paused = !paused;
  ui();
};
$("full").onclick = () => {
  if (document.fullscreenElement) document.exitFullscreen();
  else if (document.fullscreenEnabled)
    root.requestFullscreen().catch(() => root.classList.toggle("hide"));
  else root.classList.toggle("hide");
};

const actions: Record<string, () => void> = {
  全景: () => {
    hud.close();
    rig.reset();
  },
  "↶": () => (rig.goal.yaw -= Math.PI / 4),
  "－": () => rig.zoom(0.8),
  "＋": () => rig.zoom(1.25),
  "↷": () => (rig.goal.yaw += Math.PI / 4),
};
for (const [key, fn] of Object.entries(actions)) {
  const b = document.createElement("button");
  b.innerText = key;
  const icons: Record<string, string> = {
    "↶": "M8 2v4h6v2h3v3h2v5h-3v-4h-2V9H8v4L1 7z",
    "－": "M3 9h14v3H3z",
    "＋": "M3 9h6V3h3v6h6v3h-6v6H9v-6H3z",
    "↷": "M12 2v4H6v2H3v3H1v5h3v-4h2V9h6v4l7-6z",
  };
  if (icons[key])
    b.innerHTML =
      '<svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" style="display:block"><path d="' +
      icons[key] +
      '"/></svg>';
  b.onclick = fn;
  b.title =
    (
      {
        "↶": "向左旋转",
        "↷": "向右旋转",
        "－": "缩小",
        "＋": "放大",
      } as Record<string, string>
    )[key] || "恢复全景";
  b.setAttribute("aria-label", b.title);
  document.querySelector("nav")!.append(b);
}
window.onkeydown = (e) => {
  if (e.key === " ") {
    e.preventDefault();
    $("pause").click();
  }
  if (e.key === "Escape") {
    hud.close();
    rig.reset();
    root.classList.remove("hide");
  }
  if (e.key === "n") $("sun").click();
};
let cap = 680;
function fit() {
  const w = Math.max(innerWidth, innerHeight),
    h = Math.min(innerWidth, innerHeight);
  root.style.width = w + "px";
  root.style.height = h + "px";
  root.style.transform =
    "translate(-50%,-50%) rotate(" +
    (innerWidth < innerHeight ? 90 : 0) +
    "deg)";
  const pixels = Math.min(cap, Math.round(h * devicePixelRatio * 0.93));
  renderer.setSize(Math.round((pixels * w) / h), pixels, false);
}
window.onresize = () => {
  fit();
  tanks.resize();
  editor.resize();
  feeder.fit();
  if (life.active) life.fit();
};
fit();
const dark = new T.Color(0x04122a),
  bright = new T.Color(0x185678);
scene.background = new T.Color();
let checkpoint = 0;
function dayKey() {
  const d = new Date();
  return [d.getFullYear(), d.getMonth() + 1, d.getDate()].join("-");
}
sim.advance(0, dayKey());
function persist() {
  if (store.record === record && !store.error) store.write();
}
window.addEventListener("pagehide", persist);
window.addEventListener("pageshow", (e) => {
  if (e.persisted) location.reload();
});
document.addEventListener("visibilitychange", () => {
  last = performance.now();
  if (document.hidden) persist();
});
let waterTime = time;
function step(dt: number) {
  if (life.step(dt)) return;
  if (!paused || feeder.active) waterTime += dt;
  if (
    !paused &&
    !editor.active &&
    !feeder.active &&
    !hud.frozen &&
    !store.error
  ) {
    const sale = sim.state.lastSale;
    sim.advance(dt, dayKey());
    time = sim.state.time;
    checkpoint += dt;
    if (checkpoint > 6 || sale !== sim.state.lastSale) {
      persist();
      checkpoint = 0;
    }
  }
  hud.update();
  shared.clock.value = waterTime;
  day.value += ((night ? 0 : 1) - day.value) * (1 - Math.exp(-dt * 1.7));
  (scene.background as T.Color).lerpColors(dark, bright, day.value);
  rig.update(dt);
  rear.visible = Math.cos(rig.view.yaw) > 0;
  tanks.update(waterTime, paused && !feeder.active ? 0 : dt);
  feeder.update();
  peopleLayer.visible = !editor.active;
  visitors.update(time);
  renderer.info.reset();
  draw(rig.camera);
}
Object.assign(window, {
  advanceTime: (ms: number) => step(ms / 1000),
  render_game_to_text: () =>
    JSON.stringify({
      scene: $("name").textContent,
      time,
      night,
      paused,
      day: day.value,
      visitors: sim.count,
      people: sim.state.people.map((p) => [p.id, p.phase, p.x, p.z]),
      selected: hud.selected,
      fleet: sim.save.fleet,
      feed: feeder.report(),
      life: life.report(),
      workshop: hud.preview(),
      building: editor.state(),
      room: sim.save.rooms?.[sim.save.wing!],
      positions: sim.save.tanks,
      sample: sim.sample,
      coins: sim.save.coins,
      daily: sim.state.daily,
      storage: store.error,
      view: rig.view,
      axes: "x right y up z toward entrance",
      calls: renderer.info.render.calls,
      triangles: renderer.info.render.triangles,
      tanks: tanks.panes.map((o) =>
        o.getWorldPosition(new T.Vector3()).project(rig.camera).toArray(),
      ),
    }),
});
let last = performance.now(),
  frames = 0,
  elapsed = 0;
function frame(now: number) {
  if (!document.hidden) {
    const ms = now - last;
    if (ms > 0 && ms < 750) {
      elapsed += ms;
      frames++;
      if (elapsed >= 3000) {
        if ((frames * 1000) / elapsed < 34 && canvas.height > 400) {
          cap = Math.max(400, Math.round(canvas.height * 0.8));
          fit();
        }
        frames = 0;
        elapsed = 0;
      }
    }
    step(Math.max(0, Math.min(0.1, ms * 0.001)));
  }
  last = now;
  requestAnimationFrame(frame);
}
step(0);
if (!capture) requestAnimationFrame(frame);
