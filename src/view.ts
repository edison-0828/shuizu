import { outfitView } from "./fishing/outfitView";
import { reveal } from "./fishing/reveal";
import { fishingScene } from "./fishing/scene";
import { nurseryView } from "./nurseryView";
import { seas } from "./catalog";
import { region } from "./atlas";
import { garden } from "./garden";
import { ocean } from "./ocean";
import { museum } from "./museum";
import { paintFish } from "./fishArt";
import { Game, netPose, catchPose } from "./game";
import { Fish, clamp } from "./shoal";
const { sin, cos, PI, hypot, abs } = Math;
export const canvas = document.querySelector("canvas")!,
  c = canvas.getContext("2d")!;
c.scale(2, 2);
const reef = new Image(),
  hall = new Image();
reef.src = "assets/reef.png";
hall.src = "assets/museum.png";
const ink = "#0a1e47",
  cream = "#fff0bf",
  gold = "#ffbd38";
function rect(x: number, y: number, w: number, h: number, color: string) {
  c.fillStyle = color;
  c.fillRect(x, y, w, h);
}
function ring(
  x: number,
  y: number,
  r: number,
  color: string,
  w = 1,
  fill = "transparent",
) {
  c.beginPath();
  c.arc(x, y, r, 0, 2 * PI);
  c.fillStyle = fill;
  c.fill();
  c.strokeStyle = color;
  c.lineWidth = w;
  c.stroke();
}
function label(s: string, x: number, y: number, size = 15, color = ink) {
  c.fillStyle = color;
  c.font = "bold " + size + 'px "Microsoft YaHei",sans-serif';
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillText(s, x, y);
}
function box(
  x: number,
  y: number,
  w: number,
  h: number,
  s: string,
  fill = cream,
) {
  for (let [i, color] of [ink, "#fffade", "#d89447", fill].entries()) {
    c.fillStyle = color;
    c.beginPath();
    c.roundRect(x + i * 1.6, y + i * 1.6, w - i * 3.2, h - i * 3.2, 10 - i);
    c.fill();
  }
  label(s, x + w / 2, y + h / 2);
}
function diver(g: Game) {
  const p = g.player,
    t = g.time;
  c.save();
  c.translate(p.x, p.y + sin(t * 3) * 2);
  c.scale(p.dir, 1);
  c.rotate(p.vy * 0.002);
  for (let d of [-1, 1]) {
    c.save();
    c.rotate(sin(t * 7) * d * 0.4);
    rect(-30, 0, 26, 8, ink);
    rect(-36, -2, 14, 8, "#eb8021");
    rect(-36, -2, 14, 4, gold);
    c.restore();
  }
  rect(-20, -11, 23, 20, ink);
  rect(-22, -15, 20, 10, ink);
  rect(-20, -13, 16, 6, "#d3f2ff");
  rect(-17, -13, 4, 6, "#509cc8");
  rect(-12, -2, 13, 6, "#2453ab");
  rect(-9, 2, 17, 5, ink);
  rect(5, 3, 8, 6, gold);
  rect(-4, -21, 24, 24, ink);
  rect(0, -24, 16, 30, ink);
  rect(-2, -18, 25, 15, ink);
  rect(1, -16, 20, 11, gold);
  rect(3, -14, 16, 7, "#18cce4");
  rect(4, -14, 7, 3, "white");
  rect(13, -13, 3, 5, ink);
  rect(13, -2, 8, 5, "#85adcd");
  c.restore();
  for (let i = 0; i < 5; i++) {
    let v = (t * 0.61 + i * 0.2) % 1;
    ring(
      p.x + p.dir * 19 + sin(v * 9) * 5,
      p.y - v * 50,
      1 + v * 2,
      "#ffffff99",
    );
  }
}
function mesh(x: number, y: number, r: number) {
  c.save();
  c.translate(x, y);
  c.rotate(0.78);
  ring(0, 0, r, ink, 5, "#84edff44");
  c.clip();
  for (let i = -6; i <= 6; i++) {
    rect((i * r) / 6, -r, 1, 2 * r, "#fffee274");
    rect(-r, (i * r) / 6, 2 * r, 1, "#fffee274");
  }
  c.restore();
  ring(x, y, r, gold, 2.5);
}
export function render(g: Game) {
  if (g.fishing.open) {
    fishingScene(c, g.fishing, g.effects, !!g.save.quiet);
    if (g.landing.prize) reveal(c, g);
    else if (g.fishing.hud) outfitView(c, g);
    return;
  }
  if (g.nursery.open) return nurseryView(c, g);
  if (g.atlas.page !== "closed") return g.atlas.render(c);
  if (g.watching && g.exhibits.index >= 0) return garden(c, g);
  if (g.watching) return ocean(c, g, true);
  if (!g.sea) return museum(c, g, hall);
  const t = g.time,
    p = g.player;
  c.imageSmoothingEnabled = true;
  c.drawImage(g.sea ? reef : hall, 0, 0, 405, 720);
  region(c, g.zone, g.time);
  c.imageSmoothingEnabled = false;
  for (let i = 1; i < 78; i++) {
    let v = (i * 0.618 + t * 0.028) % 1;
    rect(
      ((i * 137) % 405) + sin(t + i) * 5,
      (g.sea ? 600 : 350) - v * (g.sea ? 490 : 231),
      2,
      i % 3 ? 2 : 4,
      "#ebffff60",
    );
  }
  for (let f of g.fish)
    if (!f.trapped) paintFish(c, f, f.x, f.y, g.sea ? 1 : 1.16);
  for (let b of g.particles) {
    c.globalAlpha = Math.min(1, b.life * 5);
    ring(
      b.x,
      b.y,
      b.drop ? 1 + b.life * 2 : 1.5,
      "#eaffffcc",
      1.1,
      b.drop ? "#cdffffbb" : "transparent",
    );
  }
  for (let q of g.ripples) {
    c.globalAlpha = 1 - q.age / 0.72;
    c.beginPath();
    c.ellipse(q.x, 105, 6 + q.age * 65, 1 + q.age * 6, 0, 0, PI * 2);
    c.strokeStyle = "white";
    c.lineWidth = 2;
    c.stroke();
  }
  c.globalAlpha = 1;
  if (g.sea) {
    diver(g);
    const n = g.net;
    if (n) {
      const { x, y, back, r } = netPose(n, p);
      c.beginPath();
      c.moveTo(p.x, p.y + 5);
      c.quadraticCurveTo((p.x + x) / 2, (p.y + y) / 2 + 10, x, y);
      c.strokeStyle = cream;
      c.lineWidth = 2;
      c.stroke();
      for (const [i, f] of n.hits.entries()) {
        const q = catchPose(n, p, i);
        paintFish(c, f, q.x, q.y, q.scale);
      }
      c.save();
      c.translate(x, y);
      c.rotate(n.age * 0.65);
      const tension = n.hits.reduce(
        (v, f) => v + f.pulse * sin(f.beat) * 0.065,
        0,
      );
      c.scale(1 + tension, 1 - tension);
      mesh(0, 0, r);
      c.restore();
    } else if (g.aim) {
      let { x, y } = g.aim;
      c.setLineDash([6, 4]);
      ring(
        x,
        y,
        g.radius,
        hypot(x - p.x, y - p.y) > 182 ? "#ff8669" : cream,
        2,
        "#aaffff29",
      );
      c.setLineDash([]);
    }
    box(10, 14, 126, 39, seas[g.zone]);
    box(143, 14, 111, 39, "鱼箱  " + g.bag.length + "/10");
    box(310, 14, 85, 39, "返 航");
    rect(17, 51, 145, 16, ink);
    rect(
      20,
      54,
      (139 * Math.max(0, g.oxygen)) / 120,
      10,
      g.oxygen < 20 ? "#ff756c" : "#39f5cd",
    );
    label("O₂  " + Math.max(0, Math.ceil(g.oxygen)) + "s", 89, 59, 12, ink);
    ring(70, 637, 44, cream, 2, "#061c4788");
    ring(70 + g.move.x * 24, 637 + g.move.y * 24, 19, "white", 2, "#53bbda");
    ring(333, 637, 45, ink, 4, gold);
    ring(333, 637, 40, cream, 3);
    label("撒网", 333, 638, 20);
    label("按住蓄力", 333, 698, 13, cream);
    if (t < 9 && !g.net && !g.aim && !g.bag.length) {
      rect(116, 615, 168, 48, "#061c47cf");
      label("左侧摇杆移动", 200, 630, 14, cream);
      label("按住鱼瞄准，松手撒网", 200, 650, 14, "white");
    }
  }
  if (g.until > t) {
    let y = g.sea ? 554 : 400;
    rect(64, y, 277, 35, "#071d44dc");
    label(g.msg, 202, y + 18, 14, cream);
  }
}
