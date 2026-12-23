import * as T from "three";
import { Blocks, navy, teal, cream, gold, mint, mesh, shadow } from "./solids";
import { sin, cos, TAU, random } from "../geometry";

export function interior(world: T.Group, g: Blocks) {
  const rand = random(331);
  const base = new Blocks();
  base.box(0, -0.39, 0, 23.1, 0.76, 16.1, navy);
  base.box(0, -0.17, 0, 23.18, 0.09, 16.18, gold, 3);
  const plinth = mesh(base);
  plinth.layers.set(1);
  world.parent!.add(plinth);
  function palm(x: number, z: number, r: number) {
    world.add(shadow(x, z, r * 3.8, r * 3.6));
    g.drum(x, 0.36, z, r, 0.72, cream, 0, 10);
    g.drum(x, 0.69, z, r + 0.045, 0.13, gold, 3, 10);
    g.drum(x, 0.77, z, r * 0.85, 0.05, navy, 0, 10);
    g.drum(x, 0.15, z, r + 0.02, 0.16, teal, 0, 10);
    for (let i = 0; i < 24; i++) {
      const a = i * 2.4,
        l = r * (0.69 + rand() * 1.31),
        h = r * (1.1 + rand() * 1.84);
      g.grid(2, 10, (u, v) => {
        const w = (u - 0.5) * r * 0.73 * sin(v * 3.14);
        return [
          [
            x + l * v * cos(a) - w * sin(a),
            0.78 + h * sin(v * 2.09) + 0.06 * (u === 0.5 ? 1 : 0),
            z + l * v * sin(a) + w * cos(a),
          ],
          u === 0 ? 0x0a675b : i % 2 ? 0x35b779 : 0x93d96f,
          0,
          0.041 * v,
        ];
      });
    }
  }
  function lamp(x: number, z: number, h: number) {
    g.drum(x, 0.12, z, 0.3, 0.24, navy, 0, 8);
    g.drum(x, h / 2, z, 0.082, h, gold, 3, 8);
    for (const j of [-1, 1])
      g.drum(x, h + 0.29 * j, z, 0.26, 0.095, navy, 0, 8);
    g.drum(x, h, z, 0.215, 0.53, 0xffdf93, 1, 8);
    g.oval([x, h + 0.38, z], [0.13, 0.14, 0.13], gold, 8, 3);
    for (let i = 0; i < 4; i++)
      g.box(
        x + 0.16 * cos(i * 1.57 + 0.78),
        h,
        z + 0.16 * sin(i * 1.57 + 0.78),
        0.033,
        0.54,
        0.033,
        gold,
        3,
      );
    const mat = new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      vertexShader: `varying vec2 p;void main(){p=uv-.5;gl_Position=projectionMatrix*(modelViewMatrix*vec4(0.,0.,0.,1.)+vec4(p*3.6,0.,0.));}`,
      fragmentShader: `varying vec2 p;void main(){gl_FragColor=vec4(1.,.52,.14,.48*exp(-dot(p,p)*21.));}`,
    });
    const halo = new T.Mesh(new T.PlaneGeometry(), mat);
    halo.position.set(x, h, z);
    halo.renderOrder = 6;
    world.add(halo);
  }
  for (const s of [-1, 1]) {
    for (let j = -3; j < 4; j++) {
      const z = j * 2.3;
      g.box(11.26 * s, 0.3, z, 0.32, 0.6, 2.3, teal);
      g.box(11.26 * s, 0.62, z, 0.42, 0.08, 2.3, gold, 3);
      g.box(11.26 * s, 0.51, z, 0.45, 0.044, 1.7, mint, 1);
    }
    for (const z of [-6.7, -3.22]) {
      g.box(8.07 * s, 3.17, z, 0.87, 6.34, 0.84, navy);
      for (const t of [-1, 1]) {
        g.box(8.07 * s, 3.17, z + 0.43 * t, 0.46, 5.78, 0.04, teal);
        g.box(8.07 * s, 3.17, z + 0.47 * t, 0.11, 5.63, 0.05, 0xffdf91, 1);
        g.box(8.07 * s + 0.43 * t, 3.17, z, 0.06, 5.9, 0.42, gold, 3);
      }
      for (const y of [0.22, 0.57, 5.98, 6.25])
        g.box(8.07 * s, y, z, 1.09, 0.15, 1.1, gold, 3);
      g.drum(8.07 * s, 6.42, z, 0.49, 0.18, navy, 0, 8);
      g.oval([8.07 * s, 6.55, z], [0.28, 0.29, 0.28], cream, 10, 1);
    }
    palm(9.55 * s, -2.7, 0.73);
    palm(8.36 * s, -1.91, 0.51);
    palm(s * 9.82, 5.35, 0.77);
    palm(s * 10.62, 0.26, 0.39);
    lamp(4.7 * s, 5.7, 2.24);
    lamp(s * 10.48, -0.84, 2.55);
    palm(7.94 * s, 5.85, 0.48);
    const x = s * 6.32;
    world.add(shadow(x, 5.79, 4, 2));
    for (let i = 0; i < 4; i++)
      g.box(
        x,
        0.54,
        5.46 + i * 0.18,
        2.46,
        0.115,
        0.155,
        i % 2 ? 0xde8645 : 0xffb662,
      );
    for (let i = 0; i < 3; i++)
      g.box(x, 0.76 + i * 0.18, 6.09, 2.46, 0.14, 0.11, 0xe79954);
    for (let j of [-1, 1]) {
      g.box(x + j, 0.59, 6, 0.12, 1.18, 0.13, navy);
      g.box(x + j, 0.26, 5.52, 0.13, 0.52, 0.14, navy);
      g.box(x + j, 0.67, 5.75, 0.12, 0.12, 0.76, gold, 3);
    }
  }
  // Back cornice and alternating brass ribs.
  const wall = new Blocks();
  wall.box(0, 3.02, -7.64, 22.75, 6.04, 0.34, navy);
  for (let i = -11; i <= 11; i++) {
    wall.box(i, 3.1, -7.46, 0.87, 6.12, 0.1, teal);
    wall.box(i, 6.34, -7.63, 0.86, 0.36, 0.5, 0x266486);
    wall.box(i, 6.32, -7.35, 0.43, 0.09, 0.09, mint, 1);
  }
  wall.box(0, 6.57, -7.63, 23, 0.12, 0.57, gold, 3);
  const rear = mesh(wall);
  world.add(mesh(g), rear);
  return rear;
}
