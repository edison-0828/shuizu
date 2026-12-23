import { glass } from "./glass";
import { Rig, gestures } from "./camera";
import { bubbles } from "./bubbles";
import * as T from "three";
import { reef } from "./reef";
import { shared, sea } from "./light";
import { patrol, names } from "./patrol";
const root = document.querySelector("main")!,
  canvas = document.querySelector("canvas")!;
const capture = new URLSearchParams(location.search).has("capture");
const context = canvas.getContext("webgl2", {
  preserveDrawingBuffer: capture,
  alpha: false,
  antialias: false,
  powerPreference: "high-performance",
});
if (!context) {
  root.outerHTML =
    "<p style='color:white;text-align:center'>此观赏原型需要 WebGL 2，请使用支持硬件加速的浏览器。</p>";
  throw Error("WebGL 2 unavailable");
}
const renderer = new T.WebGLRenderer({
  canvas,
  context,
  antialias: false,
  alpha: false,
  powerPreference: "high-performance",
});
const render = glass(renderer);
renderer.info.autoReset = false;
const rig = new Rig(),
  camera = rig.lens,
  scene = new T.Scene();
scene.add(sea(), sea(true));
reef(scene);
scene.add(bubbles());
const animals = patrol(scene);
let time = 0,
  paused = false,
  show = true,
  night = false;

let cap = 660,
  frames = 0,
  duration = 0;
function fit() {
  const w = Math.max(innerWidth, innerHeight),
    h = Math.min(innerWidth, innerHeight);
  root.style.width = w + "px";
  root.style.height = h + "px";
  root.style.transform =
    "translate(-50%,-50%) rotate(" +
    (innerWidth < innerHeight ? 90 : 0) +
    "deg)";
  const height = Math.min(cap, Math.round(h * devicePixelRatio * 0.78));
  renderer.setSize(Math.round((height * w) / h), height, false);
  shared.aspect.value = camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
function step(dt: number) {
  if (!paused) time += dt;
  shared.clock.value = time;
  animals.forEach((a) => a.update(time));
  const s = 1 - Math.exp(-dt * 3.8);
  rig.update(dt, animals);
  shared.sun.value += ((night ? 0.27 : 1) - shared.sun.value) * s;
  renderer.info.reset();
  render(scene, camera);
}
function select(i: number) {
  rig.select(i);
  document
    .querySelectorAll("nav button")
    .forEach((b, j) => b.setAttribute("aria-pressed", String(j === rig.focus)));
}
names.forEach((name, i) => {
  const b = document.createElement("button");
  b.innerText = name;
  b.onclick = () => select(i);
  document.querySelector("nav")!.append(b);
});
function toggle() {
  show = !show;
  root.classList.toggle("hide", !show);
}
gestures(canvas, rig, toggle);
document.getElementById("pause")!.onclick = () => {
  paused = !paused;
  root.classList.toggle("pause", paused);
};
document.getElementById("sun")!.onclick = () => {
  night = !night;
  root.classList.toggle("night", night);
};
document.getElementById("full")!.onclick = () => {
  if (document.fullscreenElement) document.exitFullscreen();
  else if (document.fullscreenEnabled)
    document.documentElement.requestFullscreen().catch(toggle);
  else toggle();
};
window.onkeydown = (e) => {
  if (e.key === "Escape") {
    select(0);
    if (!show) toggle();
  }
  if (e.key === " ") {
    e.preventDefault();
    document.getElementById("pause")!.click();
  }
  if (/^[0-5]$/.test(e.key)) select(+e.key);
};
fit();
window.onresize = fit;
const params = new URLSearchParams(location.search);
const focus = Number(params.get("focus"));
select(Number.isInteger(focus) && focus >= 0 && focus <= 5 ? focus : 0);
if (params.get("night") === "1") {
  document.getElementById("sun")!.click();
  shared.sun.value = 0.27;
}
document
  .getElementById("back")!
  .setAttribute("href", "index.html" + location.hash);
let prev = performance.now();
function frame(now: number) {
  if (!document.hidden) {
    const ms = now - prev;
    if (ms > 0 && ms < 1500) {
      duration += ms;
      frames++;
      if (duration >= 2600) {
        if ((frames * 1000) / duration < 34 && canvas.height > 385) {
          cap = Math.max(380, Math.round(canvas.height * 0.8));
          fit();
        }
        frames = 0;
        duration = 0;
      }
    }
    step(Math.max(0, Math.min(0.08, ms * 0.001)));
  }
  prev = now;
  requestAnimationFrame(frame);
}
Object.assign(window, {
  advanceTime: (ms: number) => {
    step(ms / 1000);
  },
  render_game_to_text: () =>
    JSON.stringify({
      scene: "3D 珊瑚浅湾",
      time,
      paused,
      show,
      focus: names[rig.focus],
      zoom: rig.zoom,
      angle: rig.azimuth,
      night,
      axes: "x right y up z toward viewer",
      size: [canvas.width, canvas.height],
      triangles: renderer.info.render.triangles,
      calls: renderer.info.render.calls,
      animals: animals.map((a) => [
        names[a.r.k],
        ...a.mesh.position.toArray().map((x) => +x.toFixed(2)),
      ]),
    }),
});
step(0);
requestAnimationFrame(frame);
