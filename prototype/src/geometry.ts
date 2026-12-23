import { BufferGeometry, Float32BufferAttribute, Vector3 } from "three";
export const { sin, cos, PI, pow, sqrt, abs, max, min } = Math,
  TAU = PI * 2;
export type P = [number, number, number];
export const mix = (a: number, b: number, k: number) => a + (b - a) * k;
export function blend(a: number, b: number, f: number) {
  return [16, 8, 0].reduce(
    (s, p) => s + (Math.round(mix((a >> p) & 255, (b >> p) & 255, f)) << p),
    0,
  );
}
export function random(seed: number) {
  return () =>
    (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
}
export function at(a: P, b: P, t: number): P {
  return [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];
}
// Shared indexed grids keep the reefs and all parts of each animal in a single draw.
export class Surface {
  private p: number[] = [];
  private rgb: number[] = [];
  private attr: number[] = [];
  private indices: number[] = [];
  grid(
    n: number,
    m: number,
    fn: (u: number, v: number) => [P, number, number?, number?],
  ) {
    const start = this.p.length / 3;
    for (let j = 0; j <= m; j++)
      for (let i = 0; i <= n; i++) {
        const [p, c, tag = 0, flex = 0] = fn(i / n, j / m);
        this.p.push(...p);
        this.rgb.push((c >> 16) / 255, ((c >> 8) & 255) / 255, (c & 255) / 255);
        this.attr.push(tag, flex);
        if (i && j) {
          let a = start + j * (n + 1) + i;
          this.indices.push(a - n - 2, a - n - 1, a, a - n - 2, a, a - 1);
        }
      }
  }
  oval(o: P, r: P, c: number, n = 12, tag = 0, flex = 0) {
    this.grid(n, Math.ceil(n * 0.55), (u, v) => {
      const h = (v - 0.5) * PI;
      return [
        [
          o[0] + r[0] * cos(h) * cos(u * TAU),
          o[1] + r[1] * sin(h),
          o[2] + r[2] * cos(h) * sin(u * TAU),
        ],
        c,
        tag,
        flex,
      ];
    });
  }
  tube(a: P, b: P, r: number, s: number, c: number, d = c, n = 7, tag = 0) {
    const axis = new Vector3(...b).sub(new Vector3(...a)).normalize();
    const x = new Vector3(0, 0, 1);
    if (abs(axis.z) > 0.9) x.set(0, 1, 0);
    x.cross(axis).normalize();
    const y = x.clone().cross(axis);
    this.grid(n, 1, (u, v) => {
      const p = at(a, b, v),
        q = x
          .clone()
          .multiplyScalar(cos(u * TAU))
          .addScaledVector(y, sin(u * TAU))
          .multiplyScalar(mix(r, s, v));
      return [[p[0] + q.x, p[1] + q.y, p[2] + q.z], v ? d : c, tag];
    });
  }
  finish() {
    const g = new BufferGeometry();
    for (const [key, data, n] of [
      ["position", this.p, 3],
      ["tint", this.rgb, 3],
      ["detail", this.attr, 2],
    ] as const)
      g.setAttribute(key, new Float32BufferAttribute(data, n));
    g.setIndex(this.indices);
    g.computeVertexNormals();
    return g;
  }
}
