import { Archive } from "./life/archive";
import { bottomDweller } from "./life/registry";
import { face } from "./fishing/cardArt";
import { discovered, quality, ranks } from "./fishing/prize";
import { sampleSwim } from "./swim";
import { ornament } from "./garden";
import {
  entries,
  total,
  morphs,
  accents,
  kinds,
  seas,
  speciesCount,
} from "./catalog";
import { Fish } from "./shoal";
import { paintFish } from "./fishArt";
import { whale } from "./whale";
import { light } from "./ocean";
import type { Game } from "./game";
const backdrop = new Image();
backdrop.src = "assets/panorama.png";
const icons = entries.map((_, i) => {
  let f = new Fish(i, 0, 0, 1);
  f.size = 1;
  return f;
});
type C = CanvasRenderingContext2D;
// Stagger the thumbnails over four frames. The large preview always runs at full speed.
const previews = Array.from({ length: 12 }, () => {
  const canvas = document.createElement("canvas");
  canvas.width = 172;
  canvas.height = 100;
  const ctx = canvas.getContext("2d")!;
  ctx.scale(2, 2);
  return { canvas, ctx, kind: -1, frame: -1 };
});
const navy = "#071f42",
  paper = "#fff0c6",
  gold = "#ffce62",
  aqua = "#73f4e4";
