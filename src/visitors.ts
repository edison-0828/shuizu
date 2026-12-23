import { Guest } from "./hall";
type C = CanvasRenderingContext2D;
const { sin, cos, abs } = Math;
const navy = "#101735",
  cream = "#fff4d1";
const outfits = [
  ["#d94840", "#ff7650", "#ffd58d", "#6c383a", "#ad5544", "#ffbe32"],
  ["#157387", "#32cdb2", "#99ffe2", "#20203e", "#494162", "#4999f8"],
  ["#e07621", "#ffbe32", "#ffeb87", "#793339", "#ca663b", "#ff5757"],
  ["#3949a2", "#6681f4", "#8befef", "#292442", "#58425a", "#ee7549"],
  ["#b53769", "#ff7597", "#ffb8cf", "#773933", "#cd773b", "#79e8dd"],
  ["#225baf", "#2da1e5", "#9af8ff", "#3b2456", "#7a4483", "#ffaf3c"],
  ["#457335", "#87bd56", "#e7ff9e", "#492635", "#92433a", "#ff7151"],
  ["#963b44", "#e85b44", "#ffb778", "#1d203b", "#483f5e", "#fff5cd"],
];
function smooth(u: number) {
  u = Math.max(0, Math.min(1, u));
  return u * u * (3 - 2 * u);
}
const clerk = new Guest(1, 0, 0);
clerk.dir = 2;
clerk.front = 1;
export function cashier(c: C, time: number) {
  clerk.age = time;
  person(c, clerk);
}
export function person(c: C, v: Guest) {
  const id = v.id,
    t = v.age + id * 1.71,
    face = abs(v.facing),
    back = v.front < 0.48 && face < 0.55;
  const side = face >= 0.55,
    child = id % 4 === 2;
  const [shade, shirt, edge, hair, shine, hat] = outfits[id % 8];
  const skin = ["#ffd3a0", "#fcb77e", "#ffe0b4", "#d78a5d"][
      Math.floor(id / 2) % 4
    ],
    blush = "#e37861";
  const mode = id % 8;
  // Step back, bend the knees, settle on the cushion and reverse before walking.
  const rest = v.phase === "rest";
  const settle = rest
    ? smooth((v.elapsed - 0.14) / 0.59) * smooth((v.timer - 0.14) / 0.59)
    : 0;
  const bend = rest
    ? smooth((v.elapsed - 0.29) / 0.46) * smooth((v.timer - 0.26) / 0.47)
    : 0;
  const lean = (settle - bend) * 0.19;
  const swing = bend * Math.sin(t * 2.9);
  const photo =
    v.phase === "photo" ? smooth(v.elapsed / 0.42) * smooth(v.timer / 0.38) : 0;
  const pay =
    v.phase === "pay" ? smooth(v.elapsed / 0.42) * smooth(v.timer / 0.36) : 0;
  const aim = v.approach,
    walking = v.pace,
    step = sin(v.stride) * walking;
  const breath = sin(t * 2.6) * 0.37;
  const bob = abs(sin(v.stride)) * 1.36 * walking + breath;
  const point =
    v.phase === "watch"
      ? smooth(v.elapsed / 0.65) *
        smooth(v.timer / 0.5) *
        (id % 3 === 2 || (v.excited && id % 2 === 0) ? 1 : 0)
      : 0;
  const box = (x: number, y: number, w: number, h: number, color: string) => {
    c.fillStyle = color;
    c.fillRect(x, y, w, h);
  };
  const pill = (
    x: number,
    y: number,
    w: number,
    h: number,
    col: string,
    r = 1,
  ) => {
    box(x + r, y, w - r * 2, h, col);
    box(x, y + r, w, h - 2 * r, col);
  };
  const limb = (
    x: number,
    y: number,
    u: number,
    z: number,
    width: number,
    col: string,
  ) => {
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(u, z);
    c.lineWidth = width;
    c.strokeStyle = col;
    c.stroke();
  };
  c.save();
  c.translate(v.sx, v.sy - settle * (child ? 25 : 24));
  c.scale((child ? 0.83 : 1) * (v.facing < -0.1 ? -1 : 1), child ? 0.83 : 1);
  c.lineCap = "round";
  for (let j = 0; j < 2; j++) {
    c.fillStyle = j ? "#07143687" : "#081e503d";
    c.beginPath();
    c.ellipse(1, -0.4, 14 - j * 4, 4.3 - j, 0, 0, Math.PI * 2);
    c.fill();
  }
  // Feet plant on the floor and clear it on the forward swing.
  function leg(d: number) {
    const reach = d * step,
      raise = walking * Math.max(0, d * cos(v.stride)) * 3.3;
    const x = d * (3.45 - 2.6 * face) + reach * 5.4 * face + d * bend * 1.6;
    const y =
      -2 +
      bend * 2.2 +
      swing * d * (child ? 1.6 : 0.5) -
      raise +
      reach * (1 - face) * (back ? -2.3 : 2.3);
    const hip = d * (3 - face * 2.1),
      knee = (hip + x) * 0.5 + raise * face * 0.78 + d * bend * 1.9;
    for (let j = 0; j < 2; j++) {
      const color = j ? (d > 0 ? "#40517a" : "#27375e") : navy;
      limb(
        hip,
        -12 - bob + bend * 1.8,
        knee,
        -7 - raise * 0.38 - bend * 2.5,
        6 - j * 2.1,
        color,
      );
      limb(knee, -7 - raise * 0.38 - bend * 2.5, x, y - 1, 5.7 - j * 2, color);
    }
    pill(x - 3.4, y - 2.5, 7.1 + face, 4.9, navy);
    box(x - 2.4, y - 0.6, 5 + face, 1.5, cream);
    box(x - 0.9, y - 1.9, 3 + face, 1.3, edge);
  }
  leg(-1);
  leg(1);
  c.translate(step * 0.52, -bob - 0.9 * aim + bend * 1.8);
  c.rotate(lean + swing * 0.018 + face * walking * 0.045 + sin(t * 2) * 0.012);
  function arm(d: number) {
    const lift = d === 1 ? Math.max(photo, pay, point) : photo * 0.78;
    const ax = d * (7 - 5 * face),
      ay = -21;
    const handX =
      ax + d * (1.6 + 3 * lift - 4 * bend) + face * (8 * lift - step * d * 5.3);
    const handY =
      -12.7 +
      bend * 2 -
      abs(step) * 0.96 -
      (d === 1 ? photo * 18 + pay * 7 + point * 14 : photo * 12);
    const elbowX = (ax + handX) * 0.5 + d * (1.1 + lift * 3.2);
    const elbowY = (ay + handY) * 0.5 + lift * 3.4;
    for (let j = 0; j < 2; j++) {
      limb(elbowX, elbowY, handX, handY, 5.6 - j * 2, j ? skin : navy);
      limb(ax, ay, elbowX, elbowY, 7 - j * 2, j ? shirt : navy);
    }
    box(elbowX - 2, elbowY - 1, 4, 1.55, edge);
    box(handX - 1.35, handY - 1, 2.8, 1.8, skin);
    if (d === 1 && pay > 0.02) {
      c.save();
      c.globalAlpha = smooth(pay * 4);
      c.translate(handX + 1, handY);
      c.rotate((1 - pay) * 1.2 - 0.1);
      pill(-1, -4, 11, 8, navy);
      box(0, -3, 9, 6, cream);
      box(5, -3, 2, 6, "#ed6254");
      box(1, -2, 3, 1, "#ca8238");
      c.restore();
    }
  }
  arm(-1);
  pill(-8.6 + face * 1.2, -24, 17.2 - face * 2.4, 15.5, navy, 2);
  pill(-7 + face, -23, 14 - face * 2, 12.6, shade, 1.5);
  box(-6 + face, -22, 12 - 2 * face, 9, shirt);
  box(-5 + face, -21, 10 - 2 * face, 1.5, edge);
  box(-6 + face, -12, 12 - 2 * face, 1.3, edge);
  if (mode % 2) box(-6, -16, 12, 1.3, cream);
  if (!back && !side) {
    box(-3, -23, 6, 3, skin);
    box(-2, -20, 4, 2, cream);
    box(2, -18, 2.5, 2.4, edge);
  }
  if (back || side) {
    c.save();
    c.translate(-face * 6, step * 0.5);
    pill(-6.9, -21, 13.8 - face * 4, 12.5, navy, 2);
    pill(-5.8, -20, 11.6 - face * 4, 10, mode % 2 ? "#995438" : "#236195");
    box(-5, -19, 10 - face * 4, 4, mode % 2 ? "#ffb250" : "#4fcbee");
    box(-4, -18.5, 8 - face * 4, 1, "#fff7c5");
    box(-2 - face * 2, -16, 3, 3, navy);
    box(-1.5 - face * 2, -16, 2, 2, "#ffdc73");
    box(-4, -12.6, 8 - face * 4, 1.2, mode % 2 ? "#e88842" : "#42b4db");
    c.restore();
  }
  // Head tilts up to follow the fish; straps and hair trail the stride.
  const look = aim * (v.gaze + 0.17 * sin(t * 1.93)) * (1 - 0.75 * photo);
  c.save();
  c.translate(look * 2.38 + face * 0.8, -32 - aim * 1.8);
  c.rotate(
    0.138 * look - lean * 0.5 + bend * 0.06 + step * 0.025 - 0.05 * photo,
  );
  if (mode === 2 || mode === 4 || mode === 6) {
    for (const d of [-1, 1]) {
      if (side && d > 0) continue;
      c.save();
      c.translate(8 * d, 1);
      c.rotate(-step * 0.23 + d * 0.2);
      pill(-4, -1, 8, mode === 6 ? 13 : 10, navy, 2);
      pill(-3, 0, 6, 7, hair);
      box(-2, 0, 4, 2, hat);
      c.restore();
    }
  }
  pill(-11, -9, 22, 19, navy, 4);
  pill(-12, -6, 24, 13, navy, 3);
  pill(-10, -8, 20, 16, hair, 3);
  box(-7, -9, 13, 3, hair);
  box(-6, -7, 8, 1.5, shine);
  box(-8, -6, 3, 2, shine);
  if (back) {
    box(-9, 2, 18, 4, hair);
    box(-7, 5, 14, 2, hair);
    for (let i = 0; i < 3; i++) box(-7 + i * 5, 4 + (i % 2), 3, 3, shine);
    box(-9, -2, 3, 4, shine);
    box(7, -1, 2, 3, shine);
    box(-7, -3, 6, 1.3, shine);
    box(-3, -4, 4, 1.3, shine);
    box(-7, -3, 2, 1, "#fff8cc80");
    if (abs(look) > 0.3) {
      const w = 1 + 3.8 * smooth((abs(look) - 0.3) / 0.83);
      const x = look < 0 ? -11 : 11 - w;
      pill(x, -0.5, w, 6, skin, 0.5);
      box(x + 0.5, 3, w * 0.54, 1.3, blush);
      if (w > 3.2) box(look < 0 ? x : x + w - 1, 0, 1, 2, navy);
    }
  } else {
    const left = side ? 1 : -8;
    pill(left, -3, side ? 10 : 17, 11, skin, 2);
    box(left + 1, 6, side ? 7 : 14, 1.4, "#eb9563");
    box(left, -4, 4, 4, hair);
    box(left + 4, -4, 3, 2, hair);
    pill(left - 2, 1, 4, 4, skin);
    const blink = (bend > 0.97 && v.elapsed < 2.34) || (t * 1.06) % 3.4 < 0.105;
    for (const d of [-1, 1]) {
      if (side && d < 0) continue;
      const x = side ? 6 : d * 4;
      box(x, blink ? 2 : 0, 2.1, blink ? 1 : 3.8, navy);
      if (!blink) box(x + 0.3, 0, 1, 1, "#d0f5ff");
      box(x - 1, 4, 3, 1.2, blush);
    }
    box(side ? 9 : 0, 4.8, 2, 1, "#983845");
  }
  if (mode === 0 || mode === 5) {
    pill(-10, -11, 20, 8, navy, 2);
    pill(-9, -10, 18, 7, hat);
    box(-7, -10, 11, 1.6, cream);
    box(-9, -6, 18, 2, "#c55940");
    pill(-14, -5, 28, 5, navy);
    box(-13, -4, 26, 2, "#ffe18a");
    box(-11, -4, 16, 1, cream);
  } else if (mode === 1 || mode === 7) {
    pill(-11, -11, 22, 9, navy, 3);
    pill(-10, -10, 20, 7, hat, 2);
    box(-6, -10, 9, 1.5, cream);
    box(-1, -12, 3, 2, navy);
    if (back) {
      box(-5, -5, 10, 3, navy);
      box(-4, -4, 8, 2, edge);
    } else {
      box(side ? 0 : -10, -5, side ? 15 : 21, 3, navy);
      box(side ? 0 : -9, -5, side ? 14 : 19, 1.5, edge);
    }
  } else if (mode === 2 || mode === 4) {
    pill(-8, -10, 7, 5, hat);
    pill(0, -10, 7, 5, hat);
    box(-2, -9, 4, 4, cream);
  } else if (mode === 3) {
    box(-10, -5, 20, 2, edge);
    pill(-12, -3, 5, 8, navy);
    box(-11, -2, 3, 5, hat);
    box(9, -2, 3, 5, hat);
  }
  c.restore();
  arm(1);

  if (bend > 0.8) {
    c.save();
    c.globalAlpha = smooth((bend - 0.8) * 5);
    c.translate(12, -54 + 1.2 * sin(t * 3));
    pill(-9, -7, 19, 14, navy);
    pill(-8, -6, 17, 12, "#b4fff2");
    box(-5, -2, 3, 2, navy);
    box(2, -2, 3, 2, navy);
    box(-2, 2, 4, 1, navy);
    box(-3, 1, 1, 1, navy);
    box(2, 1, 1, 1, navy);
    box(-4, 6, 3, 2, "#b4fff2");
    c.restore();
  }
  if (v.excited && v.phase === "watch" && v.elapsed < 1.35) {
    c.save();
    c.globalAlpha =
      smooth(v.elapsed / 0.28) * smooth((1.35 - v.elapsed) / 0.44);
    c.translate(10, -53 - 4 * Math.sin(v.elapsed * 2));
    pill(-7, -7, 15, 15, navy);
    pill(-6, -6, 13, 13, "#fbdf84");
    box(-1, -4, 3, 6, navy);
    box(-1, 3, 3, 2, navy);
    c.restore();
  }
  if (photo > 0) {
    c.save();
    c.globalAlpha = smooth(photo * 4);
    c.translate(9.5 + photo * 4, -15 - 17.5 * photo);
    c.scale(0.85 + 0.27 * photo, 0.85 + 0.27 * photo);
    c.rotate((1 - photo) * 0.81);
    pill(-6, -5, 13, 10, navy);
    box(-4, -6, 5, 2, navy);
    box(-5, -4, 11, 2, "#e4edf4");
    box(-4, -1, 7, 4, "#287ac3");
    box(-3, -1, 4, 2, "#73f4fa");
    box(-1, 0, 2, 1, "#fff29c");
    box(2, -5, 3, 1.5, "#fffdeb");
    box(4, -1, 1.5, 1.5, "#ff6751");
    c.restore();
    const flash = 1 - abs(v.timer - 0.69) / 0.135;
    if (flash > 0) {
      c.save();
      c.translate(16, -39);
      c.globalAlpha = flash;
      const glow = c.createRadialGradient(0, 0, 0, 0, 0, 21);
      glow.addColorStop(0, "#fffdf6");
      glow.addColorStop(1, "#ccfaff00");
      c.fillStyle = glow;
      c.fillRect(-21, -21, 42, 42);
      box(-1, -12, 2, 24, "white");
      box(-12, -1, 24, 2, "white");
      box(-4, -4, 8, 8, cream);
      c.restore();
    }
    if (v.timer < 0.59) {
      c.save();
      c.globalAlpha = smooth(v.timer / 0.17) * smooth((0.59 - v.timer) / 0.13);
      c.translate(0, -60 + v.timer * 12);
      pill(-8, -7, 16, 13, navy);
      pill(-7, -6, 14, 11, cream);
      box(-1, 5, 3, 2, cream);
      for (const [j, row] of [
        "0110110",
        "1111111",
        "1111111",
        "0111110",
        "0011100",
        "0001000",
      ].entries())
        for (let i = 0; i < 7; i++)
          if (row[i] === "1")
            box(
              i * 1.22 - 4.2,
              j * 1.22 - 4,
              1.3,
              1.3,
              v.excited ? "#ff9232" : "#fa5260",
            );
      c.restore();
    }
  }
  c.restore();
}
