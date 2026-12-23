import * as T from "three";
import { shared } from "./light";
import { random } from "./geometry";
export function bubbles() {
  const rng = random(881);
  const geo = new T.BufferGeometry(),
    p = [];
  for (let i = 0; i < 77; i++) {
    const source = [
      [-4.61, 2.41],
      [3.62, 2.46],
      [-1.88, -2.28],
      [6.49, 0.7],
    ][i % 4];
    p.push(source[0] + 0.47 * (rng() - 0.5), rng(), source[1] + rng() * 0.39);
  }
  geo.setAttribute("position", new T.Float32BufferAttribute(p, 3));
  const mat = new T.ShaderMaterial({
    uniforms: shared,
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    vertexShader: `uniform float clock;varying float fade;
 void main(){
 float seed=fract(position.x*92.);
 float life=fract(position.y+clock*(.065+.046*seed));
 vec3 p=position;
 p.y=-3.71+life*9.;
 p.x+=sin(clock*1.71+position.z*3.+p.y*2.)*.077+.27*life*sin(clock*1.1+position.x);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 gl_PointSize=clamp((30.+92.*seed*seed)*(.69+life*.45)/gl_Position.w,2.,18.);
 fade=.58*smoothstep(0.,.09,life)*(1.-smoothstep(.6,1.,life));
 }`,
    fragmentShader: `varying float fade;
 void main(){vec2 p=gl_PointCoord*2.-1.;float r=length(p);
 float a=smoothstep(.51,.87,r)*(1.-smoothstep(.87,1.,r));
 float b=1.-smoothstep(.12,.44,length(p+vec2(.26,.42)));
 gl_FragColor=vec4(vec3(.26,.76,1.)*a+vec3(b*1.69),fade);
 }`,
  });
  const obj = new T.Points(geo, mat);
  obj.frustumCulled = false;
  return obj;
}
