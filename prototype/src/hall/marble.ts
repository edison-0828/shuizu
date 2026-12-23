import * as T from "three";
import { shared, waterLib } from "../light";
import { day } from "./solids";
export function marble(
  scene: T.Scene,
  world: T.Group,
  renderer: T.WebGLRenderer,
) {
  const target = new T.WebGLRenderTarget(1, 1),
    size = new T.Vector2();
  const floor = new T.Mesh(
    new T.PlaneGeometry(23, 16),
    new T.ShaderMaterial({
      uniforms: {
        ...shared,
        day,
        size: { value: size },
        mirror: { value: target.texture },
      },
      vertexShader: `varying vec2 p;void main(){p=(modelMatrix*vec4(position,1.)).xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader:
        waterLib +
        `
 uniform sampler2D mirror;uniform float day;uniform vec2 size;varying vec2 p;
 void main(){
 vec2 uv=gl_FragCoord.xy/size;
 vec2 tile=fract(p/1.25);
 float grout=min(min(tile.x,tile.y),min(1.-tile.x,1.-tile.y));
 vec4 noise=texture2D(waves,p*.031);
 vec3 stone=mix(vec3(.31,.59,.66),vec3(.85,.89,.80),.48+.09*noise.g+.15*hash(floor(p/1.25)));
 float edge=min(11.5-abs(p.x),8.-abs(p.y));
 vec3 trim=vec3(.99,.77,.45),sea=vec3(.07,.36,.45);
 if(edge<1.15)stone=sea;
 if(abs(edge-1.1)<.055||abs(edge-.29)<.05)stone=trim;
 vec2 q=p-vec2(0.,2.);float r=length(q),a=atan(q.y,q.x);
 if(r<2.62){
 stone=sea*(.86+.15*cos(a*32.));
 if(r<2.11)stone=vec3(.13,.52,.59);
 float arc=mod(a+.392699,.785398)-.392699;
 if(r*(cos(arc)+abs(sin(arc))*3.4)<1.58+.29*cos(a*4.))stone=arc<0.?trim:vec3(1.,.94,.75);
 if(abs(r-2.5)<.06||abs(r-2.14)<.038||abs(r-.46)<.055||(abs(r-1.71)<.095&&cos(a*16.)<-.65))stone=trim;
 if(r<.36)stone=sea;
 }
 stone*=.83+.17*smoothstep(.001,.019,grout);
 vec2 sunGrid=fract(mat2(1.,.23,-.46,1.)*p/vec2(4.,6.));
 float sunPatch=smoothstep(.06,.16,min(sunGrid.x,sunGrid.y))*smoothstep(-2.,5.,p.y-p.x*.48);
 vec3 col=stone*mix(vec3(.18,.26,.41),vec3(.72,.81,.92)+vec3(.46,.34,.14)*sunPatch,day);
 float blue=exp(-max(0.,abs(p.y+2.5)+max(abs(p.x)-7.,0.))*.6);
 float left=exp(-abs(length(p-vec2(-7.,2.))-2.)*.87),right=exp(-abs(length(p-vec2(7.,2.))-2.)*.87);
 col+=(vec3(.0,.76,.89)*blue+vec3(.05,.89,.62)*left+vec3(.53,.24,1.)*right)*(.34+.52*ripple(p))*(1.-day*.54);
 col+=vec3(1.,.53,.17)*.72*exp(-length(vec2(abs(p.x)-4.7,p.y-5.7)));
 vec2 t=vec2(.0018,.004);
 uv+=(noise.gb-.5)*.004;
 vec3 ref=(texture2D(mirror,uv).rgb*2.+texture2D(mirror,uv+t).rgb+texture2D(mirror,uv-t).rgb+texture2D(mirror,uv+vec2(t.x,-t.y)).rgb+texture2D(mirror,uv+vec2(-t.x,t.y)).rgb)/6.;
 gl_FragColor=vec4(mix(col,ref,.27+.14*(1.-day)),1.);
 }`,
    }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.layers.set(1);
  scene.add(floor);
  return (camera: T.Camera) => {
    renderer.getDrawingBufferSize(size);
    target.setSize(Math.round(size.x * 0.55), Math.round(size.y * 0.55));
    // Reflect all above-floor geometry around the water-polished marble plane.
    // Layer 1 contains the floor, plinth, contact shadows and subpixel details.
    camera.layers.disable(1);
    world.scale.y = -1;
    renderer.setRenderTarget(target);
    renderer.render(scene, camera);
    camera.layers.enable(1);
    world.scale.y = 1;
    renderer.setRenderTarget(null);
    renderer.render(scene, camera);
  };
}
