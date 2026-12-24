import type { Ornament } from "../../../src/exhibits";
import type { Blocks } from "../hall/solids";
import { sin, cos, type P } from "../geometry";
type Basin = { x: number; z: number; w: number; d: number; focus: number };
const clamp = (n: number) => Math.min(1, Math.max(0, n));
function extent(b: Basin, d: Ornament) {
  const h = Math.min(0.95, d.size * 0.49, b.d * 0.68);
  const r = Math.max(0.26, h * 0.56);
  return { h, w: b.w - 2 * r, depth: b.d - 2 * r };
}
export function anchor(b: Basin, d: Ornament) {
  const { h, w, depth } = extent(b, d),
    u = d.x - 0.5;
  return {
    x: b.x + u * w,
    z:
      b.z +
      Math.max(-0.45, Math.min(0.45, (d.y - 0.71) * 2.6)) *
        depth *
        (b.focus === 5 ? Math.sqrt(Math.max(0, 1 - 4 * u * u)) : 1),
    h,
  };
}
export function drop(b: Basin, d: Ornament, x: number, z: number) {
  const { w, depth } = extent(b, d);
  let u = (x - b.x) / w,
    v = (z - b.z) / depth;
  if (b.focus === 5) {
    const r = Math.max(1, Math.hypot(u * 2, v / 0.45));
    u /= r;
    v /= r * Math.max(0.001, Math.sqrt(1 - 4 * u * u));
  }
  d.x = clamp(u + 0.5);
  d.y = 0.71 + Math.max(-0.45, Math.min(0.45, v)) / 2.6;
}
export function ornaments(g: Blocks, b: Basin, decor: Ornament[]) {
  for (const d of decor) {
    const { x, z, h } = anchor(b, d),
      k = d.kind;
    const at = (u: number, y: number, v: number): P => [
      x + h * u,
      0.856 + h * y,
      z + h * v,
    ];
    g.oval(at(0, 0, 0), [0.45 * h, 0.025, 0.32 * h], 0x266687, 8, 2);
    for (let i = 0; i < 8; i++) {
      const r = 0.044 + Math.abs(sin(i * 23)) * 0.041;
      g.oval(
        at(0.36 * cos(i * 2.4), 0.047, 0.26 * sin(i * 2.4)),
        [r * h, 0.043 * h, r * h],
        i % 2 ? 0x8abcc2 : 0xcde0b4,
        6,
        2,
      );
    }
    if (k % 3 === 2) {
      for (let i = 0; i < 4; i++) {
        const s = (i ? 0.18 : 0.36) * h;
        g.oval(
          at(
            i ? 0.275 * cos(i * 2) : 0,
            i ? 0.12 : 0.21,
            i ? 0.22 * sin(i * 2) : 0,
          ),
          [s, k === 2 ? s * 0.99 : s * 0.54, s * 0.79],
          (k === 2
            ? [0x436990, 0x365472, 0x598fa2, 0x618b98]
            : [0xcd9276, 0xf5b282, 0xffdfac, 0xb78268])[i],
          k === 2 ? 6 : 9,
          2,
        );
      }
      continue;
    }
    for (let i = -3; i <= 3; i++) {
      const a = i * 2.38,
        v = 1 - 0.11 * Math.abs(i),
        l = i * 0.12;
      if (k % 3 === 0) {
        const c = k === 0 ? 0xed3c5c : 0x9e55ed,
          tip = k === 0 ? 0xff9978 : 0xffa4fa;
        const p = at(l * 0.8, v * 0.62, 0.14 * sin(a)),
          top = at(l, v, 0.18 * sin(a));
        g.tube(at(0.09 * l, 0, 0), p, 0.069 * h, 0.042 * h, c, c, 5, 2);
        g.tube(p, top, 0.047 * h, 0.031 * h, c, tip, 5, 2);
        g.oval(top, [0.051 * h, 0.06 * h, 0.05 * h], 0xffdfae, 5, 2);
        const side = at(l * 1.13 + 0.09 * cos(a), v * 0.82, 0.26 * sin(a));
        g.tube(p, side, 0.039 * h, 0.024 * h, c, tip, 5, 2);
        g.oval(side, [0.035 * h, 0.049 * h, 0.035 * h], tip, 5, 2);
        const bud = at(l * 0.73 + 0.115 * cos(a), v * 0.61, -0.19 * sin(a));
        g.tube(
          at(l * 0.42, v * 0.34, 0.07 * sin(a)),
          bud,
          0.036 * h,
          0.019 * h,
          c,
          tip,
          5,
          2,
        );
        g.oval(bud, [0.029 * h, 0.046 * h, 0.029 * h], 0xffde9c, 5, 2);
      } else {
        g.grid(2, 10, (u, t) => {
          const leaf = (u - 0.5) * sin(t * Math.PI) * (k === 1 ? 0.22 : 0.125);
          return [
            at(
              l * t + leaf + 0.075 * sin(t * 7 + a),
              v * t,
              0.26 * sin(a) * t + leaf * cos(a),
            ),
            t > 0.73
              ? k === 1
                ? 0xaeef78
                : 0x62fcdc
              : u === 0.5
                ? 0x76d66e
                : k === 1
                  ? 0x20ad73
                  : 0x049999,
            2,
            t * t * 0.078,
          ];
        });
      }
    }
  }
}
