import * as T from "three";
import { exhibits } from "../hall/exhibits";
import { solid } from "../hall/solids";
import { forms } from "../species";
import type { Business } from "../simulation/business";
import type { orbit } from "../hall/orbit";
import { span, yaw, shape, visits, X, Z } from "./geometry";
import { type Asset } from "./catalog";
import { celebrate } from "./surge";

type Display = ReturnType<typeof shape>;
type Build = ReturnType<typeof exhibits>;
function release(group: T.Group) {
  group.removeFromParent();
  group.traverse((obj) => {
    if (!(obj instanceof T.Mesh || obj instanceof T.Points)) return;
    if (!forms.includes(obj.geometry)) obj.geometry.dispose();
    if (obj.material !== solid) {
      obj.material.map?.dispose();
      obj.material.dispose();
    }
  });
}

export function studio(
  world: T.Group,
  gallery: T.Group,
  canvas: HTMLCanvasElement,
  sim: Business,
  rig: ReturnType<typeof orbit>,
  refreshFloor: () => void,
) {
  const root = document.querySelector("main")!;
  let built = exhibits(world, sim),
    ghost: Build | undefined,
    saved: typeof rig.view | undefined,
    fx: ReturnType<typeof celebrate> | undefined;
  let framed: Display | undefined;
  let drag: ((col: number, row: number) => void) | undefined,
    placing: Display | undefined;
  const overlay = new T.Group();
  world.add(overlay);
  function clear() {
    fx?.end();
    fx = undefined;
    drag = undefined;
    framed = undefined;
    placing = undefined;
    root.classList.remove("building");
    for (const g of ghost?.groups.values() ?? []) release(g);
    ghost = undefined;
    for (const g of [...overlay.children]) release(g as T.Group);
  }
  function aim(b: Display) {
    framed = b;
    const aspect = canvas.clientWidth / canvas.clientHeight;
    const height = Math.max(13.1, 22 / aspect);
    const frame = Math.max(
      (b.h + 1.35) * 1.21 + b.d * 0.16,
      (b.w + 0.54) / (0.53 * aspect),
    );
    rig.aimAt((b.h + 1) / 2);
    Object.assign(rig.goal, {
      x: b.x + frame * aspect * 0.19 * Math.cos(yaw(b.asset)),
      z: b.z - frame * aspect * 0.19 * Math.sin(yaw(b.asset)),
      yaw: yaw(b.asset) + 0.085,
      pitch: 0.228,
      zoom: Math.min(4.4, height / frame),
    });
  }
  function focus(i: number | null, preview?: Asset, residents?: number[]) {
    clear();
    root.classList.toggle("detail", i !== null);
    gallery.visible = i === null;
    for (const [index, g] of built.groups)
      g.visible = i === null || (!preview && index === i);
    if (i === null) {
      rig.aimAt(1.93);
      if (saved) Object.assign(rig.goal, saved);
      saved = undefined;
      return;
    }
    saved ??= { ...rig.goal };
    const b = shape(sim.save.tanks[i], preview ?? sim.save.fleet.active[i], i);
    if (preview) ghost = exhibits(world, sim, b, residents);
    aim(b);
  }
  function rebuild(i: number | null, flash: boolean) {
    for (const g of built.groups.values()) release(g);
    sim.rebuild();
    refreshFloor();
    built = exhibits(world, sim);
    focus(i);
    if (flash && i !== null)
      fx = celebrate(
        world,
        sim.floor.tanks.find((t) => t.index === i)!,
      );
  }
  function box(
    x: number,
    z: number,
    w: number,
    d: number,
    h: number,
    color: number,
    alpha: number,
    y = 0.04,
  ) {
    const m = new T.Mesh(
      new T.BoxGeometry(w, h, d),
      new T.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: alpha,
        depthWrite: false,
      }),
    );
    m.position.set(x, y + h / 2, z);
    m.renderOrder = 12;
    overlay.add(m);
  }
  function draw(b: Display, valid: boolean) {
    placing = b;
    for (const g of [...overlay.children]) release(g as T.Group);
    const c = valid ? 0x36ffac : 0xff304f;
    const { cols, rows } = span(b.asset);
    const col = Math.floor(b.x / 0.73 + 14.01),
      row = Math.round((b.z + 1.92) / 0.74 + (rows - 1) / 2);
    for (let i = 0; i < cols; i++)
      for (let j = 0; j < rows; j++)
        box(
          X(col + i - Math.floor((cols - 1) / 2)),
          Z(row - j),
          0.685,
          0.695,
          0.06,
          c,
          0.72,
        );
    for (const spot of visits(
      { ...sim.save.tanks[b.index], col, row },
      b.asset,
    ))
      box(X(spot.col), Z(spot.row), 0.45, 0.45, 0.07, 0xffdc60, 0.94);
    box(b.x, b.z, cols * 0.73 - 0.25, rows * 0.74 - 0.25, b.h + 0.7, c, 0.28);
    box(
      b.x,
      b.z,
      cols * 0.73 - 0.25,
      rows * 0.74 - 0.25,
      0.08,
      c,
      0.67,
      b.h + 0.7,
    );
  }
  function place(i: number, fn: (x: number, z: number) => void) {
    clear();
    drag = fn;
    gallery.visible = true;
    root.classList.add("building");
    for (const [j, g] of built.groups) g.visible = i !== j;
    overhead();
  }
  function overhead() {
    const aspect = canvas.clientWidth / canvas.clientHeight;
    const span = Math.max(25 / (0.59 * aspect), sim.floor.last * 0.74 + 5);
    rig.aimAt(0.06);
    Object.assign(rig.goal, {
      yaw: 0,
      pitch: 1.402,
      x: span * aspect * 0.192,
      z: Z(sim.floor.last / 2),
      zoom: Math.max(13.1, 22 / aspect) / span,
    });
  }
  function pick(e: PointerEvent) {
    if (!drag || !placing) return;
    e.stopImmediatePropagation();
    if (e.type === "pointerdown") canvas.setPointerCapture(e.pointerId);
    if (!canvas.hasPointerCapture(e.pointerId)) return;
    const rect = canvas.getBoundingClientRect();
    const p =
      innerWidth < innerHeight
        ? new T.Vector2(
            (e.clientY - rect.top) / rect.height,
            (rect.right - e.clientX) / rect.width,
          )
        : new T.Vector2(
            (e.clientX - rect.left) / rect.width,
            (e.clientY - rect.top) / rect.height,
          );
    const ray = new T.Raycaster();
    ray.setFromCamera(new T.Vector2(2 * p.x - 1, 1 - 2 * p.y), rig.camera);
    const point = ray.ray.intersectPlane(
      new T.Plane(new T.Vector3(0, 1, 0), 0),
      new T.Vector3(),
    );
    if (point)
      drag(
        Math.round(
          point.x / 0.73 + 14 - (span(placing.asset).cols % 2 ? 0 : 0.5),
        ),
        Math.round(
          (point.z + 1.92) / 0.74 + (span(placing.asset).rows - 1) / 2,
        ),
      );
  }
  for (const event of ["pointerdown", "pointermove", "pointerup"] as const)
    canvas.addEventListener(event, pick, true);
  canvas.addEventListener(
    "wheel",
    (e) => {
      if (drag) {
        e.stopImmediatePropagation();
        e.preventDefault();
      }
    },
    { capture: true, passive: false },
  );
  return {
    get overview() {
      return saved ?? rig.view;
    },
    resize() {
      if (drag) overhead();
      else if (framed) aim(framed);
    },
    get layout() {
      return built;
    },
    get panes() {
      return built.panes;
    },
    isolate(i: number) {
      clear();
      gallery.visible = false;
      for (const [index, g] of built.groups) g.visible = index === i;
    },
    focus,
    place,
    draw,
    rebuild,
    solo(i: number, j: number) {
      built.solo(i, j);
    },
    update(t: number, dt: number) {
      built.update(t, dt);
      ghost?.update(t, dt);
      fx?.update(dt);
    },
  };
}
export type Studio = ReturnType<typeof studio>;
