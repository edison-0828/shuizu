export type C = CanvasRenderingContext2D;
export const ink = "#101e40",
  cream = "#fff6ce",
  brass = "#ffb942";
export function box(
  c: C,
  x: number,
  y: number,
  w: number,
  h: number,
  col: string,
) {
  c.fillStyle = col;
  c.fillRect(x, y, w, h);
}
export function step(
  c: C,
  x: number,
  y: number,
  w: number,
  h: number,
  col: string,
  r = 2,
) {
  box(c, x + r, y, w - 2 * r, h, col);
  box(c, x, y + r, r, h - 2 * r, col);
  box(c, x + w - r, y + r, r, h - 2 * r, col);
}
export function path(c: C, points: number[]) {
  c.beginPath();
  for (let j = 0; j < points.length; j += 2) c.lineTo(points[j], points[j + 1]);
}
export function shape(c: C, col: string, p: number[], weight = 0) {
  path(c, p);
  c.closePath();
  c.fillStyle = col;
  c.fill();
  if (weight) {
    c.strokeStyle = ink;
    c.lineWidth = weight;
    c.lineJoin = "round";
    c.stroke();
  }
}
export function line(c: C, col: string, width: number, ...p: number[]) {
  path(c, p);
  c.strokeStyle = col;
  c.lineWidth = width;
  c.lineJoin = "round";
  c.stroke();
}
export function disk(c: C, x: number, y: number, r: number, col: string) {
  c.fillStyle = col;
  for (let j = -Math.floor(r); j <= r; j++) {
    const half = Math.round(Math.sqrt(r * r - j * j));
    c.fillRect(x - half, y + j, half * 2 + 1, 1);
  }
}
export function halo(c: C, x: number, y: number, r: number, col: string) {
  const grad = c.createRadialGradient(x, y, 0, x, y, r);
  grad.addColorStop(0, col);
  grad.addColorStop(1, col.slice(0, 7) + "00");
  c.fillStyle = grad;
  c.fillRect(x - r, y - r, 2 * r, 2 * r);
}
export function label(
  c: C,
  text: string,
  x: number,
  y: number,
  n: number,
  col: string,
) {
  c.fillStyle = col;
  c.textBaseline = "middle";
  c.textAlign = "center";
  c.font = "bold " + n + 'px "Microsoft YaHei",sans-serif';
  c.fillText(text, x, y);
}
