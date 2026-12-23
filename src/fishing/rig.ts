import { Duel, ease, pulse, sat } from "./duel";
import type { Tide } from "./tide";
import { rodPose } from "./rod";
const { sin, cos, PI } = Math;
const mix = (a: number, b: number, q: number) => a + (b - a) * q;
export function rig(p: Tide, t: number, d: Duel): Rig {
  const original = { ...p };
  const rod = rodPose(t, p.roll, d);
  const x = p.x + cos(p.roll) * rod.x - sin(p.roll) * rod.y,
    y = p.y + sin(p.roll) * rod.x + cos(p.roll) * rod.y;
  const s = d.phase,
    a = d.age,
    water = p.floatY;
  const air = s === "ready" || (s === "cast" && a < 1.05);
  let dip = d.peck * 8,
    fish = 0,
    pitch = -0.18,
    offset = 0;
  if (s === "nibble") {
    fish = ease(a / 0.4);
    offset =
      135 * (1 - ease(a / 0.96)) +
      19 * pulse(a - 1.3, 0.19) +
      14 * pulse(a - 1.92, 0.18) +
      5 * (1 - d.peck);
  }
  if (s === "bite" || s === "fight" || s === "landed") {
    const bite =
      s === "bite"
        ? ease(a / 0.23)
        : s === "fight"
          ? ease(((d.previous?.age ?? 0) + a) / 0.23)
          : 1;
    dip = 31 * bite + 3 * sin(t * 8) * bite;
    fish = 1;
    pitch += bite * (0.35 + 0.17 * sin(t * 9));
    p.floatX += bite * 8;
    p.baitX += bite * 14;
    p.baitY += bite * 14;
  }
  p.floatY += dip;
  p.baitY += dip * 0.46;
  p.baitX += dip * 0.12;
  p.angle += dip * 0.014;
  if (s === "fight" || s === "landed") {
    const q = s === "landed" ? 1 : d.pull,
      k = ease(d.progress);
    const kick = s === "landed" ? Math.exp(-a * 3) : 1;
    p.baitX = mix(
      p.baitX,
      251 +
        (1 - k) * (49 + 43 * d.run + 32 * sin(3 * t)) +
        kick * 4 * sin(t * 14),
      q,
    );
    p.baitY = mix(
      p.baitY,
      284 +
        (1 - k) * (117 + 47 * d.run + 17 * sin(t * 4)) +
        kick * (4 + 3 * d.run) * cos(t * 12),
      q,
    );
    pitch = mix(
      pitch,
      -1.24 +
        (0.65 * sin(t * 4.4) + (0.17 + 0.19 * d.run) * sin(t * 18)) * kick +
        0.13 * sin(t * 3),
      q,
    );
    if (s === "landed") {
      p.baitY -= 68 * ease(a / 0.53);
      p.baitX += 6 * sin(a * 4) * ease(a / 0.5);
      pitch -= 0.23 * ease(a / 0.4);
    }
    const slack = s === "landed" ? 0 : 1 - sat(d.tension * 1.8);
    p.floatX = mix(p.floatX, mix(x, p.baitX, 0.44) + slack * 5, q);
    p.floatY = mix(p.floatY, mix(y, p.baitY, 0.44) + slack * 11, q);
    p.angle = mix(p.angle, Math.atan2(x - p.baitX, p.baitY - y), q);
  }
  const readyX = x + 6 * sin(t * 2),
    readyY = y + 39;
  if (s === "cast" || s === "ready" || s === "lost" || s === "release") {
    const f =
      s === "cast"
        ? sat((a - 0.46) / 0.59)
        : s === "lost"
          ? 1 - ease(a / 0.65)
          : 0;
    const arc = s === "cast" ? sin(PI * f) : 0;
    const sink = s === "cast" ? ease((a - 0.99) / 0.69) : f;
    const launch = ease(f / 0.19) * (1 - f);
    p.floatX = mix(readyX, p.floatX, f) + arc * 16 - 18 * launch;
    p.floatY =
      mix(readyY, p.floatY, f) -
      arc * 90 +
      6 * pulse((s === "cast" ? a : 0) - 1.1, 0.06);
    p.angle += arc * 1.15;
    p.baitX = mix(p.floatX + 4 * sin(t * 2 - 0.45) - arc * 28, p.baitX, sink);
    p.baitY = mix(p.floatY + 32 - arc * 19, p.baitY, sink);
  }

  if (s === "lost" && d.previous && a < 0.66) {
    const prev = rig({ ...original }, t, d.previous),
      q = ease(a / 0.65);
    for (const key of ["floatX", "floatY", "baitX", "baitY", "angle"] as const)
      p[key] = mix(prev.p[key], p[key], q);
    fish = prev.fish * (1 - q);
    pitch = mix(prev.pitch, 0.69, q);
    offset = prev.offset;
    return {
      p,
      rod,
      x,
      y,
      water,
      air,
      fish,
      pitch,
      offset,
      fishX: prev.p.baitX + 92 * q,
      fishY: prev.p.baitY + 63 * q,
    };
  }
  if (s === "release") {
    const drop = ease(a / 0.44),
      swim = ease((a - 0.32) / 0.63);
    fish = 1 - swim;
    pitch = -1.47 + 2 * drop;
    const fishX = 251 + 6 * sin((d.progress + a) * 4) + swim * 126,
      fishY = 216 + drop * 99 + 65 * swim;
    const q = ease(a / 0.51);
    p.baitX = mix(fishX, p.baitX, q);
    p.baitY = mix(fishY, p.baitY, q);
    p.floatX = mix(mix(x, fishX, 0.44), p.floatX, q);
    p.floatY = mix(mix(y, fishY, 0.44), p.floatY, q);
    return {
      p,
      rod,
      x,
      y,
      water,
      air: true,
      fish,
      pitch,
      offset,
      fishX,
      fishY,
    };
  }
  return {
    p,
    rod,
    x,
    y,
    water,
    air,
    fish,
    pitch,
    offset,
    fishX: p.baitX,
    fishY: p.baitY,
  };
}
export type Rig = {
  p: Tide;
  rod: ReturnType<typeof rodPose>;
  x: number;
  y: number;
  water: number;
  air: boolean;
  fish: number;
  pitch: number;
  offset: number;
  fishX: number;
  fishY: number;
};
