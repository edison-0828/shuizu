import * as T from "three";
import { Fish } from "../../../src/shoal";
import { paintFish } from "../../../src/fishArt";
import { bottomDweller, fixedShell } from "../../../src/life/registry";

import { sin, cos } from "../geometry";
import type { Floor } from "../simulation/map";
type Basin = Omit<Floor["tanks"][number], "asset">;
export const modelOf = (k: number) =>
  k === 0 ? 2 : k === 1 ? 3 : k === 24 ? 4 : k === 33 ? 5 : 0;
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
      m.quaternion.copy(world.quaternion).invert().multiply(camera.quaternion);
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
