// Orthographic pixel renderer. Axial coordinate s increases from nose to tail.
// Each section has its own tangent so a turn propagates along the spine.
const { sin, cos, atan2, hypot, max, min, PI } = Math;
const W = 380,
  H = 170;
const surface = document.createElement("canvas");
surface.width = W;
surface.height = H;
const ctx = surface.getContext("2d")!;
const frame = ctx.createImageData(W, H),
  pixels = new Uint32Array(frame.data.buffer),
  depth = new Float32Array(W * H);
const rgb = (r: number, g: number, b: number) =>
  0xff000000 | (min(255, b) << 16) | (min(255, g) << 8) | min(255, r);
const profile = [
  [-132, 0.1, 0.1],
  [-131, 6, 21],
  [-128, 12, 31],
  [-120, 18, 37],
  [-102, 24, 39],
  [-78, 28, 37],
  [-53, 31, 33],
  [-28, 31, 29],
  [0, 27, 24],
  [36, 20, 16],
  [67, 13, 10],
  [98, 7, 6],
  [112, 5, 4],
  [120, 6, 3],
];
const skin = new Uint32Array(256 * 80);
for (let j = 0; j < 80; j++)
  for (let i = 0; i < 256; i++) {
    const x = i - 132,
      y = j - 40;
    const h = profile.findIndex(([u]) => u >= x);
    const a = profile[max(0, h - 1)] ?? profile[0],
      b = profile[h] ?? profile[profile.length - 1];
    const height = a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0] || 1);
    const q = y / height + 0.032 * sin(i * 0.12) + 0.012 * cos(i * 0.51);
    let color =
      q > 0.34
        ? q > 0.75
          ? rgb(149, 203, 223)
          : rgb(213, 238, 242)
        : q > 0.22
          ? rgb(113, 185, 212)
          : q > 0.09
            ? rgb(39, 131, 177)
            : q < -0.52
              ? rgb(14, 61, 112)
              : q < -0.17
                ? rgb(17, 78, 134)
                : rgb(21, 98, 148);
    const row = Math.floor((y + 40) / 8),
      col = Math.floor((i + (row % 2) * 6) / 12);
    const u = ((i + (row % 2) * 6) % 12) - 5.5 + 1.3 * sin(3 * row + col),
      v = ((y + 40) % 8) - 4 + sin(col * 8 + row);
    if (q < 0.24) {
      if ((i + Math.round(y * 0.13) + 100) % 24 <= 1) color = rgb(43, 128, 170);
      if (Math.abs(((y + 40) % 16) - 8) < 0.7) color = rgb(48, 124, 166);
      if (Math.abs(q + 0.17) < 0.035 && x > -86) color = rgb(65, 158, 194);
      if (u * u + v * v < 6.9) color = rgb(71, 158, 189);
      if (u * u + v * v < 3.2 + 1.95 * sin(row * 8 + col))
        color = v < 0.3 ? rgb(218, 252, 248) : rgb(155, 222, 237);
    }
    if (x < -114 && Math.abs(y - 6 + (x + 132) * 0.17) < 1.4)
      color = rgb(154, 211, 226);
    if (x < -114 && Math.abs(y - 4 + (x + 132) * 0.17) < 1.7)
      color = rgb(10, 32, 65);
    if (x < -128 && y > 1 && y < 6) color = rgb(19, 35, 65);
    for (let g = 0; g < 5; g++)
      if (y > -6 && y < 11 && Math.abs(x + 80 - g * 4 - 0.023 * y * y) < 1)
        color = rgb(13, 59, 110);
    if (
      y > -8 &&
      y < 10 &&
      x >= -80 &&
      x <= -61 &&
      Math.abs(((x + 80 - 0.023 * y * y) % 4) - 1.35) < 0.54
    )
      color = rgb(98, 187, 210);
    const eye = hypot(x + 111, y + 2);
    if (eye < 4.5)
      color =
        eye > 3.42
          ? rgb(102, 214, 225)
          : eye < 2 && y < -2
            ? rgb(252, 255, 255)
            : rgb(6, 20, 44);
    skin[j * 256 + i] = color;
  }
