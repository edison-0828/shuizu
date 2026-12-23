import type { Feedback } from "./feedback";
import { waterFx } from "./spray";
import { seas } from "../catalog";
import { controls } from "./controls";
import { Fishing, wave } from "./tide";
import { skiff } from "./skiff";
import { angler } from "./angler";
import { skySea, below, foam } from "./coast";
import { tackle } from "./tackle";
import {
  label,
  step,
  box,
  line,
  disk,
  ink,
  cream,
  brass,
  type C,
} from "./pixels";
const boat = document.createElement("canvas");
boat.width = 600;
boat.height = 494;
const layer = boat.getContext("2d")!;
function hud(c: C, z: number, quiet: boolean) {
  function plate(x: number, w: number) {
    step(c, x, 15, w, 35, ink, 4);
    step(c, x + 1.5, 16.5, w - 3, 31, brass, 3);
    step(c, x + 3, 18, w - 6, 28, "#0e3761", 2);
    box(c, x + 6, 18, w - 12, 1, "#7ccfed");
  }
  plate(12, 74);
  label(c, "‹ 返航", 49, 32, 14, cream);
  plate(135, 135);
  label(c, seas[z], 214, 32, 16, cream);
  const x = 156;
  for (let j = 0; j < 8; j++) {
    const a = (j * Math.PI) / 4;
    line(
      c,
      brass,
      1.7,
      x + Math.cos(a) * 7,
      32 + Math.sin(a) * 7,
      x + Math.cos(a) * 9,
      32 + Math.sin(a) * 9,
    );
  }
  disk(c, x, 32, 5, brass);
  disk(c, x - 1, 31, 3, "#fff386");
  if (z === 2) {
    box(c, x - 11, 20, 22, 24, "#0e3761");
    disk(c, x, 32, 8, "#c8fff3");
    disk(c, x - 3, 29, 7, "#0e3761");
    disk(c, x - 5, 29, 1, cream);
  }
  if (z === 1) {
    disk(c, x, 32, 6, "#fc8b88");
    box(c, x - 7, 34, 14, 1, cream);
  }

  plate(294, 42);
  step(c, 303, 28, 6, 9, cream, 1);
  c.fillStyle = cream;
  for (let j = 0; j < 6; j++) box(c, 308 + j, 28 - j, 1.1, 9 + 2 * j, cream);
  if (quiet) {
    line(c, "#ff876f", 2, 318, 28, 326, 36);
    line(c, "#ff876f", 2, 326, 28, 318, 36);
  } else
    for (const r of [5, 9]) {
      c.beginPath();
      c.arc(315, 32, r, -0.92, 0.92);
      c.strokeStyle = "#8effe3";
      c.lineWidth = 1.8;
      c.stroke();
    }
  plate(351, 42);
  line(
    c,
    cream,
    1.8,
    360,
    32,
    365,
    27,
    372,
    25,
    379,
    27,
    384,
    32,
    379,
    37,
    372,
    39,
    365,
    37,
    360,
    32,
  );
  disk(c, 372, 32, 4, "#68f6f2");
  disk(c, 372, 32, 2, ink);
  box(c, 371, 30, 1, 1, "white");
}
export function fishingScene(c: C, f: Fishing, fx: Feedback, quiet: boolean) {
  const rig = f.pose,
    p = rig.p,
    t = f.time;
  c.save();
  c.imageSmoothingEnabled = false;
  skySea(c, t, f.duel.zone);
  below(c, t, f.duel.zone);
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
  if (f.hud) controls(c, f.duel);
  if (f.hud) hud(c, f.duel.zone, quiet);
  c.restore();
}
