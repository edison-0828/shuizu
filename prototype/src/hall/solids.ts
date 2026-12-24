import * as T from "three";
import { Surface, P, cos, sin, TAU } from "../geometry";
import { shared } from "../light";
export const navy = 0x193556,
  teal = 0x197382,
  gold = 0xf1b861,
  cream = 0xffebbe,
  mint = 0x81fffa;
export const day = { value: 1 };
// detail.x selects lit, lamp, submerged or brass. Batch opaque scenery by material.
export class Blocks extends Surface {
  box(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    c: number,
    tag = 0,
  ) {
    const size = [w, h, d];
    for (let k = 0; k < 3; k++)
      for (let s of [-1, 1])
        this.grid(1, 1, (u, v) => {
          const p: P = [x, y, z],
            i = (k + 1) % 3,
            j = (k + 2) % 3;
          p[k] += (s * size[k]) / 2;
          p[i] += (u - 0.5) * size[i];
          p[j] += (v - 0.5) * size[j];
          return [p, c, tag];
        });
  }
  drum(
    x: number,
    y: number,
    z: number,
    r: number,
    h: number,
    c: number,
    tag = 0,
    n = 40,
  ) {
    this.tube([x, y - h / 2, z], [x, y + h / 2, z], r, r, c, c, n, tag);
    this.grid(n, 1, (u, v) => [
      [x + r * v * cos(TAU * u), y + h / 2, z + r * v * sin(TAU * u)],
      c,
      tag,
    ]);
  }
}
export const solid = new T.ShaderMaterial({
  uniforms: { ...shared, day },
  side: T.DoubleSide,
  vertexShader: `
attribute vec3 tint;attribute vec2 detail;
varying vec3 col;
uniform float day,clock;
void main(){
vec3 p=position;p.x+=detail.y*sin(clock*1.4+p.z*3.+p.y);
vec3 N=normalize(mat3(modelMatrix)*normal);
vec3 P=(modelMatrix*vec4(p,1.)).xyz;
vec3 V=vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]);
if(dot(N,V)<0.)N=-N;
float lit=max(dot(N,vec3(-.47,.81,.35)),0.);
vec3 skylight=mix(vec3(.48,.54,.82),vec3(.84,.90,1.),day);
col=tint*(skylight*(.74+.42*lit)+vec3(.17,.09,.02)*day*lit);
float pool=exp(-abs(P.z+2.9)*.65)+exp(-abs(abs(P.x)-6.9)*.7-abs(P.z-2.)*.36);
col+=vec3(.03,.19,.23)*pool*(1.-.62*day);
if(detail.x==1.)col=tint;
if(detail.x==2.)col=tint*(.76+.24*lit)+vec3(.01,.09,.12)*(1.+sin(P.x*6.+clock));
if(detail.x==9.)col=tint*(.83+.17*sin(P.x*4.+P.z*3.-clock*2.))+vec3(.28)*pow(max(0.,cos(P.x*3.+P.z-clock*1.6)),10.);
if(detail.x==3.)col+=vec3(.38,.32,.2)*pow(1.-abs(dot(N,V)),3.)+vec3(.17,.1,.04);
gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
}`,
  fragmentShader: `varying vec3 col;void main(){gl_FragColor=vec4(col,1.);}`,
});
export function mesh(g: Blocks) {
  return new T.Mesh(g.finish(), solid);
}
const shade = new T.ShaderMaterial({
  transparent: true,
  depthWrite: false,
  vertexShader: `varying vec2 q;void main(){q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader: `varying vec2 q;void main(){gl_FragColor=vec4(.015,.045,.12,.62*pow(max(0.,1.-dot(q,q)),2.));}`,
});
const plane = new T.PlaneGeometry();
export function shadow(x: number, z: number, w: number, d: number) {
  const a = new T.Mesh(plane, shade);
  a.rotation.x = -Math.PI / 2;
  a.position.set(x, 0.012, z);
  a.scale.set(w, d, 1);
  a.renderOrder = -2;
  a.layers.set(1);
  return a;
}
