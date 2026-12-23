import { Fish } from "../shoal";
import { paintFish } from "../fishArt";
import { sampleSwim } from "../swim";
import type { C } from "./pixels";
const { cos, sin, tanh } = Math;
// A local silhouette pass preserves the rig and conceals species markings.
const shoals = [
  [1, 5, 24, 0],
  [6, 8, 14, 2],
  [10, 11, 30, 3],
].map((ids) => ids.map((k) => new Fish(k, 0, 0, 1)));
const stencil = document.createElement("canvas");
stencil.width = 172;
stencil.height = 116;
const mask = stencil.getContext("2d")!;
const shade = mask.createLinearGradient(0, 22, 0, 94);
shade.addColorStop(0, "#137899");
shade.addColorStop(0.22, "#064470");
shade.addColorStop(0.62, "#052754");
shade.addColorStop(1, "#266e9d");
export function mysteries(c: C, t: number, z: number) {
  for (const [i, f] of shoals[z].entries()) {
    const rate = 0.235 + 0.038 * i;
    const p = t * rate + i * 1.7 - 0.36;
    const yaw = (delay: number) => tanh(5 * cos(p - rate * delay));
    f.size = 1;
    f.effort = 0.44;
    f.pitch = 0.116 * cos(2 * p + 1) * yaw(0);
    sampleSwim(f, t, yaw(0), i * 3);
    f.trunk = yaw(0.1);
    f.tailFace = yaw(0.22);
    f.tipFace = yaw(0.34);
    f.turn = f.face - f.tailFace;
    mask.clearRect(0, 0, 172, 116);
    paintFish(mask, f, 86, 58, 2.2);
    mask.globalCompositeOperation = "source-in";
    mask.fillStyle = shade;
    mask.fillRect(0, 0, 172, 116);
    mask.globalCompositeOperation = "source-over";
    const size = [1.36, 1.1, 1.02, 0.89][i] / 2.2;
    c.save();
    c.globalAlpha = 0.68 - 0.085 * i + 0.08 * sin(p);
    c.translate(201 + 153 * sin(p), 388 + i * 56 + 15 * sin(p * 2 + 1));
    c.drawImage(stencil, -86 * size, -58 * size, 172 * size, 116 * size);
    c.restore();
  }
}
import type { Rig } from "./rig";
import type { Duel } from "./duel";
const target = new Fish(1, 0, 0, 1);
export function quarry(c: C, r: Rig, d: Duel) {
  const f = target;
  f.k = d.released >= 0 ? d.released : 1;
  f.size = 1;
  f.pitch = 0;
  f.effort = 0.5 + 0.5 * d.run;
  f.coil = d.phase === "fight" ? d.run * (0.52 + 0.45 * sin(d.swim * 7)) : 0;
  sampleSwim(f, d.swim, 1, 1);
  f.tailPitch = (0.45 + 0.6 * d.run) * sin(d.swim * 5);
  mask.clearRect(0, 0, 172, 116);
  paintFish(mask, f, 86, 58, 2.2);
  if (d.released < 0) {
    mask.globalCompositeOperation = "source-in";
    mask.fillStyle = shade;
    mask.fillRect(0, 0, 172, 116);
    mask.globalCompositeOperation = "source-over";
  }
  c.save();
  c.globalAlpha = r.fish * 0.93;
  c.translate(r.fishX - r.offset, r.fishY + r.offset * 0.22);
  c.rotate(r.pitch);
  c.drawImage(stencil, -81, -35, 106, 71);
  c.restore();
}
