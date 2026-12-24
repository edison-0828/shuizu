import * as T from "three";
const initial = { yaw: 0.22, pitch: 0.5, zoom: 1, x: 0, z: 0 };
export function orbit(
  canvas: HTMLCanvasElement,
  tap: (p: T.Vector2) => void,
  extra: number,
) {
  const home = {
    ...initial,
    z: extra / 2,
    zoom: Math.max(0.39, 13.1 / (13.85 + extra * 0.57)),
  };
  const camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 130);
  const goal = { ...home },
    view = { ...home },
    clamp = T.MathUtils.clamp;
  function reset() {
    Object.assign(goal, home, {
      yaw:
        home.yaw +
        Math.round((view.yaw - home.yaw) / (2 * Math.PI)) * 2 * Math.PI,
    });
  }
  function zoom(k: number) {
    goal.zoom = clamp(goal.zoom * k, Math.min(0.6, home.zoom), 4.5);
  }
  let height = 13,
    aim = 1.93,
    desired = 1.93;
  function update(dt: number) {
    for (const k of Object.keys(goal) as (keyof typeof goal)[])
      view[k] += (goal[k] - view[k]) * (1 - Math.exp(-dt * 14));
    aim += (desired - aim) * (1 - Math.exp(-dt * 12));
    const aspect = canvas.width / canvas.height;
    height = Math.max(13.1, 22 / aspect) / view.zoom;
    camera.top = height / 2;
    camera.bottom = -height / 2;
    camera.right = (height / 2) * aspect;
    camera.left = -camera.right;
    camera.updateProjectionMatrix();
    const { x, z, pitch, yaw } = view,
      r = 50 * Math.cos(pitch);
    camera.position.set(
      x + r * Math.sin(yaw),
      aim + 50 * Math.sin(pitch),
      z + r * Math.cos(yaw),
    );
    camera.lookAt(x, aim, z);
    camera.updateMatrixWorld();
  }
  const points = new Map<number, T.Vector2>();
  function point(e: PointerEvent) {
    return innerWidth < innerHeight
      ? new T.Vector2(e.clientY, innerWidth - e.clientX)
      : new T.Vector2(e.clientX, e.clientY);
  }
  let start = new T.Vector2(),
    click = false;
  canvas.oncontextmenu = (e) => e.preventDefault();
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId);
    start = point(e);
    points.set(e.pointerId, start);
    click = points.size === 1 && e.button === 0;
  };
  canvas.onpointermove = (e) => {
    const before = points.get(e.pointerId);
    if (!before) return;
    const p = point(e),
      dx = p.x - before.x,
      dy = p.y - before.y,
      h = canvas.clientHeight;
    if (p.distanceTo(start) > 5) click = false;
    if (points.size === 1 && e.buttons !== 2 && !e.shiftKey) {
      goal.yaw -= (dx * 3.4) / h;
      goal.pitch = clamp(goal.pitch + (dy * 2) / h, 0.2, 1.34);
    } else {
      const other = [...points].find(([id]) => id !== e.pointerId)?.[1];
      if (other)
        zoom(
          Math.max(5, p.distanceTo(other)) /
            Math.max(5, before.distanceTo(other)),
        );
      const k = height / h / (other ? 2 : 1),
        c = Math.cos(view.yaw),
        s = Math.sin(view.yaw),
        v = dy / Math.sin(view.pitch);
      goal.x = clamp(goal.x - k * (dx * c + v * s), -10, 10);
      goal.z = clamp(goal.z - k * (v * c - dx * s), -7, 7 + extra);
    }
    points.set(e.pointerId, p);
  };
  canvas.onpointerup = (e) => {
    points.delete(e.pointerId);
    if (click) {
      const p = point(e);
      tap(
        new T.Vector2(
          (2 * p.x) / canvas.clientWidth - 1,
          1 - (2 * p.y) / canvas.clientHeight,
        ),
      );
    }
    click = false;
  };
  canvas.onpointercancel = (e) => {
    points.delete(e.pointerId);
    click = false;
  };
  canvas.onwheel = (e) => {
    e.preventDefault();
    zoom(Math.exp(-e.deltaY * 0.0014));
  };
  return {
    view,
    goal,
    reset,
    zoom,
    update,
    camera,
    aimAt(y: number) {
      desired = y;
    },
  };
}
