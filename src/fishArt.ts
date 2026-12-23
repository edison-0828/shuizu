import { lustre } from "./life/lustre";
import { drawLife } from "./life/draw";
import { crest, iris } from "./finArt";
import { spine } from "./swim";
import { baseId, total } from "./catalog";
import { Fish, clamp } from "./shoal";
import { ink, rare, species, skin, density } from "./fishSkin";
const { sin, cos, abs } = Math;
export function paintFish(
  c: CanvasRenderingContext2D,
  f: Fish,
  x: number,
  y: number,
  scale: number,
) {
  if (f.k >= total * 2) return lustre(c, f, x, y, scale, paintBase);
  paintBase(c, f, x, y, scale);
}
function paintBase(
  c: CanvasRenderingContext2D,
  f: Fish,
  x: number,
  y: number,
  scale: number,
) {
  const id = baseId(f.k),
    alt = f.k >= total;
  if (id >= 12) return drawLife(c, f, id, alt, x, y, scale);
  const [dark, base, light, fin] = alt ? rare[id] : species[id];
  const [, , , , h, len] = species[id];
  const { g, offset, bend, push } = spine(f);
  const a = f.trunk,
    m = abs(a),
    side = a < 0 ? -1 : 1,
    w = f.beat,
    stroke = sin(w) * f.pulse;
  const finPhase = f.finBeat,
    breath = sin(finPhase * 0.5);
  const scaleX = 0.5 + 0.5 * m;
  const deform = (u: number) => offset(u) * m;
  const detail = scale * f.size > 0.66;
  c.save();
  c.translate(
    x + stroke * 2,
    y +
      scale * f.size * (breath * 0.31 * g.lift + sin(w) * 0.18 * push) +
      stroke * 3,
  );
  c.rotate(f.pitch + 0.024 * sin(w - 0.8) * push * g.flex + 0.59 * stroke);
  c.scale(scale * f.size * len, scale * f.size);
  c.imageSmoothingEnabled = false;
  c.lineJoin = "round";
  const opacity = c.globalAlpha;
  function shape(color: string | CanvasGradient, p: number[], border = 0) {
    c.beginPath();
    for (let i = 0; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]);
    c.closePath();
    c.fillStyle = color;
    c.fill();
    if (border) {
      c.lineWidth = border;
      c.strokeStyle = ink;
      c.stroke();
    }
  }
  function ray(
    color: string,
    x: number,
    y: number,
    u: number,
    v: number,
    width = 0.55,
  ) {
    c.strokeStyle = color;
    c.lineWidth = width;
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(u, v);
    c.stroke();
  }
  // A second trailing joint carries the flexible fan behind the peduncle.
  const root = 2 * a - 15 * side * scaleX;
  const rx = m * root + (1 - m) * (-9 * f.tailFace);
  const ry = deform(-13);
  const t = (f.tailFace + f.tipFace) * 0.5;
  const projection = clamp(abs(t) * 1.65, 0, 1);
  const sweep = push * g.sweep * projection;
  c.save();
  c.globalAlpha = opacity * clamp(abs(t) * 4 - 0.68, 0, 1);
  const fanWave = sin(w - 3.6);
  const tip =
    rx - 6 * f.tailFace - 6 * f.tipFace + t * 1.55 * sweep * fanWave * fanWave;
  const ty = ry * 0.94 + 3.05 * sweep * fanWave + 3.1 * bend * projection;
  const fork = [-1, 2, 1, 3, 5, 5.5, 2, -1, -1, 2, 6, 0][id];
  const span =
    [6, 7, 6, 6, 6, 8, 6, 4, 8, 7, 7, 6][id] *
    (0.16 + 0.84 * projection ** 2) *
    (0.93 + 0.12 * bend + 0.07 * cos(w - 3.22));
  const edge = (u: number) =>
    tip +
    t *
      (fork * (1 - abs(u)) * (0.55 + 0.45 * projection) +
        (fork < 1 ? 3 * u * u : 0) +
        u * (ty - ry) * 0.33);
  const lip = (u: number) =>
    ty + span * u + 0.66 * sweep * (sin(w - 3.6 - abs(u) * 0.84) - fanWave);
  const hingeX = rx - 3.4 * t,
    hingeY = ry + 1.43 * sweep * sin(w - 2.91) + 1.8 * bend * projection;
  const tail = [rx + a * 1.4, ry - 1.82, hingeX, hingeY - 2.24];
  for (let j = -4; j <= 4; j++) tail.push(edge(j / 4), lip(j / 4));
  tail.push(hingeX, hingeY + 2.24, rx + a * 1.4, ry + 1.82);
  const caudal = c.createLinearGradient(rx, ry, tip, ty);
  caudal.addColorStop(0, dark);
  caudal.addColorStop(0.31, fin);
  caudal.addColorStop(0.72, fin + "ec");
  caudal.addColorStop(1, light + "e6");
  shape(caudal, tail, 0.95);
  c.save();
  c.clip();
  if (detail) {
    for (let j = -4; j < 4; j++) {
      const u = j / 4,
        v = u + 0.25;
      const trim = 0.8 * t;
      ray(light + "d9", edge(u) + trim, lip(u), edge(v) + trim, lip(v), 0.63);
      if (id === 8 || id === 7 || id === 2 || id === 11 || alt) {
        const d = 0.68;
        c.fillStyle = alt ? "#fffad1" : id === 11 ? "#73f8ff" : ink + "bc";
        c.fillRect(
          rx + (edge(u) - rx) * d - 0.4,
          ry + (lip(u) - ry) * d - 0.4,
          0.86,
          0.86,
        );
      }
    }
  }
  if (detail) {
    for (let j = -3; j <= 3; j++) {
      const u = j / 4;
      c.beginPath();
      c.moveTo(rx, ry + u);
      c.quadraticCurveTo(hingeX, hingeY + u * 1.9, edge(u), lip(u));
      c.lineWidth = 0.64;
      c.strokeStyle = j % 2 ? "#fffbc68f" : "#24185066";
      c.stroke();
    }
    if ([0, 1, 8, 9].includes(id))
      for (let i = -4; i < 4; i++) {
        const a = i / 4,
          b = a + 0.25;
        ray(
          id === 9 ? light : ink,
          edge(a) + t * 1.35,
          lip(a) * 0.91 + ty * 0.09,
          edge(b) + t * 1.35,
          lip(b) * 0.91 + ty * 0.09,
          0.82,
        );
      }
  }
  c.restore();
  c.restore();
  // Dorsal and anal fins follow the local tangent and flex in the flow.
  c.save();
  c.scale(side * Math.max(m, 0.075), 1);
  const flutter = (id === 7 ? 1.3 : 0.42) * sin(finPhase - 1.2);
  c.transform(
    1,
    -deform(-11) / 14,
    0.045 * sin(w - 1.45) * m,
    1 + 0.047 * flutter + 0.05 * bend,
    0,
    deform(-4),
  );
  c.drawImage(crest(f.k), -17, -21, 34, 42);
  if (id === 6) {
    const sway =
      2.5 * sin(finPhase * 0.73 - 1.6) + 1.4 * sin(w - 2.8) + bend * 3;
    const streamer = c.createLinearGradient(0, -13, 0, -26);
    streamer.addColorStop(0, fin);
    streamer.addColorStop(0.46, light);
    streamer.addColorStop(1, "#fffef3");
    c.beginPath();
    c.moveTo(-0.6, -h + 1);
    c.bezierCurveTo(-4, -22, -6, -27, -15, -26 + sway * 0.6);
    c.quadraticCurveTo(-21, -25 + sway, -24, -27 + sway);
    c.bezierCurveTo(-19, -22 + sway, -14, -25 + sway, -10, -21);
    c.quadraticCurveTo(-8, -19, -8, -10);
    c.closePath();
    c.lineWidth = 1.15;
    c.strokeStyle = ink;
    c.stroke();
    c.fillStyle = streamer;
    c.fill();
    c.beginPath();
    c.moveTo(-5, -14);
    c.quadraticCurveTo(-6, -24, -14, -25 + sway * 0.72);
    c.lineWidth = 0.78;
    c.strokeStyle = fin;
    c.stroke();
    ray("#ffffffdc", -3, -16, -6, -21, 0.57);
  }
  if (id === 8)
    for (let j = -3; j <= 3; j++) {
      const end = j * 5.5 - 3 + sin(finPhase - 0.4 * j) * 1.6,
        v = -22 + abs(j) * 2 + sin(w * 0.4 + j);
      shape(fin, [j * 3 - 2, -6, end, v, j * 3 + 2, -7], 1);
      ray(light, j * 3, -8, end, v, 0.8);
      for (let s of [0.44, 0.69, 0.85]) {
        const sx = j * 3 + (end - j * 3) * s,
          sy = -7 + (v + 7) * s;
        ray(s === 0.69 ? dark : light, sx - 0.74, sy, sx + 0.74, sy, 0.88);
      }
      ray(
        ink,
        (j * 3 + end) * 0.5 - 1,
        (v - 7) * 0.5,
        (j * 3 + end) * 0.5 + 1,
        (v - 7) * 0.5,
        1.2,
      );
    }
  c.restore();
  // Displace adjacent skin columns along the same curve as the fins.
  // Keep the front-facing projection symmetric through the sign change.
  const alpha = clamp((m - 0.07) * 2.55, 0, 1);
  c.save();
  c.translate(2 * a, 0);
  c.scale(side * scaleX, 1);
  if (alpha < 1) {
    c.globalAlpha = opacity * (1 - alpha ** 12);
    c.drawImage(skin(f.k, true), -18, -15, 36, 30);
  }
  if (alpha > 0) {
    c.globalAlpha = opacity * alpha;
    const body = skin(f.k);
    if (!detail) c.drawImage(body, -18, -15, 36, 30);
    else {
      // Extend each band by one matching texel to cover antialiased edges under rotation.
      const step = scale * f.size > 1.45 ? 2 : 4;
      for (let i = 0; i < 24 * density; i += step) {
        const u = i / density - 16;
        c.drawImage(
          body,
          i,
          0,
          step + 1,
          body.height,
          u,
          deform(u + (0.5 * step) / density) - 15,
          (step + 1) / density,
          30,
        );
      }
      c.drawImage(
        body,
        24 * density,
        0,
        12 * density,
        body.height,
        8,
        -15,
        12,
        30,
      );
    }
  }
  c.restore();
  const head = a + 0.34 * (f.face - a);
  const jaw = 0.57 + f.chomp * (1.4 + sin(w * 2));
  shape(ink, [
    16 * head - 1.65,
    1.5,
    16 * head + 1.65,
    1.53 - 0.1 * m,
    16 * head + 1,
    1.6 + jaw,
    16 * head - 1,
    1.5 + jaw,
  ]);
  if (f.chomp > 0.25)
    ray(
      "#ff9877",
      16 * head - 0.8,
      1.7 + jaw * 0.6,
      16 * head + 0.8,
      1.7 + jaw * 0.6,
    );
  for (const d of [-1, 1]) {
    const visible = clamp(1 + Math.min(0, d * head) * 3.3 + 0.28, 0, 1);
    if (!visible) continue;
    c.globalAlpha = opacity;
    const ex =
        d * head < 0
          ? d * (5 + abs(head) * 9)
          : (id === 2 || id === 6 ? 5 : 6) * head + d * 5,
      ey = -h * 0.29;
    c.save();
    c.translate(ex, ey);
    const radius = id === 10 ? 1.81 : id === 7 ? 3.15 : 2.57;
    c.scale((visible * radius) / 2.5, ((0.65 + 0.35 * visible) * radius) / 2.5);
    c.drawImage(iris(f.k), -2.86, -2.86, 5.72, 5.72);
    c.restore();
    // Paired pectorals fan out in front view. Flying fish extend the lower rays.
    const wing = f.wing,
      fan = [0.89, 1, 0.82, 0.79, 1.75, 0.86, 0.9, 0.7, 1.74, 0.98, 0.7, 0.95][
        id
      ];
    const start = 5 * a + d * (1 - m) * 5;
    const phase = finPhase + 0.55 * d * (1 - m) + 0.41 * d * f.turn;
    const scull = sin(phase + 0.22 * sin(phase));
    const strokeSize = g.fan * (1 - 0.36 * f.effort + 0.46 * bend) * (1 - wing);
    const reach =
      -(8 + wing * 8 + 1.45 * strokeSize * cos(phase)) * a * fan +
      d * (1 - m) * (8 + 2 * scull) * visible;
    const v = 1.56 + scull * strokeSize * 1.72 + wing * 8 + deform(-4) * 0.47;
    const spread =
      fan * (4.1 + strokeSize * cos(phase - 0.43) + wing * 2 + 1.16 * bend);
    const color = [0, 1, 5, 7, 8, 9].includes(id) ? fin : base;
    const blade = id === 4 || id === 10;
    const arc = (j: number) =>
      start +
      reach * (blade ? 1 - 0.66 * j : 1 - 0.35 * j * j + 0.07 * sin(j * 3));
    const edgeY = (j: number) =>
      v +
      spread * (blade ? j * 0.62 : j) +
      strokeSize * 0.94 * (sin(phase - j * 1.28) - sin(phase));
    const points = [start, 0.6, start + reach * 0.72, v - 0.47];
    for (let i = 0; i <= 5; i++) points.push(arc(i / 5), edgeY(i / 5));
    points.push(start + reach * 0.34, edgeY(1) - 0.55, start, 2.85);
    c.globalAlpha = opacity * visible * 0.88;
    const membrane = c.createLinearGradient(
      start,
      0,
      start + reach,
      v + spread * 0.68,
    );
    membrane.addColorStop(0, dark);
    membrane.addColorStop(0.37, color);
    membrane.addColorStop(0.81, (id === 4 ? fin : color) + "c0");
    membrane.addColorStop(1, light + "da");
    shape(membrane, points, 0.62);
    if (detail)
      for (let j = 0; j < 5; j++) {
        const u = j / 5;
        ray(
          id === 0 ? ink : light + "ef",
          arc(u),
          edgeY(u),
          arc(u + 0.2),
          edgeY(u + 0.2),
          id === 0 ? 0.65 : 0.38,
        );
      }
    if (detail) {
      for (let j = 0; j < 4; j++) {
        const u = 0.1 + 0.25 * j;
        ray(
          j % 2 ? "#ffffff97" : "#15254e66",
          start,
          1 + j * 0.34,
          arc(u),
          edgeY(u),
          id === 8 ? 0.76 : 0.33,
        );
      }
      ray("#fffccebe", start, 0.67, start + reach * 0.72, v - 0.39, 0.57);
    }
    if (id === 8)
      for (let j = 0; j < 5; j++) {
        const u = j * 0.25;
        ray(
          j % 2 ? light : fin,
          start,
          1 + j * 0.42,
          arc(u) + reach * (0.1 + 0.09 * cos(j)),
          edgeY(u) + j * 0.91,
          1.14,
        );
        ray(
          ink,
          arc(u) - reach * 0.18,
          edgeY(u) * 0.9,
          arc(u) - reach * 0.13,
          edgeY(u) * 0.94,
          0.94,
        );
      }
  }
  c.globalAlpha = opacity;
  if (alt && detail)
    for (let i = 0; i < 3; i++) {
      const r = 0.12 + 1.07 * (0.5 + 0.5 * sin(f.clock * 3 + i * 2)) ** 3;
      const u = cos(f.clock * 0.66 + i * 2.1) * 21,
        v = sin(f.clock * 0.66 + i * 2.1) * 17;
      c.fillStyle = "#fffdba";
      c.fillRect(u - 0.45, v - r, 0.9, 2 * r);
      c.fillRect(u - r, v - 0.45, 2 * r, 0.9);
    }
  c.restore();
}
