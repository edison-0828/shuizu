import { colors } from "./gear";
import {
  line,
  disk,
  box,
  halo,
  step,
  ink,
  cream,
  brass,
  type C,
} from "./pixels";

import type { Rig } from "./rig";
import { type Duel, sat } from "./duel";
import { quarry } from "./shadows";
export function tackle(c: C, t: number, r: Rig, d: Duel) {
  const { sin, cos } = Math;
  const { x, y, p, water } = r;
  const { floatX: u, floatY: v, baitX: a, baitY: b } = p;
  const tight =
    d.phase === "landed" ? 0.94 : sat(d.tension * 1.55 + d.peck * 0.4);
  const sag = (1 - tight) * (r.air ? 3 : 10 + 4 * sin(t * 1.7));
  const shake = d.phase === "fight" ? sin(t * 39) * d.run * 1.7 : 0;
  c.save();
  function strand(
    x0: number,
    y0: number,
    x1: number,
    y1: number,
    drift: number,
  ) {
    c.beginPath();
    c.moveTo(x0, y0);

    // Fixed ends with a transverse travelling pulse. More load straightens the belly.
    const len = Math.max(1, Math.hypot(x1 - x0, y1 - y0)),
      nx = (y1 - y0) / len,
      ny = (x0 - x1) / len;
    const energy =
      d.phase === "fight"
        ? Math.min(2.6, Math.abs(d.velocity) * 0.27 + d.run * 1.2)
        : 0;
    for (let j = 1; j <= 20; j++) {
      const q = j / 20,
        bow = 2 * q * (1 - q),
        vib = energy * sin(q * Math.PI) * sin(q * 10 - t * 34);
      c.lineTo(
        x0 + (x1 - x0) * q + drift * bow + nx * vib,
        y0 + (y1 - y0) * q + sag * bow + ny * vib,
      );
    }
    c.strokeStyle = "#073960aa";
    c.lineWidth = 1.75;
    c.stroke();
    c.strokeStyle =
      d.phase === "fight" && d.tension > 0.95
        ? "#ffdb96"
        : colors[1][d.gear.line];
    c.lineWidth = 0.82 + 0.32 * tight;
    c.stroke();
    if (d.phase === "fight" && d.holding) {
      const q = 1 - ((d.reel * 0.14) % 1);
      const pt = (v: number) => [
        x0 +
          (x1 - x0) * v +
          drift * 2 * v * (1 - v) +
          nx * energy * sin(v * Math.PI) * sin(v * 10 - t * 34),
        y0 +
          (y1 - y0) * v +
          sag * 2 * v * (1 - v) +
          ny * energy * sin(v * Math.PI) * sin(v * 10 - t * 34),
      ];
      line(
        c,
        d.tension > 0.76 ? "#ffb671" : "#ffffff",
        1.6,
        ...pt(q),
        ...pt(Math.max(0, q - 0.079)),
      );
    }
  }
  strand(x, y, u, v, sag + shake);
  strand(u, v, a, b, sag * 0.52 - shake);
  if (
    !r.air &&
    d.phase !== "lost" &&
    d.phase !== "landed" &&
    (d.phase !== "fight" || d.age < 0.4)
  ) {
    for (let i = 0; i < 3; i++) {
      const q = (t * 0.75 + i / 3) % 1;
      c.strokeStyle = "#e4ffff";
      c.globalAlpha = (1 - q) * 0.93;
      c.lineWidth = 1.1;
      c.beginPath();
      c.ellipse(u, water + 1, 5 + q * 20, 1 + q * 4, 0, 0, Math.PI * 2);
      c.stroke();
    }
    c.globalAlpha = 1;
  }

  c.save();
  c.translate(u, v);
  c.rotate(p.angle);
  box(c, -1, -16, 2, 27, ink);
  disk(c, 0, -16, 2.2, "#ff4521");
  step(c, -4.5, -10, 10, 16, ink);
  step(c, -3.5, -9, 8, 13, "#f63c2b");
  box(c, -3.5, -3, 8, 4, cream);
  box(c, -2.5, -8, 2, 3, "#ffcc63");
  box(c, -2, 2, 5, 3, "#f78431");
  c.restore();

  if (d.phase === "bite") {
    halo(c, u, water - 37, 28, "#ffcf5499");
    const h = water - 41 + 3 * sin(t * 16);
    step(c, u - 5, h - 13, 11, 22, ink);
    step(c, u - 3, h - 11, 7, 17, brass);
    disk(c, u, h + 12, 4, ink);
    disk(c, u, h + 12, 2, cream);
  }

  if (d.phase === "fight" && d.tension > 0.7) {
    const stress = sat((d.tension - 0.7) * 4);
    halo(c, x, y, 10 + 10 * stress, "#ffb24f8c");
    for (let j = -1; j < 2; j++) {
      const q = (t * 5 + j * 0.33) % 1;
      line(
        c,
        "#ffdea3",
        1.25,
        x + 7 + q * 6,
        y + j * 6,
        x + 11 + q * 8,
        y + j * 9,
      );
    }
  }
  if (r.fish) quarry(c, r, d);
  if (
    d.phase === "fight" ||
    d.phase === "landed" ||
    (d.phase === "release" && d.age < 0.25)
  ) {
    c.restore();
    return;
  }
  c.translate(a, b);
  c.rotate(sin(t * 1.85) * 0.16);
  halo(c, 0, 1, 18, "#ffdc6f70");
  disk(c, 0, -8, 2, ink);
  disk(c, 0, -8, 1, "#a1defa");
  line(c, cream, 1.45, 0, -6, 0, 7, -2, 10, -5, 10, -7, 7, -7, 4);
  if (d.gear.bait) {
    const color = colors[2][d.gear.bait];
    halo(c, 0, 0, 21, color + "99");
    for (let i = 0; i < 3; i++) {
      disk(c, (i - 1) * 3, i % 2 ? -3 : 1, 3.5, color);
      disk(c, (i - 1) * 3 - 1, i % 2 ? -4 : 0, 1, cream);
    }
  } else
    for (let j = 0; j < 8; j++) {
      const x = 1 + 3 * sin(j * 0.84 + t * 1.5),
        y = j * 1.4 - 5;
      disk(c, x, y, 2, "#b83c42");
      disk(c, x, y - 0.4, 1.4, j % 2 ? "#ff8c50" : brass);
    }
  c.restore();
}
