import { ornament } from "./reefArt";
type C = CanvasRenderingContext2D;
const { sin, cos, PI } = Math;
const sand = new Image(),
  deep = new Image(),
  wide = new Image();
sand.src = "assets/sand.png";
deep.src = "assets/ocean.png";
wide.src = "assets/panorama.png";
// Cache the two current compositions (small hall windows and full glass).
const backdrops = new Map<boolean, HTMLCanvasElement>();
export function seabed(c: C, w: number, h: number, mini = false) {
  const W = mini ? 240 : Math.min(1920, Math.round(w * 1.5)),
    H = mini ? 186 : Math.round(h * 1.5);
  const old = backdrops.get(mini);
  if (old && old.width === W && old.height === H) {
    c.drawImage(old, 0, 0, w, h);
    return;
  }
  if (![sand, deep, wide].every((i) => i.naturalWidth)) {
    c.drawImage(sand, 0, 0, w, h);
    return;
  }
  const sheet = document.createElement("canvas");
  sheet.width = W;
  sheet.height = H;
  const b = sheet.getContext("2d")!;
  b.imageSmoothingEnabled = false;
  const art = w > h ? wide : deep;
  b.drawImage(art, 0, 0, W, H * (art === wide ? 0.76 : 0.84));
  const fade = b.createLinearGradient(0, 0, 0, H);
  fade.addColorStop(0, "#2dfbff2b");
  fade.addColorStop(0.28, "#0649ab10");
  fade.addColorStop(0.46, "#0759ba20");
  fade.addColorStop(0.58, "#0572ae83");
  fade.addColorStop(0.67, "#0265ac");
  fade.addColorStop(1, "#08457d");
  b.fillStyle = fade;
  b.fillRect(0, 0, W, H);
  // Sand covers the foot of the distant reef, with a soft transition at the horizon.
  b.globalCompositeOperation = "destination-out";
  const mask = b.createLinearGradient(0, 0.48 * H, 0, 0.69 * H);
  mask.addColorStop(0, "#0000");
  mask.addColorStop(1, "#000");
  b.fillStyle = mask;
  b.fillRect(0, 0, W, H);
  b.globalCompositeOperation = "destination-over";
  b.drawImage(sand, 0, 0, W, H);
  b.globalCompositeOperation = "source-over";
  const shade = b.createLinearGradient(0, H * 0.61, 0, H);
  shade.addColorStop(0, "#08518b00");
  shade.addColorStop(0.36, "#0b92a116");
  shade.addColorStop(0.81, "#dc82341e");
  shade.addColorStop(1, "#00447554");
  b.fillStyle = shade;
  b.fillRect(0, 0, W, H);
  // Scattered mineral grains, shell chips and light-facing ridges.
  let seed = 218;
  function random() {
    return (seed = (seed * 16807) % 2147483647) / 2147483647;
  }
  for (let n = 0; n < W * 2.1; n++) {
    const x = Math.floor(random() * W),
      v = random(),
      y = Math.floor((0.61 + 0.39 * v) * H);
    const s = 1 + Math.floor(v * random() * 4);
    b.fillStyle = n % 3 === 0 ? "#5c49653d" : "#1264822e";
    b.fillRect(x, y, s + 1, 1);
    b.fillStyle = n % 3 === 0 ? "#ffdc9ba0" : "#ffffd989";
    b.fillRect(x - 1, y - 1, s, 1);
  }
  for (let i = 0; i < 24; i++) {
    const v = random(),
      x = random() * W,
      y = (0.68 + 0.32 * v) * H;
    b.save();
    b.translate(x, y);
    b.scale(((0.24 + v) * H) / 920, ((0.24 + v) * H) / 920);
    b.fillStyle = "#194e7038";
    b.fillRect(-6, 0, 16, 3);
    b.rotate(random() - 0.5);
    for (let j = -3; j <= 3; j++) {
      b.fillStyle = j % 2 ? "#ffdda1" : "#e7987c";
      b.fillRect(j * 2, -8 + Math.abs(j), 2, 9 - Math.abs(j) * 1.6);
      b.fillStyle = "#fff8ce";
      b.fillRect(j * 2, -8 + Math.abs(j), 2, 2);
    }
    b.restore();
  }
  // Peripheral ledges leave the open sand and all editable anchors unobstructed.
  for (let i = 0; i < 2; i++) {
    b.save();
    b.translate(i ? W : 0, H);
    b.scale(i ? -1 : 1, 1);
    const scale = Math.min(H / 720, W / 424);
    for (let j = 0; j < 7; j++) {
      const x = (j * 15 - 12) * scale,
        y = scale * (-24 + 4 * j + 6 * sin(j * 4));
      ornament(b, j % 3 === 0 ? 5 : 2, x, y, scale * (1.33 - j * 0.15), 0);
    }
    for (let j = 0; j < 3; j++)
      ornament(
        b,
        j === 0 ? (i ? 0 : 3) : 2,
        scale * (18 + 32 * j),
        -4 * scale,
        scale * (0.83 - j * 0.21),
        0,
      );
    b.restore();
  }
  backdrops.set(mini, sheet);
  c.drawImage(sheet, 0, 0, w, h);
}
// Moving shafts attenuate with depth. The refracted net is projected on the
// substrate before foreground ornaments are drawn, so glints don't cross fish.
export function shafts(c: C, t: number, w: number, h: number) {
  c.save();
  c.globalCompositeOperation = "screen";
  const beam = c.createLinearGradient(0, 0, 0, h * 0.88);
  beam.addColorStop(0, "#adfff8");
  beam.addColorStop(0.35, "#62eef593");
  beam.addColorStop(1, "#3b95f900");
  for (let j = 0; j < 19; j++) {
    const x = (j * 0.081 - 0.29) * w + sin(t * 0.41 + j * 0.7) * w * 0.027;
    const drift =
      h * (-0.13 + 0.056 * sin(t * 0.44 + j * 0.25)) - (x - w * 0.5) * 0.18;
    const size = 2 + w * (0.006 + 0.026 * (1 + cos(j * 3.75 + t * 0.34)));
    for (let i = 0; i < 2; i++) {
      const r = i ? size * 0.35 : size;
      c.globalAlpha = (i ? 0.083 : 0.052) * (1 + 0.7 * sin(j * 9 + t * 0.67));
      c.fillStyle = beam;
      c.beginPath();
      c.moveTo(x - r, 0);
      c.lineTo(x + r, 0);
      c.lineTo(x - drift + r * 2.2, h * 0.88);
      c.lineTo(x - drift - r * 2.2, h * 0.88);
      c.closePath();
      c.fill();
    }
  }
  c.restore();
}
export function caustics(c: C, t: number, w: number, h: number, top: number) {
  c.save();
  c.globalCompositeOperation = "screen";
  const step = Math.max(w / 13, h * 0.086);
  const depth = h * (1 - top);
  const cols = Math.ceil(w / step) + 2;
  function point(i: number, j: number) {
    const a = i * 3.26 + j * 6.74,
      b = j * 0.73 + i * 1.6;
    const u = (j + 0.18 * sin(t * 0.97 + a) + 0.14 * cos(b - t * 0.59)) / 7;
    return [
      (i -
        0.5 +
        (j % 2) * 0.5 +
        0.24 * sin(t * 0.74 + b) +
        0.13 * cos(a - t * 1.23)) *
        step,
      h * top + depth * (0.44 * u + 0.56 * u * u),
    ];
  }
  let last = Array.from({ length: cols }, (_, i) => point(i, 0));
  for (let j = 1; j <= 8; j++) {
    const row = Array.from({ length: cols }, (_, i) => point(i, j));
    for (let i = 1; i < cols - 1; i++) {
      const [x, y] = row[i];
      for (const k of [0, 1]) {
        const [u, v] = last[i + k - 1 + (j % 2)];
        const glow = 0.5 + 0.5 * sin(t * 1.32 + i * 7.2 + j * 4.68 + k * 2.76);
        c.beginPath();
        c.moveTo(x, y);
        c.quadraticCurveTo(
          (x + u) * 0.5 + step * 0.16 * sin(j * 3 + t + i),
          (y + v) * 0.5 + depth * 0.023 * cos(i * 4 - t + k),
          u,
          v,
        );
        c.strokeStyle = "#8affff";
        c.lineWidth = 3.3;
        c.globalAlpha = 0.016 + 0.061 * glow;
        c.stroke();
        c.strokeStyle = "#fffad7";
        c.lineWidth = 0.57 + glow * 0.87;
        c.globalAlpha = 0.05 + 0.24 * glow ** 3;
        c.stroke();
      }
    }
    last = row;
  }
  c.restore();
}
export function plankton(c: C, t: number, w: number, h: number) {
  c.save();
  c.globalCompositeOperation = "screen";
  for (let j = 0; j < 110; j++) {
    const u = (j % 7) / 7;
    const y = h - ((j * 59 + t * (3 + u * 10)) % h),
      x = ((j * 127.3) % w) + sin(t * 0.61 + j + y * 0.013) * (5 + u * 8);
    c.globalAlpha = (0.27 + 0.21 * cos(t * 1.5 + j)) * (0.62 + u);
    if (j % 9 === 0) {
      const r = 1.15 + 2.3 * (0.5 + 0.5 * sin(j * 6.7));
      c.beginPath();
      c.arc(x, y, r, 0, 2 * PI);
      c.strokeStyle = "#87ffff";
      c.lineWidth = 0.65;
      c.stroke();
      c.fillStyle = "#ffffff";
      c.fillRect(x - r * 0.65, y - r * 0.76, 1.22, 1.12);
    } else {
      c.fillStyle = "#b7faff";
      c.fillRect(x, y, 0.72 + u, 0.72 + u);
    }
  }
  c.restore();
}
