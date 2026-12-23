import {
  box,
  step,
  shape,
  line,
  disk,
  ink,
  cream,
  brass,
  halo,
  type C,
} from "./pixels";
const { sin, cos, PI } = Math;
const wood = "#863831",
  teak = "#e27b32",
  red = "#df4131",
  blue = "#114774";
function ring(c: C, x: number, y: number) {
  disk(c, x, y, 13, ink);
  for (let i = 0; i < 8; i++) {
    c.beginPath();
    c.arc(x, y, 8.8, (PI * (i - 0.5)) / 4, (PI * (i + 0.5)) / 4 + 0.02);
    c.strokeStyle = i % 2 ? cream : "#fc4935";
    c.lineWidth = 5.6;
    c.stroke();
  }
  disk(c, x, y, 5, ink);
  disk(c, x, y, 3, wood);
  box(c, x - 9, y - 6, 2, 4, "#ffbfa3");
  box(c, x - 5, y - 10, 3, 2, "white");
}
function build() {
  const canvas = document.createElement("canvas");
  canvas.width = 440;
  canvas.height = 250;
  const c = canvas.getContext("2d")!;
  c.scale(2, 2);
  c.translate(110, 115);
  const b = (x: number, y: number, w: number, h: number, col: string) =>
    box(c, x, y, w, h, col);
  b(-17, -57, 4, 32, ink);
  b(-16, -54, 2, 27, teak);
  disk(c, -15, -56, 2, brass);
  // Inner gunwale, thwart, tackle box and stern lantern.
  shape(c, wood, [-91, -32, 67, -33, 95, -39, 77, -13, -76, -10], 2);
  line(c, brass, 2, -88, -31, 66, -32, 91, -37);
  for (let i = 0; i < 14; i++) b(-82 + i * 12, -29, 2, 12, "#4e2932");
  step(c, -73, -104, 5, 83, ink);
  b(-72, -101, 2, 76, teak);
  b(-72, -98, 1, 71, cream);
  disk(c, -71, -104, 3, ink);
  disk(c, -71, -105, 2, brass);
  for (let i = 0; i < 3; i++) b(-74, -58 + i * 3, 7, 2, cream);
  line(c, ink, 2, -68, -89, -62, -74, -54, -64, -43, -58, -28, -54, -15, -54);
  line(
    c,
    cream,
    0.85,
    -68,
    -90,
    -62,
    -75,
    -54,
    -65,
    -43,
    -59,
    -28,
    -55,
    -15,
    -55,
  );
  for (let i = 0; i < 4; i++) {
    const x = -61 + i * 10,
      y = [-72, -62, -57, -54][i];
    shape(
      c,
      [cream, "#ff6641", "#ffd34a", "#35e1cd"][i],
      [x, y, x + 7, y + 3, x + 3, y + 10],
      0.8,
    );
  }
  b(-86, -71, 19, 4, ink);
  b(-86, -70, 16, 1, teak);
  b(-83, -67, 2, 7, ink);
  step(c, -89, -61, 14, 19, ink);
  b(-87, -58, 10, 12, teak);
  b(-86, -57, 7, 9, "#ffe266");
  b(-84, -57, 3, 8, cream);
  b(-89, -46, 14, 2, wood);
  b(-87, -63, 10, 2, brass);
  step(c, -60, -42, 34, 23, ink);
  b(-58, -39, 30, 17, "#147395");
  b(-56, -38, 25, 11, "#32ced1");
  b(-58, -41, 31, 5, cream);
  b(-59, -37, 33, 2, "#9ebcc6");
  b(-47, -36, 7, 6, ink);
  b(-45, -35, 3, 4, brass);
  step(c, -7, -41, 33, 21, ink);
  b(-6, -39, 30, 16, wood);
  b(-5, -39, 29, 3, "#ffca66");
  // A stepped clinker hull, cream rubbing strake and painted keel.
  shape(
    c,
    ink,
    [
      -97, -32, -69, -27, -28, -25, 24, -25, 65, -28, 100, -39, 97, -29, 87,
      -13, 74, 0, 58, 8, -62, 8, -78, 3, -89, -12,
    ],
    2.6,
  );
  shape(
    c,
    "#933628",
    [
      -94, -29, -69, -24, 24, -21, 69, -26, 96, -35, 84, -13, 66, 3, -67, 5,
      -80, -3,
    ],
  );
  shape(
    c,
    "#f16a34",
    [-92, -25, -46, -19, 20, -19, 65, -23, 93, -31, 82, -15, 59, -9, -78, -8],
  );
  shape(
    c,
    cream,
    [
      -88, -19, -50, -15, 25, -15, 65, -19, 91, -26, 87, -20, 66, -14, 23, -10,
      -48, -10, -85, -14,
    ],
  );
  shape(
    c,
    blue,
    [
      -84, -11, -45, -7, 24, -7, 65, -12, 86, -18, 77, -6, 64, 4, -68, 5, -78,
      0,
    ],
  );
  line(c, "#3988a0", 2, -80, -8, -49, -5, 33, -5, 71, -11);
  line(c, ink, 5, -97, -32, -63, -26, -12, -24, 37, -25, 68, -29, 99, -39);
  line(
    c,
    "#ffb53d",
    3,
    -97,
    -33,
    -63,
    -27,
    -12,
    -25,
    37,
    -26,
    68,
    -30,
    99,
    -40,
  );
  line(
    c,
    "#fff4ae",
    1,
    -97,
    -34,
    -63,
    -28,
    -12,
    -26,
    37,
    -27,
    68,
    -31,
    99,
    -41,
  );
  for (let i = 0; i < 13; i++) {
    const x = -78 + i * 12;
    b(x, -21 - x * x * 0.00068, 2, 2, wood);
    b(x, -21.4 - x * x * 0.00068, 1.4, 1.3, brass);
  }
  for (let d of [-1, 1]) {
    const x = d * 65;
    line(
      c,
      "#3e2a36",
      2,
      x - 6,
      -28,
      x - 3,
      -15,
      x + 4,
      -12,
      x + 10,
      -18,
      x + 11,
      -30,
    );
    line(
      c,
      "#ffdf93",
      1.55,
      x - 6,
      -29,
      x - 3,
      -16,
      x + 4,
      -13,
      x + 10,
      -19,
      x + 11,
      -31,
    );
    b(x - 8, -31, 5, 5, ink);
    b(x + 9, -34, 5, 5, ink);
  }
  ring(c, -38, -18);
  // Brass star and fleet stripe on the bow.
  for (let x of [21, 29, 37]) line(c, ink, 2, x, -14, x + 3, -10);
  b(50, -25, 2, 11, cream);
  b(46, -21, 10, 2, cream);
  b(49, -23, 4, 6, brass);
  return canvas;
}
const hull = build();
export function skiff(c: C, t: number) {
  c.drawImage(hull, -110, -115, 220, 125);
  halo(c, -82, -52, 16, "#ffc65864");
  // Wind travels from the mast to the free end of the pennant.
  for (let i = 0; i < 30; i++) {
    const u = i / 30,
      y = -99 + u * 2.7 * sin(t * 4.1 - u * 6) + u * 1.6 * sin(t * 2.7 - u * 3),
      h = 17 * (1 - u);
    box(c, -74 - i, Math.round(y), 1.3, Math.ceil(h) + 1, "#832a36");
    box(
      c,
      -74 - i,
      Math.round(y),
      1.3,
      Math.ceil(h),
      i > 7 && i < 11 ? cream : red,
    );
    box(c, -74 - i, Math.round(y), 1.3, 1.5, "#ffae52");
  }
}
