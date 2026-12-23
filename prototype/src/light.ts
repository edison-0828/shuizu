import * as T from "three";
import { random, TAU, cos, sin, PI, min, max } from "./geometry";
// Tileable nearest-ridge map. R is focused light, G and B are wave phases.
function lattice() {
  const n = 256,
    buf = new Uint8Array(n * n * 4),
    rng = random(427);
  const cells = Array.from({ length: 64 }, () => [
    rng() * 0.8 + 0.1,
    rng() * 0.8 + 0.1,
  ]);
  for (let i = 0; i < n * n; i++) {
    const u = (i % n) / n,
      v = Math.floor(i / n) / n;
    const x =
        8 * u +
        0.28 * sin(TAU * v * 2 + sin(u * TAU * 3)) +
        0.08 * cos(v * TAU * 7),
      y = 8 * v + 0.24 * cos(u * TAU * 2) + 0.18 * sin(TAU * (u * 4 + v * 3));
    let a = 99,
      b = 99;
    for (let j = Math.floor(y) - 1; j <= Math.floor(y) + 1; j++)
      for (let k = Math.floor(x) - 1; k <= Math.floor(x) + 1; k++) {
        const p = cells[((j + 16) % 8) * 8 + ((k + 16) % 8)],
          s = (k + p[0] - x) ** 2 + (j + p[1] - y) ** 2;
        if (s < a) {
          b = a;
          a = s;
        } else if (s < b) b = s;
      }
    buf[i * 4] = 255 * Math.exp(-16 * (b - a));
    buf[i * 4 + 1] =
      128 +
      55 * sin(PI * 6 * u + cos(v * TAU * 4)) +
      53 * cos(TAU * (u * 4 + v * 2));
    buf[i * 4 + 2] =
      128 +
      70 * sin(PI * 8 * v + sin(u * TAU * 5)) +
      42 * sin(TAU * (v * 8 + u * 7));
    buf[i * 4 + 3] = rng() * 255;
  }
  const tex = new T.DataTexture(buf, n, n);
  tex.wrapS = tex.wrapT = T.RepeatWrapping;
  tex.minFilter = tex.magFilter = T.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}
export const shared = {
  clock: { value: 0 },
  waves: { value: lattice() },
  aspect: { value: 1.78 },
  sun: { value: 1 },
  shadows: { value: Array.from({ length: 5 }, () => new T.Vector4()) },
};
const lib = `
uniform float clock,aspect,sun;
uniform sampler2D waves;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
vec3 deep(vec3 p){
 float h=clamp(.46+p.y*.084,0.,1.);
 return mix(vec3(.024,.14,.29),vec3(.04,.69,.81),h*h*.7+.3*h);
}
float ripple(vec2 p){
 vec2 u=p*.148;
 vec3 a=texture2D(waves,u+vec2(.016,.018)*clock).rgb;
 vec3 b=texture2D(waves,u.yx*1.17+.075*a.gb-vec2(.012,.02)*clock).rgb;
 return a.r*.38+b.r*.52+1.15*a.r*b.r;
}
`;
export function sea(overlay = false) {
  const mat = new T.ShaderMaterial({
    uniforms: shared,
    transparent: overlay,
    blending: overlay ? T.AdditiveBlending : T.NormalBlending,
    depthWrite: false,
    depthTest: false,
    vertexShader: `varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader:
      lib +
      `varying vec2 st;
 void main(){
 float x=(st.x-.5)*aspect,y=st.y,t=clock,h=1.-y;
 float u=(x+.23)/(1.+h*.72)+h*.28;
 float g=exp(-abs(u)*2.45);
 vec3 a=texture2D(waves,vec2(u*.87+.013*t,.01*t+h*.016)).rgb;
 vec3 b=texture2D(waves,vec2(u*1.91-.019*t,.4+.017*t)).rgb;
 float rays=pow(a.g,3.)*.82+pow(b.b,4.)*.54+a.r*.32;
 float dust=hash(floor(gl_FragCoord.xy))-.5;
 vec3 glow=(vec3(.54,1.,.92)*(.09+.42*rays)*g+vec3(.24,.61,1.)*.14*rays)*(.09+.91*y*y)*sun;
 ` +
      (overlay
        ? `gl_FragColor=vec4(glow+dust*.011,1.);`
        : `
 vec3 col=mix(vec3(.013,.07,.21),vec3(.018,.61,.8),pow(y,1.23));
 col+=vec3(.0,.22,.16)*g*y;
 col*=1.-.27*abs(x);
 float d=1./(.085+h);
 vec2 p=vec2(x*d*.55,d*.31);
 vec3 r=texture2D(waves,p*.55+vec2(.02*t,0.)).rgb;
 float top=smoothstep(.73,.99,y);
 float light=smoothstep(.25,.92,ripple(p+r.gb*.24)+.37*r.g);
 col=mix(col,vec3(.03,.43,.66)+r.g*vec3(.03,.33,.26)+light*vec3(.55,.61,.47)*(.4+g*.68),top);
 col+=vec3(.64,.49,.32)*pow(g,2.)*smoothstep(.68,1.,y);
 gl_FragColor=vec4((col+dust*.018)*mix(vec3(.18,.31,.61),vec3(1.),sun),1.);
 `) +
      `}`,
  });
  const m = new T.Mesh(new T.PlaneGeometry(2, 2), mat);
  m.frustumCulled = false;
  m.renderOrder = overlay ? 9 : -10;
  return m;
}
export const waterLib = lib;
