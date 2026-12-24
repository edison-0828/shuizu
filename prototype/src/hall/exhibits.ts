import { casing } from "../tanks/art";
import { ornaments } from "../building/reef";
import { modelOf, portraits } from "./collection";
import type { Business } from "../simulation/business";
import * as T from "three";
import { mesh, Blocks, navy, gold, mint, day, cream } from "./solids";
import { random, TAU, cos, sin, P } from "../geometry";
import { shared, waterLib } from "../light";
import { forms } from "../species";
import { skin } from "../material";

type Display = Omit<Business["floor"]["tanks"][number], "asset">;
function pane(
  b: Display & { asset?: Business["floor"]["tanks"][number]["asset"] },
  front: boolean,
) {
  const round = b.focus === 5;
  const m = new T.Mesh(
    round ? new T.CylinderGeometry(0.5, 0.5, 1, 56) : new T.BoxGeometry(),
    new T.ShaderMaterial({
      uniforms: {
        ...shared,
        day,
        kind: { value: b.focus },
        tier: { value: b.asset?.level ?? 3 },
        lamp: { value: b.asset?.light ?? 0 },
      },
      side: front ? T.FrontSide : T.BackSide,
      transparent: front,
      depthWrite: !front,
      vertexShader: `varying vec3 P,L,N;void main(){L=position;N=normalize(mat3(modelMatrix)*normal);P=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,
      fragmentShader:
        waterLib +
        `
 varying vec3 P,L,N;uniform float day,kind,lamp,tier;
 void main(){
 vec3 V=vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]);
 float fres=pow(1.-abs(dot(V,normalize(N))),3.);
 float h=L.y+.5;vec2 q=P.xz+vec2(.31,.15)*h;
 float u=q.x+q.y*.72;
 float ca=ripple(q+vec2(0.,2.5*h));
 float rays=texture2D(waves,vec2(u*.047+clock*.006,.43+clock*.003)).g;
 vec3 deepC=kind==5.?vec3(.12,.035,.37):vec3(.008,.085,.26);
 vec3 surf=kind==5.?vec3(.64,.41,1.):kind==2.?vec3(.09,1.,.77):vec3(.03,.92,1.);
 if(kind==5.&&lamp>0.)surf=lamp==1.?vec3(.21,.88,1.):vec3(1.,.58,.15);
 if(kind!=5.&&kind!=1.){
 if(tier==1.)surf=vec3(.16,.72,.79);
 if(tier==2.)surf=vec3(.11,.84,1.);
 if(tier==4.){surf=vec3(.23,.68,1.);deepC=vec3(.06,.04,.26);}
 if(tier==5.){surf=mix(vec3(.17,1.,1.),vec3(.91,.56,1.),.5+.45*sin(u*1.42+clock*.67));deepC=vec3(.14,.07,.38);}
 }
 vec3 water=mix(deepC,surf,h*h*.92)+surf*(.09*ca+.68*rays*rays*h);
 #ifdef BACK_WALL
 gl_FragColor=vec4(water,1.);
 #else
 float wrap=kind==5.?atan(L.z,L.x)*1.91:L.x*5.;
 float seam=kind==1.?1.-smoothstep(.001,.008,abs(fract(wrap)-.5)):0.;
 float stripe=fract((P.x+P.z*.84)*.29-h*.53+V.x*.72);
 float sheen=smoothstep(.62,.66,stripe)*(1.-smoothstep(.75,.78,stripe))+.72*step(.804,stripe)*step(stripe,.824);
 float edge=kind==5.?0.:smoothstep(.486,.5,min(abs(L.x),abs(L.z)));
 float flare=pow(max(0.,dot(normalize(N),normalize(vec3(-.58,0.,.81)))),64.);
 float line=smoothstep(.973,.985,h+.009*sin(clock*1.7+u*4.));
 if(tier>=4.)sheen+=.39*smoothstep(.95,1.,stripe)+.43*ca;
 float glint=fres*.62+edge*.42+line*.49+seam*.21+flare*.29+sheen*(.053+.11*day);
 if(abs(N.y)>.95){
 gl_FragColor=vec4(surf*.71+ca*.51+sheen*.11,.32+ca*.38);
 }else{
 gl_FragColor=vec4(mix(surf,vec3(.85,1.,1.),min(1.,glint*2.6))+.29*ca,.092+.23*rays*rays*h+glint);}
 #endif
 }`,
      defines: front ? {} : { BACK_WALL: 1 },
    }),
  );
  m.position.set(b.x, 0.72 + b.h / 2, b.z);
  m.scale.set(b.w, b.h, b.d);
  m.renderOrder = 4;
  m.userData.focus = b.focus;
  return m;
}
function frame(g: Blocks, b: Display) {
  const { x, z, w, d, h, focus } = b;
  function layer(y: number, height: number, pad: number, c: number, tag = 0) {
    if (focus === 5) g.drum(x, y, z, w / 2 + pad, height, c, tag, 56);
    else g.box(x, y, z, w + 2 * pad, height, d + 2 * pad, c, tag);
  }
  layer(0.34, 0.68, 0.13, navy);
  layer(0.08, 0.16, 0.25, 0x102039);
  layer(0.18, 0.046, 0.21, mint, 1);
  layer(0.43, 0.32, 0.16, 0x286079);
  layer(0.64, 0.13, 0.21, gold, 3);
  layer(0.72, 0.07, 0.14, cream, 1);
  layer(0.79, 0.11, -0.01, focus === 5 ? 0x442783 : 0x206588, 2);
  for (let j = 0; j < 2; j++) {
    const y = h + 0.69 + j * 0.14,
      c = j ? gold : navy;
    if (focus === 5)
      g.tube(
        [x, y - 0.06, z],
        [x, y + 0.06, z],
        w / 2 + 0.04,
        w / 2 + 0.04,
        c,
        c,
        56,
        3,
      );
    else
      for (const s of [-1, 1]) {
        g.box(x, y, z + (s * d) / 2, w + 0.18, 0.13, 0.12, c, 3);
        g.box(x + (s * w) / 2, y, z, 0.14, 0.13, d, c, 3);
        if (!j)
          for (const t of [-1, 1])
            g.box(
              x + (s * w) / 2,
              0.72 + h / 2,
              z + (t * d) / 2,
              0.085,
              h,
              0.085,
              gold,
              3,
            );
      }
  }
  if (focus !== 5)
    for (let i = -Math.floor(w / 2); i <= w / 2; i++)
      for (let s of [-1, 1]) {
        g.box(x + i, 0.42, z + s * (d / 2 + 0.171), 0.73, 0.19, 0.035, navy);
        g.box(x + i, 0.42, z + s * (d / 2 + 0.196), 0.29, 0.048, 0.03, mint, 1);
      }
}
function garden(g: Blocks, b: Display) {
  const rng = random(301 + b.focus);
  for (let i = 0; i < b.w * 6; i++) {
    const u = rng() - 0.5,
      x = b.x + u * (b.w - 0.98),
      z =
        b.z +
        (rng() - (b.index < 0 ? 0.5 : 0.91)) *
          (b.d - 1.37) *
          (b.focus === 5 ? 0.67 : 1);
    const height =
      (b.index < 0 ? 1 : 0.54) *
      (0.31 + rng() * 0.51) *
      (1 + Math.abs(u) * 1.45);
    g.oval([x, 0.847, z], [0.6, 0.03, 0.49], 0x133363, 8, 2);
    g.oval(
      [x, 0.89, z],
      [0.46, height * 0.58, 0.36],
      i % 2 ? 0x21547c : 0x32778b,
      7,
      2,
    );
    for (let j = 0; j < 5; j++) {
      const a = rng() * TAU,
        l = height * (0.67 + 0.54 * rng()),
        coral = i % 3 === 0;
      const p: P = [x, 0.97, z],
        tip: P = [x + 0.43 * cos(a), 0.97 + l, z + 0.38 * sin(a)];
      if (coral) {
        const c = i % 2 ? 0xff6868 : 0xff9b38;
        g.tube(p, tip, 0.065, 0.043, c, 0xffb77a, 5, 2);
        for (const side of [-1, 1]) {
          const joint: P = [
            x + 0.21 * cos(a),
            0.97 + l * 0.45,
            z + 0.17 * sin(a),
          ];
          g.tube(
            joint,
            [joint[0] + side * 0.16, joint[1] + 0.24, joint[2]],
            0.045,
            0.026,
            c,
            0xff9c93,
            5,
            2,
          );
        }
        g.oval(tip, [0.06, 0.077, 0.06], 0xffd18a, 5, 2);
      } else
        g.grid(1, 6, (s, t) => [
          [
            x +
              0.4 * cos(a) * t +
              0.13 * sin(t * 6 + a) +
              (s - 0.5) * 0.18 * sin(Math.PI * t),
            0.88 + l * t,
            z + 0.37 * sin(a) * t,
          ],
          t > 0.7 ? 0x83ebac : 0x11b598,
          2,
          t * 0.075,
        ]);
    }
  }
}
export function exhibits(
  root: T.Group,
  sim: Business,
  only?: Business["floor"]["tanks"][number],
  residents?: number[],
) {
  const panes: T.Mesh[] = [],
    updates: ((time: number) => void)[] = [];
  const models = new Map<number, T.Object3D[]>();
  const pixel = portraits(updates),
    groups = new Map<number, T.Group>();
  const greens = new Map<number, { key: string; mesh?: T.Mesh }>();
  function plant(
    i: number,
    decor: Business["save"]["exhibits"][number]["decor"],
  ) {
    const b = only ?? sim.floor.tanks.find((b) => b.index === i)!;
    const last = greens.get(i),
      key = JSON.stringify(decor);
    if (key === last?.key) return;
    last?.mesh?.geometry.dispose();
    last?.mesh?.removeFromParent();
    if (!decor.length) {
      greens.set(i, { key });
      return;
    }
    const batch = new Blocks();
    ornaments(batch, b, decor);
    const leaf = mesh(batch);
    groups.get(i)!.add(leaf);
    greens.set(i, { key, mesh: leaf });
  }
  function arrange(i: number, x: number, z: number, turn: number) {
    const b = only ?? sim.floor.tanks.find((b) => b.index === i)!,
      g = groups.get(i)!;
    g.rotation.y = (turn * Math.PI) / 2;
    g.position
      .set(x, 0, z)
      .sub(new T.Vector3(b.x, 0, b.z).applyQuaternion(g.quaternion));
  }
  const displays = only
    ? [only]
    : [
        {
          asset: undefined,
          x: 0,
          z: -5,
          w: 15,
          d: 4.8,
          h: 5.35,
          focus: 1,
          index: -1,
        },
        ...sim.floor.tanks,
      ];
  for (const b of displays) {
    const world = new T.Group(),
      g = new Blocks();
    groups.set(b.index, world);
    root.add(world);
    if (b.asset) casing(g, { ...b, asset: b.asset });
    else frame(g, b);
    if (!b.asset) garden(g, b);
    else {
      arrange(b.index, b.x, b.z, b.asset.turn ?? 0);
      plant(b.index, sim.save.exhibits[b.index].decor);
    }
    world.add(mesh(g));
    const coords: number[] = [];
    const rng = random(39);
    for (let j = 0; j < 12 * b.w; j++)
      coords.push(
        (j % 2 ? 1 : -1) * (0.29 + 0.11 * rng()) * b.w,
        rng(),
        (rng() - 0.5) * b.d * 0.44,
      );
    const geo = new T.BufferGeometry().setAttribute(
      "position",
      new T.Float32BufferAttribute(coords, 3),
    );
    const air = new T.Points(
      geo,
      new T.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: { ...shared, h: { value: b.h } },
        vertexShader: `uniform float clock,h;varying float alpha;
 void main(){vec3 p=position;float v=fract(p.y+clock*(.081+.061*fract(p.x*51.)));
 p.y=.91+v*(h-.26);p.x+=.117*sin(v*11.+clock+p.z);alpha=.64*sin(3.14*v);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 gl_PointSize=clamp((14.+24.*fract(position.y*21.))*projectionMatrix[1][1],1.,11.);} `,
        fragmentShader: `varying float alpha;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(.81,1.,1.,alpha*smoothstep(.12,.38,d)*(1.-smoothstep(.39,.5,d)));}`,
      }),
    );
    air.position.set(b.x, 0, b.z);
    air.frustumCulled = false;
    air.layers.set(1);
    world.add(air);
    const glass = pane(b, true);
    glass.userData.index = b.index;
    panes.push(glass);
    world.add(glass, pane(b, false));
    function animal(
      k: number,
      size: number,
      y: number,
      phase: number,
      span: number,
      depth: number,
      rate: number,
    ) {
      const material = skin(k, k === 5),
        fish = new T.Mesh(forms[k]!, material);
      material.uniforms.sun = { value: 0.91 };
      material.uniforms.tankDepth.value = b.d / 2;
      material.uniforms.tankCenter.value = b.z;
      fish.scale.setScalar(size);
      if (size < 0.62) fish.layers.set(1);
      world.add(fish);
      models.get(b.index)?.push(fish);
      updates.push((t) => {
        const a = phase + t * rate;
        fish.position.set(
          b.x + sin(a) * span,
          y + (b.index < 0 ? 0.19 : 0.071) * sin(a * 2 + t * 0.37 + phase),
          b.z + cos(a) * depth,
        );
        fish.rotation.y =
          k === 5 ? a : Math.atan2(sin(a) * depth, cos(a) * span);
        fish.rotation.z = k === 5 ? 0.13 * sin(a) : 0.064 * cos(a * 2);
        material.uniforms.beat.value =
          t * (k === 1 ? 2 : k === 5 ? 2.8 : 5.3) + phase;
        material.uniforms.turn.value =
          k === 5 ? 0 : -0.31 * Math.pow(sin(a), 8);
      });
    }
    if (b.focus === 1) {
      animal(1, 2.64, 3.63, -0.1, 4.03, 0.57, 0.184);
      for (let i = 0; i < 10; i++)
        animal(
          i % 4 ? 3 : 2,
          0.25 + (i % 3) * 0.062,
          1.95 + (i % 4) * 0.28,
          i * 0.31 + 0.31,
          6,
          0.94,
          0.28,
        );
    } else {
      models.set(b.index, []);
      const list = residents ?? sim.save.exhibits[b.index].residents;
      list.forEach((kind, i) => {
        const model = modelOf(kind),
          jelly = model === 5;
        if (!model) {
          models.get(b.index)!.push(pixel(world, b, kind, i, list.length));
          return;
        }
        const scale =
          sim.sample && b.w > 3 && list.length <= 8
            ? jelly
              ? 0.54
              : i
                ? 0.41
                : 0.63
            : jelly
              ? 0.39
              : 0.305;
        animal(
          model,
          scale,
          0.89 + b.h * (0.25 + (0.51 * (i + 0.5)) / list.length),
          i * 2.41,
          (b.w / 2 - scale * 1.32) * (jelly ? 0.59 : 0.93),
          b.d * (jelly ? 0.255 : 0.12 + 0.04 * (i % 4)),
          jelly
            ? 0.18 + (i % 3) * 0.03
            : (1.24 + 0.13 * (i % 5)) / Math.max(2.5, b.w),
        );
      });
    }
  }
  return {
    panes,
    plant,
    arrange,
    groups,
    solo(index: number, slot: number) {
      models
        .get(index)
        ?.forEach((model, i) => (model.visible = slot === -1 || slot === i));
    },
    update(t: number) {
      updates.forEach((fn) => fn(t));
    },
  };
}
