import { ink, shine, type Pen } from "./brush";
const { sin, cos, PI, abs } = Math;
export function ray(p: Pen) {
  const { id, b, a, d, h, w, line, eye, dot, poly, grad, oval } = p;
  const manta = id === 24;
  const tail: number[] = [];
  for (let i = 0; i < 25; i++) tail.push(-6 - i, 2 + 3 * sin(w - i * 0.19));
  line(d, 1.8, ...tail);
  line(h, 0.52, ...tail);
  for (const side of [-1, 1]) {
    const wing = [13, 0];
    for (let j = 0; j <= 18; j++) {
      const u = j / 18,
        angle = u * 2 * PI;
      const length = manta ? 1 - abs(u * 2 - 1) : sin(PI * u);
      const x = 13 - 25 * u - length * (manta ? 10 : 3);
      const y =
        side *
        length *
        ((manta ? 13 : 12) + 5 * sin(w - length * 1.6 + angle * 0.2));
      wing.push(x, y);
    }
    poly(grad(-15, 15, b, manta ? b : a, d), wing);
    for (let j = 1; j < 9; j++) {
      const x = 10 - j * 2.2;
      dot(x - 4, side * (5 + 3 * sin(j * 0.37)), j % 2 ? 0.7 : 1.2, h);
      line(a + "85", 0.62, x, side * 2, x - 3, side * (5 + 3 * sin(j * 0.35)));
    }
  }
  oval(1, 0, 14, 5.4, grad(-6, 6), 0, 0.6);
  for (const side of [-1, 1]) {
    if (manta) {
      line(b, 2.7, 12, side * 2, 18, side * 4, 18, side * 2);
      line(h, 0.74, 12, side * 2, 18, side * 4);
      line(a, 1, -9, side * 3, -1, side * 2, 4, side * 3);
      for (let j = 0; j < 7; j++)
        dot(-7 + j * 1.3, side * (4 + sin(j)), 0.52, h);
    } else
      for (let j = 0; j < 7; j++)
        dot(-10 + 3 * j, side * 2.3, 1 + sin(w + j) * 0.43, a);
    eye(10, side * 3.3, 1.3);
  }
}
export function horse(p: Pen) {
  const { id, d, b, a, h, w, l, t, fin, line, dot, oval, grad, eye } = p;
  const leaf = id === 27;
  const chain: number[] = [];
  for (let i = 0; i < 38; i++) {
    const q = i * 0.21 + 0.8;
    const x = leaf
      ? -5 - i * 0.55 + 4 * sin(q * 0.6 + t)
      : -3 + (8 - i * 0.18) * cos(q + 2.8);
    const y = leaf
      ? 8 + i * 0.19 + sin(q * 0.7 + t) * 4
      : 12 + (8 - i * 0.18) * sin(q + 2.8);
    chain.push(x, y);
    if (leaf && i % 8 === 0) fin(x, y, -6, 5 * sin(i) + sin(w), 2.4, b);
  }
  line(d, 3.1, ...chain);
  line(b, 1.8, ...chain);
  for (let i = 0; i < chain.length; i += 6)
    dot(chain[i], chain[i + 1], 0.74, h);
  line(d, 5, 2, -12, -4, -7, -3, 3, chain[0], chain[1]);
  line(b, 3, 2, -12, -4, -7, -3, 3, chain[0], chain[1]);
  fin(-4, -2, -6 + sin(l) * 2, 1, 4, leaf ? b : h);
  oval(-1, 2, 5.3, 8.7, grad(-6, 10), -0.3, 0.85);
  for (let j = -4; j <= 4; j++) {
    line(h, 0.65, -3, j * 1.6 + 1, 1, j * 1.6 + 1, 3, j * 1.6);
    dot(-4, j * 1.9, 1, a);
    if (leaf && j % 2 === 0)
      fin(-3, j * 2, -7 + cos(j), -4 + sin(t + j) * 3, 2.5, b);
  }
  for (let j = 0; j < 4; j++)
    fin(1 + j, -13, -5 + j, -4 - (j % 2) * 3, 1.2, leaf ? b : a);
  oval(3, -11, 6, 5, grad(-16, -5), 0, 1);
  line(d, 4, 6, -10, 15, -7);
  line(b, 2.3, 6, -10, 15, -7);
  dot(15, -7, 1.3, a);
  eye(5, -12, 2.1);
}
export function spiral(p: Pen, x: number, y: number, r: number) {
  const { b, a, d, h, grad, line, oval } = p;
  oval(x, y, r, r, grad(y - r, y + r), 0, 1);
  const curl: number[] = [];
  for (let i = 0; i <= 64; i++) {
    const q = (i * PI) / 16,
      k = r * (0.06 + (i * i) / 4300);
    curl.push(x + k * cos(q), y + k * sin(q));
    if (i > 36 && i % 2 === 0)
      line(
        i % 4 ? d : a,
        1.6,
        x + k * cos(q),
        y + k * sin(q),
        x + r * cos(q + 0.19),
        y + r * sin(q + 0.19),
      );
  }
  line(d, 1.65, ...curl);
  line(h, 0.76, ...curl);
  line(
    h,
    1.3,
    x - r * 0.7,
    y - r * 0.53,
    x - r * 0.4,
    y - r * 0.78,
    x,
    y - r * 0.84,
  );
}
export function cephalopod(p: Pen) {
  const { id, b, d, a, h, w, l, oval, grad, line, eye, dot, poly, fin } = p;
  const oct = id === 29,
    naut = id === 31,
    squid = id === 30;
  const R = 1 + 0.08 * sin(w);
  if (naut) spiral(p, -4, -3, 13);
  else if (oct) {
    oval(-2, -5, 10 * R, 10 / R, grad(-16, 5), 0, 1);
    for (let i = 0; i < 7; i++) {
      dot(-3 + 6 * cos(i * 2.4), -6 + 5 * sin(i * 2.4), 1.95, a);
      dot(-3 + 6 * cos(i * 2.4), -6 + 5 * sin(i * 2.4), 0.95, d);
    }
  } else {
    if (squid)
      for (const v of [-1, 1]) fin(8, 0, 5, v * (7 + 2 * sin(l)), 5, b);
    else
      for (const v of [-1, 1])
        for (let i = 0; i < 24; i++)
          oval(
            -8 + i,
            v * (6 + sin(w - i * 0.48) * 1.5) * sin((PI * i) / 24),
            2.5,
            3,
            i % 3 ? a : h,
            0.3,
          );
    poly(grad(-8, 8), [
      -9,
      -5,
      0,
      -8 * R,
      11,
      -6 * R,
      21,
      0,
      11,
      6 * R,
      0,
      8 * R,
      -9,
      5,
    ]);
    for (let j = 0; j < 7; j++)
      line(
        j % 2 ? a : h,
        1,
        -4 + j * 2.7,
        -4,
        -2 + j * 2.7,
        0,
        -4 + j * 2.7,
        3,
      );
  }
  for (let i = 0; i < (naut ? 12 : 8); i++) {
    const trail: number[] = [];
    for (let j = 0; j <= 14; j++) {
      const u = j / 14,
        q = l * 0.62 + i * 2.38 - j * 0.34;
      const x = oct
        ? (i - 3.5) * (1.4 + 4 * u) + u * 4 * sin(q)
        : naut
          ? 7 + 12 * u + 3 * u * cos(q)
          : -8 - u * (13 + (squid && i % 4 === 0 ? 10 : 0));
      const y = oct
        ? 2 + u * (12 + 4 * cos(q))
        : (i - 3.5) * (naut ? 0.91 : 1.1) + sin(q) * u * 3 + (naut ? 4 : 0);
      trail.push(x, y);
    }
    line(d, naut ? 1.15 : oct ? 3.4 : 2.1, ...trail);
    line(i % 2 ? h : b, naut ? 0.62 : oct ? 2.2 : 1.2, ...trail);
    if (oct || squid)
      for (let k = 8; k <= 28; k += 8)
        dot(trail[k], trail[k + 1], oct ? 1.15 : 0.85, a);
  }
  const x = oct ? 4 : naut ? 8 : -6;
  oval(x, 0, 6, 5.3, grad(-6, 6), 0, 0.75);
  eye(x + 1, -1, 2.6);
  if (!naut && !oct) line(ink, 1, x - 1, -1, x + 3, -1);
}
export function turtle(p: Pen) {
  const { d, b, a, h, w, fin, oval, line, dot, grad, eye } = p;
  for (const v of [-1, 1]) {
    fin(-8, 0, -9, v * (9 + sin(w + 0.7) * 2), 3, b);
    const u = sin(w) * 8;
    fin(7, v * 4, u - 3, v * (12 + 3 * cos(w)), 3.9, b);
    for (let i = 1; i < 4; i++)
      dot(
        7 + ((u - 3) * i) / 4,
        v * (4 + ((12 + 3 * cos(w)) * i) / 4),
        1.15,
        h,
      );
  }
  oval(15, 0, 6.4, 4.7, grad(-5, 5), 0, 0.92);
  for (let j = 0; j < 5; j++) dot(12 + cos(3 * j) * 2, sin(3 * j) * 3, 1, d);
  eye(17, -1.6, 1.5);
  line(ink, 0.72, 18, 1, 21, 1);
  oval(-1, 0, 14, 9.5, grad(-10, 10, a, h, d), 0, 1);
  for (let j = -1; j <= 1; j++)
    for (let i = -1; i <= 1; i++) {
      const x = -1 + i * (j ? 6 : 7),
        y = 5.4 * j;
      oval(x, y, 3.7, j ? 2.2 : 3.3, j ? b : d, 0.22 * j * i, 0.67);
      line(h, 0.65, x - 2, y, x - 1, y - 1, x + 1, y - 1);
    }
}
export function jelly(p: Pen) {
  const { id, w, l, t, d, b, a, h, oval, poly, dot, line, grad } = p;
  const egg = id === 35,
    moon = id === 34;
  const squeeze = (1 + sin(w)) * 0.5;
  const r = (moon ? 16 : 14) - squeeze * (egg ? 2.5 : 4);
  const bottom = -2 - 4 * squeeze;
  const height = egg ? 6 : 10 + 3 * squeeze;
  for (let i = -5; i <= 5; i++) {
    const tendril: number[] = [];
    const len =
      (egg ? 10 : moon ? 14 : 24) * (1 - 0.08 * abs(i) + 0.13 * cos(i * 4));
    for (let j = 0; j <= 16; j++) {
      const u = j / 16,
        x =
          i * r * 0.155 +
          u * (2.5 * sin(t * 2.6 - j * 0.32 + i) + sin(l * 0.5 - j) * 0.7),
        y = bottom + u * len;
      tendril.push(x, y);
      if (j % 3 === 1 && i % 2 === 0)
        dot(x, y, egg ? 2.15 : 1.1, egg ? a : b + "aa");
    }
    line(
      i % 2 ? h + "ac" : a + "cc",
      egg ? 2.2 : moon ? 1.05 : 0.86,
      ...tendril,
    );
    if (!moon) dot(tendril[32], tendril[33], egg ? 1.5 : 1, h);
  }
  if (egg) oval(0, bottom - 4, 7.2, 7.3, grad(-16, -6, b, h, d));
  const cap: number[] = [];
  for (let i = -20; i <= 20; i++) {
    const q = (PI * i) / 40;
    cap.push(sin(q) * r, bottom - height * cos(q));
  }
  for (let i = 20; i >= -20; i--)
    cap.push((i * r) / 20, bottom + 1.4 * sin(i * 0.87 + l * 0.31));
  poly(
    grad(
      bottom - height,
      bottom,
      egg ? h + "cb" : b + "b0",
      h + "d9",
      d + "96",
    ),
    cap,
    0.68,
  );
  for (let i = -4; i <= 4; i++) {
    const x = (i * r) / 4.5;
    line(
      h + "8a",
      0.64,
      x * 0.3,
      bottom - height * 0.85,
      x * 0.93,
      bottom - height * 0.5,
      x,
      bottom,
    );
    dot(x, bottom + sin(l * 0.31 + i) * 0.76, egg ? 1.5 : 1, i % 2 ? h : a);
  }
  if (moon)
    for (let i = 0; i < 4; i++)
      oval(
        3.6 * cos((i * PI) / 2),
        bottom - 5 + 2.3 * sin((i * PI) / 2),
        2.6,
        1.5,
        a + "b8",
        (i * PI) / 2,
      );
  oval(-r * 0.33, bottom - height * 0.75, 3.8, 1.2, shine + "aa", -0.29);
}
