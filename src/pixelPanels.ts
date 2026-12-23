import { type C, box, label, step, brass, cream, ink } from "./fishing/pixels";
const aqua = "#80f1dc",
  slate = "#99bfd0",
  sea = "#104262";
export const frame = (
  c: C,
  x: number,
  y: number,
  w: number,
  h: number,
  fill: string,
  edge: string,
) => {
  step(c, x, y + 3, w, h, "#04152d", 6);
  step(c, x, y, w, h, edge, 6);
  step(c, x + 2, y + 2, w - 4, h - 4, fill, 5);
  box(c, x + 8, y + 3, w - 16, 2, "#ffffff17");
};
export function action(
  c: C,
  x: number,
  y: number,
  w: number,
  h: number,
  str: string,
  hot = false,
  active = false,
) {
  frame(
    c,
    x,
    y,
    w,
    h,
    hot ? brass : active ? "#1b6a82" : sea,
    hot ? "#fff1ad" : active ? aqua : "#387795",
  );
  label(
    c,
    str,
    x + w / 2,
    y + h / 2 + 1,
    18,
    hot ? ink : active ? cream : slate,
  );
}
export function chest(c: C, x: number, y: number, opened: boolean, t: number) {
  c.save();
  c.translate(x, y);
  const lift = opened ? -8 : Math.round(1.4 * Math.sin(3 * t));
  step(c, -23, -4, 46, 23, ink, 3);
  box(c, -20, -1, 40, 17, "#a54b2c");
  for (const dx of [-18, 12]) box(c, dx, -2, 6, 18, "#efa243");
  box(c, -20, 12, 40, 3, "#733448");
  step(c, -23, -17 + lift, 46, 17, ink, 4);
  step(c, -20, -14 + lift, 40, 11, "#d97035", 3);
  box(c, -16, -14 + lift, 32, 3, "#ffdf77");
  box(c, -21, -6 + lift, 42, 4, brass);
  step(c, -7, -7, 14, 14, "#fff59d", 3);
  step(c, -4, -4, 8, 8, "#28c6d6", 2);
  if (opened)
    for (let i = 0; i < 4; i++) {
      const x = -19 + i * 13,
        y = -21 - Math.round(Math.sin(4 * t + i) * 5);
      box(c, x - 1, y - 4, 2, 9, cream);
      box(c, x - 4, y - 1, 9, 2, cream);
    }
  c.restore();
}
