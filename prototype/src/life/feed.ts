import * as T from "three";
import type { Studio } from "../tanks/studio";
import type { orbit } from "../hall/orbit";
export function feeding(
  canvas: HTMLCanvasElement,
  tanks: Studio,
  rig: ReturnType<typeof orbit>,
) {
  const root = document.querySelector("main")!;
  const bar = document.createElement("section");
  bar.id = "feedBar";
  bar.innerHTML = "<button>‹ 返回展馆</button><span></span><b></b>";
  root.append(bar);
  const hint = bar.querySelector("span")!,
    stats = bar.querySelector("b")!;
  let current: number | null = null,
    saved = { ...rig.goal };
  const selected = () => tanks.layout.schools.get(current!)!.school;
  function fit() {
    if (current === null) return;
    const b = selected().tank;
    const aspect = canvas.clientWidth / canvas.clientHeight;
    const frame = Math.max(
      (b.w + 0.9) / (0.89 * aspect),
      (b.h + 1.35) * 1.3 + b.d * 0.24,
    );
    rig.aimAt((b.h + 1.42) / 2);
    Object.assign(rig.goal, {
      x: b.x,
      z: b.z,
      pitch: 0.25,
      yaw: tanks.layout.groups.get(current)!.rotation.y + 0.05,
      zoom: Math.max(13.1, 22 / aspect) / frame,
    });
  }
  function close() {
    current = null;
    root.classList.remove("feeding");
    tanks.focus(null);
    Object.assign(rig.goal, saved);
  }
  bar.querySelector("button")!.onclick = close;
  window.addEventListener(
    "keydown",
    (e) => {
      if (current === null) return;
      e.stopImmediatePropagation();
      if (e.key === "Escape") close();
    },
    true,
  );
  function open(i: number) {
    saved = { ...rig.goal };
    current = i;
    tanks.isolate(i);
    root.classList.add("feeding");
    fit();
    update();
  }
  function tap(p: T.Vector2) {
    const glass = tanks.panes.find((m) => m.userData.index === current)!;
    const ray = new T.Raycaster();
    ray.setFromCamera(p, rig.camera);
    const hit = ray.intersectObject(glass, false)[0];
    if (hit) selected().sprinkle(glass.worldToLocal(hit.point).x + 0.5);
  }
  function update() {
    if (current === null) return;
    const s = selected(),
      r = s.report();
    const message =
      s.time - s.water.last < 2 && r.message
        ? r.message
        : !s.fish.length
          ? "空缸 · 请先安置生物"
          : r.full === s.fish.length
            ? "吃饱啦 · 休息片刻"
            : r.chasing
              ? "正在追食  × " + r.chasing
              : "轻点水面 · 撒鱼食";
    const count =
      "已吃 " + r.eaten + " 粒　饱腹 " + r.full + "/" + s.fish.length;
    if (hint.textContent !== message) hint.textContent = message;
    if (stats.textContent !== count) stats.textContent = count;
  }
  return {
    open,
    tap,
    fit,
    update,
    get active() {
      return current !== null;
    },
    report() {
      if (current === null) return null;
      const b = selected().tank;
      const water = new T.Vector3(b.x, 0.72 + b.h - 0.025, b.z)
        .applyMatrix4(tanks.layout.groups.get(current)!.matrixWorld)
        .project(rig.camera)
        .toArray();
      return { index: current, water, ...selected().report() };
    },
  };
}
