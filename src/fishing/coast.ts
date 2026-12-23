import { horizon, ambience } from "./horizon";
import { habitat } from "./biomes";
import { mysteries } from "./shadows";
import { highlights } from "./sunlit";
import { box, line, shape, disk, halo, cream, type C } from "./pixels";
import { wave, type Tide } from "./tide";
import { caustics, shafts, plankton } from "../seabed";
import { ornament } from "../reefArt";
const { sin, cos, PI, abs, round } = Math;
const reef = new Image(),
  water = new Image();
reef.src = "assets/reef.png";
water.src = "assets/ocean.png";
const backdrop = document.createElement("canvas");
backdrop.width = 810;
backdrop.height = 1440;
let ready = false;
function landscape() {
  const b = backdrop.getContext("2d")!;
  b.scale(2, 2);
  b.imageSmoothingEnabled = false;
  // Use the reef's island skyline, retaining a clear passage for the rod.
  b.drawImage(reef, 0, 0, reef.width, reef.height * 0.12, 0, 65, 405, 116);
  b.globalCompositeOperation = "destination-in";
  const fade = b.createLinearGradient(0, 64, 0, 104);
  fade.addColorStop(0, "#fff0");
  fade.addColorStop(1, "#fff");
  b.fillStyle = fade;
  b.fillRect(0, 0, 405, 190);
  b.globalCompositeOperation = "destination-over";
  const sky = b.createLinearGradient(0, 0, 0, 179);
  sky.addColorStop(0, "#0960cd");
  sky.addColorStop(0.52, "#1b9ffa");
  sky.addColorStop(1, "#9defff");
  b.fillStyle = sky;
  b.fillRect(0, 0, 405, 190);
  b.globalCompositeOperation = "source-over";
  halo(b, 274, 91, 70, "#fffebeab");
  halo(b, 274, 91, 36, "#fffac9ce");
  disk(b, 274, 91, 17, "#fff6b1");
  disk(b, 274, 90, 15, "#ffffea");
  const sea = b.createLinearGradient(0, 180, 0, 278);
  sea.addColorStop(0, "#0363b2");
  sea.addColorStop(0.22, "#099ed1");
  sea.addColorStop(0.65, "#05c4cb");
  sea.addColorStop(1, "#16dee0");
  b.fillStyle = sea;
  b.fillRect(0, 180, 405, 100);
  box(b, 0, 180, 405, 1.5, "#e0ffff");
  b.drawImage(water, 0, 262, 405, 458);
  const veil = b.createLinearGradient(0, 263, 0, 640);
  veil.addColorStop(0, "#00e2dc77");
  veil.addColorStop(0.37, "#00c4cc32");
  veil.addColorStop(0.87, "#06327912");
  veil.addColorStop(1, "#092a5900");
  b.fillStyle = veil;
  b.fillRect(0, 262, 405, 415);
  ready = true;
}
function gull(c: C, x: number, y: number, s: number, t: number) {
  const flap = sin(t * 4.3) * 3.2 + 3;
  c.save();
  c.translate(x, y);
  c.scale(s, s);
  for (let d of [-1, 1]) {
    line(c, "#3971a7", 2, 0, 1, d * 4, -flap * 0.71, d * 10, -flap);
    line(c, "#fffcec", 1.7, 0, 0, d * 4, -flap * 0.71 - 1, d * 10, -flap - 1);
  }
  c.restore();
}
export function skySea(c: C, t: number, z: number) {
  if (!ready && reef.naturalWidth && water.naturalWidth) landscape();
  if (z) {
    c.drawImage(horizon(z), 0, 0);
    habitat(c, z, t);
  } else c.drawImage(backdrop, 0, 0, 405, 720);
  if (z !== 2)
    for (let i = 0; i < 5; i++) {
      const x =
        470 - ((t * (7 + (i % 3)) + i * 28 + 209 * (i > 2 ? 1 : 0) + 12) % 520);
      gull(
        c,
        x,
        95 + sin(i * 11) * 13 + 9 * sin(t * 0.67 + i),
        0.51 + 0.25 * cos(i * 7.5),
        t + i,
      );
    }
  c.save();
  c.globalAlpha = z === 2 ? 0.33 : z === 1 ? 0.53 : 1;
  highlights(c, t, z ? 246 : 274);
  // Distant whitecaps, glints along the solar track and narrow turquoise troughs.
  for (let i = 0; i < 315; i++) {
    const d = ((i * 47.51) % 101) / 101;
    const x = ((i * 143.82 + t * (2 + d * 12)) % 449) - 28;
    const y = 181 + d * d * 91 + sin(t * 1.62 + i * 0.93) * d * 2.6;
    const width = (2 + d * 12) * (0.7 + 0.3 * cos(t * 2.1 + i));
    const flash =
      abs(x - (z ? 246 : 274)) < 9 + d * 56 && sin(t * 2.8 + i) > 0.13;
    box(
      c,
      round(x),
      round(y),
      round(width),
      d > 0.58 ? 1.6 : 1,
      flash ? "#fffdd9" : i % 4 ? "#baffff88" : "#006ba897",
    );
  }
  c.restore();
  if (z) ambience(c, t, z);
  for (let i = 0; i < 16; i++) {
    const x = (z ? 247 : 277) + sin(i * 9.11) * (i * 2 + 4),
      y = 183 + i * 5.15 + sin(t * 1.81 + i);
    const r = Math.max(0, sin(t * 2.3 + i * 8)) ** 4 * 3;
    if (r > 0.3) {
      box(c, x - r * 1.6, y, r * 3.2, 1.3, cream);
      box(c, x, y - r, 1.2, r * 2, cream);
    }
  }
}
function shadow(
  c: C,
  x: number,
  y: number,
  dir: number,
  t: number,
  scale: number,
  color: string,
) {
  c.save();
  c.translate(x, y);
  c.rotate(0.07 * sin(t * 0.83) * dir);
  c.scale(dir, 1);
  c.scale(scale, scale);
  const w = sin(t * 5.4),
    tip = -31 + 2 * w * w;
  shape(c, color, [
    -17,
    0,
    -22,
    w - 2,
    tip,
    2 * w - 8,
    -28,
    2 * w,
    tip,
    2 * w + 8,
    -22,
    w + 2,
    -17,
    2,
    -8,
    7,
    -4,
    9,
    -4,
    6,
    6,
    7,
    14,
    4,
    19,
    1,
    18,
    -1,
    12,
    -5,
    5,
    -7,
    0,
    -7,
    -8,
    -12,
    -6,
    -7,
    -14,
    -5,
  ]);
  c.restore();
}
export function below(c: C, t: number, z: number, width = 405) {
  c.save();
  c.translate(0, 268);
  shafts(c, t, width, 452);
  caustics(c, t, width, 452, 0.818);
  plankton(c, t, width, 452);
  c.restore();
  for (let j = 0; j < 3; j++)
    for (let i = 0; i < 7; i++) {
      const p = t * 0.32 + j * 2.3 + i * 0.087;
      shadow(
        c,
        width / 2 + (width / 2 + 20) * sin(p),
        343 + 85 * j + 12 * sin(i * 8.9) + 18 * cos(p * 1.7),
        Math.tanh(6 * cos(p)),
        t + i,
        0.26 + 0.08 * cos(i * 2),
        "#074a8557",
      );
    }
  c.save();
  c.translate((width - 405) / 2, 0);
  mysteries(c, t, z);
  c.restore();
  if (!z) {
    ornament(c, 1, 12, 618, 0.75, t, 1.4);
    ornament(c, 4, width - 18, 619, 0.85, t, 2.3);
    ornament(c, 3, 18, 641, 0.55, t);
    ornament(c, 0, width - 20, 644, 0.6, t);
  }
  for (let n = 0; n < 16; n++) {
    const x =
        (n % 2 ? width - 67 : 61) + 11 * sin(n * 17) + 3.3 * sin(t * 1.5 + n),
      y = 622 - ((t * (11 + (n % 5)) + n * 64) % 300);
    const r = 0.8 + (n % 4) * 0.68;
    c.strokeStyle = "#a9ffffa6";
    c.lineWidth = 0.65;
    c.beginPath();
    c.arc(x, y, r, 0, PI * 2);
    c.stroke();
    box(c, x - r * 0.65, y - r * 0.85, 1.1, 1.1, "#f3ffff");
  }
}
// Break the waterline into short stepped runs of foam. The middle of the
// hull is immersed; the bow and stern throw separate curling wakes.
export function foam(c: C, t: number, p: Tide) {
  for (let x = 0; x < 405; x += 2) {
    const y = round(wave(x, t)),
      dx = abs(x - p.x),
      wake = dx > 52 && dx < 95;
    const f = sin(x * 0.122 - t * 2) + sin(x * 0.253 + t * 1.57) + sin(x * 1.1);
    const crest = round(Math.max(0.2, 1.15 + f * 0.9 + (wake ? 1.6 : 0)));
    box(c, x, y - crest, 2, crest + 2, "#eaffff");
    box(c, x, y + 1, 2, 1.7, "#72faff");
    if (f > 0.05) box(c, x, y + 4 + round(f * 1.7), 2, 1.5, "#cfffff9e");
    if (wake && f > 1) box(c, x, y - round(f * 3.3), 2, 2, "#ffffff");
  }
}
