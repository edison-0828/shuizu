import * as T from "three";
import { shared } from "./light";
// A single offscreen tank, never a separate reflection camera per fish.
export function glass(renderer: T.WebGLRenderer) {
  const view = new T.WebGLRenderTarget(1, 1, {
    minFilter: T.NearestFilter,
    magFilter: T.NearestFilter,
  });
  const panel = new T.Scene(),
    camera = new T.Camera();
  const pass = new T.ShaderMaterial({
    uniforms: { ...shared, screenMap: { value: view.texture } },
    vertexShader: `varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader: `varying vec2 st;
 uniform sampler2D screenMap,waves;
 uniform float clock,sun;
 void main(){
 vec2 p=st-.5;
 vec2 e=abs(p)*2.;
 float rim=smoothstep(.87,1.,max(e.x,e.y));
 vec2 wobble=texture2D(waves,st*.63+clock*.011).gb-.5;
 vec2 uv=st-.017*p*rim+wobble*(.0018+.003*rim+.004*smoothstep(.8,.99,st.y));
 vec3 col=texture2D(screenMap,uv).rgb;
 col*=1.-.24*dot(e,e)*.55;
 float beam=st.x-.265*st.y;
 float shine=(1.-smoothstep(.0,.052,abs(beam+.125)))+.55*(1.-smoothstep(.0,.017,abs(beam+.046)));
 col+=vec3(.51,.92,.98)*(.075*shine+.014*rim)*sun;
 col+=vec3(.029,.083,.095)*(1.-smoothstep(.0,.006,min(1.-e.x,1.-e.y)));
 gl_FragColor=vec4(col,1.);
 }`,
    depthWrite: false,
    depthTest: false,
  });
  const quad = new T.Mesh(new T.PlaneGeometry(2, 2), pass);
  quad.frustumCulled = false;
  panel.add(quad);
  return (world: T.Scene, lens: T.Camera) => {
    view.setSize(renderer.domElement.width, renderer.domElement.height);
    renderer.setRenderTarget(view);
    renderer.render(world, lens);
    renderer.setRenderTarget(null);
    renderer.render(panel, camera);
  };
}
