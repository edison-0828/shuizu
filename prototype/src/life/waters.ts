import * as T from "three";
import type { Voyage } from "./voyage";
import { forms } from "../species";
import { skin } from "../material";
import { shared } from "../light";
import { fishingScene } from "../../../src/fishing/scene";
import { controls } from "../../../src/fishing/controls";
import { fishUI } from "../../../src/fishing/wide";
import { plate } from "../../../src/deck";
import { seas } from "../../../src/catalog";
import { screenFit } from "../../../src/viewport";
import { folio } from "../../../src/folio";

type C = CanvasRenderingContext2D;
const { sin, cos } = Math;
// A transparent Three.js shoal pass between the original panorama and the HUD.
// Coordinates are in world metres, the visible vertical slice is 10 metres.
export function waters(renderer: T.WebGLRenderer) {
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-9, 9, 5, -5, 0.1, 80);
  camera.position.z = 24;
  const shoals = Array.from({ length: 3 }, (_, z) =>
    Array.from({ length: z === 2 ? 8 : 10 }, (_, i) => {
      const k =
        z === 0 ? (i < 6 ? 2 : 3) : z === 1 ? (i < 6 ? 3 : 5) : i < 4 ? 5 : 3;
      const m = skin(k, true),
        fish = new T.Mesh(forms[k]!, m);
      m.depthWrite = true;
      m.uniforms.sun = { value: z === 2 ? 0.78 : 0.98 };
      m.uniforms.visibility.value = 0.84;
      scene.add(fish);
      return fish;
    }),
  );
  renderer.setClearColor(0x000000, 0);
  function wildlife(c: C, v: Voyage) {
    const t = v.fishing.time,
      w = screenFit.width,
      zone = v.zone;
    const edge = w / 144;
    camera.left = -edge;
    camera.right = edge;
    camera.updateProjectionMatrix();
    shared.clock.value = t;
    for (const [z, actors] of shoals.entries()) {
      actors.forEach((m, i) => {
        m.visible = zone === z;
        if (!m.visible) return;
        const jelly = m.material.uniforms.kind.value === 5;
        const right = i >= (z === 2 ? 4 : 6),
          side = right ? 1 : -1;
        const j = right ? i - (z === 2 ? 4 : 6) : i;
        const phase =
          t * (jelly ? 0.24 : 0.46) + j * 0.082 + z * 2 + side * 1.5;
        const span = edge * 0.152,
          sweep = sin(phase) * span;
        const x =
          side *
          (edge * 0.54 +
            sweep +
            ((j % 3) - 1) * 0.79 +
            0.36 * Math.floor(j / 3));
        const y =
          -1.38 -
          0.3 * (j % 3) -
          0.63 * Math.floor(j / 3) -
          0.46 * Number(right) +
          0.23 * sin(phase * 2) +
          0.091 * cos(i * 1.26 + t * 1.9) +
          0.052 * sin(phase * 3 + i);
        const depth = 0.85 + 0.45 * sin(i * 5) + 0.18 * cos(phase);
        m.position.set(x, y, -1.5 - depth * 2.1 + cos(phase) * 0.45);
        m.scale.setScalar((jelly ? 0.345 : 0.314) * (0.83 + depth * 0.24));
        m.rotation.y = jelly
          ? phase
          : Math.atan2(0.45 * sin(phase), side * span * cos(phase));
        m.rotation.z = jelly ? 0.14 * cos(t + i) : 0.12 * sin(phase * 1.6);
        m.material.uniforms.beat.value =
          t * (jelly ? 2.1 : 5.8) + i * 2 + 0.42 * sin(t * 2 + i);
        m.material.uniforms.turn.value = jelly
          ? 0
          : -0.38 * side * sin(phase) ** 6;
      });
    }
    renderer.render(scene, camera);
    c.drawImage(renderer.domElement, 0, 0, w, 720);
    // Pinprick plankton and slow buoyant ribbons around the two reefs.
    for (let i = 0; i < 55; i++) {
      const u = ((i * 23 + t * (7 + (i % 8))) % 300) / 300;
      const x =
        (i % 2 ? w * 0.77 : w * 0.06) +
        w * 0.17 * (0.5 + 0.5 * sin(i * 37)) +
        sin(u * 12 + i) * 8;
      const y = 620 - u * 285;
      c.fillStyle = "rgba(187,249,255," + 0.52 * sin(Math.PI * u) + ")";
      c.fillRect(Math.floor(x), Math.floor(y), i % 4 === 0 ? 3 : 2, 2);
    }
  }
  return (c: C, v: Voyage) => {
    const w = screenFit.width,
      f = v.fishing;
    c.save();
    c.imageSmoothingEnabled = false;
    c.fillStyle = "#07243d";
    c.fillRect(0, 0, w, 720);
    if (!f.open) {
      // folio also serves the nursery, whose model is absent in the book.
      folio(c, v.pages);
    } else {
      fishingScene(c, f, v.effects);
      wildlife(c, v);
      if (v.landing.prize || v.outfit.screen) {
        if (["tanks", "swap"].includes(v.landing.screen)) {
          c.fillStyle = "#031732a8";
          c.fillRect(0, 0, w, 720);
        } else fishUI(c, v.legacy);
      } else if (f.hud) {
        plate(c, 23, 20, 144, 58, "‹ 返航");
        plate(c, w / 2 - 123, 18, 246, 60, seas[v.zone]);
        plate(c, w - 124, 20, 104, 58, "隐藏");
        if (v.outfit.available) {
          plate(c, 26, 613, 149, 76, "海域");
          plate(c, 192, 613, 149, 76, "装备");
        }
        c.translate(w - 237, 692);
        c.scale(1.4, 1.4);
        c.translate(-202, -693);
        controls(c, f.duel);
      }
    }
    c.restore();
  };
}
