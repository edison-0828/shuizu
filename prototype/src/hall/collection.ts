import * as T from "three";
import { Fish } from "../../../src/shoal";
import { paintFish } from "../../../src/fishArt";
import { bottomDweller, fixedShell } from "../../../src/life/registry";
import type { Ornament } from "../../../src/exhibits";
import { Blocks } from "./solids";
import { sin, cos, type P } from "../geometry";
import type { Floor } from "../simulation/map";
type Basin = Omit<Floor["tanks"][number], "asset">;
export const modelOf = (k: number) =>
  k === 0 ? 2 : k === 1 ? 3 : k === 24 ? 4 : k === 33 ? 5 : 0;
export function ornaments(g: Blocks, b: Basin, decor: Ornament[]) {
  for (const d of decor) {
    const h = Math.min(0.94, d.size * 0.45),
      inset = Math.max(0.32, 0.47 * h);
    const u = Math.max(-0.5, Math.min(0.5, d.x - 0.5)),
      x = b.x + u * (b.w - 2 * inset),
      z =
        b.z +
        Math.max(-0.45, Math.min(0.45, (d.y - 0.71) * 2.6)) *
          (b.d - 2 * inset) *
          (b.focus === 5 ? Math.sqrt(1 - 4 * u * u) : 1);
    if (d.kind % 3 === 2) {
      g.oval(
        [x, 0.88, z],
        [h * 0.45, h * 0.39, h * 0.34],
        d.kind === 2 ? 0x43778e : 0xa48e86,
        9,
        2,
      );
      continue;
    }
    for (let i = -2; i <= 2; i++) {
      const top: P = [
        x + i * 0.16 * h,
        0.86 + h * (1 - 0.15 * Math.abs(i)),
        z + 0.066 * cos(i),
      ];
      if (d.kind % 3 === 0) {
        g.tube(
          [x, 0.86, z],
          top,
          0.04,
          0.019,
          d.kind === 0 ? 0xff576a : 0xf79926,
          0xffcd8e,
          6,
          2,
        );
        g.tube(
          [x + i * 0.08 * h, 0.86 + h * 0.35, z],
          [top[0] + 0.08, top[1] - 0.07, z],
          0.027,
          0.014,
          0xff8880,
          0xffec93,
          5,
          2,
        );
      } else
        g.grid(1, 6, (u, v) => [
          [
            x +
              (top[0] - x) * v +
              sin(v * 4 + i) * 0.05 +
              0.125 * (u - 0.5) * sin(v * Math.PI),
            0.85 + (top[1] - 0.85) * v,
            z + 0.05 * i,
          ],
          d.kind === 1 ? 0x30eaa2 : 0x58b96f,
          2,
          0.058 * v,
        ]);
    }
  }
}
// Cache one animated original pixel portrait per kind across all visible tanks.
export function portraits(updates: ((t: number) => void)[]) {
  const cache = new Map<number, T.CanvasTexture>();
  return (world: T.Group, b: Basin, k: number, i: number, n: number) => {
    let tex = cache.get(k);
    if (!tex) {
      const canvas = document.createElement("canvas");
      canvas.width = 144;
      canvas.height = 114;
      const ctx = canvas.getContext("2d")!,
        f = new Fish(k, 0, 0, 1);
      f.size = 1;
      const map = new T.CanvasTexture(canvas);
      map.colorSpace = T.SRGBColorSpace;
      map.magFilter = T.NearestFilter;
      map.minFilter = T.LinearFilter;
      map.generateMipmaps = false;
      cache.set(k, map);
      tex = map;
      let last = -1;
      updates.push((t) => {
        const frame = Math.floor(t * 15);
        if (frame === last) return;
        last = frame;
        f.clock = t;
        f.beat = t * 4;
        f.finBeat = t * 6;
        f.pulse = 0.76;
        ctx.clearRect(0, 0, 144, 114);
        ctx.save();
        paintFish(ctx, f, 72, 57, 1.93);
        ctx.restore();
        map.needsUpdate = true;
      });
    }
    const m = new T.Mesh(
      new T.PlaneGeometry(),
      new T.MeshBasicMaterial({
        map: tex,
        transparent: true,
        depthWrite: false,
        side: T.DoubleSide,
      }),
    );
    m.onBeforeRender = (_, __, camera) => {
      m.quaternion.copy(camera.quaternion);
      m.updateMatrixWorld();
    };
    m.renderOrder = 2;
    m.layers.set(1);
    world.add(m);
    const still = fixedShell(k % 48),
      bottom = bottomDweller(k % 48);
    updates.push((t) => {
      const phase = i * 2.41 + t * (bottom ? 0.29 : 0.63),
        r = still ? ((i + 0.5) / n) * 2 - 1 : sin(phase);
      m.position.set(
        b.x + r * (b.w * 0.5 - 0.51),
        bottom
          ? 1.053
          : 0.92 +
              b.h * (0.22 + 0.54 * ((i + 0.5) / n)) +
              0.078 * sin(phase * 2),
        b.z + 0.27 * cos(phase),
      );
      m.scale.set(still ? 1.04 : 1.15 * Math.tanh(6 * cos(phase)), 0.89, 1);
    });
    return m;
  };
}
