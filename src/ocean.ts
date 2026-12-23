import { shafts, caustics, plankton } from "./seabed";
import { drawFood, formation, type Feeding } from "./feeding";
import { whale, whalePose } from "./whale";
import type { Game } from "./game";
const { sin, cos, PI } = Math;
const bg = new Image(),
  wide = new Image();
wide.src = "assets/panorama.png";
bg.src = "assets/ocean.png";
type C = CanvasRenderingContext2D;
// Followers sample the same path with different delays and lateral offsets.
function school(
  water: Feeding,
  c: C,
  t: number,
  id: number,
  height: number,
  width: number,
) {
  const full = height === 720,
    near = id === 1;
  for (let j = 0; j < (near ? 19 : 14); j++) {
    const home = formation(t, id, j),
      scout = water.scouts.find((f) => f.id === id && f.j === j);
    const u = Math.min(1, (scout?.returning ?? 0) / 4),
      blend = u * u * (3 - 2 * u);
    function mix(k: "x" | "y" | "pitch" | "face") {
      return scout ? scout[k] + (home[k] - scout[k]) * blend : home[k];
    }
    const x = (mix("x") * width) / 405,
      y = (mix("y") * height) / 720,
      phase = j * 8.9;
    const size =
      (0.85 + sin(j * 18) * 0.17) * (full ? 1.3 : 0.68) * (near ? 1.1 : 0.81);
    c.save();
    c.translate(x, y);
    c.scale(size, size);
    const face = mix("face");
    c.rotate(mix("pitch"));
    c.scale(Math.sign(face) * (0.26 + 0.74 * Math.abs(face)), 1);
    const flick = sin(phase + t * 10) * 1.8;
    c.fillStyle = id === 2 ? "#76e8ff" : near ? "#ff9d27" : "#ffdc51";
    c.beginPath();
    c.moveTo(-4, 0);
    c.lineTo(-9, flick - 3);
    c.lineTo(-7, flick);
    c.lineTo(-9, flick + 3);
    c.closePath();
    c.fill();
    c.beginPath();
    c.moveTo(-5, 0);
    c.lineTo(-2, -2.5);
    c.lineTo(-3, -3.7);
    c.lineTo(2, -2.7);
    c.lineTo(6, 0);
    c.lineTo(2, 2.7);
    c.lineTo(-2, 2.1);
    c.closePath();
    c.fill();
    if (full) {
      c.strokeStyle = near ? "#772f487a" : "#084a87a1";
      c.lineWidth = 0.64;
      c.stroke();
      c.fillStyle = id === 2 ? "#bfffff" : "#ffed94";
      c.fillRect(-6, flick * 0.33 - 0.5, 2, 0.89);
      c.fillStyle = id === 2 ? "#347fbb" : "#c3523b";
      c.fillRect(-1, 0, 2.2, 1.5);
      c.fillRect(1, -1.6, 0.6, 2);
    }
    c.fillStyle = id === 2 ? "#2588c4" : near ? "#e55c23" : "#eb8b24";
    c.fillRect(-3, -1, 5, 1);
    c.fillStyle = "#fff8bc";
    c.fillRect(-3, -2, 6, 0.82);
    c.fillRect(-1, 1, 4, 1);
    c.fillStyle = "#134373";
    c.fillRect(3, -1, 1.5, 1.5);
    if (full) {
      c.fillStyle = "#efffff";
      c.fillRect(3, -1, 0.63, 0.6);
    }
    c.restore();
  }
}
export function light(c: C, t: number, width: number, height: number) {
  shafts(c, t, width, height);
  caustics(c, t, width, height, 0.855);
  plankton(c, t, width, height);
}
export function ocean(c: C, g: Game, full = false, span = 357) {
  const width = full ? c.canvas.width / 2 : span,
    height = full ? 720 : span > 400 ? 176 : 145,
    t = g.time;
  c.save();
  if (!full) {
    c.translate(24, span > 400 ? 12 : 43);
    c.beginPath();
    c.roundRect(0, 0, width, height, [23, 23, 2, 2]);
    c.clip();
  }
  c.imageSmoothingEnabled = true;
  if (!full && span > 400)
    c.drawImage(
      wide,
      0,
      wide.height * 0.24,
      wide.width,
      wide.height * 0.46,
      0,
      0,
      width,
      height,
    );
  else c.drawImage(width > height ? wide : bg, 0, 0, width, height);
  shafts(c, t, width, height);
  caustics(c, t, width, height, 0.865);
  school(g.mainWater, c, t, 0, height, width);
  school(g.mainWater, c, t, 2, height, width);
  c.save();
  if (!full)
    c.translate(
      span > 400 ? whalePose(t).x * (span / 405 - 1) : -24,
      span > 400 ? -27 : -43,
    );
  else {
    const p = whalePose(t),
      zoom = Math.min(1.7, width / 405);
    c.translate((p.x * width) / 405, 344);
    c.scale(zoom, zoom);
    c.translate(-p.x, -344);
  }
  whale(c, t, full);
  c.restore();
  school(g.mainWater, c, t, 1, height, width);
  plankton(c, t, width, height);
  drawFood(c, g.mainWater, width, height, t, full && g.controlsUntil > t);
  if (!full) {
    c.beginPath();
    c.roundRect(0, 0, width, height, [23, 23, 2, 2]);
    c.lineWidth = 3;
    c.strokeStyle = "#60def7";
    c.stroke();
    c.fillStyle = "#081e46b5";
    c.fillRect(width - 74, height - 26, 69, 22);
    c.font = 'bold 12px "Microsoft YaHei"';
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillStyle = "#fff7ce";
    c.fillText("全屏观赏", width - 40, height - 15);
  } else if (g.controlsUntil > t) {
    c.globalAlpha = Math.min(1, (g.controlsUntil - t) * 2);
    c.fillStyle = "#062743c9";
    c.beginPath();
    c.roundRect(15, 18, 105, 40, 12);
    c.fill();
    c.fillStyle = "white";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.font = 'bold 15px "Microsoft YaHei"';
    c.fillText("‹  返回展厅", 67, 38);
    c.font = '13px "Microsoft YaHei"';
    c.fillStyle = "#05264caf";
    c.beginPath();
    c.roundRect(width / 2 - 71, 670, 142, 30, 12);
    c.fill();
    c.fillStyle = "white";
    c.fillText("轻触画面隐藏按钮", width / 2, 685);
  }
  c.restore();
}
