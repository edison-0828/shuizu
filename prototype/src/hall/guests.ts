import * as T from "three";
import { Blocks, navy, cream, shadow, solid } from "./solids";
import { sin, cos, PI, mix } from "../geometry";
const coats = [
  0xf05545, 0x53d9ca, 0xffae35, 0xf788ad, 0x6d91ff, 0xfff3d9, 0x9354b5,
];
const hair = [0x39233a, 0x643a31, 0xf8af52, 0x202138, 0xaa5031];
function person(i: number) {
  const g = new Blocks(),
    c = coats[i % 7],
    skin = [0xffc397, 0xffdaae, 0xbe7452, 0xffb581][i % 4],
    h = hair[i % 5],
    pants = i % 2 ? navy : 0x465c81,
    ink = 0x19152c;
  const box = g.box.bind(g);
  box(0, 0.727, 0, 0.44, 0.517, 0.32, c);
  box(0, 0.98, 0, 0.24, 0.115, 0.24, skin);
  box(0, 0.58, 0, 0.46, 0.059, 0.335, i % 2 ? cream : navy);
  if (i % 3 === 0) box(0, 0.532, 0, 0.52, 0.164, 0.398, c);
  box(0, 1.267, 0, 0.562, 0.523, 0.498, skin);
  box(0, 1.52, -0.026, 0.62, 0.183, 0.571, h);
  box(0, 1.307, -0.197, 0.59, 0.36, 0.22, h);
  for (const s of [-1, 1]) {
    box(s * 0.119, 1.235, 0.255, 0.059, 0.093, 0.028, ink);
    box(s * 0.13, 1.26, 0.274, 0.022, 0.026, 0.012, cream);
    box(s * 0.178, 1.158, 0.252, 0.088, 0.039, 0.011, 0xf48872);
    box(s * 0.287, 1.35, 0, 0.067, 0.225, 0.45, h);
    box(s * 0.284, 1.206, -0.025, 0.076, 0.12, 0.116, skin);
    const leg = s === 1 ? 4 : 5,
      arm = s === 1 ? 6 : 7;
    box(s * 0.124, 0.308, 0, 0.175, 0.428, 0.212, pants, leg);
    box(
      s * 0.124,
      0.094,
      0.039,
      0.199,
      0.161,
      0.309,
      i % 2 ? 0x6e3440 : ink,
      leg,
    );
    box(s * 0.124, 0.042, 0.039, 0.204, 0.069, 0.315, cream, leg);
    box(s * 0.289, 0.848, 0, 0.147, 0.212, 0.257, c, arm);
    box(s * 0.286, 0.666, 0.024, 0.139, 0.203, 0.171, skin, arm);
    box(s * 0.154, 0.832, 0.172, 0.052, 0.267, 0.031, navy);
  }
  box(0, 0.765, -0.207, 0.361, 0.383, 0.183, navy);
  box(0, 0.721, -0.304, 0.302, 0.18, 0.037, coats[(i + 2) % 7]);
  box(0, 0.82, -0.332, 0.086, 0.056, 0.025, cream);
  for (let j = 0; j < 4; j++)
    box(
      0.077 * j - 0.172,
      1.444 - (j % 2) * 0.04,
      0.24,
      0.094,
      0.152,
      0.069,
      h,
    );
  if (i % 3 === 0) {
    box(0, 1.601, 0, 0.661, 0.162, 0.602, coats[(i + 2) % 7]);
    box(0, 1.544, 0.295, 0.633, 0.064, 0.298, cream);
    box(0, 1.705, 0, 0.113, 0.052, 0.117, cream);
  } else if (i % 3 === 1) {
    box(0, 1.32, -0.331, 0.26, 0.28, 0.226, c);
    box(0, 1.12, -0.422, 0.28, 0.431, 0.21, h);
  } else {
    box(0.161, 1.62, 0, 0.239, 0.111, 0.398, h);
  }
  box(0, 0.67, 0.232, 0.29, 0.156, 0.125, ink, 8);
  box(0, 0.67, 0.31, 0.122, 0.114, 0.059, 0x92e5eb, 8);
  const mat = solid.clone();
  mat.uniforms = { ...solid.uniforms, motion: { value: new T.Vector3() } };
  mat.vertexShader =
    "uniform vec3 motion;\n" +
    solid.vertexShader.replace(
      "vec3 N=",
      `
 float swing=motion.x,raise=motion.y;
 if(detail.x>=4.&&detail.x<8.){
 bool arm=detail.x>=6.;
 float s=mod(detail.x,2.)>.5?-1.:1.;
 float a=arm?mix(s*swing*.71,-1.91,raise):-s*swing;
 float pivot=arm?.93:.51;
 p.yz=mat2(cos(a),sin(a),-sin(a),cos(a))*(p.yz-vec2(pivot,0.))+vec2(pivot,0.);
 if(arm)p.x*=1.-raise*.38;
 else p.y+=.08*abs(swing);
 }
 if(detail.x==8.)p.yz+=raise*vec2(.446,.177);
 if(p.y>.99&&detail.x<4.)p.y+=motion.z*p.z;
 vec3 N=`,
    );
  const figure = new T.Mesh(g.finish(), mat);
  figure.scale.setScalar(i % 5 === 2 ? 0.69 : 0.9 + 0.048 * (i % 4));
  return figure;
}
// Each span eases the first and last metre, with a smooth change of facing at the exhibit.
const paths = [
  [
    [-3, -1.35, PI],
    [3.14, -1.29, PI],
    [3.32, 2.4, PI / 2],
    [2.5, 5.95, PI],
    [-3.04, 4.2, -PI / 2],
    [-3.04, 1, -PI / 2],
  ],
  [
    [-1.9, 3.91, -PI / 2],
    [1.89, 4.33, PI / 2],
    [2.25, 0.43, PI],
    [0.55, -0.21, PI],
    [-2.07, 0.12, -PI / 2],
  ],
  [
    [-8.4, -0.55, 0],
    [-5.8, -0.54, 0],
    [-3.96, -0.75, PI],
    [-4.07, 4.34, -PI / 2],
    [-7.67, 4.55, PI],
    [-10.17, 3.83, PI],
    [-10.18, -0.48, PI / 2],
  ],
  [
    [8.4, -0.52, 0],
    [5.87, -0.65, 0],
    [4.2, -1.39, PI],
    [4.21, 3.98, PI / 2],
    [6.44, 4.64, PI],
    [9.28, 3.83, PI],
    [9.24, -0.52, -PI / 2],
  ],
];
function ease(x: number) {
  x = Math.max(0, Math.min(1, x));
  return x * x * (3 - 2 * x);
}
const turn = (a: number, b: number, f: number) =>
  a + Math.atan2(sin(b - a), cos(b - a)) * f;
