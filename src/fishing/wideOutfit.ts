import { screenFit } from "../viewport";
import { type C, box, label, cream, brass, step } from "./pixels";
import { plate } from "../deck";
import { outfitView } from "./outfitView";
import { items } from "./gear";
import type { Game } from "../game";
const panel = document.createElement("canvas");
panel.width = 810;
panel.height = 1440;
const draw = panel.getContext("2d")!;
draw.scale(2, 2);
function regions(gear: boolean) {
  const mid = screenFit.width / 2;
  if (!gear)
    return [0, 1, 2].map((i) => ({
      x: mid - 559 + 378 * i,
      y: 238,
      u: 24,
      v: 104 + 173 * i,
      w: 357,
      h: 164,
      k: 1.02,
    }));
  return [
    { x: mid - 548, y: 60, u: 17, v: 33, w: 371, h: 432, k: 1.37 },
    { x: mid + 22, y: 302, u: 21, v: 468, w: 364, h: 202, k: 1.4 },
  ];
}
export function equipment(c: C, g: Game) {
  const o = g.outfit,
    gear = o.screen === "gear",
    mid = screenFit.width / 2;
  box(c, 0, 0, mid * 2, 720, "#031a37ba");
  draw.clearRect(0, 0, 405, 720);
  outfitView(draw, g);
  if (!gear) {
    plate(c, 34, 34, 142, 60, "‹ 返回");
    label(c, "选择海域", mid, 146, 39, cream);
    label(c, "选择一片海域，立即启航", mid, 488, 24, cream);
  } else {
    label(c, items[o.tab][o.selected], mid + 275, 227, 32, brass);
  }
  for (const r of regions(gear)) {
    step(c, r.x - 5, r.y - 5, r.w * r.k + 10, r.h * r.k + 10, brass, 6);
    c.drawImage(
      panel,
      r.u * 2,
      r.v * 2,
      r.w * 2,
      r.h * 2,
      r.x,
      r.y,
      r.k * r.w,
      r.k * r.h,
    );
  }
}
export function gearTap(g: Game, x: number, y: number) {
  if (g.outfit.screen === "sea" && x < 195 && y < 110) {
    g.outfit.screen = null;
    return;
  }
  for (const r of regions(g.outfit.screen === "gear")) {
    const u = (x - r.x) / r.k,
      v = (y - r.y) / r.k;
    if (u >= 0 && u <= r.w && v >= 0 && v <= r.h) {
      g.outfit.down(r.u + u, r.v + v);
      return;
    }
  }
}