function txt(c: C, s: string, x: number, y: number, size = 14, color = paper) {
  c.fillStyle = color;
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.font = "bold " + size + 'px "Microsoft YaHei",sans-serif';
  c.fillText(s, x, y);
}
function panel(
  c: C,
  x: number,
  y: number,
  w: number,
  h: number,
  fill: string,
  stroke = navy,
) {
  c.fillStyle = fill;
  c.strokeStyle = stroke;
  c.lineWidth = 2;
  c.beginPath();
  c.roundRect(x, y, w, h, 6);
  c.fill();
  c.stroke();
  c.fillStyle = "#ffffff22";
  c.fillRect(x + 4, y + 2, w - 8, 2);
}
export function region(c: C, zone: number, time: number) {
  if (!zone) return;
  c.fillStyle = zone === 1 ? "#b126aa3b" : "#009c6d53";
  c.fillRect(0, 108, 405, 612);
  for (let i = 0; i < 12; i++) {
    const side = i % 2 === 0 ? 1 : -1;
    ornament(
      c,
      zone === 1 ? (i % 3 ? 0 : 3) : i % 3 ? 1 : 4,
      202 + side * (156 + Math.sin(i * 7) * 34),
      455 + 17 * i,
      (zone === 1 ? 0.52 : 1.18) + 0.23 * Math.sin(i * 4),
      time + i,
    );
  }
}
export class Atlas {
  page: "closed" | "book" | "map" = "closed";
  card = false;
  shelf = 0;
  index = 0;
  archive = new Archive();
  morph = 0;
  get rare() {
    return this.morph > 0;
  }
  model = new Fish(0, 172, 236, 1);
  constructor(private g: Game) {
    this.model.size = 1;
  }
  select(i: number) {
    this.index = i;
    if (i < total) this.shelf = Math.floor(i / 12);
    if (i === total) this.morph = 0;
    this.model = new Fish(i + this.morph * total, 172, 236, 1);
    this.model.size = 1;
    if (bottomDweller(i)) this.model.y = 320;
  }
  step(dt: number) {
    if (this.page === "book" && this.index !== total)
      this.model.update(dt, [this.model], false, () => {});
  }
  close() {
    if (this.archive.open) {
      this.archive.open = false;
      return;
    }
    if (this.card) {
      this.card = false;
      return;
    }
    this.page = "closed";
  }
  down(x: number, y: number) {
    if (this.card) {
      this.card = false;
      return;
    }

    if (
      this.page === "book" &&
      this.index !== total &&
      x > 205 &&
      y >= 97 &&
      y < 144 &&
      this.g.save.best?.[this.model.k]
    ) {
      this.card = true;
      return;
    }
    if (y < 65 && x < 92) {
      this.close();
      return;
    }
    if (this.page === "map") {
      const z = Math.floor((y - 132) / 165);
      if (z >= 0 && z < 3 && x > 20 && x < 385 && y - 132 - z * 165 < 146)
        this.g.goFishing(z);
      return;
    }
    if (y < 65 && x > 303) {
      this.select(this.index === total ? this.shelf * 12 : total);
      return;
    }
    if (y >= 284 && y < 333 && this.index !== total) {
      this.morph = Math.max(0, Math.min(3, Math.floor((x - 12) / 96)));
      this.select(this.index);
      return;
    }
    if (y >= 384 && y <= 432 && this.index !== total) {
      const zones = entries[this.index].zones;
      for (let j = 0; j < zones.length; j++)
        if (Math.abs(x - 162 - j * 143) < 69) this.g.goFishing(zones[j]);
      return;
    }
    const col = Math.floor((x - 12) / 96),
      row = Math.floor((y - 459) / 78);
    if (row >= 0 && row < 3 && col >= 0 && col < 4)
      this.select(this.shelf * 12 + row * 4 + col);
  }
  render(c: C) {
    const g = this.g,
      s = discovered(g.save),
      t = g.time;
    c.save();
    c.fillStyle = navy;
    c.fillRect(0, 0, 405, 720);
    panel(c, 12, 14, 73, 38, paper);
    txt(c, "‹ 展厅", 48, 33, 15, navy);
    if (this.page === "map") {
      txt(c, "选择海域", 203, 35, 21);
      txt(c, "每片海域都有专属物种和稀有花色", 202, 91, 14, aqua);
      seas.forEach((name, z) => {
        const y = 132 + 165 * z;
        panel(
          c,
          18,
          y,
          369,
          145,
          ["#15547d", "#553963", "#105c62"][z],
          "#eac689",
        );
        txt(c, name, 101, y + 28, 18);
        txt(c, "出发  ›", 339, y + 28, 16, gold);
        const ids = entries
          .map((e, i) => (e.zones.includes(z) ? i : -1))
          .filter((i) => i >= 0)
          .slice(0, 6);
        ids.forEach((id, j) => {
          const f = icons[id];
          f.k = id;
          sampleSwim(f, t, 1, j);
          paintFish(c, f, 22 + ((j + 0.5) * 361) / ids.length, y + 77, 0.82);
          txt(
            c,
            entries[id].name,
            22 + ((j + 0.5) * 361) / ids.length,
            y + 115,
            ids.length > 6 ? 10 : 11,
          );
        });
      });
      txt(c, "起鱼后自动收录，放生也会保留纪录", 202, 662, 14);
      c.restore();
      return;
    }
    const guest = this.index === total,
      e = entries[this.index],
      id = this.model.k;
    if (this.card && g.save.best?.[id]) {
      txt(c, "最高分收藏卡", 202, 56, 22, gold);
      face(c, g.save.best[id]!, icons[this.index], t, 4, false, false);
      txt(c, "轻触返回图鉴", 202, 619, 16, aqua);
      c.restore();
      return;
    }
    txt(c, "海洋图鉴", 202, 33, 21);
    panel(c, 313, 14, 80, 38, gold);
    txt(c, guest ? "物种" : "鲸鲨", 353, 33, 15, navy);
    txt(
      c,
      "物种  " +
        speciesCount(s) +
        " / " +
        total +
        "     ·     花色  " +
        s.filter(Boolean).length +
        " / " +
        kinds.length,
      202,
      75,
      14,
      aqua,
    );
    c.save();
    c.beginPath();
    c.roundRect(13, 97, 379, 180, 9);
    c.clip();
    c.drawImage(backdrop, 12, 96, 381, 182);
    c.translate(0, 96);
    light(c, t, 405, 180);
    if (guest) {
      c.translate(202, 92);
      c.scale(0.82, 0.82);
      c.translate(-202, -344);
      whale(c, t, true);
    } else {
      let f = this.model;
      const bed = bottomDweller(this.index);
      if (bed) {
        c.fillStyle = "#07184466";
        c.beginPath();
        c.ellipse(202 + (f.x - 202) * 0.47, 167, 52, 5, 0, 0, Math.PI * 2);
        c.fill();
      }
      paintFish(
        c,
        f,
        202 + (f.x - 202) * 0.47,
        bed ? 132 + (f.y - 320) * 0.67 : 93 + (f.y - 232) * 0.11,
        this.index >= 12
          ? 2.84
          : this.index === 6
            ? 2.45
            : this.index === 8
              ? 2.75
              : this.index === 10
                ? 2.86
                : 3.22,
      );
    }
    c.restore();
    panel(c, 23, 105, guest ? 88 : 100, 24, "#082644cf");
    txt(
      c,
      guest
        ? "镇馆生物"
        : s[id]
          ? g.save.stock[id]
            ? "在馆 × " + g.save.stock[id]
            : "已收录 · 放生"
          : "未收录 · 预览",
      guest ? 67 : 73,
      117,
      12,
      guest || s[id] ? gold : paper,
    );
    const best = g.save.best?.[id];
    if (!guest && best) {
      panel(c, 215, 105, 166, 24, "#082644e6");
      txt(
        c,
        ranks[quality(best.score)] + " · 最高 " + best.score + " 分 ›",
        298,
        117,
        13,
        gold,
      );
    }
    if (!guest) {
      morphs.forEach((name, j) => {
        const active = j === this.morph,
          x = 13 + j * 96,
          tone = accents[j],
          owned = s[this.index + j * total];
        panel(
          c,
          x,
          289,
          91,
          39,
          active ? tone : "#183e61",
          active ? "#fff1bc" : "#38698a",
        );
        txt(
          c,
          (owned ? "✓ " : "") + name,
          x + 45,
          309,
          15,
          active ? navy : tone,
        );
      });
    } else txt(c, "我的水族世界  ·  主缸常驻", 202, 308, 15, gold);
    panel(c, 12, 339, 381, 105, paper, "#d9a049");
    txt(
      c,
      guest ? "鲸鲨" : this.morph === 1 ? e.alt + "·" + e.name : e.name,
      106,
      359,
      this.morph === 1 ? 16 : 19,
      navy,
    );
    txt(
      c,
      guest ? "观赏限定" : "No. " + String(this.index + 1).padStart(2, "0"),
      333,
      359,
      13,
      "#725233",
    );
    txt(
      c,
      guest ? "缓慢巡游，转向时尾鳍跟着身体摆动。" : e.habit,
      202,
      382,
      14,
      navy,
    );
    txt(c, "出没海域", 56, 414, 13, navy);
    if (guest) txt(c, "我的水族世界主缸 · 不可捕捉", 238, 414, 14, navy);
    else
      e.zones.forEach((z, j) => {
        panel(c, 96 + j * 143, 397, 132, 35, "#134867");
        txt(c, seas[z] + "  ›", 162 + j * 143, 415, 14, aqua);
      });
    entries.slice(12 * this.shelf, 12 * this.shelf + 12).forEach((e, j) => {
      const i = j + this.shelf * 12;
      const x = 14 + (i % 4) * 96,
        y = 460 + Math.floor(j / 4) * 78;
      const known = morphs.some((_, m) => s[i + m * total]),
        active = i === this.index;
      panel(
        c,
        x,
        y,
        89,
        71,
        active ? "#205878" : "#112e50",
        active ? gold : "#305573",
      );
      const f = icons[i],
        thumb = previews[j],
        kind = i + this.morph * total,
        frame = Math.floor(t * 15 + (j % 4) / 4);
      if (thumb.kind !== kind || thumb.frame !== frame) {
        thumb.frame = frame;
        thumb.kind = kind;
        f.k = kind;
        sampleSwim(f, t, 1, i);
        thumb.ctx.clearRect(0, 0, 86, 50);
        paintFish(thumb.ctx, f, 43, 25, i >= 12 ? 0.87 : 0.94);
      }
      c.drawImage(thumb.canvas, x + 2, y + 2, 86, 50);
      txt(c, e.name, x + 45, y + 57, 13, known ? paper : "#a4c2dc");
      accents.forEach((tone, m) => {
        c.fillStyle = s[i + m * total] ? tone : "#385777";
        c.fillRect(x + 58 + m * 7, y + 6, 5, 5);
      });
    });
    txt(c, "右上四色点亮代表已收录   ·   点海域前往钓鱼", 202, 704, 12, aqua);
    c.restore();
  }
}
