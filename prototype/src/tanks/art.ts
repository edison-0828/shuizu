import { Blocks, navy, cream, mint, gold } from "../hall/solids";
import { TAU, cos, sin, random } from "../geometry";
import type { shape } from "./geometry";
type Display = ReturnType<typeof shape>;
const ink = 0x101d3e,
  brass = 0xce8235;
export const gems = [0xffc071, 0x81dbff, 0x53ffcd, 0xffdd7a, 0xb6ffff];
// Emit the entire housing into a single opaque batch. Glass remains a separate pass.
export function casing(g: Blocks, b: Display) {
  const { x, z, w, d, h, asset: a } = b,
    l = a.level,
    round = a.spec === "cylinder",
    top = h + 0.72;
  const wall = [0x854427, 0x335979, 0x07525c, 0x171f4d, 0x5157af][l - 1];
  const trim = [0xe6964c, 0xbad8eb, 0xecd398, gold, 0xffe9af][l - 1];
  const light = round ? [0xf1acff, 0x64f7ff, 0xffd584][a.light] : gems[l - 1];
  function base(y: number, t: number, p: number, c: number, tag = 0) {
    if (round) g.drum(x, y, z, w / 2 + p, t, c, tag, 56);
    else g.box(x, y, z, w + p * 2, t, d + p * 2, c, tag);
  }
  function rim(y: number, t: number, p: number, c: number, tag = 0) {
    if (round) {
      const r = w / 2 + p;
      g.tube([x, y - t / 2, z], [x, y + t / 2, z], r, r, c, c, 56, tag);
      g.grid(56, 1, (u, v) => [
        [
          x + (r - 0.094 * v) * cos(u * TAU),
          y + t / 2,
          z + (r - 0.094 * v) * sin(u * TAU),
        ],
        c,
        tag,
      ]);
    } else
      for (const s of [-1, 1]) {
        g.box(x, y, z + s * (d / 2 + p - 0.047), w + p * 2, t, 0.094, c, tag);
        g.box(
          x + s * (w / 2 + p - 0.047),
          y,
          z,
          0.094,
          t,
          d + 2 * p - 0.18,
          c,
          tag,
        );
      }
  }
  function gem(px: number, y: number, pz: number, r: number, c: number) {
    g.tube([px, y - r, pz], [px, y, pz], 0.001, r * 0.71, c, light, 5, 3);
    g.tube(
      [px, y, pz],
      [px, y + r, pz],
      r * 0.71,
      0.001,
      light,
      0xffffff,
      5,
      3,
    );
  }
  base(0.065, 0.13, 0.108, l === 1 ? 0x462637 : ink);
  base(0.16, 0.071, 0.08, trim, 3);
  base(0.386, 0.39, l === 4 ? -0.094 : 0.018, wall);
  base(0.61, 0.1, 0.082, l === 1 ? 0x522631 : ink);
  base(0.688, 0.061, 0.111, trim, 3);
  base(0.76, 0.083, 0.025, l === 1 ? 0xb46338 : light, l === 1 ? 0 : 9);
  base(
    0.823,
    0.063,
    -0.018,
    [0xc49163, 0x377799, 0x40b99c, 0x365092, 0x687acd][l - 1],
    2,
  );
  rim(top, 0.12, 0.067, wall);
  if (l === 1) {
    for (let j = 0; j < 3; j++)
      rim(0.266 + j * 0.123, 0.1, 0.036, [0xb06131, 0x994824, 0xcc733d][j]);
    rim(top + 0.087, 0.062, 0.085, trim);
  } else {
    rim(top - 0.074, 0.042, 0.055, light, 9);
    rim(top + 0.08, 0.05, 0.095, trim, 3);
    base(0.227, 0.048, 0.061, light, 9);
  }
  const count = round ? 16 : Math.ceil(w / 0.64);
  for (let j = 0; j < count; j++)
    for (const side of round ? [1] : [-1, 1]) {
      const angle = (j * TAU) / count,
        dx = round ? sin(angle) : 0,
        dz = round ? cos(angle) : side;
      const px =
          x + (round ? dx * (w / 2 + 0.04) : w * ((j + 0.5) / count - 0.5)),
        pz = z + dz * (d / 2 + 0.04);
      if (l === 1) {
        g.box(px, 0.385, pz, 0.045, 0.36, 0.045, 0x633823);
        for (const y of [0.265, 0.51])
          g.oval([px, y, pz], [0.036, 0.034, 0.036], trim, 6, 3);
        if (!round) g.box(px + 0.075, 0.36, pz, 0.16, 0.015, 0.02, 0x7d3a24);
      } else if (l === 2) {
        g.oval([px, 0.415, pz], [0.055, 0.054, 0.055], trim, 8, 3);
      } else if (l === 3) {
        for (let n = -1; n <= 1; n++)
          g.oval(
            [px + 0.083 * n, 0.398 - Math.abs(n) * 0.04, pz],
            [0.045, n ? 0.065 : 0.106, 0.045],
            n ? 0x49b98c : light,
            7,
            3,
          );
      } else {
        gem(px, 0.405, pz, 0.122, l === 4 ? brass : 0x7670ff);
        if (l === 5) {
          gem(px, top + 0.16, pz, j % 2 ? 0.11 : 0.19, 0x8785fd);
          if (!round) g.box(px, 0.273, pz, 0.24, 0.024, 0.033, light, 9);
        }
      }
    }
  if (l >= 3) {
    rim(top + 0.155, 0.057, 0.055, l === 3 ? 0x229681 : wall);
    rim(0.556, 0.031, 0.086, trim, 3);
    if (l === 3) rim(0.877, 0.055, -0.004, 0x80ffe2, 9);
  }
  if (l >= 4) {
    rim(top + 0.213, 0.063, 0.084, trim, 3);
    rim(top + 0.3, 0.037, 0.038, light, 9);
    rim(0.316, 0.041, 0.053, trim, 3);
    if (l === 5) rim(0.495, 0.034, 0.063, 0xffafff, 9);
  }
  for (let i = 0; i < 4; i++) {
    const sx = i % 2 ? 1 : -1,
      sz = i < 2 ? 1 : -1,
      f = round ? 0.707 : 1;
    const px = x + sx * (w / 2 - 0.018) * f,
      pz = z + sz * (d / 2 - 0.018) * f;
    if (l <= 3)
      g.box(
        px,
        0.72 + h / 2,
        pz,
        l === 1 ? 0.104 : 0.061,
        h,
        l === 1 ? 0.104 : 0.061,
        l === 1 ? 0x663428 : trim,
        3,
      );
    for (const end of [0, 1]) {
      const y = end ? top - 0.086 : 0.91;
      g.box(px, y, pz, 0.154, 0.207, 0.154, trim, 3);
      if (l >= 3) g.box(px, y, pz, 0.168, 0.069, 0.168, light, 9);
      if (l >= 4) {
        g.box(px, y, pz, 0.22, 0.083, 0.22, trim, 3);
        gem(px, y + (end ? -0.19 : 0.19), pz, l === 5 ? 0.235 : 0.147, wall);
      }
    }
    if (l === 5) gem(px, top + 0.34, pz, 0.235, 0xb789ff);
  }
  // Flecks sit just above the sand, with enough inset to clear curved glass.
  const rnd = random(175 + b.index);
  for (let i = 0; i < w * d * 13; i++) {
    const u = rnd() - 0.5,
      v = rnd() - 0.5;
    if (round && u * u + v * v > 0.24) continue;
    const s = 0.009 + 0.034 * rnd() ** 2;
    g.oval(
      [x + (w - 0.18) * u, 0.855, z + v * (d - 0.18)],
      [s * 1.24, s * 0.64, s],
      [0xffdfa1, 0x3f918f, 0xfff0ca, 0x86d9cc][i % 4],
      4,
      2,
    );
  }
  // Tier-specific sandy banks and living fronds along the rear.
  for (let j = 0; j < w * 5; j++) {
    const u = (j + 0.5) / Math.ceil(w * 5) - 0.5;
    const px = x + u * (w - 0.36),
      pz = z - d * 0.32 * (round ? Math.sqrt(1 - 4 * u * u) : 1);
    g.oval(
      [px, 0.85, pz],
      [0.153, 0.038 + 0.032 * (1 + sin(j * 4)), 0.139],
      j % 2 ? 0xaef2cc : 0x6fb5a8,
      6,
      2,
    );
    if (l >= 3)
      for (let k = 0; k < 3; k++) {
        const length = 0.15 + 0.25 * (1 + sin(j * 4 + k)) * (0.5 + Math.abs(u));
        g.grid(1, 5, (s, v) => [
          [
            px + (k - 1) * 0.086 * v + (s - 0.5) * 0.072 * sin(v * 3.14),
            0.85 + v * length,
            pz + 0.05 * k,
          ],
          v > 0.6 ? light : 0x17ac90,
          2,
          0.04 * v,
        ]);
      }
  }
}
