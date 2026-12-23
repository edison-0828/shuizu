import * as T from "three";
import type { patrol } from "./patrol";
import { sin, cos } from "./geometry";

export class Rig {
  readonly lens = new T.PerspectiveCamera(42, 1, 0.1, 75);
  private target = new T.Vector3();
  private eye = new T.Vector3(0, 0, 14);
  focus = 0;
  zoom = 1;
  azimuth = 0;
  tilt = 0;
  select(i: number) {
    this.focus = i;
    this.zoom = 1;
    this.azimuth = this.tilt = 0;
  }
  move(dx: number, dy: number) {
    this.azimuth = T.MathUtils.clamp(this.azimuth - dx * 3.3, -1.2, 1.2);
    this.tilt = T.MathUtils.clamp(this.tilt + dy * 1.6, -0.27, 0.34);
  }
  magnify(k: number) {
    this.zoom = T.MathUtils.clamp(
      this.zoom * k,
      0.91,
      this.focus ? 1.58 : 1.24,
    );
  }
  update(dt: number, animals: ReturnType<typeof patrol>) {
    const a = animals[this.focus - 1],
      s = 1 - Math.exp(-dt * 4.3);
    const p = a ? a.mesh.position.clone() : new T.Vector3();
    if (this.focus === 5) p.y -= 0.23;
    if (this.focus === 4) p.y -= 0.27;
    this.target.lerp(p, s);
    const d =
      ((a ? a.r.size * [0, 2.92, 3.28, 3.35, 4.84, 4.49][this.focus] : 14) *
        Math.max(1, 1.72 / this.lens.aspect)) /
      this.zoom;
    const tilt = a
      ? this.tilt + [0, 0.095, 0.06, 0.06, 0.19, 0.015][this.focus]
      : this.tilt * 0.27;
    const h = a ? this.azimuth : this.azimuth * 0.19;
    this.eye.lerp(
      new T.Vector3(
        d * cos(tilt) * sin(h),
        d * sin(tilt),
        d * cos(tilt) * cos(h),
      ),
      s,
    );
    this.lens.position.copy(this.target).add(this.eye);
    this.lens.lookAt(this.target);
    this.lens.updateMatrixWorld();
    const axis = this.eye.clone().normalize();
    // Ease foreground animals out of the observation corridor, without moving them.
    for (const other of animals) {
      const diff = other.mesh.position.clone().sub(this.target),
        along = diff.dot(axis);
      const width = other.r.size * 1.21 + (a?.r.size ?? 0) * 0.82;
      const away = diff.addScaledVector(axis, -along).length();
      const blocked =
        a &&
        a !== other &&
        along > 0 &&
        along < d + other.r.size &&
        away < width;
      const mat = other.mesh.material;
      const opacity = mat.uniforms.visibility;
      opacity.value = T.MathUtils.lerp(opacity.value, blocked ? 0 : 1, s);
      other.mesh.visible = opacity.value > 0.015;
      const translucent = other.r.k === 5 || opacity.value < 0.995;
      if (mat.transparent !== translucent) {
        mat.transparent = translucent;
        mat.depthWrite = !translucent;
        mat.needsUpdate = true;
      }
    }
  }
}
export function gestures(canvas: HTMLCanvasElement, rig: Rig, tap: () => void) {
  const points = new Map<number, T.Vector2>();
  let dragged = false,
    start = new T.Vector2();
  function pos(e: PointerEvent) {
    const { left, top, width, height } = canvas.getBoundingClientRect();
    const x = (e.clientX - left) / width,
      y = (e.clientY - top) / height;
    return height > width ? new T.Vector2(y, 1 - x) : new T.Vector2(x, y);
  }
  const distance = () => {
    const [a, b] = Array.from(points.values());
    return Math.max(0.02, a.distanceTo(b));
  };
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId);
    start = pos(e);
    points.set(e.pointerId, start);
    dragged = points.size > 1;
  };
  canvas.onpointermove = (e) => {
    const last = points.get(e.pointerId);
    if (!last) return;
    const next = pos(e);
    if (points.size === 2) {
      const before = distance();
      points.set(e.pointerId, next);
      rig.magnify(distance() / before);
    } else if (
      points.size === 1 &&
      (dragged || next.distanceTo(start) > 0.009)
    ) {
      dragged = true;
      rig.move(next.x - last.x, next.y - last.y);
      points.set(e.pointerId, next);
    }
  };
  canvas.onpointerup = (e) => {
    if (points.delete(e.pointerId) && !dragged) tap();
  };
  canvas.onpointercancel = canvas.onlostpointercapture = (e) => {
    points.delete(e.pointerId);
  };
  canvas.onwheel = (e) => {
    e.preventDefault();
    rig.magnify(Math.exp(-e.deltaY * 0.0012));
  };
}