type Vertex = {
  d: number;
  x: number;
  y: number;
  z: number;
  s: number;
  h: number;
  l: number;
};
function tri(a: Vertex, b: Vertex, c: Vertex, fin = false) {
  const bx = b.x - a.x,
    by = b.y - a.y,
    cx = c.x - a.x,
    cy = c.y - a.y,
    det = bx * cy - by * cx;
  if (Math.abs(det) < 0.001) return;
  const x0 = max(0, Math.floor(min(a.x, b.x, c.x))),
    x1 = min(W - 1, Math.ceil(max(a.x, b.x, c.x)));
  const y0 = max(0, Math.floor(min(a.y, b.y, c.y))),
    y1 = min(H - 1, Math.ceil(max(a.y, b.y, c.y)));
  for (let y = y0; y <= y1; y++)
    for (let x = x0; x <= x1; x++) {
      const u = ((x - a.x) * cy - (y - a.y) * cx) / det,
        v = ((y - a.y) * bx - (x - a.x) * by) / det,
        w = 1 - u - v;
      if (u < -0.0001 || v < -0.0001 || w < -0.0001) continue;
      const z = w * a.z + u * b.z + v * c.z,
        k = y * W + x;
      if (z <= depth[k]) continue;
      depth[k] = z;
      const i = Math.round(w * a.s + u * b.s + v * c.s) + 132,
        j = Math.round(w * a.h + u * b.h + v * c.h) + 40;
      let base = fin ? rgb(24, 101, 156) : skin[j * 256 + i];
      if (fin) {
        // Local coordinates keep the fine spots attached throughout a bank.
        const d = Math.abs(w * a.d + u * b.d + v * c.d);
        const f = d > 3 ? d : j + 86;
        const r = Math.floor(f / 7);
        const du = ((i + (r % 2) * 4) % 9) - 4,
          dv = (f % 7) - 3;
        base = rgb(18, 76, 133);
        if ((i + r * 2) % 13 === 0) base = rgb(32, 103, 154);
        if (du * du + dv * dv < 3.1) base = rgb(72, 157, 189);
        if (du * du + dv * dv < 1.48) base = rgb(151, 221, 231);
        if (d > 82 || j < -10 || i > 281) base = rgb(69, 158, 201);
      }
      // Map the crown in the horizontal plane so the spots stay round on the forehead.
      if (!fin && j < 39) {
        const d = w * a.d + u * b.d + v * c.d;
        if ((i < 10 && j < 37) || (j < 25 && Math.abs(d) < 20)) {
          const row = Math.round(d / 8),
            v = d - row * 8,
            u = ((i + 64 + (row % 2) * 5) % 11) - 5;
          base = u * u + v * v < 3.4 ? rgb(189, 226, 238) : rgb(17, 83, 141);
        }
      }
      const light = w * a.l + u * b.l + v * c.l;
      pixels[k] = rgb(
        (base & 255) * light,
        ((base >> 8) & 255) * light,
        ((base >> 16) & 255) * light,
      );
    }
}
import { whalePose } from "./patrol";
export { whalePose };
export function whale(c: CanvasRenderingContext2D, t: number, full: boolean) {
  const pose = whalePose(t),
    p = pose.phase;
  depth.fill(-999);
  pixels.fill(0);
  const sections: { x: number; z: number; dx: number; dz: number }[] = [];
  // Integrate unit tangents instead of shortening the animal at the turn.
  let x = 0,
    z = 0;
  for (let s = -132; s <= 165; s++) {
    const q = p - s * 0.003;
    const yaw =
      atan2(-0.59 * sin(q), cos(q)) +
      0.07 * sin(t * 2.25 - s * 0.024) +
      0.43 * (max(0, s + 45) / 210) ** 2 * sin(t * 2.25 - s * 0.029);
    const dx = cos(yaw),
      dz = sin(yaw);
    sections.push({ x, z, dx, dz });
    x += dx;
    z += dz;
  }
  const origin = sections[132];
  function vert(s: number, h: number, d: number, l: number): Vertex {
    const section = sections[s + 132],
      zz = section.z - origin.z + section.dx * d;
    return {
      x: W / 2 + section.x - origin.x - section.dz * d,
      y:
        H / 2 +
        h +
        zz * 0.115 +
        s * 0.038 * sin(t * 0.65) +
        2 * sin(t * 1.6 - s * 0.015),
      z: zz,
      d,
      s,
      h,
      l,
    };
  }
  let last: Vertex[] = [];
  for (const [s, radius, width] of profile) {
    const ring: Vertex[] = [];
    for (let k = 0; k <= 32; k++) {
      const theta = (k * PI) / 16,
        up = cos(theta),
        d = sin(theta);
      const shine =
        0.17 *
        max(
          0,
          sin(s * 0.12 + up * 6 + t * 0.95) +
            cos(s * 0.07 - d * 5 - t * 1.35) -
            0.8,
        );
      ring.push(
        vert(
          s,
          -radius * up,
          width * d,
          0.9 + 0.31 * up + 0.13 * Math.abs(d) + shine,
        ),
      );
      if (k && last.length) {
        tri(last[k - 1], last[k], ring[k]);
        tri(last[k - 1], ring[k], ring[k - 1]);
      }
    }
    last = ring;
  }
  function fin(points: number[][]) {
    const vs = points.map(([s, h, d, l]) => vert(s, h, d, l));
    for (let i = 1; i < vs.length - 1; i++) tri(vs[0], vs[i], vs[i + 1], true);
  }
  fin([
    [-19, -21, 0, 1.3],
    [6, -52, 0, 1.5],
    [12, -55, 0, 1.4],
    [18, -35, 0, 0.9],
    [35, -14, 0, 0.7],
  ]);
  fin([
    [54, -11, 0, 1],
    [70, -26, 0, 1.45],
    [81, -8, 0, 0.8],
  ]);
  for (const side of [-1, 1]) {
    const flap = sin(t * 1.55 + side * 0.38) * 6;
    fin([
      [-64, 7, side * 26, 1.17],
      [-51, 13, side * 49, 1.2],
      [-7, 33 + flap, side * 89, 0.98],
      [3, 40 + flap, side * 88, 0.75],
      [-22, 21, side * 38, 0.62],
      [-34, 7, side * 19, 0.72],
    ]);
    fin([
      [24, 10, side * 11, 1],
      [54, 25, side * 28, 0.92],
      [59, 24, side * 27, 0.72],
      [48, 9, side * 8, 0.8],
    ]);
  }
  fin([
    [109, 0, 0, 1],
    [127, -19, 0, 1.25],
    [155, -48, 0, 1.4],
    [150, -30, 0, 1.2],
    [132, 0, 0, 0.86],
  ]);
  fin([
    [109, 0, 0, 1],
    [132, 0, 0, 0.86],
    [152, 35, 0, 0.72],
    [137, 28, 0, 0.9],
    [119, 11, 0, 1.08],
  ]);
  for (let k = W; k < pixels.length - W; k++)
    if (
      pixels[k] &&
      (!pixels[k - 1] || !pixels[k + 1] || !pixels[k - W] || !pixels[k + W])
    )
      pixels[k] = rgb(6, 53, 99);
  for (let p = 2 * W; p < pixels.length - W; p++) {
    if (pixels[p] && pixels[p - W] && !pixels[p - 2 * W])
      pixels[p] = rgb(108, 216, 237);
  }
  ctx.putImageData(frame, 0, 0);
  const scale = (full ? 1 : 0.81) * (1 + 0.09 * pose.depth);
  c.save();
  c.imageSmoothingEnabled = false;
  c.drawImage(
    surface,
    pose.x - (W * scale) / 2,
    (full ? 344 : 115) + pose.lift * (full ? 2 : 1) - (H * scale) / 2,
    W * scale,
    H * scale,
  );
  c.restore();
}