export function guests(world: T.Group) {
  const people = Array.from({ length: 19 }, (_, i) => {
    const path = paths[i % 4],
      model = person(i),
      foot = shadow(0, 0, 1.55, 1.04);
    world.add(model, foot);
    const sections = path.map(([x, z, face], j) => {
      const [u, v, next] = path[(j + 1) % path.length],
        len = Math.hypot(u - x, v - z),
        walk = len / (1.02 + (i % 4) * 0.074) + 0.55;
      return {
        x,
        z,
        u,
        v,
        face,
        next,
        len,
        walk,
        span: walk + 1.85 + ((i + j) % 2),
      };
    });
    const duration = sections.reduce((t, s) => t + s.span, 0);
    return (t: number) => {
      let local =
        (t + duration * (Math.floor(i / 4) / 5 + 0.037 * (i % 4))) % duration;
      for (const s of sections) {
        if (local > s.span) {
          local -= s.span;
          continue;
        }
        const { x, z, u, v, face, next, len, walk } = s;
        const a = Math.min(local, walk),
          ramp = 0.55;
        const d =
          (a < ramp
            ? (0.5 * a * a) / ramp
            : a > walk - ramp
              ? walk - ramp - (0.5 * (walk - a) ** 2) / ramp
              : a - 0.5 * ramp) /
          (walk - ramp);
        const speed = Math.min(1, a / ramp, (walk - a) / ramp),
          heading = Math.atan2(u - x, v - z);
        const stride = d * len * 8.46,
          photo =
            i % 3 === 1
              ? 0
              : ease((local - walk - 0.15) * 2.6) *
                ease((s.span - local) * 2.6);
        model.position.set(
          mix(x, u, d),
          0.014 + 0.043 * speed * sin(stride) ** 2 + 0.008 * sin(t * 3 + i),
          mix(z, v, d),
        );
        foot.position.set(model.position.x, 0.014, model.position.z);
        model.rotation.y = turn(
          turn(face, heading, ease(local * 1.68)),
          next,
          ease((local - walk + 0.51) * 1.7),
        );
        model.rotation.z = 0.036 * speed * cos(stride);
        model.material.uniforms.motion.value.set(
          0.61 * speed * sin(stride),
          photo,
          0.22 * (1 - speed) + 0.045 * sin(t * 2 + i),
        );
        break;
      }
    };
  });
  return {
    count: people.length,
    update(t: number) {
      people.forEach((step) => step(t));
    },
  };
}
