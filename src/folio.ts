import { archiveView } from "./life/archiveView";
import type { Game } from "./game";
import { screenFit } from "./viewport";
import { type C, box, step, cream, label, brass } from "./fishing/pixels";
import { nurseryView } from "./nurseryView";
const sheet = document.createElement("canvas");
sheet.width = 810;
sheet.height = 1440;
const b = sheet.getContext("2d")!;
b.scale(2, 2);
const backdrop = new Image();
backdrop.src = "assets/panorama.png";
function leaves(g: Game) {
  const center = screenFit.width / 2;
  if (g.atlas.card || g.atlas.page === "map")
    return [{ x: center - 202.5, y: 0, start: 0, end: 720, k: 1 }];
  const cut = 452,
    k = 1.36;
  return [
    { x: center - 12 - 405 * k, y: (720 - cut * k) / 2, start: 0, end: cut, k },
    {
      x: center + 12,
      y: (720 - (720 - cut) * k) / 2 + 25,
      start: cut,
      end: 720,
      k,
    },
  ];
}
export function bookPoint(g: Game, x: number, y: number) {
  if (
    !g.atlas.card &&
    g.atlas.page === "book" &&
    y >= 582 &&
    y < 655 &&
    x >= screenFit.width / 2 + 12 &&
    x <= screenFit.width / 2 + 563
  ) {
    g.atlas.archive.show(g);
    return;
  }
  const pages = leaves(g);
  if (pages.length === 2) {
    const p = pages[1],
      i = Math.floor((x - p.x) / 138);
    if (y >= p.y - 74 && y < p.y - 8 && i >= 0 && i < 4)
      return { x: 0, y: 0, shelf: i };
  }
  for (const p of pages) {
    const u = (x - p.x) / p.k,
      v = (y - p.y) / p.k + p.start;
    if (u >= 0 && u < 405 && v >= p.start && v < p.end) return { x: u, y: v };
  }
}
export function folio(c: C, g: Game) {
  const w = screenFit.width;
  c.drawImage(backdrop, 0, 0, w, 720);
  box(c, 0, 0, w, 720, "#001d3e9d");
  if (g.nursery.open) return nurseryView(c, g, backdrop);
  if (g.atlas.archive.open) return archiveView(c, g, backdrop);
  b.clearRect(0, 0, 405, 720);
  g.atlas.render(b);
  const pages = leaves(g);
  for (const p of pages) {
    const width = 405 * p.k,
      height = (p.end - p.start) * p.k;
    step(c, p.x - 5, p.y - 5, width + 10, height + 10, brass, 6);
    c.drawImage(
      sheet,
      0,
      p.start * 2,
      810,
      (p.end - p.start) * 2,
      p.x,
      p.y,
      width,
      height,
    );
  }
  if (pages.length === 2) {
    const p = pages[1];
    step(c, p.x, 589, 548, 60, brass, 6);
    step(c, p.x + 3, 592, 542, 54, "#103b57", 4);
    label(
      c,
      "个体档案    ·    " + (g.save.individuals?.length ?? 0) + " 只     ›",
      p.x + 274,
      619,
      23,
      cream,
    );
    ["珊瑚邻居", "奇鳍异彩", "浮游奇遇", "虾蟹贝类"].forEach((name, i) => {
      const active = g.atlas.shelf === i,
        x = p.x + 138 * i,
        y = p.y - 72;
      step(c, x, y, 133, 56, active ? brass : "#44768a", 5);
      if (!active) step(c, x + 2, y + 2, 129, 52, "#092b48", 4);
      label(c, name, x + 66, y + 28, 21, active ? "#081c39" : cream);
    });
  }
}
