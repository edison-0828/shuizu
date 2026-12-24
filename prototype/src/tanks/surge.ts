import * as T from "three";
import type { shape } from "./geometry";
import { TAU, cos, sin, random } from "../geometry";
// A ring rises through the glass, ignites the rim, then dissolves into square sparks.
export function celebrate(world: T.Group, b: ReturnType<typeof shape>) {
  const root = new T.Group(),
    rng = random(880),
    clock = { value: 0 };
  world.add(root);
  root.rotation.y = ((b.asset.turn ?? 0) * Math.PI) / 2;
  root.position
    .set(b.x, 0, b.z)
    .sub(new T.Vector3(b.x, 0, b.z).applyQuaternion(root.quaternion));
  const rim =
    b.focus === 5
      ? new T.CylinderGeometry(0.51, 0.51, 1, 52, 1, true)
      : new T.BoxGeometry(1.012, 1, 1.018);
  const mat = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    side: T.DoubleSide,
    uniforms: { clock },
    vertexShader: `varying vec3 q;void main(){q=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec3 q;uniform float clock;void main(){
 float h=q.y+.5+.035*sin(q.x*18.+q.z*7.+clock*12.);
 float wave=abs(h-smoothstep(.05,1.08,clock));
 float k=floor(12.*(q.x+.5))/12.;
 float lamps=step(.41,abs(q.y))*smoothstep(k,k+.08,clock-.36)*step(.12,fract(q.x*12.));
 gl_FragColor=vec4(mix(vec3(.21,.99,1.),vec3(1.,.76,.32),lamps),(.54*exp(-wave*18.)+.23*exp(-wave*5.)+.61*lamps)*(1.-smoothstep(1.28,2.1,clock)));
 }`,
  });
  const shell = new T.Mesh(rim, mat);
  shell.position.set(b.x, 0.5 * (b.h + 0.95), b.z);
  shell.scale.set(b.w, b.h + 0.8, b.d);
  shell.renderOrder = 9;
  root.add(shell);
  const geometry = new T.BufferGeometry(),
    points: number[] = [],
    colors: number[] = [];
  for (let i = 0; i < 128; i++) {
    const a = rng() * TAU;
    points.push(cos(a) * 0.57, rng(), sin(a) * 0.65);
    colors.push(...(i % 3 ? [1, 0.79, 0.31] : [0.48, 1, 1]));
  }
  geometry.setAttribute("position", new T.Float32BufferAttribute(points, 3));
  geometry.setAttribute("tint", new T.Float32BufferAttribute(colors, 3));
  const sparkle = new T.ShaderMaterial({
    uniforms: { clock },
    transparent: true,
    depthWrite: false,
    vertexShader: `uniform float clock;attribute vec3 tint;varying vec4 c;void main(){
 float t=clamp((clock-.44-position.y*.61)*.82,0.,1.);
 vec3 p=position;p.xz*=1.+.55*t;p.y=.22+position.y*.62+t*.95-t*t*.54;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 gl_PointSize=2.+10.*sin(t*3.14159)*(.7+.3*cos(position.y*120.+clock*15.));c=vec4(tint,sin(3.14159*t));
 }`,
    fragmentShader: `varying vec4 c;void main(){vec2 p=abs(gl_PointCoord-.5);if(min(p.x,p.y)>.115&&p.x+p.y>.4)discard;gl_FragColor=c;}`,
  });
  const sparks = new T.Points(geometry, sparkle);
  sparks.position.set(b.x, 0, b.z);
  sparks.scale.set(b.w, b.h + 0.72, b.d);
  sparks.renderOrder = 11;
  sparks.frustumCulled = false;
  root.add(sparks);
  function end() {
    if (!root.parent) return;
    root.removeFromParent();
    rim.dispose();
    mat.dispose();
    geometry.dispose();
    sparkle.dispose();
  }
  return {
    end,
    update(dt: number) {
      clock.value += dt;
      if (clock.value > 2.34) end();
    },
  };
}
