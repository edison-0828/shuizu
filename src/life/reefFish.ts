import { ink, shine, type Pen } from "./brush";
const { sin, cos, abs, PI } = Math;
// Nose and caudal peduncle dimensions, dorsal height and tail fork.
const forms = [
  [17, 13, 8, 11, 2],
  [13, 12, 10, 10, 6],
  [16, 13, 12, 9, 1],
  [14, 12, 11, 7, 0],
  [19, 15, 6, 11, 6],
  [15, 11, 10, 6, -1],
  [17, 13, 8, 12, 4],
  [22, 18, 5, 12, 8],
  [12, 9, 13, 3, 0],
  [23, 16, 6, 11, 5],
];
export function reefFish(p: Pen) {
  const { id, f, c, d, b, a, h, w, l, oval, poly, line, dot, grad, eye, fin } =
    p;
  const [nose, root, H, F, fork] = forms[id - 12];
  const phi = sin(w - 2.7),
    drift = f.turn * 4;
  const ry = 2.2 * phi + drift + f.coil * 3,
    ty = ry + sin(w - 3.6) * 3 + f.turn * 3;
  const length = id === 18 ? 18 : id === 19 ? 11 : 9;
  const tip = -root - length * (1 - 0.5 * abs(f.turn)) + 2 * phi * phi;
  const wave = (x: number) => Math.pow(Math.max(0, -x / root), 2) * ry;
  if (id !== 20) {
    const tail = [-root + 3, ry - 2];
    for (let i = -8; i <= 8; i++) {
      const v = i / 8;
      tail.push(
        tip +
          fork * (1 - abs(v)) +
          (id === 21 ? v * 4 : 0) +
          0.85 * sin(v * 3 + w),
        ty + F * v * (1 + 0.1 * cos(w)),
      );
    }
    tail.push(-root + 3, ry + 2);
    poly(grad(ty - F, ty + F, id === 14 ? b : a), tail);
    for (let j = 2; j < 36; j += 4)
      line(j % 8 === 2 ? h : d, 0.58, -root, ry, tail[j], tail[j + 1]);
    if (id === 12 || id === 16)
      for (let i = -2; i < 3; i++) dot(tip + 3, ty + i * 3, 1.1, b);
  }
  if (id === 20) {
    for (const sign of [-1, 1])
      fin(-5, sign * 7, -4 + sin(l) * 4, sign * 15, 4, a);
    for (let j = -3; j <= 3; j++)
      oval(-10 + abs(j), j * 2.5, 2.3, 2.1, a, 0, 0.65);
  } else if (id === 21 || id === 19) {
    poly(grad(-16, -2), [
      -10,
      -3,
      -4,
      -9,
      -4,
      id === 21 ? -15 : -11,
      6,
      -4,
      13,
      -3,
    ]);
    poly(b, [-15, ry, -15, -7 + ry, -8, ry]);
    if (id === 19) poly(b, [8, -3, 36, -3.4, 15, 0.3]);
  } else if (id === 17) {
    fin(-7, -6, -3 + sin(l), -6, 2, h);
    fin(-8, 6, -3 + cos(l), 5, 2, h);
  } else {
    const high = id === 13 ? 13 : id === 12 ? 9 : 5;
    const crest = [
      -root,
      ry - 1,
      -root - 2 + sin(l),
      -H - 0.5,
      -6,
      -H - high * 0.54,
      1,
      -H - high,
      6,
      -H * 0.73,
      9,
      -H * 0.42,
    ];
    if (id === 13)
      crest.splice(
        4,
        2,
        -8,
        -H - 3,
        -15 + 3 * sin(l * 0.6),
        -H - high,
        0,
        -H - 4,
      );
    poly(grad(-H - high, -2, id === 14 ? b : a), crest);
    for (let i = -9; i <= 2; i += 2)
      line(h, 0.6, i, -H * 0.54, i - 2, -H - high * 0.55 - i * 0.22);
    fin(-4, H * 0.59, -8, H * 0.5, 3, id === 14 ? b : a);
  }
  if (id === 18 || id === 13)
    for (const sign of [-1, 1]) {
      const trail: number[] = [];
      for (let j = 0; j <= 20; j++)
        trail.push(
          4 - j * 1.62,
          H * 0.72 + sign * j * 0.45 + 2.6 * sin(w - j * 0.25),
        );
      line(a, 1.8, ...trail);
      line(h, 0.68, ...trail);
    }
  const points: number[] = [];
  for (let i = 0; i < 48; i++) {
    const u = (i * PI) / 24,
      x = ((nose + root) / 2) * cos(u) + (nose - root) / 2;
    const box = id === 17 || id === 14,
      slim = id === 21 || id === 19;
    const v = sin(u);
    const y =
      Math.sign(v) *
      abs(v) ** (box ? 0.48 : 0.95) *
      H *
      (0.86 + 0.22 * Math.tanh((x + 5) / 6)) *
      (slim ? 0.85 : 1);
    points.push(x, y + wave(x));
  }
  poly(grad(-H, H), points, 1.2);
  c.save();
  c.clip();
  for (let j = -4; j <= 4; j++)
    for (let i = -6; i <= 6; i++)
      if ((i + j) % 2 === 0)
        line(
          shine + "47",
          0.54,
          i * 2.3,
          j * 2,
          i * 2.3 - 0.8,
          j * 2 + 0.7,
          i * 2.3,
          j * 2 + 1.5,
        );
  switch (id) {
    case 12:
      for (let j = -2; j <= 2; j++) {
        let points: number[] = [];
        for (let i = -15; i < 13; i++)
          points.push(i, j * 4 + 2 * sin(i * 0.51 + j));
        line(d, 3.6, ...points);
        line(a, 1.9, ...points);
      }
      for (const x of [-6, 2, 11]) {
        dot(x, -3, 2.3, d);
        dot(x, -3, 1.3, h);
      }
      break;
    case 13:
      for (const x of [-9, 1, 9]) {
        line(a, 4, x - 3, -13, x + 1, 10);
        for (let j = -2; j <= 2; j++) dot(x + j * 0.55 - 1, j * 3, 0.76, h);
      }
      break;
    case 14:
      for (let j = -5; j <= 5; j++)
        line(
          a,
          1.43,
          -17,
          j * 2.45 + 3,
          -6,
          j * 2.45 + 1,
          4,
          j * 2.35 - 1,
          12,
          j * 2.3 - 2,
        );
      line(h, 7, 6, -11, 11, 5);
      line(d, 5, 6, -11, 11, 5);
      break;
    case 15:
      poly(a, [0, -14, 15, -13, 18, 2, 8, 0], 0);
      line(h, 2, 3, -12, 11, 3);
      dot(-7, 5, 2.6, ink);
      dot(-7, 5, 1.4, h);
      break;
    case 16:
      for (let j = -3; j <= 3; j++)
        line(a, 1, -20, 2 * j, 7, j * 1.6, 12, j * 0.5, 20, 2 * j);
      oval(-10, 0, 3, 5, h);
      break;
    case 17:
      for (let i = -2; i <= 2; i++)
        for (let j = -2; j <= 2; j++)
          dot(i * 5 + (j % 2) * 2.3, j * 4, 1.14, a);
      break;
    case 18:
      for (let j = 0; j < 7; j++)
        oval(-11 + j * 3.5, 3 * sin(j * 4), 2 + cos(j), 3.1, j % 2 ? h : a, j);
      break;
    case 19:
    case 21:
      poly(h, [-20, 0, 23, 0.5, 25, 9, -22, 8], 0);
      for (let j = -4; j <= 4; j++) {
        if (id === 21) {
          dot(j * 4, -2.5, 1.22, a);
          dot(j * 4 - 1, 0, 0.68, a);
        } else line(a, 0.81, j * 4, -6, j * 4 - 1, -1);
      }
      break;
    case 20:
      for (let j = 0; j < 38; j++)
        dot(
          10 * cos(j * 4) * sin(j),
          10 * sin(j * 3),
          0.38 + (j % 3) * 0.34,
          h + "9e",
        );
  }
  line(shine + "8c", 1, -12, -H * 0.55, 0, -H * 0.78, 10, -H * 0.59);
  c.restore();
  if (id === 15) poly(b, [10, -2, 22, 2, 22, 4, 10, 3]);
  const ex = nose - (id === 20 ? 3 : 5);
  if (id !== 17) line(d, 0.83, ex - 3, -H * 0.5, ex - 4, 0, ex - 2, H * 0.54);
  const fan = sin(l) * 2;
  fin(
    ex - 3,
    1,
    -6 - 0.25 * H + fan,
    3.7 + cos(l) * 2,
    id === 21 ? 1.7 : 3.3,
    id === 13 ? h : id === 17 ? h : b,
  );
  if (id === 21) for (let j = 0; j < 4; j++) line(d, 0.6, 10 + j, -2, 9 + j, 1);
  eye(ex, -H * 0.26, id === 21 || id === 19 ? 1.55 : 2.1);
  const lip = id === 15 ? 22 : nose;
  line(ink, 0.82, lip - 2, 1, lip, 1.5 + f.chomp);
  if (id === 18) line(a, 0.65, lip, 2, lip + 3, 5, lip - 3, 7 + 2 * cos(l));
}
export function ribbon(p: Pen) {
  const { id, f, d, b, a, h, w, l, poly, line, eye, dot, grad } = p;
  const silver = id === 22;
  const y = (i: number) =>
    sin(w - i * 0.18) * (1 + i * 0.155) + f.turn * i * 0.11;
  const left: number[] = [],
    right: number[] = [],
    crest: number[] = [],
    stripe: number[] = [];
  for (let i = 0; i <= 42; i++) {
    const x = 19 - i * 1.17,
      Y = y(i),
      r = (silver ? 3.6 : 5.2) * (1 - i / 51);
    left.push(x, Y - r);
    right.unshift(x, Y + r);
    crest.push(x, Y - r - (silver ? 2 : 1) - 0.6 * sin(i * 0.6 - w));
    stripe.push(x, Y - r * 0.2);
  }
  poly(a, [...crest, ...right], 0.6);
  poly(b, [...left, ...right], 0.86);
  line(d, 1.45, ...stripe);
  line(h, 0.6, ...left);
  for (let j = 3; j < 42; j++) {
    const x = 19 - j * 1.17,
      Y = y(j),
      taper = 1 - j / 51;
    if (silver) {
      line(h, 0.66, x, Y + taper * 2, x - 0.7, Y - taper * 2);
      if (j % 5 === 0) dot(x, Y, 0.77, d);
    } else {
      const u = 1.3 * sin(j * 1.7) * taper;
      dot(x, Y + u, 2 * taper, j % 3 ? h : a);
      dot(x + 0.5, Y - u + 2 * taper, taper, d);
      dot(x + 0.6, Y - 3 * taper, taper, h);
    }
  }
  const cy = y(0);
  p.oval(17, cy, 7, 5, grad(-5, 6), 0, 0.9);
  if (silver)
    for (let j = 0; j < 3; j++)
      line(
        a,
        1.2,
        15 + j * 2,
        cy - 4,
        11 + j * 3,
        -13,
        -4 + j * 3,
        -13 + sin(l + j) * 2,
      );
  else for (let j = 0; j < 6; j++) dot(12 + j, cy - 3 + cos(j), 0.65, h);
  poly(ink, [18, cy + 1, 24, cy, 24, cy + 2 + sin(l)], 0);
  eye(19, cy - 1.6, 1.65);
}
