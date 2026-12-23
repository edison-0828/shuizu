import * as T from "three";
import { forms } from "./species";
import { shared } from "./light";
import { skin } from "./material";
import { sin, cos, PI, TAU, random } from "./geometry";
export const names = ["全景", "鲸鲨", "小丑鱼", "蓝倒吊", "蝠鲼", "星云水母"];
type Route = {
  k: number;
  size: number;
  y: number;
  z: number;
  span: number;
  depth: number;
  period: number;
  phase: number;
};
const routes: Route[] = [
  {
    k: 1,
    size: 3.85,
    y: 1.78,
    z: -1.99,
    span: 5.36,
    depth: 2.34,
    period: 41,
    phase: -0.19,
  },
  {
    k: 2,
    size: 0.98,
    y: -1.35,
    z: 3.38,
    span: 4.17,
    depth: 0.98,
    period: 19,
    phase: -0.46,
  },
  {
    k: 3,
    size: 0.96,
    y: -0.85,
    z: 1.91,
    span: 5.63,
    depth: 1.21,
    period: 23,
    phase: 2.91,
  },
  {
    k: 4,
    size: 1.62,
    y: -0.27,
    z: -1.56,
    span: 5.94,
    depth: 2.11,
    period: 33,
    phase: -0.714,
  },
  {
    k: 5,
    size: 1.11,
    y: 1.3,
    z: 2.61,
    span: 0.72,
    depth: 0.72,
    period: 26,
    phase: 0,
  },
];
export function patrol(scene: T.Scene) {
  const rng = random(381);
  const all = routes.slice();
  for (let i = 0; i < 9; i++) {
    const r = routes[i < 2 ? 1 : i < 7 ? 2 : 4];
    all.push({
      ...r,
      size: r.size * (0.41 + 0.23 * rng()),
      y: r.y + (i === 7 ? -1.55 : i === 8 ? 2.53 : (rng() - 0.65) * 2.47),
      z: r.z - 1 - rng() * 2.8,
      phase:
        i >= 7 ? (i === 7 ? -1.58 : 1.96) : r.phase + (rng() - 0.44) * 1.32,
      period: r.period + rng() * 3.7,
    });
  }
  return all.map((r, i) => {
    const k = r.k,
      mat = skin(k, k === 5),
      mesh = new T.Mesh(forms[k]!, mat);
    mesh.scale.setScalar(r.size);
    mesh.frustumCulled = false;
    scene.add(mesh);
    const rate = TAU / r.period,
      seed = i * 2.394;
    function path(t: number) {
      const a = r.phase + rate * t + 0.049 * sin(t * 0.59 + seed);
      return new T.Vector3(
        (k === 5 ? 4.88 : 0) + r.span * (sin(a) + 0.084 * sin(2 * a) * cos(a)),
        r.y +
          (k === 5 ? 0.46 : k === 1 ? 0.19 : 0.266) * sin(t * 0.77 + seed) +
          (k === 1 ? 0.02 : 0.065) * sin(t * 1.64 + seed),
        r.z + r.depth * cos(a),
      );
    }
    return {
      mesh,
      r,
      update(t: number) {
        const p = path(t),
          v = path(t + 0.055).sub(path(t - 0.055)),
          u = path(t + 0.55).sub(p);
        mesh.position.copy(p);
        const beat =
          t * [0, 1.53, 6.81, 5.52, 1.91, 2.54][k] +
          seed +
          (k === 4 ? 1.13 : 0) +
          0.29 * sin(t * 1.6 + seed);
        const yaw = Math.atan2(-v.z, v.x);
        if (i < 5)
          shared.shadows.value[i].set(
            p.x + 0.12 * (p.y + 4),
            p.z - 0.26,
            r.size,
            yaw,
          );
        const bend = sin(Math.atan2(-u.z, u.x) - yaw);
        const pitch =
          Math.atan2(v.y, Math.hypot(v.x, v.z)) *
          (k === 1 ? 0.24 : k === 4 ? 0.29 : 0.39);
        if (k === 5) {
          mesh.rotation.set(0.09 * sin(t), seed, 0.112 * cos(t * 0.5 + seed));
          mesh.position.y -= 0.114 * cos(beat);
        } else {
          mesh.rotation.set(
            k === 4 ? 0.6 + 0.18 * sin(beat * 0.52) : -0.085 + bend * 0.65,
            yaw,
            pitch,
            "YZX",
          );
        }
        mat.uniforms.beat.value = beat;
        mat.uniforms.turn.value = bend * (k === 1 ? 2.28 : 1.9);
      },
    };
  });
}
