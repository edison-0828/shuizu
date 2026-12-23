import { foamSound } from "./foamSound";
// Small Web Audio voices. Only the noise source is sampled; envelopes and
// pitches run on the audio clock, independently of canvas frame rate.
export class Voices {
  readonly mix: GainNode;
  readonly sea: GainNode;
  readonly noise: AudioBuffer;
  private foam?: AudioBuffer;
  constructor(readonly ctx: AudioContext) {
    this.mix = ctx.createGain();
    this.sea = ctx.createGain();
    this.mix.gain.value = 1.23;
    this.sea.connect(this.mix);
    this.mix.connect(ctx.destination);
    this.noise = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate);
    const data = this.noise.getChannelData(0);
    let seed = 7211;
    for (let i = 0; i < data.length; i++)
      data[i] = (2 * (seed = (seed * 16807) % 2147483647)) / 2147483647 - 1;
  }
  get now() {
    return this.ctx.currentTime;
  }
  pan(out: AudioNode, x: number) {
    if (!this.ctx.createStereoPanner || !x) return out;
    const p = this.ctx.createStereoPanner();
    p.pan.value = x;
    p.connect(out);
    return p;
  }
  private envelope(
    at: number,
    dur: number,
    attack: number,
    vol: number,
    pan: number,
    bus: AudioNode,
  ) {
    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0, at);
    env.gain.linearRampToValueAtTime(vol, at + attack);
    env.gain.exponentialRampToValueAtTime(0.00001, at + dur);
    env.connect(this.pan(bus, pan));
    return env;
  }
  tone(
    hz: number,
    end: number,
    dur: number,
    vol: number,
    pan = 0,
    delay = 0,
    attack = 0.004,
    type: OscillatorType = "sine",
    out: AudioNode = this.mix,
  ) {
    const o = this.ctx.createOscillator(),
      at = this.now + delay;
    o.type = type;
    o.frequency.setValueAtTime(hz, at);
    o.frequency.exponentialRampToValueAtTime(end, at + dur);
    o.connect(this.envelope(at, dur, attack, vol, pan, out));
    o.start(at);
    o.stop(at + dur + 0.01);
  }
  hiss(
    hz: number,
    end: number,
    dur: number,
    vol: number,
    pan = 0,
    delay = 0,
    attack = 0.008,
    q = 0.72,
    out: AudioNode = this.mix,
  ) {
    const s = this.ctx.createBufferSource(),
      filter = this.ctx.createBiquadFilter(),
      at = this.now + delay;
    s.buffer = this.noise;
    s.loop = true;
    filter.type = "bandpass";
    filter.Q.value = q;
    filter.frequency.setValueAtTime(hz, at);
    filter.frequency.exponentialRampToValueAtTime(end, at + dur);
    s.connect(filter).connect(this.envelope(at, dur, attack, vol, pan, out));
    s.start(at, (at * 7.431) % 2.7);
    s.stop(at + dur);
  }
  bell(
    f: number,
    vol: number,
    pan: number,
    delay = 0,
    duration = 1.24,
    out: AudioNode = this.mix,
  ) {
    for (const [ratio, gain, tail] of [
      [1, 1, 1],
      [2.006, 0.28, 0.67],
      [3.98, 0.105, 0.31],
      [5.08, 0.046, 0.2],
    ]) {
      this.tone(
        f * ratio,
        f * ratio * 0.999,
        duration * tail * 1.39,
        vol * gain,
        pan,
        delay,
        0.007,
        "sine",
        out,
      );
    }
    this.tone(
      f * 1.002,
      f,
      duration,
      vol * 0.24,
      -pan,
      0.134 + delay,
      0.03,
      "sine",
      out,
    );
  }
  drop(
    hz: number,
    vol: number,
    delay = 0,
    pan = 0.32,
    out: AudioNode = this.mix,
  ) {
    this.tone(hz, hz * 2.55, 0.119, vol, pan, delay, 0.006, "sine", out);
    this.hiss(2600, 1150, 0.085, vol * 0.8, pan, delay, 0.003, 1, out);
  }
  bubbles(vol: number, pan: number, rate: number, bus: AudioNode = this.mix) {
    const source = this.ctx.createBufferSource(),
      level = this.ctx.createGain();
    source.buffer = this.foam ??= foamSound(this.ctx);
    source.playbackRate.value = rate;
    level.gain.value = vol;
    source.connect(level).connect(this.pan(bus, pan));
    source.start(this.now + 0.024);
  }
  splash(size: number, pan: number) {
    this.tone(
      193 / size,
      63 / size,
      0.34 * size,
      0.102,
      pan,
      0,
      0.008,
      "triangle",
    );
    this.bubbles(1.15, pan, 1 / size);
    this.hiss(540, 144, 0.84 * size, 0.38, pan, 0, 0.026);
    this.hiss(3200, 860, 0.65 * size, 0.18, pan, 0.016, 0.04);
    this.hiss(780, 3100, 0.62 * size, 0.095, -pan, 0.07, 0.098);
    for (let i = 0; i < 12; i++)
      this.drop(
        (280 + ((i * 527) % 1093)) / size,
        0.025 + 0.034 * (1 - i / 13),
        0.012 + 0.004 * i * i * size,
        pan + 0.22 * Math.sin(i * 4),
      );
  }
}
