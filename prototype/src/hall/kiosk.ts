import * as T from "three";
import { Blocks, navy, cream, teal, mint, gold, shadow } from "./solids";
import { person } from "./guests";
export function kiosk(world: T.Group, g: Blocks, front: number) {
  const x = -3.02,
    z = front + 1.43;
  world.add(shadow(x, z, 3.5, 2.42));
  g.box(x, 0.39, z, 1.77, 0.8, 1.46, teal);
  for (const y of [0.12, 0.73]) g.box(x, y, z, 1.87, 0.083, 1.54, gold, 3);
  g.box(x, 0.84, z, 1.98, 0.14, 1.57, cream);
  for (const s of [-1, 1]) {
    g.box(x - 0.8, 1.52, z + 0.63 * s, 0.096, 1.66, 0.096, gold, 3);
    g.box(x + 0.74, 1.52, z + 0.63 * s, 0.081, 1.66, 0.081, navy);
  }
  for (let i = -4; i <= 4; i++) {
    const c = i % 2 ? cream : 0xf35946;
    g.box(x + i * 0.24, 2.25, z, 0.243, 0.157, 1.94, c);
    g.box(x + i * 0.24, 2.12, z + 0.91, 0.243, 0.21, 0.118, c);
  }
  const clerk = person(5);
  clerk.position.set(x, 0.35, z);
  clerk.rotation.y = 1.21;
  world.add(clerk);
  g.box(x, 0.42, z + 0.78, 1.19, 0.36, 0.04, navy);
  const canvas = document.createElement("canvas");
  canvas.width = 192;
  canvas.height = 54;
  const c = canvas.getContext("2d")!;
  c.font = "bold 46px Microsoft YaHei,sans-serif";
  c.textAlign = "center";
  c.fillStyle = "#ffe596";
  c.fillText("售 票 处", 96, 44);
  const texture = new T.CanvasTexture(canvas);
  texture.colorSpace = T.SRGBColorSpace;
  const sign = new T.Mesh(
    new T.PlaneGeometry(1.16, 0.33),
    new T.MeshBasicMaterial({ map: texture, transparent: true }),
  );
  sign.position.set(x, 0.435, z + 0.81);
  world.add(sign);
  for (let i = 0; i < 4; i++) {
    const px = -1.46 + 0.94 * i;
    g.drum(px, 0.024, z, 0.246, 0.024, navy, 0, 8);
    g.drum(px, 0.041, z, 0.201, 0.011, gold, 3, 8);
  }
  for (let j = 0; j < 2; j++) {
    const px = j ? 3.58 : 2.16;
    for (const s of [-1, 1])
      g.box(
        px + s * 0.12,
        0.036,
        front + 2.32,
        0.2,
        0.044,
        0.15,
        j ? 0xff9969 : mint,
        1,
      );
    g.box(
      px,
      0.036,
      front + 2.32 + (j ? 0.15 : -0.15),
      0.16,
      0.044,
      0.167,
      j ? 0xff9969 : mint,
      1,
    );
  }
}
