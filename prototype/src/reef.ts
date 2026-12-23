import * as T from "three";
import {
  Surface,
  random,
  PI,
  sin,
  cos,
  TAU,
  blend,
  type P,
  max,
  abs,
} from "./geometry";
import { skin } from "./material";
import { shared } from "./light";
const floor = (x: number, z: number) =>
  -4.84 +
  0.079 * z +
  0.077 * sin(x * 1.51 + z) +
  0.091 * cos(x * 0.8 + z * 2.5) +
  0.006 * x * x;

export function reef(scene: T.Scene) {
  const g = new Surface(),
    rng = random(5423),
    rnd = (n = 1) => rng() * n;
  g.grid(82, 52, (u, v) => {
    const x = u * 37 - 18,
      z = v * 23 - 16;
    return [[x, floor(x, z), z], 0, 7];
  });
  function rock(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    c: number,
  ) {
    const seed = rnd(10);
    g.grid(10, 6, (u, v) => {
      const a = u * TAU,
        s =
          (0.97 -
            0.41 * v +
            0.095 * cos(a * 3 + seed) +
            0.06 * sin(a * 5 + seed + v * 8)) *
          (v === 1 ? 0.001 : 1);
      return [
        [
          x + cos(a) * s * w,
          y + h * (Math.min(v * 1.15, 0.99) + 0.089 * cos(a * 2 + seed) * v),
          z + sin(a) * s * w * 0.68,
        ],
        blend(c, 0x33a691, v > 0.77 ? 0.45 + rnd(0.29) : rnd(0.11)),
      ];
    });
  }
  function sprig(
    x: number,
    y: number,
    z: number,
    size: number,
    c: number,
    tip: number,
  ) {
    function branch(p: P, len: number, angle: number, depth: number) {
      const q: P = [
        p[0] + len * sin(angle),
        p[1] + len * cos(angle),
        p[2] + len * (rnd() - 0.5),
      ];
      const col = blend(c, tip, 1 - depth / 4);
      g.tube(p, q, len * 0.196, len * 0.136, col, blend(col, tip, 0.28), 5);
      if (depth > 0) {
        branch(
          q,
          len * (0.68 + rnd(0.16)),
          angle * 0.57 + 0.37 + rnd(0.62),
          depth - 1,
        );
        branch(
          q,
          len * (0.66 + rnd(0.19)),
          angle * 0.52 - 0.36 - rnd(0.67),
          depth - 1,
        );
        if (depth === 3) branch(q, len * 0.82, angle * 0.6, depth - 1);
      } else g.oval(q, [len * 0.15, len * 0.19, len * 0.15], tip, 4);
    }
    for (let k = -1; k <= 1; k++)
      branch([x, y, z], size * (0.224 + rnd(0.14)), k * 0.94, 3);
  }
  function kelp(x: number, y: number, z: number, h: number) {
    for (let i = 0; i < 7; i++) {
      const a = rnd(TAU),
        l = h * (0.54 + rnd(0.53)),
        s = 0.08 + rnd(0.09);
      const col = [0x46cd99, 0x32ada6, 0xc1e84f, 0x5fd58d][i % 4];
      g.grid(2, 13, (u, v) => {
        const w = s * (u - 0.5) * 2 * (0.1 + sin(v * PI) ** 0.62);
        const side = 0.32 * sin(v * 7 + a) * v + v * (i - 3) * 0.29;
        return [
          [
            x + side + w * cos(a),
            y + v * l,
            z + w * sin(a) + 0.34 * v * sin(a),
          ],
          blend(0x075268, col, v * (u === 0.5 ? 1 : 0.68)),
          0,
          v * v * 0.33,
        ];
      });
    }
  }
  function tubes(x: number, y: number, z: number, h: number) {
    for (let i = 0; i < 9; i++) {
      const a = i * 2.4,
        dx = cos(a) * 0.33,
        dz = sin(a) * 0.27,
        l = (0.45 + rnd(0.61)) * h,
        w = 0.07 + rnd(0.1);
      const p: P = [x + dx, y + l, z + dz];
      g.tube(
        [x + dx * 0.52, y, z + dz * 0.52],
        p,
        w * 0.52,
        w,
        0x8c255e,
        0xff9844,
        9,
      );
      g.oval(p, [w * 1.11, 0.06, w * 1.11], 0xffce64, 10);
      g.oval(
        [p[0], p[1] + 0.049, p[2]],
        [w * 0.76, 0.022, w * 0.76],
        0x932950,
        9,
      );
    }
  }
  function plates(x: number, y: number, z: number, h: number) {
    const hue = rnd() > 0.45 ? 0xec664d : 0x9866ee;
    for (let i = 0; i < 7; i++) {
      const r = h * (0.58 + rnd(0.52)),
        w = h * rnd(0.54),
        a = i * 2.4;
      g.grid(16, 4, (u, v) => {
        const t = u * TAU,
          s = r * v * (1 + 0.09 * cos(5 * t + a));
        return [
          [
            x + cos(t) * s + w * cos(a),
            y + i * 0.12 * h + 0.17 * s + 0.068 * cos(t * 3 + a) * v,
            z + sin(t) * s * 0.83 + w * sin(a),
          ],
          v === 1 ? 0xffc681 : blend(0x762673, hue, v * 0.95),
        ];
      });
    }
  }
  for (const d of [-1, 1]) {
    for (let i = 0; i < 37; i++) {
      const x = d * (1.5 + rnd(16)),
        z = -8 - rnd(8),
        h = rnd(5.7) + 0.35 * abs(x);
      rock(x, -8, z, 1.2 + rnd(1.8), h, 0x06305b);
    }
    for (let i = 0; i < 25; i++) {
      const x = d * (1.68 + rnd(10)),
        z = -3 - rnd(5),
        h = rnd(2.6) + 0.26 * abs(x);
      rock(x, -6.2, z, 0.7 + rnd(1.8), h, 0x093862);
      if (i % 3 === 0) kelp(x, h - 6.45, z, 1.4 + rnd(1.7));
    }
    for (let i = 0; i < 27; i++) {
      const z = -2 + rnd(6.9),
        x = d * (3.65 + rnd(5.2) - z * 0.46),
        y = floor(x, z),
        h = 0.31 + rnd(0.86) + max(0, abs(x) - 4) * 0.37;
      rock(
        x,
        y - 0.5,
        z,
        0.5 + rnd(1.2),
        h + 0.5,
        rng() < 0.5 ? 0x153963 : 0x162c50,
      );
      if (i % 5 === 0) kelp(x, y + h - 0.23, z, 0.8 + rnd(1.8));
      if (i % 5 === 1) plates(x, y + h - 0.17, z, 0.45 + rnd(0.51));
    }
    for (let j = 0; j < 4; j++) {
      const x = d * (4.5 + j * 0.82),
        z = 2 - j * 0.48,
        y = floor(x, z) + 0.27 + j * 0.52;
      sprig(
        x,
        y,
        z,
        1.5 + rnd(0.79),
        j % 2 ? 0xb63376 : 0xec2734,
        j % 2 ? 0xff96e6 : 0xff8762,
      );
    }
    tubes(d * 3.67, -4.32, 2.46, 1.24);
    sprig(d * 2.84, -4.48, 3.1, 1.16, 0xc83445, 0xffba7b);
    kelp(d * 5.72, -4.18, 4.42, 3.51);
  }
  for (const d of [-1, 1]) {
    for (let j = 0; j < 6; j++) {
      const z = -6 + j * 1.41,
        x = (1.67 + 0.34 * j) * d,
        y = floor(x, z);
      rock(x, y - 0.2, z, 0.58, 0.76, 0x143558);
      if (j % 2) kelp(x, y + 0.22, z, 1.49);
      else sprig(x, y + 0.34, z, 0.81, 0xb22e52, 0xffb668);
    }
    for (let i = 0; i < 12; i++)
      rock(
        d * (0.2 + i * 0.38),
        -6.8,
        -12 + rnd(1.8),
        1.25,
        1.12 + rnd(1.42),
        0x103d57,
      );
  }
  for (let i = 0; i < 94; i++) {
    const x = rnd(11) - 5.5,
      z = rnd(10) - 6,
      r = 0.018 + rnd(0.134);
    g.oval(
      [x, floor(x, z), z],
      [r, r * 0.63, r * 0.76],
      rng() < 0.6 ? 0x488a98 : 0xf4dab8,
      6,
    );
  }
  // Far shoals, with visibility fading into the blue.
  for (let i = 0; i < 110; i++) {
    const d = i % 2 ? 1 : -1,
      x = d * (2 + rnd(13)),
      y = -0.6 + sin(x * 0.59) * 1.14 + (rng() - 0.5) * 2.15 + 1.3 * d,
      z = -8 - rnd(6),
      r = 0.09 + rnd(0.21);
    g.oval([x, y, z], [r, r * 0.38, r * 0.25], 0x083655, 5, 0, 0.72);
    g.grid(1, 1, (u, v) => [
      [x + (u + 0.87) * r * d, y + (v - 0.5) * r * (0.24 + 0.65 * u), z],
      0x083655,
      0,
      0.72,
    ]);
  }
  scene.add(new T.Mesh(g.finish(), skin()));
  const points = new T.BufferGeometry(),
    p = [];
  for (let i = 0; i < 960; i++)
    p.push(rnd(25) - 12.5, rnd(12) - 6, rnd(15) - 9);
  points.setAttribute("position", new T.Float32BufferAttribute(p, 3));
  scene.add(
    new T.Points(
      points,
      new T.ShaderMaterial({
        uniforms: shared,
        transparent: true,
        depthWrite: false,
        blending: T.AdditiveBlending,
        vertexShader: `uniform float clock;varying float a;void main(){
 vec3 p=position;p.y=mod(p.y+6.+clock*(.046+.16*fract(p.x*7.)),12.)-6.;p.x+=.3*sin(clock*.55+p.y+position.z);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 a=.18+.13*sin(clock*1.7+p.x*11.);gl_PointSize=1.+step(4.3,p.z);
 }`,
        fragmentShader: `varying float a;void main(){gl_FragColor=vec4(.77,1.,.95,a);}`,
      }),
    ),
  );
}
