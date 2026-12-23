"use strict";
(() => {
  // src/catalog.ts
  var seas = ["\u9633\u5149\u6D45\u6EE9", "\u5F69\u8679\u73CA\u745A\u7901", "\u6D77\u8349\u68EE\u6797"];
  var entries = [
    {
      name: "\u5C0F\u4E11\u9C7C",
      alt: "\u96EA\u7ED2",
      zones: [0, 1],
      speed: 36,
      lane: 392,
      habit: "\u559C\u6B22\u5728\u73CA\u745A\u9644\u8FD1\u7ED3\u4F34\uFF0C\u77ED\u8DDD\u79BB\u6765\u56DE\u7A7F\u68AD\u3002"
    },
    {
      name: "\u84DD\u5012\u540A",
      alt: "\u6781\u5149",
      zones: [0, 1],
      speed: 49,
      lane: 295,
      habit: "\u5E38\u5728\u4E2D\u5C42\u5DE1\u6E38\uFF0C\u9047\u5230\u540C\u4F34\u4F1A\u8C03\u6574\u65B9\u5411\u8DDF\u968F\u3002"
    },
    {
      name: "\u9EC4\u91D1\u8776\u9C7C",
      alt: "\u6708\u767D",
      zones: [0, 1],
      speed: 32,
      lane: 421,
      habit: "\u5BBD\u80CC\u9CCD\u968F\u6C34\u6D41\u8F7B\u6446\uFF0C\u559C\u6B22\u7F13\u6162\u5DE1\u89C6\u7901\u77F3\u3002"
    },
    {
      name: "\u7D2B\u62DF\u96C0\u9CB7",
      alt: "\u843D\u65E5",
      zones: [1, 2],
      speed: 56,
      lane: 468,
      habit: "\u504F\u7231\u4F4E\u5904\u7684\u5CA9\u7F1D\uFF0C\u53D7\u60CA\u65F6\u4F1A\u7A81\u7136\u52A0\u901F\u3002"
    },
    {
      name: "\u98DE\u9C7C",
      alt: "\u661F\u6CB3",
      zones: [0],
      speed: 44,
      lane: 162,
      habit: "\u8D34\u8FD1\u6C34\u9762\u84C4\u529B\uFF0C\u5C55\u5F00\u80F8\u9CCD\u8DC3\u51FA\u6C34\u9762\u6ED1\u7FD4\u3002"
    },
    {
      name: "\u7EA2\u6D77\u91D1\u9C7C",
      alt: "\u6843\u971C",
      zones: [0, 2],
      speed: 46,
      lane: 340,
      habit: "\u4E60\u60EF\u5728\u6C34\u6D41\u4E2D\u4E0A\u4E0B\u6446\u52A8\uFF0C\u5E38\u4E0E\u540C\u4F34\u540C\u884C\u3002"
    },
    {
      name: "\u65D7\u9570\u9C7C",
      alt: "\u91D1\u7F15",
      zones: [1],
      speed: 31,
      lane: 330,
      habit: "\u80CC\u9CCD\u62D6\u7740\u957F\u957F\u7684\u98D8\u5E26\uFF0C\u5E38\u5728\u7901\u9876\u7ED3\u4F34\u7ED5\u884C\u3002"
    },
    {
      name: "\u6591\u70B9\u9C80",
      alt: "\u871C\u7CD6",
      zones: [0, 2],
      speed: 23,
      lane: 454,
      habit: "\u9760\u5C0F\u9CCD\u5FEB\u901F\u5212\u6C34\uFF0C\u5E38\u5728\u6C99\u5E8A\u4E0A\u65B9\u60AC\u505C\u3002"
    },
    {
      name: "\u72EE\u5B50\u9C7C",
      alt: "\u51B0\u7130",
      zones: [1],
      speed: 24,
      lane: 480,
      habit: "\u80CC\u523A\u5448\u6247\u5F62\u5C55\u5F00\uFF0C\u6CBF\u73CA\u745A\u8FB9\u7F18\u6162\u6162\u6ED1\u884C\u3002"
    },
    {
      name: "\u7EFF\u9E66\u5634\u9C7C",
      alt: "\u7FE1\u7FE0",
      zones: [1, 2],
      speed: 40,
      lane: 406,
      habit: "\u504F\u7231\u7901\u77F3\u4E0B\u5C42\uFF0C\u6E38\u52A8\u65F6\u4F1A\u4E0D\u65F6\u4F4E\u5934\u63A2\u770B\u3002"
    },
    {
      name: "\u94F6\u68AD\u9C7C",
      alt: "\u5E7D\u84DD",
      zones: [2],
      speed: 73,
      lane: 230,
      habit: "\u4F53\u5F62\u7EC6\u957F\uFF0C\u5E38\u5728\u8349\u4E1B\u4E0A\u65B9\u6CBF\u76F4\u7EBF\u5FEB\u901F\u63A0\u8FC7\u3002"
    },
    {
      name: "\u706B\u7130\u4ED9\u9C7C",
      alt: "\u7409\u7483",
      zones: [2],
      speed: 43,
      lane: 352,
      habit: "\u559C\u6B22\u5728\u6C34\u8349\u95F4\u7A7F\u884C\uFF0C\u6E38\u52A8\u65F6\u9891\u7E41\u53D8\u6362\u9AD8\u5EA6\u3002"
    }
  ];
  var total = entries.length;
  var baseId = (id) => id % total;
  var kinds = [
    ...entries.map((e) => e.name),
    ...entries.map((e) => e.alt + "\xB7" + e.name)
  ];
  function speciesCount(stock) {
    return entries.filter((_, i) => stock[i] || stock[i + total]).length;
  }
  function population(zone) {
    const ids = entries.map((_, i) => i).filter((i) => entries[i].zones.includes(zone));
    const pool = [...ids];
    while (pool.length < 15) {
      const k = ids[Math.floor(Math.random() * ids.length)];
      if (k !== 4) pool.push(k);
    }
    return pool.map((k) => k + (Math.random() < 0.06 ? total : 0));
  }

  // src/swim.ts
  var { sin, cos, abs, exp, hypot } = Math;
  function gait(rate, flex, sweep, finRate, fan, turn, coast, cycle, lift) {
    return { rate, flex, sweep, finRate, fan, turn, coast, cycle, lift };
  }
  var gaits = [
    gait(8.7, 0.96, 1, 9.1, 1, 10, 0.43, 3.4, 1),
    // clown: short kicks
    gait(6.9, 0.73, 1.22, 5.8, 0.76, 8, 0.39, 2.1, 0.69),
    // tang: sustained arcs
    gait(5.4, 0.57, 0.74, 8.7, 1.35, 7.6, 0.22, 2.3, 0.87),
    // butterfly: scull
    gait(11, 1.14, 1.03, 10, 0.86, 12, 0.68, 3.9, 0.8),
    // dottyback: dash
    gait(9.6, 0.79, 1.23, 4.5, 0.55, 10, 0.53, 2, 0.43),
    // flying
    gait(9.1, 1.12, 1.15, 8.1, 1, 11, 0.47, 3, 1.13),
    // anthias
    gait(5.1, 0.65, 0.81, 6.2, 1.1, 6.6, 0.27, 1.55, 0.81),
    // bannerfish
    gait(5, 0.34, 0.56, 17.3, 1.4, 9, 0.29, 2.6, 0.76),
    // puffer: fin driven
    gait(3.8, 0.71, 0.73, 3.3, 1.24, 5.8, 0.48, 1.27, 0.54),
    // lionfish
    gait(5.7, 0.64, 0.79, 7.5, 1.65, 7.4, 0.41, 2.2, 0.84),
    // parrotfish
    gait(8.2, 0.45, 1.35, 4.1, 0.48, 10, 0.81, 1.64, 0.27),
    // barracuda: stiff trunk
    gait(8.5, 0.78, 0.94, 10.6, 1.13, 10.4, 0.39, 3.6, 1.04)
  ];
  var gaitFor = (k) => gaits[baseId(k)];
  function drive(f) {
    const g2 = gaitFor(f.k);
    const wave2 = 0.5 + 0.5 * sin(f.clock * g2.cycle);
    return 1 - g2.coast * (1 - wave2 * wave2);
  }
  function pose(f, dt) {
    const g2 = gaitFor(f.k), speed = hypot(f.vx, f.vy);
    const follow = (v, target2, rate2) => v + (target2 - v) * (1 - exp(-dt * rate2));
    const rate = g2.turn * (f.feeding ? 1.32 : 1) / Math.sqrt(f.size);
    const goal = f.trapped ? f.dir : Math.tanh(f.vx / (f.feeding ? 15 : 10));
    f.face = follow(f.face, goal, rate);
    f.trunk = follow(f.trunk, f.face, rate * 1.42);
    f.tailFace = follow(f.tailFace, f.trunk, rate * 1.13);
    f.tipFace = follow(f.tipFace, f.tailFace, rate * 1.28);
    f.turn = f.face - f.tailFace;
    const braking = f.dir * f.vx < 0 && !f.trapped && !f.air;
    f.coil = follow(
      f.coil,
      braking ? 1 : Math.min(1, abs(f.turn)),
      rate * (braking ? 1.2 : 0.76)
    );
    f.wing = follow(f.wing, f.air ? 1 : 0, 15);
    f.effort = follow(
      f.effort,
      Math.min(1, speed / 100 + abs(f.turn) * 0.65 + f.fear),
      9
    );
    const glide = (1 - drive(f)) * (1 - Math.max(f.effort ** 2, f.pulse));
    f.beat += dt * (g2.rate * (0.69 + f.effort * 0.97) * (1 - 0.73 * glide) + f.pulse * 19) * (1 - 0.84 * f.wing) / f.size;
    f.finBeat += dt * (g2.finRate * (1.12 - 0.25 * f.effort + 0.36 * abs(f.turn)) + f.pulse * 13) * (1 - 0.86 * f.wing) / Math.sqrt(f.size);
    const tilt = Math.atan2(f.vy, abs(f.vx) + (f.air ? 1 : 23)) * f.face;
    f.pitch = follow(f.pitch, tilt, f.air ? 25 : 9);
    f.tailPitch = follow(f.tailPitch, f.pitch, f.air ? 15 : 7);
  }
  function sampleSwim(f, time, dir, phase, young = false) {
    const g2 = gaitFor(f.k), t = time * (young ? 1.48 : 1);
    f.clock = time + phase;
    f.beat = t * g2.rate + phase;
    f.finBeat = t * g2.finRate + phase * 1.4;
    f.face = f.trunk = f.tailFace = f.tipFace = dir;
    f.turn = 0;
    f.tailPitch = f.pitch;
  }
  function spine(f) {
    const g2 = gaitFor(f.k), w = f.beat;
    const effort = 0.48 + f.effort * 0.97 + f.pulse * 2.1;
    const push = effort * (1 - (1 - drive(f)) * (1 - f.effort ** 2)) * (1 - 0.88 * f.wing);
    const bend = Math.min(1, 0.73 * f.coil + 0.67 * abs(f.turn));
    const bank = Math.tanh((f.pitch - f.tailPitch) * 3) * f.trunk;
    const curve = (6.3 * bend + 2.35 * bank) * (0.39 + 0.61 * g2.flex);
    function offset(x) {
      const s = Math.max(0, (6 - x) / 19);
      return s * s * (curve + 1.86 * g2.flex * push * sin(w - 2.25 * s));
    }
    return { offset, push, bend, g: g2 };
  }

  // src/shoal.ts
  var clamp = (n, a2, b2) => Math.min(b2, Math.max(a2, n));
  var { sin: sin2, cos: cos2, abs: abs2, random, hypot: hypot2 } = Math;
  var Fish = class {
    constructor(k, x, y, dir) {
      this.k = k;
      this.x = x;
      this.y = y;
      this.dir = dir;
      this.trunk = this.tipFace = this.tailFace = this.face = dir;
      this.vx = dir * 32;
    }
    k;
    x;
    y;
    dir;
    feeding;
    chomp = 0;
    vx = 0;
    vy = 0;
    face = 1;
    beat = random() * 6;
    clock = random() * 8;
    fear = 0;
    air = false;
    next = 2.2;
    launch = false;
    recovery = 0;
    pitch = 0;
    tailFace = 1;
    wing = 0;
    effort = 0;
    caughtTime = 0;
    pulse = 0;
    turn = 0;
    coil = 0;
    trunk = 1;
    tipFace = 1;
    tailPitch = 0;
    finBeat = this.beat * 1.3;
    pose(dt) {
      pose(this, dt);
    }
    capture() {
      this.trapped = true;
      this.launch = false;
      this.caughtTime = 0;
      this.dir = this.face >= 0 ? 1 : -1;
    }
    trapped = false;
    size = 0.84 + random() * 0.3;
    update(dt, group, sea2, splash2) {
      this.clock += dt;
      this.fear = Math.max(0, this.fear - dt * 1.4);
      if (this.trapped) {
        this.caughtTime += dt;
        const t2 = this.caughtTime;
        this.pulse = Math.min(1, t2 * 18) * Math.exp(-t2 * 1.35) * (0.35 + 0.65 * Math.pow(cos2(t2 * 10 / this.size), 2));
        this.vx *= Math.exp(-dt * 7);
        this.vy *= Math.exp(-dt * 7);
        this.pose(dt);
        return;
      }
      this.recovery = Math.max(0, this.recovery - dt);
      if (this.air) {
        this.vy += 386 * dt;
        this.y += this.vy * dt;
        this.x += this.vx * dt;
        if (this.y >= 106) {
          this.air = false;
          this.recovery = 0.72;
          splash2(this.x, 106);
        }
        this.pose(dt);
        return;
      }
      const kind = baseId(this.k), profile2 = entries[kind];
      const flying = kind === 4 && sea2;
      const top2 = sea2 ? 106 : 135, bottom = sea2 ? 594 : 330;
      if (flying) this.next -= dt;
      if (this.x < 58 + Math.max(0, -this.vx) * 0.16) this.dir = 1;
      if (this.x > 347 - Math.max(0, this.vx) * 0.16) this.dir = -1;
      if (flying && this.next < 0 && !this.fear && abs2(this.vx) > 20 && this.dir * this.vx > 0 && (this.dir === 1 ? this.x > 101 && this.x < 199 : this.x < 304 && this.x > 206))
        this.launch = true;
      const t = this.clock;
      const gait2 = gaitFor(this.k);
      const surge = drive(this) - 1 + gait2.coast * 0.625;
      let dx = this.dir * (profile2.speed * (1 + surge * 0.86) + 5 * cos2(t * 0.78)), dy = gait2.lift * (25 * sin2(t * gait2.cycle * 0.64) + 16 * cos2(t * 0.8));
      for (const b2 of group) {
        if (b2 === this || b2.trapped || b2.air) continue;
        const u = this.x - b2.x, v = this.y - b2.y, r2 = hypot2(u, v) || 1;
        if (r2 < 51) {
          dx += u / r2 * (51 - r2) * 2;
          dy += v / r2 * (51 - r2) * 2;
        } else if (r2 < 130 && baseId(b2.k) === kind) {
          dy += b2.vy * 0.2 - v * 0.25;
          dx -= u * 0.18;
        }
      }
      if (sea2) dy += (profile2.lane - this.y) * 0.58;
      if (kind === 7) {
        dx *= 0.65 + 0.32 * sin2(t * 2);
        dy *= 0.7;
      }
      if (kind === 10) dy *= 0.56;
      if (kind === 11) dy += 25 * sin2(t * 2.9);
      if (kind === 9) dy += 20 * sin2(t * 1.6);
      if (flying) dy = (163 - this.y) * 1.8 + dy * 0.35;
      if (this.launch) {
        dx = 125 * this.dir;
        dy = -183;
      } else {
        if (this.y < top2 + 44) dy += (top2 + 44 - this.y) * 3;
        if (this.y > bottom - 38) dy -= (this.y - bottom + 38) * 3;
      }
      if (this.feeding) {
        dx = this.feeding.x;
        dy = this.feeding.y;
        if (abs2(dx) > 8) this.dir = Math.sign(dx);
      }
      const a2 = 1 - Math.exp(
        -dt * (this.feeding ? 7 : this.launch ? 7 : this.recovery > 0.5 ? 6 : this.fear ? 3 : 4)
      );
      this.vx += (dx - this.vx) * a2;
      this.vy += (dy - this.vy) * a2;
      this.x = clamp(this.x + this.vx * dt, 26, 379);
      this.y = clamp(this.y + this.vy * dt, top2, bottom);
      if (this.launch && this.y <= 106) {
        this.launch = false;
        this.air = true;
        this.next = 6 + random() * 4;
        splash2(this.x, 106);
      }
      this.pose(dt);
    }
    flee(x, y) {
      this.launch = false;
      let a2 = Math.atan2(this.y - y, this.x - x);
      this.dir = cos2(a2) > 0 ? 1 : -1;
      this.vx = cos2(a2) * 182;
      this.vy = sin2(a2) * 150;
      this.fear = 1;
    }
  };
  function spawn(list, sea2) {
    return list.map(
      (k, i) => new Fish(
        k,
        64 + i * 113 % 280,
        sea2 ? baseId(k) === 4 ? 158 : clamp(entries[baseId(k)].lane + i * 71 % 200 - 100, 188, 555) : 160 + i * 59 % 144,
        i % 2 ? 1 : -1
      )
    );
  }

  // src/fishing/pixels.ts
  var ink = "#101e40";
  var cream = "#fff6ce";
  var brass = "#ffb942";
  function box(c2, x, y, w, h, col) {
    c2.fillStyle = col;
    c2.fillRect(x, y, w, h);
  }
  function step(c2, x, y, w, h, col, r2 = 2) {
    box(c2, x + r2, y, w - 2 * r2, h, col);
    box(c2, x, y + r2, r2, h - 2 * r2, col);
    box(c2, x + w - r2, y + r2, r2, h - 2 * r2, col);
  }
  function path(c2, points) {
    c2.beginPath();
    for (let j = 0; j < points.length; j += 2) c2.lineTo(points[j], points[j + 1]);
  }
  function shape(c2, col, p, weight = 0) {
    path(c2, p);
    c2.closePath();
    c2.fillStyle = col;
    c2.fill();
    if (weight) {
      c2.strokeStyle = ink;
      c2.lineWidth = weight;
      c2.lineJoin = "round";
      c2.stroke();
    }
  }
  function line(c2, col, width, ...p) {
    path(c2, p);
    c2.strokeStyle = col;
    c2.lineWidth = width;
    c2.lineJoin = "round";
    c2.stroke();
  }
  function disk(c2, x, y, r2, col) {
    c2.fillStyle = col;
    for (let j = -Math.floor(r2); j <= r2; j++) {
      const half = Math.round(Math.sqrt(r2 * r2 - j * j));
      c2.fillRect(x - half, y + j, half * 2 + 1, 1);
    }
  }
  function halo(c2, x, y, r2, col) {
    const grad = c2.createRadialGradient(x, y, 0, x, y, r2);
    grad.addColorStop(0, col);
    grad.addColorStop(1, col.slice(0, 7) + "00");
    c2.fillStyle = grad;
    c2.fillRect(x - r2, y - r2, 2 * r2, 2 * r2);
  }
  function label(c2, text3, x, y, n, col) {
    c2.fillStyle = col;
    c2.textBaseline = "middle";
    c2.textAlign = "center";
    c2.font = "bold " + n + 'px "Microsoft YaHei",sans-serif';
    c2.fillText(text3, x, y);
  }

  // src/reefArt.ts
  var { sin: sin3, cos: cos3, abs: abs3, round, PI } = Math;
  var W = 152;
  var H = 170;
  var X = W / 2;
  var Y = 157;
  function sheet() {
    const el = document.createElement("canvas");
    el.width = W;
    el.height = H;
    return el.getContext("2d");
  }
  function randomStream(seed) {
    return () => (seed = seed * 16807 % 2147483647) / 2147483647;
  }
  function poly(c2, col, p) {
    c2.fillStyle = col;
    c2.beginPath();
    for (let i = 0; i < p.length; i += 2) c2.lineTo(p[i], p[i + 1]);
    c2.closePath();
    c2.fill();
  }
  function dot(c2, x, y, w, h, col) {
    c2.fillStyle = col;
    c2.fillRect(round(x), round(y), w, h);
  }
  function rock(c2, x, y, w, h, warm, seed) {
    const r2 = randomStream(seed + 342);
    const pal = warm ? [
      "#492e54",
      "#793951",
      "#a45959",
      "#cc795a",
      "#e89a61",
      "#ffcb80",
      "#fff2bd"
    ] : [
      "#0a234b",
      "#143663",
      "#205083",
      "#326ba0",
      "#4a95b4",
      "#77cbd3",
      "#c3f8df"
    ];
    c2.save();
    c2.translate(x, y);
    if (warm) {
      for (let j = 0; j < h; j++) {
        const u = j / h, span = w * Math.sqrt(1 - (2 * u - 1) ** 2);
        const left = -span + 0.18 * w * u;
        for (let i = 0; i <= 2 * span; i++) {
          const v = i / (span * 2 || 1), n = u - 0.22 * v + 0.07 * sin3(v * 4 + seed) + 0.025 * sin3(i * 0.52);
          const band = n < 0.02 ? 0 : n < 0.14 ? 1 : n < 0.35 ? 2 : n < 0.54 ? 3 : n < 0.72 ? 4 : 5;
          const streak = sin3(n * 32 + v * 3) > 0.92 && v < 0.76 && u > 0.25;
          dot(
            c2,
            left + i,
            -j,
            1,
            1,
            pal[i < 1 || i > span * 2 - 1 ? 0 : Math.min(6, band + (streak || r2() > 0.984 ? 1 : 0))]
          );
        }
      }
    } else {
      c2.scale(w / 30, h / 48);
      const a2 = r2() * 9 - 5, b2 = r2() * 9 - 5;
      poly(c2, pal[0], [
        -31,
        -6,
        -26,
        -31,
        -13,
        -46,
        6 + a2,
        -48,
        23,
        -36,
        31,
        -12,
        25,
        0,
        -22,
        1
      ]);
      poly(
        c2,
        pal[1],
        [-28, -6, -24, -31, 7, -45, 22, -35, 29, -13, 22, -3, -18, -2]
      );
      poly(c2, pal[2], [3, -40, 21, -34, 18, -20, 25, -10, 8, -6, -2, -17]);
      poly(c2, pal[3], [
        -28,
        -7,
        -24,
        -30,
        -13,
        -44,
        6 + a2,
        -44,
        10,
        -33,
        -1,
        -19,
        -6,
        -20,
        -13,
        -6
      ]);
      poly(c2, pal[4], [
        -24,
        -29,
        -13,
        -44,
        6 + a2,
        -46,
        17,
        -36,
        4,
        -33,
        -7,
        -25,
        -11,
        -13,
        -20,
        -12
      ]);
      poly(c2, pal[5], [
        -24,
        -30,
        -12,
        -45,
        6 + a2,
        -46,
        14,
        -39,
        -1,
        -39,
        -13,
        -34
      ]);
      poly(c2, pal[6], [-19, -36, -11, -45, 5 + a2, -46, -8, -42]);
      poly(c2, pal[1], [b2, -40, -7, -30, -3, -27, -13, -16, -6, -27, -9, -30]);
      poly(c2, pal[0], [23, -29, 15, -22, 19, -14, 10, -8, 17, -15, 12, -23]);
      poly(c2, pal[4], [12, -22, 16, -15, 9, -10, 13, -16]);
      for (let j = 0; j < 47; j++) {
        const i = r2() * 36 - 19, v = -r2() * 23 - 9;
        dot(c2, i, v, 1 + ~~(r2() * 3), 1, r2() > 0.6 ? "#b2fcff64" : "#00174669");
      }
      if (w > 14)
        for (let j = 0; j < 36; j++) {
          const i = r2() * 25 - 18, v = -41 + abs3(i + 6) * 0.47 + r2() * 3;
          dot(c2, i, v, 3, 3, "#0b5e71");
          dot(c2, i, v - 1, 2, 2, j % 3 ? "#3bc58e" : "#a2e984");
        }
    }
    c2.restore();
  }
  function coral(c2, purple) {
    const rand = randomStream(purple ? 783 : 351);
    const palette2 = purple ? [
      "#27184e",
      "#562479",
      "#922db7",
      "#ca50ed",
      "#f293ff",
      "#ffdbfd",
      "#fff8cf"
    ] : [
      "#521840",
      "#922245",
      "#d82d46",
      "#ff5552",
      "#ff9160",
      "#ffcd88",
      "#fff6c9"
    ];
    const plate2 = c2.createImageData(W, H), pixels3 = new Uint32Array(plate2.data.buffer);
    const zBuffer = new Float32Array(W * H);
    const colors2 = palette2.map(
      (s) => 4278190080 | parseInt(s.slice(5) + s.slice(3, 5) + s.slice(1, 3), 16)
    );
    function node(x, y, r2, depth2, bud = false) {
      const n = Math.ceil(r2 + 1);
      for (let j = -n; j <= n; j++)
        for (let i = -n; i <= n; i++) {
          const ax = round(x) + X + i, ay = round(y) + Y + j;
          if (ax < 0 || ax >= W || ay < 0 || ay >= H) continue;
          const k = ax + ay * W;
          const dx = ax - X - x, dy = ay - Y - y, d2 = dx * dx + dy * dy;
          if (d2 > (r2 + 0.86) ** 2) continue;
          const z = Math.sqrt(Math.max(0, r2 * r2 - d2));
          const height = 3 + depth2 * 12 + z + (bud ? 1 : 0);
          if (zBuffer[k] > height) continue;
          zBuffer[k] = height;
          const light3 = (z * 0.73 - dx * 0.55 - dy * 0.66) / r2;
          const band = light3 < -0.1 ? 0 : light3 < 0.31 ? 1 : light3 < 0.65 ? 2 : light3 < 0.92 ? 3 : 4;
          const tone = z === 0 ? 0 : bud ? dy < -0.48 ? 6 : dy < 0.8 ? 5 : 4 : Math.min(5, band + (depth2 === 0 ? -1 : depth2 - 1));
          pixels3[k] = colors2[Math.max(0, tone)];
        }
    }
    function fork(x, y, l, angle, n, depth2) {
      const bend = (rand() - 0.5) * 0.88;
      const side = rand() > 0.5 ? 1 : -1;
      let bx = x, by = y;
      const steps = Math.ceil(l);
      for (let i = 0; i < steps; i++) {
        const u = i / steps, a2 = Math.max(
          -1.33,
          Math.min(1.33, angle + bend * u + 0.16 * sin3(u * 5 + n))
        );
        x += sin3(a2);
        y -= cos3(a2);
        const radius = (purple ? 1.14 : 1.51) * (1.51 + n * 0.99 - 0.55 * u);
        node(x, y, radius, depth2);
        if (n > 0 && i % 9 === 5)
          node(x - radius * 0.51, y - 1, 1.1, depth2, true);
        if (i === round(steps * 0.53)) {
          bx = x;
          by = y;
        }
      }
      if (n === 0) {
        node(x, y, purple ? 1.94 : 2.54, depth2, true);
        return;
      }
      fork(
        bx,
        by,
        l * (0.62 + rand() * 0.28),
        angle * 0.55 + side * (0.55 + rand() * 0.6),
        n - 1,
        depth2
      );
      fork(
        x,
        y,
        l * (0.67 + rand() * 0.22),
        angle * 0.81 + bend * 0.7 - side * 0.23,
        n - 1,
        depth2
      );
      if (n === 1 && rand() > 0.34)
        fork(x, y, l * 0.62, angle * 0.36 - side * 0.72, 0, depth2);
    }
    for (let i = -2; i <= 2; i++)
      fork(
        i * 3,
        -2,
        (purple ? 29 : 32) - abs3(i) * 3.2,
        i * (purple ? 0.54 : 0.43),
        purple ? 4 : 3,
        0
      );
    for (let i = -2; i <= 2; i++)
      fork(i * 4, -2, 23 - abs3(i) * 2, i * 0.55 + (rand() - 0.5) * 0.22, 3, 1);
    for (let i = -1; i <= 1; i++) fork(i * 6, 0, 16, i * 0.94, 2, 2);
    c2.putImageData(plate2, 0, 0);
    rock(c2, -12, 3, 16, 10, false, 311);
    rock(c2, 9, 4, 18, 8, false, 485);
    for (let i = 0; i < 5; i++) {
      const x = [-22, -16, -11, 12, 17][i] * (purple ? -1 : 1);
      const y = -[9, 17, 11, 8, 13][i], tilt = x * 0.24;
      c2.save();
      c2.translate(x, 0);
      poly(c2, purple ? "#672c98" : "#b24431", [
        -3,
        1,
        tilt - 4,
        y,
        tilt + 4,
        y,
        3,
        1
      ]);
      poly(c2, purple ? "#c557e3" : "#ff8937", [
        -2,
        0,
        tilt - 3,
        y,
        tilt + 1,
        y,
        1,
        0
      ]);
      dot(c2, tilt - 4, y, 8, 3, purple ? "#ffa5ff" : "#ffdb78");
      dot(c2, tilt - 2, y, 5, 2, purple ? "#632280" : "#963127");
      dot(c2, tilt - 3, y, 2, 1, "#fff0aa");
      c2.restore();
    }
    rock(c2, -3, 5, 12, 6, false, 371);
  }
  var staticArt = /* @__PURE__ */ new Map();
  function sprite(k) {
    const cached = staticArt.get(k);
    if (cached) return cached;
    const c2 = sheet();
    c2.translate(X, Y);
    if (k === 0 || k === 3) coral(c2, k === 3);
    if (k === 2 || k === 5) {
      rock(c2, 9, 1, 32, k === 2 ? 53 : 35, k === 5, 862);
      rock(c2, -22, 3, 22, k === 2 ? 31 : 23, k === 5, 772);
      rock(c2, 32, 4, 18, k === 2 ? 19 : 16, k === 5, 223);
      rock(c2, -5, 5, 11, 10, k === 5, 517);
    }
    const r2 = randomStream(456 + k);
    for (let j = 0; j < 15; j++) {
      const x = (r2() - 0.5) * (k % 3 === 2 ? 91 : 53), y = 1 + round(r2() * 6);
      const radius = 1 + round(r2() * 4);
      dot(c2, x - radius, y, 2 * radius, 2, "#10345891");
      dot(
        c2,
        x - radius + 1,
        y - 1,
        radius * 2 - 1,
        2,
        j % 3 ? "#376f88" : "#ae8066"
      );
      dot(c2, x - radius + 1, y - 1, radius, 1, j % 3 ? "#84d9cd" : "#ffdda2");
    }
    staticArt.set(k, c2.canvas);
    return c2.canvas;
  }
  var leaf = sheet();
  var LW = leaf.canvas.width = W * 2;
  var LH = leaf.canvas.height = H * 2;
  var data = leaf.createImageData(LW, LH);
  var buf = new Uint32Array(data.data.buffer);
  var palettes = [
    [
      "062b4b",
      "064558",
      "04615d",
      "008463",
      "00ac6d",
      "37cd73",
      "7de764",
      "bbfa71",
      "efffae"
    ],
    [
      "092455",
      "083a68",
      "065b7e",
      "007d91",
      "009f9a",
      "0bc4aa",
      "38e7ba",
      "8dffcc",
      "dbfff4"
    ]
  ].map(
    (p) => p.map(
      (s) => 4278190080 | parseInt(s.slice(4) + s.slice(2, 4) + s.slice(0, 2), 16)
    )
  );
  function grass(k, time, phase) {
    buf.fill(0);
    const kelp2 = k === 4, p = palettes[kelp2 ? 1 : 0];
    const current = time * 1.46 + phase;
    const count = kelp2 ? 9 : 15;
    for (let n = 0; n < count; n++) {
      const d2 = n % 2 ? 1 : -1, idx = n >> 1, s = sin3(n * 37.15), lateral = d2 * (0.5 + 0.5 * s);
      const h = round(
        (kelp2 ? 143 : 139) - idx * (kelp2 ? 14 : 10) - abs3(lateral) * 16 + 9 * cos3(n * 7)
      );
      const spread = d2 * (8 + idx * (kelp2 ? 6 : 4) + s * 7);
      const shade3 = n < 4 ? 0 : n < 9 ? 1 : 2;
      const curl = n * 2.9;
      for (let j = 0; j < 2 * h; j++) {
        const u = j / (2 * h), y = 2 * Y - j;
        const flow = sin3(current - 1.72 * u + n * 0.13) + 0.34 * sin3(time * 2.26 + phase * 0.56 - 3 * u + curl);
        const x = round(
          2 * (X + d2 * (idx * 1.6 + 1) + spread * u ** 1.74 + u * (h * 0.103 * flow + (kelp2 ? 4 : 7) * sin3(j * 0.0435 + curl + current * 0.47)))
        );
        const twist = cos3(j * 0.042 + curl + 0.69 * flow);
        const r2 = kelp2 ? 2 : Math.max(
          1,
          round(
            (4.6 + 6.3 * abs3(twist)) * sin3(PI * (0.07 + 0.93 * u)) ** 0.64
          )
        );
        const level = shade3 + Math.floor(u * 1.95);
        if (kelp2 && j > 8 && (j + n * 7) % 17 === 0) {
          const side = (j + n * 7) % 34 === 0 ? 1 : -1;
          const len = (24 + 7 * cos3(j * 0.03 + curl)) * Math.min(1, (1 - u) * 6);
          for (let a2 = 0; a2 <= len; a2++) {
            const v = a2 / len, ax = x + side * a2;
            if (ax < 0 || ax >= LW) continue;
            const ay = y - round(
              a2 * (0.93 + 0.21 * flow + 0.23 * side * twist) - 4 * sin3(PI * v)
            );
            const radius = round(5.4 * sin3(v * PI) ** 0.71);
            for (let b2 = -radius; b2 <= radius; b2++) {
              if (ay + b2 < 0 || ay + b2 >= LH) continue;
              const tone = b2 === -radius ? 5 : b2 === 0 ? 4 : b2 === radius ? 0 : b2 < 0 ? 3 : 2;
              buf[(ay + b2) * LW + ax] = p[level + tone];
            }
          }
        }
        for (let a2 = -r2; a2 <= r2; a2++) {
          if (x + a2 < 0 || x + a2 >= LW) continue;
          const v = a2 / r2;
          const tone = kelp2 ? a2 === -2 ? 4 : a2 === 0 ? 3 : 1 : a2 === r2 ? 0 : a2 === -r2 ? 4 : abs3(v + 0.27 * twist) < 0.1 ? 5 : v < -0.56 ? 4 : v < 0 ? 3 : v < 0.58 ? 2 : 1;
          buf[y * LW + x + a2] = p[level + tone];
        }
      }
    }
    leaf.putImageData(data, 0, 0);
    return leaf.canvas;
  }
  function ornament(c2, k, x, y, size, t, phase = 0) {
    c2.save();
    c2.translate(x, y);
    c2.scale(size, size);
    c2.imageSmoothingEnabled = false;
    const w = k % 3 === 2 ? 47 : 34;
    for (let j = 0; j < 3; j++) {
      c2.fillStyle = ["#083f701e", "#09336134", "#0a274969"][j];
      c2.beginPath();
      c2.ellipse(8 - j * 3, 3, w * (1.37 - j * 0.33), 9 - j * 2, 0, 0, 2 * PI);
      c2.fill();
    }
    if (k % 3 === 1) c2.drawImage(grass(k, t, phase), -X, -Y, W, H);
    c2.drawImage(sprite(k), -X, -Y);
    c2.restore();
  }

  // src/fishing/horizon.ts
  var { sin: sin4, cos: cos4, abs: abs4, floor, round: round2, sqrt, max } = Math;
  function wash(c2, y, h, colors2) {
    const g2 = c2.createLinearGradient(0, y, 0, y + h);
    colors2.forEach((s, i) => g2.addColorStop(i / (colors2.length - 1), s));
    c2.fillStyle = g2;
    c2.fillRect(0, y, 405, h);
  }
  function randomStream2(seed) {
    return () => (seed = seed * 16807 % 2147483647) / 2147483647;
  }
  function sunset(c2) {
    const rand = randomStream2(653);
    wash(c2, 0, 181, ["#5238ae", "#b768d3", "#ff8d9c", "#ffcf87", "#ffeaa6"]);
    for (let i = 0; i < 52; i++) {
      const x = floor(rand() * 452) - 24, y = floor(53 + rand() * 105), w = floor(rand() * 56) + 10;
      box(c2, x, y, w, 1, rand() > 0.5 ? "#ffead59e" : "#e36fa695");
    }
    for (let x = 0; x < 270; x++) {
      const r2 = 137, dx = x - 132;
      const y = round2(197 - sqrt(r2 * r2 - dx * dx));
      [
        "#ff515b",
        "#ffad41",
        "#fff988",
        "#6effb5",
        "#60ddff",
        "#9786ff",
        "#f1a4ff"
      ].forEach((col, i) => {
        c2.globalAlpha = 0.79 * Math.min(1, (245 - x) / 42 + 0.01);
        if (x > 245) return;
        box(c2, x, y + i * 3, 1, 3, col);
      });
    }
    c2.globalAlpha = 1;
    for (let i = 0; i < 39; i++) {
      const x = round2(rand() * 460) - 36, y = round2(rand() * 39) + 110, w = round2(6 + rand() * 18);
      if (abs4(x - 246) < 42) continue;
      for (let j = 0; j < 5; j++) {
        const u = x + j * 9, r2 = round2(w * (0.4 + rand() * 0.62));
        for (let h = 0; h < r2; h += 2) {
          const a2 = floor(sqrt(r2 * r2 - h * h));
          box(
            c2,
            u - a2,
            y - h,
            2 * a2 + 1,
            2,
            h > r2 - 4 ? "#fff2bf" : h > r2 * 0.6 ? "#ffcb9e" : h > r2 * 0.25 ? "#fc97a1" : "#dc7ca7"
          );
        }
      }
      box(c2, x - w, y + 2, w * 2 + 49, 2, "#ffba9a");
    }
    halo(c2, 246, 137, 72, "#fff697de");
    disk(c2, 246, 137, 23, "#fff4ad");
    disk(c2, 246, 136, 21, "#fffbd5");
    for (let i = 0; i < 4; i++)
      box(c2, 209 + i * 5, 145 + i * 4, 63, 1, "#ffaf72bb");
    for (let x = 0; x < 405; x += 2) {
      const h = max(
        1,
        10 + 9 * sin4(x * 0.047) + 3 * cos4(x * 0.173) + 2 * rand() - max(0, 28 - abs4(x - 246))
      );
      box(c2, x, 181 - floor(h), 2, h, "#d97696");
    }
    for (let x = 0; x < 115; x++) {
      const top2 = round2(
        126 + abs4(x - 30) * 0.49 + 3 * sin4(x * 0.14) + rand() * 2
      );
      const gap = abs4(x - 56) < 22 ? round2(33 * sqrt(1 - ((x - 56) / 22) ** 2)) : 0;
      for (let y = top2; y < 181 - gap; y++) {
        const band = sin4(y * 0.74 + x * 0.15) + sin4(x * 0.18 + y * 0.06) + rand() * 0.55;
        box(
          c2,
          x,
          y,
          1,
          1,
          y < top2 + 2 ? "#ffc385" : y < top2 + 6 ? "#bf587d" : band > 1.65 ? "#985179" : band > 0.5 ? "#763969" : "#4b3268"
        );
      }
    }
    for (let x = 323; x < 405; x++) {
      const y = round2(150 + abs4(x - 367) * 0.67 + sin4(x * 0.46) * 3 + rand() * 3);
      box(c2, x, y, 1, 181 - y, "#5c3569");
      box(c2, x, y, 1, 5, "#b65272");
      box(c2, x, y, 1, 2, "#ffb668");
    }
    for (let i = 0; i < 15; i++) {
      const x = 338 + floor(rand() * 64);
      disk(
        c2,
        x,
        round2(149 + abs4(x - 367) * 0.67),
        floor(2 + rand() * 6),
        "#7d376b"
      );
    }
    shape(c2, "#ffe9b6", [352, 156, 357, 111, 367, 111, 372, 156], 2);
    for (let j = 0; j < 3; j++) {
      const x = 356 - j * 1.4;
      box(c2, x, 116 + 14 * j, 12 + j * 2.8, 7, "#eb4a52");
      box(c2, x + 9 + j * 2.8, 116 + 14 * j, 3, 14, "#73305a96");
      box(c2, 359, 124 + 14 * j, 3, 4, "#412552");
    }
    box(c2, 351, 109, 22, 4, "#402553");
    box(c2, 355, 98, 14, 11, "#4a2955");
    box(c2, 357, 99, 10, 9, "#fffab4");
    shape(c2, "#b73751", [351, 98, 361, 89, 372, 98], 1.5);
    box(c2, 361, 85, 1, 7, "#4e3057");
    for (let j = 0; j < 3; j++) {
      box(c2, 352 + j * 7, 108, 1, 4, "#f8dcc4");
      box(c2, 373 + j * 6, 141, 4, 1, "#ffbb57");
    }
    for (let j = 0; j < 18; j++) {
      const x = round2(341 + rand() * 64), y = round2(145 + abs4(x - 366) * 0.7);
      for (let i = 0; i < 3; i++) {
        const r2 = 2 + rand() * 4;
        disk(c2, x + i * 2, y - i, r2, ["#452658", "#90386e", "#da5773"][i]);
        box(c2, x + i * 2 - 1, y - i - r2, 3, 1, "#ffb469");
      }
    }
    halo(c2, 362, 104, 18, "#ffe17fa9");
    box(c2, 372, 140, 19, 16, "#ffce91");
    shape(c2, "#e54952", [369, 141, 380, 132, 394, 141], 2);
    box(c2, 377, 146, 5, 10, "#73345d");
  }
  function fjord(c2) {
    const rand = randomStream2(719);
    wash(c2, 0, 181, ["#0c153d", "#1f3470", "#156791", "#48aaa5", "#9fedc2"]);
    for (let x = 0; x < 405; x++) {
      const y = 74 + 19 * sin4(x * 0.021) + 9 * sin4(x * 0.045) + 3 * cos4(x * 0.1);
      const h = 44 + 12 * sin4(x * 0.05) + rand() * 12;
      for (let j = 0; j < h; j += 2) {
        c2.globalAlpha = (1 - j / h) ** 2 * (0.26 + 0.18 * sin4(x * 0.034));
        box(c2, x, round2(y - j), 1, 2, j < 5 ? "#5bffd7" : "#46e7cd");
      }
    }
    c2.globalAlpha = 1;
    for (let i = 0; i < 141; i++) {
      const x = floor(rand() * 405), y = floor(rand() * 131);
      box(c2, x, y, 1, 1, "#ddffff");
      if (i % 13 === 0) {
        box(c2, x - 2, y, 5, 1, cream);
        box(c2, x, y - 2, 1, 5, cream);
      }
    }
    halo(c2, 246, 97, 65, "#b6fffdb0");
    disk(c2, 246, 97, 20, "#bcf9ee");
    disk(c2, 246, 96, 18, "#fcffde");
    for (let i = 0; i < 9; i++)
      disk(
        c2,
        246 + round2(rand() * 21) - 10,
        97 + round2(rand() * 20) - 10,
        1 + i % 3,
        "#dff5da"
      );
    for (let layer2 = 0; layer2 < 3; layer2++) {
      for (let x = 0; x < 405; x += 2) {
        const h = round2(
          11 + abs4(x - 212) * (0.31 - layer2 * 0.055) + 19 * sin4(x * 0.035 + layer2 * 4) + 6 * sin4(x * 0.11) + rand() * 3 - layer2 * 8
        );
        if (h <= 0) continue;
        box(c2, x, 181 - h, 2, h, ["#40769a", "#235878", "#143e59"][layer2]);
        if (!layer2 && h > 68)
          box(c2, x, 181 - h, 2, (h - 64) * (0.21 + rand() * 0.56), "#bddcf1");
      }
    }
    for (let layer2 = 0; layer2 < 3; layer2++)
      for (let x = 0; x < 405; x += 3) {
        const d2 = abs4(x - 214) - 68;
        if (d2 < 0) continue;
        const y = round2(180 - d2 * (0.29 - 0.11 * layer2) + sin4(x * 0.06) * 4), h = round2((10 + rand() * 29) * (d2 / 130 + 0.12));
        const color = ["#19516a", "#0a374e", "#082a40"][layer2];
        box(c2, x, y, 4, 182 - y, color);
        for (let j = 0; j < h; j += 2) {
          const w = round2((j + 2) * 0.16 + sin4(j) * 1.5);
          box(c2, x - w, y - h + j, 2 * w + 1, 3, color);
          if (rand() > 0.52) box(c2, x + w, y - h + j, 2, 1, "#359689");
        }
      }
    for (let i = 0; i < 6; i++) {
      const x = 312 + i * 16, y = 169 + round2(3 * sin4(i));
      box(c2, x, y, 13, 9, "#1c2b4a");
      shape(c2, "#213952", [x - 2, y, x + 6, y - 7, x + 15, y]);
      box(c2, x + 2, y + 2, 3, 4, "#ffd475");
      box(c2, x + 8, y + 2, 2, 3, "#ff9d40");
      halo(c2, x + 5, y + 4, 12, "#ffcb614f");
    }
  }
  var skies = [];
  function horizon(z) {
    if (!skies[z]) {
      const canvas2 = document.createElement("canvas");
      canvas2.width = 405;
      canvas2.height = 268;
      const c2 = canvas2.getContext("2d");
      if (z === 1) sunset(c2);
      else fjord(c2);
      wash(
        c2,
        181,
        87,
        z === 1 ? ["#ef7999", "#b25292", "#844694", "#533f9c", "#207dc7"] : ["#226886", "#13355a", "#124565", "#08616e"]
      );
      skies[z] = canvas2;
    }
    return skies[z];
  }
  function ambience(c2, t, z) {
    const night = z === 2;
    if (night) {
      for (let i = 0; i < 40; i++) {
        const x = 314 + i % 6 * 16 + sin4(t * 1.5 + i) * 2, y = 182 + i % 7 * 2;
        box(c2, x, y, 3, 1, "#ffda757a");
      }
      for (let i = 0; i < 46; i++) {
        const x = i * 127 % 405, y = i * 73 % 128;
        c2.globalAlpha = 0.5 + 0.5 * sin4(i + t * 2);
        box(c2, x - 1, y, 3, 1, cream);
        box(c2, x, y - 1, 1, 3, cream);
      }
      c2.globalAlpha = 1;
    } else {
      c2.save();
      c2.translate(362, 104);
      c2.scale(0.38 + 0.62 * abs4(sin4(t * 0.52)), 1);
      shape(c2, "#fff9c22c", [0, 0, -171, -14, -175, 9]);
      c2.restore();
    }
    for (let i = 0; i < 116; i++) {
      const x = round2(246 + sin4(i * 2.2 + t * 0.55) * (6 + i * 0.33)), y = 182 + floor((i * 11.31 + t * 3) % 83);
      box(c2, x, y, round2(1 + i * 0.1), 1, night ? "#c5fedea8" : "#ffb953dc");
      if (i % 3 === 0) box(c2, x + 3, y, 5, 1, cream);
    }
  }

  // src/fishing/biomes.ts
  var { sin: sin5, cos: cos5, abs: abs5, round: round3, floor: floor2 } = Math;
  var beds = [];
  function bed(z) {
    if (beds[z]) return beds[z];
    const canvas2 = document.createElement("canvas");
    canvas2.width = 405;
    canvas2.height = 458;
    const c2 = canvas2.getContext("2d"), rand = randomStream2(5384), forest = z === 2;
    wash(
      c2,
      0,
      458,
      forest ? ["#2ee0b1", "#118386", "#095869", "#063f51", "#092e40", "#085a65"] : ["#ff989e", "#9b69c3", "#504399", "#272869", "#352066", "#4f4688"]
    );
    halo(c2, 259, 0, 244, forest ? "#7fffd278" : "#ffdcbd7a");
    for (let j = 0; j < 3; j++)
      for (let x = 0; x < 405; x += 2) {
        const d2 = abs5(x - 217) / 208;
        const h = round3(
          99 + 125 * d2 + 20 * sin5(x * 0.043 + 4 * j) + 6 * sin5(x * 0.17) + rand() * 12 - 31 * j
        );
        box(
          c2,
          x,
          458 - h,
          2,
          h,
          (forest ? "#002c3f" : "#1c1154") + ["40", "62", "a4"][j]
        );
        if (forest && rand() < 0.15) {
          const len = round3(38 + rand() * 175);
          for (let i = 0; i < len; i += 3) {
            const w = round3(2 + 1.2 * sin5(i * 0.19));
            box(
              c2,
              round3(x + 8 * sin5(i * 0.044 + x)),
              458 - h - i,
              w,
              4,
              "#0534405a"
            );
          }
        }
      }
    for (let y = 334; y < 458; y++) {
      const v = y - 334, x = 206 + 20 * sin5(v * 0.072), w = 12 + 0.87 * v + 9 * sin5(y * 0.18) + rand() * 8;
      box(c2, x - w, y, 2 * w, 1, forest ? "#217577" : "#86639d");
      for (let i = 0; i < w * 0.48; i++) {
        const a2 = rand() * 2 - 1;
        box(
          c2,
          x + w * a2,
          y,
          1 + rand() * 6,
          1,
          abs5(a2) > 0.77 ? "#17193a66" : rand() < 0.5 ? "#fff0ce55" : "#7cdfea4a"
        );
      }
    }
    for (const side of [0, 405]) {
      const sign2 = side ? -1 : 1;
      for (let j = 0; j < 8; j++) {
        const x = side + sign2 * (j * 12 + floor2(rand() * 24)), y = 228 + 31 * j + round3(rand() * 26) + 13 * sin5(j * 2 + side);
        ornament(c2, j % 3 === 0 ? 2 : 5, x, y, 1 + rand() * 0.55, 0);
        if (!forest) {
          for (let i = 0; i < 9; i++) {
            const a2 = round3(x + rand() * 80 - 40), b2 = round3(y - rand() * 47), r2 = round3(12 + rand() * 23);
            const pal = [
              ["#782651", "#ed533e", "#ffb258", "#fff49b"],
              ["#731263", "#dd399b", "#ff84a6", "#ffe5b7"],
              ["#36246a", "#884cd3", "#d595ff", "#fbd8ff"]
            ][(i + j) % 3];
            for (let k = -r2; k <= r2; k++) {
              const h = round3(6 * (1 - (k / r2) ** 2) + rand() * 2);
              box(c2, a2 + k, b2 - h, 1, h * 2 + 5, pal[0]);
              box(c2, a2 + k, b2 - h, 1, h + 4, pal[1]);
              box(c2, a2 + k, b2 - h, 1, h, pal[2]);
              box(c2, a2 + k, b2 + h - 3, 1, 2, pal[3]);
              if (rand() > 0.57) box(c2, a2 + k, b2 - h, 1, 1, pal[3]);
            }
          }
          ornament(
            c2,
            j % 2 ? 3 : 0,
            x + sign2 * 9,
            y - 12,
            (j % 3 === 0 ? 0.84 : 0.34) + rand() * 0.29,
            0
          );
        } else {
          for (let i = 0; i < 26; i++) {
            const a2 = x + rand() * 77 - 36, b2 = y - 15 + rand() * 14;
            disk(c2, a2, b2, 1 + rand() * 3, rand() > 0.6 ? "#3d9e68" : "#186266");
          }
        }
      }
    }
    if (forest) {
      const p = c2.getImageData(0, 0, 405, 458), d2 = p.data;
      for (let i = 0; i < d2.length; i += 4) {
        const r2 = d2[i], g2 = d2[i + 1], b2 = d2[i + 2];
        if (r2 > g2 && r2 > b2) {
          d2[i] = r2 * 0.16;
          d2[i + 1] = r2 * 0.45;
          d2[i + 2] = g2 * 0.42 + 35;
        }
      }
      c2.putImageData(p, 0, 0);
      for (let j = 0; j < 18; j++) {
        const x = (j % 2 ? 405 : 0) + (j % 2 ? -1 : 1) * (16 + rand() * 96), y = round3(341 + rand() * 114);
        ornament(c2, j % 2 ? 1 : 4, x, y, 0.45 + rand() * 0.44, 0, j);
      }
    } else {
      wash(c2, 0, 458, ["#a9497400", "#5a397304", "#561f6023", "#38174537"]);
      for (let j = 0; j < 10; j++)
        ornament(
          c2,
          j % 3 ? 1 : 4,
          j % 2 ? 381 - rand() * 57 : rand() * 78,
          356 + j * 14,
          0.68 + rand() * 0.5,
          0,
          j
        );
    }
    return beds[z] = canvas2;
  }
  var blades = /* @__PURE__ */ new Map();
  function frond(colors2, palette2, length, bend) {
    const key2 = palette2 + ":" + length + ":" + bend;
    const found = blades.get(key2);
    if (found) return found;
    const cv = document.createElement("canvas");
    cv.width = 45;
    cv.height = 38;
    const b2 = cv.getContext("2d");
    for (let j = 0; j < length; j++) {
      const v = j / length, w = round3(5 * sin5(v * Math.PI) ** 0.82);
      const x = round3(7 + v * 20 + bend * v * v + 3 * sin5(v * 5) * v), y = 36 - j;
      box(b2, x - w, y, w * 2 + 1, 2, colors2[0]);
      box(b2, x - w + 1, y, 2 * w, 1, colors2[1]);
      box(b2, x, y, w, 1, colors2[2]);
      box(b2, x + w, y, 1, 1, colors2[3]);
    }
    blades.set(key2, cv);
    return cv;
  }
  function kelp(c2, x, y, h, t, i) {
    const phase = i * 1.85 + t * 0.94;
    const stem = (v) => round3(x + sin5(phase - v * 6) * (2 + v * 10) + v * 14 * sin5(phase * 0.61));
    const leaves = [
      ["#093c42", "#087765", "#36b886", "#83dea1"],
      ["#063f50", "#006359", "#1e9b70", "#bada6a"],
      ["#073d49", "#006e74", "#26b5a6", "#86e7ae"]
    ][i % 3];
    for (let j = 0; j < h; j += 3) {
      const u = stem(j / h);
      box(c2, u - 1, y - j, 4, 5, leaves[0]);
      box(c2, u, y - j, 2, 4, leaves[2]);
      if (j % 15) continue;
      const s = j % 30 ? 1 : -1, len = 26 + 8 * sin5(j + i), bend = sin5(phase - j * 0.03);
      c2.save();
      c2.translate(u, y - j);
      c2.scale(s, 1);
      c2.drawImage(
        frond(leaves, i % 3, round3(len / 3) * 3, round3(8 * bend * s)),
        -7,
        -36
      );
      c2.restore();
      if (j % 36 === 0) {
        disk(c2, u + 3, y - j, 2, "#a6b546");
        disk(c2, u + 2, y - j - 1, 1, "#ffe78a");
      }
    }
  }
  function jelly(c2, t, i) {
    const x = 67 + i * 57 + 15 * sin5(0.51 * t + i), y = 367 + i * 49 + 18 * sin5(0.92 * t + i);
    c2.save();
    c2.translate(x, y);
    c2.scale(0.72 - i * 0.09, 0.72 - i * 0.09);
    const q = sin5(t * 2.9 + i);
    halo(c2, 0, 0, 40, "#ffb2ff70");
    for (let j = -3; j <= 3; j++)
      for (let k = 0; k < 37; k += 2)
        box(
          c2,
          round3(j * 3 + sin5(t * 2 - k * 0.16 + j) * k * 0.14),
          k,
          1.6,
          2.4,
          "#ffe4f5aa"
        );
    for (let k = -12; k <= 2; k++) {
      const w = round3((15 + q * 2) * Math.sqrt(1 - (k / 13) ** 2));
      box(c2, -w, k, w * 2, 1, k < -8 ? "#ffe6f6" : "#ff9ad6c9");
      for (let j = -2; j <= 2; j++)
        box(c2, round3(j * w * 0.4), k, 1, 1, "#ffcdf6");
    }
    for (let j = -3; j <= 3; j++) disk(c2, j * 4, 2, 2, "#fff1e0");
    c2.restore();
  }
  function habitat(c2, z, t) {
    c2.drawImage(bed(z), 0, 262);
    if (z === 2) {
      for (let i = 0; i < 12; i++) {
        const x = i < 6 ? i * 15 : 405 - (i - 6) * 14;
        kelp(
          c2,
          x,
          582 + i % 6 * 25,
          220 + 35 * sin5(i * 7) - i % 6 * 20,
          t,
          i
        );
      }
      for (let i = 0; i < 49; i++) {
        const x = i * 61 % 405 + 7 * sin5(t + i), y = 645 - (i * 37 + t * 6) % 346;
        c2.globalAlpha = 0.55 + 0.43 * sin5(t * 2 + i);
        halo(c2, x, y, 9, "#8effbf87");
        disk(c2, x, y, 1, "#c8ffae");
      }
      c2.globalAlpha = 1;
    } else for (let i = 0; i < 3; i++) jelly(c2, t, i);
  }

  // src/fishing/grounds.ts
  var weights = [
    [30, 24, 14, 0, 4, 19, 0, 9, 0, 0, 0, 0],
    [14, 18, 16, 19, 0, 0, 9, 0, 5, 19, 0, 0],
    [0, 0, 0, 25, 0, 23, 0, 13, 0, 24, 10, 5]
  ];
  var speciesPoints = [
    180,
    220,
    285,
    235,
    400,
    245,
    360,
    350,
    400,
    290,
    365,
    400
  ];
  var grounds = weights.map(
    (w, z) => entries.flatMap(
      (e, id) => e.zones.includes(z) ? [[id, w[id], speciesPoints[id]]] : []
    )
  );
  function pick(zone, boost, rng) {
    const pool = grounds[zone];
    const weight = ([, w, s]) => w * (s >= 350 ? boost : 1);
    let roll = rng() * pool.reduce((a2, b2) => a2 + weight(b2), 0);
    return pool.find((v) => (roll -= weight(v)) < 0) ?? pool[0];
  }

  // src/fishing/prize.ts
  var ranks = ["\u666E\u901A", "\u4F18\u826F", "\u7A00\u6709", "\u53F2\u8BD7", "\u4F20\u8BF4"];
  var quality = (score) => [550, 640, 760, 900].filter((v) => score >= v).length;
  function draw(d2, rng = Math.random) {
    const zone = d2.zone ?? 0;
    const [base, , species2] = pick(zone, d2.gear?.rare ?? 1, rng);
    const rare2 = rng() < (d2.gear?.colour ?? 0.12);
    const colour = rare2 ? 250 : 65, form = 90 + Math.floor(rng() * 111);
    const skill = Math.max(0, 150 - Math.round(d2.penalty));
    return {
      zone,
      id: base + (rare2 ? total : 0),
      species: species2,
      colour,
      form,
      skill,
      score: species2 + colour + form + skill
    };
  }
  var discovered = (s) => kinds.map((_, i) => s.stock[i] || Number(!!s.best?.[i]));

  // src/fishSkin.ts
  var { sin: sin6, cos: cos6, abs: abs6 } = Math;
  var species = [
    ["#cc351c", "#ff791b", "#ffcb64", "#ff7224", 10, 1],
    ["#1141b4", "#1765ef", "#42dcff", "#ffdc27", 11, 1.06],
    ["#fb9912", "#ffe32a", "#fff6a0", "#ffb91a", 13, 0.94],
    ["#6b2bc9", "#aa44ec", "#ffabf4", "#ffac20", 7.6, 1.04],
    ["#0d779c", "#5ce4ef", "#f2ffff", "#41b6e7", 6, 1.21],
    ["#cf2350", "#ff545d", "#ffd481", "#ff994b", 8, 0.96],
    ["#344576", "#fff8d9", "#fae3ad", "#ffcf39", 13, 0.91],
    ["#996237", "#f4c26c", "#fff7c7", "#f59038", 12, 0.81],
    ["#841934", "#e96540", "#ffb95f", "#ff6034", 11, 1.06],
    ["#0a8098", "#18c7a4", "#96f2ca", "#7870ee", 10, 1.13],
    ["#304e77", "#8dc8e4", "#edfbff", "#3b8cbc", 5, 1.45],
    ["#b01844", "#fa5032", "#ffaf38", "#294894", 12, 0.94]
  ];
  var rare = [
    ["#3870be", "#9ce1ff", "#ffffff", "#ff9140"],
    ["#5940da", "#09dec4", "#ffbcfb", "#ff70ce"],
    ["#7978aa", "#fff5e6", "#aaddff", "#98f9ff"],
    ["#c12e83", "#ff9329", "#ffec87", "#c44580"],
    ["#342176", "#835cff", "#e9f2ff", "#34deed"],
    ["#c6488e", "#ff97be", "#fff1f9", "#ffe093"],
    ["#a54808", "#ffc637", "#fff1c1", "#ff7622"],
    ["#b95102", "#ff9731", "#ffdc7a", "#ffe542"],
    ["#3d50af", "#75d5ff", "#ddf8ff", "#b992ff"],
    ["#07587b", "#0ba88d", "#f4eb77", "#e3fa58"],
    ["#412a93", "#4675dd", "#6cf9ee", "#ab64fc"],
    ["#6531b5", "#148bdc", "#96fff1", "#ed70e4"]
  ];
  var ink2 = "#0c173a";
  var knots = [-14, -11, -7, -2, 3, 7, 11, 14, 16, 18];
  var outlines = [
    [0.23, 0.39, 0.7, 0.93, 1, 0.96, 0.82, 0.6, 0.41, 0.15],
    [0.16, 0.36, 0.73, 0.94, 1, 0.96, 0.78, 0.56, 0.31, 0.1],
    [0.21, 0.53, 0.82, 1, 0.97, 0.8, 0.53, 0.26, 0.14, 0.09],
    [0.29, 0.47, 0.72, 0.91, 1, 0.99, 0.8, 0.6, 0.4, 0.1],
    [0.23, 0.38, 0.53, 0.75, 0.93, 1, 0.94, 0.67, 0.46, 0.14],
    [0.21, 0.37, 0.66, 0.95, 1, 0.9, 0.72, 0.53, 0.28, 0.09],
    [0.17, 0.47, 0.74, 1, 0.96, 0.77, 0.51, 0.29, 0.16, 0.08],
    [0.14, 0.28, 0.68, 0.94, 1, 0.97, 0.83, 0.61, 0.41, 0.19],
    [0.22, 0.5, 0.73, 0.91, 1, 0.9, 0.69, 0.58, 0.36, 0.15],
    [0.24, 0.43, 0.7, 0.91, 1, 0.98, 0.88, 0.68, 0.41, 0.12],
    [0.24, 0.48, 0.7, 0.87, 1, 0.93, 0.71, 0.41, 0.28, 0.13],
    [0.19, 0.51, 0.82, 0.96, 1, 0.94, 0.77, 0.55, 0.33, 0.1]
  ];
  function rgb(hex) {
    return parseInt(hex.slice(1), 16);
  }
  function mix(a2, b2, t) {
    const u = 1 - t;
    return u * (a2 >> 16) + t * (b2 >> 16) << 16 | u * (a2 >> 8 & 255) + t * (b2 >> 8 & 255) << 8 | (u * (a2 & 255) + t * (b2 & 255) | 0);
  }
  var density = 3;
  var skins = /* @__PURE__ */ new Map();
  function skin(k, front2 = false) {
    const key2 = front2 ? ~k : k;
    const cached = skins.get(key2);
    if (cached) return cached;
    const id = baseId(k), alt = k >= total, h = species[id][4];
    const [dark, base, light3, fin] = (alt ? rare[id] : species[id]).slice(0, 4).map((v) => rgb(String(v)));
    const sheet2 = document.createElement("canvas");
    const W3 = sheet2.width = 36 * density, H3 = sheet2.height = 30 * density;
    const c2 = sheet2.getContext("2d");
    const image = c2.createImageData(W3, H3), pixels3 = image.data;
    const pearl = alt ? 16776689 : 16775654, shadow2 = alt ? 2496839 : 792892;
    const line5 = mix(shadow2, dark, 0.42), rows = outlines[id];
    const frost = alt ? 16774087 : 12778239;
    function pigment(x, y, q) {
      let col = q < -0.72 ? dark : q < -0.39 ? mix(dark, base, 0.56) : q < -0.19 ? mix(dark, base, 0.83) : q > 0.54 ? light3 : q > 0.35 ? mix(base, light3, 0.66) : q > 0.17 ? mix(base, light3, 0.28) : base;
      if (front2) {
        const width = abs6(x - 2);
        if (id === 0 && width > 10) return pearl;
        if (id === 6 && width < 3) return shadow2;
        if (id === 7 && q < -0.48 && abs6(width - 5) < 1.6) return line5;
        if (id === 8 && abs6(width - 3 + y * 0.24) < 1.1) return pearl;
        if (id === 2 && width > 9) return shadow2;
        return col;
      }
      const u = x + 0.024 * y * y;
      switch (id) {
        case 0: {
          const d2 = Math.min(
            abs6(x + 11 - 0.1 * y) - 1.1,
            abs6(u + 1) - 1.55 - Math.max(0, 1 - abs6(y) / 3) * 1.6,
            abs6(x - 7.1 - 0.13 * y - 0.018 * y * y) - 1.35
          );
          if (d2 < 1.04)
            return d2 < 0 ? q > 0.38 ? 12443125 : pearl : alt ? 3232133 : shadow2;
          if (alt && x < 6 && abs6(q) < 0.2) return 15728383;
          if (alt && x > 9) return q > 0.48 ? light3 : fin;
          break;
        }
        case 1:
          if (alt && abs6(y - 3.1 + sin6(x * 0.38) * 1.6) < 0.51) return 16774578;
          if (x < -9 && abs6(y) < (-x - 8) * 0.68) return fin;
          if ((x + 2) ** 2 / 32 + (y + 2.6) ** 2 / 4.4 > 1 && ((y + 3 + 0.02 * (x - 1) ** 2) ** 2 / 21 + (x - 2) ** 2 / 109 < 1 || x < 1 && abs6(y + 1 + 0.18 * x) < 1.6))
            return shadow2;
          if (alt && abs6(y - 3 + cos6(x * 0.46) * 1.4) < 0.8) return light3;
          break;
        case 2: {
          let r2 = Math.hypot(x + 6, y + 5);
          if (r2 < 3.65)
            return r2 < 2.36 ? shadow2 : r2 < 2.98 ? pearl : alt ? fin : 16287760;
          if (abs6(x - 11.4 - y * 0.27) < 2.6)
            return abs6(x - 11.4 - y * 0.27) < 1.65 ? shadow2 : pearl;
          if (x < 7 && abs6((x + 0.55 * abs6(y - 1) + 24) % 3.6 - 1.8) < 0.48)
            return alt ? dark : 16030234;
          break;
        }
        case 3:
          if (abs6(y + 1.5 + 0.024 * x * x) < 0.35 && x > 0)
            return alt ? 16769685 : 7727871;
          if (x < -3 + 1.3 * sin6(y * 0.6) + 0.23 * y)
            return q < -0.4 ? mix(fin, dark, 0.33) : q > 0.4 ? mix(fin, pearl, 0.43) : fin;
          if (abs6(y + 2.7 + 0.02 * (x - 6) ** 2) < 0.78 && x > 2) return shadow2;
          if (alt && q < -0.24 && x < 10) return 15286140;
          break;
        case 4:
          if (y > 1 && y < 2 && x < 10) return alt ? 10660863 : 10158079;
          if (abs6(y + 0.4 + 9e-3 * x * x) < 0.65) return pearl;
          if (y < 0 && y > -2.1 - 9e-3 * x * x) return shadow2;
          if (alt && y < 0 && cos6(x * 2.1 + y * 1.2) > 0.85) return light3;
          break;
        case 5:
          if (x < 6 && abs6(y + 0.026 * x * x) < 0.38 && cos6(2 * x) > 0.06)
            return 16774320;
          if (abs6(y - 2 + 0.53 * (x - 6)) < 0.8 && x > 2)
            return alt ? 15357083 : 12265575;
          if (x < 7 && abs6(y + 2 + 0.022 * x * x) < 0.72)
            return alt ? pearl : 16759626;
          if (alt && q < -0.52) return 15361690;
          break;
        case 6:
          col = alt ? col : pearl;
          if (abs6(x + 6 - 0.34 * y) < 2.17 && alt) return 12407335;
          if (abs6(x - 8 - 0.32 * y) < 1.72 && alt) return 12079386;
          if (!alt && x < -6 && q < -0.58) return fin;
          if (abs6(x + 6 - 0.34 * y) < 3.2 || abs6(x - 8 - 0.32 * y) < 2.7)
            return alt ? 8663341 : shadow2;
          if (x < -7 && y > 1) return fin;
          if (alt && abs6(x - 0.32 * y) < 1) return pearl;
          break;
        case 7: {
          if (q > 0.08 + 0.09 * cos6(x * 0.64)) return light3;
          const r2 = Math.hypot(
            (x + 24 + Math.floor((y + 15) / 4) % 2 * 2.6) % 5.2 - 2.6,
            (y + 15) % 4 - 2
          );
          if (r2 < 1.5)
            return r2 > 1.22 ? 16768640 : alt ? r2 < 0.84 ? pearl : dark : r2 < 0.85 ? shadow2 : line5;
          break;
        }
        case 8: {
          const s = (x + 24 - y * 0.39 + sin6(y * 0.65 + x * 0.3) * 0.62) % 5.2;
          return s < 0.85 || s > 4.7 ? pearl : s > 2.35 && s < 2.81 ? light3 : s < 1.56 || s > 3.72 ? dark : col;
        }
        case 9: {
          if (x > 15) return y < 0.6 ? pearl : 9952220;
          if (x > 8 && abs6(y - 3 + 0.19 * x) < 0.41) return 16762473;
          if (x > 7) {
            if (abs6(y - 2.2 * sin6((x - 7) * 0.7)) < 0.72 || abs6(y + 5 - 0.39 * (x - 9)) < 0.6)
              return fin;
          } else {
            const dy = (y + 16) % 4 - 2, dx = (x + 28 + Math.floor((y + 16) / 4) % 2 * 2.1) % 4.2;
            if (abs6(dx - 1 - 0.42 * dy * dy) < 0.68) return dark;
            if (abs6(dx - 2 - 0.42 * dy * dy) < 0.57)
              return alt ? light3 : 7339990;
          }
          break;
        }
        case 10:
          if (x < 10 && abs6(y - 0.63) < 0.38) return 16056319;
          if (x < 9 && abs6(y + 0.7 + 4e-3 * x * x) < 0.72) return shadow2;
          if (y < 0 && x < 8 && (x + 26 - y * 0.45) % 3.3 < 1.22) return line5;
          if (x > 10 && abs6(y - 0.7) < 0.36) return shadow2;
          break;
        case 11:
          if (x < 9 && q < 0.47 && abs6((x + 23 - y * 0.16) % 4.75 - 2.37) < 1.05 - 0.74 * q && y < 3 + 2 * sin6(x * 1.3))
            return alt ? 4268921 : shadow2;
          if (x < -7 && abs6(y) > 3.7 && cos6(x * 2.5 + y) > 0.25)
            return alt ? 16766975 : 7724287;
          if (x < -8 && abs6(y) > 2) return fin;
          if (abs6(x - 1) < 7 && abs6(q) < 0.38) return alt ? 4781803 : 16749351;
      }
      return col;
    }
    function set(i, j, col) {
      const idx = 4 * (j * W3 + i);
      pixels3[idx] = col >> 16;
      pixels3[idx + 1] = col >> 8 & 255;
      pixels3[idx + 2] = col & 255;
      pixels3[idx + 3] = 255;
    }
    const mask2 = new Uint8Array(W3 * H3);
    for (let i = 0; i < W3; i++) {
      const x = (i + 0.5) / density - 16;
      if (x < -14 || x > 18) continue;
      const n = knots.findIndex((v) => v >= x), t = (x - knots[n - 1]) / (knots[n] - knots[n - 1]);
      const lo = rows[n - 1], hi = rows[n];
      const a2 = (hi - (rows[n - 2] ?? lo)) * 0.5, b2 = ((rows[n + 1] ?? hi) - lo) * 0.5;
      const r2 = h * (front2 ? Math.sqrt(1 - ((x - 2) / 16) ** 2) : lo + (hi - lo) * t * t * (3 - 2 * t) + t * (1 - t) * (a2 * (1 - t) - b2 * t));
      const axis = front2 ? 0 : (id === 7 ? 0.25 : id === 10 ? 0.48 : id === 6 || id === 2 ? 1.58 : 1) * Math.max(0, (x - 9) / 9);
      for (let j = 0; j < H3; j++) {
        const y = (j + 0.5) / density - 15, q = (y - axis) / r2;
        if (abs6(q) > 1) continue;
        let col = pigment(x, y, q);
        const depth2 = front2 ? abs6(x - 2) / 16 : Math.abs(x - 3) / 19;
        const falloff = q * 0.73 + depth2 * 0.32;
        if (falloff > 0.35)
          col = mix(
            col,
            2564182,
            falloff > 0.74 ? 0.4 : falloff > 0.56 ? 0.24 : 0.115
          );
        if (q > 0.89) col = mix(col, 7786239, 0.39);
        if (q < -0.79) col = mix(col, 8511487, q < -0.92 ? 0.61 : 0.26);
        if (!front2 && abs6(q) < 0.74 && x < 6 && id !== 7 && id !== 9) {
          const v = y + 0.016 * (x - 1) ** 2, row = Math.floor((v + 30) / 2);
          const dy = (v + 30) % 2 - 1, dx = (x + 30 + 1.24 * (row % 2)) % 2.48;
          const k2 = dx - 0.78 * dy * dy;
          const glint = sin6(
            row * 7 + Math.floor((x + 30 + 1.24 * (row % 2)) / 2.48) * 4.3
          );
          if (k2 > 0.13 && k2 < 0.49) col = mix(col, line5, 0.135);
          else if (k2 > 0.54 && k2 < 1.16 && dy < 0.15 && dy > -0.65)
            col = mix(col, frost, glint > 0.78 ? 0.41 : glint > 0 ? 0.19 : 0.085);
        }
        if (!front2 && x > 5 && x < 12 && abs6(y) < h * 0.56) {
          const slit = x - 6.1 - 0.08 * (y + 0.65) ** 2;
          if (abs6(slit) < 0.32) col = mix(col, line5, 0.6);
          else if (slit > 0.32 && slit < 0.96) col = mix(col, pearl, 0.52);
          if ((x - 10) ** 2 / 5 + (y - 1.6) ** 2 / 1.4 < 1 && id !== 10)
            col = mix(col, alt ? 16756703 : 16746616, 0.37);
          if (abs6(x - 10 + 0.48 * y) < 1.82 && abs6(y - 1) < 0.3)
            col = mix(col, pearl, 0.65);
        }
        const sheen = q + 0.64 + 3e-3 * (x - 2) ** 2;
        if (abs6(sheen) < 0.12 && x > -8 && x < 12 && q < -0.26)
          col = mix(col, frost, abs6(sheen) < 0.058 ? 0.37 : 0.14);
        if (q < -0.84 && x > -3 && x < 10) col = mix(col, 16777215, 0.39);
        if (!front2 && alt && x < 6 && abs6(q) < 0.68 && (i * 17 + j * 37) % 197 === 0)
          col = 16775340;
        set(i, j, col);
        mask2[j * W3 + i] = 1;
      }
    }
    for (let j = 2; j < H3 - 2; j++)
      for (let i = 2; i < W3 - 2; i++) {
        const p = j * W3 + i;
        if (mask2[p]) continue;
        if (mask2[p + 1] || mask2[p - 1] || mask2[p + W3] || mask2[p - W3])
          set(i, j, mix(shadow2, dark, j < H3 / 2 ? 0.52 : 0.29));
        else if (mask2[p + 2] || mask2[p - 2] || mask2[p + W3 * 2] || mask2[p - W3 * 2] || mask2[p + 1 + W3] || mask2[p + 1 - W3] || mask2[p - 1 + W3] || mask2[p - 1 - W3])
          set(i, j, shadow2);
      }
    c2.putImageData(image, 0, 0);
    skins.set(key2, sheet2);
    return sheet2;
  }

  // src/finArt.ts
  var sails = [
    [
      [10, 5, 6, 11, 3, 12, -1, 11, -3, 10, -6, 12, -9, 12, -12, 10, -13, 5],
      [4, 7, -5, 11, -9, 10, -12, 7, -12, 3]
    ],
    [
      [11, 6, 7, 10, 2, 12, -5, 13, -10, 12, -13, 8, -14, 4],
      [9, 5, 4, 10, -4, 12, -10, 11, -13, 8, -13, 3]
    ],
    [
      [9, 6, 4, 13, 0, 16, -5, 18, -9, 17, -12, 14, -13, 9, -13, 4],
      [7, 6, 0, 13, -6, 15, -11, 13, -13, 8, -13, 4]
    ],
    [
      [10, 4, 5, 8, -1, 9, -6, 10, -12, 10, -10, 7, -13, 4],
      [4, 4, -3, 9, -11, 10, -10, 6, -12, 3]
    ],
    [
      [-3, 3, -7, 7, -10, 9, -14, 9, -12, 6, -13, 2],
      [-5, 2, -10, 6, -14, 7, -12, 4, -12, 1]
    ],
    [
      [9, 4, 6, 9, 4, 10, 2, 14, 1, 16, 0, 11, -3, 9, -8, 10, -12, 9, -12, 4],
      [4, 4, -2, 9, -9, 12, -12, 13, -10, 8, -12, 3]
    ],
    [
      [9, 5, 3, 12, -2, 16, -6, 18, -10, 16, -13, 11, -14, 4],
      [6, 6, 0, 14, -6, 16, -10, 14, -12, 10, -12, 4]
    ],
    [
      [-5, 5, -8, 11, -11, 13, -14, 12, -12, 8, -11, 3],
      [-6, 4, -9, 8, -12, 9, -11, 3]
    ],
    [
      [12, 3, 11, 10, 7, 11, 4, 14, 0, 13, -5, 15, -11, 13, -14, 10, -13, 4],
      [7, 4, 1, 11, -6, 15, -11, 16, -14, 12, -12, 4]
    ],
    [
      [11, 4, 8, 9, 4, 12, -3, 13, -9, 13, -13, 12, -12, 7, -14, 3],
      [6, 4, 0, 10, -7, 11, -13, 10, -12, 3]
    ],
    [
      [-4, 2, -7, 6, -11, 7, -14, 7, -11, 2],
      [-4, 2, -10, 7, -14, 7, -12, 3]
    ],
    [
      [11, 4, 8, 11, 4, 14, -2, 15, -7, 15, -11, 14, -13, 11, -14, 6, -13, 3],
      [8, 5, 3, 12, -3, 14, -8, 14, -12, 12, -13, 7, -13, 3]
    ]
  ];
  var cache = /* @__PURE__ */ new Map();
  function crest(k) {
    const old = cache.get(k);
    if (old) return old;
    const id = baseId(k), alt = k >= total;
    const [dark, base, light3, fin] = alt ? rare[id] : species[id];
    const rim = [0, 1, 2, 6, 9, 11].includes(id);
    const dye = [0, 1, 2, 9].includes(id) ? base : fin;
    const accent = id === 11 || id === 9 || id === 1 ? alt ? "#ffbdf6" : "#57efff" : id === 0 ? "#ffedcf" : light3;
    const sheet2 = document.createElement("canvas");
    sheet2.width = 102;
    sheet2.height = 126;
    const c2 = sheet2.getContext("2d");
    c2.translate(51, 63);
    c2.scale(3, 3);
    function vane(p, sign2) {
      c2.save();
      c2.scale(1, sign2);
      const path3 = new Path2D();
      path3.moveTo(p[0], p[1]);
      for (let i = 2; i < p.length; i += 2) path3.lineTo(p[i], p[i + 1]);
      path3.lineTo(p[p.length - 2] + 1.55, 0.55);
      path3.lineTo(p[0] - 0.45, 0.55);
      path3.closePath();
      const peak = Math.max(...p.filter((_, i) => i % 2));
      const g2 = c2.createLinearGradient(-2, peak * 0.38, -2, peak);
      g2.addColorStop(0, ink2);
      g2.addColorStop(0.38, dark);
      g2.addColorStop(0.81, dye);
      g2.addColorStop(1, accent);
      c2.fillStyle = g2;
      c2.fill(path3);
      c2.lineJoin = "round";
      c2.strokeStyle = ink2;
      c2.lineWidth = 1.34;
      c2.stroke(path3);
      c2.clip(path3);
      for (let i = -15; i <= 11; i += 1.62) {
        c2.beginPath();
        c2.moveTo(i + 6, 2);
        c2.quadraticCurveTo(i + 1, peak * 0.8, i, peak + 1);
        c2.lineWidth = 0.38;
        c2.strokeStyle = light3 + "b8";
        c2.stroke();
        c2.translate(0.48, 0);
        c2.strokeStyle = ink2 + "55";
        c2.stroke();
        c2.translate(-0.48, 0);
      }
      if (id === 11 || id === 9 || id === 8 || id === 2) {
        c2.fillStyle = accent;
        for (let j = 0; j < 7; j++)
          c2.fillRect(-12 + j * 2, peak - 2.4 - (j - 4) ** 2 * 0.175, 0.74, 0.74);
      }
      if (rim) {
        c2.lineWidth = 2.15;
        c2.strokeStyle = id === 9 ? fin : ink2;
        c2.stroke(path3);
      }
      c2.strokeStyle = accent;
      c2.lineWidth = rim ? 0.84 : 1.16;
      c2.stroke(path3);
      if (sign2 > 0) {
        c2.fillStyle = "#15165142";
        c2.fillRect(-17, 0, 34, 20);
      }
      c2.restore();
    }
    vane(sails[id][0], -1);
    vane(sails[id][1], 1);
    if (id === 10) vane([6, 3, 2, 8, -2, 10, 0, 7, -2, 3], -1);
    cache.set(k, sheet2);
    return sheet2;
  }
  var eyes = /* @__PURE__ */ new Map();
  function iris(k) {
    const old = eyes.get(k);
    if (old) return old;
    const id = baseId(k), alt = k >= total;
    const hue = alt ? "#59ffef" : [
      "#ffb02c",
      "#ffce6f",
      "#ffb031",
      "#63e9ff",
      "#9affff",
      "#ffb344",
      "#ffc72b",
      "#47ecff",
      "#ffab38",
      "#ff7750",
      "#ffde79",
      "#57cbff"
    ][id];
    const e = document.createElement("canvas");
    e.width = e.height = 20;
    const c2 = e.getContext("2d");
    for (let j = 0; j < 20; j++)
      for (let i = 0; i < 20; i++) {
        const x = i - 9.5, y = j - 9.5, r2 = Math.hypot(x, y);
        if (r2 > 9.7) continue;
        const pupil = Math.hypot(x - 0.75, y + 0.4);
        let color = r2 > 8.58 ? ink2 : r2 > 7.64 ? y < 0 ? "#713854" : "#fff3ce" : y < -3 ? "#584266" : y > 4 ? "#ffeb99" : hue;
        if (pupil < 6.05) color = y > 3 ? "#193970" : "#04122f";
        if (pupil < 6.2 && y > 3.8 && x < 1) color = "#377db1";
        if (Math.hypot(x + 2.25, y + 3.25) < 2.75) color = "#ffffff";
        if (Math.hypot(x - 3.4, y - 2.6) < 1.26) color = "#92faff";
        c2.fillStyle = color;
        c2.fillRect(i, j, 1, 1);
      }
    eyes.set(k, e);
    return e;
  }

  // src/fishArt.ts
  var { sin: sin7, cos: cos7, abs: abs7 } = Math;
  function paintFish(c2, f, x, y, scale) {
    const id = baseId(f.k), alt = f.k >= total;
    const [dark, base, light3, fin] = alt ? rare[id] : species[id];
    const [, , , , h, len] = species[id];
    const { g: g2, offset, bend, push } = spine(f);
    const a2 = f.trunk, m = abs7(a2), side = a2 < 0 ? -1 : 1, w = f.beat, stroke = sin7(w) * f.pulse;
    const finPhase = f.finBeat, breath = sin7(finPhase * 0.5);
    const scaleX = 0.5 + 0.5 * m;
    const deform = (u) => offset(u) * m;
    const detail = scale * f.size > 0.66;
    c2.save();
    c2.translate(
      x + stroke * 2,
      y + scale * f.size * (breath * 0.31 * g2.lift + sin7(w) * 0.18 * push) + stroke * 3
    );
    c2.rotate(f.pitch + 0.024 * sin7(w - 0.8) * push * g2.flex + 0.59 * stroke);
    c2.scale(scale * f.size * len, scale * f.size);
    c2.imageSmoothingEnabled = false;
    c2.lineJoin = "round";
    const opacity = c2.globalAlpha;
    function shape4(color, p, border = 0) {
      c2.beginPath();
      for (let i = 0; i < p.length; i += 2) c2.lineTo(p[i], p[i + 1]);
      c2.closePath();
      c2.fillStyle = color;
      c2.fill();
      if (border) {
        c2.lineWidth = border;
        c2.strokeStyle = ink2;
        c2.stroke();
      }
    }
    function ray(color, x2, y2, u, v, width = 0.55) {
      c2.strokeStyle = color;
      c2.lineWidth = width;
      c2.beginPath();
      c2.moveTo(x2, y2);
      c2.lineTo(u, v);
      c2.stroke();
    }
    const root = 2 * a2 - 15 * side * scaleX;
    const rx = m * root + (1 - m) * (-9 * f.tailFace);
    const ry = deform(-13);
    const t = (f.tailFace + f.tipFace) * 0.5;
    const projection = clamp(abs7(t) * 1.65, 0, 1);
    const sweep = push * g2.sweep * projection;
    c2.save();
    c2.globalAlpha = opacity * clamp(abs7(t) * 4 - 0.68, 0, 1);
    const fanWave = sin7(w - 3.6);
    const tip = rx - 6 * f.tailFace - 6 * f.tipFace + t * 1.55 * sweep * fanWave * fanWave;
    const ty = ry * 0.94 + 3.05 * sweep * fanWave + 3.1 * bend * projection;
    const fork = [-1, 2, 1, 3, 5, 5.5, 2, -1, -1, 2, 6, 0][id];
    const span = [6, 7, 6, 6, 6, 8, 6, 4, 8, 7, 7, 6][id] * (0.16 + 0.84 * projection ** 2) * (0.93 + 0.12 * bend + 0.07 * cos7(w - 3.22));
    const edge = (u) => tip + t * (fork * (1 - abs7(u)) * (0.55 + 0.45 * projection) + (fork < 1 ? 3 * u * u : 0) + u * (ty - ry) * 0.33);
    const lip = (u) => ty + span * u + 0.66 * sweep * (sin7(w - 3.6 - abs7(u) * 0.84) - fanWave);
    const hingeX = rx - 3.4 * t, hingeY = ry + 1.43 * sweep * sin7(w - 2.91) + 1.8 * bend * projection;
    const tail = [rx + a2 * 1.4, ry - 1.82, hingeX, hingeY - 2.24];
    for (let j = -4; j <= 4; j++) tail.push(edge(j / 4), lip(j / 4));
    tail.push(hingeX, hingeY + 2.24, rx + a2 * 1.4, ry + 1.82);
    const caudal = c2.createLinearGradient(rx, ry, tip, ty);
    caudal.addColorStop(0, dark);
    caudal.addColorStop(0.31, fin);
    caudal.addColorStop(0.72, fin + "ec");
    caudal.addColorStop(1, light3 + "e6");
    shape4(caudal, tail, 0.95);
    c2.save();
    c2.clip();
    if (detail) {
      for (let j = -4; j < 4; j++) {
        const u = j / 4, v = u + 0.25;
        const trim = 0.8 * t;
        ray(light3 + "d9", edge(u) + trim, lip(u), edge(v) + trim, lip(v), 0.63);
        if (id === 8 || id === 7 || id === 2 || id === 11 || alt) {
          const d2 = 0.68;
          c2.fillStyle = alt ? "#fffad1" : id === 11 ? "#73f8ff" : ink2 + "bc";
          c2.fillRect(
            rx + (edge(u) - rx) * d2 - 0.4,
            ry + (lip(u) - ry) * d2 - 0.4,
            0.86,
            0.86
          );
        }
      }
    }
    if (detail) {
      for (let j = -3; j <= 3; j++) {
        const u = j / 4;
        c2.beginPath();
        c2.moveTo(rx, ry + u);
        c2.quadraticCurveTo(hingeX, hingeY + u * 1.9, edge(u), lip(u));
        c2.lineWidth = 0.64;
        c2.strokeStyle = j % 2 ? "#fffbc68f" : "#24185066";
        c2.stroke();
      }
      if ([0, 1, 8, 9].includes(id))
        for (let i = -4; i < 4; i++) {
          const a3 = i / 4, b2 = a3 + 0.25;
          ray(
            id === 9 ? light3 : ink2,
            edge(a3) + t * 1.35,
            lip(a3) * 0.91 + ty * 0.09,
            edge(b2) + t * 1.35,
            lip(b2) * 0.91 + ty * 0.09,
            0.82
          );
        }
    }
    c2.restore();
    c2.restore();
    c2.save();
    c2.scale(side * Math.max(m, 0.075), 1);
    const flutter = (id === 7 ? 1.3 : 0.42) * sin7(finPhase - 1.2);
    c2.transform(
      1,
      -deform(-11) / 14,
      0.045 * sin7(w - 1.45) * m,
      1 + 0.047 * flutter + 0.05 * bend,
      0,
      deform(-4)
    );
    c2.drawImage(crest(f.k), -17, -21, 34, 42);
    if (id === 6) {
      const sway = 2.5 * sin7(finPhase * 0.73 - 1.6) + 1.4 * sin7(w - 2.8) + bend * 3;
      const streamer = c2.createLinearGradient(0, -13, 0, -26);
      streamer.addColorStop(0, fin);
      streamer.addColorStop(0.46, light3);
      streamer.addColorStop(1, "#fffef3");
      c2.beginPath();
      c2.moveTo(-0.6, -h + 1);
      c2.bezierCurveTo(-4, -22, -6, -27, -15, -26 + sway * 0.6);
      c2.quadraticCurveTo(-21, -25 + sway, -24, -27 + sway);
      c2.bezierCurveTo(-19, -22 + sway, -14, -25 + sway, -10, -21);
      c2.quadraticCurveTo(-8, -19, -8, -10);
      c2.closePath();
      c2.lineWidth = 1.15;
      c2.strokeStyle = ink2;
      c2.stroke();
      c2.fillStyle = streamer;
      c2.fill();
      c2.beginPath();
      c2.moveTo(-5, -14);
      c2.quadraticCurveTo(-6, -24, -14, -25 + sway * 0.72);
      c2.lineWidth = 0.78;
      c2.strokeStyle = fin;
      c2.stroke();
      ray("#ffffffdc", -3, -16, -6, -21, 0.57);
    }
    if (id === 8)
      for (let j = -3; j <= 3; j++) {
        const end = j * 5.5 - 3 + sin7(finPhase - 0.4 * j) * 1.6, v = -22 + abs7(j) * 2 + sin7(w * 0.4 + j);
        shape4(fin, [j * 3 - 2, -6, end, v, j * 3 + 2, -7], 1);
        ray(light3, j * 3, -8, end, v, 0.8);
        for (let s of [0.44, 0.69, 0.85]) {
          const sx = j * 3 + (end - j * 3) * s, sy = -7 + (v + 7) * s;
          ray(s === 0.69 ? dark : light3, sx - 0.74, sy, sx + 0.74, sy, 0.88);
        }
        ray(
          ink2,
          (j * 3 + end) * 0.5 - 1,
          (v - 7) * 0.5,
          (j * 3 + end) * 0.5 + 1,
          (v - 7) * 0.5,
          1.2
        );
      }
    c2.restore();
    const alpha = clamp((m - 0.07) * 2.55, 0, 1);
    c2.save();
    c2.translate(2 * a2, 0);
    c2.scale(side * scaleX, 1);
    if (alpha < 1) {
      c2.globalAlpha = opacity * (1 - alpha ** 12);
      c2.drawImage(skin(f.k, true), -18, -15, 36, 30);
    }
    if (alpha > 0) {
      c2.globalAlpha = opacity * alpha;
      const body = skin(f.k);
      if (!detail) c2.drawImage(body, -18, -15, 36, 30);
      else {
        const step3 = scale * f.size > 1.45 ? 2 : 4;
        for (let i = 0; i < 24 * density; i += step3) {
          const u = i / density - 16;
          c2.drawImage(
            body,
            i,
            0,
            step3 + 1,
            body.height,
            u,
            deform(u + 0.5 * step3 / density) - 15,
            (step3 + 1) / density,
            30
          );
        }
        c2.drawImage(
          body,
          24 * density,
          0,
          12 * density,
          body.height,
          8,
          -15,
          12,
          30
        );
      }
    }
    c2.restore();
    const head = a2 + 0.34 * (f.face - a2);
    const jaw = 0.57 + f.chomp * (1.4 + sin7(w * 2));
    shape4(ink2, [
      16 * head - 1.65,
      1.5,
      16 * head + 1.65,
      1.53 - 0.1 * m,
      16 * head + 1,
      1.6 + jaw,
      16 * head - 1,
      1.5 + jaw
    ]);
    if (f.chomp > 0.25)
      ray(
        "#ff9877",
        16 * head - 0.8,
        1.7 + jaw * 0.6,
        16 * head + 0.8,
        1.7 + jaw * 0.6
      );
    for (const d2 of [-1, 1]) {
      const visible = clamp(1 + Math.min(0, d2 * head) * 3.3 + 0.28, 0, 1);
      if (!visible) continue;
      c2.globalAlpha = opacity;
      const ex = d2 * head < 0 ? d2 * (5 + abs7(head) * 9) : (id === 2 || id === 6 ? 5 : 6) * head + d2 * 5, ey = -h * 0.29;
      c2.save();
      c2.translate(ex, ey);
      const radius = id === 10 ? 1.81 : id === 7 ? 3.15 : 2.57;
      c2.scale(visible * radius / 2.5, (0.65 + 0.35 * visible) * radius / 2.5);
      c2.drawImage(iris(f.k), -2.86, -2.86, 5.72, 5.72);
      c2.restore();
      const wing = f.wing, fan = [0.89, 1, 0.82, 0.79, 1.75, 0.86, 0.9, 0.7, 1.74, 0.98, 0.7, 0.95][id];
      const start2 = 5 * a2 + d2 * (1 - m) * 5;
      const phase = finPhase + 0.55 * d2 * (1 - m) + 0.41 * d2 * f.turn;
      const scull = sin7(phase + 0.22 * sin7(phase));
      const strokeSize = g2.fan * (1 - 0.36 * f.effort + 0.46 * bend) * (1 - wing);
      const reach = -(8 + wing * 8 + 1.45 * strokeSize * cos7(phase)) * a2 * fan + d2 * (1 - m) * (8 + 2 * scull) * visible;
      const v = 1.56 + scull * strokeSize * 1.72 + wing * 8 + deform(-4) * 0.47;
      const spread = fan * (4.1 + strokeSize * cos7(phase - 0.43) + wing * 2 + 1.16 * bend);
      const color = [0, 1, 5, 7, 8, 9].includes(id) ? fin : base;
      const blade = id === 4 || id === 10;
      const arc = (j) => start2 + reach * (blade ? 1 - 0.66 * j : 1 - 0.35 * j * j + 0.07 * sin7(j * 3));
      const edgeY = (j) => v + spread * (blade ? j * 0.62 : j) + strokeSize * 0.94 * (sin7(phase - j * 1.28) - sin7(phase));
      const points = [start2, 0.6, start2 + reach * 0.72, v - 0.47];
      for (let i = 0; i <= 5; i++) points.push(arc(i / 5), edgeY(i / 5));
      points.push(start2 + reach * 0.34, edgeY(1) - 0.55, start2, 2.85);
      c2.globalAlpha = opacity * visible * 0.88;
      const membrane = c2.createLinearGradient(
        start2,
        0,
        start2 + reach,
        v + spread * 0.68
      );
      membrane.addColorStop(0, dark);
      membrane.addColorStop(0.37, color);
      membrane.addColorStop(0.81, (id === 4 ? fin : color) + "c0");
      membrane.addColorStop(1, light3 + "da");
      shape4(membrane, points, 0.62);
      if (detail)
        for (let j = 0; j < 5; j++) {
          const u = j / 5;
          ray(
            id === 0 ? ink2 : light3 + "ef",
            arc(u),
            edgeY(u),
            arc(u + 0.2),
            edgeY(u + 0.2),
            id === 0 ? 0.65 : 0.38
          );
        }
      if (detail) {
        for (let j = 0; j < 4; j++) {
          const u = 0.1 + 0.25 * j;
          ray(
            j % 2 ? "#ffffff97" : "#15254e66",
            start2,
            1 + j * 0.34,
            arc(u),
            edgeY(u),
            id === 8 ? 0.76 : 0.33
          );
        }
        ray("#fffccebe", start2, 0.67, start2 + reach * 0.72, v - 0.39, 0.57);
      }
      if (id === 8)
        for (let j = 0; j < 5; j++) {
          const u = j * 0.25;
          ray(
            j % 2 ? light3 : fin,
            start2,
            1 + j * 0.42,
            arc(u) + reach * (0.1 + 0.09 * cos7(j)),
            edgeY(u) + j * 0.91,
            1.14
          );
          ray(
            ink2,
            arc(u) - reach * 0.18,
            edgeY(u) * 0.9,
            arc(u) - reach * 0.13,
            edgeY(u) * 0.94,
            0.94
          );
        }
    }
    c2.globalAlpha = opacity;
    if (alt && detail)
      for (let i = 0; i < 3; i++) {
        const r2 = 0.12 + 1.07 * (0.5 + 0.5 * sin7(f.clock * 3 + i * 2)) ** 3;
        const u = cos7(f.clock * 0.66 + i * 2.1) * 21, v = sin7(f.clock * 0.66 + i * 2.1) * 17;
        c2.fillStyle = "#fffdba";
        c2.fillRect(u - 0.45, v - r2, 0.9, 2 * r2);
        c2.fillRect(u - r2, v - 0.45, 2 * r2, 0.9);
      }
    c2.restore();
  }

  // src/fishing/gear.ts
  var freshKit = () => ({
    active: [0, 0, 0],
    levels: [
      [1, 1, 0],
      [1, 1, 0],
      [1, 1, 0]
    ],
    zone: 0
  });
  var categories = ["\u9C7C\u7AFF", "\u9C7C\u7EBF", "\u9C7C\u9975"];
  var items = [
    ["\u91D1\u7AF9\u7AFF", "\u6F6E\u6C50\u8F6F\u7AFF", "\u8D64\u7130\u5FEB\u7AFF"],
    ["\u94F6\u4E1D\u7EBF", "\u78A7\u6CE2\u5F39\u529B\u7EBF", "\u7D2B\u6676\u7F16\u7EC7\u7EBF"],
    ["\u9C9C\u867E\u9975", "\u8424\u5149\u85FB\u9975", "\u73CD\u73E0\u8D1D\u9975"]
  ];
  var colors = [
    ["#ffcc5a", "#44f8d9", "#ff6654"],
    ["#eafffc", "#55ffe6", "#f8a1ff"],
    ["#ff894f", "#70ffad", "#ffb6f5"]
  ];
  var price = (level) => [45, 12, 25, 45, 75][level] ?? 0;
  function bonus(slot, id, lv) {
    const n = Math.max(1, lv) - 1;
    return [
      [7 * n, 20 + 10 * n, 15 + 6 * n],
      [8 * n, 10 + 5 * n, 5 + 2 * n],
      [10 * n, 25 + 10 * n, 5 + 3 * n]
    ][slot][id];
  }
  function description(slot, id, lv) {
    const b2 = bonus(slot, id, lv);
    if (!b2) return ["\u6807\u51C6\u6536\u7EBF\u901F\u5EA6", "\u6807\u51C6\u8FC7\u8F7D\u5BB9\u5FCD", "\u6807\u51C6\u7B49\u9C7C\u65F6\u95F4"][slot];
    return [
      ["\u6536\u7EBF\u901F\u5EA6 +" + b2 + "%", "\u63D0\u7AFF\u7A97\u53E3 +" + b2 + "%", "\u6536\u7EBF\u901F\u5EA6 +" + b2 + "%"],
      ["\u8FC7\u8F7D\u5BB9\u5FCD +" + b2 + "%", "\u5378\u529B\u901F\u5EA6 +" + b2 + "%", "\u53D7\u529B\u51CF\u514D " + b2 + "%"],
      [
        "\u7B49\u9C7C\u65F6\u95F4 \u2212" + b2 + "%",
        "\u7A00\u6709\u9C7C\u79CD\u6743\u91CD +" + b2 + "%",
        "\u7A00\u6709\u82B1\u8272\u6982\u7387 " + (12 + b2) + "%"
      ]
    ][slot][id];
  }
  function stats(k) {
    const [rod, line5, bait] = k.active;
    const [r2, l, b2] = k.active.map(
      (id, i) => bonus(i, id, k.levels[i][id]) / 100
    );
    return {
      rod,
      line: line5,
      bait,
      speed: rod === 1 ? 1 : 1 + r2,
      window: rod === 1 ? 1 + r2 : 1,
      limit: line5 === 0 ? 1 + l : 1,
      relief: line5 === 1 ? 1 + l : 1,
      load: line5 === 2 ? 1 - l : 1,
      wait: bait === 0 ? 1 - b2 : 1,
      rare: bait === 1 ? 1 + b2 : 1,
      colour: 0.12 + (bait === 2 ? b2 : 0)
    };
  }

  // src/fishing/duel.ts
  var sat = (n) => Math.min(1, Math.max(0, n));
  function ease(n) {
    n = sat(n);
    return n * n * (3 - 2 * n);
  }
  var { sin: sin8, exp: exp2 } = Math;
  var pulse = (x, w) => exp2(-((x / w) ** 2));
  var Duel = class _Duel {
    zone = 0;
    gear = stats(freshKit());
    reset() {
      const { gear, zone } = this;
      Object.assign(this, new _Duel(), { gear, zone });
      this.previous = void 0;
    }
    previous;
    phase = "ready";
    age = 0;
    owner = null;
    tension = 0;
    progress = 0;
    strain = 0;
    run = 0;
    flex = 0;
    velocity = 0;
    reel = 0;
    slack = 0;
    swim = 0;
    reason = "";
    released = -1;
    penalty = 0;
    delay = 0;
    get holding() {
      return this.owner !== null;
    }
    get peck() {
      return this.phase === "nibble" ? pulse(this.age - 0.95, 0.115) + 0.8 * pulse(this.age - 1.59, 0.14) : 0;
    }
    get pull() {
      return this.phase === "fight" ? ease(this.age / 0.16) : 0;
    }
    change(next) {
      this.phase = next;
      this.age = 0;
    }
    fail(reason) {
      this.previous = Object.assign(new _Duel(), this);
      this.reason = reason;
      this.owner = null;
      this.change("lost");
    }
    press(id) {
      if (this.holding) return;
      switch (this.phase) {
        case "ready":
        case "lost":
          if (this.phase !== "ready" && this.age < 0.85) return;
          this.reset();
          this.previous = void 0;
          this.delay = (0.85 + Math.random() * 1.5) * this.gear.wait;
          this.change("cast");
          break;
        case "nibble":
        case "wait":
          this.fail("\u63D0\u65E9\u4E86\uFF0C\u7B49\u6D6E\u6F02\u6C89\u4E0B\u53BB");
          break;
        case "bite":
          this.penalty = Math.max(0, this.age - 0.48) * 65;
          this.previous = Object.assign(new _Duel(), this);
          this.change("fight");
          this.owner = id;
          break;
        case "fight":
          this.owner = id;
          break;
      }
    }
    release(id) {
      if (this.owner === id) this.owner = null;
    }
    tick(dt) {
      this.age += dt;
      const a2 = this.age;
      let force = 0;
      switch (this.phase) {
        case "release":
          if (a2 > 0.95) {
            this.reset();
          }
          break;
        case "cast":
          force = -0.34 * pulse(a2 - 0.24, 0.13) + 0.55 * pulse(a2 - 0.49, 0.1) - 0.12 * pulse(a2 - 0.73, 0.1);
          if (a2 > 1.68) this.change("wait");
          break;
        case "wait":
          if (a2 > this.delay) this.change("nibble");
          break;
        case "nibble":
          force = 0.15 * this.peck;
          if (a2 > 2.22) this.change("bite");
          break;
        case "bite":
          force = 0.36 * ease(a2 / 0.25);
          if (a2 > 1.68 * this.gear.window) this.fail("\u6162\u4E86\u4E00\u6B65\uFF0C\u9C7C\u8DD1\u4E86");
          break;
        case "fight": {
          const cycle = (a2 + 0.07 * sin8(a2 * 2.4)) % 2.38;
          this.run = pulse(cycle - 1.24, 0.42) * (0.92 + 0.08 * sin8(a2 * 4));
          const target2 = (this.holding ? 0.54 : 0.12) + this.run * (this.holding ? 0.85 : 0.51) + 0.18 * pulse(a2 - 0.19, 0.12);
          this.tension += (target2 * this.gear.load - this.tension) * (1 - exp2(-dt * 6 * (this.holding ? 1 : this.gear.relief)));
          this.penalty += dt * (Math.max(0, this.tension - 0.9) * 190 + Math.max(0, this.slack - 1) * 24);
          this.strain = Math.max(
            0,
            this.strain + dt * (this.tension > 0.95 ? 1 : -2)
          );
          this.slack = Math.max(0, this.slack + dt * (this.holding ? -3 : 1));
          if (this.holding)
            this.reel += dt * (14 - 8 * this.run) * this.gear.speed;
          this.progress = sat(
            this.progress + dt * (this.holding ? (0.255 - 0.19 * this.run) * this.gear.speed : -0.075 * this.run)
          );
          force = this.tension + 0.12 * pulse(a2 - 0.21, 0.085) + 0.065 * sin8(a2 * 18) * this.run;
          if (this.strain > 0.34 * this.gear.limit)
            this.fail("\u9C7C\u7EBF\u65AD\u4E86\uFF0C\u51B2\u523A\u65F6\u677E\u624B");
          else if (this.slack > 3.6) this.fail("\u9C7C\u7EBF\u592A\u677E\uFF0C\u9C7C\u8131\u94A9\u4E86");
          else if (this.progress >= 1) {
            this.previous = void 0;
            this.change("landed");
            this.owner = null;
          }
          break;
        }
        case "landed":
          force = 0.29 + 0.07 * sin8(a2 * 7) * exp2(-a2);
          break;
      }
      if (this.phase === "landed" || this.phase === "lost") {
        this.run *= exp2(-dt * 4);
        this.tension *= exp2(-dt * 5);
      }
      this.swim += dt * (1 + this.run * 2 + (this.phase === "fight" ? 1 : 0));
      this.velocity += dt * (390 * (force - this.flex) - 24 * this.velocity);
      this.flex += this.velocity * dt;
    }
  };

  // src/fishing/cardArt.ts
  var { sin: sin9, cos: cos8, PI: PI2 } = Math;
  var sea = new Image();
  sea.src = "assets/panorama.png";
  var hues = ["#bde6f1", "#56ffcd", "#59cfff", "#e2a1ff", "#ffcd54"];
  var enamel = ["#154566", "#075259", "#103f87", "#48247a", "#52294a"];
  var gold = "#ffcc65";
  var navy = "#092346";
  function spark(c2, x, y, r2, color) {
    x = Math.round(x);
    y = Math.round(y);
    r2 = Math.round(r2);
    if (r2 < 1) return;
    box(c2, x - 1, y - r2, 2, 2 * r2, color);
    box(c2, x - r2 * 0.7, y - 1, r2 * 1.4, 2, color);
    if (r2 > 4) box(c2, x - 2, y - 2, 4, 4, cream);
  }
  function jewel(c2, x, y, r2, col) {
    shape(c2, col, [x, y - r2, x + r2, y, x, y + r2, x - r2, y], 1.5);
    shape(c2, "#ffffff97", [x - r2 + 1, y, x, y - r2 + 1, x, y]);
    shape(c2, "#0e194556", [x, y, x + r2 - 1, y, x, y + r2 - 1]);
    box(c2, x - 1, y - 2, 2, 2, cream);
  }
  function frame(c2, x, y, w, h, col, fill) {
    for (const [i, s] of [ink, "#ac6939", cream, col, ink, fill].entries()) {
      const d2 = [0, 2, 4, 5, 7, 9][i];
      step(c2, x + d2, y + d2, w - 2 * d2, h - 2 * d2, s, Math.max(2, 11 - d2));
    }
    for (const u of [-1, 1])
      for (const v of [-1, 1]) {
        c2.save();
        c2.translate(u === 1 ? x : x + w, v === 1 ? y : y + h);
        c2.scale(u, v);
        line(c2, gold, 2, 5, 37, 15, 27, 15, 15, 27, 15, 37, 5);
        jewel(c2, 14, 14, 7, col);
        box(c2, 5, 35, 3, 15, cream);
        box(c2, 35, 5, 15, 3, cream);
        c2.restore();
      }
  }
  function reverse(c2, t) {
    frame(c2, 52, 100, 301, 452, gold, "#0e4163");
    c2.save();
    c2.translate(202, 322);
    for (let j = -8; j <= 8; j++)
      for (let i = -5; i <= 5; i++) {
        const x = i * 24 + j % 2 * 12, y = j * 24;
        if (Math.abs(x) > 128) continue;
        line(
          c2,
          "#1b5770",
          1,
          x - 11,
          y,
          x,
          y - 10,
          x + 11,
          y,
          x,
          y + 10,
          x - 11,
          y
        );
        disk(c2, x, y, 1, "#25849a");
      }
    for (const r2 of [110, 103, 87, 82]) {
      c2.beginPath();
      c2.arc(0, 0, r2, 0, PI2 * 2);
      c2.strokeStyle = r2 % 2 ? gold : "#63d4ce";
      c2.lineWidth = 2;
      c2.stroke();
    }
    for (let i = 0; i < 32; i++) {
      const a2 = i * PI2 / 16 + t * 0.39;
      jewel(
        c2,
        95 * cos8(a2),
        95 * sin9(a2),
        i % 4 === 0 ? 8 : 3,
        i % 4 === 0 ? gold : "#53e2ed"
      );
    }
    halo(c2, 0, 0, 88, "#3fe7eeab");
    for (let i = -5; i <= 5; i++) {
      c2.save();
      c2.translate(0, 36);
      c2.rotate(i * 0.2);
      step(c2, -10, -94 + Math.abs(i) * 4, 20, 93 - Math.abs(i) * 4, "#9d5a36", 6);
      step(c2, -8, -93 + Math.abs(i) * 4, 16, 91 - Math.abs(i) * 4, gold, 5);
      box(c2, -6, -86 + Math.abs(i) * 4, 4, 53, cream);
      c2.restore();
    }
    disk(c2, 0, 4, 24, navy);
    disk(c2, 0, 4, 21, "#51bcd1");
    disk(c2, 0, 0, 17, "#ccfff5");
    disk(c2, -6, -6, 6, "white");
    spark(c2, 12, -11, 8, cream);
    for (const v of [-1, 1]) {
      jewel(c2, 0, 149 * v, 12, gold);
      for (const u of [-1, 1]) line(c2, gold, 2, u * 16, 149 * v, u * 72, 149 * v);
    }
    c2.restore();
  }
  function portrait(c2, f, id, t, x, y, size) {
    f.k = id;
    f.pitch = 0.045 * sin9(t * 1.87);
    f.effort = 0.38;
    sampleSwim(f, t, 1, 2);
    paintFish(c2, f, x, y, size);
  }
  function face(c2, p, f, t, a2, record, first) {
    const rank = quality(p.score), col = hues[rank], rare2 = p.id >= total, k = baseId(p.id), e = entries[k];
    const bloom = rare2 ? ease((a2 - 0.33) / 0.38) : 1;
    frame(c2, 52, 100, 301, 452, col, enamel[rank]);
    if (rank >= 2) {
      c2.save();
      c2.beginPath();
      c2.rect(62, 110, 281, 432);
      c2.clip();
      const glaze = c2.createLinearGradient(64, 540, 340, 114);
      glaze.addColorStop(0, "#080f37cc");
      glaze.addColorStop(0.36, col + "33");
      glaze.addColorStop(0.59, "#050d37aa");
      glaze.addColorStop(1, col + "4f");
      c2.fillStyle = glaze;
      c2.fillRect(62, 110, 281, 432);
      for (let i = 0; i < 13; i++) {
        const x = 62 + i * 23;
        shape(c2, i % 2 ? "#ffffff0b" : "#0008321c", [
          x,
          110,
          x + 23,
          110,
          x + 11,
          151
        ]);
        shape(c2, i % 2 ? "#ffffff0b" : "#0008321c", [
          x,
          350,
          x + 23,
          350,
          x + 11,
          396
        ]);
      }
      const u = t * 88 % 580 - 90;
      for (const j of [0, 15, 24])
        shape(c2, j ? "#fff6c129" : "#fff6c143", [
          u + j,
          110,
          u + j + 7,
          110,
          u + j - 95,
          542,
          u + j - 102,
          542
        ]);
      c2.restore();
      for (const v of [-1, 1]) {
        c2.save();
        c2.translate(202, 372);
        c2.scale(v, 1);
        for (let j = 0; j < 4; j++) {
          const x = 91 + 10 * j;
          line(c2, col, 1.4, x, -4, x + 4, 0, x, 4);
        }
        jewel(c2, 135, 0, 5, col);
        for (const y of [-152, -118, -82]) jewel(c2, 144, y, 4, col);
        const q = (t * 0.25 + (v === 1 ? 0.5 : 0)) % 1;
        spark(c2, 145, -251 + 405 * q, 7, cream);
        c2.restore();
      }
    }
    step(c2, 65, 152, 275, 197, ink, 4);
    c2.save();
    c2.beginPath();
    c2.rect(68, 155, 269, 191);
    c2.clip();
    if (p.zone) c2.drawImage(bed(p.zone), 0, 0, 405, 389, 68, 155, 269, 191);
    else if (sea.naturalWidth) c2.drawImage(sea, 68, 155, 269, 191);
    box(c2, 68, 155, 269, 191, "#00194345");
    halo(c2, 202, 247, 144, col + "87");
    for (let i = 0; i < 9; i++) {
      const x = 36 + 43 * i + 14 * sin9(i + t * 0.64);
      shape(c2, "#ddfff523", [x, 155, x + 7, 155, x - 22, 346, x - 48, 346]);
    }
    for (const s of [-1, 1]) {
      const x = 202 + s * 122;
      ornament(c2, 1, x, 357, 0.88, t);
      ornament(c2, p.zone === 2 ? 4 : 0, x - s * 15, 354, 0.64, t);
      ornament(c2, 2, x - s * 36, 360, 0.7, t);
    }
    for (let i = 0; i < 23; i++) {
      const x = 73 + i * 87 % 254 + 4 * sin9(i + t), y = 350 - (i * 31 + t * 18) % 202;
      c2.beginPath();
      c2.arc(x, y, 1 + i % 3, 0, 2 * PI2);
      c2.strokeStyle = "#cafaff9a";
      c2.lineWidth = 1;
      c2.stroke();
    }
    const draw2 = (id) => portrait(
      c2,
      f,
      id,
      t,
      212 + 7 * sin9(t * 1.4),
      245 + 6 * sin9(t * 2),
      k === 6 ? 3.08 : k === 8 ? 3.2 : k === 10 ? 3.35 : k === 4 ? 3.58 : 4.05
    );
    if (bloom < 1) draw2(k);
    if (bloom > 0) {
      c2.save();
      c2.beginPath();
      c2.rect(68, 155, 269 * bloom, 191);
      c2.clip();
      draw2(p.id);
      c2.restore();
    }
    if (rare2 && bloom > 0 && bloom < 1) {
      const x = 68 + bloom * 269;
      halo(c2, x, 241, 99, "#fff2a4e6");
      box(c2, x, 155, 3, 191, cream);
    }
    if (rare2 || p.species >= 350) {
      for (let i = 0; i < 14; i++)
        spark(
          c2,
          85 + i * 71 % 232,
          172 + i * 41 % 148,
          3 + 4 * sin9(t * 4 + i * 14),
          rare2 ? gold : cream
        );
    }
    c2.restore();
    for (let i = 0; i < rank + 1; i++)
      jewel(c2, 202 + 20 * (i - rank / 2), 155, 7, col);
    label(c2, ranks[rank], 202, 129, 20, col);
    for (let u of [-1, 1]) {
      line(c2, col, 1.5, 202 + u * 36, 128, 202 + u * 91, 128);
      jewel(c2, 202 + u * 98, 128, 5, gold);
    }
    if (p.species >= 350) {
      step(c2, 76, 165, 70, 22, navy);
      label(c2, "\u7A00\u6709\u9C7C\u79CD", 111, 177, 13, gold);
    }
    if (rare2 && bloom > 0.55) {
      step(c2, 247, 165, 82, 22, "#632166");
      label(c2, "\u7A00\u6709\u82B1\u8272", 288, 177, 14, "#fff1ac");
    }
    const name = (rare2 && bloom > 0.55 ? e.alt + " \xB7 " : "") + e.name;
    label(c2, name, 202, 372, 23, cream);
    step(c2, 71, 395, 263, 118, "#061d40", 5);
    const n = Math.round(ease((a2 - (rare2 ? 0.58 : 0.12)) / 0.84) * p.score);
    label(c2, "\u8BC4\u5206", 117, 424, 15, "#b2dbec");
    label(c2, String(n), 199, 423, 36, col);
    label(c2, "/ 1000", 279, 426, 16, cream);
    box(c2, 84, 448, 237, 5, "#274262");
    box(c2, 84, 448, 237 * n / 1e3, 5, col);
    [p.species, p.colour, p.form, p.skill].forEach((v, i) => {
      const x = 113 + 60 * i;
      label(c2, ["\u9C7C\u79CD", "\u82B1\u8272", "\u54C1\u76F8", "\u9493\u6280"][i], x, 471, 13, "#a5d1e7");
      label(c2, String(v), x, 494, 17, cream);
    });
    label(
      c2,
      first ? "\u56FE\u9274\u65B0\u6536\u5F55" : record ? "\u5237\u65B0\u6700\u9AD8\u5206" : "\u56FE\u9274\u5DF2\u6536\u5F55",
      202,
      527,
      14,
      cream
    );
    for (const u of [-1, 1]) spark(c2, 202 + u * 69, 527, 6, col);
  }

  // src/spotlight.ts
  var gold2 = "#ffd166";
  var aqua = "#71f6d6";
  var navy2 = "#0a2446";
  var models = kinds.map((k, i) => new Fish(i, 0, 0, 1));
  function stars(g2) {
    return g2.hall.rep.display.tanks.flatMap(
      (tank2, i) => tank2.fish.filter((v) => v.points).map((v) => ({ ...v, tank: i }))
    ).sort((a2, b2) => b2.points - a2.points || b2.score - a2.score);
  }
  function crest2(c2, x, y, t) {
    c2.save();
    c2.translate(x, y);
    shape(c2, gold2, [-8, -4, -4, -1, 0, -7, 4, -1, 8, -4, 6, 4, -6, 4], 1.4);
    box(c2, -6, 2, 12, 1, cream);
    box(c2, -5, 4, 10, 1, "#d66b25");
    box(c2, -1, -2, 3, 3, "#ed614d");
    spark(c2, 4, -4, 2 + 2 * Math.sin(t * 4), cream);
    c2.restore();
  }
  function placard(c2, value, t) {
    halo(c2, 0, -91, 44, "#ffca5546");
    step(c2, -34, -108, 68, 24, ink, 4);
    step(c2, -32, -106, 64, 19, gold2, 3);
    step(c2, -31, -105, 62, 17, "#70304c", 3);
    crest2(c2, -19, -96, t);
    label(c2, "+" + value, 9, -96, 13, cream);
    const x = 38 * Math.sin(t * 1.14);
    spark(c2, x, -84, 4, gold2);
  }
  function publicity(c2, g2) {
    for (const f of g2.hall.flashes) {
      const q = Math.min(1, f.age), x = f.x + (67 - f.x) * q * q, y = f.y + (29 - f.y) * q - 72 * q * (1 - q);
      c2.save();
      c2.globalAlpha = Math.min(1, f.age * 10, (1 - q) * 7);
      for (let i = 1; i <= 3; i++)
        spark(c2, x + 6 * Math.sin(i + q * 6), y + i * 7, 5 - i, gold2);
      if (f.gain) {
        step(c2, x - 16, y - 10, 36, 20, ink, 4);
        step(c2, x - 14, y - 8, 32, 16, "#9b3654", 3);
        label(c2, "+" + f.gain, x + 3, y, 13, cream);
      } else spark(c2, x, y, 7, cream);
      c2.restore();
    }
  }
  function showReport(c2, g2) {
    const h = g2.hall, r2 = h.rep, s = g2.save, t = g2.time;
    c2.save();
    box(c2, 0, 0, 405, 720, "#05142bc9");
    frame(c2, 13, 30, 379, 653, gold2, "#103559");
    label(c2, "\u6D77\u98CE\u6C34\u65CF\u9986", 202, 70, 23, cream);
    step(c2, 314, 53, 57, 33, navy2, 4);
    label(c2, "\u5173\u95ED", 343, 70, 14, aqua);
    step(c2, 31, 99, 343, 116, navy2, 5);
    crest2(c2, 55, 124, t);
    label(c2, "\u4EBA\u6C14", 87, 124, 16, cream);
    label(c2, "" + r2.value, 140, 122, 25, gold2);
    label(c2, "\u5BA2\u6D41\u901F\u5EA6 +" + r2.value + "%", 297, 124, 15, aqua);
    for (let i = 0; i < 25; i++) {
      const x = 47 + i * 12.5;
      box(c2, x, 147, 10, 11, "#254c6b");
      const w = Math.min(1, Math.max(0, (r2.value - i * 4) / 4)) * 10;
      box(c2, x, 147, w, 11, i < 15 ? "#29d8b6" : "#ffbb43");
      box(c2, x, 147, w, 3, cream);
    }
    label(
      c2,
      "\u5C55\u9C7C " + r2.display.appeal + "   +   \u62CD\u7167\u70ED\u5EA6 " + r2.buzz + "     \xB7     \u4E0A\u9650 100",
      202,
      185,
      14,
      cream
    );
    label(c2, "\u95E8\u7968 " + h.price + " \u91D1", 97, 241, 19, gold2);
    label(
      c2,
      "\u57FA\u7840 " + r2.base + " \u91D1  +  \u4EBA\u6C14 " + r2.premium + " \u91D1",
      263,
      241,
      14,
      cream
    );
    step(c2, 31, 266, 343, 61, navy2, 4);
    const watching = h.guests.filter(
      (v) => v.phase === "watch" || v.phase === "photo"
    ).length;
    [
      [watching, "\u56F4\u89C2\u4E2D"],
      [s.starPhotos, "\u660E\u661F\u7167"],
      [s.premium + " \u91D1", "\u7D2F\u8BA1\u95E8\u7968\u52A0\u6210"]
    ].forEach(([value, title], i) => {
      const x = [82, 186, 303][i];
      label(c2, String(value), x, 286, 17, i === 2 ? gold2 : aqua);
      label(c2, String(title), x, 310, 12, cream);
    });
    label(c2, "\u660E\u661F\u9C7C\u699C", 202, 354, 18, gold2);
    for (const d2 of [-1, 1]) {
      line(c2, "#67c1bf", 1, 202 + 55 * d2, 354, 202 + 133 * d2, 354);
      spark(c2, 202 + 134 * d2, 354, 5, gold2);
    }
    const top2 = stars(g2).slice(0, 3);
    for (const [i, v] of top2.entries()) {
      const y = 377 + i * 75;
      step(c2, 31, y, 343, 69, navy2, 5);
      step(c2, 34, y + 2, 337, 64, i ? "#17476b" : "#305077", 4);
      portrait(
        c2,
        models[v.id],
        v.id,
        t + i,
        79,
        y + 34,
        v.id % 12 === 6 ? 1.07 : 1.29
      );
      label(
        c2,
        kinds[v.id] + (v.score ? "  " + v.score + "\u5206" : ""),
        211,
        y + 21,
        14,
        cream
      );
      const reasons = [
        v.species ? "\u73CD\u7A00 +12" : "",
        v.colour ? "\u82B1\u8272 +16" : "",
        v.grade ? "\u8BC4\u5206 +" + v.grade : ""
      ].filter(Boolean);
      label(
        c2,
        reasons.join("  "),
        210,
        y + 47,
        reasons.length === 3 ? 11 : 12,
        aqua
      );
      label(c2, "+" + v.points, 337, y + 21, 17, gold2);
      label(c2, v.tank + 1 + " \u7F38 \u203A", 337, y + 47, 12, cream);
    }
    if (!top2.length) {
      halo(c2, 202, 416, 61, "#28cde876");
      portrait(c2, models[13], 13, t, 212, 412 + Math.sin(t * 1.7) * 4, 1.73);
      spark(c2, 152, 397, 6, gold2);
      spark(c2, 258, 421, 5, aqua);
    }
    if (top2.length < 3) {
      const y = [468, 503, 540][top2.length];
      label(c2, "\u5C55\u51FA\u7A00\u6709\u9C7C\u79CD\u3001\u7A00\u6709\u82B1\u8272\u6216 640 \u5206\u4EE5\u4E0A\u7684\u9C7C", 202, y + 8, 14, cream);
      label(
        c2,
        "\u7A00\u6709\u9C7C\u79CD +12  \xB7  \u7A00\u6709\u82B1\u8272 +16  \xB7  \u8BC4\u5206 +6 \u81F3 24",
        202,
        y + 33,
        13,
        aqua
      );
      if (top2.length < 2)
        label(
          c2,
          "\u4E09\u9879\u53EF\u53E0\u52A0\uFF0C\u6BCF 10 \u4EBA\u6C14\u52A0\u4EF7 1 \u91D1\uFF0C\u4E0D\u8DB3 10 \u6309 10 \u8BA1",
          202,
          y + 62,
          12,
          cream
        );
    }
    label(c2, "\u660E\u661F\u7167\u6BCF\u5F20 +2 \u70ED\u5EA6\uFF0C\u4E0A\u9650 15\uFF0C\u6BCF 8 \u79D2\u51CF 1", 202, 625, 13, cream);
    label(c2, "\u70B9\u51FB\u699C\u5355\u770B\u9C7C  \xB7  \u6682\u517B\u548C\u653E\u751F\u4E0D\u8BA1\u5165\u4EBA\u6C14", 202, 649, 12, aqua);
    c2.restore();
  }

  // src/fishing/foamSound.ts
  function foamSound(ctx3) {
    const rate = ctx3.sampleRate, buf2 = ctx3.createBuffer(2, rate, rate);
    let seed = 60519;
    const rng = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    for (let j = 0; j < 280; j++) {
      const t = rng() ** 1.74 * 0.81, hz = 235 + 2100 * rng() ** 2 + 730 * t;
      const start2 = Math.floor(rate * t), len = Math.floor(rate * (0.016 + 7 / hz + rng() * 0.035));
      const vol = (0.018 + 0.042 * rng()) * (1 - t) ** 1.52, pan = rng(), pitch = 0.12 + 0.31 * rng();
      const a2 = buf2.getChannelData(0), b2 = buf2.getChannelData(1);
      for (let i = 0; i < len; i++) {
        const u = i / len, phase = 2 * Math.PI * hz * i / rate * (1 + pitch * u);
        const sample = vol * Math.min(1, u * 30) * Math.exp(-5 * u) * (Math.sin(phase) + 0.24 * (rng() - 0.5));
        a2[start2 + i] += sample * (1 - pan);
        b2[start2 + i] += sample * pan;
      }
    }
    return buf2;
  }

  // src/fishing/synthesis.ts
  var Voices = class {
    constructor(ctx3) {
      this.ctx = ctx3;
      this.mix = ctx3.createGain();
      this.sea = ctx3.createGain();
      this.mix.gain.value = 1.23;
      this.sea.connect(this.mix);
      this.mix.connect(ctx3.destination);
      this.noise = ctx3.createBuffer(1, ctx3.sampleRate * 3, ctx3.sampleRate);
      const data2 = this.noise.getChannelData(0);
      let seed = 7211;
      for (let i = 0; i < data2.length; i++)
        data2[i] = 2 * (seed = seed * 16807 % 2147483647) / 2147483647 - 1;
    }
    ctx;
    mix;
    sea;
    noise;
    foam;
    get now() {
      return this.ctx.currentTime;
    }
    pan(out, x) {
      if (!this.ctx.createStereoPanner || !x) return out;
      const p = this.ctx.createStereoPanner();
      p.pan.value = x;
      p.connect(out);
      return p;
    }
    envelope(at, dur, attack, vol, pan, bus) {
      const env = this.ctx.createGain();
      env.gain.setValueAtTime(0, at);
      env.gain.linearRampToValueAtTime(vol, at + attack);
      env.gain.exponentialRampToValueAtTime(1e-5, at + dur);
      env.connect(this.pan(bus, pan));
      return env;
    }
    tone(hz, end, dur, vol, pan = 0, delay = 0, attack = 4e-3, type = "sine", out = this.mix) {
      const o = this.ctx.createOscillator(), at = this.now + delay;
      o.type = type;
      o.frequency.setValueAtTime(hz, at);
      o.frequency.exponentialRampToValueAtTime(end, at + dur);
      o.connect(this.envelope(at, dur, attack, vol, pan, out));
      o.start(at);
      o.stop(at + dur + 0.01);
    }
    hiss(hz, end, dur, vol, pan = 0, delay = 0, attack = 8e-3, q = 0.72, out = this.mix) {
      const s = this.ctx.createBufferSource(), filter = this.ctx.createBiquadFilter(), at = this.now + delay;
      s.buffer = this.noise;
      s.loop = true;
      filter.type = "bandpass";
      filter.Q.value = q;
      filter.frequency.setValueAtTime(hz, at);
      filter.frequency.exponentialRampToValueAtTime(end, at + dur);
      s.connect(filter).connect(this.envelope(at, dur, attack, vol, pan, out));
      s.start(at, at * 7.431 % 2.7);
      s.stop(at + dur);
    }
    bell(f, vol, pan, delay = 0, duration2 = 1.24, out = this.mix) {
      for (const [ratio, gain, tail] of [
        [1, 1, 1],
        [2.006, 0.28, 0.67],
        [3.98, 0.105, 0.31],
        [5.08, 0.046, 0.2]
      ]) {
        this.tone(
          f * ratio,
          f * ratio * 0.999,
          duration2 * tail * 1.39,
          vol * gain,
          pan,
          delay,
          7e-3,
          "sine",
          out
        );
      }
      this.tone(
        f * 1.002,
        f,
        duration2,
        vol * 0.24,
        -pan,
        0.134 + delay,
        0.03,
        "sine",
        out
      );
    }
    drop(hz, vol, delay = 0, pan = 0.32, out = this.mix) {
      this.tone(hz, hz * 2.55, 0.119, vol, pan, delay, 6e-3, "sine", out);
      this.hiss(2600, 1150, 0.085, vol * 0.8, pan, delay, 3e-3, 1, out);
    }
    bubbles(vol, pan, rate, bus = this.mix) {
      const source = this.ctx.createBufferSource(), level = this.ctx.createGain();
      source.buffer = this.foam ??= foamSound(this.ctx);
      source.playbackRate.value = rate;
      level.gain.value = vol;
      source.connect(level).connect(this.pan(bus, pan));
      source.start(this.now + 0.024);
    }
    splash(size, pan) {
      this.tone(
        193 / size,
        63 / size,
        0.34 * size,
        0.102,
        pan,
        0,
        8e-3,
        "triangle"
      );
      this.bubbles(1.15, pan, 1 / size);
      this.hiss(540, 144, 0.84 * size, 0.38, pan, 0, 0.026);
      this.hiss(3200, 860, 0.65 * size, 0.18, pan, 0.016, 0.04);
      this.hiss(780, 3100, 0.62 * size, 0.095, -pan, 0.07, 0.098);
      for (let i = 0; i < 12; i++)
        this.drop(
          (280 + i * 527 % 1093) / size,
          0.025 + 0.034 * (1 - i / 13),
          0.012 + 4e-3 * i * i * size,
          pan + 0.22 * Math.sin(i * 4)
        );
    }
  };

  // src/fishing/ambience.ts
  var { sin: sin10, cos: cos9 } = Math;
  var Ambience = class {
    constructor(v, zone) {
      this.v = v;
      this.zone = zone;
      const a2 = v.ctx;
      this.bus = a2.createGain();
      this.bus.gain.value = 0;
      this.bus.connect(v.sea);
      this.bus.gain.setTargetAtTime(1, v.now, 0.22);
      for (let i = 0; i < 4; i++) {
        const source = a2.createBufferSource(), filter = a2.createBiquadFilter(), gain = a2.createGain();
        source.buffer = v.noise;
        source.loop = true;
        source.playbackRate.value = 0.67 + 0.113 * i;
        filter.type = i < 2 ? "lowpass" : "bandpass";
        filter.Q.value = i === 3 ? 2 : 0.7;
        gain.gain.value = 0;
        source.connect(filter).connect(gain).connect(v.pan(this.bus, [-0.7, 0.7, -0.42, 0.44][i]));
        source.start(v.now, i * 0.71);
        this.beds.push({ source, gain, filter });
      }
    }
    v;
    zone;
    beds = [];
    bus;
    age = 0;
    nextCall = 1.8;
    nextLap = 0.42;
    count = 0;
    end() {
      this.bus.gain.setTargetAtTime(0, this.v.now, 0.07);
      for (const l of this.beds) l.source.stop(this.v.now + 0.4);
    }
    tick(dt) {
      this.age += dt;
      const t = this.age, z = this.zone, v = this.v, b2 = this.bus;
      this.beds.forEach(({ gain, filter }, i) => {
        const surf = 0.5 + 0.32 * sin10(t * (1.03 + 0.14 * i) + 2 * i) + 0.18 * cos9(t * 2.21 + i * 4);
        const f = [
          [260, 435, 1460, 3500],
          [175, 330, 820, 2260],
          [192, 290, 565, 1940]
        ][z][i];
        const level = [
          [0.109, 0.085, 0.044, 0.019],
          [0.118, 0.104, 0.042, 0.013],
          [0.065, 0.056, 0.031, 9e-3]
        ][z][i];
        gain.gain.setTargetAtTime(level * (0.31 + surf), v.now, 0.1);
        filter.frequency.setTargetAtTime(f * (0.78 + 0.52 * surf), v.now, 0.14);
      });
      if (t > this.nextLap) {
        this.nextLap = t + 1.58 + 0.46 * sin10(t * 7) + z * 0.4;
        const side = 0.7 * sin10(t * 2.5);
        v.bubbles(0.22, side, 0.72 + 0.14 * cos9(t), b2);
        v.hiss(720, 205, 0.82, 0.104, side, 0, 0.075, 0.67, b2);
        for (let j = 0; j < 4; j++)
          v.drop(235 + 97 * j + 67 * cos9(t + j), 0.015, 0.045 * j * j, side, b2);
      }
      if (t < this.nextCall) return;
      const p = 0.65 * cos9(t * 0.53), n = this.count++;
      this.nextCall = t + [7.3, 5.6, 3.4][z] + 1.2 * sin10(n * 23 + 2);
      if (!z) {
        for (const j of [0, 1]) {
          const hz = (918 + 43 * sin10(n)) * (1 - 0.12 * j);
          v.tone(
            hz,
            hz * 0.46,
            0.82,
            0.029 - j * 0.01,
            p,
            j * 0.54,
            0.125,
            "triangle",
            b2
          );
          v.tone(hz * 2, hz * 1.12, 0.54, 0.011, p, j * 0.54, 0.13, "sine", b2);
        }
      } else if (z === 1) {
        const f = n % 2 ? 392 : 330;
        v.bell(f, 0.038, p, 0, 2.2, b2);
        v.bell(f * 1.5, 0.015, p, 0.38, 1.6, b2);
        v.hiss(1400, 460, 1.8, 0.066, -p, 0.16, 0.32, 1.1, b2);
      } else {
        for (let j = 0; j < 6; j++) {
          const f = 3420 + 42 * cos9(n + j * 0.7);
          v.tone(f, f * 1.049, 0.095, 0.012, p, j * 0.071, 0.022, "sine", b2);
        }
        v.hiss(670, 1190, 2, 0.036, -p, 0.05, 0.53, 1.6, b2);
        if (n % 2 === 0) v.tone(524, 331, 1.12, 0.029, -p, 0.68, 0.18, "sine", b2);
      }
    }
  };

  // src/fishing/sound.ts
  var FishingSound = class {
    constructor(g2) {
      this.g = g2;
    }
    g;
    v;
    coast;
    active = false;
    line;
    tooth = 0;
    drag = 0;
    serial = 0;
    unlock() {
      if (!window.AudioContext) return;
      try {
        const a2 = this.g.audio ??= new AudioContext();
        if (a2.state === "suspended") void a2.resume().catch(() => {
        });
      } catch {
      }
    }
    toggle() {
      this.g.save.quiet = !this.g.save.quiet;
      this.g.persist();
      this.sync(0);
    }
    sync(dt) {
      const g2 = this.g, d2 = g2.fishing.duel, ctx3 = g2.audio;
      if (!ctx3) return;
      const on = g2.fishing.open && !g2.save.quiet && !document.hidden;
      if (on !== this.active) {
        this.active = on;
        if (on) {
          const v2 = this.v ??= new Voices(ctx3);
          v2.mix.gain.setTargetAtTime(1.23, v2.now, 0.016);
        } else {
          this.coast?.end();
          this.coast = void 0;
          this.line?.osc.stop(ctx3.currentTime + 0.06);
          this.line = void 0;
          this.v?.mix.gain.setTargetAtTime(0, ctx3.currentTime, 0.01);
          this.v = void 0;
        }
      }
      const v = this.v;
      if (!v) return;
      if (this.coast?.zone !== g2.zone) {
        this.coast?.end();
        this.coast = new Ambience(v, g2.zone);
      }
      this.coast.tick(dt);
      v.sea.gain.setTargetAtTime(
        g2.landing.prize ? 0.22 : d2.phase === "fight" ? 0.54 : 1,
        v.now,
        0.12
      );
      if (d2.phase !== "fight") {
        this.tooth = 0;
        this.drag = 0;
        if (this.line) {
          this.line.level.gain.setTargetAtTime(0, v.now, 0.024);
          this.line.osc.stop(v.now + 0.17);
          this.line = void 0;
        }
        return;
      }
      if (!this.line) {
        const osc = ctx3.createOscillator(), level = ctx3.createGain();
        osc.type = "triangle";
        level.gain.value = 0;
        osc.connect(level).connect(v.pan(v.mix, 0.18));
        osc.start(v.now);
        this.line = { osc, level };
      }
      const stress = sat((d2.tension - 0.35) * 1.35);
      this.line.osc.frequency.setTargetAtTime(
        230 + stress * 483 + Math.sin(d2.age * 39) * 11 + 14 * d2.gear.line,
        v.now,
        0.025
      );
      this.line.level.gain.setTargetAtTime(0.055 * stress * stress, v.now, 0.028);
      const tooth = Math.floor(d2.reel * 1.25);
      if (this.tooth !== tooth && d2.holding) {
        const pitch = 1 + 0.21 * d2.tension + 0.04 * Math.sin(tooth * 14);
        v.hiss(
          4200 * pitch,
          1120,
          0.046,
          0.052 + 0.02 * Math.sin(tooth * 16) + 0.027 * d2.tension,
          -0.15,
          0,
          1e-3,
          1.3
        );
        v.tone(
          890 * pitch,
          510,
          0.046,
          tooth % 4 ? 0.028 : 0.047,
          -0.15,
          0,
          1e-3,
          "triangle"
        );
        if (tooth % 3 === 0) v.tone(230, 178, 0.06, 0.035, -0.12, 6e-3, 2e-3);
      }
      this.tooth = tooth;
      this.drag -= dt;
      if (this.drag <= 0 && d2.run > 0.19) {
        this.drag = 0.11 - 0.062 * d2.run;
        v.hiss(
          d2.holding ? 1430 : 2790,
          740,
          0.151,
          0.048 + d2.run * 0.049,
          0.18,
          0,
          0.014,
          1.7
        );
        if (!d2.holding)
          v.tone(1530, 740, 0.047, 0.025, -0.16, 0, 3e-3, "triangle");
      }
    }
    play(c2) {
      const v = this.v;
      if (!v || !this.active) return;
      const l = this.g.landing, f = this.g.fishing.duel;
      switch (c2) {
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
          v.drop(430 + this.serial++ % 2 * 118, 0.113);
          v.tone(211, 145, 0.104, 0.086, 0.31);
          break;
        case "bite":
          v.splash(0.67, 0.35);
          v.bell(784, 0.123, 0.26, 0.032, 0.54);
          v.bell(1175, 0.102, 0.21, 0.12, 0.59);
          break;
        case "strike":
          v.hiss(3460, 391, 0.29, 0.25, -0.11);
          v.tone(384, 1140, 0.28, 0.098, 0.06, 0, 6e-3, "triangle");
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
          v.tone(1870, 123, 0.27, 0.11, 0.1, 0, 1e-3, "triangle");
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
            l.special ? 0.67 : 0.25
          );
          v.bell(392, 0.067, -0.18);
          if (l.special)
            for (let j = 0; j < 5; j++)
              v.bell(
                [294, 440, 587, 740, 880][j],
                0.064,
                -0.6 + j * 0.29,
                j * 0.135,
                0.91
              );
          break;
        case "turn": {
          const rich = l.special;
          v.hiss(3700, 460, 0.41, 0.13);
          v.tone(164, 77, 0.54, 0.159, 0, 0, 9e-3, "triangle");
          const chord = rich ? [196, 294, 392, 494, 587, 880] : [392, 494, 587];
          chord.forEach(
            (n, j) => v.bell(
              n,
              rich ? 0.079 : 0.07,
              Math.sin(j * 4) * 0.51,
              j * 0.058,
              rich ? 1.89 : 1.12
            )
          );
          break;
        }
        case "foil":
          [740, 880, 1175, 1480, 1760, 2349].forEach(
            (hz, i) => v.bell(hz, 0.06 - i * 4e-3, 0.6 - 0.21 * i, 0.071 * i, 1.21)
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
  };

  // src/fishing/feedback.ts
  var Feedback = class {
    constructor(g2) {
      this.g = g2;
    }
    g;
    sprays = [];
    wake = [];
    phase;
    age = -1;
    run = 0;
    held = false;
    trail = 0;
    seed = 0;
    lastCard = -1;
    clear() {
      this.sprays = [];
      this.wake = [];
      this.phase = void 0;
      this.age = this.lastCard = -1;
      this.run = this.trail = 0;
      this.held = false;
    }
    tick(dt) {
      const g2 = this.g, d2 = g2.fishing.duel, l = g2.landing;
      const changed = d2.phase !== this.phase, before = changed ? -1 : this.age;
      const at = (time) => before < time && d2.age >= time;
      const cue = (c2) => g2.sound.play(c2);
      let pose2;
      const sample = () => pose2 ??= g2.fishing.pose;
      const spray = (size, x = sample().p.floatX) => {
        this.sprays.push({
          x,
          y: sample().water,
          size,
          age: 0,
          seed: ++this.seed
        });
      };
      for (const p of this.sprays) p.age += dt;
      for (const p of this.wake) p.age += dt;
      while (this.sprays[0]?.age > 1.15) this.sprays.shift();
      while (this.wake[0]?.age > 0.65) this.wake.shift();
      switch (d2.phase) {
        case "cast":
          if (at(0)) cue("load");
          if (at(0.316)) cue("cast");
          if (at(1.05)) {
            spray(1);
            cue("splash");
          }
          break;
        case "nibble":
          if (at(0.89) || at(1.53)) {
            spray(0.32);
            cue("tap");
          }
          break;
        case "bite":
          if (changed) {
            spray(0.78);
            cue("bite");
          }
          break;
        case "fight": {
          if (changed) cue("strike");
          if (at(0.095)) spray(0.92);
          if (d2.run > 0.47 && this.run <= 0.47) {
            cue("surge");
            if (d2.progress > 0.57) spray(0.68, sample().fishX);
          }
          if (this.held && !d2.holding && d2.tension > 0.35) cue("slip");
          this.trail -= dt;
          if (this.trail <= 0) {
            this.trail = 0.052 - 0.029 * d2.run;
            const r2 = sample(), angle = r2.pitch + 0.17 * Math.sin(d2.swim * 6);
            this.wake.push({
              x: r2.fishX - 61 * Math.cos(angle),
              y: r2.fishY - 61 * Math.sin(angle),
              angle,
              power: d2.run,
              age: 0
            });
          }
          break;
        }
        case "lost":
          if (changed) cue(d2.reason.includes("\u65AD") ? "snap" : "miss");
          break;
        case "release":
          if (at(0.226)) {
            spray(1.15, sample().fishX);
            cue("release");
          }
          break;
        case "landed": {
          if (at(0.117) && d2.age < 0.4) {
            spray(1.28, sample().fishX);
            cue("land");
          }
          const crosses = (n) => this.lastCard < n && l.age >= n;
          if (l.age - this.lastCard < 0.12) {
            if (crosses(0.62)) cue("shell");
            if (crosses(l.flip)) cue("turn");
            if (l.rare && crosses(l.flip + 0.55)) cue("foil");
            if (crosses(l.done - 0.16)) cue("seal");
          }
          break;
        }
      }
      this.lastCard = d2.phase === "landed" ? l.age : -1;
      this.run = d2.run;
      this.phase = d2.phase;
      this.age = d2.age;
      this.held = d2.holding;
    }
  };

  // src/fishing/outfit.ts
  var Outfit = class {
    constructor(g2) {
      this.g = g2;
      g2.save.kit ??= freshKit();
    }
    g;
    screen = null;
    tab = 0;
    selected = 0;
    message = "";
    get kit() {
      return this.g.save.kit;
    }
    get available() {
      const d2 = this.g.fishing.duel;
      return d2.phase === "ready" || d2.phase === "lost" && d2.age > 0.85;
    }
    get report() {
      return {
        screen: this.screen,
        tab: this.tab,
        selected: this.selected,
        message: this.message,
        ...stats(this.kit)
      };
    }
    choose(z) {
      const g2 = this.g;
      this.kit.zone = g2.zone = z;
      g2.fishing.duel.zone = z;
      g2.fishing.duel.gear = stats(this.kit);
    }
    open(tab) {
      this.tab = tab;
      this.selected = this.kit.active[tab];
      this.message = "";
    }
    down(x, y) {
      if (!this.screen) {
        if (!this.available) return false;
        if (y >= 630 && y < 704 && (x < 110 || x > 296)) {
          this.screen = x < 110 ? "sea" : "gear";
          this.open(0);
          return true;
        }
        if (y <= 55 && x > 125 && x < 280) {
          this.screen = "sea";
          return true;
        }
        return false;
      }
      if (y < 90 || y > 626 && this.screen === "sea") {
        this.screen = null;
        return true;
      }
      const k = this.kit, g2 = this.g;
      if (this.screen === "sea") {
        const z = Math.floor((y - 105) / 173);
        if (x > 20 && x < 385 && seas[z] && y - 105 - z * 173 < 160) {
          this.choose(z);
          g2.fishing.duel.reset();
          g2.persist();
          g2.ping(515);
          this.screen = null;
        }
        return true;
      }
      if (y > 102 && y < 154 && x > 24 && x < 381) {
        this.open(Math.floor((x - 24) / 119));
        return true;
      }
      if (y >= 165 && y < 465 && x > 30 && x < 375) {
        this.selected = Math.floor((y - 165) / 100);
        this.message = "";
        return true;
      }
      if (y >= 598 && y <= 667 && x > 29 && x < 377) {
        const tab = this.tab, i = this.selected, lv = k.levels[tab][i];
        if (x < 166) {
          if (lv) {
            k.active[tab] = i;
            this.message = "\u88C5\u5907\u5DF2\u751F\u6548";
          } else this.message = "\u8BF7\u5148\u89E3\u9501\u8FD9\u6B3E\u88C5\u5907";
        } else if (x > 177 && lv < 5) {
          const cost = price(lv);
          if (g2.save.coins < cost) {
            this.message = "\u8FD8\u5DEE " + (cost - g2.save.coins) + " \u91D1\u5E01 \xB7 \u53EF\u901A\u8FC7\u552E\u7968\u83B7\u5F97";
            return true;
          }
          g2.save.coins -= cost;
          k.levels[tab][i]++;
          k.active[tab] = i;
          this.message = lv ? "\u5347\u7EA7\u6210\u529F \xB7 \u5DF2\u88C5\u5907" : "\u89E3\u9501\u6210\u529F \xB7 \u5DF2\u88C5\u5907";
        } else return true;
        this.choose(g2.zone);
        g2.persist();
        g2.ping(650);
      }
      return true;
    }
  };

  // src/fishing/landing.ts
  var Landing = class {
    constructor(g2) {
      this.g = g2;
    }
    g;
    age = 0;
    page = 0;
    tank = -1;
    screen = "card";
    fish;
    first = false;
    record = false;
    get prize() {
      return this.g.save.pending;
    }
    get rare() {
      return (this.prize?.id ?? 0) >= total;
    }
    get special() {
      return this.rare || (this.prize?.species ?? 0) >= 350;
    }
    get flip() {
      return this.special ? 1.68 : 1.25;
    }
    get done() {
      return this.flip + (this.rare ? 1.58 : 1.12);
    }
    get ready() {
      return this.age >= this.done;
    }
    start(p) {
      const s = this.g.save;
      this.age = 0;
      this.page = 0;
      this.tank = -1;
      this.screen = "card";
      this.fish = new Fish(p.id, 0, 0, 1);
      this.fish.size = 1;
      this.first = !s.stock[p.id] && !s.best?.[p.id];
      this.record = p.score > (s.best?.[p.id]?.score ?? 0);
      s.pending = p;
      s.best ??= kinds.map(() => null);
      if (this.record) s.best[p.id] = p;
      this.g.persist();
    }
    resume() {
      if (!this.prize) return;
      this.g.goFishing(this.prize.zone ?? 0);
      this.g.fishing.duel.change("landed");
      this.g.fishing.duel.age = 1;
      this.g.fishing.duel.progress = 1;
      this.start(this.prize);
    }
    tick(dt) {
      const d2 = this.g.fishing.duel;
      if (d2.phase !== "landed") return;
      if (!this.prize) this.start(draw(d2));
      this.age += dt;
    }
    get report() {
      const p = this.prize;
      if (!p) return null;
      return {
        screen: this.screen,
        age: this.age,
        ready: this.ready,
        page: this.page,
        tank: this.tank,
        ...this.age >= this.flip ? {
          ...p,
          name: kinds[p.id],
          rank: ranks[quality(p.score)],
          first: this.first,
          record: this.record
        } : {}
      };
    }
    back() {
      if (this.screen === "swap") this.screen = "tanks";
      else this.screen = "card";
    }
    down(x, y, view) {
      const p = this.prize;
      if (!p) return;
      if (!this.ready) {
        if (this.age > 0.72) this.age = this.done;
        return;
      }
      const g2 = this.g;
      if (this.screen === "card") {
        if (y >= 597 && y <= 663) {
          if (x >= 29 && x <= 148) this.screen = "confirm";
          if (x >= 157 && x <= 376) this.screen = "tanks";
        }
        return;
      }
      if (y >= 606 && y <= 672 && x >= 35 && x <= 151) {
        this.back();
        return;
      }
      if (this.screen === "confirm") {
        if (y >= 606 && y <= 672 && x >= 166 && x <= 370) {
          delete g2.save.pending;
          this.fish = void 0;
          g2.persist();
          g2.fishing.duel.released = p.id;
          g2.fishing.duel.change("release");
          g2.fishing.hud = true;
        }
        return;
      }
      if (this.screen === "tanks") {
        if (y >= 606 && y <= 672 && x >= 166 && x <= 370)
          return this.keep(-1, -1, view);
        if (y >= 540 && y <= 592) {
          this.page = Math.min(
            Math.floor((g2.hall.tanks.length - 1) / 5),
            Math.max(0, this.page + (x < 146 ? -1 : x > 258 ? 1 : 0))
          );
          return;
        }
      }
      const j = Math.floor((y - 193) / 67);
      if (j < 0 || j >= 5 || x < 36 || x > 369 || y - 193 - 67 * j > 58) return;
      if (this.screen === "swap") {
        if (j < g2.exhibits.list[this.tank].residents.length)
          this.keep(this.tank, j, view);
        return;
      }
      const i = this.page * 5 + j;
      if (!g2.hall.tanks[i]) return;
      this.tank = i;
      if (g2.exhibits.list[i].residents.length >= g2.hall.tanks[i].level + 2)
        this.screen = "swap";
      else this.keep(i, -1, view);
    }
    keep(i, j, view) {
      const g2 = this.g, p = this.prize;
      if (!p) return;
      if (i >= 0 && !g2.exhibits.receive(i, p.id, j, p.score)) return;
      if (i < 0) g2.exhibits.storeScore(p.id, p.score);
      g2.save.stock[p.id]++;
      delete g2.save.pending;
      this.fish = void 0;
      g2.persist();
      g2.fishing.open = false;
      g2.ping(784);
      if (i >= 0) view(i);
      else g2.note(kinds[p.id] + " \u5DF2\u8FDB\u5165\u6682\u517B\u7BB1");
    }
  };

  // src/fishing/rod.ts
  var { sin: sin11, cos: cos10 } = Math;
  function rodPose(t, roll, d2) {
    const a2 = d2.age, cast = d2.phase === "cast", wind = cast ? ease(a2 / 0.31) * (1 - ease((a2 - 0.31) / 0.31)) : 0;
    const strike = d2.pull * (0.65 + 0.35 * pulse(a2 - 0.21, 0.13));
    const lift = wind * 1.2 + strike * 0.63 + (d2.phase === "ready" ? 0.22 : 0) + (d2.phase === "landed" ? 0.41 + 0.3 * ease(a2 / 0.55) : d2.phase === "release" ? 0.71 - 0.49 * ease(a2 / 0.48) : 0) + (d2.phase === "cast" ? 0.22 * (1 - ease(a2 / 0.25)) : 0) + (d2.phase === "lost" ? 0.22 * ease(a2 / 0.5) + (d2.previous?.phase === "fight" ? 0.41 : 0) * (1 - ease(a2 / 0.29)) : 0);
    const snap = cast ? pulse(a2 - 0.64, 0.21) : 0;
    const hand = sin11(t * 2.23) * 0.48 + 1.26 * sin11(t * 1.48 + 0.4);
    const ax = 40, ay = -52 + hand - lift * 12 + snap * 5 + d2.flex * 3;
    const lean = -0.17 * lift + 0.09 * snap - 0.06 * d2.flex;
    const angle = -0.86 - lift * 0.77 + snap * 0.34 - roll * 0.55 + hand * 0.011;
    const bend = 0.61 + [1.29, 1.44, 1.1][d2.gear.rod] * d2.flex + 0.024 * sin11(t * 2.5) - wind * 0.26;
    const points = [[ax, ay]];
    for (let i = 0; i < 32; i++) {
      const u = (i + 0.5) / 32;
      const r2 = angle + bend * (0.27 * u + 0.73 * u ** 1.55);
      points.push([points[i][0] + 4.58 * cos10(r2), points[i][1] + 4.58 * sin11(r2)]);
    }
    const [x, y] = points[32];
    return {
      ax,
      ay,
      angle,
      lean,
      points,
      x,
      y: y + 2,
      rod: d2.gear.rod,
      reel: d2.reel
    };
  }

  // src/fishing/rig.ts
  var { sin: sin12, cos: cos11, PI: PI3 } = Math;
  var mix2 = (a2, b2, q) => a2 + (b2 - a2) * q;
  function rig(p, t, d2) {
    const original = { ...p };
    const rod = rodPose(t, p.roll, d2);
    const x = p.x + cos11(p.roll) * rod.x - sin12(p.roll) * rod.y, y = p.y + sin12(p.roll) * rod.x + cos11(p.roll) * rod.y;
    const s = d2.phase, a2 = d2.age, water2 = p.floatY;
    const air = s === "ready" || s === "cast" && a2 < 1.05;
    let dip = d2.peck * 8, fish = 0, pitch = -0.18, offset = 0;
    if (s === "nibble") {
      fish = ease(a2 / 0.4);
      offset = 135 * (1 - ease(a2 / 0.96)) + 19 * pulse(a2 - 1.3, 0.19) + 14 * pulse(a2 - 1.92, 0.18) + 5 * (1 - d2.peck);
    }
    if (s === "bite" || s === "fight" || s === "landed") {
      const bite = s === "bite" ? ease(a2 / 0.23) : s === "fight" ? ease(((d2.previous?.age ?? 0) + a2) / 0.23) : 1;
      dip = 31 * bite + 3 * sin12(t * 8) * bite;
      fish = 1;
      pitch += bite * (0.35 + 0.17 * sin12(t * 9));
      p.floatX += bite * 8;
      p.baitX += bite * 14;
      p.baitY += bite * 14;
    }
    p.floatY += dip;
    p.baitY += dip * 0.46;
    p.baitX += dip * 0.12;
    p.angle += dip * 0.014;
    if (s === "fight" || s === "landed") {
      const q = s === "landed" ? 1 : d2.pull, k = ease(d2.progress);
      const kick = s === "landed" ? Math.exp(-a2 * 3) : 1;
      p.baitX = mix2(
        p.baitX,
        251 + (1 - k) * (49 + 43 * d2.run + 32 * sin12(3 * t)) + kick * 4 * sin12(t * 14),
        q
      );
      p.baitY = mix2(
        p.baitY,
        284 + (1 - k) * (117 + 47 * d2.run + 17 * sin12(t * 4)) + kick * (4 + 3 * d2.run) * cos11(t * 12),
        q
      );
      pitch = mix2(
        pitch,
        -1.24 + (0.65 * sin12(t * 4.4) + (0.17 + 0.19 * d2.run) * sin12(t * 18)) * kick + 0.13 * sin12(t * 3),
        q
      );
      if (s === "landed") {
        p.baitY -= 68 * ease(a2 / 0.53);
        p.baitX += 6 * sin12(a2 * 4) * ease(a2 / 0.5);
        pitch -= 0.23 * ease(a2 / 0.4);
      }
      const slack = s === "landed" ? 0 : 1 - sat(d2.tension * 1.8);
      p.floatX = mix2(p.floatX, mix2(x, p.baitX, 0.44) + slack * 5, q);
      p.floatY = mix2(p.floatY, mix2(y, p.baitY, 0.44) + slack * 11, q);
      p.angle = mix2(p.angle, Math.atan2(x - p.baitX, p.baitY - y), q);
    }
    const readyX = x + 6 * sin12(t * 2), readyY = y + 39;
    if (s === "cast" || s === "ready" || s === "lost" || s === "release") {
      const f = s === "cast" ? sat((a2 - 0.46) / 0.59) : s === "lost" ? 1 - ease(a2 / 0.65) : 0;
      const arc = s === "cast" ? sin12(PI3 * f) : 0;
      const sink = s === "cast" ? ease((a2 - 0.99) / 0.69) : f;
      const launch = ease(f / 0.19) * (1 - f);
      p.floatX = mix2(readyX, p.floatX, f) + arc * 16 - 18 * launch;
      p.floatY = mix2(readyY, p.floatY, f) - arc * 90 + 6 * pulse((s === "cast" ? a2 : 0) - 1.1, 0.06);
      p.angle += arc * 1.15;
      p.baitX = mix2(p.floatX + 4 * sin12(t * 2 - 0.45) - arc * 28, p.baitX, sink);
      p.baitY = mix2(p.floatY + 32 - arc * 19, p.baitY, sink);
    }
    if (s === "lost" && d2.previous && a2 < 0.66) {
      const prev = rig({ ...original }, t, d2.previous), q = ease(a2 / 0.65);
      for (const key2 of ["floatX", "floatY", "baitX", "baitY", "angle"])
        p[key2] = mix2(prev.p[key2], p[key2], q);
      fish = prev.fish * (1 - q);
      pitch = mix2(prev.pitch, 0.69, q);
      offset = prev.offset;
      return {
        p,
        rod,
        x,
        y,
        water: water2,
        air,
        fish,
        pitch,
        offset,
        fishX: prev.p.baitX + 92 * q,
        fishY: prev.p.baitY + 63 * q
      };
    }
    if (s === "release") {
      const drop = ease(a2 / 0.44), swim2 = ease((a2 - 0.32) / 0.63);
      fish = 1 - swim2;
      pitch = -1.47 + 2 * drop;
      const fishX = 251 + 6 * sin12((d2.progress + a2) * 4) + swim2 * 126, fishY = 216 + drop * 99 + 65 * swim2;
      const q = ease(a2 / 0.51);
      p.baitX = mix2(fishX, p.baitX, q);
      p.baitY = mix2(fishY, p.baitY, q);
      p.floatX = mix2(mix2(x, fishX, 0.44), p.floatX, q);
      p.floatY = mix2(mix2(y, fishY, 0.44), p.floatY, q);
      return {
        p,
        rod,
        x,
        y,
        water: water2,
        air: true,
        fish,
        pitch,
        offset,
        fishX,
        fishY
      };
    }
    return {
      p,
      rod,
      x,
      y,
      water: water2,
      air,
      fish,
      pitch,
      offset,
      fishX: p.baitX,
      fishY: p.baitY
    };
  }

  // src/fishing/tide.ts
  var { sin: sin13, cos: cos12, atan2 } = Math;
  var surface = 270;
  function wave(x, t) {
    return surface + 4.8 * sin13(0.021 * x - t * 1.34) + 2.6 * sin13(0.039 * x + t * 1.91 + 0.7) + 1.18 * cos12(0.094 * x - t * 2.73) + 0.54 * sin13(0.183 * x + t * 4.1);
  }
  function tide(t) {
    const x = 133 + 4.4 * sin13(t * 0.65) + 1.5 * sin13(t * 1.63);
    const sample = (dx) => wave(x + dx, t - 0.19);
    const y = 0.18 * (sample(-68) + sample(68)) + 0.22 * (sample(-34) + sample(34)) + 0.2 * sample(0) - 0.7;
    const roll = atan2(
      sample(58) - sample(-58) + 0.37 * (sample(38) - sample(-38)),
      152
    );
    const floatX = 316 + 5 * sin13(t * 0.89 + 1) + 2.4 * cos12(t * 1.76);
    const floatY = wave(floatX, t - 0.045);
    const angle = 0.16 * cos12(t * 2.3) + 0.1 * sin13(t * 1.72);
    const baitX = floatX + 5 * sin13(t * 1.37 - 0.9) + 3 * sin13(t * 0.74);
    const baitY = 407 + 2.9 * sin13(t * 1.42 - 0.65) + 0.26 * (floatY - surface);
    return { x, y, roll, floatX, floatY, angle, baitX, baitY };
  }
  var Fishing = class {
    duel = new Duel();
    tick(dt) {
      this.time += dt;
      this.duel.tick(dt);
    }
    open = false;
    fromBook = false;
    time = 0;
    hud = true;
    enter(book = false) {
      this.duel = new Duel();
      this.open = true;
      this.fromBook = book;
      this.time = 0;
      this.hud = true;
    }
    get pose() {
      return rig(tide(this.time), this.time, this.duel);
    }
    get report() {
      return this.open ? {
        location: seas[this.duel.zone],
        hud: this.hud,
        pose: this.pose.p,
        phase: this.duel.phase,
        age: this.duel.age,
        tension: this.duel.tension,
        progress: this.duel.progress,
        holding: this.duel.holding,
        reason: this.duel.reason,
        tip: [this.pose.x, this.pose.y],
        flex: this.duel.flex
      } : null;
    }
  };

  // src/patrol.ts
  var { sin: sin14, cos: cos13 } = Math;
  function whalePose(t) {
    const p = t * 0.255 - 0.46;
    return {
      x: 202 - 79 * sin14(p),
      phase: p,
      depth: cos13(p),
      lift: sin14(t * 0.64) * 5 + sin14(p * 2) * 5
    };
  }

  // src/feeding.ts
  var { abs: abs8, sin: sin15, cos: cos14, hypot: hypot3, exp: exp3, random: random2, min, max: max2 } = Math;
  var newChase = () => ({
    target: null,
    bites: 0,
    rest: 0,
    pause: 0,
    dir: 1
  });
  function formation(t, id, j) {
    const a2 = t * (0.35 + id * 0.055) + id * 2.55 - j * 0.054, phase = j * 8.9;
    const x = 405 * (0.5 + 0.36 * sin15(a2)) + cos14(phase) * 22;
    let y = [0.32, 0.68, 0.55][id] * 720 + sin15(a2 * 2 + id) * 52.56 + sin15(phase) * 36 + sin15(t * 2 + phase) * 2;
    if (id === 2) y += clamp((140 - abs8(x - whalePose(t).x)) / 86, 0, 1) * 51;
    const face2 = Math.tanh(cos14(a2) * 5);
    return { x, y, face: face2, pitch: 0.22 * cos14(a2 * 2 + id) * face2 };
  }
  var Feeding = class {
    constructor(main = false) {
      this.main = main;
    }
    main;
    food = [];
    effects = [];
    scouts = [];
    states = /* @__PURE__ */ new WeakMap();
    eaten = 0;
    cooldown = 0;
    last = -10;
    message = "";
    state(f) {
      let s = this.states.get(f);
      if (!s) {
        s = newChase();
        this.states.set(f, s);
      }
      return s;
    }
    sprinkle(x, time, fish) {
      if (this.cooldown > 0) return false;
      this.cooldown = 0.38;
      this.last = time;
      this.message = "";
      const count = this.main ? 12 : Math.min(10, 2 + fish.length * 2);
      if (!this.main && !fish.length) {
        this.message = "\u7A7A\u7F38 \xB7 \u5148\u653E\u5165\u5C0F\u9C7C";
        return false;
      }
      if (!this.main && fish.every((f) => this.state(f).rest > 0)) {
        this.message = "\u5C0F\u9C7C\u5403\u9971\u5566\uFF0C\u4F11\u606F\u4E00\u4F1A\u513F";
        return false;
      }
      if (this.food.length >= count * 2) {
        this.message = "\u7B49\u5C0F\u9C7C\u5403\u5B8C\u518D\u6492\u5427";
        return false;
      }
      if (this.main) {
        const candidates = [];
        for (let id = 0; id < 3; id++)
          for (let j = 0; j < (id === 1 ? 19 : 14); j++) {
            if (this.scouts.some((s) => s.id === id && s.j === j)) continue;
            const p = formation(time, id, j), q = formation(time + 0.01, id, j);
            candidates.push({
              ...p,
              id,
              j,
              vx: (q.x - p.x) * 100,
              vy: (q.y - p.y) * 100,
              returning: 0
            });
          }
        candidates.sort(
          (a2, b2) => hypot3(a2.x - x, a2.y - 80) - hypot3(b2.x - x, b2.y - 80)
        );
        for (const f of this.scouts) {
          const u = min(1, f.returning / 4), mix3 = u * u * (3 - 2 * u), home = formation(time, f.id, f.j);
          for (const key2 of ["x", "y", "face", "pitch"])
            f[key2] += (home[key2] - f[key2]) * mix3;
          f.returning = 0;
        }
        this.scouts.push(...candidates.slice(0, max2(0, 16 - this.scouts.length)));
      }
      const dropX = clamp(x, this.main ? 16 : 54, this.main ? 389 : 351);
      this.effects.push({ x: dropX, y: 82, kind: "surface", age: 0 });
      for (let i = 0; i < count; i++) {
        const spread = (i + random2()) / count - 0.5;
        this.food.push({
          x: dropX + spread * 41,
          y: 77,
          vx: spread * 162 + (dropX < 70 ? 70 : dropX > 335 ? -70 : 0),
          speed: 24 + random2() * 18,
          age: -random2() * 0.25,
          seed: random2() * 6.28
        });
      }
      return true;
    }
    bite(s, p, x, fish) {
      this.food.splice(this.food.indexOf(p), 1);
      this.eaten++;
      s.target = null;
      s.bites++;
      s.pause = 0.58 + random2() * 0.35;
      s.dir = x < 70 ? 1 : x > 335 ? -1 : x > p.x ? 1 : -1;
      this.effects.push({ x: p.x, y: p.y, kind: "bite", fish, age: 0 });
      if (s.bites >= 2) {
        s.rest = 16 + random2() * 6;
        s.bites = 0;
        this.effects.push({ x: p.x, y: p.y, kind: "full", age: 0 });
      }
    }
    steer(f, group, dt, ratio) {
      const s = this.state(f), small = !this.main;
      s.rest = max2(0, s.rest - dt);
      s.pause = max2(0, s.pause - dt);
      const px = (v2) => small ? 28.35 + 0.86 * v2.x : v2.x, py = (v2) => small ? 122.4 + (v2.y - 135) * 1.735 : v2.y;
      const x = px(f), y = py(f);
      if (s.pause > 0.52) return { x: f.vx * 0.32, y: f.vy * 0.22 };
      if (s.pause > 0)
        return { x: s.dir * (small ? 64 : 85), y: small ? 49 : 90 };
      if (s.rest > 0 || !this.food.length) {
        s.target = null;
        return;
      }
      if (!s.target || !this.food.includes(s.target)) {
        s.target = null;
        let best = Infinity;
        for (const p2 of this.food) {
          if (p2.age < 0.15 || p2.y > (small ? 448 : 545)) continue;
          let d2 = hypot3((x - p2.x) * ratio, y - p2.y);
          for (const o of group)
            if (this.states.get(o)?.target === p2) d2 += small ? 42 : 15;
          if (d2 < best) {
            s.target = p2;
            best = d2;
          }
        }
      }
      const p = s.target;
      if (!p) return;
      if (p.y > (small ? 450 : 550)) {
        s.target = null;
        return;
      }
      const dx = (p.x - x) * ratio, dy = p.y - y, dist = hypot3(dx, dy) || 1e-3;
      const radius = small ? min(1.48, ratio * 1.04) * 28 * f.size : 7;
      const threshold = small ? 10 : 5;
      const toward = dx * f.face;
      if (dist < radius + threshold && (toward >= -3 || dist < threshold) && dy < radius * 0.8 + threshold) {
        this.bite(s, p, x, f);
        return { x: s.dir * 20, y: 16 };
      }
      const speed = small ? 129 + entries[baseId(f.k)].speed : 151;
      const v = min(speed, 45 + dist * 1.5);
      let vx = dx / dist * v, vy = dy / dist * v + p.speed * 0.67;
      for (const b2 of group) {
        if (b2 === f) continue;
        const u = (x - px(b2)) * ratio, h = y - py(b2), r2 = hypot3(u, h) || 1, space = small ? 51 : 16;
        if (r2 < space) {
          const push = (space - r2) * min(1, dist / 64) * (small ? 2.6 : 4);
          vx += u / r2 * push;
          vy += h / r2 * push;
        }
      }
      return { x: vx / ratio / (small ? 0.86 : 1), y: vy / (small ? 1.735 : 1) };
    }
    step(dt, t, group, ratio) {
      this.cooldown = max2(0, this.cooldown - dt);
      for (const p of this.food) {
        p.age += dt;
        if (p.age < 0) continue;
        p.vx *= exp3(-dt * 2.1);
        p.x = clamp(
          p.x + dt * (p.vx + 7 * sin15(p.age * 2 + p.seed) + 3 * cos14(t)),
          this.main ? 12 : 52,
          this.main ? 393 : 353
        );
        p.y += dt * (p.speed * (1 - exp3(-p.age * 3)) + 5 * sin15(p.seed + p.age * 3));
      }
      if (this.food.length)
        this.food = this.food.filter((p) => p.y < 565 && p.age < 17);
      if (this.effects.length)
        this.effects = this.effects.filter((e) => (e.age += dt) < 1.05);
      if (!this.main) {
        for (const f of group) {
          const prev = this.states.get(f);
          f.feeding = prev || this.food.length ? this.steer(f, group, dt, ratio) : void 0;
          f.chomp = prev && prev.pause > 0 ? min(1, prev.pause * 2) : 0;
        }
        return;
      }
      for (let f of this.scouts) {
        const steer = this.steer(f, this.scouts, dt, ratio);
        const home = formation(t, f.id, f.j);
        f.returning = steer ? 0 : f.returning + dt;
        const a2 = 1 - exp3(-dt * (steer ? 6 : 3));
        f.vx += ((steer?.x ?? clamp((home.x - f.x) * 2, -170, 170)) - f.vx) * a2;
        f.vy += ((steer?.y ?? clamp((home.y - f.y) * 2, -180, 180)) - f.vy) * a2;
        f.x = clamp(f.x + dt * f.vx, 6, 399);
        f.y = clamp(f.y + dt * f.vy, 72, 630);
        f.face += (Math.tanh(f.vx / 15) - f.face) * a2;
        f.pitch += (Math.atan2(f.vy, abs8(f.vx) * ratio + 20) * f.face - f.pitch) * a2;
      }
      if (this.scouts.length)
        this.scouts = this.scouts.filter(
          (f) => f.returning < 4 || this.state(f).rest > 0
        );
    }
    report(group) {
      const all = this.main ? this.scouts : group;
      return {
        pellets: this.food.length,
        eaten: this.eaten,
        chasing: all.filter((f) => this.states.get(f)?.target).length,
        full: all.filter((f) => (this.states.get(f)?.rest ?? 0) > 0).length
      };
    }
  };
  function drawFood(c2, water2, w, h, t, show) {
    const scale = h === 720 ? 1 : 0.42;
    c2.save();
    for (const p of water2.food) {
      if (p.age < 0) continue;
      c2.globalAlpha = clamp(min((565 - p.y) / 90, 17 - p.age), 0, 1);
      const x = w * p.x / 405, y = h * p.y / 720;
      c2.fillStyle = "#703522";
      c2.fillRect(x - 4 * scale, y - 4 * scale, 8 * scale, 8 * scale);
      c2.fillStyle = "#ff9d30";
      c2.fillRect(x - 3 * scale, y - 3 * scale, 6 * scale, 6 * scale);
      c2.fillStyle = "#fff39b";
      c2.fillRect(x - 3 * scale, y - 3 * scale, 4 * scale, 3 * scale);
    }
    for (const e of water2.effects) {
      const x = w * e.x / 405, y = h * e.y / 720, a2 = e.age;
      c2.globalAlpha = 1 - a2 / 1.05;
      if (e.fish && a2 < 0.16) {
        const f = e.fish, small = !water2.main;
        const cx = small ? 28.35 + 0.86 * f.x : f.x, cy = small ? 122.4 + (f.y - 135) * 1.735 : f.y;
        const dist = small ? f.size * 27 * min(1.48, w / 390) : 7;
        const u = a2 / 0.16, blend = u * u * (3 - 2 * u);
        const mx = cx * w / 405 + cos14(f.pitch) * f.face * dist, my = cy * h / 720 + sin15(f.pitch) * f.face * dist;
        const sx = x + (mx - x) * blend, sy = y + (my - y) * blend;
        c2.fillStyle = "#ffe48a";
        c2.fillRect(
          sx - 3 * scale,
          sy - 3 * scale,
          (7 - 4 * u) * scale,
          (7 - 4 * u) * scale
        );
        continue;
      }
      if (e.kind === "full") {
        c2.fillStyle = "#ff6997";
        c2.font = "bold " + 18 * scale + "px sans-serif";
        c2.textAlign = "center";
        c2.fillText("\u2665", x, y - (18 + 26 * a2) * scale);
      } else {
        c2.strokeStyle = "#e2ffff";
        c2.lineWidth = 1.6 * scale;
        if (e.kind === "surface")
          for (let i of [0, 1]) {
            let r2 = (a2 * 65 + 5) * (1 + i * 0.46) * scale;
            c2.beginPath();
            c2.ellipse(x, y, r2, r2 * 0.17, 0, 0, 6.29);
            c2.stroke();
          }
        for (let i = 1; i <= 6; i++) {
          c2.beginPath();
          c2.arc(
            x + sin15(i * 4) * a2 * 34 * scale,
            y - (e.kind === "surface" ? sin15(a2 * 5) * 18 : i * a2 * 8) * scale,
            (1 + i % 3) * scale,
            0,
            6.29
          );
          c2.stroke();
        }
      }
    }
    if (show && h === 720 && (t - water2.last > 5 || water2.message)) {
      c2.globalAlpha = 0.89;
      c2.fillStyle = "#073456bc";
      c2.beginPath();
      c2.roundRect(w / 2 - 101, 89, 202, 29, 10);
      c2.fill();
      c2.fillStyle = "#fff8cc";
      c2.font = 'bold 13px "Microsoft YaHei"';
      c2.textAlign = "center";
      c2.textBaseline = "middle";
      c2.fillText(
        t - water2.last < 2 && water2.message ? water2.message : "\u8F7B\u70B9\u6C34\u9762 \xB7 \u6492\u9C7C\u98DF",
        w / 2,
        104
      );
    }
    c2.restore();
  }

  // src/breeding.ts
  var duration = 68;
  var stages = ["\u914D\u5BF9", "\u4EA7\u5375", "\u5B75\u5316", "\u7834\u58F3", "\u6210\u957F", "\u6210\u9C7C"];
  function stage(t) {
    return [4, 10, 20, 26, duration].filter((n) => t >= n).length;
  }
  function odds(pair) {
    const n = pair.filter((k) => k >= total).length;
    return { inherit: [0, 45, 88][n], mutation: [6, 5, 2][n] };
  }
  function offspring(pair, roll) {
    const { inherit, mutation } = odds(pair), rare2 = roll < inherit + mutation;
    return {
      id: pair[0] % total + (rare2 ? total : 0),
      origin: roll < inherit ? "\u7A00\u6709\u9057\u4F20" : rare2 ? "\u7A00\u6709\u53D8\u5F02" : "\u539F\u8272"
    };
  }
  var Nursery = class {
    constructor(g2) {
      this.g = g2;
      const s = g2.save;
      s.hatched ??= 0;
      if (this.brood) {
        this.pair = [...this.brood.parents];
        this.species = this.pair[0] % total;
        this.advance(0);
      } else this.choose(0);
    }
    g;
    open = false;
    species = 0;
    pair = [0, 0];
    replay = -1;
    adultClock = 0;
    get brood() {
      return this.g.save.brood;
    }
    get time() {
      return this.replay >= 0 ? this.replay : this.brood?.elapsed ?? 0;
    }
    count(id) {
      return this.g.exhibits.reserve(id) + this.g.save.exhibits.reduce(
        (n, e) => n + e.residents.filter((k) => k === id).length,
        0
      );
    }
    get valid() {
      const [a2, b2] = this.pair;
      return a2 % total === b2 % total && this.count(a2) >= (a2 === b2 ? 2 : 1) && this.count(b2) > 0;
    }
    choose(i) {
      this.species = (i + total) % total;
      const k = this.species;
      const a2 = this.count(k), b2 = this.count(k + total);
      this.pair = [a2 || !b2 ? k : k + total, b2 ? k + total : k];
    }
    start() {
      if (this.brood || !this.valid) return;
      this.adultClock = 0;
      this.g.until = 0;
      this.g.save.brood = {
        parents: [...this.pair],
        children: Array.from(
          { length: 3 },
          () => offspring(this.pair, Math.random() * 100)
        ),
        started: Date.now(),
        elapsed: 0
      };
      this.g.persist();
      this.g.ping(490);
    }
    advance(dt) {
      const b2 = this.brood;
      if (!b2) return;
      const before = stage(b2.elapsed);
      b2.elapsed = clamp(
        Math.max((Date.now() - b2.started) / 1e3, b2.elapsed + dt),
        0,
        duration
      );
      if (before === 5) this.adultClock += dt;
      if (before !== stage(b2.elapsed)) {
        this.g.persist();
        if (this.open) this.g.ping(260 + stage(b2.elapsed) * 65);
      }
      if (this.replay >= 0) {
        this.replay += dt * (this.replay < 26 ? 1.5 : 4);
        if (this.replay >= duration) this.replay = -1;
      }
    }
    close() {
      this.open = false;
      this.replay = -1;
      this.g.until = 0;
    }
    collect() {
      const b2 = this.brood;
      if (!b2 || b2.elapsed < duration || this.replay >= 0) return;
      for (const baby of b2.children) this.g.save.stock[baby.id]++;
      this.g.save.hatched += b2.children.length;
      this.g.save.brood = void 0;
      this.g.exhibits.page = Math.floor(b2.children[0].id / 6);
      this.g.persist();
      this.g.ping(680);
      this.close();
      this.g.note(entries[this.species].name + " \xD7 3 \u5DF2\u5165\u6682\u517B\u7BB1");
    }
    down(x, y) {
      if (y < 69 && x < 102) {
        this.close();
        return;
      }
      if (this.brood) {
        if (y >= 625 && y <= 698) {
          if (this.replay >= 0) this.replay = -1;
          else if (this.brood.elapsed >= duration) {
            if (x < 147) this.replay = 0;
            else this.collect();
          } else this.close();
        }
        return;
      }
      if (y >= 72 && y <= 130) {
        if (x < 88) this.choose(this.species - 1);
        else if (x > 317) this.choose(this.species + 1);
        return;
      }
      if (y >= 417 && y <= 535) {
        const slot = x < 202 ? 0 : 1, id = this.species + (y >= 477 ? total : 0);
        if (!this.count(id)) return this.g.note("\u6682\u672A\u6536\u96C6\u8FD9\u79CD\u82B1\u8272");
        this.pair[slot] = id;
        this.g.until = 0;
        return;
      }
      if (y >= 635 && y <= 695) {
        if (this.valid) this.start();
        else this.g.note("\u540C\u4E00\u5C3E\u9C7C\u4E0D\u80FD\u91CD\u590D\u914D\u5BF9");
      }
    }
  };

  // src/exhibits.ts
  var pieces = ["\u7EA2\u73CA\u745A", "\u6C34\u8349", "\u7901\u77F3", "\u7D2B\u73CA\u745A", "\u6D77\u85FB", "\u5375\u77F3"];
  var starters = [0, 2, 1, 0, 1, 2];
  function layout(width) {
    const unit = Math.min(1, width / 395);
    return {
      unit,
      center: width / 2,
      scale: Math.min(1.48, width / 390),
      w: Math.min(width - 12, 410)
    };
  }
  var Exhibits = class {
    constructor(g2) {
      this.g = g2;
      const s = g2.save;
      if (!s.exhibits) {
        const old = [
          ...s.stock.flatMap((n, k) => Array(Math.min(n, 3)).fill(k)),
          ...starters
        ];
        s.exhibits = s.tanks.map((t, i) => ({
          residents: old.filter((_, j) => j % s.tanks.length === i).slice(0, 2 + t.level),
          decor: [
            [1, 0.12, 0.68, 1.32],
            [2, 0.22, 0.71, 0.88],
            [0, 0.17, 0.74, 1],
            [4, 0.87, 0.73, 1.2],
            [3, 0.81, 0.77, 1.12],
            [5, 0.68, 0.8, 0.7]
          ].map(([kind, x, y, size]) => ({
            kind: (kind + i % 2 * 3) % 6,
            x,
            y,
            size
          }))
        }));
      }
      this.sync();
    }
    g;
    page = 0;
    index = -1;
    tab = "view";
    groups = [];
    selected = -1;
    tool = -1;
    drag = null;
    history = [];
    get list() {
      return this.g.save.exhibits;
    }
    get current() {
      return this.list[this.index];
    }
    get capacity() {
      return this.g.hall.tanks[this.index].level + 2;
    }
    sync() {
      while (this.list.length < this.g.hall.tanks.length)
        this.list.push({ residents: [], decor: [] });
      for (const e of this.list) e.scores ??= e.residents.map(() => 0);
      this.g.hall.rep.refresh();
      this.groups = this.list.map(
        (v, i) => this.groups[i] ?? spawn(v.residents, false)
      );
    }
    reserve(k) {
      return this.g.save.stock[k] + starters.filter((v) => v === k).length - this.list.reduce(
        (n, t) => n + t.residents.filter((v) => v === k).length,
        0
      );
    }
    switchTo(i) {
      this.index = i;
      this.g.hall.selected = i;
      this.g.controlsUntil = this.g.time + 7;
      this.g.until = 0;
      this.selected = this.tool = -1;
      this.history = [];
      this.drag = null;
    }
    // Only scored fish need reserve records. Always move the highest score first.
    storeScore(k, score) {
      if (!score) return;
      const reserve = this.g.save.heldScores ??= {};
      const values = reserve[k] ??= [];
      values.push(score);
      values.sort((a2, b2) => a2 - b2);
    }
    topScore(k) {
      const a2 = this.g.save.heldScores?.[k];
      return a2?.[a2.length - 1] ?? 0;
    }
    bestSlot(k) {
      const e = this.current;
      return e.residents.reduce(
        (best, id, j) => id === k && (best < 0 || e.scores[j] > e.scores[best]) ? j : best,
        -1
      );
    }
    // A displaced resident stays in stock and is therefore available in reserve.
    receive(i, k, swap, score = 0) {
      const residents = this.list[i].residents, group = this.groups[i];
      if (swap < 0 && residents.length >= this.g.hall.tanks[i].level + 2)
        return false;
      if (swap >= residents.length) return false;
      const slot = swap < 0 ? residents.length : swap;
      const scores = this.list[i].scores;
      if (swap >= 0) this.storeScore(residents[slot], scores[slot]);
      scores[slot] = score;
      residents[slot] = k;
      this.g.hall.rep.refresh();
      group[slot] = new Fish(k, 202, 238, 1);
      return true;
    }
    transfer(k, add) {
      const a2 = this.current.residents, group = this.groups[this.index];
      if (add) {
        if (this.reserve(k) <= 0) return this.g.note("\u6682\u517B\u7BB1\u91CC\u6CA1\u6709" + kinds[k]);
        if (a2.length >= this.capacity)
          return this.g.note("\u7F38\u5DF2\u6EE1\uFF0C\u8BF7\u5148\u6536\u56DE\u4E00\u5C3E\u6216\u5347\u7EA7");
        this.current.scores.push(this.g.save.heldScores?.[k]?.pop() ?? 0);
        a2.push(k);
        group.push(new Fish(k, 202, 175 + Math.random() * 100, 1));
      } else {
        const j = this.bestSlot(k);
        if (j < 0) return this.g.note("\u672C\u7F38\u6CA1\u6709" + kinds[k]);
        this.storeScore(k, this.current.scores.splice(j, 1)[0]);
        a2.splice(j, 1);
        group.splice(j, 1);
      }
      this.g.until = 0;
      this.g.hall.rep.refresh();
      this.g.persist();
      this.g.ping(add ? 490 : 305);
    }
    remember() {
      this.history.push(this.current.decor.map((d2) => ({ ...d2 })));
      if (this.history.length > 40) this.history.shift();
    }
    down(x, y, width, id, exit2) {
      if (this.drag) return;
      const { unit, center, w, scale } = layout(width);
      const u = (x - center) / w + 0.5;
      if (this.tab === "view" && this.g.controlsUntil <= this.g.time) {
        this.g.controlsUntil = this.g.time + 7;
        return;
      }
      if (y < 74) {
        if (x < 96 * unit) {
          if (this.tab === "view") exit2();
          else this.done();
          return;
        }
        if (this.tab === "decor") {
          if (x > width - 92 * unit) {
            this.done();
            return;
          }
          if (Math.abs(x - center) < 50 * unit) {
            const previous = this.history.pop();
            if (previous) {
              this.current.decor = previous;
              this.selected = this.tool = -1;
              this.g.persist();
            } else this.g.note("\u6CA1\u6709\u53EF\u64A4\u9500\u7684\u64CD\u4F5C");
          }
        } else if (x > width - 115 * unit) {
          this.switchTo(
            (this.index + this.list.length + (x > width - 59 * unit ? 1 : -1)) % this.list.length
          );
        }
        return;
      }
      if (this.tab === "view") {
        if (!this.current.residents.length && Math.abs(x - center) < 106 && Math.abs(y - 300) < 25) {
          this.tab = "fish";
          return;
        }
        if (y > 635 && u >= 0 && u <= 1) {
          if (u < 1 / 3) this.tab = "fish";
          else if (u < 2 / 3) this.tab = "decor";
          else {
            const t = this.g.hall.active;
            if (t.level < 3 && this.g.hall.spend(25 * t.level)) {
              t.level++;
              this.g.persist();
              this.g.note("\u5C55\u7F38\u5347\u7EA7 \xB7 \u5BB9\u91CF +1");
            }
            this.g.controlsUntil = this.g.time + 7;
          }
        } else this.g.controlsUntil = 0;
        return;
      }
      if (this.tab === "fish") {
        if (u < 0 || u > 1) return;
        const row = Math.floor((y - 289) / 55);
        if (row >= 0 && row < 6 && u > 0.64)
          this.transfer(this.page * 6 + row, u > 0.816);
        if (y > 632) {
          if (u < 0.26) this.page = (this.page + 3) % 4;
          else if (u > 0.74) this.page = (this.page + 1) % 4;
          else this.done();
        }
        return;
      }
      if (y >= 621) {
        if (u >= 0 && u < 1) {
          const k = Math.floor(u * 6);
          this.tool = this.tool === k ? -1 : k;
          this.selected = -1;
        }
        return;
      }
      const a2 = this.current.decor;
      if (this.selected >= 0 && y < 138 && u > 0.18 && u < 0.82) {
        const d2 = a2[this.selected];
        this.remember();
        if (u > 0.59) {
          a2.splice(this.selected, 1);
          this.selected = -1;
        } else d2.size = clamp(d2.size + (u < 0.39 ? -0.2 : 0.2), 0.5, 2);
        this.g.persist();
        return;
      }
      if (this.tool >= 0) {
        if (y < 350) return this.g.note("\u8BF7\u70B9\u4E0B\u65B9\u6C99\u5E8A\u6446\u653E");
        this.remember();
        this.selected = a2.length;
        a2.push({
          kind: this.tool,
          x: clamp(x / width, 0.04, 0.96),
          y: clamp(y / 720, 0.59, 0.83),
          size: 1
        });
        this.tool = -1;
        this.drag = { id, x: 0, y: 0 };
        this.g.persist();
        return;
      }
      const nearest = a2.map((d2, i) => {
        const h = [100, 135, 55, 100, 135, 55][d2.kind] * d2.size * scale;
        return {
          i,
          dist: Math.hypot(
            (x - d2.x * width) / Math.max(22, scale * d2.size * 48),
            (y - d2.y * 720 + h * 0.46) / Math.max(25, h * 0.64)
          )
        };
      }).sort((a3, b2) => a3.dist - b2.dist)[0];
      this.selected = nearest && nearest.dist < 1.12 ? nearest.i : -1;
      if (this.selected >= 0) {
        const d2 = a2[this.selected];
        this.remember();
        this.drag = { id, x: d2.x * width - x, y: d2.y * 720 - y };
      }
    }
    move(x, y, width, id) {
      if (this.drag?.id !== id) return;
      const d2 = this.current.decor[this.selected];
      d2.x = clamp((x + this.drag.x) / width, 0.04, 0.96);
      d2.y = clamp((y + this.drag.y) / 720, 0.59, 0.83);
    }
    release() {
      if (this.drag) {
        this.drag = null;
        this.g.persist();
      }
    }
    done() {
      this.release();
      this.tab = "view";
      this.tool = this.selected = -1;
      this.g.controlsUntil = this.g.time + 7;
      this.g.until = 0;
    }
  };

  // src/seabed.ts
  var { sin: sin16, cos: cos15, PI: PI4 } = Math;
  var sand = new Image();
  var deep = new Image();
  var wide = new Image();
  sand.src = "assets/sand.png";
  deep.src = "assets/ocean.png";
  wide.src = "assets/panorama.png";
  var backdrops = /* @__PURE__ */ new Map();
  function seabed(c2, w, h, mini = false) {
    const W3 = mini ? 240 : Math.min(1920, Math.round(w * 1.5)), H3 = mini ? 186 : Math.round(h * 1.5);
    const old = backdrops.get(mini);
    if (old && old.width === W3 && old.height === H3) {
      c2.drawImage(old, 0, 0, w, h);
      return;
    }
    if (![sand, deep, wide].every((i) => i.naturalWidth)) {
      c2.drawImage(sand, 0, 0, w, h);
      return;
    }
    const sheet2 = document.createElement("canvas");
    sheet2.width = W3;
    sheet2.height = H3;
    const b2 = sheet2.getContext("2d");
    b2.imageSmoothingEnabled = false;
    const art = w > h ? wide : deep;
    b2.drawImage(art, 0, 0, W3, H3 * (art === wide ? 0.76 : 0.84));
    const fade = b2.createLinearGradient(0, 0, 0, H3);
    fade.addColorStop(0, "#2dfbff2b");
    fade.addColorStop(0.28, "#0649ab10");
    fade.addColorStop(0.46, "#0759ba20");
    fade.addColorStop(0.58, "#0572ae83");
    fade.addColorStop(0.67, "#0265ac");
    fade.addColorStop(1, "#08457d");
    b2.fillStyle = fade;
    b2.fillRect(0, 0, W3, H3);
    b2.globalCompositeOperation = "destination-out";
    const mask2 = b2.createLinearGradient(0, 0.48 * H3, 0, 0.69 * H3);
    mask2.addColorStop(0, "#0000");
    mask2.addColorStop(1, "#000");
    b2.fillStyle = mask2;
    b2.fillRect(0, 0, W3, H3);
    b2.globalCompositeOperation = "destination-over";
    b2.drawImage(sand, 0, 0, W3, H3);
    b2.globalCompositeOperation = "source-over";
    const shade3 = b2.createLinearGradient(0, H3 * 0.61, 0, H3);
    shade3.addColorStop(0, "#08518b00");
    shade3.addColorStop(0.36, "#0b92a116");
    shade3.addColorStop(0.81, "#dc82341e");
    shade3.addColorStop(1, "#00447554");
    b2.fillStyle = shade3;
    b2.fillRect(0, 0, W3, H3);
    let seed = 218;
    function random4() {
      return (seed = seed * 16807 % 2147483647) / 2147483647;
    }
    for (let n = 0; n < W3 * 2.1; n++) {
      const x = Math.floor(random4() * W3), v = random4(), y = Math.floor((0.61 + 0.39 * v) * H3);
      const s = 1 + Math.floor(v * random4() * 4);
      b2.fillStyle = n % 3 === 0 ? "#5c49653d" : "#1264822e";
      b2.fillRect(x, y, s + 1, 1);
      b2.fillStyle = n % 3 === 0 ? "#ffdc9ba0" : "#ffffd989";
      b2.fillRect(x - 1, y - 1, s, 1);
    }
    for (let i = 0; i < 24; i++) {
      const v = random4(), x = random4() * W3, y = (0.68 + 0.32 * v) * H3;
      b2.save();
      b2.translate(x, y);
      b2.scale((0.24 + v) * H3 / 920, (0.24 + v) * H3 / 920);
      b2.fillStyle = "#194e7038";
      b2.fillRect(-6, 0, 16, 3);
      b2.rotate(random4() - 0.5);
      for (let j = -3; j <= 3; j++) {
        b2.fillStyle = j % 2 ? "#ffdda1" : "#e7987c";
        b2.fillRect(j * 2, -8 + Math.abs(j), 2, 9 - Math.abs(j) * 1.6);
        b2.fillStyle = "#fff8ce";
        b2.fillRect(j * 2, -8 + Math.abs(j), 2, 2);
      }
      b2.restore();
    }
    for (let i = 0; i < 2; i++) {
      b2.save();
      b2.translate(i ? W3 : 0, H3);
      b2.scale(i ? -1 : 1, 1);
      const scale = Math.min(H3 / 720, W3 / 424);
      for (let j = 0; j < 7; j++) {
        const x = (j * 15 - 12) * scale, y = scale * (-24 + 4 * j + 6 * sin16(j * 4));
        ornament(b2, j % 3 === 0 ? 5 : 2, x, y, scale * (1.33 - j * 0.15), 0);
      }
      for (let j = 0; j < 3; j++)
        ornament(
          b2,
          j === 0 ? i ? 0 : 3 : 2,
          scale * (18 + 32 * j),
          -4 * scale,
          scale * (0.83 - j * 0.21),
          0
        );
      b2.restore();
    }
    backdrops.set(mini, sheet2);
    c2.drawImage(sheet2, 0, 0, w, h);
  }
  function shafts(c2, t, w, h) {
    c2.save();
    c2.globalCompositeOperation = "screen";
    const beam = c2.createLinearGradient(0, 0, 0, h * 0.88);
    beam.addColorStop(0, "#adfff8");
    beam.addColorStop(0.35, "#62eef593");
    beam.addColorStop(1, "#3b95f900");
    for (let j = 0; j < 19; j++) {
      const x = (j * 0.081 - 0.29) * w + sin16(t * 0.41 + j * 0.7) * w * 0.027;
      const drift = h * (-0.13 + 0.056 * sin16(t * 0.44 + j * 0.25)) - (x - w * 0.5) * 0.18;
      const size = 2 + w * (6e-3 + 0.026 * (1 + cos15(j * 3.75 + t * 0.34)));
      for (let i = 0; i < 2; i++) {
        const r2 = i ? size * 0.35 : size;
        c2.globalAlpha = (i ? 0.083 : 0.052) * (1 + 0.7 * sin16(j * 9 + t * 0.67));
        c2.fillStyle = beam;
        c2.beginPath();
        c2.moveTo(x - r2, 0);
        c2.lineTo(x + r2, 0);
        c2.lineTo(x - drift + r2 * 2.2, h * 0.88);
        c2.lineTo(x - drift - r2 * 2.2, h * 0.88);
        c2.closePath();
        c2.fill();
      }
    }
    c2.restore();
  }
  function caustics(c2, t, w, h, top2) {
    c2.save();
    c2.globalCompositeOperation = "screen";
    const step3 = Math.max(w / 13, h * 0.086);
    const depth2 = h * (1 - top2);
    const cols = Math.ceil(w / step3) + 2;
    function point2(i, j) {
      const a2 = i * 3.26 + j * 6.74, b2 = j * 0.73 + i * 1.6;
      const u = (j + 0.18 * sin16(t * 0.97 + a2) + 0.14 * cos15(b2 - t * 0.59)) / 7;
      return [
        (i - 0.5 + j % 2 * 0.5 + 0.24 * sin16(t * 0.74 + b2) + 0.13 * cos15(a2 - t * 1.23)) * step3,
        h * top2 + depth2 * (0.44 * u + 0.56 * u * u)
      ];
    }
    let last2 = Array.from({ length: cols }, (_, i) => point2(i, 0));
    for (let j = 1; j <= 8; j++) {
      const row = Array.from({ length: cols }, (_, i) => point2(i, j));
      for (let i = 1; i < cols - 1; i++) {
        const [x, y] = row[i];
        for (const k of [0, 1]) {
          const [u, v] = last2[i + k - 1 + j % 2];
          const glow2 = 0.5 + 0.5 * sin16(t * 1.32 + i * 7.2 + j * 4.68 + k * 2.76);
          c2.beginPath();
          c2.moveTo(x, y);
          c2.quadraticCurveTo(
            (x + u) * 0.5 + step3 * 0.16 * sin16(j * 3 + t + i),
            (y + v) * 0.5 + depth2 * 0.023 * cos15(i * 4 - t + k),
            u,
            v
          );
          c2.strokeStyle = "#8affff";
          c2.lineWidth = 3.3;
          c2.globalAlpha = 0.016 + 0.061 * glow2;
          c2.stroke();
          c2.strokeStyle = "#fffad7";
          c2.lineWidth = 0.57 + glow2 * 0.87;
          c2.globalAlpha = 0.05 + 0.24 * glow2 ** 3;
          c2.stroke();
        }
      }
      last2 = row;
    }
    c2.restore();
  }
  function plankton(c2, t, w, h) {
    c2.save();
    c2.globalCompositeOperation = "screen";
    for (let j = 0; j < 110; j++) {
      const u = j % 7 / 7;
      const y = h - (j * 59 + t * (3 + u * 10)) % h, x = j * 127.3 % w + sin16(t * 0.61 + j + y * 0.013) * (5 + u * 8);
      c2.globalAlpha = (0.27 + 0.21 * cos15(t * 1.5 + j)) * (0.62 + u);
      if (j % 9 === 0) {
        const r2 = 1.15 + 2.3 * (0.5 + 0.5 * sin16(j * 6.7));
        c2.beginPath();
        c2.arc(x, y, r2, 0, 2 * PI4);
        c2.strokeStyle = "#87ffff";
        c2.lineWidth = 0.65;
        c2.stroke();
        c2.fillStyle = "#ffffff";
        c2.fillRect(x - r2 * 0.65, y - r2 * 0.76, 1.22, 1.12);
      } else {
        c2.fillStyle = "#b7faff";
        c2.fillRect(x, y, 0.72 + u, 0.72 + u);
      }
    }
    c2.restore();
  }

  // src/garden.ts
  var ink3 = "#081e43";
  var gold3 = "#ffc558";
  var milk = "#ffefc8";
  var icons = kinds.map((_, k) => new Fish(k, 0, 0, 1));
  function label2(c2, s, x, y, n = 14, color = ink3) {
    c2.font = "bold " + n + 'px "Microsoft YaHei",sans-serif';
    c2.fillStyle = color;
    c2.textAlign = "center";
    c2.textBaseline = "middle";
    c2.fillText(s, x, y);
  }
  function button(c2, x, y, w, h, s, bg2 = milk, n = 15) {
    c2.fillStyle = ink3;
    c2.beginPath();
    c2.roundRect(x - w / 2, y - h / 2, w, h, 7);
    c2.fill();
    c2.fillStyle = bg2;
    c2.beginPath();
    c2.roundRect(x - w / 2 + 2, y - h / 2 + 2, w - 4, h - 6, 5);
    c2.fill();
    c2.fillStyle = "#ffffff77";
    c2.fillRect(x - w / 2 + 5, y - h / 2 + 3, w - 10, 2);
    label2(c2, s, x, y - 1, n);
  }
  function scene(c2, g2, i, width, height, mini = false) {
    const ex = g2.exhibits, content = ex.list[i];
    if (!content) return;
    c2.save();
    c2.beginPath();
    c2.rect(0, 0, width, height);
    c2.clip();
    c2.imageSmoothingEnabled = false;
    seabed(c2, width, height, mini);
    if (!mini) {
      shafts(c2, g2.time, width, height);
      caustics(c2, g2.time, width, height, 0.61);
    }
    if (i % 3) {
      c2.fillStyle = i % 3 === 1 ? "#5638af50" : "#02ad9450";
      c2.fillRect(0, 0, width, height);
    }
    const scale = mini ? 0.18 : layout(width).scale;
    const decor = content.decor.slice().sort((a2, b2) => a2.y - b2.y);
    function item(d2) {
      const x = d2.x * width, y = d2.y * height;
      ornament(c2, d2.kind, x, y, d2.size * scale, g2.time, d2.x * 2.3 + d2.y * 0.93);
      if (!mini && ex.tab === "decor" && ex.current.decor[ex.selected] === d2) {
        c2.strokeStyle = "#fff3af";
        c2.lineWidth = 3;
        c2.beginPath();
        c2.ellipse(
          x,
          y,
          44 * scale * d2.size,
          10 * scale * d2.size,
          0,
          0,
          Math.PI * 2
        );
        c2.stroke();
      }
    }
    for (const d2 of decor) if (d2.y < 0.76) item(d2);
    for (const [index, f] of ex.groups[i].entries()) {
      const yy = (f.y - 135) / 195;
      paintFish(
        c2,
        f,
        (0.07 + f.x / 405 * 0.86) * width,
        (0.17 + yy * 0.47) * height,
        mini ? 0.39 : scale * 1.88
      );
      if (!mini && ex.tab === "view" && g2.controlsUntil > g2.time && g2.hall.rep.display.tanks[i]?.star?.slot === index)
        crest2(
          c2,
          (0.07 + f.x / 405 * 0.86) * width,
          (0.17 + yy * 0.47) * height - 40 * scale,
          g2.time
        );
    }
    for (const d2 of decor) if (d2.y >= 0.76) item(d2);
    if (!mini) plankton(c2, g2.time, width, height);
    drawFood(
      c2,
      g2.tankWater(i),
      width,
      height,
      g2.time,
      !mini && ex.tab === "view" && g2.controlsUntil > g2.time
    );
    c2.restore();
  }
  function garden(c2, g2) {
    const ex = g2.exhibits, i = ex.index, width = c2.canvas.width / 2, { unit, center, w } = layout(width);
    const pos = (v) => center + w * (v - 0.5), t = g2.hall.tanks[i];
    scene(c2, g2, i, width, 720);
    const ui = ex.tab !== "view" || g2.controlsUntil > g2.time;
    if (ui) {
      c2.fillStyle = "#fff6dfc7";
      c2.beginPath();
      c2.roundRect(center - 82 * unit, 20, 148 * unit, 38, 8);
      c2.fill();
      button(
        c2,
        50 * unit,
        39,
        86 * unit,
        44,
        ex.tab === "view" ? "\u2039 \u5C55\u5385" : "\u2039 \u8FD4\u56DE",
        milk,
        15 * unit
      );
      if (ex.tab !== "decor") {
        label2(
          c2,
          "\u5C55\u7F38 " + (i + 1) + "  \xB7  " + ex.current.residents.length + "/" + ex.capacity,
          center - 8,
          39,
          16 * unit
        );
        button(c2, width - 85 * unit, 39, 45 * unit, 44, "\u25C0");
        button(c2, width - 32 * unit, 39, 45 * unit, 44, "\u25B6");
      }
      if (ex.tab === "view") {
        const tank2 = g2.hall.rep.display.tanks[i], star = tank2.star;
        if (star)
          button(
            c2,
            center,
            98,
            Math.min(w, 310),
            36,
            kinds[star.id] + (star.score ? " " + star.score + "\u5206" : "") + " \xB7 \u672C\u7F38\u4EBA\u6C14 +" + tank2.power,
            gold3,
            14 * unit
          );
        button(c2, pos(0.17), 673, w * 0.31, 53, "\u653E\u9C7C", gold3, 16 * unit);
        button(c2, pos(0.5), 673, w * 0.31, 53, "\u9020\u666F", milk, 16 * unit);
        button(
          c2,
          pos(0.83),
          673,
          w * 0.31,
          53,
          t.level === 3 ? "\u5DF2\u6EE1\u7EA7" : "\u5347\u7EA7 " + 25 * t.level + "\u91D1",
          milk,
          14 * unit
        );
        if (!ex.current.residents.length)
          button(c2, center, 300, 208, 42, "\u4ECE\u6682\u517B\u7BB1\u653E\u5165\u7B2C\u4E00\u5C3E\u9C7C");
      } else if (ex.tab === "fish") {
        c2.fillStyle = "#061d42ed";
        c2.beginPath();
        c2.roundRect(pos(0), 222, w, 480, 16);
        c2.fill();
        button(
          c2,
          center,
          198,
          Math.min(w, 306),
          31,
          "\u540C\u6B3E\u4F18\u5148\u79FB\u52A8\u9AD8\u5206\u9C7C \xB7 \u6570\u91CF\u4E0B\u65B9\u4E3A\u8BC4\u5206",
          milk,
          13 * unit
        );
        label2(c2, "\u6682\u517B\u7BB1", pos(0.22), 260, 18, white);
        label2(c2, "\u5F85\u653E", pos(0.455), 260, 13, white);
        label2(c2, "\u672C\u7F38", pos(0.586), 260, 13, white);
        label2(c2, "\u6536\u56DE", pos(0.727), 260, 13, white);
        label2(c2, "\u653E\u5165", pos(0.89), 260, 13, white);
        kinds.slice(ex.page * 6, ex.page * 6 + 6).forEach((name, row) => {
          const k = ex.page * 6 + row;
          const y = 316 + row * 55, n = ex.current.residents.filter((a2) => a2 === k).length, available = ex.reserve(k);
          c2.fillStyle = "#243f63";
          c2.fillRect(pos(0.035), y + 26, w * 0.93, 1);
          paintFish(c2, icons[k], pos(0.105), y, 0.87 * unit);
          label2(
            c2,
            name,
            pos(0.285),
            y,
            (k >= 12 ? 10 : 13) * unit,
            k >= 12 ? gold3 : white
          );
          const best = ex.current.scores[ex.bestSlot(k)], held = ex.topScore(k);
          label2(c2, String(available), pos(0.455), y - (held ? 8 : 0), 15, gold3);
          label2(c2, String(n), pos(0.586), y - (best ? 8 : 0), 15, white);
          if (held) label2(c2, held + "\u5206", pos(0.455), y + 10, 11 * unit, gold3);
          if (best) label2(c2, best + "\u5206", pos(0.586), y + 10, 11 * unit, white);
          button(c2, pos(0.727), y, w * 0.13, 42, "\u2212", n ? milk : "#7088a0", 22);
          button(
            c2,
            pos(0.89),
            y,
            w * 0.13,
            42,
            "+",
            available && ex.current.residents.length < ex.capacity ? gold3 : "#7088a0",
            22
          );
        });
        button(c2, pos(0.145), 664, w * 0.21, 45, "\u25C0");
        button(
          c2,
          center,
          664,
          w * 0.46,
          45,
          "\u5B8C\u6210   " + (ex.page + 1) + " / 4",
          gold3
        );
        button(c2, pos(0.855), 664, w * 0.21, 45, "\u25B6");
      } else {
        button(c2, center, 39, 93 * unit, 44, "\u64A4\u9500");
        button(c2, width - 49 * unit, 39, 84 * unit, 44, "\u5B8C\u6210", gold3);
        if (ex.selected >= 0) {
          button(c2, pos(0.29), 107, w * 0.18, 42, "\u7F29\u5C0F");
          button(c2, pos(0.49), 107, w * 0.18, 42, "\u653E\u5927");
          button(c2, pos(0.7), 107, w * 0.2, 42, "\u79FB\u9664", "#ffab8c");
        } else
          button(
            c2,
            center,
            105,
            Math.min(w, 275),
            37,
            ex.tool >= 0 ? "\u70B9\u6C99\u5E8A\u653E\u7F6E" + pieces[ex.tool] : "\u9009\u88C5\u9970\u540E\u70B9\u6C99\u5E8A \xB7 \u62D6\u52A8\u5DF2\u6709\u88C5\u9970"
          );
        c2.fillStyle = "#071d40ea";
        c2.fillRect(0, 621, width, 99);
        pieces.forEach((s, k) => {
          const x = pos((k + 0.5) / 6);
          if (ex.tool === k) {
            c2.fillStyle = "#336380";
            c2.fillRect(x - w / 12, 622, w / 6, 98);
          }
          ornament(c2, k, x, 679, 0.33 * unit, g2.time);
          label2(c2, s, x, 699, 13 * unit, ex.tool === k ? gold3 : white);
        });
      }
    }
    if (g2.until > g2.time)
      button(c2, center, 175, Math.min(w, 289), 41, g2.msg, milk, 14 * unit);
  }
  var white = "#fff7df";

  // src/whale.ts
  var { sin: sin17, cos: cos16, atan2: atan22, hypot: hypot4, max: max3, min: min2, PI: PI5 } = Math;
  var W2 = 380;
  var H2 = 170;
  var surface2 = document.createElement("canvas");
  surface2.width = W2;
  surface2.height = H2;
  var ctx = surface2.getContext("2d");
  var frame2 = ctx.createImageData(W2, H2);
  var pixels = new Uint32Array(frame2.data.buffer);
  var depth = new Float32Array(W2 * H2);
  var rgb2 = (r2, g2, b2) => 4278190080 | min2(255, b2) << 16 | min2(255, g2) << 8 | min2(255, r2);
  var profile = [
    [-132, 0.1, 0.1],
    [-131, 6, 21],
    [-128, 12, 31],
    [-120, 18, 37],
    [-102, 24, 39],
    [-78, 28, 37],
    [-53, 31, 33],
    [-28, 31, 29],
    [0, 27, 24],
    [36, 20, 16],
    [67, 13, 10],
    [98, 7, 6],
    [112, 5, 4],
    [120, 6, 3]
  ];
  var skin2 = new Uint32Array(256 * 80);
  for (let j = 0; j < 80; j++)
    for (let i = 0; i < 256; i++) {
      const x = i - 132, y = j - 40;
      const h = profile.findIndex(([u2]) => u2 >= x);
      const a2 = profile[max3(0, h - 1)] ?? profile[0], b2 = profile[h] ?? profile[profile.length - 1];
      const height = a2[1] + (b2[1] - a2[1]) * (x - a2[0]) / (b2[0] - a2[0] || 1);
      const q = y / height + 0.032 * sin17(i * 0.12) + 0.012 * cos16(i * 0.51);
      let color = q > 0.34 ? q > 0.75 ? rgb2(149, 203, 223) : rgb2(213, 238, 242) : q > 0.22 ? rgb2(113, 185, 212) : q > 0.09 ? rgb2(39, 131, 177) : q < -0.52 ? rgb2(14, 61, 112) : q < -0.17 ? rgb2(17, 78, 134) : rgb2(21, 98, 148);
      const row = Math.floor((y + 40) / 8), col = Math.floor((i + row % 2 * 6) / 12);
      const u = (i + row % 2 * 6) % 12 - 5.5 + 1.3 * sin17(3 * row + col), v = (y + 40) % 8 - 4 + sin17(col * 8 + row);
      if (q < 0.24) {
        if ((i + Math.round(y * 0.13) + 100) % 24 <= 1) color = rgb2(43, 128, 170);
        if (Math.abs((y + 40) % 16 - 8) < 0.7) color = rgb2(48, 124, 166);
        if (Math.abs(q + 0.17) < 0.035 && x > -86) color = rgb2(65, 158, 194);
        if (u * u + v * v < 6.9) color = rgb2(71, 158, 189);
        if (u * u + v * v < 3.2 + 1.95 * sin17(row * 8 + col))
          color = v < 0.3 ? rgb2(218, 252, 248) : rgb2(155, 222, 237);
      }
      if (x < -114 && Math.abs(y - 6 + (x + 132) * 0.17) < 1.4)
        color = rgb2(154, 211, 226);
      if (x < -114 && Math.abs(y - 4 + (x + 132) * 0.17) < 1.7)
        color = rgb2(10, 32, 65);
      if (x < -128 && y > 1 && y < 6) color = rgb2(19, 35, 65);
      for (let g2 = 0; g2 < 5; g2++)
        if (y > -6 && y < 11 && Math.abs(x + 80 - g2 * 4 - 0.023 * y * y) < 1)
          color = rgb2(13, 59, 110);
      if (y > -8 && y < 10 && x >= -80 && x <= -61 && Math.abs((x + 80 - 0.023 * y * y) % 4 - 1.35) < 0.54)
        color = rgb2(98, 187, 210);
      const eye = hypot4(x + 111, y + 2);
      if (eye < 4.5)
        color = eye > 3.42 ? rgb2(102, 214, 225) : eye < 2 && y < -2 ? rgb2(252, 255, 255) : rgb2(6, 20, 44);
      skin2[j * 256 + i] = color;
    }
  function tri(a2, b2, c2, fin = false) {
    const bx = b2.x - a2.x, by = b2.y - a2.y, cx = c2.x - a2.x, cy = c2.y - a2.y, det = bx * cy - by * cx;
    if (Math.abs(det) < 1e-3) return;
    const x0 = max3(0, Math.floor(min2(a2.x, b2.x, c2.x))), x1 = min2(W2 - 1, Math.ceil(max3(a2.x, b2.x, c2.x)));
    const y0 = max3(0, Math.floor(min2(a2.y, b2.y, c2.y))), y1 = min2(H2 - 1, Math.ceil(max3(a2.y, b2.y, c2.y)));
    for (let y = y0; y <= y1; y++)
      for (let x = x0; x <= x1; x++) {
        const u = ((x - a2.x) * cy - (y - a2.y) * cx) / det, v = ((y - a2.y) * bx - (x - a2.x) * by) / det, w = 1 - u - v;
        if (u < -1e-4 || v < -1e-4 || w < -1e-4) continue;
        const z = w * a2.z + u * b2.z + v * c2.z, k = y * W2 + x;
        if (z <= depth[k]) continue;
        depth[k] = z;
        const i = Math.round(w * a2.s + u * b2.s + v * c2.s) + 132, j = Math.round(w * a2.h + u * b2.h + v * c2.h) + 40;
        let base = fin ? rgb2(24, 101, 156) : skin2[j * 256 + i];
        if (fin) {
          const d2 = Math.abs(w * a2.d + u * b2.d + v * c2.d);
          const f = d2 > 3 ? d2 : j + 86;
          const r2 = Math.floor(f / 7);
          const du = (i + r2 % 2 * 4) % 9 - 4, dv = f % 7 - 3;
          base = rgb2(18, 76, 133);
          if ((i + r2 * 2) % 13 === 0) base = rgb2(32, 103, 154);
          if (du * du + dv * dv < 3.1) base = rgb2(72, 157, 189);
          if (du * du + dv * dv < 1.48) base = rgb2(151, 221, 231);
          if (d2 > 82 || j < -10 || i > 281) base = rgb2(69, 158, 201);
        }
        if (!fin && j < 39) {
          const d2 = w * a2.d + u * b2.d + v * c2.d;
          if (i < 10 && j < 37 || j < 25 && Math.abs(d2) < 20) {
            const row = Math.round(d2 / 8), v2 = d2 - row * 8, u2 = (i + 64 + row % 2 * 5) % 11 - 5;
            base = u2 * u2 + v2 * v2 < 3.4 ? rgb2(189, 226, 238) : rgb2(17, 83, 141);
          }
        }
        const light3 = w * a2.l + u * b2.l + v * c2.l;
        pixels[k] = rgb2(
          (base & 255) * light3,
          (base >> 8 & 255) * light3,
          (base >> 16 & 255) * light3
        );
      }
  }
  function whale(c2, t, full) {
    const pose2 = whalePose(t), p = pose2.phase;
    depth.fill(-999);
    pixels.fill(0);
    const sections = [];
    let x = 0, z = 0;
    for (let s = -132; s <= 165; s++) {
      const q = p - s * 3e-3;
      const yaw = atan22(-0.59 * sin17(q), cos16(q)) + 0.07 * sin17(t * 2.25 - s * 0.024) + 0.43 * (max3(0, s + 45) / 210) ** 2 * sin17(t * 2.25 - s * 0.029);
      const dx = cos16(yaw), dz = sin17(yaw);
      sections.push({ x, z, dx, dz });
      x += dx;
      z += dz;
    }
    const origin = sections[132];
    function vert(s, h, d2, l) {
      const section = sections[s + 132], zz = section.z - origin.z + section.dx * d2;
      return {
        x: W2 / 2 + section.x - origin.x - section.dz * d2,
        y: H2 / 2 + h + zz * 0.115 + s * 0.038 * sin17(t * 0.65) + 2 * sin17(t * 1.6 - s * 0.015),
        z: zz,
        d: d2,
        s,
        h,
        l
      };
    }
    let last2 = [];
    for (const [s, radius, width] of profile) {
      const ring4 = [];
      for (let k = 0; k <= 32; k++) {
        const theta = k * PI5 / 16, up = cos16(theta), d2 = sin17(theta);
        const shine = 0.17 * max3(
          0,
          sin17(s * 0.12 + up * 6 + t * 0.95) + cos16(s * 0.07 - d2 * 5 - t * 1.35) - 0.8
        );
        ring4.push(
          vert(
            s,
            -radius * up,
            width * d2,
            0.9 + 0.31 * up + 0.13 * Math.abs(d2) + shine
          )
        );
        if (k && last2.length) {
          tri(last2[k - 1], last2[k], ring4[k]);
          tri(last2[k - 1], ring4[k], ring4[k - 1]);
        }
      }
      last2 = ring4;
    }
    function fin(points) {
      const vs = points.map(([s, h, d2, l]) => vert(s, h, d2, l));
      for (let i = 1; i < vs.length - 1; i++) tri(vs[0], vs[i], vs[i + 1], true);
    }
    fin([
      [-19, -21, 0, 1.3],
      [6, -52, 0, 1.5],
      [12, -55, 0, 1.4],
      [18, -35, 0, 0.9],
      [35, -14, 0, 0.7]
    ]);
    fin([
      [54, -11, 0, 1],
      [70, -26, 0, 1.45],
      [81, -8, 0, 0.8]
    ]);
    for (const side of [-1, 1]) {
      const flap = sin17(t * 1.55 + side * 0.38) * 6;
      fin([
        [-64, 7, side * 26, 1.17],
        [-51, 13, side * 49, 1.2],
        [-7, 33 + flap, side * 89, 0.98],
        [3, 40 + flap, side * 88, 0.75],
        [-22, 21, side * 38, 0.62],
        [-34, 7, side * 19, 0.72]
      ]);
      fin([
        [24, 10, side * 11, 1],
        [54, 25, side * 28, 0.92],
        [59, 24, side * 27, 0.72],
        [48, 9, side * 8, 0.8]
      ]);
    }
    fin([
      [109, 0, 0, 1],
      [127, -19, 0, 1.25],
      [155, -48, 0, 1.4],
      [150, -30, 0, 1.2],
      [132, 0, 0, 0.86]
    ]);
    fin([
      [109, 0, 0, 1],
      [132, 0, 0, 0.86],
      [152, 35, 0, 0.72],
      [137, 28, 0, 0.9],
      [119, 11, 0, 1.08]
    ]);
    for (let k = W2; k < pixels.length - W2; k++)
      if (pixels[k] && (!pixels[k - 1] || !pixels[k + 1] || !pixels[k - W2] || !pixels[k + W2]))
        pixels[k] = rgb2(6, 53, 99);
    for (let p2 = 2 * W2; p2 < pixels.length - W2; p2++) {
      if (pixels[p2] && pixels[p2 - W2] && !pixels[p2 - 2 * W2])
        pixels[p2] = rgb2(108, 216, 237);
    }
    ctx.putImageData(frame2, 0, 0);
    const scale = (full ? 1 : 0.81) * (1 + 0.09 * pose2.depth);
    c2.save();
    c2.imageSmoothingEnabled = false;
    c2.drawImage(
      surface2,
      pose2.x - W2 * scale / 2,
      (full ? 344 : 115) + pose2.lift * (full ? 2 : 1) - H2 * scale / 2,
      W2 * scale,
      H2 * scale
    );
    c2.restore();
  }

  // src/ocean.ts
  var { sin: sin18, cos: cos17, PI: PI6 } = Math;
  var bg = new Image();
  var wide2 = new Image();
  wide2.src = "assets/panorama.png";
  bg.src = "assets/ocean.png";
  function school(water2, c2, t, id, height, width) {
    const full = height === 720, near = id === 1;
    for (let j = 0; j < (near ? 19 : 14); j++) {
      let mix4 = function(k) {
        return scout ? scout[k] + (home[k] - scout[k]) * blend : home[k];
      };
      var mix3 = mix4;
      const home = formation(t, id, j), scout = water2.scouts.find((f) => f.id === id && f.j === j);
      const u = Math.min(1, (scout?.returning ?? 0) / 4), blend = u * u * (3 - 2 * u);
      const x = mix4("x") * width / 405, y = mix4("y") * height / 720, phase = j * 8.9;
      const size = (0.85 + sin18(j * 18) * 0.17) * (full ? 1.3 : 0.68) * (near ? 1.1 : 0.81);
      c2.save();
      c2.translate(x, y);
      c2.scale(size, size);
      const face2 = mix4("face");
      c2.rotate(mix4("pitch"));
      c2.scale(Math.sign(face2) * (0.26 + 0.74 * Math.abs(face2)), 1);
      const flick = sin18(phase + t * 10) * 1.8;
      c2.fillStyle = id === 2 ? "#76e8ff" : near ? "#ff9d27" : "#ffdc51";
      c2.beginPath();
      c2.moveTo(-4, 0);
      c2.lineTo(-9, flick - 3);
      c2.lineTo(-7, flick);
      c2.lineTo(-9, flick + 3);
      c2.closePath();
      c2.fill();
      c2.beginPath();
      c2.moveTo(-5, 0);
      c2.lineTo(-2, -2.5);
      c2.lineTo(-3, -3.7);
      c2.lineTo(2, -2.7);
      c2.lineTo(6, 0);
      c2.lineTo(2, 2.7);
      c2.lineTo(-2, 2.1);
      c2.closePath();
      c2.fill();
      if (full) {
        c2.strokeStyle = near ? "#772f487a" : "#084a87a1";
        c2.lineWidth = 0.64;
        c2.stroke();
        c2.fillStyle = id === 2 ? "#bfffff" : "#ffed94";
        c2.fillRect(-6, flick * 0.33 - 0.5, 2, 0.89);
        c2.fillStyle = id === 2 ? "#347fbb" : "#c3523b";
        c2.fillRect(-1, 0, 2.2, 1.5);
        c2.fillRect(1, -1.6, 0.6, 2);
      }
      c2.fillStyle = id === 2 ? "#2588c4" : near ? "#e55c23" : "#eb8b24";
      c2.fillRect(-3, -1, 5, 1);
      c2.fillStyle = "#fff8bc";
      c2.fillRect(-3, -2, 6, 0.82);
      c2.fillRect(-1, 1, 4, 1);
      c2.fillStyle = "#134373";
      c2.fillRect(3, -1, 1.5, 1.5);
      if (full) {
        c2.fillStyle = "#efffff";
        c2.fillRect(3, -1, 0.63, 0.6);
      }
      c2.restore();
    }
  }
  function light(c2, t, width, height) {
    shafts(c2, t, width, height);
    caustics(c2, t, width, height, 0.855);
    plankton(c2, t, width, height);
  }
  function ocean(c2, g2, full = false) {
    const width = full ? c2.canvas.width / 2 : 357, height = full ? 720 : 145, t = g2.time;
    c2.save();
    if (!full) {
      c2.translate(24, 43);
      c2.beginPath();
      c2.roundRect(0, 0, width, height, [23, 23, 2, 2]);
      c2.clip();
    }
    c2.imageSmoothingEnabled = true;
    c2.drawImage(width > height ? wide2 : bg, 0, 0, width, height);
    shafts(c2, t, width, height);
    caustics(c2, t, width, height, 0.865);
    school(g2.mainWater, c2, t, 0, height, width);
    school(g2.mainWater, c2, t, 2, height, width);
    c2.save();
    if (!full) c2.translate(-24, -43);
    else {
      const p = whalePose(t), zoom = Math.min(1.7, width / 405);
      c2.translate(p.x * width / 405, 344);
      c2.scale(zoom, zoom);
      c2.translate(-p.x, -344);
    }
    whale(c2, t, full);
    c2.restore();
    school(g2.mainWater, c2, t, 1, height, width);
    plankton(c2, t, width, height);
    drawFood(c2, g2.mainWater, width, height, t, full && g2.controlsUntil > t);
    if (!full) {
      c2.beginPath();
      c2.roundRect(0, 0, width, height, [23, 23, 2, 2]);
      c2.lineWidth = 3;
      c2.strokeStyle = "#60def7";
      c2.stroke();
      c2.fillStyle = "#081e46b5";
      c2.fillRect(284, 119, 69, 22);
      c2.font = 'bold 12px "Microsoft YaHei"';
      c2.textAlign = "center";
      c2.textBaseline = "middle";
      c2.fillStyle = "#fff7ce";
      c2.fillText("\u5168\u5C4F\u89C2\u8D4F", 318, 130);
    } else if (g2.controlsUntil > t) {
      c2.globalAlpha = Math.min(1, (g2.controlsUntil - t) * 2);
      c2.fillStyle = "#062743c9";
      c2.beginPath();
      c2.roundRect(15, 18, 105, 40, 12);
      c2.fill();
      c2.fillStyle = "white";
      c2.textAlign = "center";
      c2.textBaseline = "middle";
      c2.font = 'bold 15px "Microsoft YaHei"';
      c2.fillText("\u2039  \u8FD4\u56DE\u5C55\u5385", 67, 38);
      c2.font = '13px "Microsoft YaHei"';
      c2.fillStyle = "#05264caf";
      c2.beginPath();
      c2.roundRect(width / 2 - 71, 670, 142, 30, 12);
      c2.fill();
      c2.fillStyle = "white";
      c2.fillText("\u8F7B\u89E6\u753B\u9762\u9690\u85CF\u6309\u94AE", width / 2, 685);
    }
    c2.restore();
  }

  // src/atlas.ts
  var backdrop = new Image();
  backdrop.src = "assets/panorama.png";
  var icons2 = entries.map((_, i) => {
    let f = new Fish(i, 0, 0, 1);
    f.size = 1;
    return f;
  });
  var navy3 = "#071f42";
  var paper = "#fff0c6";
  var gold4 = "#ffce62";
  var aqua2 = "#73f4e4";
  function txt(c2, s, x, y, size = 14, color = paper) {
    c2.fillStyle = color;
    c2.textAlign = "center";
    c2.textBaseline = "middle";
    c2.font = "bold " + size + 'px "Microsoft YaHei",sans-serif';
    c2.fillText(s, x, y);
  }
  function panel(c2, x, y, w, h, fill, stroke = navy3) {
    c2.fillStyle = fill;
    c2.strokeStyle = stroke;
    c2.lineWidth = 2;
    c2.beginPath();
    c2.roundRect(x, y, w, h, 6);
    c2.fill();
    c2.stroke();
    c2.fillStyle = "#ffffff22";
    c2.fillRect(x + 4, y + 2, w - 8, 2);
  }
  function region(c2, zone, time) {
    if (!zone) return;
    c2.fillStyle = zone === 1 ? "#b126aa3b" : "#009c6d53";
    c2.fillRect(0, 108, 405, 612);
    for (let i = 0; i < 12; i++) {
      const side = i % 2 === 0 ? 1 : -1;
      ornament(
        c2,
        zone === 1 ? i % 3 ? 0 : 3 : i % 3 ? 1 : 4,
        202 + side * (156 + Math.sin(i * 7) * 34),
        455 + 17 * i,
        (zone === 1 ? 0.52 : 1.18) + 0.23 * Math.sin(i * 4),
        time + i
      );
    }
  }
  var Atlas = class {
    constructor(g2) {
      this.g = g2;
      this.model.size = 1;
    }
    g;
    page = "closed";
    card = false;
    index = 0;
    rare = false;
    model = new Fish(0, 172, 236, 1);
    select(i) {
      this.index = i;
      if (i === total) this.rare = false;
      this.model = new Fish(i + (this.rare ? total : 0), 172, 236, 1);
      this.model.size = 1;
    }
    step(dt) {
      if (this.page === "book" && this.index !== total)
        this.model.update(dt, [this.model], false, () => {
        });
    }
    close() {
      if (this.card) {
        this.card = false;
        return;
      }
      this.page = "closed";
    }
    down(x, y) {
      if (this.card) {
        this.card = false;
        return;
      }
      if (this.page === "book" && this.index !== total && x > 205 && y >= 97 && y < 144 && this.g.save.best?.[this.model.k]) {
        this.card = true;
        return;
      }
      if (y < 65 && x < 92) {
        this.close();
        return;
      }
      if (this.page === "map") {
        const z = Math.floor((y - 132) / 165);
        if (z >= 0 && z < 3 && x > 20 && x < 385 && y - 132 - z * 165 < 146)
          this.g.goFishing(z);
        return;
      }
      if (y < 65 && x > 303) {
        this.select(this.index === total ? 0 : total);
        return;
      }
      if (y >= 284 && y < 333 && this.index !== total) {
        this.rare = x > 202;
        this.select(this.index);
        return;
      }
      if (y >= 384 && y <= 432 && this.index !== total) {
        const zones = entries[this.index].zones;
        for (let j = 0; j < zones.length; j++)
          if (Math.abs(x - 162 - j * 143) < 69) this.g.goFishing(zones[j]);
        return;
      }
      const col = Math.floor((x - 12) / 96), row = Math.floor((y - 459) / 78);
      if (row >= 0 && row < 3 && col >= 0 && col < 4) this.select(row * 4 + col);
    }
    render(c2) {
      const g2 = this.g, s = discovered(g2.save), t = g2.time;
      c2.save();
      c2.fillStyle = navy3;
      c2.fillRect(0, 0, 405, 720);
      panel(c2, 12, 14, 73, 38, paper);
      txt(c2, "\u2039 \u5C55\u5385", 48, 33, 15, navy3);
      if (this.page === "map") {
        txt(c2, "\u9009\u62E9\u6D77\u57DF", 203, 35, 21);
        txt(c2, "\u6BCF\u7247\u6D77\u57DF\u90FD\u6709\u4E13\u5C5E\u9C7C\u79CD\u548C\u7A00\u6709\u82B1\u8272", 202, 91, 14, aqua2);
        seas.forEach((name, z) => {
          const y = 132 + 165 * z;
          panel(
            c2,
            18,
            y,
            369,
            145,
            ["#15547d", "#553963", "#105c62"][z],
            "#eac689"
          );
          txt(c2, name, 101, y + 28, 18);
          txt(c2, "\u51FA\u53D1  \u203A", 339, y + 28, 16, gold4);
          const ids = entries.map((e2, i) => e2.zones.includes(z) ? i : -1).filter((i) => i >= 0);
          ids.forEach((id2, j) => {
            const f = icons2[id2];
            f.k = id2;
            sampleSwim(f, t, 1, j);
            paintFish(c2, f, 22 + (j + 0.5) * 361 / ids.length, y + 77, 0.82);
            txt(
              c2,
              entries[id2].name,
              22 + (j + 0.5) * 361 / ids.length,
              y + 115,
              ids.length > 6 ? 10 : 11
            );
          });
        });
        txt(c2, "\u8D77\u9C7C\u540E\u81EA\u52A8\u6536\u5F55\uFF0C\u653E\u751F\u4E5F\u4F1A\u4FDD\u7559\u7EAA\u5F55", 202, 662, 14);
        c2.restore();
        return;
      }
      const guest = this.index === total, e = entries[this.index], id = this.model.k;
      if (this.card && g2.save.best?.[id]) {
        txt(c2, "\u6700\u9AD8\u5206\u6536\u85CF\u5361", 202, 56, 22, gold4);
        face(c2, g2.save.best[id], icons2[this.index], t, 4, false, false);
        txt(c2, "\u8F7B\u89E6\u8FD4\u56DE\u56FE\u9274", 202, 619, 16, aqua2);
        c2.restore();
        return;
      }
      txt(c2, "\u6D77\u6D0B\u56FE\u9274", 202, 33, 21);
      panel(c2, 313, 14, 80, 38, gold4);
      txt(c2, guest ? "\u9C7C\u79CD" : "\u9CB8\u9CA8", 353, 33, 15, navy3);
      txt(
        c2,
        "\u9C7C\u79CD  " + speciesCount(s) + " / 12     \xB7     \u7A00\u6709\u82B1\u8272  " + s.slice(total).filter(Boolean).length + " / 12",
        202,
        75,
        14,
        aqua2
      );
      c2.save();
      c2.beginPath();
      c2.roundRect(13, 97, 379, 180, 9);
      c2.clip();
      c2.drawImage(backdrop, 12, 96, 381, 182);
      c2.translate(0, 96);
      light(c2, t, 405, 180);
      if (guest) {
        c2.translate(202, 92);
        c2.scale(0.82, 0.82);
        c2.translate(-202, -344);
        whale(c2, t, true);
      } else {
        let f = this.model;
        paintFish(
          c2,
          f,
          202 + (f.x - 202) * 0.47,
          93 + (f.y - 232) * 0.16,
          this.index === 6 ? 2.45 : this.index === 8 ? 2.75 : this.index === 10 ? 2.86 : 3.22
        );
      }
      c2.restore();
      panel(c2, 23, 105, guest ? 88 : 100, 24, "#082644cf");
      txt(
        c2,
        guest ? "\u9547\u9986\u751F\u7269" : s[id] ? g2.save.stock[id] ? "\u5728\u9986 \xD7 " + g2.save.stock[id] : "\u5DF2\u6536\u5F55 \xB7 \u653E\u751F" : "\u672A\u6536\u5F55 \xB7 \u9884\u89C8",
        guest ? 67 : 73,
        117,
        12,
        guest || s[id] ? gold4 : paper
      );
      const best = g2.save.best?.[id];
      if (!guest && best) {
        panel(c2, 215, 105, 166, 24, "#082644e6");
        txt(
          c2,
          ranks[quality(best.score)] + " \xB7 \u6700\u9AD8 " + best.score + " \u5206 \u203A",
          298,
          117,
          13,
          gold4
        );
      }
      if (!guest) {
        for (let j = 0; j < 2; j++) {
          const active = !!j === this.rare;
          panel(
            c2,
            14 + j * 191,
            289,
            186,
            39,
            active ? gold4 : "#183e61",
            active ? "#fff1bc" : "#38698a"
          );
          txt(
            c2,
            j ? "\u2726 " + e.alt + " \xB7 \u7A00\u6709" : "\u539F\u8272",
            107 + j * 191,
            309,
            15,
            active ? navy3 : paper
          );
        }
      } else txt(c2, "\u6D77\u98CE\u6C34\u65CF\u9986  \xB7  \u4E3B\u7F38\u5E38\u9A7B", 202, 308, 15, gold4);
      panel(c2, 12, 339, 381, 105, paper, "#d9a049");
      txt(c2, guest ? "\u9CB8\u9CA8" : e.name, 86, 359, 19, navy3);
      txt(
        c2,
        guest ? "\u89C2\u8D4F\u9650\u5B9A" : "No. " + String(this.index + 1).padStart(2, "0"),
        333,
        359,
        13,
        "#725233"
      );
      txt(
        c2,
        guest ? "\u7F13\u6162\u5DE1\u6E38\uFF0C\u8F6C\u5411\u65F6\u5C3E\u9CCD\u8DDF\u7740\u8EAB\u4F53\u6446\u52A8\u3002" : e.habit,
        202,
        382,
        14,
        navy3
      );
      txt(c2, "\u51FA\u6CA1\u6D77\u57DF", 56, 414, 13, navy3);
      if (guest) txt(c2, "\u6D77\u98CE\u6C34\u65CF\u9986\u4E3B\u7F38 \xB7 \u4E0D\u53EF\u6355\u6349", 238, 414, 14, navy3);
      else
        e.zones.forEach((z, j) => {
          panel(c2, 96 + j * 143, 397, 132, 35, "#134867");
          txt(c2, seas[z] + "  \u203A", 162 + j * 143, 415, 14, aqua2);
        });
      entries.forEach((e2, i) => {
        const x = 14 + i % 4 * 96, y = 460 + Math.floor(i / 4) * 78;
        const known = s[i] || s[i + total], active = i === this.index;
        panel(
          c2,
          x,
          y,
          89,
          71,
          active ? "#205878" : "#112e50",
          active ? gold4 : "#305573"
        );
        let f = icons2[i];
        f.k = i + (this.rare ? total : 0);
        sampleSwim(f, t, 1, i);
        paintFish(c2, f, x + 45, y + 27, 0.94);
        txt(c2, e2.name, x + 45, y + 57, 13, known ? paper : "#a4c2dc");
        if (known)
          txt(
            c2,
            s[i + total] ? "\u2726" : "\u2713",
            x + 77,
            y + 12,
            14,
            s[i + total] ? gold4 : aqua2
          );
      });
      txt(
        c2,
        "\u70B9\u6D77\u57DF\u51FA\u53D1     \xB7     \u2713 \u5DF2\u6536\u5F55     \u2726 \u5DF2\u6536\u5F55\u7A00\u6709\u82B1\u8272",
        202,
        704,
        12,
        aqua2
      );
      c2.restore();
    }
  };

  // src/appeal.ts
  function appeal(k, score = 0) {
    const species2 = speciesPoints[baseId(k)] >= 350 ? 12 : 0;
    const colour = k >= total ? 16 : 0;
    const grade = score >= 640 ? 6 + Math.floor((score - 640) / 20) : 0;
    return { species: species2, colour, grade, points: species2 + colour + grade };
  }
  function survey(save) {
    const varieties = /* @__PURE__ */ new Set();
    const tanks = (save.exhibits ?? []).map((e) => {
      let power = 0;
      const fish = e.residents.map((id, slot) => {
        varieties.add(baseId(id));
        const score = e.scores?.[slot] ?? 0;
        const a2 = appeal(id, score);
        power += a2.points;
        return { id, score, slot, ...a2 };
      });
      const star = fish.filter((f) => f.points > 0).sort((a2, b2) => b2.points - a2.points || b2.score - a2.score)[0];
      return { power, star, fish };
    });
    return {
      tanks,
      appeal: tanks.reduce((n, t) => n + t.power, 0),
      diversity: Math.max(0, varieties.size - 3)
    };
  }
  var Reputation = class {
    constructor(save) {
      this.save = save;
      this.display = survey(save);
      save.press ??= 0;
      save.premium ??= 0;
      save.starPhotos ??= 0;
    }
    save;
    display;
    fade = 0;
    refresh() {
      this.display = survey(this.save);
      if (!this.display.appeal) {
        this.save.press = 0;
        this.fade = 0;
      }
    }
    power(i) {
      return this.display.tanks[i]?.power ?? 0;
    }
    get buzz() {
      return this.save.press ?? 0;
    }
    get value() {
      return Math.min(100, this.display.appeal + this.buzz);
    }
    get premium() {
      return Math.ceil(this.value / 10);
    }
    get base() {
      return this.save.tanks.reduce((n, t) => n + t.level, 0) + this.display.diversity;
    }
    get price() {
      return this.base + this.premium;
    }
    get flow() {
      return 1 + this.value * 0.01;
    }
    tick(dt) {
      if (this.buzz > 0 && (this.fade += dt) >= 8) {
        this.fade = 0;
        this.save.press = this.buzz - 1;
      }
    }
    photo(i) {
      if (!this.power(i)) return;
      this.save.starPhotos++;
      this.save.press = Math.min(15, this.buzz + 2);
    }
    get report() {
      return {
        popularity: this.value,
        photoBuzz: this.buzz,
        basePrice: this.base,
        premium: this.premium,
        flow: this.flow,
        ...this.display
      };
    }
  };

  // src/hall.ts
  var X2 = (col) => 46 + 26 * col;
  var Y2 = (row) => 222 + 26 * row;
  var cell = (col, row) => row * 13 + col;
  var start = cell(4, 10);
  var exit = cell(10, 10);
  var front = (t) => cell(t.col, t.row + 1);
  var position = (i) => ({ x: X2(i % 13), y: Y2(Math.floor(i / 13)) });
  var occupied = (i, ts) => ts.some(
    (t) => Math.abs(i % 13 - t.col) <= 1 && Math.floor(i / 13) <= t.row && Math.floor(i / 13) >= t.row - 1
  );
  function path2(from, to, ts) {
    const parents = /* @__PURE__ */ new Map([[from, -1]]), queue = [from];
    for (const i of queue) {
      if (i === to) {
        const route = [];
        for (let j = i; j !== from; j = parents.get(j)) route.unshift(j);
        return route;
      }
      for (const j of [i - 13, i + 1, i - 1, i + 13]) {
        if (j < 0 || j >= 143 || Math.abs(j % 13 - i % 13) > 1 || parents.has(j) || occupied(j, ts))
          continue;
        queue.push(j);
        parents.set(j, i);
      }
    }
    return null;
  }
  var Guest = class {
    constructor(id, x, y) {
      this.id = id;
      this.x = x;
      this.y = y;
      this.sx = x;
      this.sy = y;
    }
    id;
    x;
    y;
    excited = false;
    extra = false;
    phase = "queue";
    timer = 0;
    route = [];
    slot = -1;
    target = -1;
    visited = [];
    stride = 0;
    age = 0;
    elapsed = 0;
    pace = 0;
    facing = 0;
    front = 0;
    approach = 0;
    gaze = 0;
    sx;
    sy;
    travelled = 0;
    // Keep the route authoritative; the illustrated body follows through corners.
    animate(dt, crowd, tanks) {
      const ease2 = (speed) => 1 - Math.exp(-speed * dt);
      this.age += dt;
      this.elapsed += dt;
      this.pace += ((this.travelled > 0 ? 1 : 0) - this.pace) * ease2(this.travelled ? 17 : 13);
      this.stride += this.travelled * (Math.PI / (this.id % 4 === 2 ? 10.7 : 12.8));
      this.travelled = 0;
      this.facing += ((Math.abs(this.dir) === 1 ? this.dir : 0) - this.facing) * ease2(15);
      this.front += ((this.dir === 2 ? 1 : 0) - this.front) * ease2(15);
      this.approach += ((this.phase === "watch" || this.phase === "photo" ? 1 : 0) - this.approach) * ease2(6);
      let sideX = 0, sideY = 0;
      if (this.phase === "walk" || this.phase === "leave") {
        for (const tank2 of tanks) {
          const dx = this.x - X2(tank2.col), dy = this.y - Y2(tank2.row);
          const gap = Math.abs(dx);
          if (gap >= 50 && gap < 64 && dy < 23 && dy > -95)
            sideX += Math.sign(dx) * (64 - gap) * Math.min(1, (23 - dy) / 25, (dy + 95) / 21);
        }
        for (const other of crowd) {
          if (other === this) continue;
          const dx = this.x - other.x, dy = this.y - other.y;
          const near = clamp(1 - (dx * dx + dy * dy) / 1444, 0, 1);
          if (!near) continue;
          const still = other.phase === "watch" || other.phase === "photo";
          const room = still ? 24 : 12;
          if (Math.abs(this.dir) === 1) {
            sideY += (Math.abs(dy) > 10 ? Math.sign(dy) : still ? 1 : this.dir) * near * room;
          } else {
            sideX += (Math.abs(dx) > 10 ? Math.sign(dx) : still ? other.x > 202 ? -1 : 1 : this.dir === 0 ? 1 : -1) * near * room;
          }
        }
      }
      this.sx += (this.x + clamp(sideX, -21, 21) - this.sx) * ease2(16);
      this.sy += (this.y + clamp(sideY, -20, 23) - this.sy) * ease2(16);
    }
    dir = 0;
    set(phase, time = 0) {
      this.elapsed = 0;
      this.phase = phase;
      this.timer = time;
    }
    get tile() {
      return cell(
        clamp(Math.round((this.x - 46) / 26), 0, 12),
        clamp(Math.round((this.y - 222) / 26), 0, 10)
      );
    }
    walk(x, y, dt) {
      const dx = x - this.x, dy = y - this.y, d2 = Math.hypot(dx, dy), speed = dt * (54 + this.id % 4 * 5);
      this.travelled += Math.min(d2, speed);
      if (d2 <= speed) {
        this.x = x;
        this.y = y;
        return true;
      }
      this.dir = Math.abs(dx) > Math.abs(dy) ? Math.sign(dx) : dy < 0 ? 0 : 2;
      this.x += speed * dx / d2;
      this.y += speed * dy / d2;
      return false;
    }
  };
  var Hall = class {
    constructor(g2) {
      this.g = g2;
      const s = g2.save;
      s.tanks ??= [
        { col: 2, row: 4, level: 1 },
        { col: 10, row: 4, level: 1 }
      ];
      s.tickets ??= 0;
      s.photos ??= 0;
      this.rep = new Reputation(s);
      for (let i = 0; i < 3; i++)
        this.guests.push(new Guest(this.counter++, 141, 529 + 36 * i));
      for (let i = 0; i < 3; i++) {
        const v = new Guest(
          this.counter++,
          X2(i === 2 ? 6 : this.tanks[i].col),
          i === 2 ? Y2(0) : Y2(this.tanks[i].row + 1)
        );
        v.target = i === 2 ? -1 : i;
        v.slot = v.tile;
        v.set("watch", 1 + i);
        this.guests.push(v);
      }
    }
    g;
    rep;
    reportOpen = false;
    flashes = [];
    guests = [];
    counter = 0;
    arrival = 0;
    selected = -1;
    preview = null;
    grab = null;
    floats = [];
    get tanks() {
      return this.g.save.tanks;
    }
    get price() {
      return this.rep.price;
    }
    get cost() {
      return 30 + 15 * (this.tanks.length - 2);
    }
    get active() {
      return this.tanks[this.selected];
    }
    get valid() {
      const p = this.preview;
      if (!p) return false;
      const others = this.tanks.filter((_, i) => i !== this.selected);
      if (others.some(
        (t) => Math.abs(t.col - p.col) < 4 && Math.abs(t.row - p.row) < 4
      ))
        return false;
      const ts = [...others, p];
      return [exit, cell(6, 0), ...ts.map(front)].every(
        (i) => path2(start, i, ts) !== null
      );
    }
    cancel() {
      this.reportOpen = false;
      this.preview = null;
      this.selected = -1;
      this.grab = null;
    }
    spend(n) {
      if (this.g.save.coins < n) {
        this.g.note("\u8FD8\u5DEE " + (n - this.g.save.coins) + " \u91D1\u5E01");
        return false;
      }
      this.g.save.coins -= n;
      return true;
    }
    place() {
      if (!this.valid || !this.preview) return this.g.note("\u8BF7\u7559\u51FA\u89C2\u8D4F\u901A\u9053");
      if (this.selected === this.tanks.length && !this.spend(this.cost)) return;
      this.tanks[this.selected] = this.preview;
      this.g.exhibits.sync();
      for (const v of this.guests) {
        if (!["walk", "watch", "photo", "leave"].includes(v.phase)) continue;
        if (occupied(v.tile, this.tanks)) {
          const q = position(front(this.preview));
          v.x = q.x;
          v.y = q.y;
        }
        this.route(v, v.phase === "leave" ? -2 : v.target);
      }
      this.cancel();
      this.g.persist();
      this.g.note("\u5C55\u7F38\u5DF2\u5C31\u4F4D");
    }
    build() {
      this.selected = this.tanks.length;
      for (let row of [8, 3, 4, 5, 6, 7])
        for (let col of [6, 2, 10, 1, 5, 9, 3, 7, 11, 4, 8]) {
          this.preview = { row, col, level: 1 };
          if (this.valid) return;
        }
      this.cancel();
      this.g.note("\u573A\u5730\u5DF2\u6EE1\uFF0C\u5148\u8C03\u6574\u5C55\u7F38\u4F4D\u7F6E");
    }
    down(x, y, id) {
      if (y >= 642) {
        if (this.preview) {
          if (x < 200) this.cancel();
          else this.place();
          return;
        }
        if (this.active) {
          if (x < 98) this.cancel();
          else if (x < 200) this.preview = { ...this.active };
          else if (this.active.level < 3 && this.spend(25 * this.active.level)) {
            this.active.level++;
            this.g.persist();
            this.g.note("\u5347\u7EA7\u6210\u529F \xB7 \u7968\u4EF7 +1");
          }
        } else if (x < 201) this.build();
        else this.g.goFishing();
        return;
      }
      const hit = this.tanks.findIndex(
        (t) => Math.abs(X2(t.col) - x) < 49 && y > Y2(t.row) - 86 && y < Y2(t.row) + 9
      );
      if (this.preview) {
        const on = Math.abs(X2(this.preview.col) - x) < 49 && Math.abs(Y2(this.preview.row) - 38 - y) < 48;
        this.grab = {
          x,
          y,
          dx: on ? X2(this.preview.col) - x : 0,
          dy: on ? Y2(this.preview.row) - y : 38,
          id
        };
        this.move(x, y, id);
        return;
      }
      this.selected = hit;
      if (this.active)
        this.grab = {
          x,
          y,
          dx: X2(this.active.col) - x,
          dy: Y2(this.active.row) - y,
          id
        };
    }
    move(x, y, id) {
      const a2 = this.grab;
      if (!a2 || a2.id !== id) return;
      if (!this.preview && Math.hypot(x - a2.x, y - a2.y) < 6) return;
      this.preview = {
        level: this.preview?.level ?? this.active.level,
        col: clamp(Math.round((x + a2.dx - 46) / 26), 1, 11),
        row: clamp(Math.round((y + a2.dy - 222) / 26), 3, 8)
      };
    }
    // Reserve a reachable viewing tile for the whole approach and visit.
    options(target2, v) {
      const goal = target2 < 0 ? cell(6, 0) : front(this.tanks[target2]);
      return [goal, goal - 1, goal + 1].filter(
        (slot) => !occupied(slot, this.tanks) && !this.guests.some((o) => o !== v && o.slot === slot)
      );
    }
    route(v, target2) {
      v.target = target2;
      v.set(target2 === -2 ? "leave" : "walk");
      const goal = target2 === -2 ? exit : target2 === -1 ? cell(6, 0) : front(this.tanks[target2]);
      v.excited = false;
      if (target2 !== -2) {
        for (const tile of this.options(target2, v)) {
          const steps = path2(v.tile, tile, this.tanks);
          if (steps) {
            v.slot = tile;
            v.route = [v.tile, ...steps];
            return;
          }
        }
        return this.route(v, -2);
      }
      v.slot = -1;
      v.route = [v.tile, ...path2(v.tile, goal, this.tanks) ?? []];
    }
    next(v) {
      v.extra = false;
      if (v.visited.length >= 2) {
        this.route(v, -2);
        return;
      }
      let pick2 = -2, max4 = -Infinity;
      for (const i of [-1, ...this.tanks.map((_, i2) => i2)]) {
        if (v.visited.includes(i) || i >= 0 && this.g.save.exhibits?.[i]?.residents.length === 0)
          continue;
        const free = this.options(i, v).length;
        if (!free) continue;
        const preference = Math.sin(
          v.id * 17.44 + (i + 2) * 6.91 + v.visited.length * 2.7
        );
        const interest = this.rep.power(i) * 0.18 + free * 1.05 + preference * 1.58;
        if (interest > max4) {
          pick2 = i;
          max4 = interest;
        }
      }
      this.route(v, pick2);
    }
    step(dt) {
      if (this.preview) return;
      this.rep.tick(dt);
      for (const f of this.flashes) f.age += dt;
      while (this.flashes[0]?.age > 1.02) this.flashes.shift();
      this.floats = this.floats.filter((f) => (f.life -= dt) > 0);
      const queue = this.guests.filter(
        (v) => v.phase === "queue" || v.phase === "pay"
      );
      if ((this.arrival -= dt) <= 0 && queue.length < 3 && this.guests.length < 13 + Math.ceil(this.rep.value * 0.09)) {
        this.guests.push(new Guest(this.counter++, 141, 660));
        this.arrival = 2.5 / this.rep.flow;
      }
      for (const v of this.guests) {
        v.timer -= dt;
        if (v.target >= 0 && this.g.save.exhibits?.[v.target]?.residents.length === 0 && ["walk", "watch", "photo"].includes(v.phase)) {
          v.visited.push(v.target);
          this.next(v);
        }
        switch (v.phase) {
          case "queue": {
            const i = queue.indexOf(v);
            if (i < 0) break;
            if (v.walk(141, 529 + 36 * i, dt) && i === 0) {
              v.dir = -1;
              v.set("pay", 1.65 / this.rep.flow);
            }
            break;
          }
          case "pay":
            if (v.timer <= 0) {
              this.g.save.premium += this.rep.premium;
              this.g.save.coins += this.price;
              this.g.save.tickets++;
              this.g.persist();
              this.floats.push({
                x: 84,
                y: 473,
                text: "+" + this.price,
                life: 1.2
              });
              v.set("enter");
            }
            break;
          case "enter":
            if (v.walk(X2(4), Y2(10), dt)) this.next(v);
            break;
          case "walk":
          case "leave": {
            if (v.route.length) {
              const q = position(v.route[0]);
              if (v.walk(q.x, q.y, dt)) v.route.shift();
            } else if (v.phase === "leave") v.set("out");
            else {
              v.dir = 0;
              v.set(
                "watch",
                1.8 + v.id % 3 * 0.4 + Math.min(1.65, this.rep.power(v.target) * 0.06)
              );
            }
            break;
          }
          case "watch":
            if (v.timer <= 0) {
              v.set("photo", 1.35);
            }
            break;
          case "photo":
            if (v.timer <= 0.69 && v.timer + dt > 0.69) {
              const before = this.rep.buzz;
              this.rep.photo(v.target);
              if (this.rep.power(v.target) > 0)
                this.flashes.push({
                  x: v.sx,
                  y: v.sy - 49,
                  gain: this.rep.buzz - before,
                  age: 0
                });
              this.g.save.photos++;
              this.g.persist();
            }
            if (v.timer <= 0) {
              if (!v.extra && this.rep.power(v.target) >= 16 && v.id % 3 === 0) {
                v.extra = true;
                v.set("watch", 0.82);
                break;
              }
              v.visited.push(v.target);
              this.next(v);
            }
            break;
          case "out":
            v.walk(X2(10), 672, dt);
            break;
        }
        if (v.phase === "watch" || v.phase === "photo") {
          const star = this.rep.display.tanks[v.target]?.star;
          v.excited = !!star;
          const fish = this.g.exhibits.groups[v.target];
          const focus = v.target < 0 ? whalePose(this.g.time).x : fish?.length ? fish[star?.slot ?? v.id % fish.length].x : 202;
          const view = v.target < 0 ? focus : X2(this.tanks[v.target].col) + (focus - 202) * 0.18;
          v.gaze += (Math.tanh((view - v.x) / 23) - v.gaze) * (1 - Math.exp(-dt * 4));
        }
        v.animate(dt, this.guests, this.tanks);
      }
      this.guests = this.guests.filter((v) => v.y < 670);
    }
  };

  // src/game.ts
  var { hypot: hypot5, sin: sin19, cos: cos18, random: random3 } = Math;
  function netPose(n, p) {
    const t = n.age - n.flight;
    const smooth2 = (v) => {
      v = clamp(v, 0, 1);
      return v * v * (3 - 2 * v);
    };
    const out = smooth2(n.age / n.flight), back = smooth2((t - 0.28) / 0.68);
    const k = out * (1 - back);
    let fx = 0, fy = 0;
    for (const f of n.hits) {
      fx += f.pulse * cos18(f.beat) * 4;
      fy += f.pulse * sin19(f.beat) * 5;
    }
    const weight = Math.sqrt(n.hits.length || 1);
    return {
      x: p.x + (n.x - p.x) * k + fx / weight,
      y: p.y + (n.y - p.y) * k + fy / weight,
      back,
      r: 9 + (n.r - 9) * out * (1 - 0.46 * smooth2(t / 0.55) - 0.54 * back)
    };
  }
  function catchPose(n, p, i) {
    const { x, y, back, r: r2 } = netPose(n, p), f = n.hits[i];
    const a2 = clamp((n.age - n.flight) / 0.32, 0, 1), offset = (1 - a2) ** 2;
    const spread = n.hits.length > 1 ? r2 * 0.52 : 0, theta = i * 2 * Math.PI / n.hits.length;
    return {
      x: x + (f.x - n.x) * offset + cos18(theta) * spread * (1 - offset) + cos18(f.beat) * f.pulse * 6,
      y: y + (f.y - n.y) * offset + sin19(theta) * spread * (1 - offset),
      scale: 1 - back * 0.68 - a2 * 0.16
    };
  }
  var key = "seabreeze-v1";
  function load() {
    try {
      const s = JSON.parse(localStorage.getItem(key) || "null");
      if (s) {
        s.stock = kinds.map((_, i) => s.stock[i] ?? 0);
        return s;
      }
    } catch {
    }
    return { coins: 0, level: 0, stock: kinds.map(() => 0) };
  }
  var Game = class {
    waters = [];
    mainWater = new Feeding(true);
    ratio = 1;
    get water() {
      return this.exhibits.index < 0 ? this.mainWater : this.tankWater(this.exhibits.index);
    }
    tankWater(i) {
      return this.waters[i] ??= new Feeding();
    }
    sound = new FishingSound(this);
    effects = new Feedback(this);
    fishing = new Fishing();
    goFishing(z = this.outfit.kit.zone) {
      this.effects.clear();
      this.fishing.enter(this.atlas.page === "book");
      this.atlas.close();
      this.hall.cancel();
      this.outfit.screen = null;
      const changed = this.outfit.kit.zone !== z;
      this.outfit.choose(z);
      if (changed) this.persist();
      this.until = 0;
    }
    returnFromFishing() {
      this.fishing.open = false;
      if (this.fishing.fromBook) this.atlas.page = "book";
    }
    atlas = new Atlas(this);
    zone = 0;
    watching = false;
    controlsUntil = 0;
    save = load();
    outfit = new Outfit(this);
    hall = new Hall(this);
    exhibits = new Exhibits(this);
    sea = true;
    time = 0;
    oxygen = 120;
    bag = [];
    fish = [];
    net = null;
    player = { x: 194, y: 360, vx: 0, vy: 0, dir: 1 };
    move = { x: 0, y: 0 };
    aim = null;
    charge = 0;
    particles = [];
    ripples = [];
    msg = "";
    until = 0;
    audio;
    nursery = new Nursery(this);
    landing = new Landing(this);
    constructor() {
      this.sea = false;
      this.refreshFish();
      this.landing.resume();
    }
    refreshFish() {
      this.fish = [];
      this.exhibits.sync();
    }
    get radius() {
      return 40 + this.save.level * 5 + this.charge * 23;
    }
    persist() {
      try {
        localStorage.setItem(key, JSON.stringify(this.save));
      } catch {
        this.note("\u6D4F\u89C8\u5668\u672A\u5F00\u653E\u5B58\u6863");
      }
    }
    note(s) {
      this.msg = s;
      this.until = this.time + 2;
    }
    ping(f) {
      let a2 = this.audio;
      if (!a2 || this.save.quiet || document.hidden) return;
      let o = a2.createOscillator(), g2 = a2.createGain();
      o.frequency.value = f;
      o.frequency.exponentialRampToValueAtTime(f * 1.7, a2.currentTime + 0.13);
      g2.gain.value = 0.07;
      g2.gain.exponentialRampToValueAtTime(1e-3, a2.currentTime + 0.19);
      o.connect(g2).connect(a2.destination);
      o.start(a2.currentTime);
      o.stop(a2.currentTime + 0.2);
    }
    dive(zone = 0) {
      this.atlas.close();
      this.zone = zone;
      this.hall.cancel();
      this.sea = true;
      this.oxygen = 120;
      this.bag = [];
      this.until = 0;
      this.player.x = 194;
      this.player.y = 360;
      this.fish = spawn(population(zone), true);
    }
    dock() {
      if (this.net) for (const f of this.net.hits) this.bag.push(f.k);
      this.ripples = [];
      this.sea = false;
      this.net = null;
      this.aim = null;
      this.particles = [];
      this.move = { x: 0, y: 0 };
      const rare2 = this.bag.filter((k) => k >= total).length;
      for (let k of this.bag) this.save.stock[k]++;
      this.note(
        (this.oxygen <= 0 ? "\u6C27\u6C14\u8017\u5C3D \xB7 " : "") + "\u5DF2\u5165\u6682\u517B\u7BB1  +" + this.bag.length + " \u5C3E" + (rare2 ? " \xB7 \u7A00\u6709 " + rare2 + " \u5C3E" : "")
      );
      this.bag = [];
      this.refreshFish();
      this.persist();
    }
    upgrade() {
      let s = this.save, cost = (s.level + 1) * 25;
      if (s.level >= 4) return;
      if (s.coins < cost) return this.note("\u8FD8\u5DEE " + (cost - s.coins) + " \u91D1\u5E01");
      s.coins -= cost;
      s.level++;
      this.note("\u7F51\u53E3\u534A\u5F84 +5");
      this.persist();
    }
    cast(target2) {
      if (!this.sea || this.net) return;
      if (this.bag.length >= 10) return this.note("\u8FD0\u8F93\u7BB1\u5DF2\u6EE1\uFF0C\u8BF7\u8FD4\u822A");
      const p = this.player, d2 = hypot5(target2.x - p.x, target2.y - p.y);
      if (d2 > 182) return this.note("\u8DDD\u79BB\u592A\u8FDC\uFF0C\u9760\u8FD1\u4E00\u70B9");
      p.dir = target2.x > p.x ? 1 : -1;
      this.net = {
        ...target2,
        age: 0,
        r: this.radius,
        hits: [],
        flight: 0.15 + d2 / 720
      };
      this.ping(155);
    }
    burst = (x, y, drop = false) => {
      if (drop) this.ripples.push({ x, age: 0 });
      for (let i = 0; i < 16; i++)
        this.particles.push({
          x,
          y,
          vx: random3() * 145 - 72,
          vy: -random3() * 145,
          life: 0.4 + random3() * 0.35,
          drop
        });
    };
    updateNet(dt, n) {
      const prev = n.age;
      n.age += dt;
      if (prev < n.flight && n.age >= n.flight) {
        this.burst(n.x, n.y);
        for (let f of this.fish) {
          if (f.air) continue;
          let d2 = hypot5(f.x - n.x, f.y - n.y);
          if (d2 <= n.r && this.bag.length + n.hits.length < 10) {
            n.hits.push(f);
            f.capture();
            f.fear = 1;
          } else if (d2 < n.r + 110) f.flee(n.x, n.y);
        }
        this.ping(n.hits.length ? 510 : 95);
      }
      if (n.age >= n.flight + 0.96) {
        for (let f of n.hits) this.bag.push(f.k);
        this.fish = this.fish.filter((f) => !f.trapped);
        this.note(
          n.hits.length ? Array.from(new Set(n.hits.map((f) => kinds[f.k]))).sort((a2, b2) => b2.length - a2.length).slice(0, 2).join(" \xB7 ") + "  +" + n.hits.length : "\u7A7A\u7F51 \xB7 \u8BD5\u7740\u7784\u51C6\u9C7C\u5934\u524D\u65B9"
        );
        this.net = null;
      }
    }
    step(dt) {
      this.time += dt;
      if (this.fishing.open) {
        this.fishing.tick(dt);
        this.landing.tick(dt);
        this.effects.tick(dt);
      }
      this.nursery.advance(dt);
      this.atlas.step(dt);
      let p = this.player;
      this.mainWater.step(dt, this.time, [], this.watching ? this.ratio : 1);
      this.exhibits.groups.forEach(
        (group, i) => this.tankWater(i).step(
          dt,
          this.time,
          group,
          this.watching && this.exhibits.index === i ? this.ratio : 1
        )
      );
      if (this.sea) {
        this.oxygen -= dt;
        if (this.aim) this.charge = Math.min(1, this.charge + dt * 1.6);
        let a2 = 1 - Math.exp(-dt * 7);
        p.vx += (this.move.x * 156 - p.vx) * a2;
        p.vy += (this.move.y * 156 - p.vy) * a2;
        if (Math.abs(p.vx) > 8 && !this.net) p.dir = Math.sign(p.vx);
        p.x = clamp(p.x + p.vx * dt, 32, 373);
        p.y = clamp(p.y + p.vy * dt, 141, 591);
        if (this.net) this.updateNet(dt, this.net);
        if (this.oxygen <= 0 && !this.net) this.dock();
      } else {
        this.hall.step(dt);
        for (const group of this.exhibits.groups)
          for (const f of group) f.update(dt, group, false, () => {
          });
      }
      for (let f of this.fish)
        f.update(dt, this.fish, this.sea, (x, y) => this.burst(x, y, true));
      this.ripples = this.ripples.filter((r2) => (r2.age += dt) < 0.72);
      for (let f of this.fish) {
        if ((f.recovery > 0.32 || f.pulse > 0.2) && random3() < dt * 22) {
          const source = f.trapped && this.net ? catchPose(this.net, p, this.net.hits.indexOf(f)) : f;
          this.particles.push({
            x: source.x + random3() * 12 - 6,
            y: source.y,
            vx: random3() * 22 - 11,
            vy: -35 - random3() * 38,
            life: 0.35,
            drop: false
          });
        }
      }
      for (let b2 of this.particles) {
        b2.x += dt * b2.vx;
        b2.y += dt * b2.vy;
        b2.vy += b2.drop ? dt * 440 : 0;
        b2.life -= dt;
      }
      this.particles = this.particles.filter(
        (b2) => b2.life > 0 && (!b2.drop || b2.y <= 107)
      );
    }
  };

  // src/fishing/outfitView.ts
  var mint = "#6bffe6";
  var blue = "#164c74";
  var navy4 = "#092444";
  var school2 = entries.map((e, i) => new Fish(i, 0, 0, 1));
  var clear = new Image();
  clear.src = "assets/reef.png";
  function button2(c2, x, y, w, h, title, fill = blue, n = 16) {
    step(c2, x, y, w, h, ink, 5);
    step(c2, x + 2, y + 2, w - 4, h - 6, fill, 4);
    box(c2, x + 6, y + 3, w - 12, 2, "#ffffff70");
    label(
      c2,
      title,
      x + w / 2,
      y + h / 2 - 1,
      n,
      fill === blue || fill === navy4 ? cream : ink
    );
  }
  function icon(c2, tab, i, x, y) {
    const col = colors[tab][i];
    c2.save();
    c2.translate(x, y);
    halo(c2, 0, 0, 32, col + "4a");
    if (tab === 0) {
      line(c2, ink, 6, -22, 20, -6, 2, 8, -10, 21, -16);
      line(c2, col, 3, -22, 20, -6, 2, 8, -10, 21, -16);
      line(c2, "#cd6044", 5, -22, 20, -15, 12);
      for (let j = 0; j < 3; j++) disk(c2, 7 * j + 7, -7 - j * 3, 1.6, cream);
      disk(c2, -5, 11, 7, ink);
      disk(c2, -5, 11, 5, brass);
      disk(c2, -5, 11, 3, blue);
      line(c2, cream, 1, 22, -14, 22, 10);
      step(c2, 19, 9, 7, 10, "#f55838");
      box(c2, 19, 12, 7, 3, cream);
    } else if (tab === 1) {
      c2.rotate(0.25);
      for (let j = -1; j <= 1; j += 2) {
        step(c2, -20, j * 15 - 4, 40, 9, ink);
        step(c2, -18, j * 15 - 2, 36, 5, brass);
      }
      box(c2, -13, -12, 26, 25, ink);
      for (let j = -10; j <= 11; j += 3) {
        box(c2, -12, j, 24, 2.3, col);
        box(c2, -8, j, 5, 1.5, "#ffffffa8");
      }
      line(c2, col, 1.5, 9, 5, 22, 9, 22, 16, 28, 18);
    } else {
      line(c2, cream, 2, 4, -22, 4, 13, 0, 19, -9, 19, -14, 13, -14, 7, -10, 10);
      for (let j = 0; j < 7; j++) {
        const a2 = Math.cos(j * 1.28) * 6, b2 = -13 + j * 3.5;
        disk(c2, a2, b2, 6, ink);
        disk(c2, a2, b2, 5, col);
        disk(c2, a2 - 2, b2 - 2, 1.5, cream);
      }
    }
    c2.restore();
  }
  function map(c2, g2) {
    label(c2, "\u9009\u62E9\u6D77\u57DF", 202, 62, 22, cream);
    for (let z = 0; z < 3; z++) {
      const y = 105 + 173 * z, active = z === g2.zone;
      step(c2, 25, y, 355, 160, active ? brass : ink, 6);
      step(c2, 28, y + 3, 349, 154, navy4, 4);
      if (z) c2.drawImage(horizon(z), 0, 44, 405, 180, 31, y + 6, 343, 88);
      else if (clear.naturalWidth)
        c2.drawImage(
          clear,
          0,
          0,
          clear.width,
          clear.height * 0.15,
          31,
          y + 6,
          343,
          88
        );
      step(c2, 37, y + 12, 123, 33, "#061c43db", 4);
      label(c2, seas[z], 98, y + 29, 18, cream);
      step(c2, 284, y + 51, 82, 34, active ? brass : mint, 3);
      label(c2, active ? "\u5F53\u524D\u6D77\u57DF" : "\u524D\u5F80 \u203A", 325, y + 69, 15, ink);
      const ids = grounds[z].map((v) => v[0]);
      const special = ids.filter((id) => entries[id].zones.length === 1);
      label(
        c2,
        "\u4E13\u5C5E  " + special.map((id) => entries[id].name).join("  \xB7  "),
        202,
        y + 108,
        14,
        brass
      );
      ids.forEach(
        (id, j) => portrait(
          c2,
          school2[id],
          id,
          g2.time + j,
          36 + (j + 0.5) * 337 / ids.length,
          y + 136,
          0.73
        )
      );
    }
    label(c2, "\u9009\u62E9\u4E00\u7247\u6D77\u57DF\uFF0C\u7ACB\u5373\u542F\u822A", 202, 648, 14, mint);
  }
  function locker(c2, g2) {
    const o = g2.outfit, k = o.kit, tab = o.tab, s = o.selected, l = k.levels[tab][s];
    label(c2, "\u9493\u5177\u7BB1", 202, 66, 22, cream);
    disk(c2, 290, 66, 9, "#ab602a");
    disk(c2, 290, 65, 8, brass);
    box(c2, 289, 60, 3, 9, cream);
    label(c2, "" + g2.save.coins, 331, 66, 15, brass);
    categories.forEach(
      (v, j) => button2(c2, 25 + j * 119, 104, 116, 48, v, j === tab ? brass : blue)
    );
    for (let j = 0; j < 3; j++) {
      const y = 165 + j * 100, lv = k.levels[tab][j], active = k.active[tab] === j;
      step(c2, 30, y, 345, 92, j === s ? mint : ink, 5);
      step(c2, 32, y + 2, 341, 88, j === s ? "#17577a" : "#11385c", 4);
      step(c2, 40, y + 10, 70, 70, navy4, 5);
      icon(c2, tab, j, 75, y + 46);
      label(c2, items[tab][j], 172, y + 26, 17, cream);
      label(c2, lv ? "Lv." + lv : "\u672A\u89E3\u9501", 265, y + 26, 14, brass);
      if (active) label(c2, "\u5DF2\u88C5\u5907", 331, y + 26, 14, mint);
      label(c2, description(tab, j, lv), 226, y + 60, 15, "#ccf7ff");
    }
    step(c2, 30, 477, 345, 100, navy4, 5);
    label(
      c2,
      l === 5 ? "\u5DF2\u8FBE\u6EE1\u7EA7" : !l ? "\u89E3\u9501\u540E\u81EA\u52A8\u88C5\u5907" : "\u5347\u7EA7\u81F3 Lv." + (l + 1) + " \u540E\u81EA\u52A8\u88C5\u5907",
      202,
      498,
      15,
      cream
    );
    label(c2, description(tab, s, Math.min(l + 1, 5)), 202, 527, 16, mint);
    label(
      c2,
      o.message || ["\u629B\u7AFF\u524D\u53EF\u66F4\u6362", "\u7EBF\u7EF7\u7D27\u65F6\u4ECD\u9700\u677E\u624B", "\u9C7C\u9975\u53EF\u91CD\u590D\u4F7F\u7528"][tab],
      202,
      555,
      13,
      brass
    );
    button2(
      c2,
      30,
      602,
      136,
      57,
      !l ? "\u672A\u89E3\u9501" : k.active[tab] === s ? "\u5DF2\u88C5\u5907" : "\u88C5\u5907",
      l && k.active[tab] !== s ? mint : blue
    );
    button2(
      c2,
      177,
      602,
      198,
      57,
      l === 5 ? "\u5DF2\u6EE1\u7EA7" : (l ? "\u5347\u7EA7" : "\u89E3\u9501") + " \xB7 " + price(l) + " \u91D1\u5E01",
      l === 5 ? blue : brass
    );
  }
  function outfitView(c2, g2) {
    const o = g2.outfit;
    if (!o.available) return;
    if (!o.screen) {
      button2(c2, 14, 637, 91, 54, "\u6D77\u57DF", blue, 17);
      button2(c2, 300, 637, 91, 54, "\u88C5\u5907", blue, 17);
      return;
    }
    box(c2, 0, 0, 405, 720, "#030f28bb");
    frame(c2, 10, 22, 385, 665, brass, "#103458");
    button2(c2, 30, 46, 79, 40, "\u2039 \u8FD4\u56DE", navy4, 14);
    if (o.screen === "sea") map(c2, g2);
    else locker(c2, g2);
  }

  // src/fishing/ceremony.ts
  var { sin: sin20, cos: cos19, PI: PI7, round: round4 } = Math;
  function orbit(c2, a2, colour, double) {
    if (a2 < -1.04 || a2 > 1.42) return;
    c2.save();
    if (a2 < 0) {
      const k = ease((a2 + 1.04) / 1.04);
      c2.globalAlpha = ease(k * 4);
      for (let j = 0; j < 18; j++) {
        const r2 = (1 - k) * (177 + 31 * sin20(j * 7)), theta = j * 2.4 + k * 3;
        for (let i = 3; i >= 0; i--) {
          const x = round4(202 + (r2 + i * 4) * cos19(theta - i * 0.039)), y = round4(326 + (r2 + i * 4) * sin20(theta - i * 0.039));
          if (i) box(c2, x, y, 2, 2, "#ffe39997");
          else spark(c2, x, y, 4 + j % 4, j % 2 ? cream : colour);
        }
      }
      halo(c2, 202, 326, 102, "#fff3a464");
    } else {
      for (const offset of double ? [0, 0.55] : [0]) {
        const k = sat((a2 - offset) / 0.84);
        if (k <= 0 || k >= 1) continue;
        c2.globalAlpha = sin20(PI7 * k) * 0.92;
        const tint = offset ? "#ffe085" : colour;
        for (let i = 0; i < 16; i++) {
          const theta = i * PI7 / 8 + k * 0.24, r2 = 32 + 300 * (1 - (1 - k) ** 3);
          const x = round4(202 + cos19(theta) * r2), y = round4(281 + sin20(theta) * r2);
          line(
            c2,
            tint,
            1.6,
            x,
            y,
            x - 34 * cos19(theta) * (1 - k),
            y - 34 * sin20(theta) * (1 - k)
          );
          spark(c2, x, y, 8 * (1 - k) + 2, cream);
        }
      }
    }
    c2.restore();
  }
  function flourish(c2, a2, colour) {
    if (a2 < 0.38) return;
    c2.save();
    const k = ease((a2 - 0.38) / 0.55);
    c2.globalAlpha = k;
    for (const s of [-1, 1]) {
      c2.save();
      c2.translate(202 + s * 58, 82);
      c2.scale(s, 1);
      for (let j = 0; j < 5; j++) {
        const x = j * 17 * k, y = -Math.round(j * j * 0.64);
        line(c2, colour, 1.6, x, y, x + 12, y - 3);
        if (j > 0) {
          line(c2, cream, 2, x + 4, y - 1, x, y - 5);
          line(c2, colour, 2, x + 5, y, x + 3, y + 5);
        }
      }
      spark(c2, 91 * k, -15, 6 + sin20(a2 * 5) * 2, cream);
      c2.restore();
    }
    c2.restore();
  }

  // src/fishing/reveal.ts
  var { cos: cos20, sin: sin21, PI: PI8 } = Math;
  var gold5 = "#ffcc66";
  var teal = "#6affe0";
  function button3(c2, x, y, w, text3, fill) {
    step(c2, x, y, w, 54, ink, 6);
    step(c2, x + 2, y + 2, w - 4, 49, fill, 5);
    box(c2, x + 8, y + 4, w - 16, 2, "#ffffff91");
    box(c2, x + 7, y + 45, w - 14, 5, "#05143338");
    label(
      c2,
      text3,
      x + w / 2,
      y + 26,
      17,
      fill === gold5 || fill === teal ? ink : cream
    );
  }
  function choice(c2, g2) {
    const l = g2.landing, p = l.prize, t = g2.time, confirm = l.screen === "confirm", swap = l.screen === "swap";
    frame(c2, 23, 66, 359, 524, hues[quality(p.score)], "#10345a");
    label(
      c2,
      confirm ? "\u653E\u56DE" + seas[g2.zone] + "\uFF1F" : swap ? "\u9009\u62E9\u4E00\u5C3E\u79FB\u56DE\u6682\u517B\u7BB1" : "\u9009\u62E9\u5165\u4F4F\u7684\u9C7C\u7F38",
      202,
      109,
      22,
      cream
    );
    label(c2, kinds[p.id] + "  \xB7  " + p.score + " \u5206", 202, 146, 16, gold5);
    if (confirm) {
      halo(c2, 202, 290, 140, "#47ebff80");
      portrait(c2, l.fish, p.id, t, 212, 289 + 6 * sin21(t * 2), 4);
      label(c2, "\u653E\u751F\u540E\u65E0\u6CD5\u518D\u5E26\u56DE\u8FD9\u6761\u9C7C", 202, 425, 17, cream);
      label(c2, "\u56FE\u9274\u548C\u6700\u9AD8\u5206\u4ECD\u4F1A\u4FDD\u7559", 202, 461, 15, teal);
    } else {
      label(
        c2,
        swap ? "\u7B2C " + (l.tank + 1) + " \u7F38\u5DF2\u6EE1 \xB7 \u539F\u4F4F\u9C7C\u4F1A\u4FDD\u7559" : "\u6EE1\u7F38\u53EF\u6362\u9C7C \xB7 \u4E5F\u53EF\u4EE5\u5148\u6682\u517B",
        202,
        173,
        13,
        teal
      );
      for (let j = 0; j < 5; j++) {
        const i = swap ? l.tank : l.page * 5 + j, y = 193 + j * 67, tank2 = g2.hall.tanks[i];
        if (!tank2) break;
        const list = g2.exhibits.list[i].residents, capacity = 2 + tank2.level, full = list.length >= capacity;
        if (swap && list[j] === void 0) break;
        step(c2, 40, y, 325, 58, ink, 4);
        step(c2, 42, y + 2, 321, 54, "#17527a", 3);
        if (swap) {
          portrait(c2, l.fish, list[j], t + j, 82, y + 29, 1.07);
          const old = g2.hall.rep.display.tanks[i].fish[j];
          const delta = appeal(p.id, p.score).points - old.points;
          label(
            c2,
            kinds[list[j]] + (old.score ? " " + old.score + "\u5206" : ""),
            195,
            y + 18,
            14,
            cream
          );
          label(
            c2,
            "\u672C\u7F38\u4EBA\u6C14 " + (delta >= 0 ? "+" : "") + delta,
            195,
            y + 40,
            12,
            delta < 0 ? "#ffb696" : teal
          );
          label(c2, "\u6362\u5165 \u203A", 322, y + 29, 14, gold5);
        } else {
          label(c2, "\u7B2C " + (i + 1) + " \u7F38", 82, y + 19, 16, cream);
          label(
            c2,
            "Lv." + tank2.level + "  " + list.length + "/" + capacity,
            82,
            y + 40,
            13,
            teal
          );
          list.forEach(
            (id, m) => portrait(
              c2,
              l.fish,
              id,
              t + m,
              201 + (m - (list.length - 1) / 2) * Math.min(44, 151 / list.length),
              y + 29,
              list.length > 3 ? 0.59 : 0.79
            )
          );
          label(
            c2,
            full ? "\u6362\u9C7C \u203A" : "\u5165\u4F4F \u203A",
            328,
            y + 29,
            15,
            full ? gold5 : teal
          );
        }
      }
      const pages = Math.ceil(g2.hall.tanks.length / 5);
      const count = swap ? g2.exhibits.list[l.tank].residents.length : g2.hall.tanks.length - l.page * 5;
      if (count <= 3) {
        const y = pages > 1 && !swap ? 472 : 500;
        halo(c2, 202, y, 75, "#28cde852");
        for (const sign2 of [-1, 1]) {
          ornament(c2, 1, 202 + sign2 * 135, y + 56, 0.85, t);
          ornament(c2, 0, 202 + sign2 * 118, y + 62, 0.61, t);
          ornament(c2, 2, 202 + sign2 * 95, y + 62, 0.79, t);
        }
        portrait(c2, l.fish, p.id, t, 208 + sin21(t) * 8, y + sin21(t * 2) * 4, 2.6);
      }
      if (!swap && pages > 1) {
        label(c2, "\u2039 \u4E0A\u9875", 100, 553, 15, cream);
        label(c2, l.page + 1 + " / " + pages, 202, 553, 15, teal);
        label(c2, "\u4E0B\u9875 \u203A", 303, 553, 15, cream);
      }
    }
    button3(c2, 36, 610, 110, "\u2039 \u8FD4\u56DE", "#24547a");
    if (!swap)
      button3(
        c2,
        166,
        610,
        203,
        confirm ? "\u786E\u8BA4\u653E\u751F" : "\u5148\u653E\u5165\u6682\u517B\u7BB1",
        confirm ? "#ad4b56" : teal
      );
  }
  function reveal(c2, g2) {
    const l = g2.landing, p = l.prize, t = g2.time;
    const age = l.age, a2 = age - l.flip, appear = ease((age - 0.48) / 0.5);
    if (appear <= 0) return;
    c2.save();
    c2.globalAlpha = appear;
    box(c2, 0, 0, 405, 720, "#04132de8");
    if (l.screen !== "card") {
      choice(c2, g2);
      c2.restore();
      return;
    }
    const col = a2 < 0 ? teal : hues[quality(p.score)];
    c2.translate(202, 302);
    halo(c2, 0, 0, 368, col + "6c");
    for (let i = 0; i < 24; i++) {
      c2.rotate(PI8 / 12);
      c2.save();
      c2.rotate(t * 0.09);
      shape(c2, i % 2 ? "#ffffed0e" : col + "14", [0, 0, -13, -460, 38, -460]);
      c2.restore();
    }
    c2.translate(-202, -302);
    const shine = l.rare ? 0.59 : 0;
    const flip = ease((a2 + 0.32) / 0.64);
    const zoom = (0.26 + 0.74 * appear) * (1 + 0.055 * pulse(a2 - 0.28, 0.17));
    c2.save();
    c2.translate(
      202 + 49 * (1 - appear),
      326 - 94 * (1 - appear) + 2 * sin21(t * 2)
    );
    c2.rotate((1 - appear) * 0.36);
    c2.scale(Math.max(0.015, Math.abs(cos20(PI8 * flip))) * zoom, zoom);
    c2.translate(-202, -326);
    if (a2 < 0) reverse(c2, t);
    else face(c2, p, l.fish, t, a2, l.record, l.first);
    c2.restore();
    if (l.special) orbit(c2, a2, col, l.rare);
    for (const start2 of l.rare ? [0, shine] : [0]) {
      const q = a2 - start2;
      if (q < 0) continue;
      const r2 = ease(q / 1.35);
      c2.save();
      c2.globalAlpha = 0.76 * (1 - r2);
      halo(c2, 202, 266, 340, (start2 ? "#ffdb9b" : "#d5fffe") + "ce");
      for (let i = 0; i < (l.special ? 72 : 32); i++) {
        const angle = i * 2.4, dist = (1 - (1 - r2) ** 4) * (210 + i * 53 % 210);
        spark(
          c2,
          202 + dist * cos20(angle),
          266 + dist * sin21(angle) + 66 * r2 * r2,
          4 + i % 7,
          [gold5, cream, col, teal][i % 4]
        );
      }
      c2.restore();
    }
    for (let i = 0; i < 42; i++)
      spark(
        c2,
        i % 2 ? 16 + i * 31 % 32 : 357 + i * 31 % 32,
        705 - (i * 37 + t * 24) % 702,
        3 + 3 * sin21(t * 3 + i),
        i % 2 ? gold5 : col
      );
    const title = a2 < 0 ? seas[g2.zone] + " \xB7 \u79D8\u85CF" : l.rare && a2 > 0.55 ? p.species >= 350 ? "\u73CD\u7A00\u53CC\u95EA" : "\u7A00\u6709\u82B1\u8272\u73B0\u8EAB" : p.species >= 350 ? "\u7A00\u6709\u9C7C\u79CD\u73B0\u8EAB" : seas[g2.zone];
    label(c2, title, 202, 57, 24, cream);
    for (const v of [-1, 1])
      spark(c2, 202 + v * 120, 56, 9 + 2 * sin21(t * 5), gold5);
    if (l.special) flourish(c2, a2 - (l.rare ? 0.55 : 0), col);
    if (l.ready) {
      const power = appeal(p.id, p.score).points;
      if (power) {
        step(c2, 115, 562, 175, 29, ink, 4);
        label(c2, "\u5C55\u51FA\u4EBA\u6C14  +" + power, 202, 577, 15, gold5);
      }
      button3(c2, 29, 602, 119, "\u653E  \u751F", "#224e74");
      button3(c2, 157, 602, 219, "\u5E26\u56DE\u6C34\u65CF\u9986  \u203A", gold5);
      label(c2, "\u653E\u751F\u4E5F\u4F1A\u4FDD\u7559\u56FE\u9274\u4E0E\u6700\u9AD8\u5206", 202, 681, 13, "#b0dae4");
    } else label(c2, "\u8F7B\u89E6\u8DF3\u8FC7", 202, 636, 14, cream);
    c2.restore();
  }

  // src/fishing/spray.ts
  var { sin: sin22, cos: cos21, PI: PI9, round: round5 } = Math;
  function ring(c2, x, y, r2, t) {
    for (let j = 0; j < 5; j++) {
      const start2 = j * 1.256 + t * 0.37;
      c2.beginPath();
      c2.ellipse(
        x,
        y,
        r2,
        r2 * 0.194,
        0,
        start2,
        start2 + 0.72 + 0.39 * sin22(j * 5 + t * 7)
      );
      c2.stroke();
    }
  }
  function splash(c2, p, col) {
    const { x, y, size: s, age: a2, seed } = p;
    c2.save();
    c2.lineWidth = 1.25;
    for (let j = 0; j < 3; j++) {
      const q = sat((a2 - j * 0.105) / 0.86);
      if (!q) continue;
      c2.globalAlpha = (1 - q) ** 1.35;
      c2.strokeStyle = j === 1 ? col : "#fffdeb";
      ring(c2, x, y, 4 + s * (1 - (1 - q) ** 2) * 67, q + j);
    }
    c2.globalAlpha = 1;
    const crown = sat(a2 / (0.25 * s + 0.075));
    if (crown < 1) {
      for (let j = -5; j <= 5; j++) {
        const u = j / 5, w = (9 + 22 * crown) * s;
        const h = (13 + 11 * Math.cos(seed + 4 * j) ** 2) * sin22(crown * PI9) * s;
        const bx = x + u * w, by = y + cos21(j * 1.27) * 3;
        shape(c2, col, [
          bx - 6 * s,
          by,
          bx + u * h * 0.51,
          by - h,
          bx + 6 * s,
          by + 1
        ]);
        line(
          c2,
          "#ffffff",
          1.7,
          bx - 4 * s,
          by - 2,
          bx + u * h * 0.51,
          by - h,
          bx + 4 * s,
          by - 2
        );
      }
    }
    for (let i = 0; i < 26 * s; i++) {
      const speed = 0.24 + 0.31 * (0.5 + 0.5 * sin22(i * 12.12 + seed)), q = a2 / (speed * (0.64 + 0.36 * s));
      if (q > 1) continue;
      const dir = i % 2 ? 1 : -1, dx = dir * (7 + (10 + 37 * cos21(i * 2.87) ** 2) * q) * s;
      const h = 131 * speed * speed * s;
      const u = round5(x + dx), v = round5(y - 4 * h * q * (1 - q) + 3 * sin22(i));
      c2.globalAlpha = sat((1 - q) * 5);
      if (q < 0.32) line(c2, col, 1.3, u, v, u - dir * 2, v + 4 * s);
      disk(c2, u, v, 1 + i % 3 * 0.55 * s, col);
      box(c2, u - 1, v - 1, 1.6, 1.6, "#fff");
    }
    c2.restore();
  }
  function waterFx(c2, fx, zone) {
    const color = ["#89ffff", "#ffe5cc", "#86ffde"][zone];
    for (const p of fx.sprays) splash(c2, p, color);
    c2.save();
    for (const w of fx.wake) {
      const v = w.age / 0.65, power = w.power;
      const x = w.x - 24 * v * cos21(w.angle) + 6 * sin22(w.x + 5 * v), y = w.y - v * 38;
      c2.globalAlpha = (1 - v) * (0.32 + 0.56 * power);
      const r2 = 1 + 1.2 * sin22(w.x) ** 2 + v;
      c2.beginPath();
      c2.arc(x, y, r2, 0, PI9 * 2);
      c2.lineWidth = 0.87;
      c2.strokeStyle = color;
      c2.stroke();
      box(c2, x - r2 * 0.73, y - r2 * 0.72, 1.3, 1.3, cream);
      if (w.age < 0.19 && power > 0.22) {
        c2.save();
        c2.translate(w.x, w.y);
        c2.rotate(w.angle);
        c2.globalAlpha = power * (1 - w.age / 0.19) * 0.64;
        for (const j of [-1, 1]) {
          c2.beginPath();
          c2.moveTo(5, j * 4);
          c2.quadraticCurveTo(
            -12,
            j * (10 + v * 32),
            -24 - 16 * v,
            j * (5 + v * 34)
          );
          c2.stroke();
        }
        c2.restore();
      }
    }
    c2.restore();
  }

  // src/fishing/controls.ts
  function controls(c2, d2) {
    const s = d2.phase, fight = s === "fight", rest = fight && !d2.holding && d2.tension > 0.46, danger = d2.tension > 0.76 && fight && d2.holding;
    const hints = {
      release: "\u9C7C\u513F\u56DE\u5230\u6D77\u91CC\u4E86",
      ready: "\u770B\u51C6\u6D6E\u6F02\u6C89\u4E0B\u53BB\u7684\u77AC\u95F4",
      cast: "\u9C7C\u9975\u5165\u6C34\u540E\uFF0C\u7559\u610F\u6D6E\u6F02",
      wait: "\u7B49\u6D6E\u6F02\u6C89\u4E0B\u53BB\u518D\u63D0\u7AFF",
      nibble: "\u9C7C\u513F\u5728\u8BD5\u63A2 \xB7 \u518D\u7B49\u7B49",
      bite: "\u6D6E\u6F02\u6C89\u4E86\uFF01\u6309\u4F4F\u63D0\u7AFF",
      fight: rest ? "\u4FDD\u6301\u677E\u624B\uFF0C\u7B49\u5F20\u529B\u4E0B\u964D" : danger ? "\u9C7C\u5728\u51B2\u523A\uFF01\u677E\u624B\u5378\u529B" : d2.slack > 1.5 ? "\u9C7C\u7EBF\u677E\u4E86\uFF01\u5FEB\u6536\u7EBF" : "\u6309\u4F4F\u6536\u7EBF \xB7 \u7EA2\u533A\u677E\u624B",
      landed: "\u6210\u529F\u9493\u8D77\uFF01",
      lost: d2.reason
    };
    const title = {
      release: "\u653E\u751F\u4E2D",
      ready: "\u629B  \u7AFF",
      cast: "\u629B\u7AFF\u4E2D",
      wait: "\u7B49  \u5F85",
      nibble: "\u8BD5\u9975\u4E2D",
      bite: "\u63D0  \u7AFF",
      fight: rest ? "\u5378\u529B\u4E2D" : danger ? "\u677E  \u624B" : d2.holding ? "\u6536\u7EBF\u4E2D" : "\u6309\u4F4F\u6536\u7EBF",
      landed: "\u63ED\u6653\u4E2D",
      lost: "\u518D\u629B\u4E00\u7AFF"
    };
    const active = !rest && !["release", "cast", "wait", "nibble"].includes(s);
    const color = danger ? "#ff785a" : s === "bite" ? "#fff496" : active ? brass : "#305273";
    if (fight) {
      step(c2, 80, 535, 245, 56, ink, 5);
      step(c2, 82, 537, 241, 52, "#104268", 4);
      for (let i = 0; i < 2; i++) {
        const y2 = 553 + i * 22;
        label(c2, i ? "\u5F20\u529B" : "\u6536\u7EBF", 111, y2, 12, cream);
        step(c2, 136, y2 - 6, 176, 12, ink);
        if (i) {
          box(c2, 138, y2 - 4, 116, 8, "#306583");
          box(c2, 254, y2 - 4, 54, 8, "#963c44");
        }
        const w = 172 * (i ? sat(d2.tension / 1.14) : d2.progress);
        box(c2, 138, y2 - 4, w, 8, i ? danger ? "#ff5639" : brass : "#31e4bc");
        box(c2, 138, y2 - 4, w, 2, "#ffffff70");
        box(c2, 137 + w, y2 - 6, 3, 12, cream);
      }
    }
    step(c2, 87, 598, 231, 29, "#0b2146eb", 4);
    label(c2, hints[s], 202, 613, 14, danger ? "#ffae82" : cream);
    const y = 636 + (fight && d2.holding ? 3 : 0);
    step(c2, 118, 636, 169, 57, ink, 6);
    step(c2, 121, y, 163, 52, "#9b4a31", 5);
    step(c2, 121, y, 163, 47, color, 5);
    box(c2, 126, y + 2, 153, 3, active ? "#fff3bb" : "#6597ad");
    label(c2, title[s], 202, y + 25, 20, active ? ink : cream);
  }

  // src/fishing/skiff.ts
  var { sin: sin23, cos: cos22, PI: PI10 } = Math;
  var wood = "#863831";
  var teak = "#e27b32";
  var red = "#df4131";
  var blue2 = "#114774";
  function ring2(c2, x, y) {
    disk(c2, x, y, 13, ink);
    for (let i = 0; i < 8; i++) {
      c2.beginPath();
      c2.arc(x, y, 8.8, PI10 * (i - 0.5) / 4, PI10 * (i + 0.5) / 4 + 0.02);
      c2.strokeStyle = i % 2 ? cream : "#fc4935";
      c2.lineWidth = 5.6;
      c2.stroke();
    }
    disk(c2, x, y, 5, ink);
    disk(c2, x, y, 3, wood);
    box(c2, x - 9, y - 6, 2, 4, "#ffbfa3");
    box(c2, x - 5, y - 10, 3, 2, "white");
  }
  function build() {
    const canvas2 = document.createElement("canvas");
    canvas2.width = 440;
    canvas2.height = 250;
    const c2 = canvas2.getContext("2d");
    c2.scale(2, 2);
    c2.translate(110, 115);
    const b2 = (x, y, w, h, col) => box(c2, x, y, w, h, col);
    b2(-17, -57, 4, 32, ink);
    b2(-16, -54, 2, 27, teak);
    disk(c2, -15, -56, 2, brass);
    shape(c2, wood, [-91, -32, 67, -33, 95, -39, 77, -13, -76, -10], 2);
    line(c2, brass, 2, -88, -31, 66, -32, 91, -37);
    for (let i = 0; i < 14; i++) b2(-82 + i * 12, -29, 2, 12, "#4e2932");
    step(c2, -73, -104, 5, 83, ink);
    b2(-72, -101, 2, 76, teak);
    b2(-72, -98, 1, 71, cream);
    disk(c2, -71, -104, 3, ink);
    disk(c2, -71, -105, 2, brass);
    for (let i = 0; i < 3; i++) b2(-74, -58 + i * 3, 7, 2, cream);
    line(c2, ink, 2, -68, -89, -62, -74, -54, -64, -43, -58, -28, -54, -15, -54);
    line(
      c2,
      cream,
      0.85,
      -68,
      -90,
      -62,
      -75,
      -54,
      -65,
      -43,
      -59,
      -28,
      -55,
      -15,
      -55
    );
    for (let i = 0; i < 4; i++) {
      const x = -61 + i * 10, y = [-72, -62, -57, -54][i];
      shape(
        c2,
        [cream, "#ff6641", "#ffd34a", "#35e1cd"][i],
        [x, y, x + 7, y + 3, x + 3, y + 10],
        0.8
      );
    }
    b2(-86, -71, 19, 4, ink);
    b2(-86, -70, 16, 1, teak);
    b2(-83, -67, 2, 7, ink);
    step(c2, -89, -61, 14, 19, ink);
    b2(-87, -58, 10, 12, teak);
    b2(-86, -57, 7, 9, "#ffe266");
    b2(-84, -57, 3, 8, cream);
    b2(-89, -46, 14, 2, wood);
    b2(-87, -63, 10, 2, brass);
    step(c2, -60, -42, 34, 23, ink);
    b2(-58, -39, 30, 17, "#147395");
    b2(-56, -38, 25, 11, "#32ced1");
    b2(-58, -41, 31, 5, cream);
    b2(-59, -37, 33, 2, "#9ebcc6");
    b2(-47, -36, 7, 6, ink);
    b2(-45, -35, 3, 4, brass);
    step(c2, -7, -41, 33, 21, ink);
    b2(-6, -39, 30, 16, wood);
    b2(-5, -39, 29, 3, "#ffca66");
    shape(
      c2,
      ink,
      [
        -97,
        -32,
        -69,
        -27,
        -28,
        -25,
        24,
        -25,
        65,
        -28,
        100,
        -39,
        97,
        -29,
        87,
        -13,
        74,
        0,
        58,
        8,
        -62,
        8,
        -78,
        3,
        -89,
        -12
      ],
      2.6
    );
    shape(
      c2,
      "#933628",
      [
        -94,
        -29,
        -69,
        -24,
        24,
        -21,
        69,
        -26,
        96,
        -35,
        84,
        -13,
        66,
        3,
        -67,
        5,
        -80,
        -3
      ]
    );
    shape(
      c2,
      "#f16a34",
      [-92, -25, -46, -19, 20, -19, 65, -23, 93, -31, 82, -15, 59, -9, -78, -8]
    );
    shape(
      c2,
      cream,
      [
        -88,
        -19,
        -50,
        -15,
        25,
        -15,
        65,
        -19,
        91,
        -26,
        87,
        -20,
        66,
        -14,
        23,
        -10,
        -48,
        -10,
        -85,
        -14
      ]
    );
    shape(
      c2,
      blue2,
      [
        -84,
        -11,
        -45,
        -7,
        24,
        -7,
        65,
        -12,
        86,
        -18,
        77,
        -6,
        64,
        4,
        -68,
        5,
        -78,
        0
      ]
    );
    line(c2, "#3988a0", 2, -80, -8, -49, -5, 33, -5, 71, -11);
    line(c2, ink, 5, -97, -32, -63, -26, -12, -24, 37, -25, 68, -29, 99, -39);
    line(
      c2,
      "#ffb53d",
      3,
      -97,
      -33,
      -63,
      -27,
      -12,
      -25,
      37,
      -26,
      68,
      -30,
      99,
      -40
    );
    line(
      c2,
      "#fff4ae",
      1,
      -97,
      -34,
      -63,
      -28,
      -12,
      -26,
      37,
      -27,
      68,
      -31,
      99,
      -41
    );
    for (let i = 0; i < 13; i++) {
      const x = -78 + i * 12;
      b2(x, -21 - x * x * 68e-5, 2, 2, wood);
      b2(x, -21.4 - x * x * 68e-5, 1.4, 1.3, brass);
    }
    for (let d2 of [-1, 1]) {
      const x = d2 * 65;
      line(
        c2,
        "#3e2a36",
        2,
        x - 6,
        -28,
        x - 3,
        -15,
        x + 4,
        -12,
        x + 10,
        -18,
        x + 11,
        -30
      );
      line(
        c2,
        "#ffdf93",
        1.55,
        x - 6,
        -29,
        x - 3,
        -16,
        x + 4,
        -13,
        x + 10,
        -19,
        x + 11,
        -31
      );
      b2(x - 8, -31, 5, 5, ink);
      b2(x + 9, -34, 5, 5, ink);
    }
    ring2(c2, -38, -18);
    for (let x of [21, 29, 37]) line(c2, ink, 2, x, -14, x + 3, -10);
    b2(50, -25, 2, 11, cream);
    b2(46, -21, 10, 2, cream);
    b2(49, -23, 4, 6, brass);
    return canvas2;
  }
  var hull = build();
  function skiff(c2, t) {
    c2.drawImage(hull, -110, -115, 220, 125);
    halo(c2, -82, -52, 16, "#ffc65864");
    for (let i = 0; i < 30; i++) {
      const u = i / 30, y = -99 + u * 2.7 * sin23(t * 4.1 - u * 6) + u * 1.6 * sin23(t * 2.7 - u * 3), h = 17 * (1 - u);
      box(c2, -74 - i, Math.round(y), 1.3, Math.ceil(h) + 1, "#832a36");
      box(
        c2,
        -74 - i,
        Math.round(y),
        1.3,
        Math.ceil(h),
        i > 7 && i < 11 ? cream : red
      );
      box(c2, -74 - i, Math.round(y), 1.3, 1.5, "#ffae52");
    }
  }

  // src/fishing/angler.ts
  var { sin: sin24, cos: cos23 } = Math;
  var skin3 = "#ffd096";
  var shade = "#d67a54";
  var hair = "#482738";
  var chestnut = "#8a4131";
  function angler(c2, t, roll, r2) {
    const b2 = (x, y, w, h, col) => box(c2, x, y, w, h, col);
    const breath = sin24(t * 2.23) * 0.78;
    const { ax, ay, lean, angle } = r2;
    const rod = (u) => r2.points[Math.round(u * 32)];
    c2.save();
    c2.lineCap = "round";
    line(c2, ink, 15, 12, -40, 33, -40, 43, -28);
    line(c2, "#2a4978", 11, 12, -40, 33, -40, 43, -28);
    line(c2, "#6288ae", 3, 16, -44, 34, -44, 40, -37);
    line(c2, cream, 5, 35, -32, 43, -38);
    step(c2, 39, -34, 18, 9, ink);
    b2(42, -32, 12, 4, "#df5436");
    b2(43, -29, 12, 2, cream);
    for (let k = 0; k < 2; k++) {
      for (let i = 0; i < 33; i++) {
        const u = i / 33, x = 4 - i + lean * 24, y = -64 + u * (k ? 8 : 1) + u * (3.8 * sin24(t * 4.6 - 6 * u + k) + 1.7 * cos23(t * 2.8 - u * 4)) + breath;
        b2(x, Math.round(y), 1.3, 6 - u * 2, "#852235");
        b2(
          x,
          Math.round(y),
          1.3,
          4 - u * 2,
          i === 27 ? cream : k ? "#da3139" : "#ff6042"
        );
      }
    }
    c2.save();
    c2.translate(0, breath);
    c2.translate(12, -38);
    c2.rotate(lean - roll * 0.38);
    c2.translate(-12, 38);
    shape(
      c2,
      "#17627d",
      [-4, -39, -2, -54, 4, -65, 20, -66, 29, -55, 26, -38, 9, -35],
      2.4
    );
    shape(c2, "#26bcb0", [1, -43, 1, -54, 7, -63, 20, -64, 24, -48, 21, -42]);
    line(c2, "#8dffe2", 2, 1, -53, 6, -61, 11, -62);
    shape(c2, "#ef672e", [1, -41, 4, -59, 12, -63, 19, -54, 19, -39, 9, -37], 1.7);
    line(c2, brass, 4, 6, -55, 8, -41);
    b2(1, -48, 16, 4, ink);
    b2(4, -47, 7, 2, "#b8d2cf");
    step(c2, -4, -45, 31, 7, ink);
    b2(-2, -44, 27, 3, "#27647b");
    c2.save();
    c2.translate(12, -77 + 0.4 * sin24(t * 1.59));
    c2.rotate(0.078 + 0.047 * cos23(t * 1.72) - roll * 0.34);
    step(c2, -17, -12, 34, 27, ink, 5);
    step(c2, -19, -7, 37, 17, ink, 3);
    step(c2, -16, -10, 32, 23, hair, 4);
    step(c2, -6, -6, 24, 20, ink, 4);
    step(c2, -5, -5, 21.5, 17.5, skin3, 3);
    b2(-3, 10, 16, 2.5, shade);
    b2(13, 7, 3, 2, "#ffb16b");
    step(c2, -7, 0, 8, 9, ink);
    step(c2, -6, 1, 7, 7, skin3);
    b2(-5, 3, 3, 3, shade);
    b2(-14, 3, 7, 9, hair);
    b2(-17, 1, 5, 7, chestnut);
    b2(-9, 8, 4, 5, chestnut);
    b2(-7, -7, 10, 7, hair);
    b2(-3, -5, 5, 10, hair);
    b2(1, -6, 5, 6, chestnut);
    b2(6, -7, 4, 6, hair);
    b2(10, -7, 5, 5, chestnut);
    b2(-15, -3, 4, 3, "#c96838");
    b2(-10, -4, 3, 2, brass);
    const blink = (t + 0.3) % 3.89;
    const eyeH = 1 + 5 * Math.min(1, Math.abs(blink - 2.14) / 0.09);
    step(c2, 8, 6 - eyeH, 4, eyeH, ink, 0.5);
    if (eyeH > 4) {
      b2(8.4, 6.4 - eyeH, 1.6, 1.8, "white");
      b2(10, 4, 1.5, 1.3, "#427589");
    }
    b2(4, 6, 4.5, 2.1, "#ff8463");
    b2(5, 6, 1, 1, cream);
    b2(13, 8, 2, 1.4, hair);
    step(c2, -18, -24, 32, 18, ink, 5);
    step(c2, -16, -22, 28, 16, "#e69536", 4);
    step(c2, -14, -23, 23, 12, brass, 3);
    b2(-10, -23, 15, 2, "#ffec94");
    b2(-14, -20, 4, 2, cream);
    for (let j = 0; j < 3; j++)
      for (let i = 0; i < 5; i++)
        b2(-12 + i * 5 + j % 2, -19 + j * 2, 2, 1, "#c9752e");
    b2(-17, -14, 30, 6, "#b62b30");
    b2(-16, -14, 24, 3, "#ff5a36");
    step(c2, -25, -10, 51, 8, ink, 3);
    step(c2, -24, -10, 48, 6, "#cb722e", 2);
    b2(-22, -10, 44, 4, brass);
    b2(-18, -10, 36, 1.5, "#fff6ae");
    for (let j = 0; j < 10; j++) b2(-20 + 4 * j, -7, 2, 1, "#ee8c2e");
    disk(c2, -10, -12, 3.8, ink);
    disk(c2, -10, -12, 2.6, "#37ced5");
    b2(-11, -14, 2, 2, cream);
    c2.restore();
    step(c2, -2, -66, 26, 8, ink);
    b2(0, -65, 22, 5, "#d73830");
    b2(1, -65, 19, 2, "#ff8250");
    c2.restore();
    line(c2, ink, 9, 23, -57 + breath, 31, -50, 45, ay - 5);
    line(c2, "#24a999", 6, 23, -57 + breath, 31, -50, 45, ay - 5);
    disk(c2, 45, ay - 5, 4, skin3);
    line(
      c2,
      ink,
      6,
      ax - 17 * cos23(angle),
      ay - 17 * sin24(angle),
      ax + 6 * cos23(angle),
      ay + 6 * sin24(angle)
    );
    line(
      c2,
      "#be622a",
      3.6,
      ax - 17 * cos23(angle),
      ay - 17 * sin24(angle),
      ax + 6 * cos23(angle),
      ay + 6 * sin24(angle)
    );
    for (let pass = 0; pass < 2; pass++) {
      for (let j = 0; j < 32; j++) {
        const u = j / 32, [x, y] = rod(u), [x2, y2] = rod((j + 1) / 32);
        line(
          c2,
          pass ? j % 6 === 1 ? ["#c95129", "#2374ae", "#ffecac"][r2.rod] : colors[0][r2.rod] : ink,
          (pass ? 0.55 : 1.85) + (1 - u) * 2,
          x,
          y,
          x2,
          y2
        );
      }
    }
    for (const u of [0.14, 0.4, 0.65, 0.86, 1]) {
      const [x, y] = rod(u);
      disk(c2, x, y + 1.7, 1.48, ink);
      b2(x - 0.25, y + 1.35, 1, 1, cream);
    }
    disk(c2, 44, ay + 7, 6.3, ink);
    disk(c2, 44, ay + 7, 4.6, "#7fadd0");
    disk(c2, 44, ay + 7, 3, blue3);
    disk(c2, 44, ay + 7, 1.6, brass);
    line(c2, ink, 1.6, 44, ay + 7, 44 + 6 * cos23(r2.reel), ay + 7 + 6 * sin24(r2.reel));
    disk(c2, 44 + 6 * cos23(r2.reel), ay + 7 + 6 * sin24(r2.reel), 1.6, ink);
    const sy = -56 + breath, dx = ax - 15, dy = ay - sy;
    const span = Math.hypot(dx, dy), elbow = Math.sqrt(Math.max(0, 15 * 15 - span * span / 4));
    const mx = 15 + dx * 0.5 - dy / span * elbow, my = sy + dy * 0.5 + dx / span * elbow;
    line(c2, ink, 12, 15, sy, mx, my, ax, ay);
    line(c2, "#158d9b", 8.8, 15, sy, mx, my, ax, ay);
    line(c2, "#59e2c3", 4, 14, sy - 1, mx, my - 2, ax, ay - 2);
    line(c2, cream, 3.5, 32, ay + 1, 35, ay + 7);
    disk(c2, ax, ay, 4.6, ink);
    disk(c2, ax, ay, 3.6, skin3);
    b2(ax - 2, ay - 3, 5, 1.5, cream);
    b2(ax, ay + 1, 3, 1, shade);
    c2.restore();
  }
  var blue3 = "#27527e";

  // src/fishing/shadows.ts
  var { cos: cos24, sin: sin25, tanh } = Math;
  var shoals = [
    [1, 5, 7, 0],
    [6, 8, 9, 2],
    [10, 11, 7, 3]
  ].map((ids) => ids.map((k) => new Fish(k, 0, 0, 1)));
  var stencil = document.createElement("canvas");
  stencil.width = 172;
  stencil.height = 116;
  var mask = stencil.getContext("2d");
  var shade2 = mask.createLinearGradient(0, 22, 0, 94);
  shade2.addColorStop(0, "#137899");
  shade2.addColorStop(0.22, "#064470");
  shade2.addColorStop(0.62, "#052754");
  shade2.addColorStop(1, "#266e9d");
  function mysteries(c2, t, z) {
    for (const [i, f] of shoals[z].entries()) {
      const rate = 0.235 + 0.038 * i;
      const p = t * rate + i * 1.7 - 0.36;
      const yaw = (delay) => tanh(5 * cos24(p - rate * delay));
      f.size = 1;
      f.effort = 0.44;
      f.pitch = 0.116 * cos24(2 * p + 1) * yaw(0);
      sampleSwim(f, t, yaw(0), i * 3);
      f.trunk = yaw(0.1);
      f.tailFace = yaw(0.22);
      f.tipFace = yaw(0.34);
      f.turn = f.face - f.tailFace;
      mask.clearRect(0, 0, 172, 116);
      paintFish(mask, f, 86, 58, 2.2);
      mask.globalCompositeOperation = "source-in";
      mask.fillStyle = shade2;
      mask.fillRect(0, 0, 172, 116);
      mask.globalCompositeOperation = "source-over";
      const size = [1.36, 1.1, 1.02, 0.89][i] / 2.2;
      c2.save();
      c2.globalAlpha = 0.68 - 0.085 * i + 0.08 * sin25(p);
      c2.translate(201 + 153 * sin25(p), 388 + i * 56 + 15 * sin25(p * 2 + 1));
      c2.drawImage(stencil, -86 * size, -58 * size, 172 * size, 116 * size);
      c2.restore();
    }
  }
  var target = new Fish(1, 0, 0, 1);
  function quarry(c2, r2, d2) {
    const f = target;
    f.k = d2.released >= 0 ? d2.released : 1;
    f.size = 1;
    f.pitch = 0;
    f.effort = 0.5 + 0.5 * d2.run;
    f.coil = d2.phase === "fight" ? d2.run * (0.52 + 0.45 * sin25(d2.swim * 7)) : 0;
    sampleSwim(f, d2.swim, 1, 1);
    f.tailPitch = (0.45 + 0.6 * d2.run) * sin25(d2.swim * 5);
    mask.clearRect(0, 0, 172, 116);
    paintFish(mask, f, 86, 58, 2.2);
    if (d2.released < 0) {
      mask.globalCompositeOperation = "source-in";
      mask.fillStyle = shade2;
      mask.fillRect(0, 0, 172, 116);
      mask.globalCompositeOperation = "source-over";
    }
    c2.save();
    c2.globalAlpha = r2.fish * 0.93;
    c2.translate(r2.fishX - r2.offset, r2.fishY + r2.offset * 0.22);
    c2.rotate(r2.pitch);
    c2.drawImage(stencil, -81, -35, 106, 71);
    c2.restore();
  }

  // src/fishing/sunlit.ts
  var { sin: sin26, cos: cos25, abs: abs9 } = Math;
  var top = document.createElement("canvas");
  top.width = 405;
  top.height = 86;
  var ctx2 = top.getContext("2d");
  var field = ctx2.createImageData(405, 86);
  var pixels2 = new Uint32Array(field.data.buffer);
  var a = new Float32Array(405);
  var b = new Float32Array(405);
  var d = new Float32Array(405);
  function highlights(c2, t, sun2 = 274) {
    for (let i = 0; i < 405; i++) {
      a[i] = sin26(i * 0.092 + t * 0.91) + 0.61 * sin26(i * 0.19 - t * 0.74);
      b[i] = cos25(i * 0.048 - t * 1.6) * 0.83 + sin26(i * 0.22 + t * 1.75) * 0.4;
      d[i] = sin26(i * 0.029 + t * 0.73) * 0.72 + sin26(i * 0.056 - t * 1.34);
    }
    for (let j = 0; j < 86; j++) {
      const v = j / 86;
      const y = 17 * Math.sqrt(j + 4);
      const p = sin26(y * 0.91 + t * 1.21), q = cos25(y * 1.51 - t * 1.72), r2 = sin26(y * 0.27 - t);
      const weight = sin26(y * 0.71 + t * 0.44);
      for (let i = 0; i < 405; i++) {
        const s = a[i] * p + b[i] * q + d[i] * r2 + weight;
        const shine = abs9(i - sun2) < (12 + v * 43) * (1 + b[i] * 0.38);
        pixels2[i + j * 405] = shine && s > 1.45 ? 3403350015 : s > 2.62 ? 2986344178 : s > 1.56 ? 1728050552 : s > 0.74 ? 872148596 : s < -2.6 ? 1939101444 : s < -1.28 ? 1235770115 : s < -0.75 ? 682322178 : 0;
      }
    }
    ctx2.putImageData(field, 0, 0);
    c2.drawImage(top, 0, 181);
  }

  // src/fishing/coast.ts
  var { sin: sin27, cos: cos26, PI: PI11, abs: abs10, round: round6 } = Math;
  var reef = new Image();
  var water = new Image();
  reef.src = "assets/reef.png";
  water.src = "assets/ocean.png";
  var backdrop2 = document.createElement("canvas");
  backdrop2.width = 810;
  backdrop2.height = 1440;
  var ready = false;
  function landscape() {
    const b2 = backdrop2.getContext("2d");
    b2.scale(2, 2);
    b2.imageSmoothingEnabled = false;
    b2.drawImage(reef, 0, 0, reef.width, reef.height * 0.12, 0, 65, 405, 116);
    b2.globalCompositeOperation = "destination-in";
    const fade = b2.createLinearGradient(0, 64, 0, 104);
    fade.addColorStop(0, "#fff0");
    fade.addColorStop(1, "#fff");
    b2.fillStyle = fade;
    b2.fillRect(0, 0, 405, 190);
    b2.globalCompositeOperation = "destination-over";
    const sky = b2.createLinearGradient(0, 0, 0, 179);
    sky.addColorStop(0, "#0960cd");
    sky.addColorStop(0.52, "#1b9ffa");
    sky.addColorStop(1, "#9defff");
    b2.fillStyle = sky;
    b2.fillRect(0, 0, 405, 190);
    b2.globalCompositeOperation = "source-over";
    halo(b2, 274, 91, 70, "#fffebeab");
    halo(b2, 274, 91, 36, "#fffac9ce");
    disk(b2, 274, 91, 17, "#fff6b1");
    disk(b2, 274, 90, 15, "#ffffea");
    const sea2 = b2.createLinearGradient(0, 180, 0, 278);
    sea2.addColorStop(0, "#0363b2");
    sea2.addColorStop(0.22, "#099ed1");
    sea2.addColorStop(0.65, "#05c4cb");
    sea2.addColorStop(1, "#16dee0");
    b2.fillStyle = sea2;
    b2.fillRect(0, 180, 405, 100);
    box(b2, 0, 180, 405, 1.5, "#e0ffff");
    b2.drawImage(water, 0, 262, 405, 458);
    const veil = b2.createLinearGradient(0, 263, 0, 640);
    veil.addColorStop(0, "#00e2dc77");
    veil.addColorStop(0.37, "#00c4cc32");
    veil.addColorStop(0.87, "#06327912");
    veil.addColorStop(1, "#092a5900");
    b2.fillStyle = veil;
    b2.fillRect(0, 262, 405, 415);
    ready = true;
  }
  function gull(c2, x, y, s, t) {
    const flap = sin27(t * 4.3) * 3.2 + 3;
    c2.save();
    c2.translate(x, y);
    c2.scale(s, s);
    for (let d2 of [-1, 1]) {
      line(c2, "#3971a7", 2, 0, 1, d2 * 4, -flap * 0.71, d2 * 10, -flap);
      line(c2, "#fffcec", 1.7, 0, 0, d2 * 4, -flap * 0.71 - 1, d2 * 10, -flap - 1);
    }
    c2.restore();
  }
  function skySea(c2, t, z) {
    if (!ready && reef.naturalWidth && water.naturalWidth) landscape();
    if (z) {
      c2.drawImage(horizon(z), 0, 0);
      habitat(c2, z, t);
    } else c2.drawImage(backdrop2, 0, 0, 405, 720);
    if (z !== 2)
      for (let i = 0; i < 5; i++) {
        const x = 470 - (t * (7 + i % 3) + i * 28 + 209 * (i > 2 ? 1 : 0) + 12) % 520;
        gull(
          c2,
          x,
          95 + sin27(i * 11) * 13 + 9 * sin27(t * 0.67 + i),
          0.51 + 0.25 * cos26(i * 7.5),
          t + i
        );
      }
    c2.save();
    c2.globalAlpha = z === 2 ? 0.33 : z === 1 ? 0.53 : 1;
    highlights(c2, t, z ? 246 : 274);
    for (let i = 0; i < 315; i++) {
      const d2 = i * 47.51 % 101 / 101;
      const x = (i * 143.82 + t * (2 + d2 * 12)) % 449 - 28;
      const y = 181 + d2 * d2 * 91 + sin27(t * 1.62 + i * 0.93) * d2 * 2.6;
      const width = (2 + d2 * 12) * (0.7 + 0.3 * cos26(t * 2.1 + i));
      const flash = abs10(x - (z ? 246 : 274)) < 9 + d2 * 56 && sin27(t * 2.8 + i) > 0.13;
      box(
        c2,
        round6(x),
        round6(y),
        round6(width),
        d2 > 0.58 ? 1.6 : 1,
        flash ? "#fffdd9" : i % 4 ? "#baffff88" : "#006ba897"
      );
    }
    c2.restore();
    if (z) ambience(c2, t, z);
    for (let i = 0; i < 16; i++) {
      const x = (z ? 247 : 277) + sin27(i * 9.11) * (i * 2 + 4), y = 183 + i * 5.15 + sin27(t * 1.81 + i);
      const r2 = Math.max(0, sin27(t * 2.3 + i * 8)) ** 4 * 3;
      if (r2 > 0.3) {
        box(c2, x - r2 * 1.6, y, r2 * 3.2, 1.3, cream);
        box(c2, x, y - r2, 1.2, r2 * 2, cream);
      }
    }
  }
  function shadow(c2, x, y, dir, t, scale, color) {
    c2.save();
    c2.translate(x, y);
    c2.rotate(0.07 * sin27(t * 0.83) * dir);
    c2.scale(dir, 1);
    c2.scale(scale, scale);
    const w = sin27(t * 5.4), tip = -31 + 2 * w * w;
    shape(c2, color, [
      -17,
      0,
      -22,
      w - 2,
      tip,
      2 * w - 8,
      -28,
      2 * w,
      tip,
      2 * w + 8,
      -22,
      w + 2,
      -17,
      2,
      -8,
      7,
      -4,
      9,
      -4,
      6,
      6,
      7,
      14,
      4,
      19,
      1,
      18,
      -1,
      12,
      -5,
      5,
      -7,
      0,
      -7,
      -8,
      -12,
      -6,
      -7,
      -14,
      -5
    ]);
    c2.restore();
  }
  function below(c2, t, z) {
    c2.save();
    c2.translate(0, 268);
    shafts(c2, t, 405, 452);
    caustics(c2, t, 405, 452, 0.818);
    plankton(c2, t, 405, 452);
    c2.restore();
    for (let j = 0; j < 3; j++)
      for (let i = 0; i < 7; i++) {
        const p = t * 0.32 + j * 2.3 + i * 0.087;
        shadow(
          c2,
          202 + 222 * sin27(p),
          343 + 85 * j + 12 * sin27(i * 8.9) + 18 * cos26(p * 1.7),
          Math.tanh(6 * cos26(p)),
          t + i,
          0.26 + 0.08 * cos26(i * 2),
          "#074a8557"
        );
      }
    mysteries(c2, t, z);
    if (!z) {
      ornament(c2, 1, 12, 618, 0.75, t, 1.4);
      ornament(c2, 4, 387, 619, 0.85, t, 2.3);
      ornament(c2, 3, 18, 641, 0.55, t);
      ornament(c2, 0, 385, 644, 0.6, t);
    }
    for (let n = 0; n < 16; n++) {
      const x = (n % 2 ? 338 : 61) + 11 * sin27(n * 17) + 3.3 * sin27(t * 1.5 + n), y = 622 - (t * (11 + n % 5) + n * 64) % 300;
      const r2 = 0.8 + n % 4 * 0.68;
      c2.strokeStyle = "#a9ffffa6";
      c2.lineWidth = 0.65;
      c2.beginPath();
      c2.arc(x, y, r2, 0, PI11 * 2);
      c2.stroke();
      box(c2, x - r2 * 0.65, y - r2 * 0.85, 1.1, 1.1, "#f3ffff");
    }
  }
  function foam(c2, t, p) {
    for (let x = 0; x < 405; x += 2) {
      const y = round6(wave(x, t)), dx = abs10(x - p.x), wake = dx > 52 && dx < 95;
      const f = sin27(x * 0.122 - t * 2) + sin27(x * 0.253 + t * 1.57) + sin27(x * 1.1);
      const crest3 = round6(Math.max(0.2, 1.15 + f * 0.9 + (wake ? 1.6 : 0)));
      box(c2, x, y - crest3, 2, crest3 + 2, "#eaffff");
      box(c2, x, y + 1, 2, 1.7, "#72faff");
      if (f > 0.05) box(c2, x, y + 4 + round6(f * 1.7), 2, 1.5, "#cfffff9e");
      if (wake && f > 1) box(c2, x, y - round6(f * 3.3), 2, 2, "#ffffff");
    }
  }

  // src/fishing/tackle.ts
  function tackle(c2, t, r2, d2) {
    const { sin: sin32, cos: cos31 } = Math;
    const { x, y, p, water: water2 } = r2;
    const { floatX: u, floatY: v, baitX: a2, baitY: b2 } = p;
    const tight = d2.phase === "landed" ? 0.94 : sat(d2.tension * 1.55 + d2.peck * 0.4);
    const sag = (1 - tight) * (r2.air ? 3 : 10 + 4 * sin32(t * 1.7));
    const shake = d2.phase === "fight" ? sin32(t * 39) * d2.run * 1.7 : 0;
    c2.save();
    function strand(x0, y0, x1, y1, drift) {
      c2.beginPath();
      c2.moveTo(x0, y0);
      const len = Math.max(1, Math.hypot(x1 - x0, y1 - y0)), nx = (y1 - y0) / len, ny = (x0 - x1) / len;
      const energy = d2.phase === "fight" ? Math.min(2.6, Math.abs(d2.velocity) * 0.27 + d2.run * 1.2) : 0;
      for (let j = 1; j <= 20; j++) {
        const q = j / 20, bow = 2 * q * (1 - q), vib = energy * sin32(q * Math.PI) * sin32(q * 10 - t * 34);
        c2.lineTo(
          x0 + (x1 - x0) * q + drift * bow + nx * vib,
          y0 + (y1 - y0) * q + sag * bow + ny * vib
        );
      }
      c2.strokeStyle = "#073960aa";
      c2.lineWidth = 1.75;
      c2.stroke();
      c2.strokeStyle = d2.phase === "fight" && d2.tension > 0.95 ? "#ffdb96" : colors[1][d2.gear.line];
      c2.lineWidth = 0.82 + 0.32 * tight;
      c2.stroke();
      if (d2.phase === "fight" && d2.holding) {
        const q = 1 - d2.reel * 0.14 % 1;
        const pt = (v2) => [
          x0 + (x1 - x0) * v2 + drift * 2 * v2 * (1 - v2) + nx * energy * sin32(v2 * Math.PI) * sin32(v2 * 10 - t * 34),
          y0 + (y1 - y0) * v2 + sag * 2 * v2 * (1 - v2) + ny * energy * sin32(v2 * Math.PI) * sin32(v2 * 10 - t * 34)
        ];
        line(
          c2,
          d2.tension > 0.76 ? "#ffb671" : "#ffffff",
          1.6,
          ...pt(q),
          ...pt(Math.max(0, q - 0.079))
        );
      }
    }
    strand(x, y, u, v, sag + shake);
    strand(u, v, a2, b2, sag * 0.52 - shake);
    if (!r2.air && d2.phase !== "lost" && d2.phase !== "landed" && (d2.phase !== "fight" || d2.age < 0.4)) {
      for (let i = 0; i < 3; i++) {
        const q = (t * 0.75 + i / 3) % 1;
        c2.strokeStyle = "#e4ffff";
        c2.globalAlpha = (1 - q) * 0.93;
        c2.lineWidth = 1.1;
        c2.beginPath();
        c2.ellipse(u, water2 + 1, 5 + q * 20, 1 + q * 4, 0, 0, Math.PI * 2);
        c2.stroke();
      }
      c2.globalAlpha = 1;
    }
    c2.save();
    c2.translate(u, v);
    c2.rotate(p.angle);
    box(c2, -1, -16, 2, 27, ink);
    disk(c2, 0, -16, 2.2, "#ff4521");
    step(c2, -4.5, -10, 10, 16, ink);
    step(c2, -3.5, -9, 8, 13, "#f63c2b");
    box(c2, -3.5, -3, 8, 4, cream);
    box(c2, -2.5, -8, 2, 3, "#ffcc63");
    box(c2, -2, 2, 5, 3, "#f78431");
    c2.restore();
    if (d2.phase === "bite") {
      halo(c2, u, water2 - 37, 28, "#ffcf5499");
      const h = water2 - 41 + 3 * sin32(t * 16);
      step(c2, u - 5, h - 13, 11, 22, ink);
      step(c2, u - 3, h - 11, 7, 17, brass);
      disk(c2, u, h + 12, 4, ink);
      disk(c2, u, h + 12, 2, cream);
    }
    if (d2.phase === "fight" && d2.tension > 0.7) {
      const stress = sat((d2.tension - 0.7) * 4);
      halo(c2, x, y, 10 + 10 * stress, "#ffb24f8c");
      for (let j = -1; j < 2; j++) {
        const q = (t * 5 + j * 0.33) % 1;
        line(
          c2,
          "#ffdea3",
          1.25,
          x + 7 + q * 6,
          y + j * 6,
          x + 11 + q * 8,
          y + j * 9
        );
      }
    }
    if (r2.fish) quarry(c2, r2, d2);
    if (d2.phase === "fight" || d2.phase === "landed" || d2.phase === "release" && d2.age < 0.25) {
      c2.restore();
      return;
    }
    c2.translate(a2, b2);
    c2.rotate(sin32(t * 1.85) * 0.16);
    halo(c2, 0, 1, 18, "#ffdc6f70");
    disk(c2, 0, -8, 2, ink);
    disk(c2, 0, -8, 1, "#a1defa");
    line(c2, cream, 1.45, 0, -6, 0, 7, -2, 10, -5, 10, -7, 7, -7, 4);
    if (d2.gear.bait) {
      const color = colors[2][d2.gear.bait];
      halo(c2, 0, 0, 21, color + "99");
      for (let i = 0; i < 3; i++) {
        disk(c2, (i - 1) * 3, i % 2 ? -3 : 1, 3.5, color);
        disk(c2, (i - 1) * 3 - 1, i % 2 ? -4 : 0, 1, cream);
      }
    } else
      for (let j = 0; j < 8; j++) {
        const x2 = 1 + 3 * sin32(j * 0.84 + t * 1.5), y2 = j * 1.4 - 5;
        disk(c2, x2, y2, 2, "#b83c42");
        disk(c2, x2, y2 - 0.4, 1.4, j % 2 ? "#ff8c50" : brass);
      }
    c2.restore();
  }

  // src/fishing/scene.ts
  var boat = document.createElement("canvas");
  boat.width = 600;
  boat.height = 494;
  var layer = boat.getContext("2d");
  function hud(c2, z, quiet) {
    function plate2(x2, w) {
      step(c2, x2, 15, w, 35, ink, 4);
      step(c2, x2 + 1.5, 16.5, w - 3, 31, brass, 3);
      step(c2, x2 + 3, 18, w - 6, 28, "#0e3761", 2);
      box(c2, x2 + 6, 18, w - 12, 1, "#7ccfed");
    }
    plate2(12, 74);
    label(c2, "\u2039 \u8FD4\u822A", 49, 32, 14, cream);
    plate2(135, 135);
    label(c2, seas[z], 214, 32, 16, cream);
    const x = 156;
    for (let j = 0; j < 8; j++) {
      const a2 = j * Math.PI / 4;
      line(
        c2,
        brass,
        1.7,
        x + Math.cos(a2) * 7,
        32 + Math.sin(a2) * 7,
        x + Math.cos(a2) * 9,
        32 + Math.sin(a2) * 9
      );
    }
    disk(c2, x, 32, 5, brass);
    disk(c2, x - 1, 31, 3, "#fff386");
    if (z === 2) {
      box(c2, x - 11, 20, 22, 24, "#0e3761");
      disk(c2, x, 32, 8, "#c8fff3");
      disk(c2, x - 3, 29, 7, "#0e3761");
      disk(c2, x - 5, 29, 1, cream);
    }
    if (z === 1) {
      disk(c2, x, 32, 6, "#fc8b88");
      box(c2, x - 7, 34, 14, 1, cream);
    }
    plate2(294, 42);
    step(c2, 303, 28, 6, 9, cream, 1);
    c2.fillStyle = cream;
    for (let j = 0; j < 6; j++) box(c2, 308 + j, 28 - j, 1.1, 9 + 2 * j, cream);
    if (quiet) {
      line(c2, "#ff876f", 2, 318, 28, 326, 36);
      line(c2, "#ff876f", 2, 326, 28, 318, 36);
    } else
      for (const r2 of [5, 9]) {
        c2.beginPath();
        c2.arc(315, 32, r2, -0.92, 0.92);
        c2.strokeStyle = "#8effe3";
        c2.lineWidth = 1.8;
        c2.stroke();
      }
    plate2(351, 42);
    line(
      c2,
      cream,
      1.8,
      360,
      32,
      365,
      27,
      372,
      25,
      379,
      27,
      384,
      32,
      379,
      37,
      372,
      39,
      365,
      37,
      360,
      32
    );
    disk(c2, 372, 32, 4, "#68f6f2");
    disk(c2, 372, 32, 2, ink);
    box(c2, 371, 30, 1, 1, "white");
  }
  function fishingScene(c2, f, fx, quiet) {
    const rig2 = f.pose, p = rig2.p, t = f.time;
    c2.save();
    c2.imageSmoothingEnabled = false;
    skySea(c2, t, f.duel.zone);
    below(c2, t, f.duel.zone);
    layer.setTransform(2, 0, 0, 2, 220, 462);
    layer.clearRect(-110, -231, 300, 247);
    layer.imageSmoothingEnabled = false;
    skiff(layer, t);
    angler(layer, t, p.roll, rig2.rod);
    c2.beginPath();
    c2.moveTo(0, 0);
    c2.lineTo(405, 0);
    for (let x = 405; x >= 0; x -= 3) c2.lineTo(x, wave(x, t));
    c2.closePath();
    c2.save();
    c2.clip();
    c2.fillStyle = ["#18d9d5", "#4487bf", "#168585"][f.duel.zone];
    c2.fillRect(0, 265, 405, 20);
    for (let i = 0; i < 3; i++) {
      c2.beginPath();
      c2.ellipse(p.x - 6, p.y - 2, 99 - i * 5, 12 - i * 2, p.roll, 0, Math.PI * 2);
      c2.fillStyle = "#03568b44";
      c2.fill();
    }
    c2.translate(p.x, p.y);
    c2.rotate(p.roll);
    c2.drawImage(boat, -110, -231, 300, 247);
    c2.restore();
    c2.save();
    c2.translate(p.x, p.y);
    c2.rotate(p.roll);
    for (let j = 0; j < 17; j++) {
      c2.globalAlpha = 0.28 * (1 - j / 17);
      const u = 4 * Math.sin(j * 2.3 + t * 3) + j * 0.45 * Math.cos(j * 4 + t * 2);
      c2.drawImage(boat, 0, 447 - j * 6, 410, 5, -110 + u, j * 1.72 + 3, 205, 1.8);
    }
    c2.restore();
    foam(c2, t, p);
    waterFx(c2, fx, f.duel.zone);
    tackle(c2, t, rig2, f.duel);
    if (f.duel.phase === "landed") {
      c2.restore();
      return;
    }
    if (f.hud) controls(c2, f.duel);
    if (f.hud) hud(c2, f.duel.zone, quiet);
    c2.restore();
  }

  // src/nurseryView.ts
  var navy5 = "#071d42";
  var blue4 = "#16395e";
  var gold6 = "#ffcf68";
  var milk2 = "#fff1c9";
  var aqua3 = "#70f5db";
  var { sin: sin28, cos: cos27, PI: PI12 } = Math;
  var sprites = Array.from({ length: 5 }, () => new Fish(0, 0, 0, 1));
  function text(c2, s, x, y, n = 14, color = milk2) {
    c2.textAlign = "center";
    c2.textBaseline = "middle";
    c2.font = "bold " + n + 'px "Microsoft YaHei", sans-serif';
    c2.fillStyle = color;
    c2.fillText(s, x, y);
  }
  function plate(c2, x, y, w, h, bg2, line5 = navy5) {
    c2.fillStyle = bg2;
    c2.strokeStyle = line5;
    c2.lineWidth = 2;
    c2.beginPath();
    c2.roundRect(x, y, w, h, 7);
    c2.fill();
    c2.stroke();
    c2.fillStyle = "#ffffff33";
    c2.fillRect(x + 5, y + 2, w - 10, 2);
  }
  function button4(c2, x, y, w, h, s, bg2 = milk2) {
    plate(c2, x, y, w, h, bg2);
    text(c2, s, x + w / 2, y + h / 2, 15, navy5);
  }
  function swim(c2, i, k, x, y, dir, t, size, tilt) {
    const f = sprites[i];
    f.k = k;
    f.size = 1;
    f.pitch = tilt;
    f.effort = 0.5;
    sampleSwim(f, t, dir, i * 2, size < 1);
    paintFish(c2, f, x, y, size);
  }
  function egg(c2, x, y, age, t) {
    c2.save();
    c2.translate(x + sin28(t * 25) * clamp((age - 10) / 3, 0, 1) * 2, y);
    const scale = 0.45 + 0.55 * clamp(age / 7, 0, 1);
    c2.scale(scale, scale);
    const circle = (r2, col) => {
      c2.fillStyle = col;
      c2.beginPath();
      c2.ellipse(0, 0, r2, r2 * 1.1, 0, 0, PI12 * 2);
      c2.fill();
    };
    circle(20, "#17406e");
    circle(18, "#fff6cf");
    circle(16, "#ffb552");
    circle(13, "#ffda7f");
    if (age > 3) {
      c2.save();
      c2.rotate(0.3 * sin28(t * 4));
      c2.strokeStyle = "#914b45";
      c2.lineWidth = 3;
      c2.beginPath();
      c2.arc(0, 0, 8, 0.2, 4.7);
      c2.stroke();
      c2.fillStyle = navy5;
      c2.fillRect(1, -10, 5, 5);
      c2.restore();
    }
    c2.fillStyle = "white";
    c2.fillRect(-11, -12, 6, 4);
    c2.fillRect(-14, -8, 3, 3);
    if (age > 11) {
      c2.strokeStyle = "#773d43";
      c2.lineWidth = 2;
      c2.beginPath();
      c2.moveTo(-14, -13);
      c2.lineTo(-4, -5);
      c2.lineTo(-9, 1);
      c2.lineTo(2, 4);
      if (age > 13) c2.lineTo(-3, 19);
      c2.stroke();
    }
    c2.restore();
  }
  function scene2(c2, g2) {
    const n = g2.nursery, b2 = n.brood, a2 = n.time, t = g2.time;
    c2.save();
    c2.beginPath();
    c2.roundRect(12, 137, 381, 231, 9);
    c2.clip();
    c2.imageSmoothingEnabled = false;
    c2.save();
    c2.translate(12, 137);
    seabed(c2, 381, 231);
    c2.restore();
    for (let j = 0; j < 2; j++) {
      const x = j ? 363 : 42;
      ornament(c2, 1, x, 335, 0.9, t + j);
      ornament(c2, j ? 3 : 0, x, 350, 0.56, t);
      ornament(c2, 2, j ? 322 : 83, 356, 0.6, t);
    }
    c2.save();
    c2.translate(12, 137);
    light(c2, t, 381, 231);
    c2.restore();
    if (!b2 || a2 < 13) {
      const approach = b2 ? clamp(a2 / 4, 0, 1) : 0, leave = clamp((a2 - 9) / 4, 0, 1);
      for (let i = 0; i < 2; i++) {
        const d2 = i ? -1 : 1;
        const x = 202 - d2 * (93 + 11 * sin28(t * 1.4 + i) - approach * 34 + leave * 245);
        swim(
          c2,
          i,
          n.pair[i],
          x,
          238 + sin28(t * 1.8 + i) * 12 - leave * 60,
          d2 * Math.tanh((0.26 - leave) * 12),
          t,
          (n.species === 10 ? 1.96 : 2.32) - approach * 0.6,
          0.1 * cos27(t + i)
        );
      }
      if (!b2 || a2 < 8) text(c2, "\u2665", 202, 194 + sin28(t * 3) * 4, 25, "#ff486a");
    }
    if (b2)
      b2.children.forEach((baby, i) => {
        const delay = i * 1.4, laid = 4 + delay, hatch = 20 + i * 2;
        if (a2 < laid) return;
        const x = 126 + i * 76, fall = clamp((a2 - laid) / 2.5, 0, 1);
        const y = 324 - 68 * (1 - fall) ** 2;
        if (a2 < hatch) {
          egg(c2, x + (1 - fall) * (163 - x), y, a2 - laid, t + i);
          return;
        }
        const life = a2 - hatch;
        if (life < 1.8) {
          c2.globalAlpha = 1 - life / 1.8;
          for (const d2 of [-1, 1]) {
            c2.save();
            c2.translate(
              x + d2 * (4 + 19 * Math.min(1, life * 2)),
              y + Math.min(16, life * 15)
            );
            c2.scale(d2, 1);
            c2.rotate(life * 0.6);
            c2.fillStyle = milk2;
            c2.strokeStyle = "#bb8039";
            c2.lineWidth = 1.4;
            c2.beginPath();
            c2.arc(0, 0, 17, -1.56, 1.56);
            c2.lineTo(5, 8);
            c2.lineTo(0, 4);
            c2.lineTo(6, -2);
            c2.lineTo(1, -6);
            c2.closePath();
            c2.fill();
            c2.stroke();
            c2.restore();
          }
          for (let j = 0; j < 12; j++) {
            c2.fillStyle = j % 2 ? milk2 : gold6;
            c2.fillRect(
              x + cos27(j * 5) * life * 30,
              y - sin28(j) * life * 36 - 16 * life,
              4,
              4
            );
          }
          c2.globalAlpha = 1;
        }
        const growth = clamp(life / (duration - hatch), 0, 1), swimUp = clamp(life / 3, 0, 1);
        const u = (life + (a2 >= duration && n.replay < 0 ? n.adultClock : 0)) * 0.79 + i * 2;
        swim(
          c2,
          i + 2,
          baby.id,
          x + sin28(u) * swimUp * 33,
          y - (1 - (1 - swimUp) ** 2) * (55 + i % 2 * 57 + sin28(u * 2) * 13),
          Math.tanh(cos27(u) * 4),
          t,
          0.42 + (n.species === 10 ? 1.1 : 1.36) * growth,
          -0.14 * cos27(u * 2)
        );
      });
    c2.restore();
  }
  function nurseryView(c2, g2) {
    const n = g2.nursery, b2 = n.brood, info = entries[n.species], a2 = n.time;
    c2.save();
    c2.fillStyle = navy5;
    c2.fillRect(0, 0, 405, 720);
    button4(c2, 12, 15, 77, 39, "\u2039 \u5C55\u5385");
    text(c2, "\u7E41\u80B2\u5BA4", 202, 35, 22);
    text(c2, "\u80B2\u6210 " + g2.save.hatched + " \u5C3E", 344, 35, 13, aqua3);
    if (!b2) {
      button4(c2, 15, 78, 56, 41, "\u25C0");
      button4(c2, 334, 78, 56, 41, "\u25B6");
    }
    text(c2, info.name, 202, 90, 19, gold6);
    text(
      c2,
      b2 ? n.replay >= 0 ? "\u6210\u957F\u56DE\u653E" : "\u7B2C " + (g2.save.hatched / 3 + 1) + " \u7A9D  \xB7  " + b2.parents.map((k) => k >= total ? info.alt : "\u539F\u8272").join(" \xD7 ") : "\u53EF\u9009\u6210\u9C7C " + (n.count(n.species) + n.count(n.species + total)) + " \u5C3E   \xB7   " + (n.species + 1) + " / " + total,
      202,
      116,
      13,
      aqua3
    );
    scene2(c2, g2);
    if (!b2) {
      for (let j = 0; j < 2; j++) {
        const x = 13 + j * 193;
        text(c2, "\u4EB2\u9C7C " + (j ? "B" : "A"), x + 93, 395, 16);
        for (let r2 = 0; r2 < 2; r2++) {
          const id = n.species + r2 * total, active = n.pair[j] === id, count = n.count(id), y = 418 + r2 * 60;
          plate(
            c2,
            x,
            y,
            185,
            51,
            active ? gold6 : blue4,
            active ? milk2 : "#37577a"
          );
          text(
            c2,
            (active ? "\u2713  " : "") + (r2 ? "\u2726 " + info.alt : "\u539F\u8272") + "   \xD7 " + count,
            x + 93,
            y + 26,
            16,
            active ? navy5 : count ? milk2 : "#87a3be"
          );
        }
      }
      const o = odds(n.pair);
      if (n.valid) {
        text(
          c2,
          "\u6BCF\u679A\u5375\u7684\u7A00\u6709\u82B1\u8272\u6982\u7387  " + (o.inherit + o.mutation) + "%",
          202,
          561,
          16,
          gold6
        );
        text(
          c2,
          "\u76F4\u63A5\u9057\u4F20 " + o.inherit + "%    \xB7    \u53D8\u5F02 " + o.mutation + "%    \xB7    \u539F\u8272 " + (100 - o.inherit - o.mutation) + "%",
          202,
          589,
          13,
          aqua3
        );
      } else text(c2, "\u9700\u8981\u4E24\u5C3E\u540C\u79CD\u6210\u9C7C\uFF0C\u53EF\u5728\u56FE\u9274\u67E5\u627E\u6D77\u57DF", 202, 571, 15, gold6);
      text(c2, "\u53EF\u9009\u5C55\u7F38\u548C\u6682\u517B\u7BB1\u4E2D\u7684\u9C7C\uFF0C\u914D\u5BF9\u540E\u4FDD\u7559\u4EB2\u9C7C", 202, 618, 13);
      button4(
        c2,
        17,
        643,
        371,
        52,
        n.valid ? "\u5F00\u59CB\u7E41\u80B2   \xB7   3 \u679A\u5375   \xB7   68 \u79D2" : "\u6210\u9C7C\u6570\u91CF\u4E0D\u8DB3",
        n.valid ? gold6 : "#738fa8"
      );
    } else {
      const phase = stage(a2), pct = clamp((a2 - 20) / 48, 0, 1);
      for (let j = 0; j < 6; j++) {
        const x = 40 + j * 65;
        if (j < 5) {
          c2.fillStyle = j < phase ? aqua3 : blue4;
          c2.fillRect(x, 395, 66, 4);
        }
        c2.fillStyle = j <= phase ? gold6 : "#3e6483";
        c2.fillRect(x - 6, 391, 12, 12);
        text(c2, stages[j], x, 424, 13, j <= phase ? milk2 : "#81a1bc");
      }
      text(
        c2,
        phase === 5 ? "\u4E09\u5C3E\u5C0F\u9C7C\u5DF2\u957F\u6210" : phase === 4 ? "\u5E7C\u9C7C\u6210\u957F  " + Math.floor(pct * 100) + "%" : [
          "\u4EB2\u9C7C\u6B63\u5728\u9760\u8FD1",
          "\u9C7C\u5375\u6B63\u5728\u843D\u5230\u6C99\u5E8A\u4E0A",
          "\u5375\u91CC\u7684\u5C0F\u9C7C\u5F00\u59CB\u6D3B\u52A8",
          "\u5E7C\u9C7C\u6B63\u5728\u7834\u58F3"
        ][phase],
        202,
        458,
        18,
        gold6
      );
      plate(c2, 21, 484, 363, 111, blue4);
      b2.children.forEach((baby, i) => {
        const x = 82 + i * 120;
        if (a2 >= 20 + i * 2) {
          const rare2 = baby.id >= total;
          text(
            c2,
            rare2 ? "\u2726 " + info.alt : "\u539F\u8272",
            x,
            524,
            16,
            rare2 ? gold6 : milk2
          );
          text(
            c2,
            baby.origin === "\u539F\u8272" ? "\u666E\u901A\u82B1\u8272" : baby.origin,
            x,
            560,
            13,
            aqua3
          );
        } else {
          text(c2, "\u9C7C\u5375 " + (i + 1), x, 524, 15);
          text(c2, a2 < 4 + i * 1.4 ? "\u5F85\u4EA7\u5375" : "\u7B49\u5F85\u7834\u58F3", x, 560, 13, aqua3);
        }
      });
      text(
        c2,
        n.replay >= 0 ? "\u56DE\u653E\u4E2D \xB7 \u4E0D\u5F71\u54CD\u7E41\u80B2\u7ED3\u679C" : a2 >= duration ? "\u9886\u53D6\u540E\u53EF\u5728\u6682\u517B\u7BB1\u9009\u62E9\u5C55\u7F38" : "\u8FD8\u9700 " + Math.ceil(duration - a2) + " \u79D2 \xB7 \u79BB\u5F00\u540E\u4ECD\u4F1A\u6210\u957F",
        202,
        615,
        14
      );
      if (n.replay >= 0) button4(c2, 15, 643, 375, 52, "\u7ED3\u675F\u56DE\u653E");
      else if (a2 >= duration) {
        button4(c2, 15, 643, 125, 52, "\u56DE\u653E\u6210\u957F");
        button4(c2, 151, 643, 239, 52, "\u9886\u5165\u6682\u517B\u7BB1 \xD7 3", gold6);
      } else button4(c2, 15, 643, 375, 52, "\u8FD4\u56DE\u5C55\u5385");
    }
    if (g2.until > g2.time) {
      plate(c2, 58, 148, 289, 36, navy5);
      text(c2, g2.msg, 202, 166, 14);
    }
    c2.restore();
  }

  // src/hallIcons.ts
  var palette = {
    o: "#0a1e43",
    b: "#2a69b8",
    a: "#30cbe1",
    w: "#fff8d9",
    y: "#ffda59",
    g: "#bf6b28",
    r: "#f75c47",
    t: "#128c92",
    p: "#fc98ac"
  };
  var glyphs = {
    whale: [
      "    a  a     ",
      "     aa      ",
      "  oooooo  o o",
      " obaaaabo oba",
      "oaaawaaaboab ",
      "oaaaaaaoaaab ",
      "oaaaaaooaabb ",
      "obwaaaaabbbo ",
      " owwbbbbwwo  ",
      "  owwwwwoo   ",
      "   ooooo     "
    ],
    ticket: [
      "          oo ",
      "        ooyo ",
      "      ooywryo",
      "    ooyywyryo",
      "  ooyrywyyyyo",
      " oyyryywyyo  ",
      "oyyyyryyo    ",
      "oywyyroo     ",
      " oyyoo       ",
      "  oo         "
    ],
    coin: [
      "   ooooo   ",
      "  oyywyyo  ",
      " oywwwgyyo ",
      "oyygggggyyo",
      "oygyywygygo",
      "owgywwygygo",
      "oygyyyyyygo",
      "oyygggggygo",
      " ogyyyyygo ",
      "  ogggggo  ",
      "   ooooo   "
    ],
    build: [
      " ooooooooooo ",
      "oyyyyyyyyyyyo",
      " ooooooooooo ",
      " oawaaaaabbo ",
      " oawaaabbabo ",
      " oaaaabbbabo ",
      " oaaatabbabo ",
      " oatataatabo ",
      " otatytytato ",
      " ogyyyyyyygo ",
      "ooooooooooooo",
      "obbbbbbbbbbbo",
      " ooooooooooo "
    ],
    net: [
      "    oooo     ",
      "  ooaaaaoo   ",
      " oawawawabo  ",
      "oawawawawabo ",
      "oaawawawabbo ",
      "oawawawawabo ",
      " oawawawabo  ",
      "  oobbbboo   ",
      "    ooooogo  ",
      "         oyo ",
      "          oyo",
      "           oo"
    ],
    boat: [
      "      oo     ",
      "     oro     ",
      "     owyo    ",
      "    owworo   ",
      "   owwwowro  ",
      "  owwwwowwro ",
      " owwwwwooooo ",
      "oooooooyooooo",
      " orrrrrrrrro ",
      "  ogyyyyygo  ",
      "   ooooooo   ",
      " aaabaaabaaa ",
      "   aaaaaaa   "
    ],
    egg: [
      "     ooo     ",
      "    owwwo    ",
      "   owwwwwo   ",
      "  owwwppwwo  ",
      "  owwprrpwo  ",
      " owwwppppwwo ",
      " owppwwwwwwo ",
      " oprrpwwppwo ",
      " owppwwprrpo ",
      "  owwwpppwo  ",
      "   oogggoo   ",
      "     ooo     "
    ],
    book: [
      " ooooo ooooo ",
      "orrrrroaaaaao",
      "orwwwwoawwwao",
      "orwwwwowwwwao",
      "orwrrwowbbwao",
      "orwwwwowwwwao",
      "orwrrwowbbwao",
      "orwwwwowwwwao",
      "orrrrroaaaaao",
      " ooooooooooo ",
      "      o      "
    ]
  };
  function glyph(c2, key2, x, y, u) {
    const a2 = glyphs[key2];
    c2.save();
    c2.translate(x - a2[0].length * u / 2, y - a2.length * u / 2);
    for (let j = 0; j < a2.length; j++)
      for (let i = 0; i < a2[j].length; i++) {
        const col = palette[a2[j][i]];
        if (col) {
          c2.fillStyle = col;
          c2.fillRect(i * u, j * u, u + 0.08, u + 0.08);
        }
      }
    c2.restore();
  }

  // src/visitors.ts
  var { sin: sin29, cos: cos28, abs: abs11 } = Math;
  var navy6 = "#101735";
  var cream2 = "#fff4d1";
  var outfits = [
    ["#d94840", "#ff7650", "#ffd58d", "#6c383a", "#ad5544", "#ffbe32"],
    ["#157387", "#32cdb2", "#99ffe2", "#20203e", "#494162", "#4999f8"],
    ["#e07621", "#ffbe32", "#ffeb87", "#793339", "#ca663b", "#ff5757"],
    ["#3949a2", "#6681f4", "#8befef", "#292442", "#58425a", "#ee7549"],
    ["#b53769", "#ff7597", "#ffb8cf", "#773933", "#cd773b", "#79e8dd"],
    ["#225baf", "#2da1e5", "#9af8ff", "#3b2456", "#7a4483", "#ffaf3c"],
    ["#457335", "#87bd56", "#e7ff9e", "#492635", "#92433a", "#ff7151"],
    ["#963b44", "#e85b44", "#ffb778", "#1d203b", "#483f5e", "#fff5cd"]
  ];
  function smooth(u) {
    u = Math.max(0, Math.min(1, u));
    return u * u * (3 - 2 * u);
  }
  var clerk = new Guest(1, 0, 0);
  clerk.dir = 2;
  clerk.front = 1;
  function cashier(c2, time) {
    clerk.age = time;
    person(c2, clerk);
  }
  function person(c2, v) {
    const id = v.id, t = v.age + id * 1.71, face2 = abs11(v.facing), back = v.front < 0.48 && face2 < 0.55;
    const side = face2 >= 0.55, child = id % 4 === 2;
    const [shade3, shirt, edge, hair2, shine, hat] = outfits[id % 8];
    const skin4 = ["#ffd3a0", "#fcb77e", "#ffe0b4", "#d78a5d"][Math.floor(id / 2) % 4], blush = "#e37861";
    const mode = id % 8;
    const photo = v.phase === "photo" ? smooth(v.elapsed / 0.42) * smooth(v.timer / 0.38) : 0;
    const pay = v.phase === "pay" ? smooth(v.elapsed / 0.42) * smooth(v.timer / 0.36) : 0;
    const aim = v.approach, walking = v.pace, step3 = sin29(v.stride) * walking;
    const breath = sin29(t * 2.6) * 0.37;
    const bob = abs11(sin29(v.stride)) * 1.36 * walking + breath;
    const point2 = v.phase === "watch" ? smooth(v.elapsed / 0.65) * smooth(v.timer / 0.5) * (id % 3 === 2 || v.excited && id % 2 === 0 ? 1 : 0) : 0;
    const box3 = (x, y, w, h, color) => {
      c2.fillStyle = color;
      c2.fillRect(x, y, w, h);
    };
    const pill = (x, y, w, h, col, r2 = 1) => {
      box3(x + r2, y, w - r2 * 2, h, col);
      box3(x, y + r2, w, h - 2 * r2, col);
    };
    const limb = (x, y, u, z, width, col) => {
      c2.beginPath();
      c2.moveTo(x, y);
      c2.lineTo(u, z);
      c2.lineWidth = width;
      c2.strokeStyle = col;
      c2.stroke();
    };
    c2.save();
    c2.translate(v.sx, v.sy);
    c2.scale((child ? 0.83 : 1) * (v.facing < -0.1 ? -1 : 1), child ? 0.83 : 1);
    c2.lineCap = "round";
    for (let j = 0; j < 2; j++) {
      c2.fillStyle = j ? "#07143687" : "#081e503d";
      c2.beginPath();
      c2.ellipse(1, -0.4, 14 - j * 4, 4.3 - j, 0, 0, Math.PI * 2);
      c2.fill();
    }
    function leg(d2) {
      const reach = d2 * step3, raise = walking * Math.max(0, d2 * cos28(v.stride)) * 3.3;
      const x = d2 * (3.45 - 2.6 * face2) + reach * 5.4 * face2;
      const y = -2 - raise + reach * (1 - face2) * (back ? -2.3 : 2.3);
      const hip = d2 * (3 - face2 * 2.1), knee = (hip + x) * 0.5 + raise * face2 * 0.78;
      for (let j = 0; j < 2; j++) {
        const color = j ? d2 > 0 ? "#40517a" : "#27375e" : navy6;
        limb(hip, -12 - bob, knee, -7 - raise * 0.38, 6 - j * 2.1, color);
        limb(knee, -7 - raise * 0.38, x, y - 1, 5.7 - j * 2, color);
      }
      pill(x - 3.4, y - 2.5, 7.1 + face2, 4.9, navy6);
      box3(x - 2.4, y - 0.6, 5 + face2, 1.5, cream2);
      box3(x - 0.9, y - 1.9, 3 + face2, 1.3, edge);
    }
    leg(-1);
    leg(1);
    c2.translate(step3 * 0.52, -bob - 0.9 * aim);
    c2.rotate(face2 * walking * 0.045 + sin29(t * 2) * 0.012);
    function arm(d2) {
      const lift = d2 === 1 ? Math.max(photo, pay, point2) : photo * 0.78;
      const ax = d2 * (7 - 5 * face2), ay = -21;
      const handX = ax + d2 * (1.6 + 3 * lift) + face2 * (8 * lift - step3 * d2 * 5.3);
      const handY = -12.7 - abs11(step3) * 0.96 - (d2 === 1 ? photo * 18 + pay * 7 + point2 * 14 : photo * 12);
      const elbowX = (ax + handX) * 0.5 + d2 * (1.1 + lift * 3.2);
      const elbowY = (ay + handY) * 0.5 + lift * 3.4;
      for (let j = 0; j < 2; j++) {
        limb(elbowX, elbowY, handX, handY, 5.6 - j * 2, j ? skin4 : navy6);
        limb(ax, ay, elbowX, elbowY, 7 - j * 2, j ? shirt : navy6);
      }
      box3(elbowX - 2, elbowY - 1, 4, 1.55, edge);
      box3(handX - 1.35, handY - 1, 2.8, 1.8, skin4);
      if (d2 === 1 && pay > 0.02) {
        c2.save();
        c2.globalAlpha = smooth(pay * 4);
        c2.translate(handX + 1, handY);
        c2.rotate((1 - pay) * 1.2 - 0.1);
        pill(-1, -4, 11, 8, navy6);
        box3(0, -3, 9, 6, cream2);
        box3(5, -3, 2, 6, "#ed6254");
        box3(1, -2, 3, 1, "#ca8238");
        c2.restore();
      }
    }
    arm(-1);
    pill(-8.6 + face2 * 1.2, -24, 17.2 - face2 * 2.4, 15.5, navy6, 2);
    pill(-7 + face2, -23, 14 - face2 * 2, 12.6, shade3, 1.5);
    box3(-6 + face2, -22, 12 - 2 * face2, 9, shirt);
    box3(-5 + face2, -21, 10 - 2 * face2, 1.5, edge);
    box3(-6 + face2, -12, 12 - 2 * face2, 1.3, edge);
    if (mode % 2) box3(-6, -16, 12, 1.3, cream2);
    if (!back && !side) {
      box3(-3, -23, 6, 3, skin4);
      box3(-2, -20, 4, 2, cream2);
      box3(2, -18, 2.5, 2.4, edge);
    }
    if (back || side) {
      c2.save();
      c2.translate(-face2 * 6, step3 * 0.5);
      pill(-6.9, -21, 13.8 - face2 * 4, 12.5, navy6, 2);
      pill(-5.8, -20, 11.6 - face2 * 4, 10, mode % 2 ? "#995438" : "#236195");
      box3(-5, -19, 10 - face2 * 4, 4, mode % 2 ? "#ffb250" : "#4fcbee");
      box3(-4, -18.5, 8 - face2 * 4, 1, "#fff7c5");
      box3(-2 - face2 * 2, -16, 3, 3, navy6);
      box3(-1.5 - face2 * 2, -16, 2, 2, "#ffdc73");
      box3(-4, -12.6, 8 - face2 * 4, 1.2, mode % 2 ? "#e88842" : "#42b4db");
      c2.restore();
    }
    const look = aim * (v.gaze + 0.17 * sin29(t * 1.93)) * (1 - 0.75 * photo);
    c2.save();
    c2.translate(look * 2.38 + face2 * 0.8, -32 - aim * 1.8);
    c2.rotate(0.138 * look + step3 * 0.025 - 0.05 * photo);
    if (mode === 2 || mode === 4 || mode === 6) {
      for (const d2 of [-1, 1]) {
        if (side && d2 > 0) continue;
        c2.save();
        c2.translate(8 * d2, 1);
        c2.rotate(-step3 * 0.23 + d2 * 0.2);
        pill(-4, -1, 8, mode === 6 ? 13 : 10, navy6, 2);
        pill(-3, 0, 6, 7, hair2);
        box3(-2, 0, 4, 2, hat);
        c2.restore();
      }
    }
    pill(-11, -9, 22, 19, navy6, 4);
    pill(-12, -6, 24, 13, navy6, 3);
    pill(-10, -8, 20, 16, hair2, 3);
    box3(-7, -9, 13, 3, hair2);
    box3(-6, -7, 8, 1.5, shine);
    box3(-8, -6, 3, 2, shine);
    if (back) {
      box3(-9, 2, 18, 4, hair2);
      box3(-7, 5, 14, 2, hair2);
      for (let i = 0; i < 3; i++) box3(-7 + i * 5, 4 + i % 2, 3, 3, shine);
      box3(-9, -2, 3, 4, shine);
      box3(7, -1, 2, 3, shine);
      box3(-7, -3, 6, 1.3, shine);
      box3(-3, -4, 4, 1.3, shine);
      box3(-7, -3, 2, 1, "#fff8cc80");
      if (abs11(look) > 0.3) {
        const w = 1 + 3.8 * smooth((abs11(look) - 0.3) / 0.83);
        const x = look < 0 ? -11 : 11 - w;
        pill(x, -0.5, w, 6, skin4, 0.5);
        box3(x + 0.5, 3, w * 0.54, 1.3, blush);
        if (w > 3.2) box3(look < 0 ? x : x + w - 1, 0, 1, 2, navy6);
      }
    } else {
      const left = side ? 1 : -8;
      pill(left, -3, side ? 10 : 17, 11, skin4, 2);
      box3(left + 1, 6, side ? 7 : 14, 1.4, "#eb9563");
      box3(left, -4, 4, 4, hair2);
      box3(left + 4, -4, 3, 2, hair2);
      pill(left - 2, 1, 4, 4, skin4);
      const blink = t * 1.06 % 3.4 < 0.105;
      for (const d2 of [-1, 1]) {
        if (side && d2 < 0) continue;
        const x = side ? 6 : d2 * 4;
        box3(x, blink ? 2 : 0, 2.1, blink ? 1 : 3.8, navy6);
        if (!blink) box3(x + 0.3, 0, 1, 1, "#d0f5ff");
        box3(x - 1, 4, 3, 1.2, blush);
      }
      box3(side ? 9 : 0, 4.8, 2, 1, "#983845");
    }
    if (mode === 0 || mode === 5) {
      pill(-10, -11, 20, 8, navy6, 2);
      pill(-9, -10, 18, 7, hat);
      box3(-7, -10, 11, 1.6, cream2);
      box3(-9, -6, 18, 2, "#c55940");
      pill(-14, -5, 28, 5, navy6);
      box3(-13, -4, 26, 2, "#ffe18a");
      box3(-11, -4, 16, 1, cream2);
    } else if (mode === 1 || mode === 7) {
      pill(-11, -11, 22, 9, navy6, 3);
      pill(-10, -10, 20, 7, hat, 2);
      box3(-6, -10, 9, 1.5, cream2);
      box3(-1, -12, 3, 2, navy6);
      if (back) {
        box3(-5, -5, 10, 3, navy6);
        box3(-4, -4, 8, 2, edge);
      } else {
        box3(side ? 0 : -10, -5, side ? 15 : 21, 3, navy6);
        box3(side ? 0 : -9, -5, side ? 14 : 19, 1.5, edge);
      }
    } else if (mode === 2 || mode === 4) {
      pill(-8, -10, 7, 5, hat);
      pill(0, -10, 7, 5, hat);
      box3(-2, -9, 4, 4, cream2);
    } else if (mode === 3) {
      box3(-10, -5, 20, 2, edge);
      pill(-12, -3, 5, 8, navy6);
      box3(-11, -2, 3, 5, hat);
      box3(9, -2, 3, 5, hat);
    }
    c2.restore();
    arm(1);
    if (v.excited && v.phase === "watch" && v.elapsed < 1.35) {
      c2.save();
      c2.globalAlpha = smooth(v.elapsed / 0.28) * smooth((1.35 - v.elapsed) / 0.44);
      c2.translate(10, -53 - 4 * Math.sin(v.elapsed * 2));
      pill(-7, -7, 15, 15, navy6);
      pill(-6, -6, 13, 13, "#fbdf84");
      box3(-1, -4, 3, 6, navy6);
      box3(-1, 3, 3, 2, navy6);
      c2.restore();
    }
    if (photo > 0) {
      c2.save();
      c2.globalAlpha = smooth(photo * 4);
      c2.translate(9.5 + photo * 4, -15 - 17.5 * photo);
      c2.scale(0.85 + 0.27 * photo, 0.85 + 0.27 * photo);
      c2.rotate((1 - photo) * 0.81);
      pill(-6, -5, 13, 10, navy6);
      box3(-4, -6, 5, 2, navy6);
      box3(-5, -4, 11, 2, "#e4edf4");
      box3(-4, -1, 7, 4, "#287ac3");
      box3(-3, -1, 4, 2, "#73f4fa");
      box3(-1, 0, 2, 1, "#fff29c");
      box3(2, -5, 3, 1.5, "#fffdeb");
      box3(4, -1, 1.5, 1.5, "#ff6751");
      c2.restore();
      const flash = 1 - abs11(v.timer - 0.69) / 0.135;
      if (flash > 0) {
        c2.save();
        c2.translate(16, -39);
        c2.globalAlpha = flash;
        const glow2 = c2.createRadialGradient(0, 0, 0, 0, 0, 21);
        glow2.addColorStop(0, "#fffdf6");
        glow2.addColorStop(1, "#ccfaff00");
        c2.fillStyle = glow2;
        c2.fillRect(-21, -21, 42, 42);
        box3(-1, -12, 2, 24, "white");
        box3(-12, -1, 24, 2, "white");
        box3(-4, -4, 8, 8, cream2);
        c2.restore();
      }
      if (v.timer < 0.59) {
        c2.save();
        c2.globalAlpha = smooth(v.timer / 0.17) * smooth((0.59 - v.timer) / 0.13);
        c2.translate(0, -60 + v.timer * 12);
        pill(-8, -7, 16, 13, navy6);
        pill(-7, -6, 14, 11, cream2);
        box3(-1, 5, 3, 2, cream2);
        for (const [j, row] of [
          "0110110",
          "1111111",
          "1111111",
          "0111110",
          "0011100",
          "0001000"
        ].entries())
          for (let i = 0; i < 7; i++)
            if (row[i] === "1")
              box3(
                i * 1.22 - 4.2,
                j * 1.22 - 4,
                1.3,
                1.3,
                v.excited ? "#ff9232" : "#fa5260"
              );
        c2.restore();
      }
    }
    c2.restore();
  }

  // src/hallArt.ts
  var navy7 = "#081634";
  var gold7 = "#edab42";
  var sun = "#fff3aa";
  var cream3 = "#fff2d3";
  var { sin: sin30, cos: cos29, PI: PI13 } = Math;
  function rect(c2, x, y, w, h, col) {
    c2.fillStyle = col;
    c2.fillRect(x, y, w, h);
  }
  function panel2(c2, x, y, w, h, color, n = 2) {
    rect(c2, x + n, y, w - 2 * n, h, color);
    rect(c2, x, y + n, n, h - 2 * n, color);
    rect(c2, x + w - n, y + n, n, h - 2 * n, color);
  }
  function line4(c2, color, w, ...p) {
    c2.strokeStyle = color;
    c2.lineWidth = w;
    c2.beginPath();
    for (let i = 0; i < p.length; i += 2) c2.lineTo(p[i], p[i + 1]);
    c2.stroke();
  }
  function poly2(c2, color, ...p) {
    c2.fillStyle = color;
    c2.beginPath();
    for (let i = 0; i < p.length; i += 2) c2.lineTo(p[i], p[i + 1]);
    c2.closePath();
    c2.fill();
  }
  function label3(c2, s, x, y, size, col) {
    c2.font = "bold " + size + 'px "Microsoft YaHei",sans-serif';
    c2.textAlign = "center";
    c2.textBaseline = "middle";
    c2.fillStyle = col;
    c2.fillText(s, x, y);
  }
  function glow(c2, x, y, r2, col) {
    const g2 = c2.createRadialGradient(x, y, 0, x, y, r2);
    g2.addColorStop(0, col);
    g2.addColorStop(1, col.slice(0, 7) + "00");
    c2.fillStyle = g2;
    c2.fillRect(x - r2, y - r2, r2 * 2, r2 * 2);
  }
  function diamond(c2, x, y, r2, col) {
    poly2(c2, col, x - r2, y, x, y - r2, x + r2, y, x, y + r2);
  }
  function bolt(c2, x, y) {
    rect(c2, x - 1.5, y - 1.5, 3, 3, "#7e4529");
    rect(c2, x - 1.5, y - 1.5, 2.5, 2.5, gold7);
    rect(c2, x - 1.5, y - 1.5, 1.25, 1.25, sun);
  }
  function plaque(c2, x, y, w, h, fill) {
    panel2(c2, x, y + 2, w, h, navy7, 4);
    panel2(c2, x, y, w, h, navy7, 4);
    panel2(c2, x + 1.5, y + 1.5, w - 3, h - 3, "#aa6029", 3);
    panel2(c2, x + 1.5, y + 1.5, w - 3, h - 5, gold7, 3);
    panel2(c2, x + 3, y + 3, w - 6, h - 7, fill);
    rect(c2, x + 5, y + 1.5, w - 10, 1, sun);
  }
  function kiosk(c2, t, selling) {
    c2.save();
    c2.translate(23, 453);
    const b2 = (x, y, w, h, col) => rect(c2, x, y, w, h, col);
    panel2(c2, -4, 82, 107, 16, "#09143677", 5);
    panel2(c2, 0, 7, 97, 86, navy7, 4);
    b2(3, 14, 91, 75, "#9e482a");
    b2(6, 19, 86, 47, "#382037");
    b2(9, 24, 79, 35, "#122144");
    for (let x = 12; x < 88; x += 7) b2(x, 24, 2, 33, "#293055");
    glow(c2, 50, 38, 47, "#ff913d85");
    for (let x of [4, 84]) {
      b2(x, 16, 9, 66, "#673038");
      b2(x + 1, 17, 5, 56, "#bd5e30");
      b2(x + 1, 17, 2, 56, "#ffb957");
      for (let y of [26, 48, 78]) {
        b2(x - 1, y, 11, 5, "#702f28");
        b2(x - 1, y, 11, 3, gold7);
        b2(x, y, 7, 1, sun);
      }
    }
    b2(15, 26, 14, 21, navy7);
    b2(16, 27, 12, 18, "#fff4c5");
    b2(17, 28, 10, 4, "#ef6748");
    for (let j = 0; j < 3; j++) {
      b2(18, 34 + 3 * j, 5, 1.5, "#8c5762");
      b2(24, 34 + j * 3, 2, 1.5, "#b75f50");
    }
    b2(66, 32, 16, 14, "#43263c");
    b2(66, 32, 16, 2, gold7);
    for (let i = 0; i < 4; i++) {
      b2(
        67 + i * 3.6,
        26 - i % 2 * 2,
        3,
        6 + i % 2 * 2,
        i % 2 ? "#94fbdb" : "#f69546"
      );
    }
    c2.save();
    c2.translate(47 + selling * 2, 64);
    c2.scale(0.88, 0.88);
    cashier(c2, t);
    c2.restore();
    b2(1, 57, 95, 34, navy7);
    b2(4, 58, 89, 30, "#83402e");
    for (let j = 0; j < 11; j++) {
      b2(5 + 8 * j, 63, 7, 23, j % 2 ? "#ae5331" : "#ca6c3c");
      b2(5 + 8 * j, 63, 1, 22, "#eda050");
    }
    b2(1, 54, 95, 9, navy7);
    b2(2, 54, 93, 6, "#d48542");
    b2(3, 54, 91, 3, "#ffe78e");
    b2(4, 54, 88, 1, "#fff9c4");
    b2(1, 85, 95, 4, "#4c2833");
    b2(3, 85, 91, 1.5, gold7);
    plaque(c2, 17, 61, 63, 23, "#183852");
    label3(c2, "\u5165  \u573A", 47, 72, 11, cream3);
    line4(c2, gold7, 1.5, 69, 69, 72, 72, 69, 75);
    for (let x of [10, 86]) {
      diamond(c2, x, 72, 4, "#853730");
      diamond(c2, x, 72, 2.6, sun);
    }
    b2(64, 45, 15, 9, navy7);
    b2(66, 46, 11, 4, "#45cec7");
    b2(67, 47, 6, 1, sun);
    b2(62, 51, 19, 3, "#3f6178");
    for (let i = 0; i < 3; i++) {
      b2(15 + i, 52 - i * 2, 14, 2, i % 2 ? "#fa6e49" : cream3);
    }
    b2(79 + selling * 5, 53 - selling * 3, 11, 3, cream3);
    b2(84 + selling * 5, 53 - selling * 3, 2, 3, "#ff6b5b");
    poly2(c2, navy7, -5, 16, 3, 0, 93, 0, 102, 16, 102, 22, -5, 22);
    for (let i = 0; i < 9; i++) {
      const x = -3 + i * 11.5, top2 = 4 + i * 9.9;
      poly2(
        c2,
        i % 2 ? "#fff1bd" : "#e74839",
        top2,
        2,
        top2 + 10,
        2,
        x + 11.6,
        15,
        x,
        15
      );
      poly2(
        c2,
        i % 2 ? "#fffce7" : "#ff8060",
        top2 + 1,
        3,
        top2 + 4,
        3,
        x + 5,
        14,
        x + 1,
        14
      );
      panel2(c2, x, 14, 11.6, 9, "#42243a");
      panel2(c2, x + 0.4, 14, 10.7, 7, i % 2 ? "#edba75" : "#ae3036");
      b2(x + 0.6, 14, 10.4, 2, i % 2 ? cream3 : "#ff8b4c");
      if (i % 2 === 0) {
        glow(c2, x + 5, 21, 10, "#ffc4508a");
        b2(x + 4, 20, 3, 3, sun);
      }
    }
    plaque(c2, 10, -15, 77, 25, "#a1352e");
    label3(c2, "\u552E\u7968\u5904", 48, -2, 13, cream3);
    for (let x of [18, 78]) {
      diamond(c2, x, -3, 3, gold7);
      b2(x - 1, -4, 2, 2, sun);
    }
    c2.restore();
  }
  function compass(c2, x, y) {
    c2.save();
    c2.translate(x, y);
    c2.scale(1, 0.83);
    c2.fillStyle = "#102c567e";
    c2.beginPath();
    c2.arc(0, 0, 53, 0, PI13 * 2);
    c2.fill();
    for (let r2 of [52, 49, 41, 15]) {
      c2.beginPath();
      c2.arc(0, 0, r2, 0, PI13 * 2);
      c2.strokeStyle = r2 === 49 ? "#77dbc983" : "#ecbd7287";
      c2.lineWidth = r2 === 52 ? 1.6 : 0.85;
      c2.stroke();
    }
    c2.rotate(-PI13 / 16);
    for (let i = 0; i < 32; i++) {
      c2.rotate(PI13 / 16);
      rect(c2, -0.6, -48, 1.2, i % 4 ? 2 : 5, "#fee09690");
      if (i % 4 === 0) {
        const length = i % 8 ? 27 : 43;
        poly2(c2, "#123965", -7, -7, 0, -length, 7, -7, 0, 0);
        poly2(c2, i % 8 ? "#54d6d19e" : "#ffda899e", -6, -7, 0, -length, 0, 0);
        poly2(c2, "#92d8d979", 0, -length, 6, -7, 0, 0);
      }
    }
    c2.rotate(PI13 / 16);
    diamond(c2, 0, 0, 8, "#11365d");
    diamond(c2, 0, 0, 5, "#f1c876bd");
    c2.restore();
  }
  function floor3(c2, t) {
    c2.save();
    c2.beginPath();
    c2.rect(26, 199, 352, 396);
    c2.clip();
    for (let j = 0; j < 16; j++)
      for (let i = 0; i < 14; i++) {
        const x = 13 + i * 26.1, y = 199 + j * 30.4;
        if (i % 2 === 1 && j % 2 === 1) {
          diamond(c2, x, y, 3.9, "#102d56");
          diamond(c2, x, y, 2.45, "#71bdca9c");
          diamond(c2, x, y, 1.3, "#ffd886c4");
        }
        rect(c2, x + 1, y + 1, 23, 1, "#92cfff28");
      }
    compass(c2, 202, 363);
    c2.globalCompositeOperation = "screen";
    for (let i = 0; i < 14; i++) {
      const x = 34 + i * 26, y = 200 + 11 * sin30(t * 0.75 + i);
      const a2 = 0.5 + 0.5 * sin30(i * 2 + t * 0.86);
      const fade = c2.createLinearGradient(x, y, x, y + 165);
      fade.addColorStop(0, "#52faff33");
      fade.addColorStop(1, "#1178af00");
      c2.globalAlpha = 0.18 + 0.61 * a2;
      c2.fillStyle = fade;
      c2.beginPath();
      c2.moveTo(x, y);
      c2.lineTo(x + 11, y);
      c2.lineTo(x + 61 + 13 * a2, y + 174);
      c2.lineTo(x + 20, y + 174);
      c2.fill();
    }
    c2.restore();
    for (const x of [22, 383])
      for (const y of [204, 357, 520]) glow(c2, x, y, 46, "#ffad3b29");
    for (let i = 0; i < 13; i++) {
      const x = 34 + i * 28;
      const w = 7 + 5 * sin30(i * 3 + t * 0.85);
      for (let j = 0; j < 3; j++)
        rect(
          c2,
          x + 4 * sin30(t + i + j),
          202 + j * 4,
          w + j * 3,
          1.35,
          "#5cffff33"
        );
    }
    for (let i = 0; i < 2; i++) {
      const x = i ? 306 : 141;
      panel2(c2, x - 18, 484, 36, 148, "#091e4299", 5);
      panel2(c2, x - 16, 486, 32, 144, i ? "#1986a26e" : "#9e38496b", 5);
      for (const d2 of [-1, 1]) {
        rect(c2, x + d2 * 14, 491, 1, 130, i ? "#75ead7aa" : "#ffd288bb");
        for (let j = 0; j < 5; j++)
          diamond(c2, x + d2 * 14, 493 + j * 29, 2.1, i ? "#99f5ee" : "#ffca6b");
      }
      for (let j = 0; j < 4; j++) {
        const y = 502 + j * 27;
        line4(
          c2,
          i ? "#9afaf4be" : "#ffe699bf",
          2,
          x - 5,
          y,
          x,
          y + (i ? 4 : -4),
          x + 5,
          y
        );
      }
    }
    plaque(c2, 329, 546, 50, 24, "#124b59");
    label3(c2, "\u51FA\u53E3", 354, 557.5, 11, cream3);
  }
  function frame3(c2, l, i, t, draw2) {
    const b2 = (x, y, w, h, col) => rect(c2, x, y, w, h, col);
    const trim = ["", "#8ec8d7", "#f9bd55", "#dfafff"][l], lit = ["#62faff", "#c7b1ff", "#70ffbf"][i % 3];
    glow(c2, 0, -16, 77, lit + "42");
    panel2(c2, -48, -5, 100, 15, "#04153585", 5);
    for (let d2 of [-1, 1]) {
      panel2(c2, d2 * 34 - 9, -5, 18, 11, navy7);
      b2(d2 * 34 - 7, 0, 14, 3, "#548095");
      b2(d2 * 34 - 6, 1, 11, 1, trim);
    }
    panel2(c2, -49, -88, 98, 90, navy7, 6);
    panel2(c2, -46, -85, 92, 83, "#264468", 4);
    b2(-45, -81, 90, 64, trim);
    b2(-42, -80, 84, 66, navy7);
    draw2();
    b2(-40, -78, 80, 1.5, "#f3ffffbb");
    b2(-40, -76, 1.6, 58, "#f1ffff9e");
    b2(37, -77, 2, 58, "#7ae8ff94");
    poly2(c2, "#c5f9ff31", -37, -75, -25, -75, -38, -46, -38, -66);
    poly2(c2, "#ffffff23", -21, -76, -17, -76, -36, -35, -38, -39);
    b2(-40, -20, 80, 4, "#083c647c");
    b2(-39, -17, 78, 1, lit);
    for (let d2 of [-1, 1]) {
      const x = d2 * 44;
      b2(x - 2, -77, 4, 59, "#183557");
      b2(x - 1.5, -75, 2, 54, trim);
      for (const y of [-78, -23]) {
        b2(x - 3, y, 6, 6, navy7);
        b2(x - 2.5, y + 1, 5, 4, gold7);
        bolt(c2, x, y + 3);
      }
    }
    panel2(c2, -50, -90, 100, 12, navy7, 4);
    panel2(c2, -48, -88, 96, 8, "#336083");
    b2(-44, -88, 88, 1.5, trim);
    b2(-38, -85, 76, 3, navy7);
    b2(-36, -84, 72, 1.5, lit);
    for (let j = 0; j < 3; j++) {
      b2(-32 + 29 * j, -79, 6, 1, sun);
      glow(c2, -29 + 29 * j, -78, 10, lit + "6a");
    }
    panel2(c2, -49, -17, 98, 18, navy7, 3);
    panel2(c2, -47, -15, 94, 13, "#244569");
    b2(-45, -15, 90, 1.5, trim);
    b2(-43, -4, 86, 1, "#578da9");
    for (let d2 of [-1, 1]) {
      const x = d2 * 29;
      for (let j = -3; j <= 3; j++) {
        b2(x + j * 3, -12, 2, 6, "#0b213f");
        b2(x + j * 3, -6, 2, 0.8, trim);
      }
      bolt(c2, d2 * 43, -9);
    }
    c2.save();
    c2.translate(-25, 0);
    panel2(c2, -17, -16, 34, 15, "#b77932", 3);
    panel2(c2, -16, -15, 32, 13, navy7, 3);
    label3(c2, "\u2605".repeat(l), 0, -8, 9.4, "#ffda63");
    c2.restore();
    for (let d2 of [-1, 1]) {
      diamond(c2, d2 * 4, -9, 2.5, trim);
      diamond(c2, d2 * 4, -9, 1, sun);
    }
    for (let j = 0; j < 4; j++)
      b2(-39 + j * 19 + sin30(t + j) * 3, 6 + j % 2 * 2, 14, 1.2, lit + "51");
  }
  function mainWindow(c2) {
    for (const d2 of [-1, 1]) {
      c2.save();
      c2.translate(d2 < 0 ? 24 : 381, 0);
      c2.scale(-d2, 1);
      rect(c2, -1, 65, 2, 121, "#edb34b");
      rect(c2, 2, 67, 1.5, 118, "#8ff3ff96");
      for (const y of [71, 180]) {
        panel2(c2, -3, y - 4, 7, 8, navy7);
        bolt(c2, 0.5, y);
      }
      poly2(c2, "#d3ffff24", 4, 62, 13, 50, 28, 50, 4, 108);
      c2.restore();
    }
    rect(c2, 26, 187, 353, 1.5, "#ffc961");
    rect(c2, 30, 185, 345, 1, "#68dcf3cc");
  }

  // src/museum.ts
  var navy8 = "#0c2046";
  var white2 = "#fff6da";
  var gold8 = "#ffbd37";
  var light2 = "#fffad4";
  function r(c2, x, y, w, h, color) {
    c2.fillStyle = color;
    c2.fillRect(x, y, w, h);
  }
  function text2(c2, s, x, y, n = 14, color = navy8) {
    c2.textAlign = "center";
    c2.textBaseline = "middle";
    c2.fillStyle = color;
    c2.font = "bold " + n + 'px "Microsoft YaHei",sans-serif';
    c2.fillText(s, x, y);
  }
  function sign(c2, x, y, w, h, s, bg2 = white2, n = 14) {
    const bar = y === 9;
    const deep2 = bar || y === 596 || y === 397;
    const base = deep2 ? "#102e51" : bg2;
    const rim = deep2 ? "#ebae57" : bg2 === gold8 ? "#fdd26b" : "#9de1df";
    function fill(a2, b2, d2, e, col) {
      r(c2, a2 + 4, b2, d2 - 8, e, col);
      r(c2, a2, b2 + 4, d2, e - 8, col);
      r(c2, a2 + 2, b2 + 2, d2 - 4, e - 4, col);
    }
    fill(x, y + 2, w, h, navy8);
    fill(x, y, w, h, navy8);
    fill(
      x + 1.5,
      y + 1.5,
      w - 3,
      h - 3,
      deep2 ? "#985f36" : bg2 === gold8 ? "#b46128" : "#48829e"
    );
    fill(x + 1.5, y + 1.5, w - 3, h - 6, rim);
    fill(x + 3, y + 3, w - 6, h - 9, base);
    r(c2, x + 6, y + 2, w - 12, 1, light2);
    r(c2, x + 5, y + 4, w - 10, deep2 ? 2 : 3, deep2 ? "#8beaff50" : "#ffffff7e");
    if (!deep2)
      r(c2, x + 5, y + h - 9, w - 10, 2, bg2 === gold8 ? "#ed912b" : "#efc68a");
    if (bar || y === 652 || y === 592 || y === 594 || y === 596) {
      for (let d2 of [x + 5, x + w - 7])
        r(c2, d2, y + h * 0.5 - 1, 2, 2, deep2 ? gold8 : "#b37b42");
    }
    const icon2 = bar ? x < 100 ? "whale" : x < 240 ? "ticket" : "coin" : s.startsWith("\u5EFA\u7F38") ? "build" : s.startsWith("\u6E14\u7F51") ? "net" : s === "\u51FA\u6D77\u9493\u9C7C" ? "boat" : s.startsWith("\u7E41\u80B2") ? "egg" : s.startsWith("\u56FE\u9274") ? "book" : void 0;
    const glyphSize = y === 652 ? 2 : 1.5;
    const shift = icon2 ? glyphSize * 7 : 0;
    if (icon2) glyph(c2, icon2, x + shift + 11, y + h * 0.5 - 1, glyphSize);
    const font = Math.min(
      n,
      (w - 14 - shift * 2) / Array.from(s).reduce((a2, v) => a2 + (v.charCodeAt(0) > 255 ? 1 : 0.61), 0)
    );
    text2(c2, s, x + w / 2 + shift, y + h / 2 - 1, font, deep2 ? light2 : navy8);
  }
  function tank(c2, g2, t, i) {
    const h = g2.hall, l = t.level, x = X2(t.col), y = Y2(t.row), time = g2.time;
    c2.save();
    c2.translate(x, y);
    frame3(c2, l, i, time, () => {
      c2.save();
      c2.translate(-40, -78);
      if (g2.exhibits.list[i]) scene(c2, g2, i, 80, 62, true);
      else seabed(c2, 80, 62, true);
      c2.restore();
    });
    const power = h.rep.power(i);
    if (power && !h.preview) placard(c2, power, time);
    if (h.selected === i) {
      c2.lineWidth = 2;
      c2.strokeStyle = h.preview ? h.valid ? "#6bff9a" : "#ff5353" : "#ffffbe";
      c2.strokeRect(-48, -88, 96, 92);
    }
    c2.restore();
  }
  function museum(c2, g2, bg2) {
    const h = g2.hall, t = g2.time, s = g2.save;
    c2.drawImage(bg2, 0, 0, 405, 720);
    ocean(c2, g2);
    mainWindow(c2);
    floor3(c2, t);
    if (h.preview)
      for (let i = 0; i < 13; i++)
        for (let j = 1; j <= 9; j++)
          r(c2, X2(i) - 12, Y2(j) - 12, 24, 24, "#a6fff83d");
    const layers = [];
    h.tanks.forEach((v, i) => {
      if (!h.preview || h.selected !== i)
        layers.push({ y: Y2(v.row), draw: () => tank(c2, g2, v, i) });
    });
    h.guests.forEach((v) => layers.push({ y: v.sy, draw: () => person(c2, v) }));
    layers.push({
      y: 493,
      draw: () => kiosk(
        c2,
        t,
        h.guests.some((v) => v.phase === "pay") ? 0.5 + 0.5 * Math.sin(t * 5) : 0
      )
    });
    layers.sort((a2, b2) => a2.y - b2.y).forEach((l) => l.draw());
    if (h.preview) tank(c2, g2, h.preview, h.selected);
    for (const a2 of h.floats)
      sign(c2, a2.x - 19, a2.y - 36 + a2.life * 20, 44, 25, a2.text, gold8);
    if (!h.preview) publicity(c2, g2);
    sign(c2, 9, 9, 122, 38, "\u4EBA\u6C14  " + h.rep.value + " \u203A");
    sign(c2, 137, 9, 118, 38, "\u7968\u4EF7  " + h.price + " \u91D1");
    sign(c2, 261, 9, 135, 38, "\u91D1\u5E01  " + s.coins, "#ffdf8e");
    r(c2, 0, 639, 405, 81, navy8);
    r(c2, 0, 638, 405, 3, gold8);
    r(c2, 0, 639, 405, 1, light2);
    for (let x = 8; x < 405; x += 13) {
      r(c2, x, 644, 6, 1, "#417199");
      r(c2, x, 711, 6, 1, "#417199");
    }
    const btn = (x, w, label5, bg3 = white2) => sign(c2, x, 652, w, 53, label5, bg3, 14);
    if (h.preview) {
      sign(
        c2,
        64,
        597,
        277,
        33,
        h.valid ? "\u62D6\u52A8\u6216\u70B9\u5730\u9762\u6446\u653E \xB7 \u8425\u4E1A\u6682\u505C" : "\u4F4D\u7F6E\u91CD\u53E0\uFF0C\u8BF7\u6362\u4E2A\u4F4D\u7F6E",
        h.valid ? white2 : "#ff9d95"
      );
      btn(10, 181, "\u53D6\u6D88");
      btn(
        202,
        192,
        h.selected === h.tanks.length ? "\u5EFA\u9020 \xB7 " + h.cost + " \u91D1" : "\u786E\u8BA4\u79FB\u52A8",
        gold8
      );
    } else if (h.active) {
      sign(
        c2,
        101,
        597,
        203,
        33,
        "\u5C55\u7F38 " + (h.selected + 1) + "   Lv." + h.active.level + "   \xB7   \u5BB9\u91CF " + (h.active.level + 2)
      );
      btn(9, 82, "\u8FD4\u56DE");
      btn(100, 91, "\u79FB\u52A8");
      btn(
        200,
        195,
        h.active.level === 3 ? "\u5DF2\u6EE1\u7EA7" : "\u5347\u7EA7 \xB7 " + 25 * h.active.level + " \u91D1",
        gold8
      );
    } else {
      sign(
        c2,
        157,
        596,
        131,
        36,
        "\u552E\u7968 " + s.tickets + " \xB7 \u62CD\u7167 " + s.photos,
        white2,
        11
      );
      sign(
        c2,
        292,
        594,
        106,
        40,
        "\u56FE\u9274 " + speciesCount(discovered(s)) + "/12 \u203A",
        gold8,
        13
      );
      const b2 = g2.nursery.brood;
      sign(
        c2,
        14,
        592,
        118,
        43,
        b2 ? stage(b2.elapsed) === 5 ? "\u7E41\u80B2 \xB7 \u53EF\u9886\u53D6" : "\u7E41\u80B2 \xB7 " + stages[stage(b2.elapsed)] : "\u7E41\u80B2\u5BA4 \u203A",
        b2 ? "#95f1da" : gold8,
        14
      );
      btn(8, 187, "\u5EFA\u7F38 " + h.cost + "\u91D1");
      btn(206, 191, "\u51FA\u6D77\u9493\u9C7C", gold8);
    }
    const waiting = g2.save.stock.reduce(
      (sum, _, k) => sum + g2.exhibits.reserve(k),
      0
    );
    if (waiting && !h.preview && !h.active)
      sign(c2, 168, 551, 118, 34, "\u6682\u517B\u7BB1  " + waiting + " \u5C3E", gold8, 13);
    if (t < 4 && !h.preview && !h.active)
      sign(c2, 103, 397, 199, 29, "\u70B9\u7F38\u89C2\u8D4F\u548C\u9020\u666F \xB7 \u62D6\u52A8\u79FB\u4F4D", white2, 12);
    if (g2.until > t) sign(c2, 68, 55, 269, 34, g2.msg);
    if (h.reportOpen) showReport(c2, g2);
  }

  // src/view.ts
  var { sin: sin31, cos: cos30, PI: PI14, hypot: hypot6, abs: abs12 } = Math;
  var canvas = document.querySelector("canvas");
  var c = canvas.getContext("2d");
  c.scale(2, 2);
  var reef2 = new Image();
  var hall = new Image();
  reef2.src = "assets/reef.png";
  hall.src = "assets/museum.png";
  var ink4 = "#0a1e47";
  var cream4 = "#fff0bf";
  var gold9 = "#ffbd38";
  function rect2(x, y, w, h, color) {
    c.fillStyle = color;
    c.fillRect(x, y, w, h);
  }
  function ring3(x, y, r2, color, w = 1, fill = "transparent") {
    c.beginPath();
    c.arc(x, y, r2, 0, 2 * PI14);
    c.fillStyle = fill;
    c.fill();
    c.strokeStyle = color;
    c.lineWidth = w;
    c.stroke();
  }
  function label4(s, x, y, size = 15, color = ink4) {
    c.fillStyle = color;
    c.font = "bold " + size + 'px "Microsoft YaHei",sans-serif';
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText(s, x, y);
  }
  function box2(x, y, w, h, s, fill = cream4) {
    for (let [i, color] of [ink4, "#fffade", "#d89447", fill].entries()) {
      c.fillStyle = color;
      c.beginPath();
      c.roundRect(x + i * 1.6, y + i * 1.6, w - i * 3.2, h - i * 3.2, 10 - i);
      c.fill();
    }
    label4(s, x + w / 2, y + h / 2);
  }
  function diver(g2) {
    const p = g2.player, t = g2.time;
    c.save();
    c.translate(p.x, p.y + sin31(t * 3) * 2);
    c.scale(p.dir, 1);
    c.rotate(p.vy * 2e-3);
    for (let d2 of [-1, 1]) {
      c.save();
      c.rotate(sin31(t * 7) * d2 * 0.4);
      rect2(-30, 0, 26, 8, ink4);
      rect2(-36, -2, 14, 8, "#eb8021");
      rect2(-36, -2, 14, 4, gold9);
      c.restore();
    }
    rect2(-20, -11, 23, 20, ink4);
    rect2(-22, -15, 20, 10, ink4);
    rect2(-20, -13, 16, 6, "#d3f2ff");
    rect2(-17, -13, 4, 6, "#509cc8");
    rect2(-12, -2, 13, 6, "#2453ab");
    rect2(-9, 2, 17, 5, ink4);
    rect2(5, 3, 8, 6, gold9);
    rect2(-4, -21, 24, 24, ink4);
    rect2(0, -24, 16, 30, ink4);
    rect2(-2, -18, 25, 15, ink4);
    rect2(1, -16, 20, 11, gold9);
    rect2(3, -14, 16, 7, "#18cce4");
    rect2(4, -14, 7, 3, "white");
    rect2(13, -13, 3, 5, ink4);
    rect2(13, -2, 8, 5, "#85adcd");
    c.restore();
    for (let i = 0; i < 5; i++) {
      let v = (t * 0.61 + i * 0.2) % 1;
      ring3(
        p.x + p.dir * 19 + sin31(v * 9) * 5,
        p.y - v * 50,
        1 + v * 2,
        "#ffffff99"
      );
    }
  }
  function mesh(x, y, r2) {
    c.save();
    c.translate(x, y);
    c.rotate(0.78);
    ring3(0, 0, r2, ink4, 5, "#84edff44");
    c.clip();
    for (let i = -6; i <= 6; i++) {
      rect2(i * r2 / 6, -r2, 1, 2 * r2, "#fffee274");
      rect2(-r2, i * r2 / 6, 2 * r2, 1, "#fffee274");
    }
    c.restore();
    ring3(x, y, r2, gold9, 2.5);
  }
  function render(g2) {
    if (g2.fishing.open) {
      fishingScene(c, g2.fishing, g2.effects, !!g2.save.quiet);
      if (g2.landing.prize) reveal(c, g2);
      else if (g2.fishing.hud) outfitView(c, g2);
      return;
    }
    if (g2.nursery.open) return nurseryView(c, g2);
    if (g2.atlas.page !== "closed") return g2.atlas.render(c);
    if (g2.watching && g2.exhibits.index >= 0) return garden(c, g2);
    if (g2.watching) return ocean(c, g2, true);
    if (!g2.sea) return museum(c, g2, hall);
    const t = g2.time, p = g2.player;
    c.imageSmoothingEnabled = true;
    c.drawImage(g2.sea ? reef2 : hall, 0, 0, 405, 720);
    region(c, g2.zone, g2.time);
    c.imageSmoothingEnabled = false;
    for (let i = 1; i < 78; i++) {
      let v = (i * 0.618 + t * 0.028) % 1;
      rect2(
        i * 137 % 405 + sin31(t + i) * 5,
        (g2.sea ? 600 : 350) - v * (g2.sea ? 490 : 231),
        2,
        i % 3 ? 2 : 4,
        "#ebffff60"
      );
    }
    for (let f of g2.fish)
      if (!f.trapped) paintFish(c, f, f.x, f.y, g2.sea ? 1 : 1.16);
    for (let b2 of g2.particles) {
      c.globalAlpha = Math.min(1, b2.life * 5);
      ring3(
        b2.x,
        b2.y,
        b2.drop ? 1 + b2.life * 2 : 1.5,
        "#eaffffcc",
        1.1,
        b2.drop ? "#cdffffbb" : "transparent"
      );
    }
    for (let q of g2.ripples) {
      c.globalAlpha = 1 - q.age / 0.72;
      c.beginPath();
      c.ellipse(q.x, 105, 6 + q.age * 65, 1 + q.age * 6, 0, 0, PI14 * 2);
      c.strokeStyle = "white";
      c.lineWidth = 2;
      c.stroke();
    }
    c.globalAlpha = 1;
    if (g2.sea) {
      diver(g2);
      const n = g2.net;
      if (n) {
        const { x, y, back, r: r2 } = netPose(n, p);
        c.beginPath();
        c.moveTo(p.x, p.y + 5);
        c.quadraticCurveTo((p.x + x) / 2, (p.y + y) / 2 + 10, x, y);
        c.strokeStyle = cream4;
        c.lineWidth = 2;
        c.stroke();
        for (const [i, f] of n.hits.entries()) {
          const q = catchPose(n, p, i);
          paintFish(c, f, q.x, q.y, q.scale);
        }
        c.save();
        c.translate(x, y);
        c.rotate(n.age * 0.65);
        const tension = n.hits.reduce(
          (v, f) => v + f.pulse * sin31(f.beat) * 0.065,
          0
        );
        c.scale(1 + tension, 1 - tension);
        mesh(0, 0, r2);
        c.restore();
      } else if (g2.aim) {
        let { x, y } = g2.aim;
        c.setLineDash([6, 4]);
        ring3(
          x,
          y,
          g2.radius,
          hypot6(x - p.x, y - p.y) > 182 ? "#ff8669" : cream4,
          2,
          "#aaffff29"
        );
        c.setLineDash([]);
      }
      box2(10, 14, 126, 39, seas[g2.zone]);
      box2(143, 14, 111, 39, "\u9C7C\u7BB1  " + g2.bag.length + "/10");
      box2(310, 14, 85, 39, "\u8FD4 \u822A");
      rect2(17, 51, 145, 16, ink4);
      rect2(
        20,
        54,
        139 * Math.max(0, g2.oxygen) / 120,
        10,
        g2.oxygen < 20 ? "#ff756c" : "#39f5cd"
      );
      label4("O\u2082  " + Math.max(0, Math.ceil(g2.oxygen)) + "s", 89, 59, 12, ink4);
      ring3(70, 637, 44, cream4, 2, "#061c4788");
      ring3(70 + g2.move.x * 24, 637 + g2.move.y * 24, 19, "white", 2, "#53bbda");
      ring3(333, 637, 45, ink4, 4, gold9);
      ring3(333, 637, 40, cream4, 3);
      label4("\u6492\u7F51", 333, 638, 20);
      label4("\u6309\u4F4F\u84C4\u529B", 333, 698, 13, cream4);
      if (t < 9 && !g2.net && !g2.aim && !g2.bag.length) {
        rect2(116, 615, 168, 48, "#061c47cf");
        label4("\u5DE6\u4FA7\u6447\u6746\u79FB\u52A8", 200, 630, 14, cream4);
        label4("\u6309\u4F4F\u9C7C\u7784\u51C6\uFF0C\u677E\u624B\u6492\u7F51", 200, 650, 14, "white");
      }
    }
    if (g2.until > t) {
      let y = g2.sea ? 554 : 400;
      rect2(64, y, 277, 35, "#071d44dc");
      label4(g2.msg, 202, y + 18, 14, cream4);
    }
  }

  // src/main.ts
  var g = new Game();
  var keys = /* @__PURE__ */ new Set();
  var joystick = -1;
  var shooter = -1;
  var auto = false;
  var point = (e) => {
    const r2 = canvas.getBoundingClientRect();
    return {
      x: (e.clientX - r2.left) * 405 / r2.width,
      y: (e.clientY - r2.top) * 720 / r2.height
    };
  };
  var ownScreen = false;
  function resize() {
    const width = g.watching ? Math.round(1440 * innerWidth / innerHeight) : 810;
    g.ratio = width / 810;
    if (canvas.width !== width) {
      canvas.width = width;
      canvas.getContext("2d").scale(2, 2);
    }
    canvas.style.width = g.watching ? "100vw" : "";
    canvas.style.height = g.watching ? "100dvh" : "";
  }
  function watch(on, index = -1) {
    if (!on) {
      g.exhibits.done();
      g.exhibits.index = -1;
      g.hall.cancel();
    } else if (index >= 0) g.exhibits.switchTo(index);
    reset();
    g.watching = on;
    g.controlsUntil = g.time + 5;
    resize();
    if (on && !document.fullscreenElement && document.fullscreenEnabled && typeof document.documentElement.requestFullscreen === "function") {
      ownScreen = true;
      document.documentElement.requestFullscreen().catch(() => {
        ownScreen = false;
      });
    } else if (!on && ownScreen) {
      ownScreen = false;
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {
      });
    }
  }
  window.addEventListener("resize", resize);
  document.addEventListener("fullscreenchange", () => {
    if (ownScreen && !document.fullscreenElement) watch(false);
    resize();
  });
  function lock() {
    let p = g.player, d2 = (f2) => Math.hypot(f2.x - p.x, f2.y - p.y);
    let f = g.fish.filter((f2) => !f2.air).sort((a2, b2) => d2(a2) - d2(b2))[0];
    return f ? { x: f.x + f.vx * 0.2, y: f.y + f.vy * 0.2 } : { x: p.x + p.dir * 80, y: p.y };
  }
  function drag(e) {
    if (g.fishing.open) return;
    let { x, y } = point(e);
    if (g.watching) {
      g.exhibits.move(x * canvas.width / 810, y, canvas.width / 2, e.pointerId);
      return;
    }
    if (!g.sea) return g.hall.move(x, y, e.pointerId);
    if (e.pointerId === joystick) {
      let l = Math.max(28, Math.hypot(x - 70, y - 637));
      g.move = { x: (x - 70) / l, y: (y - 637) / l };
    }
    if (e.pointerId === shooter && !auto && g.sea) g.aim = { x, y };
  }
  canvas.onpointerdown = (e) => {
    let { x, y } = point(e);
    g.sound.unlock();
    canvas.setPointerCapture(e.pointerId);
    if (g.fishing.open) {
      reset();
      if (g.landing.prize) return g.landing.down(x, y, (i) => watch(true, i));
      if (!g.fishing.hud) g.fishing.hud = true;
      else if (!g.outfit.screen && x >= 287 && x <= 343 && y < 61) {
        g.sound.toggle();
        return;
      } else if (g.outfit.down(x, y)) return;
      else if (y < 62 && x < 100) g.returnFromFishing();
      else if (y < 62 && x > 340) g.fishing.hud = false;
      else if (y > 570 || ["fight", "bite"].includes(g.fishing.duel.phase))
        g.fishing.duel.press(e.pointerId);
      return;
    }
    if (g.hall.reportOpen) {
      if (y < 94 || y > 665) g.hall.reportOpen = false;
      else if (y >= 377 && y < 602 && x > 30 && x < 375) {
        const star = stars(g)[Math.floor((y - 377) / 75)];
        if (star) {
          g.hall.reportOpen = false;
          watch(true, star.tank);
        }
      }
      return;
    }
    if (!g.sea && !g.watching && !g.nursery.open && g.atlas.page === "closed" && !g.hall.preview && !g.hall.grab && y < 48 && x < 256) {
      g.hall.reportOpen = true;
      return;
    }
    if (g.nursery.open) return g.nursery.down(x, y);
    if (!g.sea && !g.watching && g.atlas.page === "closed" && !g.hall.preview && !g.hall.active && !g.hall.grab && x >= 10 && x <= 137 && y >= 586 && y <= 639) {
      reset();
      g.until = 0;
      g.nursery.open = true;
      g.nursery.advance(0);
      return;
    }
    if (g.atlas.page !== "closed") return g.atlas.down(x, y);
    if (!g.sea && !g.watching && !g.hall.active && !g.hall.preview && !g.hall.grab && x >= 290 && y >= 588 && y <= 640) {
      reset();
      g.atlas.page = "book";
      return;
    }
    if (g.watching) {
      const w = canvas.width / 2, px = x * w / 405, unit = Math.min(1, w / 395);
      const button5 = y < 75 && g.controlsUntil > g.time && (g.exhibits.index < 0 ? px < 137 : px < 96 * unit || px > w - 115 * unit);
      const surface3 = y < 210 && !button5;
      if (surface3 && (g.exhibits.index < 0 || g.exhibits.tab === "view")) {
        const group = g.exhibits.groups[g.exhibits.index] ?? [];
        if (g.water.sprinkle(x, g.time, group)) g.ping(280 + Math.random() * 65);
        if (g.water.message) g.controlsUntil = g.time + 2;
        return;
      }
      if (g.exhibits.index >= 0)
        return g.exhibits.down(
          x * canvas.width / 810,
          y,
          canvas.width / 2,
          e.pointerId,
          () => watch(false)
        );
      if (g.controlsUntil > g.time && e.clientX < innerHeight * 0.19 && y < 76)
        watch(false);
      else g.controlsUntil = g.controlsUntil > g.time ? 0 : g.time + 5;
      return;
    }
    if (!g.sea && !g.hall.preview && !g.hall.grab && x > 22 && x < 383 && y > 46 && y < 190) {
      watch(true);
      return;
    }
    if (!g.sea && !g.hall.active && !g.hall.preview && x >= 168 && x <= 286 && y >= 551 && y <= 585 && g.save.stock.some((_, k) => g.exhibits.reserve(k) > 0)) {
      const i = g.exhibits.list.findIndex(
        (v, i2) => v.residents.length < g.hall.tanks[i2].level + 2
      );
      watch(true, Math.max(i, 0));
      g.exhibits.tab = "fish";
      return;
    }
    if (!g.sea && g.hall.grab) return;
    if (!g.sea) return g.hall.down(x, y, e.pointerId);
    if (y < 62 && x > 300) {
      reset();
      g.dock();
      return;
    }
    if (y > 584 && x < 124 && joystick === -1) joystick = e.pointerId;
    else if (!g.net && shooter === -1 && y > 66) {
      shooter = e.pointerId;
      auto = y > 585 && x > 274;
      g.charge = 0;
      g.aim = auto ? lock() : { x, y };
    }
    drag(e);
  };
  canvas.onpointermove = drag;
  canvas.onpointerup = canvas.onpointercancel = (e) => {
    g.fishing.duel.release(e.pointerId);
    if (g.exhibits.drag?.id === e.pointerId) g.exhibits.release();
    if (g.hall.grab?.id === e.pointerId) {
      g.hall.grab = null;
      if (!g.hall.preview && g.hall.active && e.type === "pointerup")
        watch(true, g.hall.selected);
    }
    if (e.pointerId === joystick) {
      joystick = -1;
      g.move = { x: 0, y: 0 };
    }
    if (e.pointerId === shooter) {
      if (g.aim && e.type === "pointerup") g.cast(g.aim);
      shooter = -1;
      g.aim = null;
      auto = false;
    }
  };
  function reset() {
    g.exhibits.release();
    g.hall.grab = null;
    keys.clear();
    joystick = shooter = -1;
    g.move = { x: 0, y: 0 };
    g.aim = null;
    auto = false;
  }
  window.onblur = () => {
    reset();
    g.fishing.duel.owner = null;
  };
  window.onkeydown = (e) => {
    if (e.repeat) return;
    g.sound.unlock();
    if (e.code === "KeyM" && g.fishing.open) {
      g.sound.toggle();
      return;
    }
    if (g.fishing.open) {
      if (g.landing.prize) {
        if (e.code === "Escape") g.landing.back();
        if (e.code === "Space" && !g.landing.ready)
          g.landing.down(0, 0, () => {
          });
        return;
      }
      if (g.outfit.screen) {
        if (e.code === "Escape" || e.code === "Enter") g.outfit.screen = null;
        return;
      }
      if (e.code === "Escape" || e.code === "Enter") g.returnFromFishing();
      else if (e.code === "Space") {
        e.preventDefault();
        g.fishing.duel.press(-1);
      } else if (e.code === "KeyH") g.fishing.hud = !g.fishing.hud;
      return;
    }
    if (g.nursery.open) {
      if (e.code === "Escape") g.nursery.close();
      return;
    }
    if (g.atlas.page !== "closed") {
      if (e.code === "Escape") g.atlas.close();
      return;
    }
    if (g.watching) {
      if (["Escape", "Enter", "KeyF"].includes(e.code)) watch(false);
      return;
    }
    if (g.hall.reportOpen) {
      if (e.code === "Escape" || e.code === "Enter") g.hall.reportOpen = false;
      return;
    }
    keys.add(e.code);
    if (e.code === "Escape") g.hall.cancel();
    if (e.code === "KeyF") {
      if (document.fullscreenElement) document.exitFullscreen();
      else document.documentElement.requestFullscreen();
    }
    if (e.code === "Space" && g.sea && !g.net) {
      g.charge = 0;
      auto = true;
      g.aim = lock();
    }
    if (e.code === "Enter") {
      reset();
      if (g.sea) g.dock();
      else g.goFishing();
    }
  };
  window.onkeyup = (e) => {
    if (e.code === "Space") g.fishing.duel.release(-1);
    keys.delete(e.code);
    if (e.code === "Space" && g.aim) {
      g.cast(g.aim);
      g.aim = null;
      auto = false;
    }
  };
  document.addEventListener("visibilitychange", () => {
    g.sound.sync(0);
    if (document.hidden) g.fishing.duel.owner = null;
  });
  var acc = 0;
  function advance(ms) {
    g.sound.sync(ms / 1e3);
    acc += ms / 1e3;
    while (acc >= 1 / 120) {
      if (joystick < 0) {
        let down = (a2, b2) => Number(keys.has("Arrow" + a2) || keys.has("Key" + b2));
        let x = down("Right", "D") - down("Left", "A"), y = down("Down", "S") - down("Up", "W"), m = Math.max(1, Math.hypot(x, y));
        g.move = { x: x / m, y: y / m };
      }
      if (auto && g.aim) g.aim = lock();
      g.step(1 / 120);
      acc -= 1 / 120;
    }
    render(g);
  }
  Object.assign(window, {
    advanceTime: advance,
    render_game_to_text: () => JSON.stringify({
      coordinates: "405x720 from top left, +x right +y down",
      feeding: g.watching ? g.water.report(g.exhibits.groups[g.exhibits.index] ?? []) : null,
      exhibit: g.exhibits.index,
      tab: g.exhibits.tab,
      reserve: g.save.stock.map((_, k) => g.exhibits.reserve(k)),
      zone: g.zone,
      atlas: {
        card: g.atlas.card,
        page: g.atlas.page,
        index: g.atlas.index,
        rare: g.atlas.rare
      },
      breeding: {
        species: g.nursery.species,
        pair: g.nursery.pair,
        valid: g.nursery.valid,
        time: g.nursery.time,
        replay: g.nursery.replay
      },
      fishing: g.fishing.report,
      outfit: g.outfit.report,
      landing: g.landing.report,
      sound: {
        muted: !!g.save.quiet,
        state: g.audio?.state ?? "idle",
        sprays: g.effects.sprays.length,
        wake: g.effects.wake.length
      },
      mode: g.fishing.open ? "fishing" : g.nursery.open ? "nursery" : g.atlas.page !== "closed" ? g.atlas.page : g.watching ? g.exhibits.index >= 0 ? "tank" : "ocean" : g.sea ? "reef" : "hall",
      oxygen: g.oxygen,
      player: g.player,
      aim: g.aim,
      net: g.net,
      bag: g.bag,
      save: g.save,
      hall: g.sea || g.fishing.open ? null : {
        guests: g.hall.guests,
        selected: g.hall.selected,
        preview: g.hall.preview,
        valid: g.hall.valid,
        price: g.hall.price,
        reportOpen: g.hall.reportOpen,
        reputation: g.hall.rep.report
      },
      fish: g.fish.map(
        ({
          x,
          y,
          k,
          vx,
          vy,
          air,
          trapped,
          face: face2,
          tailFace,
          pitch,
          pulse: pulse2,
          launch
        }) => ({
          x,
          y,
          k,
          vx,
          vy,
          air,
          trapped,
          face: face2,
          tailFace,
          pitch,
          pulse: pulse2,
          launch
        })
      )
    })
  });
  var last = performance.now();
  function frame4(now) {
    advance(Math.min(60, now - last));
    last = now;
    requestAnimationFrame(frame4);
  }
  Promise.all(
    Array.from(["reef", "museum", "ocean", "panorama", "sand"], (s) => {
      let i = new Image();
      i.src = "assets/" + s + ".png";
      return i.decode();
    })
  ).then(() => requestAnimationFrame(frame4));
})();
