import * as T from "three";
import type { orbit } from "../hall/orbit";
import type { Studio } from "../tanks/studio";
import type { Business } from "../simulation/business";
import { X, Z, shape, yaw, visits, bounds } from "../tanks/geometry";
import { anchor } from "./reef";
import { cells, direction } from "./grid";
import type { Plan, Pose, Cell } from "./project";

export type Selection = { type: "tank" | "item" | "reef"; i: number };
export type Point = { x: number; z: number };
export const cell = (p: Point) => ({
  col: Math.round(p.x / 0.73 + 14),
  row: Math.round((p.z + 1.92) / 0.74),
});
export function designView(
  world: T.Group,
  gallery: T.Group,
  canvas: HTMLCanvasElement,
  sim: Business,
  tanks: Studio,
  rig: ReturnType<typeof orbit>,
  paint: (
    r: Plan["room"],
    grid: boolean,
    basins: Business["floor"]["tanks"],
  ) => void,
  furnish: (items: Plan["room"]["items"]) => void,
) {
  const marks = new T.Group();
  world.add(marks);
  const plane = new T.PlaneGeometry();
  const inks = [0x8cfff3, 0xffde68, 0xff4e58, 0x37fec1].map(
    (color) =>
      new T.MeshBasicMaterial({
        color,
        depthWrite: false,
        depthTest: false,
        transparent: true,
        opacity: 0.91,
        side: T.DoubleSide,
      }),
  );
  function rect(
    x: number,
    z: number,
    w: number,
    h: number,
    k: number,
    y = 0.06,
  ) {
    const m = new T.Mesh(plane, inks[k]);
    m.rotation.x = -Math.PI / 2;
    m.position.set(x, y, z);
    m.scale.set(w, h, 1);
    m.layers.set(1);
    m.renderOrder = 25;
    marks.add(m);
  }
  function outline(
    x: number,
    z: number,
    w: number,
    h: number,
    k: number,
    y = 0.06,
  ) {
    const t = Math.min(0.085, w * 0.09);
    for (const a of [-1, 1]) {
      rect(x + (a * w) / 2, z, t, h + t, k, y);
      rect(x, z + (a * h) / 2, w + t, t, k, y);
    }
  }
  function display(p: Pose) {
    return shape(
      { ...sim.save.tanks[p.i], col: p.col, row: p.row },
      { ...sim.save.fleet.active[p.i], turn: p.turn },
      p.i,
    );
  }
  function local(p: Pose, pt: Point) {
    const b = display(p),
      a = yaw(b.asset),
      x = pt.x - b.x,
      z = pt.z - b.z;
    return {
      x: b.x + x * Math.cos(a) - z * Math.sin(a),
      z: b.z + z * Math.cos(a) + x * Math.sin(a),
    };
  }
  function at(p: Pose, x: number, z: number) {
    const b = display(p),
      a = yaw(b.asset),
      u = x - b.x,
      v = z - b.z;
    return {
      x: b.x + u * Math.cos(a) + v * Math.sin(a),
      z: b.z + v * Math.cos(a) - u * Math.sin(a),
    };
  }
  function render(
    plan: Plan,
    sel: Selection | undefined,
    reef: number,
    inspect: boolean,
    bad = false,
    area?: Cell & { w: number; h: number },
    hideFish = false,
  ) {
    marks.clear();
    const guides = !inspect;
    paint(plan.room, guides && reef < 0, plan.poses.map(display));
    gallery.visible = reef < 0;
    furnish(plan.room.items);
    for (const [index, g] of tanks.layout.groups)
      g.visible = reef < 0 || index === reef;
    const k = bad ? 2 : 3;
    for (const p of plan.poses) {
      const b = display(p);
      tanks.layout.arrange(p.i, b.x, b.z, p.turn);
      tanks.layout.plant(p.i, p.decor);
      tanks.layout.solo(p.i, p.i === reef && hideFish && !inspect ? -2 : -1);
      if (!guides) continue;
      if (p.i === reef) {
        p.decor.forEach((d, i) => {
          const v = anchor(b, d),
            q = at(p, v.x, v.z),
            r = sel?.type === "reef" && sel.i === i;
          if (r) outline(q.x, q.z, v.h * 0.89, v.h * 0.89, k, 0.88);
          else rect(q.x, q.z, 0.056, 0.056, 0, 0.88);
        });
      } else if (reef < 0) {
        const t = { ...sim.save.tanks[p.i], ...p },
          a = b.asset;
        const { left, right, top, bottom } = bounds(t, a);
        const on = sel?.type === "tank" && sel.i === p.i;
        if (on)
          outline(
            b.x,
            b.z,
            (right - left + 1) * 0.73,
            (bottom - top + 1) * 0.74,
            k,
          );
        for (const v of visits(t, a))
          rect(X(v.col), Z(v.row), 0.25, 0.25, on ? 1 : 0);
      }
    }
    if (guides && reef < 0) {
      plan.room.items.forEach((a, i) => {
        const on = sel?.type === "item" && sel.i === i;
        if (on)
          for (const c of cells(a)) outline(X(c.col), Z(c.row), 0.68, 0.68, k);
        if (a.kind >= 3 && a.kind <= 5) {
          const [dx, dy] = direction(a.turn);
          rect(X(a.col + dx), Z(a.row + dy), 0.32, 0.32, 1);
        }
      });
      if (area)
        outline(
          X(area.col + (area.w - 1) / 2),
          Z(area.row + (area.h - 1) / 2),
          area.w * 0.73,
          area.h * 0.74,
          1,
        );
      for (const c of [12, 18]) outline(X(c), Z(sim.floor.last), 0.6, 0.62, 1);
    }
  }
  function frame(p?: Pose, inspect = false, entry = false) {
    const aspect = canvas.clientWidth / canvas.clientHeight,
      height = Math.max(13.1, 22 / aspect);
    const b = p && display(p),
      a = b ? yaw(b.asset) : 0;
    const span = b
      ? Math.max(
          (b.w + 0.8) / (0.64 * aspect),
          inspect ? (b.h + 1.6) * 1.26 : (b.d + 0.84) * 1.39,
        )
      : entry
        ? 10
        : Math.max(
            24 / (0.675 * aspect),
            inspect
              ? 15 + sim.floor.extra * 0.73
              : ((sim.floor.last + 1) * 0.74 + 1.36) / 0.71,
          );
    const x = b?.x ?? 0,
      z =
        b?.z ??
        (entry
          ? Z(sim.floor.last - 1)
          : inspect
            ? sim.floor.extra / 2
            : Z(sim.floor.last / 2));
    const angle = a + (inspect ? (b ? 0.08 : 0.18) : 0);
    rig.aimAt(b ? (inspect ? (b.h + 1) / 2 : 0.86) : inspect ? 1.9 : 0);
    Object.assign(rig.goal, {
      zoom: height / span,
      pitch: inspect ? (b ? 0.31 : 0.61) : 1.54,
      yaw: angle,
      x: x + span * aspect * 0.148 * Math.cos(angle),
      z: z - span * aspect * 0.148 * Math.sin(angle),
    });
  }
  function locate(x: number, y: number, reef: boolean) {
    const ray = new T.Raycaster();
    ray.setFromCamera(
      new T.Vector2(
        (2 * x) / canvas.clientWidth - 1,
        1 - (2 * y) / canvas.clientHeight,
      ),
      rig.camera,
    );
    return ray.ray.intersectPlane(
      new T.Plane(new T.Vector3(0, 1, 0), reef ? -0.86 : 0),
      new T.Vector3(),
    )!;
  }
  function inspectPoint(p: Point, h = 0) {
    const v = new T.Vector3(p.x, h, p.z).project(rig.camera);
    return [
      Math.round(((1 + v.x) * canvas.clientWidth) / 2),
      Math.round(((1 - v.y) * canvas.clientHeight) / 2),
    ];
  }
  return {
    render,
    frame,
    display,
    local,
    at,
    locate,
    inspectPoint,
    clear() {
      marks.clear();
    },
  };
}
export type DesignView = ReturnType<typeof designView>;
