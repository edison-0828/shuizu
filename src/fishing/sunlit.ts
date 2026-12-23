import type { C } from "./pixels";
// Scan the surface in perspective. Higher frequencies cluster close to the horizon.
// Derive broken mirror bands from the local wave slope rather than random noise.
const { sin, cos, abs } = Math;
const top = document.createElement("canvas");
top.width = 405;
top.height = 86;
const ctx = top.getContext("2d")!,
  field = ctx.createImageData(405, 86);
const pixels = new Uint32Array(field.data.buffer);
const a = new Float32Array(405),
  b = new Float32Array(405),
  d = new Float32Array(405);
export function highlights(c: C, t: number, sun = 274) {
  for (let i = 0; i < 405; i++) {
    a[i] = sin(i * 0.092 + t * 0.91) + 0.61 * sin(i * 0.19 - t * 0.74);
    b[i] = cos(i * 0.048 - t * 1.6) * 0.83 + sin(i * 0.22 + t * 1.75) * 0.4;
    d[i] = sin(i * 0.029 + t * 0.73) * 0.72 + sin(i * 0.056 - t * 1.34);
  }
  for (let j = 0; j < 86; j++) {
    const v = j / 86;
    const y = 17 * Math.sqrt(j + 4);
    const p = sin(y * 0.91 + t * 1.21),
      q = cos(y * 1.51 - t * 1.72),
      r = sin(y * 0.27 - t);
    const weight = sin(y * 0.71 + t * 0.44);
    for (let i = 0; i < 405; i++) {
      const s = a[i] * p + b[i] * q + d[i] * r + weight;
      const shine = abs(i - sun) < (12 + v * 43) * (1 + b[i] * 0.38);
      pixels[i + j * 405] =
        shine && s > 1.45
          ? 0xcadaffff
          : s > 2.62
            ? 0xb1fffef2
            : s > 1.56
              ? 0x66fff578
              : s > 0.74
                ? 0x33fbee74
                : s < -2.6
                  ? 0x73945704
                  : s < -1.28
                    ? 0x49a85b03
                    : s < -0.75
                      ? 0x28ab6902
                      : 0;
    }
  }
  ctx.putImageData(field, 0, 0);
  c.drawImage(top, 0, 181);
}
