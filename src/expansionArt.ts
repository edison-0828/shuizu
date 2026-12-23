import type { Game } from "./game";
import { X, Y } from "./hall";
import { type C, step, label } from "./fishing/pixels";
export function bayMarkers(c: C, g: Game) {
  const h = g.hall;
  if (h.extra && !g.designer.open && !h.preview && h.local.length < h.limit)
    for (let j = 0; j < h.extra / 130; j++)
      for (let n = 2; n < 29; n += 4) {
        const row = 13 + j * 5;
        if (
          h.local.some(
            (v) => Math.abs(v.row - row) < 4 && Math.abs(v.col - n) < 4,
          ) ||
          h.items.some(
            (v) => Math.abs(v.row - row) < 5 && Math.abs(v.col - n) < 3,
          )
        )
          continue;
        const x = X(n),
          y = Y(row) - 47;
        step(c, x - 16, y - 16, 32, 32, "#03223d99", 4);
        label(c, "+", x, y, 25, "#a8e2ed");
      }
}
