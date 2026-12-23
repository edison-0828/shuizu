import { horizon, ambience } from "./horizon";
import { highlights } from "./sunlit";
import { equipment, gearTap } from "./wideOutfit";
import { habitat } from "./biomes";
import { ornament } from "../reefArt";
import { wave } from "./tide";
const water = new Image();
water.src = "assets/panorama.png";
import type { Game } from "../game";
import { screenFit } from "../viewport";
import { plate } from "../deck";
import { box, type C } from "./pixels";
import { controls } from "./controls";

import { reveal } from "./reveal";
import { seas } from "../catalog";
import { skySea, below } from "./coast";
const layer = document.createElement("canvas");
layer.width = 810;
layer.height = 1440;
const sea = layer.getContext("2d")!;
sea.scale(2, 2);
export function panorama(c: C, t: number, zone: number) {
  const w = screenFit.width;
  if (!zone) skySea(sea, t, zone);
  // Reflect only the unlit shorelines. The sun, boat and rig each appear once.
  const dx = (w - 405) / 2;
  if (zone) {
    c.drawImage(horizon(zone, w), 0, 0, w, 273);
    c.save();
    c.translate(dx, 0);
    ambience(c, t, zone);
    c.restore();
    for (let x = 0; x < w; x += 405) {
      c.save();
      c.translate(x, 0);
      c.globalAlpha = 0.46;
      highlights(c, t, dx + 246 - x);
      c.restore();
    }
    for (let j = 0; j < 840; j++) {
      const d = ((j * 17.33) % 97) / 97;
      box(
        c,
        (j * 77.51 + t * (3 + 8 * d)) % w,
        183 + 82 * d * d,
        3 + 9 * d,
        1,
        zone === 1 ? "#ffe28955" : "#93fdfd55",
      );
    }
  } else {
    c.drawImage(layer, 0, 0, 810, 560, dx, 0, 405, 280);
    for (const side of [-1, 1]) {
      c.save();
      c.translate(side < 0 ? dx : dx + 405, 0);
      c.scale(side, 1);
      for (let i = 0; i < 2; i++) {
        const a = side < 0 ? 0 : 584;
        c.save();
        c.translate((i * dx) / 2, 0);
        if (side > 0 === (i === 0)) {
          c.translate(dx / 2, 0);
          c.scale(-1, 1);
        }
        c.drawImage(layer, a, 0, 226, 560, 0, 0, dx / 2 + 0.5, 280);
        c.restore();
      }
      c.restore();
    }
  }
  c.save();
  c.beginPath();
  c.moveTo(0, 720);
  for (let x = 0; x <= w + 4; x += 3) c.lineTo(x, wave(x - dx, t));
  c.lineTo(w, 720);
  c.closePath();
  c.clip();
  if (!zone) c.drawImage(water, 0, 260, w, 460);
  else habitat(c, zone, t, w);
  below(c, t, zone, w);
  for (let i = 0; i < 12; i++) {
    const x = 44 + i * 119;
    ornament(
      c,
      zone === 2 ? 4 : i % 5,
      x,
      689 + Math.sin(i * 7) * 46,
      0.57 + 0.27 * Math.cos(i * 3),
      t,
      i,
    );
  }
  c.restore();
  for (let x = 0; x < w; x += 2) {
    if (x >= dx && x < dx + 405) continue;
    const y = Math.round(wave(x - dx, t));
    box(c, x, y - 1, 2, 3, "#d6fcff");
    if (Math.sin(x * 0.12 - t) > 0) box(c, x, y + 2, 2, 2, "#8ffaff");
  }
}
export function fishUI(c: C, g: Game) {
  const w = screenFit.width,
    f = g.fishing;
  if (g.outfit.screen && !g.landing.prize) return equipment(c, g);
  if (g.landing.prize) {
    c.save();
    box(c, 0, 0, w, 720, "#04132d88");
    c.translate((w - 405) / 2, 0);
    reveal(c, g);
    c.restore();
    return;
  }
  if (!f.hud) return;
  plate(c, 23, 20, 144, 58, "‹ 返航");
  plate(c, w / 2 - 123, 18, 246, 60, seas[g.zone]);
  plate(c, w - 252, 20, 116, 58, g.save.quiet ? "开声音" : "静音");
  plate(c, w - 124, 20, 104, 58, "隐藏");
  if (g.outfit.available) {
    plate(c, 26, 613, 149, 76, "海域");
    plate(c, 192, 613, 149, 76, "装备");
  }
  c.save();
  c.translate(w - 237, 692);
  c.scale(1.4, 1.4);
  c.translate(-202, -693);
  controls(c, f.duel);
  c.restore();
}
export function fishingTap(
  g: Game,
  x: number,
  y: number,
  id: number,
  watch: (i: number) => void,
) {
  const w = screenFit.width,
    f = g.fishing,
    local = x - (w - 405) / 2;
  if (g.landing.prize) {
    g.landing.down(local, y, watch);
    return;
  }
  if (!f.hud) {
    f.hud = true;
    return;
  }
  if (g.outfit.screen) return gearTap(g, x, y);
  if (y < 88) {
    if (x < 175) g.returnFromFishing();
    else if (x > w - 130) f.hud = false;
    else if (x > w - 260) g.sound.toggle();
    else if (Math.abs(x - w / 2) < 130) g.outfit.down(200, 30);
  } else if (g.outfit.available && y > 598 && x < 353)
    g.outfit.down(x < 185 ? 50 : 350, 651);
  else if (y > 530 || ["fight", "bite"].includes(f.duel.phase))
    f.duel.press(id);
}
