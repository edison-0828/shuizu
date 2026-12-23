import { returnView } from "./returnView";
import { goalView } from "./goalView";
import { previewScore, interiorReport } from "./interiorReport";
import { bayMarkers } from "./expansionArt";
import { deck, plate } from "./deck";
import { mapLeft, mapTop, screenFit } from "./viewport";
import { interior, objectArt } from "./interiorArt";
import { step, box, label, brass, cream, ink } from "./fishing/pixels";
import { growthView, crest } from "./growthArt";
import { wingOf } from "./ranks";
import { showReport, placard } from "./spotlight";
import { seabed } from "./seabed";
import { person } from "./visitors";
import { kiosk, frame } from "./hallArt";
import { scene } from "./garden";
import { ocean } from "./ocean";
import type { Game } from "./game";
import { X, Y, Tank } from "./hall";
type C = CanvasRenderingContext2D;
function tank(c: C, g: Game, t: Tank, i: number) {
  const h = g.hall,
    l = t.level,
    x = X(t.col),
    y = Y(t.row),
    time = g.time;
  c.save();
  c.translate(x, y);
  frame(c, l, i, time, () => {
    c.save();
    c.translate(-40, -78);
    if (g.exhibits.list[i]) scene(c, g, i, 80, 62, true);
    else seabed(c, 80, 62, true);
    c.restore();
  });
  if (h.wing) crest(c, h.wing, time);
  const power = h.rep.power(i);
  if (power && !h.preview) placard(c, power, time);
  if (h.selected === i) {
    c.lineWidth = 2;
    c.strokeStyle = h.preview ? (h.valid ? "#6bff9a" : "#ff5353") : "#ffffbe";
    c.strokeRect(-48, -88, 96, 92);
  }
  c.restore();
}
export function museum(c: C, g: Game, bg: HTMLImageElement) {
  const h = g.hall,
    t = g.time,
    s = g.save;
  const W = screenFit.width,
    L = mapLeft(),
    cam = h.camera,
    zoom = cam.overview ? cam.zoom : 1;
  const gradient = c.createLinearGradient(0, 0, 0, 720);
  gradient.addColorStop(0, "#114c68");
  gradient.addColorStop(1, "#041630");
  c.fillStyle = gradient;
  c.fillRect(0, 0, W, 720);
  for (let i = 0; i < W; i += 24)
    for (let j = 0; j < 720; j += 24) box(c, i, j, 2, 2, "#6ed9ef33");
  c.save();
  c.translate(L, mapTop);
  step(c, -4, -4, 829, 646, brass, 5);
  box(c, 0, 0, 821, 638, ink);
  c.beginPath();
  c.rect(0, 0, 821, 638);
  c.clip();
  c.translate(410.5 * (1 - zoom), cam.overview ? 0 : -cam.offset);
  c.scale(zoom, zoom);
  interior(c, g, bg);
  ocean(c, g, false, 773);
  for (const x of [8, 795]) {
    box(c, x, 16, 17, 174, ink);
    box(c, x + 3, 21, 11, 163, "#ae7244");
    box(c, x + 5, 21, 3, 163, brass);
    for (const y of [18, 93, 174]) step(c, x - 3, y, 23, 10, brass);
  }
  bayMarkers(c, g);
  if (h.preview)
    for (let i = 0; i < 29; i++)
      for (let j = 1; j < h.lastRow; j++)
        box(c, X(i) - 12, Y(j) - 12, 24, 24, "#a6fff83d");
  const layers: { y: number; draw: () => void }[] = [];
  h.tanks.forEach((v, i) => {
    if (
      !h.camera.overview &&
      (Y(v.row) < h.camera.offset - 10 || Y(v.row) > h.camera.offset + 740)
    )
      return;
    if (wingOf(v) === h.wing && (!h.preview || h.selected !== i))
      layers.push({ y: Y(v.row), draw: () => tank(c, g, v, i) });
  });
  h.items.forEach((a, i) =>
    layers.push({
      y: Y(a.row),
      draw: () => {
        objectArt(c, a.kind, X(a.col), Y(a.row), t, h.wing);
        if (g.designer.open && g.designer.selected === i)
          label(c, "▼", X(a.col), Y(a.row) - 63, 15, brass);
      },
    }),
  );
  if (!g.designer.open)
    h.guests.forEach((v) => layers.push({ y: v.sy, draw: () => person(c, v) }));

  layers.push({
    y: 493 + h.extra,
    draw: () => {
      c.save();
      c.translate(208, h.extra);
      kiosk(
        c,
        t,
        h.guests.some((v) => v.phase === "pay")
          ? 0.5 + 0.5 * Math.sin(t * 5)
          : 0,
      );
      c.restore();
    },
  });
  layers.sort((a, b) => a.y - b.y).forEach((l) => l.draw());
  if (h.preview) tank(c, g, h.preview, h.selected);

  if (!g.designer.open)
    for (const a of h.floats)
      label(c, a.text, a.x, a.y - 36 + a.life * 20, 19, cream);
  for (const f of h.flashes)
    if (f.scenic || f.gain) {
      c.save();
      c.globalAlpha = Math.min(1, (1.02 - f.age) * 3);
      const y = f.y - f.age * 35;
      step(c, f.x - 40, y - 13, 80, 26, ink, 4);
      label(
        c,
        f.scenic ? (f.gain ? "造景 +1" : "造景照") : "♥ +" + f.gain,
        f.x,
        y,
        16,
        f.scenic ? "#85f6db" : brass,
      );
      c.restore();
    }
  c.restore();
  deck(g, () => {}, c);
  if (g.designer.open) previewScore(c, g);
  else if (g.until > t) plate(c, W / 2 - 184, 94, 368, 52, g.msg);
  if (g.returns.open) return returnView(c, g);
  if (g.journal.open) return goalView(c, g);
  if (g.growth.open || h.reportOpen) {
    box(c, 0, 0, W, 720, "#021129a6");
    if (h.reportOpen) interiorReport(c, g);
    c.save();
    c.translate((W - 405) / 2, 0);
    if (g.growth.open) growthView(c, g);
    else showReport(c, g);
    c.restore();
  }
}
