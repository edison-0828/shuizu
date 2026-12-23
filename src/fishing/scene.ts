import { panorama } from "./wide";
import { screenFit } from "../viewport";
import type { Feedback } from "./feedback";
import { waterFx } from "./spray";
import { skiff } from "./skiff";
import { angler } from "./angler";
import { Fishing, wave } from "./tide";
import { foam } from "./coast";
import { tackle } from "./tackle";
import type { C } from "./pixels";
const boat = document.createElement("canvas");
boat.width = 600;
boat.height = 494;
const layer = boat.getContext("2d")!;
export function fishingScene(c: C, f: Fishing, fx: Feedback) {
  const rig = f.pose,
    p = rig.p,
    t = f.time;
  c.save();
  c.imageSmoothingEnabled = false;
  panorama(c, t, f.duel.zone);
  c.translate((screenFit.width - 405) / 2, 0);
  layer.setTransform(2, 0, 0, 2, 220, 462);
  layer.clearRect(-110, -231, 300, 247);
  layer.imageSmoothingEnabled = false;
  skiff(layer, t);
  angler(layer, t, p.roll, rig.rod);
  // Surface masks the boat, while its reflection shears with the current.
  c.beginPath();
  c.moveTo(0, 0);
  c.lineTo(405, 0);
  for (let x = 405; x >= 0; x -= 3) c.lineTo(x, wave(x, t));
  c.closePath();
  c.save();
  c.clip();
  c.fillStyle = ["#18d9d5", "#4487bf", "#168585"][f.duel.zone];
  c.fillRect(0, 265, 405, 20);
  for (let i = 0; i < 3; i++) {
    c.beginPath();
    c.ellipse(p.x - 6, p.y - 2, 99 - i * 5, 12 - i * 2, p.roll, 0, Math.PI * 2);
    c.fillStyle = "#03568b44";
    c.fill();
  }
  c.translate(p.x, p.y);
  c.rotate(p.roll);
  c.drawImage(boat, -110, -231, 300, 247);
  c.restore();
  c.save();
  c.translate(p.x, p.y);
  c.rotate(p.roll);
  for (let j = 0; j < 17; j++) {
    c.globalAlpha = 0.28 * (1 - j / 17);
    const u =
      4 * Math.sin(j * 2.3 + t * 3) + j * 0.45 * Math.cos(j * 4 + t * 2);
    c.drawImage(boat, 0, 447 - j * 6, 410, 5, -110 + u, j * 1.72 + 3, 205, 1.8);
  }
  c.restore();
  foam(c, t, p);
  waterFx(c, fx, f.duel.zone);
  tackle(c, t, rig, f.duel);
  if (f.duel.phase === "landed") {
    c.restore();
    return;
  }

  c.restore();
}
