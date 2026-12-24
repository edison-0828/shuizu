import * as T from "three";
import { School, type Volume } from "./school";
import { baseId } from "../../../src/catalog";

const { sin, cos } = Math;
// One dynamic particle buffer per tank, allocated on the first feeding.
function crumbs(root: T.Group) {
  const count = 360;
  const positions = new T.BufferAttribute(new Float32Array(count * 3), 3);
  const style = new T.BufferAttribute(new Float32Array(count * 3), 3);
  const geometry = new T.BufferGeometry()
    .setAttribute("position", positions)
    .setAttribute("effect", style);
  const points = new T.Points(
    geometry,
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      vertexShader: `attribute vec3 effect;varying vec2 fx;void main(){
 fx=effect.xy;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 gl_PointSize=clamp(effect.z*projectionMatrix[1][1],2.,25.);
 }`,
      fragmentShader: `varying vec2 fx;
 void main(){
 vec2 q=gl_PointCoord*2.-1.;float r=length(q);
 vec3 c=vec3(1.,.76,.24);float a=fx.y;
 if(fx.x<.5){if(r>.98)discard;c=r>.76?vec3(.72,.21,.015):mix(vec3(1.,.47,.03),vec3(1.,.99,.58),.6-.4*q.y);}
 else if(fx.x<1.5){if(r>1.)discard;c=vec3(.65,1.,1.);a*=r>.63?.96:.28;}
 else if(fx.x<2.5){if(abs(q.x)*abs(q.y)>.1)discard;c=vec3(1.,.88,.52);}
 else{q.y=-q.y;float m=length(q-vec2(sign(q.x)*.38,.28));if(m>.49&&(q.y>0.||abs(q.x)>.85+q.y))discard;c=vec3(1.,.42,.52);}
 gl_FragColor=vec4(c,a);
 }`,
    }),
  );
  points.renderOrder = 5;
  points.layers.set(1);
  points.frustumCulled = false;
  root.add(points);
  return (s: School) => {
    let n = 0;
    function add(
      x: number,
      y: number,
      z: number,
      k: number,
      a: number,
      r: number,
    ) {
      if (n >= count) return;
      positions.setXYZ(n, x, y, z);
      style.setXYZ(n++, k, a, r);
    }
    const scale = Math.min(2.8, Math.max(0.75, s.tank.w / 4));
    for (const f of s.water.food) {
      if (f.age < 0) continue;
      const p = s.point(f.x, f.y, 0.038 * sin(f.seed + f.age));
      add(
        p.x,
        p.y,
        p.z,
        0,
        Math.max(0, Math.min(1, (545 - f.y) / 50)),
        scale * (15 + 3 * cos(f.seed)),
      );
    }
    for (const e of s.water.effects) {
      const t = e.age,
        a = Math.max(0, 1 - t),
        p = s.point(e.x, e.y);
      if (e.kind === "surface") {
        for (let i = 0; i < 32; i++) {
          const r = (0.038 + Math.sqrt(t) * 0.49) * Math.min(1, s.tank.d / 1.3);
          add(
            p.x + r * cos(i * 0.19635),
            s.tank.h + 0.751,
            p.z + r * sin(i * 0.19635),
            1,
            a * a,
            scale * 6,
          );
        }
      } else if (e.kind === "bite") {
        for (let j = 0; j < 7; j++)
          add(
            p.x + cos(j * 2.4) * t * 0.32,
            p.y + 0.27 * t + sin(j * 2.4) * t * 0.3,
            p.z + 0.09,
            (j % 2) + 1,
            a,
            scale * 11 * a,
          );
      } else add(p.x, p.y + 0.21 + 0.47 * t, p.z + 0.15, 3, a, scale * 34);
    }
    geometry.setDrawRange(0, n);
    positions.needsUpdate = style.needsUpdate = true;
  };
}
export function schoolView(
  world: T.Group,
  b: Volume,
  ids: number[],
  models: T.Object3D[],
) {
  const school = new School(b, ids);
  let particles: ReturnType<typeof crumbs> | undefined;
  const initial = models.map((m) => m.scale.x);
  function update(dt: number) {
    school.step(dt);
    if (!world.visible) return;
    school.fish.forEach((f, i) => {
      const m = models[i] as T.Mesh,
        kind = baseId(f.k),
        p = school.position(i);
      m.position.set(p.x, p.y, p.z);
      if (m.material instanceof T.ShaderMaterial) {
        const jelly = kind === 33;
        const heading = school.heading[i];
        const pitch = Math.atan2(-f.vy, Math.abs(f.vx) + 27) * 0.51;
        m.rotation.set(
          0,
          jelly ? school.time * 0.44 : heading,
          jelly ? 0.12 * sin(f.beat * 0.4) : pitch,
          "YXZ",
        );
        m.material.uniforms.beat.value = f.beat * (jelly ? 0.74 : 0.65);
        m.material.uniforms.turn.value = jelly
          ? 0
          : Math.max(
              -0.71,
              Math.min(0.71, -0.43 * sin(heading) ** 4 + 0.25 * f.turn),
            );
        m.scale.setScalar(initial[i] * (1 + 0.025 * f.chomp));
      } else {
        m.userData.swimmer = f;
      }
    });
    if (school.water.food.length || school.water.effects.length)
      particles ??= crumbs(world);
    particles?.(school);
  }
  return { school, update };
}
