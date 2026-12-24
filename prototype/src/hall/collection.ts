import * as T from "three";
import type { Fish } from "../../../src/shoal";
import { paintFish } from "../../../src/fishArt";
export const modelOf = (k: number) =>
  k === 0 ? 2 : k === 1 ? 3 : k === 24 ? 4 : k === 33 ? 5 : 0;

// Render a resident's own spine, fins and morph on a camera-facing plane.
// Invisible residents skip rasterisation. Distant tanks share a lower refresh budget.
export function portrait(world: T.Group) {
  const canvas = document.createElement("canvas");
  canvas.width = 176;
  canvas.height = 144;
  const ctx = canvas.getContext("2d")!;
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  map.magFilter = T.NearestFilter;
  map.minFilter = T.LinearFilter;
  map.generateMipmaps = false;
  const m = new T.Mesh(
    new T.PlaneGeometry(),
    new T.MeshBasicMaterial({
      map,
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide,
    }),
  );
  let last = -Infinity;
  m.onBeforeRender = (_, __, camera) => {
    const f = m.userData.swimmer as Fish;
    if (!f) return;
    const normal = camera.matrixWorld.elements;
    const facing =
      Math.cos(world.rotation.y) * normal[10] +
      Math.sin(world.rotation.y) * normal[8];
    m.scale.set(facing < 0 ? -1.34 : 1.34, 1.096, 1);
    m.quaternion.copy(world.quaternion).invert().multiply(camera.quaternion);
    m.updateMatrixWorld();
    const interval =
      camera.projectionMatrix.elements[5] > 0.2 ? 1 / 60 : 1 / 24;
    if (f.clock - last < interval - 0.0001) return;
    last = f.clock;
    ctx.clearRect(0, 0, 176, 144);
    ctx.save();
    paintFish(ctx, f, 88, 72, 2.04);
    ctx.restore();
    map.needsUpdate = true;
  };
  m.renderOrder = 2;
  m.layers.set(1);
  world.add(m);
  return m;
}
