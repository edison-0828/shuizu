import type { Fish } from "../shoal";
import { brush, type Pen } from "./brush";
import { reefFish, ribbon } from "./reefFish";
import { ray, horse, cephalopod, turtle, jelly } from "./drifters";
import { shrimp, crab, shell, star, slug } from "./shore";
import { bottomDweller } from "./registry";
const artists: ((pen: Pen) => void)[] = [
  ...Array.from({ length: 10 }, () => reefFish),
  ribbon,
  ribbon,
  ray,
  ray,
  horse,
  horse,
  cephalopod,
  cephalopod,
  cephalopod,
  cephalopod,
  turtle,
  jelly,
  jelly,
  jelly,
  shrimp,
  shrimp,
  shrimp,
  crab,
  crab,
  crab,
  shell,
  shell,
  shell,
  star,
  slug,
  slug,
];
// One shared two-texel-per-unit surface keeps highlights crisp on large cards.
let buffer: CanvasRenderingContext2D | undefined;
export function drawLife(
  target: CanvasRenderingContext2D,
  f: Fish,
  id: number,
  rare: boolean,
  x: number,
  y: number,
  scale: number,
) {
  if (!buffer) {
    const surface = document.createElement("canvas");
    surface.width = 176;
    surface.height = 128;
    buffer = surface.getContext("2d")!;
  }
  const c = buffer;
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.clearRect(0, 0, 176, 128);
  c.setTransform(2, 0, 0, 2, 88, 64);
  c.lineJoin = "round";
  c.lineCap = "round";
  const face = f.trunk;
  const overhead = id === 24 || id === 25 || id === 32;
  const fixed =
    overhead || id === 29 || (id >= 33 && id <= 35) || (id >= 39 && id <= 45);
  const dir = face < 0 ? -1 : 1;
  const tall = id === 26 || id === 27;
  const mag = Math.abs(face);
  const flip = id === 28 || id === 30 ? -1 : 1;
  const zoom =
    id === 19 || id === 21 || id === 22 || id === 23
      ? 0.83
      : id === 33 || tall
        ? 0.91
        : 1;
  const s = scale * f.size * zoom;
  const rock =
    f.pulse * 0.32 * Math.sin(f.beat) +
    (id === 43 || id === 44 ? 0 : 0.035 * Math.sin(f.finBeat * 0.41));
  c.save();
  c.scale(fixed ? 1 : dir * flip * (0.21 + 0.79 * mag), 1);
  if (!fixed) c.globalAlpha = Math.min(1, 0.08 + mag * 4.4);
  const p = brush(c, f, id, rare);
  artists[id - 12](p);
  c.restore();
  if (!fixed && mag < 0.48) {
    c.save();
    c.globalAlpha = Math.min(1, (0.48 - mag) * 3);
    const r =
      id === 24 || id === 25 ? 3.7 : id === 20 ? 11 : id === 22 ? 4.8 : 6;
    const cy = tall ? -9 : 0;
    p.oval(0, cy, 5.7, r, p.grad(cy - r, cy + r), 0, 0.9);
    for (const sign of [-1, 1]) p.eye(4 * sign, cy - 1.4, 1.28);
    p.line(p.d, 1, -1.6, cy + 1, 1.6, cy + 1);
    c.restore();
  }
  if (rare)
    for (let j = 0; j < 4; j++) {
      const bright = Math.max(0, Math.sin(f.clock * 3 + j * 4));
      if (bright > 0.25) {
        const u = 14 * Math.sin(j * 5),
          v = 8 * Math.cos(j * 2);
        p.line("#fffacb", 0.72, u - bright * 2, v, u + bright * 2, v);
        p.line("#fffacb", 0.72, u, v - bright * 2, u, v + bright * 2);
      }
    }
  target.save();
  target.translate(x, y);
  target.rotate(
    (overhead ? Math.acos(Math.max(-1, Math.min(1, face))) : 0) +
      rock +
      (bottomDweller(id) ? 0 : f.pitch * (fixed || tall ? 0.23 : 0.9)),
  );
  target.imageSmoothingEnabled = false;
  target.drawImage(c.canvas, -44 * s, -32 * s, 88 * s, 64 * s);
  target.restore();
}
