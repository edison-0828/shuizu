import type { Game } from "./game";
import { screenFit } from "./viewport";
import { type C, label, cream, brass, box } from "./fishing/pixels";
import { button } from "./hatchery/art";
import { pairView } from "./hatchery/pairView";
import { incubator } from "./hatchery/incubator";
import { glint } from "./hatchery/eggArt";
export function nurseryView(c: C, g: Game, bg: HTMLImageElement) {
  c.save();
  box(c, 0, 0, screenFit.width, 720, "#03153785");
  c.translate(screenFit.width / 2 - 550, 0);
  button(c, 3, 30, 150, 54, "‹ 展厅");
  const b = g.nursery.brood;
  label(c, b ? "繁育盲盒" : "繁育室", 550, 53, 34, cream);
  for (const d of [-1, 1]) {
    box(c, 550 + d * 142 - 36, 52, 72, 2, "#ffdf9577");
    glint(c, 550 + d * 96, 53, 10, brass);
  }
  label(
    c,
    "第  " + (Math.floor(g.save.hatched / 3) + 1) + "  窝",
    1008,
    56,
    22,
    cream,
  );
  if (b) incubator(c, g, bg);
  else pairView(c, g, bg);
  c.restore();
}
