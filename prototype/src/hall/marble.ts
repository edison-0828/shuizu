import type { Floor } from "../simulation/map";
import { span } from "../tanks/geometry";
import type { Interior } from "../../../src/interior";
import * as T from "three";
import { shared, waterLib } from "../light";
import { day } from "./solids";
export function marble(
  scene: T.Scene,
  world: T.Group,
  renderer: T.WebGLRenderer,
  extra: number,
  room: Interior | undefined,
  initial: Floor["tanks"],
) {
  const tiles = new Uint8Array(29 * 46 * 4);
  const shades = [0x000000, 0xd79159, 0xfff8df, 0x49bc9a, 0xe7c688, 0x426dc6];
  const surface = new T.DataTexture(tiles, 29, 46);
  // Precompute a soft footprint on the marble for every placed light.
  const width = 116,
    height = 184;
  const data = new Uint8Array(width * height * 4);
  const lightmap = new T.DataTexture(data, width, height);
  lightmap.magFilter = lightmap.minFilter = T.LinearFilter;
  let prior: string | undefined;
  function illuminate(r: Interior | undefined, basins: Floor["tanks"]) {
    const lights = r?.items.filter((a) => a.kind >= 6) ?? [];
    const key = JSON.stringify([lights, basins]);
    if (prior === key) return;
    prior = key;
    data.fill(0);
    for (const { kind, col, row } of lights) {
      const tint = [
        [255, 155, 47],
        [197, 100, 248],
        [63, 209, 255],
      ][kind - 6];
      const x = col * 4 + 2,
        y = row * 4 + 2;
      for (let j = Math.max(0, y - 13); j < Math.min(height, y + 13); j++)
        for (let i = Math.max(0, x - 13); i < Math.min(width, x + 13); i++) {
          const k = (j * width + i) * 4;
          const weight =
            Math.exp(-((j + 0.5 - y) ** 2 + (i + 0.5 - x) ** 2) / 34) * 0.83;
          for (let c = 0; c < 3; c++)
            data[k + c] = Math.min(255, data[k + c] + tint[c] * weight);
        }
    }
    for (const b of basins) {
      const { cols, rows } = span(b.asset);
      const x = (b.x / 0.73 + 14.5) * 4,
        y = ((b.z + 1.92) / 0.74 + 0.5) * 4;
      const rx = cols * 2,
        ry = rows * 2;
      const tint =
        b.focus === 5
          ? [
              [124, 66, 234],
              [44, 128, 248],
              [243, 159, 57],
            ][b.asset.light]
          : b.asset.level === 5
            ? [123, 132, 254]
            : [24, 211, 222];
      for (
        let j = Math.max(0, Math.floor(y - ry - 14));
        j < Math.min(height, y + ry + 14);
        j++
      )
        for (
          let i = Math.max(0, Math.floor(x - rx - 14));
          i < Math.min(width, x + rx + 14);
          i++
        ) {
          const dx = Math.abs(i + 0.5 - x),
            dy = Math.abs(j + 0.5 - y);
          const dist =
            b.focus === 5
              ? Math.hypot(dx, dy) - rx
              : Math.hypot(Math.max(0, dx - rx), Math.max(0, dy - ry));
          const k = (j * width + i) * 4,
            weight = 0.61 * Math.exp(-Math.max(0, dist) * 0.23);
          for (let c = 0; c < 3; c++)
            data[k + c] = Math.min(255, data[k + c] + tint[c] * weight);
        }
    }
    lightmap.needsUpdate = true;
  }
  const guide = { value: 0 };
  function paint(room?: Interior, grid = false, basins = initial) {
    illuminate(room, basins);
    tiles.fill(0);
    guide.value = +grid;
    for (let i = 0; i < 29 * 46; i++) {
      const c = shades[room?.tiles[i] ?? room?.base ?? 0];
      if (c) tiles.set([c >> 16, (c >> 8) & 255, c & 255, 255], 4 * i);
    }
    surface.needsUpdate = true;
  }
  paint(room);
  const target = new T.WebGLRenderTarget(1, 1),
    size = new T.Vector2();
  const floor = new T.Mesh(
    new T.PlaneGeometry(23, 16 + extra),
    new T.ShaderMaterial({
      uniforms: {
        ...shared,
        finishes: { value: surface },
        guide,
        lamps: { value: lightmap },
        extra: { value: extra },
        day,
        size: { value: size },
        mirror: { value: target.texture },
      },
      vertexShader: `varying vec2 p;void main(){p=(modelMatrix*vec4(position,1.)).xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader:
        waterLib +
        `
 uniform sampler2D mirror,finishes,lamps;uniform float day,extra,guide;uniform vec2 size;varying vec2 p;
 void main(){
 vec2 uv=gl_FragCoord.xy/size;
 vec2 tile=fract(p/1.25);
 float grout=min(min(tile.x,tile.y),min(1.-tile.x,1.-tile.y));
 vec4 noise=texture2D(waves,p*.031);
 vec3 stone=mix(vec3(.31,.59,.66),vec3(.85,.89,.80),.48+.09*noise.g+.15*hash(floor(p/1.25)));
 float edge=min(11.5-abs(p.x),8.+extra*.5-abs(p.y-extra*.5));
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
 vec2 grid=(p+vec2(10.585,2.29))/vec2(.73,.74);
 if(grid.x>=0.&&grid.x<29.&&grid.y>=0.&&p.y<5.85+extra-.95){
 vec4 paint=texture2D(finishes,grid/vec2(29.,46.));
 vec2 f=fract(grid);float grain=hash(floor(grid*18.));
 vec3 finish=paint.rgb;
 if(paint.a>.5){
 if(finish.r>.8&&finish.b<.5){float k=floor(f.y*4.);finish*=.85+.18*hash(vec2(k,floor(grid.x)))+.085*sin(f.y*74.+noise.g*2.);if(fract(f.y*4.)<.048)finish*=.65;}
 else if(finish.b>.7&&finish.g>.8)finish*=.89+.1*sin(9.*length(f-vec2(.5,.12))+.35*grain);
 else if(finish.g>.68&&finish.r<.4)finish*=.73+.32*noise.g+.13*grain;
 else if(finish.b>.68){float v=abs(f.x-.5)+abs(f.y-.5);if(abs(v-.35)<.05||v<.12)finish=vec3(.97,.86,.57);else if(v>.65)finish*=.65;}
 else {finish*=.9+.15*grain;if(grain>.96)finish=vec3(1.,1.,.86);}
 stone=mix(stone,finish,.94);}
 float line=min(min(f.x,f.y),min(1.-f.x,1.-f.y));
 if(guide>.5)stone=mix(stone,vec3(.57,1.,.99),.66*(1.-smoothstep(.006,.03,line)));
 if(paint.a>.5){vec2 f=fract(grid);grout=min(min(f.x,f.y),min(1.-f.x,1.-f.y));}
 }
 stone*=.83+.17*smoothstep(.001,.019,grout);
 vec2 sunGrid=fract(mat2(1.,.23,-.46,1.)*p/vec2(4.,6.));
 float sunPatch=smoothstep(.06,.16,min(sunGrid.x,sunGrid.y))*smoothstep(-2.,5.,p.y-p.x*.48);
 vec3 col=stone*mix(vec3(.18,.26,.41),vec3(.72,.81,.92)+vec3(.46,.34,.14)*sunPatch,day);
 float blue=exp(-max(0.,abs(p.y+2.5)+max(abs(p.x)-7.,0.))*.6);
 col+=vec3(.0,.76,.89)*blue*(.34+.52*ripple(p))*(1.-day*.54);
 col+=vec3(1.,.53,.17)*.72*exp(-length(vec2(abs(p.x)-4.7,p.y-5.7)));
 if(grid.y>0.&&grid.y<46.&&grid.x>0.&&grid.x<29.)col+=texture2D(lamps,grid/vec2(29.,46.)).rgb*(.68+.26*ripple(p)-.47*day);
 vec2 t=vec2(.0018,.004);
 uv+=(noise.gb-.5)*.004;
 vec3 ref=(texture2D(mirror,uv).rgb*2.+texture2D(mirror,uv+t).rgb+texture2D(mirror,uv-t).rgb+texture2D(mirror,uv+vec2(t.x,-t.y)).rgb+texture2D(mirror,uv+vec2(-t.x,t.y)).rgb)/6.;
 gl_FragColor=vec4(mix(col,ref,.27+.14*(1.-day)),1.);
 }`,
    }),
  );
  floor.position.z = extra / 2;
  floor.rotation.x = -Math.PI / 2;
  floor.layers.set(1);
  scene.add(floor);
  const draw = (camera: T.Camera) => {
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
  return Object.assign(draw, { paint });
}
