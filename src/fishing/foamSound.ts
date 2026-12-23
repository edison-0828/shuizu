// A cached cloud of short rising resonances models entrained air bubbles.
// Rendering the grains into one buffer avoids a node per droplet on phones.
export function foamSound(ctx: AudioContext) {
  const rate = ctx.sampleRate,
    buf = ctx.createBuffer(2, rate, rate);
  let seed = 60519;
  const rng = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let j = 0; j < 280; j++) {
    const t = rng() ** 1.74 * 0.81,
      hz = 235 + 2100 * rng() ** 2 + 730 * t;
    const start = Math.floor(rate * t),
      len = Math.floor(rate * (0.016 + 7 / hz + rng() * 0.035));
    const vol = (0.018 + 0.042 * rng()) * (1 - t) ** 1.52,
      pan = rng(),
      pitch = 0.12 + 0.31 * rng();
    const a = buf.getChannelData(0),
      b = buf.getChannelData(1);
    for (let i = 0; i < len; i++) {
      const u = i / len,
        phase = ((2 * Math.PI * hz * i) / rate) * (1 + pitch * u);
      const sample =
        vol *
        Math.min(1, u * 30) *
        Math.exp(-5 * u) *
        (Math.sin(phase) + 0.24 * (rng() - 0.5));
      a[start + i] += sample * (1 - pan);
      b[start + i] += sample * pan;
    }
  }
  return buf;
}
