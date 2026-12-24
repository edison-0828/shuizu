import type { orbit } from "../hall/orbit";
import type { DesignView, Point } from "./view";
type XY = { x: number; y: number };
const mid = (a: XY, b: XY) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
const dist = (a: XY, b: XY) => Math.max(0.01, Math.hypot(a.x - b.x, a.y - b.y));
export function gestures(
  canvas: HTMLCanvasElement,
  rig: ReturnType<typeof orbit>,
  view: DesignView,
  actions: {
    active: () => boolean;
    inspect: () => boolean;
    reef: () => boolean;
    pan: () => boolean;
    down: (p: Point) => void;
    move: (p: Point) => void;
    up: () => void;
    cancel: () => void;
  },
) {
  const hands = new Map<number, XY>();
  let dragging = false;
  const pos = (e: PointerEvent | WheelEvent) =>
    innerWidth < innerHeight
      ? { x: e.clientY, y: innerWidth - e.clientX }
      : { x: e.clientX, y: e.clientY };
  const point = (p: XY) => view.locate(p.x, p.y, actions.reef());
  function adjust(a: XY, b: XY, z: number) {
    const old = point(a);
    rig.goal.zoom = Math.max(0.27, Math.min(13, rig.goal.zoom * z));
    rig.update(10);
    const now = point(b);
    rig.goal.x = Math.max(-15, Math.min(26, rig.goal.x + old.x - now.x));
    rig.goal.z = Math.max(-15, Math.min(42, rig.goal.z + old.z - now.z));
    rig.update(10);
  }
  function event(e: PointerEvent) {
    if (!actions.active() || actions.inspect()) return;
    e.stopImmediatePropagation();
    const id = e.pointerId,
      p = pos(e),
      prev = hands.get(id);
    if (e.type === "pointerdown") {
      canvas.setPointerCapture(id);
      hands.set(id, p);
      if (dragging) {
        dragging = false;
        actions.cancel();
      }
      if (hands.size === 1 && !actions.pan() && e.button === 0) {
        dragging = true;
        rig.update(10);
        actions.down(point(p));
      }
      return;
    }
    if (!prev) return;
    if (e.type === "pointermove") {
      const q = [...hands].find(([i]) => i !== id)?.[1];
      if (q) adjust(mid(q, prev), mid(q, p), dist(p, q) / dist(prev, q));
      else if (dragging) actions.move(point(p));
      else adjust(prev, p, 1);
      hands.set(id, p);
    } else {
      hands.delete(id);
      if (dragging) {
        dragging = false;
        if (
          e.type === "pointercancel" ||
          p.x > canvas.clientWidth * 0.71 ||
          p.y < 0 ||
          p.y > canvas.clientHeight
        )
          actions.cancel();
        else {
          if (dist(prev, p) > 1) actions.move(point(p));
          actions.up();
        }
      }
    }
  }
  for (const name of [
    "pointerdown",
    "pointermove",
    "pointerup",
    "pointercancel",
  ] as const)
    canvas.addEventListener(name, event, true);
  canvas.addEventListener(
    "wheel",
    (e) => {
      if (!actions.active() || actions.inspect()) return;
      e.stopImmediatePropagation();
      e.preventDefault();
      if (!dragging) adjust(pos(e), pos(e), Math.exp(-e.deltaY * 0.0015));
    },
    { capture: true, passive: false },
  );
  return {
    reset() {
      hands.clear();
      dragging = false;
    },
    zoom(k: number) {
      const p = { x: canvas.clientWidth * 0.35, y: canvas.clientHeight * 0.5 };
      adjust(p, p, k);
    },
  };
}
