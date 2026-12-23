import type { Game } from "../game";
import { Voices } from "./synthesis";
import { Ambience } from "./ambience";
import { sat } from "./duel";
export type Cue =
  | "load"
  | "cast"
  | "splash"
  | "tap"
  | "bite"
  | "strike"
  | "surge"
  | "slip"
  | "land"
  | "release"
  | "snap"
  | "miss"
  | "shell"
  | "turn"
  | "foil"
  | "seal";
export class FishingSound {
  private v?: Voices;
  private coast?: Ambience;
  private active = false;
  private line?: { osc: OscillatorNode; level: GainNode };
  private tooth = 0;
  private drag = 0;
  private serial = 0;
  constructor(private g: Game) {}
  unlock() {
    if (!window.AudioContext) return;
    try {
      const a = (this.g.audio ??= new AudioContext());
      if (a.state === "suspended") void a.resume().catch(() => {});
    } catch {
      /* Visual feedback remains usable without an audio device. */
    }
  }
  toggle() {
    this.g.save.quiet = !this.g.save.quiet;
    this.g.persist();
    this.sync(0);
  }
  sync(dt: number) {
    const g = this.g,
      d = g.fishing.duel,
      ctx = g.audio;
    if (!ctx) return;
    const on = g.fishing.open && !g.save.quiet && !document.hidden;
    if (on !== this.active) {
      this.active = on;
      if (on) {
        const v = (this.v ??= new Voices(ctx));
        v.mix.gain.setTargetAtTime(1.23, v.now, 0.016);
      } else {
        this.coast?.end();
        this.coast = undefined;
        this.line?.osc.stop(ctx.currentTime + 0.06);
        this.line = undefined;
        this.v?.mix.gain.setTargetAtTime(0, ctx.currentTime, 0.01);
        this.v = undefined;
      }
    }
    const v = this.v;
    if (!v) return;
    if (this.coast?.zone !== g.zone) {
      this.coast?.end();
      this.coast = new Ambience(v, g.zone);
    }
    this.coast.tick(dt);
    v.sea.gain.setTargetAtTime(
      g.landing.prize ? 0.22 : d.phase === "fight" ? 0.54 : 1,
      v.now,
      0.12,
    );
    if (d.phase !== "fight") {
      this.tooth = 0;
      this.drag = 0;
      if (this.line) {
        this.line.level.gain.setTargetAtTime(0, v.now, 0.024);
        this.line.osc.stop(v.now + 0.17);
        this.line = undefined;
      }
      return;
    }
    if (!this.line) {
      const osc = ctx.createOscillator(),
        level = ctx.createGain();
      osc.type = "triangle";
      level.gain.value = 0;
      osc.connect(level).connect(v.pan(v.mix, 0.18));
      osc.start(v.now);
      this.line = { osc, level };
    }
    const stress = sat((d.tension - 0.35) * 1.35);
    this.line.osc.frequency.setTargetAtTime(
      230 + stress * 483 + Math.sin(d.age * 39) * 11 + 14 * d.gear.line,
      v.now,
      0.025,
    );
    this.line.level.gain.setTargetAtTime(0.055 * stress * stress, v.now, 0.028);
    const tooth = Math.floor(d.reel * 1.25);
    if (this.tooth !== tooth && d.holding) {
      const pitch = 1 + 0.21 * d.tension + 0.04 * Math.sin(tooth * 14);
      v.hiss(
        4200 * pitch,
        1120,
        0.046,
        0.052 + 0.02 * Math.sin(tooth * 16) + 0.027 * d.tension,
        -0.15,
        0,
        0.001,
        1.3,
      );
      v.tone(
        890 * pitch,
        510,
        0.046,
        tooth % 4 ? 0.028 : 0.047,
        -0.15,
        0,
        0.001,
        "triangle",
      );
      if (tooth % 3 === 0) v.tone(230, 178, 0.06, 0.035, -0.12, 0.006, 0.002);
    }
    this.tooth = tooth;
    this.drag -= dt;
    if (this.drag <= 0 && d.run > 0.19) {
      this.drag = 0.11 - 0.062 * d.run;
      v.hiss(
        d.holding ? 1430 : 2790,
        740,
        0.151,
        0.048 + d.run * 0.049,
        0.18,
        0,
        0.014,
        1.7,
      );
      if (!d.holding)
        v.tone(1530, 740, 0.047, 0.025, -0.16, 0, 0.003, "triangle");
    }
  }
  play(c: Cue) {
    const v = this.v;
    if (!v || !this.active) return;
    const l = this.g.landing,
      f = this.g.fishing.duel;
    switch (c) {
      case "load":
        v.tone(189, 305, 0.32, 0.07, -0.2, 0, 0.019, "triangle");
        v.hiss(770, 320, 0.25, 0.09);
        break;
      case "cast":
        v.hiss(460, 4200, 0.51, 0.34, -0.16, 0, 0.123);
        v.hiss(2950, 420, 0.43, 0.17, 0.36, 0.12, 0.041);
        v.tone(1060, 304, 0.47, 0.04, 0.19, 0.12, 0.027);
        break;
      case "splash":
        v.splash(0.91, 0.46);
        break;
      case "tap":
        v.drop(430 + (this.serial++ % 2) * 118, 0.113);
        v.tone(211, 145, 0.104, 0.086, 0.31);
        break;
      case "bite":
        v.splash(0.67, 0.35);
        v.bell(784, 0.123, 0.26, 0.032, 0.54);
        v.bell(1175, 0.102, 0.21, 0.12, 0.59);
        break;
      case "strike":
        v.hiss(3460, 391, 0.29, 0.25, -0.11);
        v.tone(384, 1140, 0.28, 0.098, 0.06, 0, 0.006, "triangle");
        v.tone(169, 87, 0.23, 0.145, -0.2);
        break;
      case "surge":
        v.bubbles(0.47, 0.32, 0.55 + 0.1 * Math.sin(f.age));
        v.hiss(520, 134, 0.73, 0.32, 0.32, 0, 0.084);
        v.tone(132, 64, 0.46, 0.113, 0.22, 0.04, 0.07);
        for (let i = 0; i < 6; i++) v.drop(172 + i * 51, 0.045, 0.045 * i);
        break;
      case "slip":
        v.hiss(3300, 876, 0.34, 0.12, 0.03);
        break;
      case "land":
        v.splash(1.23, 0.26);
        break;
      case "release":
        v.splash(1.07, 0.2);
        break;
      case "snap":
        v.hiss(5470, 1310, 0.15, 0.31);
        v.tone(1870, 123, 0.27, 0.11, 0.1, 0, 0.001, "triangle");
        break;
      case "miss":
        v.drop(265, 0.103);
        v.tone(325, 159, 0.43, 0.068);
        break;
      case "shell":
        v.hiss(
          520,
          3700,
          l.special ? 1.15 : 0.6,
          0.09,
          0,
          0,
          l.special ? 0.67 : 0.25,
        );
        v.bell(392, 0.067, -0.18);
        if (l.special)
          for (let j = 0; j < 5; j++)
            v.bell(
              [294, 440, 587, 740, 880][j],
              0.064,
              -0.6 + j * 0.29,
              j * 0.135,
              0.91,
            );
        break;
      case "turn": {
        const rich = l.special;
        v.hiss(3700, 460, 0.41, 0.13);
        v.tone(164, 77, 0.54, 0.159, 0, 0, 0.009, "triangle");
        const chord = rich ? [196, 294, 392, 494, 587, 880] : [392, 494, 587];
        chord.forEach((n, j) =>
          v.bell(
            n,
            rich ? 0.079 : 0.07,
            Math.sin(j * 4) * 0.51,
            j * 0.058,
            rich ? 1.89 : 1.12,
          ),
        );
        break;
      }
      case "foil":
        [740, 880, 1175, 1480, 1760, 2349].forEach((hz, i) =>
          v.bell(hz, 0.06 - i * 0.004, 0.6 - 0.21 * i, 0.071 * i, 1.21),
        );
        v.hiss(1130, 6380, 0.74, 0.068, 0, 0, 0.17);
        break;
      case "seal":
        if ((l.prize?.score ?? 0) >= 900) {
          v.bell(293.66, 0.094, -0.2, 0, 2.2);
          v.bell(587.33, 0.043, 0.4, 0.26, 2.14);
          v.bell(880, 0.068, 0.22, 0.099, 1.54);
        }
        v.bell(l.special ? 1175 : 784, 0.056, 0.14, 0.015, 0.92);
        break;
    }
  }
}
