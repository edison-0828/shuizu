import * as T from "three";
import {
  Blocks,
  mesh,
  shadow,
  mint,
  teal,
  gold,
  cream,
  navy,
} from "../hall/solids";
import { sin, cos, TAU } from "../geometry";
import { X, Z } from "../tanks/geometry";
import type { Item } from "./grid";
function foliage(g: Blocks, k: number) {
  const r = k === 2 ? 0.29 : 0.25,
    pot = [cream, 0x708de1, 0x2aa6a0][k];
  g.tube([0, 0.04, 0], [0, 0.48, 0], 0.19, r, pot, pot, 10);
  g.drum(0, 0.49, 0, r + 0.028, 0.08, gold, 3, 10);
  g.drum(0, 0.105, 0, 0.216, 0.065, navy, 0, 10);
  g.drum(0, 0.54, 0, r, 0.022, 0x573048, 0, 10);
  for (let i = 0; i < 16; i++) {
    const a = i * 2.4,
      high = (k === 0 ? 1.29 : k === 1 ? 0.58 : 0.71) * (1 - i / 31),
      l = 0.15 + i * 0.025;
    g.grid(2, 9, (u, v) => {
      const w = (u - 0.5) * (0.18 + 0.1 * (k === 2 ? 1 : 0)) * sin(v * Math.PI),
        d = l * v;
      return [
        [
          cos(a) * d - sin(a) * w,
          0.51 + high * sin(v * 2.38) + Math.abs(w) * 0.56,
          sin(a) * d + cos(a) * w,
        ],
        u === 0.5 ? 0xb1e96a : i % 2 ? 0x42ca76 : 0x128269,
        0,
        0.034 * v * v,
      ];
    });
    if (k === 1 && i < 8) {
      const x = 0.245 * cos(a),
        z = 0.245 * sin(a),
        y = 1.15 + 0.09 * cos(2 * a);
      for (let j = 0; j < 6; j++)
        g.oval(
          [x + 0.083 * cos(j), y + 0.04 * sin(2 * j), z + 0.083 * sin(j)],
          [0.092, 0.096, 0.092],
          j % 2 ? 0xffa3c8 : 0xcf75bc,
          5,
        );
      g.oval([x, y + 0.09, z], [0.065, 0.06, 0.066], 0xffdb8f, 6);
    }
  }
}
function bench(g: Blocks, k: number) {
  const trim = [navy, 0x2b3969, 0x137369][k - 3],
    cushion = [0xdb8248, 0x41b6cc, 0xffdeb1][k - 3];
  for (const s of [-1, 1]) {
    g.box(0.91 * s, 0.55, -0.24, 0.105, 1.08, 0.11, trim);
    g.box(0.91 * s, 0.3, 0.23, 0.105, 0.58, 0.11, trim);
    g.box(0.91 * s, 0.69, 0, 0.14, 0.095, 0.69, gold, 3);
    g.drum(0.91 * s, 1.12, -0.24, 0.084, 0.12, gold, 3, 8);
  }
  g.box(0, 0.41, 0, 1.88, 0.13, 0.55, trim);
  for (let i = 0; i < 4; i++) {
    g.box(
      0,
      0.524,
      (i - 1.5) * 0.154,
      1.87,
      0.123,
      0.145,
      k === 3 && i % 2 ? 0xffb768 : cushion,
    );
    g.box(
      0,
      0.68 + i * 0.128,
      -0.268,
      1.88,
      0.119,
      0.11,
      i === 3 ? gold : cushion,
    );
  }
  if (k === 4)
    for (const s of [-1, 1]) {
      g.box(0.43 * s, 0.846, -0.18, 0.82, 0.42, 0.14, 0x24688b);
      for (let j = -1; j <= 1; j++)
        g.box(0.43 * s + j * 0.21, 0.86, -0.098, 0.044, 0.044, 0.04, cream);
    }
  if (k === 5)
    for (let j = -4; j <= 4; j++)
      g.box(0.18 * j, 0.89, -0.195, 0.077, 0.39, 0.08, teal);
}
function lantern(g: Blocks, k: number) {
  const h = k === 7 ? 1.62 : 1.93,
    c = [0xffd882, 0xd8adff, 0x84faff][k - 6];
  g.drum(0, 0.11, 0, 0.255, 0.22, navy, 0, 8);
  g.drum(0, 0.236, 0, 0.21, 0.065, gold, 3, 8);
  g.drum(0, h / 2, 0, 0.063, h, teal, 0, 8);
  g.drum(0, h - 0.3, 0, 0.18, 0.077, gold, 3, 8);
  if (k === 7) {
    g.oval([0, h + 0.12, 0], [0.37, 0.28, 0.37], c, 12, 1);
    g.drum(0, h + 0.01, 0, 0.394, 0.064, 0xf99bcc, 1, 12);
    for (let i = 0; i < 8; i++)
      g.grid(1, 9, (u, v) => [
        [
          0.25 * cos((i * TAU) / 8) + 0.064 * sin(v * 5 + i) + u * 0.035,
          h - v * (0.49 + 0.1 * cos(i)),
          0.25 * sin((i * TAU) / 8),
        ],
        v < 0.65 ? c : mint,
        1,
        0.046 * v,
      ]);
  } else if (k === 8) {
    g.tube([0, h - 0.26, 0], [0, h + 0.14, 0], 0.055, 0.295, 0x5b94ff, c, 5, 1);
    g.tube([0, h + 0.14, 0], [0, h + 0.54, 0], 0.295, 0.008, c, cream, 5, 1);
    g.drum(0, h + 0.13, 0, 0.32, 0.047, gold, 3, 5);
  } else {
    g.drum(0, h, 0, 0.214, 0.52, c, 1, 8);
    g.tube([0, h + 0.26, 0], [0, h + 0.46, 0], 0.33, 0.058, navy, gold, 8, 3);
    for (const x of [-0.16, 0.16])
      for (const z of [-0.16, 0.16])
        g.box(x, h, z, 0.037, 0.56, 0.037, gold, 3);
  }
  const lamp = new T.Mesh(
    new T.PlaneGeometry(),
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      uniforms: { tint: { value: new T.Color(c) } },
      vertexShader: `varying vec2 p;void main(){p=uv-.5;gl_Position=projectionMatrix*(modelViewMatrix*vec4(0.,0.,0.,1.)+vec4(p*3.,0.,0.));}`,
      fragmentShader: `varying vec2 p;uniform vec3 tint;void main(){gl_FragColor=vec4(tint,.67*exp(-dot(p,p)*19.));}`,
    }),
  );
  lamp.position.y = h;
  lamp.renderOrder = 6;
  return lamp;
}
// Share each item's geometry, glow and contact shadow across all copies.
export function furnishings(root: T.Group) {
  const models = Array.from({ length: 9 }, (_, k) => {
    const g = new Blocks(),
      node = new T.Group(),
      wide = k >= 3 && k <= 5;
    if (k < 3) foliage(g, k);
    else if (wide) bench(g, k);
    else node.add(lantern(g, k));
    node.add(mesh(g), shadow(0, 0, wide ? 3 : 1.55, 1.37));
    return node;
  });
  let list: T.Group[] = [];
  return (items: Item[]) => {
    while (list.length > items.length) list.pop()!.removeFromParent();
    items.forEach((a, i) => {
      if (list[i]?.userData.kind !== a.kind) {
        list[i]?.removeFromParent();
        list[i] = models[a.kind].clone();
        list[i].userData.kind = a.kind;
        root.add(list[i]);
      }
      list[i].position.set(X(a.col), 0, Z(a.row));
      list[i].rotation.y = ((a.turn ?? 0) * Math.PI) / 2;
    });
  };
}
