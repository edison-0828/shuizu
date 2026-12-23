import { Voices } from "./synthesis";
const { sin, cos } = Math;
// Each layer dies with its own bus; changing waters crossfades the old shore.
export class Ambience {
  private beds: {
    source: AudioBufferSourceNode;
    gain: GainNode;
    filter: BiquadFilterNode;
  }[] = [];
  private bus: GainNode;
  private age = 0;
  private nextCall = 1.8;
  private nextLap = 0.42;
  private count = 0;
  constructor(
    private v: Voices,
    readonly zone: number,
  ) {
    const a = v.ctx;
    this.bus = a.createGain();
    this.bus.gain.value = 0;
    this.bus.connect(v.sea);
    this.bus.gain.setTargetAtTime(1, v.now, 0.22);
    for (let i = 0; i < 4; i++) {
      const source = a.createBufferSource(),
        filter = a.createBiquadFilter(),
        gain = a.createGain();
      source.buffer = v.noise;
      source.loop = true;
      source.playbackRate.value = 0.67 + 0.113 * i;
      filter.type = i < 2 ? "lowpass" : "bandpass";
      filter.Q.value = i === 3 ? 2 : 0.7;
      gain.gain.value = 0;
      source
        .connect(filter)
        .connect(gain)
        .connect(v.pan(this.bus, [-0.7, 0.7, -0.42, 0.44][i]));
      source.start(v.now, i * 0.71);
      this.beds.push({ source, gain, filter });
    }
  }
  end() {
    this.bus.gain.setTargetAtTime(0, this.v.now, 0.07);
    for (const l of this.beds) l.source.stop(this.v.now + 0.4);
  }
  tick(dt: number) {
    this.age += dt;
    const t = this.age,
      z = this.zone,
      v = this.v,
      b = this.bus;
    this.beds.forEach(({ gain, filter }, i) => {
      const surf =
        0.5 +
        0.32 * sin(t * (1.03 + 0.14 * i) + 2 * i) +
        0.18 * cos(t * 2.21 + i * 4);
      const f = [
        [260, 435, 1460, 3500],
        [175, 330, 820, 2260],
        [192, 290, 565, 1940],
      ][z][i];
      const level = [
        [0.109, 0.085, 0.044, 0.019],
        [0.118, 0.104, 0.042, 0.013],
        [0.065, 0.056, 0.031, 0.009],
      ][z][i];
      gain.gain.setTargetAtTime(level * (0.31 + surf), v.now, 0.1);
      filter.frequency.setTargetAtTime(f * (0.78 + 0.52 * surf), v.now, 0.14);
    });
    if (t > this.nextLap) {
      this.nextLap = t + 1.58 + 0.46 * sin(t * 7) + z * 0.4;
      const side = 0.7 * sin(t * 2.5);
      v.bubbles(0.22, side, 0.72 + 0.14 * cos(t), b);
      v.hiss(720, 205, 0.82, 0.104, side, 0, 0.075, 0.67, b);
      for (let j = 0; j < 4; j++)
        v.drop(235 + 97 * j + 67 * cos(t + j), 0.015, 0.045 * j * j, side, b);
    }
    if (t < this.nextCall) return;
    const p = 0.65 * cos(t * 0.53),
      n = this.count++;
    this.nextCall = t + [7.3, 5.6, 3.4][z] + 1.2 * sin(n * 23 + 2);
    if (!z) {
      // A distant, falling gull call with a softer answering cry.
      for (const j of [0, 1]) {
        const hz = (918 + 43 * sin(n)) * (1 - 0.12 * j);
        v.tone(
          hz,
          hz * 0.46,
          0.82,
          0.029 - j * 0.01,
          p,
          j * 0.54,
          0.125,
          "triangle",
          b,
        );
        v.tone(hz * 2, hz * 1.12, 0.54, 0.011, p, j * 0.54, 0.13, "sine", b);
      }
    } else if (z === 1) {
      // Distant buoy, followed by the smaller clapper on the return swing.
      const f = n % 2 ? 392 : 330;
      v.bell(f, 0.038, p, 0, 2.2, b);
      v.bell(f * 1.5, 0.015, p, 0.38, 1.6, b);
      v.hiss(1400, 460, 1.8, 0.066, -p, 0.16, 0.32, 1.1, b);
    } else {
      for (let j = 0; j < 6; j++) {
        const f = 3420 + 42 * cos(n + j * 0.7);
        v.tone(f, f * 1.049, 0.095, 0.012, p, j * 0.071, 0.022, "sine", b);
      }
      v.hiss(670, 1190, 2, 0.036, -p, 0.05, 0.53, 1.6, b);
      if (n % 2 === 0) v.tone(524, 331, 1.12, 0.029, -p, 0.68, 0.18, "sine", b);
    }
  }
}
