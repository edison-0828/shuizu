import type { Business } from "../simulation/business";
import * as T from "three";
import { Blocks, navy, cream, shadow, solid } from "./solids";
import { sin, cos, PI, mix } from "../geometry";
const coats = [
  0xf05545, 0x53d9ca, 0xffae35, 0xf788ad, 0x6d91ff, 0xfff3d9, 0x9354b5,
];
const hair = [0x39233a, 0x643a31, 0xf8af52, 0x202138, 0xaa5031];
export function person(i: number) {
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
  mat.uniforms = { ...solid.uniforms, motion: { value: new T.Vector4() } };
  mat.vertexShader =
    "uniform vec4 motion;\n" +
    solid.vertexShader.replace(
      "vec3 N=",
      `
 float swing=motion.x,raise=motion.y;
 if(detail.x>=4.&&detail.x<8.){
 bool arm=detail.x>=6.;
 float s=mod(detail.x,2.)>.5?-1.:1.;
 float a=arm?mix(s*swing*.71,-1.91,max(0.,raise)):-s*swing;
 float pivot=arm?.93:.51;
 p.yz=mat2(cos(a),sin(a),-sin(a),cos(a))*(p.yz-vec2(pivot,0.))+vec2(pivot,0.);
 if(arm){p.x*=1.-max(0.,raise)*.38;if(s>0.&&raise<0.)p.z-=raise*.39;}
 else {
 p.y+=.08*abs(swing);
 p.z+=motion.w*min(.31,(.52-position.y)*1.33);
 p.y+=motion.w*.15*(1.-smoothstep(.08,.46,position.y));
 }
 }
 if(detail.x==8.)p.yz+=max(0.,raise)*vec2(.446,.177);
 if(p.y>.99&&detail.x<4.)p.y+=motion.z*p.z;
 vec3 N=`,
    );
  const figure = new T.Mesh(g.finish(), mat);
  figure.scale.setScalar(i % 5 === 2 ? 0.69 : 0.9 + 0.048 * (i % 4));
  return figure;
}

const smooth = (v: number) => {
  const n = Math.max(0, Math.min(1, v));
  return n * n * (3 - 2 * n);
};
function actor(i: number, world: T.Group) {
  const body = person(i),
    foot = shadow(0, 0, 1.35, 0.99);
  const flash = new T.Mesh(
    new T.OctahedronGeometry(0.16),
    new T.MeshBasicMaterial({ color: 0xfffce8 }),
  );
  body.add(flash);
  flash.position.set(0, 1.16, 0.51);
  world.add(body, foot);
  return { body, foot, flash };
}
export function guests(world: T.Group, sim: Business) {
  const pool = new Map<number, ReturnType<typeof actor>>();
  return {
    update(time: number) {
      const live = new Set(sim.state.people.map((v) => v.id));
      for (const [id, { body, foot, flash }] of pool)
        if (!live.has(id)) {
          world.remove(body, foot);
          body.geometry.dispose();
          body.material.dispose();
          flash.geometry.dispose();
          flash.material.dispose();
          pool.delete(id);
        }
      for (const v of sim.state.people) {
        if (!pool.has(v.id)) pool.set(v.id, actor(v.id, world));
        const { body, foot, flash } = pool.get(v.id)!;
        const t = v.age,
          rest =
            v.phase === "rest"
              ? smooth((t - 0.17) * 1.7) * smooth((4.2 - t) * 1.7)
              : 0;
        const photo =
          v.phase === "photo" ? smooth(t * 2.6) * smooth((1.5 - t) * 2.4) : 0;
        const reach = v.phase === "pay" ? Math.sin(Math.min(PI, t * 3.35)) : 0;
        const seat = v.target?.seat;
        const phase = (v.distance * 8.6) / body.scale.x;
        const x = mix(v.x + v.sideX, seat?.x ?? v.x, rest),
          z = mix(v.z + v.sideZ, seat?.z ?? v.z, rest);
        const lift =
          0.043 * v.pace * sin(phase) ** 2 + 0.009 * sin(time * 3 + v.id);
        body.position.set(
          x,
          0.018 + lift + rest * (0.56 - 0.51 * body.scale.x),
          z,
        );
        foot.position.set(x, 0.014, z);
        body.rotation.y = v.angle;
        body.rotation.z = 0.031 * v.pace * cos(phase);
        body.material.uniforms.motion.value.set(
          0.63 * v.pace * sin(phase),
          photo - reach,
          0.046 * sin(time * 2 + v.id) + 0.26 * (v.look ?? 0),
          rest,
        );
        flash.visible = photo > 0.9 && Math.abs(t - 0.68) < 0.094;
        flash.scale.setScalar(Math.max(0, 1 - Math.abs(t - 0.68) * 10));
      }
    },
  };
}
