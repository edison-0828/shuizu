"use strict";
(() => {
  // src/fishing/pixels.ts
  var ink = "#101e40";
  var cream = "#fff6ce";
  var brass = "#ffb942";
  function box(c2, x, y, w, h, col) {
    c2.fillStyle = col;
    c2.fillRect(x, y, w, h);
  }
  function step(c2, x, y, w, h, col, r = 2) {
    box(c2, x + r, y, w - 2 * r, h, col);
    box(c2, x, y + r, r, h - 2 * r, col);
    box(c2, x + w - r, y + r, r, h - 2 * r, col);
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
  function disk(c2, x, y, r, col) {
    c2.fillStyle = col;
    for (let j = -Math.floor(r); j <= r; j++) {
      const half = Math.round(Math.sqrt(r * r - j * j));
      c2.fillRect(x - half, y + j, half * 2 + 1, 1);
    }
  }
  function halo(c2, x, y, r, col) {
    const grad = c2.createRadialGradient(x, y, 0, x, y, r);
    grad.addColorStop(0, col);
    grad.addColorStop(1, col.slice(0, 7) + "00");
    c2.fillStyle = grad;
    c2.fillRect(x - r, y - r, 2 * r, 2 * r);
  }
  function label(c2, text, x, y, n, col) {
    c2.fillStyle = col;
    c2.textBaseline = "middle";
    c2.textAlign = "center";
    c2.font = "bold " + n + 'px "Microsoft YaHei",sans-serif';
    c2.fillText(text, x, y);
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

  // src/economy.ts
  var startingCoins = 36;
  var gearCost = (level) => [240, 30, 135, 680, 3200][level] ?? 0;
  var upgradeCost = (level) => [0, 60, 320][level] ?? 0;
  function buildCost(count2, wing) {
    const n = Math.max(0, count2 - (wing ? 1 : 2));
    return 90 + 45 * n + 10 * n * n + wing * 150;
  }
  var projects = {
    3: 90,
    5: 320,
    10: 2400,
    15: 7e3,
    20: 15e3,
    25: 26e3,
    30: 42e3
  };
  var expansionCost = (rank) => projects[rank] ?? 0;
  var reward = (rank) => expansionCost(rank) ? 0 : 10 + 5 * rank;
  var arrivalInterval = (wing, stocked) => wing ? stocked ? 10 : 35 : 2.5;
  var legacyCredit = (rank) => Math.floor(Math.max(0, rank - 4) ** 3 * 0.85);
  var xpGoal = (rank) => {
    const n = rank - 1;
    return 12 * n + 6 * n * n + legacyCredit(rank);
  };
  var levelIncome = (rank = 1) => Math.floor(rank / 5);
  var schoolIncome = (count2) => Math.floor(Math.sqrt(Math.max(0, count2 - 6) / 4));
  var varietyIncome = (types) => Math.max(0, Math.floor((types - 2) / 2));
  var exhibitIncome = (occupiedLevels) => Math.round(Math.sqrt(4 + 4 * Math.max(0, occupiedLevels - 2)) - 2);
  var ticketPremium = (popularity) => Math.floor(Math.min(100, popularity) / 20);
  var traffic = (popularity, expansions) => 1 + 6e-3 * popularity + 0.025 * expansions;
  var sceneryHeatLimit = 3;
  function decorBenefits(points) {
    return {
      fee: [80, 200, 400, 600].filter((n) => points >= n).length,
      popularity: Math.min(18, Math.floor(Math.sqrt(points) * 0.8))
    };
  }
  var floorPrices = [0, 30, 50, 75, 120, 180];
  var furniturePrices = [12, 32, 65, 20, 55, 105, 16, 45, 90];
  var dailyScale = (rank) => [1, 2, 4, 7, 10, 14][Math.min(5, Math.floor(rank / 5))];
  var medalRewards = [8, 25, 85, 300];
  var offlineLimit = 8 * 3600;
  var offlineSlowdown = 240;
  var stampCoins = [5, 7, 8, 9, 10, 12, 16];
  var stampBonus = (index, rng) => index === 2 ? 4 + Math.floor(5 * rng()) : index === 6 ? 8 + Math.floor(9 * rng()) : 0;

  // src/expansion.ts
  var bayHeight = 130;
  var milestones = [3, 5, 10, 15, 20, 25, 30];
  function extensions(rank = 1) {
    let n = 0;
    while (n < milestones.length && rank >= milestones[n]) n++;
    return n;
  }
  var capacity = (tank2, rank = 1) => tank2.level + 2 + extensions(rank);
  var slots = (rank = 1) => 14 + 7 * extensions(rank);
  var schoolBonus = schoolIncome;
  var FloorCamera = class {
    constructor(extent) {
      this.extent = extent;
    }
    extent;
    offset = 0;
    overview = false;
    pan;
    edge;
    get zoom() {
      return 638 / (638 + this.extent());
    }
    jump(y) {
      this.offset = Math.max(0, Math.min(this.extent(), y));
      this.overview = false;
    }
    focus(row) {
      this.jump(row * 26 + 222 - 365);
    }
    start(id, y, x = -100) {
      this.pan = { id, y, x, dragged: false, origin: this.offset };
    }
    drag(id, y) {
      if (this.pan?.id !== id) return false;
      if (Math.abs(this.pan.y - y) > 5) this.pan.dragged = true;
      this.jump(this.pan.origin + this.pan.y - y);
      return true;
    }
    release() {
      this.pan = void 0;
      this.edge = void 0;
    }
  };

  // src/ranks.ts
  var wings = [
    {
      at: 1,
      name: "\u6D77\u98CE\u5927\u5385",
      title: "\u6D77\u8FB9\u5C0F\u9C7C\u9986",
      tank: "\u6D77\u84DD\u7F38",
      light: "#63edff",
      dark: "#11658e"
    },
    {
      at: 5,
      name: "\u73CA\u745A\u82B1\u56ED",
      title: "\u4EBA\u6C14\u6C34\u65CF\u9986",
      tank: "\u7EEF\u73CA\u745A\u7F38",
      light: "#ffad92",
      dark: "#a54360"
    },
    {
      at: 10,
      name: "\u7FE1\u7FE0\u85FB\u6797",
      title: "\u6D77\u6D0B\u63A2\u7D22\u9986",
      tank: "\u7FE1\u7FE0\u7F38",
      light: "#80ffd2",
      dark: "#127765"
    },
    {
      at: 15,
      name: "\u6708\u5149\u6C34\u6BCD\u5385",
      title: "\u73CD\u7A00\u9C7C\u7C7B\u9986",
      tank: "\u6708\u6676\u7F38",
      light: "#dabaff",
      dark: "#6141aa"
    },
    {
      at: 20,
      name: "\u6DF1\u6D77\u9057\u8FF9",
      title: "\u6D77\u6D0B\u535A\u7269\u9986",
      tank: "\u6C89\u91D1\u7F38",
      light: "#ffd26b",
      dark: "#98612e"
    },
    {
      at: 30,
      name: "\u6781\u5149\u9CB8\u6E7E",
      title: "\u68A6\u5E7B\u6D77\u6D0B\u4E16\u754C",
      tank: "\u6781\u5149\u7F38",
      light: "#99ffff",
      dark: "#3856c4"
    }
  ];
  var wingOf = (t) => t.wing ?? 0;
  var maxRank = 30;
  var threshold = xpGoal;
  var prize = reward;
  var wingCount = (rank) => wings.filter((w) => w.at <= rank).length;
  var rankBonus = levelIncome;
  function experience(s) {
    return (s.legacyXp ?? 0) + s.tickets * 2 + s.photos + s.hatched * 8 + (s.best?.filter(Boolean).length ?? 0) * 24 + s.tanks.reduce((n, t) => n + (t.level - 1) * 12, 0) + Math.max(0, s.tanks.length - 2) * 18;
  }

  // src/growthArt.ts
  var mint = "#86f8ed";
  var sea = "#10355a";
  var motifs = [
    [
      "....o....",
      "...o.o...",
      "....o....",
      ".........",
      "o..###..o",
      ".#######.",
      "..#####..",
      "...###...",
      "....#...."
    ],
    [
      "....#....",
      ".#..#..#.",
      ".#.##..#.",
      "##..#.##.",
      "..###.#.#",
      "....####.",
      "..#.#....",
      "...##....",
      "..####..."
    ],
    [
      "......##.",
      ".##..##..",
      "..##.#...",
      "....##.##",
      "##..#.##.",
      ".##.##...",
      "..###.##.",
      "....###..",
      "...##...."
    ],
    [
      "...###...",
      "..#####..",
      ".##oo###.",
      "#########",
      ".##.#.##.",
      ".#..#..#.",
      "..#..#.#.",
      ".#..#...#",
      "....#...."
    ],
    [
      "....o....",
      "..#####..",
      ".#######.",
      "#########",
      ".........",
      ".#..#..#.",
      ".#..#..#.",
      ".#..#..#.",
      "#########"
    ],
    [
      "....o....",
      "....#....",
      ".o.###.o.",
      "..#####..",
      "###ooo###",
      "..#####..",
      ".o.###.o.",
      "....#....",
      "....o...."
    ]
  ];
  function emblem(c2, i, x, y, k) {
    const w = wings[i];
    motifs[i].forEach(
      (row, j) => [...row].forEach((v, a2) => {
        if (v === ".") return;
        const X3 = x + (a2 - 4.5) * k, Y3 = y + (j - 4.5) * k;
        box(c2, X3, Y3 + k * 0.55, k, k, w.dark);
        box(c2, X3, Y3, k, k, v === "o" ? cream : w.light);
        box(c2, X3, Y3, k, 0.28 * k, "#ffffff99");
      })
    );
  }
  function panel(c2, x, y, w, h, fill = sea, rim = "#4986a2") {
    step(c2, x, y + 3, w, h, ink, 5);
    step(c2, x, y, w, h, ink, 5);
    step(c2, x + 2, y + 2, w - 4, h - 4, rim, 4);
    step(c2, x + 4, y + 4, w - 8, h - 8, fill, 3);
    box(c2, x + 8, y + 2, w - 16, 1, "#fffcdc73");
  }
  function sparkle(c2, x, y, r, col) {
    box(c2, x - r, y - 1, r * 2, 2, col);
    box(c2, x - 1, y - r, 2, r * 2, col);
    box(c2, x - 1.5, y - 1.5, 3, 3, cream);
  }
  function crest(c2, i, t) {
    const w = wings[i];
    for (const d2 of [-1, 1]) {
      const x = d2 * 44;
      box(c2, x - 2, -74, 4, 50, w.dark);
      box(c2, x - 1, -74, 2, 50, w.light);
      for (let j = 0; j < 3; j++) step(c2, x - 3, -72 + 19 * j, 6, 6, w.light, 2);
    }
    step(c2, -43, -89, 86, 7, w.dark);
    box(c2, -41, -89, 82, 2, w.light);
    for (let j = -3; j <= 3; j++) box(c2, j * 11 - 2, -86, 5, 2, cream);
    disk(c2, 0, -87, 10, ink);
    disk(c2, 0, -87, 8, brass);
    disk(c2, 0, -87, 7, sea);
    emblem(c2, i, 0, -87, 1.25);
    halo(c2, 0, -86, 20, w.light + "49");
    sparkle(c2, 7, -91, 3 + Math.sin(t * 3), cream);
  }
  function meter(c2, x, y, w, p) {
    step(c2, x, y, w, 8, ink);
    if (p <= 0) return;
    const width = Math.ceil(w * p);
    box(c2, x, y + 1, width, 6, "#16beae");
    box(c2, x, y + 1, width, 2, mint);
    for (let n = 8; n < width; n += 10) box(c2, x + n, y + 1, 1, 6, "#0636596a");
  }
  function growthView(c2, g2) {
    const a2 = g2.growth, r = a2.rank, t = g2.time, w = g2.hall.wing, ready3 = a2.due && !a2.shortage;
    if (!a2.open) return;
    box(c2, 0, 0, 405, 720, "#041128cc");
    const active = a2.count - 1;
    if (a2.celebrate >= 0) {
      const u = a2.celebrate, b3 = wings[active], newHall = b3.at === r;
      const rise = 1 - Math.exp(-6 * u) * Math.cos(u * 10);
      c2.save();
      c2.translate(202, 276);
      for (let n = 0; n < 20; n++) {
        c2.rotate(Math.PI / 10);
        c2.save();
        c2.rotate(u * 0.16);
        for (let j = 1; j <= 10; j++)
          box(c2, -j * 1.4, -j * 20, 2.8 * j, 20, "#ffe78212");
        c2.restore();
      }
      halo(c2, 0, 0, 200, "#ffc14280");
      c2.scale(rise, rise);
      for (const d2 of [-1, 1])
        for (let j = 0; j < 4; j++) {
          const x = d2 * (70 + j * 10);
          step(c2, x - 22, -20 - j * 13, 44, 14, j % 2 ? brass : "#ffdc81", 4);
        }
      for (const [rad, col] of [
        [85, ink],
        [81, "#bc6825"],
        [77, brass],
        [72, cream],
        [69, b3.dark],
        [63, sea]
      ])
        disk(c2, 0, 0, rad, col);
      for (let n = 0; n < 24; n++)
        disk(
          c2,
          73 * Math.cos(n * Math.PI / 12),
          73 * Math.sin(n * Math.PI / 12),
          2,
          cream
        );
      emblem(c2, active, 0, -22, 5);
      label(c2, "Lv." + r, 0, 28, 32, cream);
      c2.restore();
      for (let n = 0; n < 64; n++) {
        const x = (n * 127 + 8 * Math.sin(u * 4 + n)) % 405, y = (n * 79 + u * (68 + n % 7 * 11)) % 720;
        box(c2, x, y, 3 + n % 5, 3, [brass, b3.light, cream, "#ff8499"][n % 4]);
      }
      label(
        c2,
        milestones.includes(r) ? "\u6C34\u65CF\u9986\u6269\u5EFA\u5B8C\u6210" : "\u6C34\u65CF\u9986\u5347\u7EA7",
        202,
        136,
        29,
        cream
      );
      panel(c2, 39, 385, 327, 197, sea, brass);
      label(
        c2,
        milestones.includes(r) ? "\u6BCF\u5385 +7 \u7F38\u4F4D \xB7 \u6BCF\u7F38 +1 \u5C3E" : b3.title,
        202,
        419,
        19,
        b3.light
      );
      label(
        c2,
        (expansionCost(r) ? "\u6269\u5EFA\u5B8C\u6210" : "\u91D1\u5E01 +" + prize(r)) + "   \xB7   \u7B49\u7EA7\u7968\u4EF7 +" + rankBonus(r),
        202,
        456,
        15,
        cream
      );
      label(
        c2,
        newHall ? b3.name + "  \xB7  \u83B7\u8D60" + b3.tank : milestones.includes(r) ? "\u5168\u9986\u5BA2\u6D41 +2.5%" : "\u4E0B\u4E00\u5EA7\u5C55\u5385  Lv." + wings[active + 1]?.at + " " + wings[active + 1]?.name,
        202,
        490,
        16,
        brass
      );
      panel(c2, 83, 515, 239, 47, brass, "#fff7b2");
      label(
        c2,
        milestones.includes(r) ? "\u67E5\u770B\u6269\u5EFA\u5168\u666F  \u203A" : "\u7EE7\u7EED\u7ECF\u8425  \u203A",
        202,
        539,
        17,
        ink
      );
      return;
    }
    panel(c2, 20, 46, 365, 621, "#0b2546", brass);
    label(c2, "\u5C55\u5385\u4E0E\u6210\u957F", 202, 75, 22, cream);
    label(c2, "\xD7", 354, 74, 24, mint);
    panel(c2, 34, 98, 337, 105, sea);
    label(c2, "Lv." + r + "  " + wings[active].title, 136, 124, 17, cream);
    label(
      c2,
      r === maxRank ? "\u5DF2\u6EE1\u7EA7" : a2.due && !ready3 ? "\u5F85\u7B79\u8D44" : ready3 ? "\u53EF\u5347\u7EA7 \xB7 " + a2.xp + " XP" : a2.xp + " / " + threshold(r + 1) + " XP",
      300,
      124,
      12,
      mint
    );
    meter(c2, 51, 145, 303, a2.progress);
    label(c2, "\u552E\u7968 +2 \xB7 \u62CD\u7167 +1 \xB7 \u65B0\u9C7C\u5361 +24 \xB7 \u80B2\u6210\u6BCF\u5C3E +8", 202, 177, 12, cream);
    wings.forEach((b3, i) => {
      const y = 222 + i * 55, on = i === w, unlocked = i < a2.count;
      panel(
        c2,
        34,
        y,
        337,
        50,
        on ? b3.dark : unlocked ? sea : "#112744",
        on ? brass : unlocked ? b3.light : "#32516b"
      );
      emblem(c2, i, 62, y + 24, 2.8);
      label(c2, b3.name, 144, y + 17, 15, unlocked ? cream : "#bdd1db");
      label(c2, b3.tank, 144, y + 35, 11, b3.light);
      const count2 = g2.save.tanks.filter((v) => wingOf(v) === i).length;
      label(
        c2,
        unlocked ? count2 + "/" + slots(r) + " \u7F38   " + (on ? "\u5F53\u524D" : "\u8FDB\u5165 \u203A") : "Lv." + b3.at + " \u5F00\u653E",
        300,
        y + 25,
        14,
        on ? cream : unlocked ? mint : "#9eb4ca"
      );
    });
    label(
      c2,
      "\u5355\u7F38 " + (3 + extensions(r)) + "\u2013" + (5 + extensions(r)) + " \u5C3E  \xB7  " + (r === 30 ? "\u5168\u9986\u6269\u5EFA\u5B8C\u6210" : "Lv." + milestones[extensions(r)] + " \u6269\u5EFA +7 \u7F38\u4F4D / \u6BCF\u7F38 +1 \u5C3E"),
      202,
      565,
      13,
      mint
    );
    panel(c2, 48, 586, 309, 48, ready3 ? brass : sea, ready3 ? cream : mint);
    label(
      c2,
      ready3 ? a2.cost ? "\u652F\u4ED8 " + a2.cost + " \u91D1 \xB7 \u6269\u5EFA\u81F3 Lv." + (r + 1) : "\u5347\u81F3 Lv." + (r + 1) + "   \u9886\u53D6 " + prize(r + 1) + " \u91D1" : r === maxRank ? "\u5DF2\u6EE1\u7EA7 \xB7 \u8FD4\u56DE\u5C55\u5385" : a2.due ? "\u8FD4\u56DE\u7ECF\u8425 \xB7 \u8FD8\u5DEE " + a2.shortage + " \u91D1" : "\u7EE7\u7EED\u7ECF\u8425 \xB7 \u8FD8\u5DEE " + (threshold(r + 1) - a2.xp) + " XP",
      202,
      610,
      16,
      ready3 ? ink : cream
    );
    label(
      c2,
      r === maxRank ? "\u5EFA\u7F38 +18 XP  \xB7  \u5C55\u7F38\u5347\u7EA7 +12 XP" : "Lv." + milestones[extensions(r)] + " \u6269\u5EFA\u9700 " + expansionCost(milestones[extensions(r)]) + " \u91D1  \xB7  \u6301\u6709 " + g2.save.coins + " \u91D1",
      202,
      650,
      11,
      "#b4d1da"
    );
  }

  // src/pixelPanels.ts
  var aqua = "#80f1dc";
  var slate = "#99bfd0";
  var sea2 = "#104262";
  var frame = (c2, x, y, w, h, fill, edge) => {
    step(c2, x, y + 3, w, h, "#04152d", 6);
    step(c2, x, y, w, h, edge, 6);
    step(c2, x + 2, y + 2, w - 4, h - 4, fill, 5);
    box(c2, x + 8, y + 3, w - 16, 2, "#ffffff17");
  };
  function action(c2, x, y, w, h, str, hot = false, active = false) {
    frame(
      c2,
      x,
      y,
      w,
      h,
      hot ? brass : active ? "#1b6a82" : sea2,
      hot ? "#fff1ad" : active ? aqua : "#387795"
    );
    label(
      c2,
      str,
      x + w / 2,
      y + h / 2 + 1,
      18,
      hot ? ink : active ? cream : slate
    );
  }
  function chest(c2, x, y, opened, t) {
    c2.save();
    c2.translate(x, y);
    const lift = opened ? -8 : Math.round(1.4 * Math.sin(3 * t));
    step(c2, -23, -4, 46, 23, ink, 3);
    box(c2, -20, -1, 40, 17, "#a54b2c");
    for (const dx of [-18, 12]) box(c2, dx, -2, 6, 18, "#efa243");
    box(c2, -20, 12, 40, 3, "#733448");
    step(c2, -23, -17 + lift, 46, 17, ink, 4);
    step(c2, -20, -14 + lift, 40, 11, "#d97035", 3);
    box(c2, -16, -14 + lift, 32, 3, "#ffdf77");
    box(c2, -21, -6 + lift, 42, 4, brass);
    step(c2, -7, -7, 14, 14, "#fff59d", 3);
    step(c2, -4, -4, 8, 8, "#28c6d6", 2);
    if (opened)
      for (let i = 0; i < 4; i++) {
        const x2 = -19 + i * 13, y2 = -21 - Math.round(Math.sin(4 * t + i) * 5);
        box(c2, x2 - 1, y2 - 4, 2, 9, cream);
        box(c2, x2 - 4, y2 - 1, 9, 2, cream);
      }
    c2.restore();
  }

  // src/viewport.ts
  var screenFit = { width: 1280, rotated: false };
  function fit(canvas2) {
    const host = canvas2.parentElement;
    if ("tap" in window) host.style.top = "max(env(safe-area-inset-top), 48px)";
    const a2 = host.clientWidth, b3 = host.clientHeight;
    if (!a2 || !b3) return;
    const wide3 = Math.max(a2, b3), short = Math.min(a2, b3);
    const w = screenFit.width = Math.max(
      1160,
      Math.min(1640, Math.round(wide3 * 720 / short))
    );
    const k = Math.min(wide3 / w, short / 720);
    screenFit.rotated = b3 > a2;
    canvas2.style.transform = screenFit.rotated ? "rotate(90deg)" : "none";
    canvas2.style.width = w * k + "px";
    canvas2.style.height = 720 * k + "px";
    if (canvas2.width !== w * 2) canvas2.width = 2 * w;
    canvas2.getContext("2d").setTransform(2, 0, 0, 2, 0, 0);
  }
  function pointer(canvas2, e) {
    const r = canvas2.getBoundingClientRect(), u = (e.clientX - r.left) / r.width, v = (e.clientY - r.top) / r.height;
    return screenFit.rotated ? { x: v * screenFit.width, y: (1 - u) * 720 } : { x: u * screenFit.width, y: v * 720 };
  }
  var mapLeft = () => Math.floor((screenFit.width - 821) / 2);
  var mapTop = 54;

  // src/returns.ts
  function civilDay(ms) {
    const d2 = new Date(ms);
    return Date.UTC(d2.getFullYear(), d2.getMonth(), d2.getDate()) / 864e5;
  }
  function estimate(s, rep) {
    const popularity = Math.min(100, rep.display.appeal + rep.decor.popularity);
    const premium = ticketPremium(popularity);
    const price2 = rep.base + premium + rep.decor.fee;
    const decor = rep.decor.fee + premium - ticketPremium(rep.display.appeal);
    const halls = wingCount(s.rank ?? 1);
    const stocked = new Set(
      s.tanks.filter((_, i) => s.exhibits[i]?.residents.length).map(wingOf)
    );
    let arrivals = 0;
    for (let i = 0; i < halls; i++)
      arrivals += 1 / arrivalInterval(i, stocked.has(i));
    const rate = arrivals * traffic(popularity, extensions(s.rank)) / offlineSlowdown;
    return { halls, price: price2, decor, premium, rate };
  }
  var Returns = class {
    constructor(s, rep, journal, persist, now = () => Date.now()) {
      this.s = s;
      this.rep = rep;
      this.journal = journal;
      this.persist = persist;
      this.now = now;
      const ms = now();
      this.current = civilDay(ms);
      this.data = s.returns ??= { seen: ms, carry: 0, badges: [] };
    }
    s;
    rep;
    journal;
    persist;
    now;
    data;
    open = false;
    pending = false;
    flash = 0;
    poll = 0;
    current;
    mark(ms = this.now()) {
      this.data.seen = Math.max(this.data.seen, ms);
    }
    resume() {
      const now = this.now(), d2 = this.data, start = d2.seen;
      this.current = civilDay(now);
      this.flash = 0;
      if (now <= start) return;
      const seconds = (now - start) / 1e3;
      this.mark(now);
      const worked = Math.min(seconds, offlineLimit);
      const { halls, rate, price: price2, premium, decor } = estimate(this.s, this.rep);
      const sold = (span) => Math.floor(d2.carry + rate * span + 1e-10);
      const tickets = sold(worked);
      const midnight = new Date(now).setHours(0, 0, 0, 0);
      const today2 = tickets - sold(Math.max(0, Math.min(worked, (midnight - start) / 1e3)));
      d2.carry = Math.max(0, d2.carry + worked * rate - tickets);
      const income = price2 * tickets;
      this.s.tickets += tickets;
      this.s.coins += income;
      this.s.premium = (this.s.premium ?? 0) + tickets * premium;
      this.s.decorIncome = (this.s.decorIncome ?? 0) + tickets * decor;
      this.s.press = Math.max(0, (this.s.press ?? 0) - Math.floor(seconds / 8));
      this.s.decorBuzz = Math.max(
        0,
        (this.s.decorBuzz ?? 0) - Math.floor(seconds / 10)
      );
      this.journal.offlineSales(today2);
      if (seconds >= 60 || tickets) {
        d2.latest = {
          at: now,
          seconds: Math.floor(seconds),
          worked: Math.floor(worked),
          halls,
          price: price2,
          tickets,
          today: today2,
          income
        };
        this.pending = true;
      }
      this.persist();
    }
    tick(dt) {
      this.flash = Math.max(0, this.flash - dt);
      if ((this.poll -= dt) <= 0) {
        this.current = civilDay(this.now());
        this.poll = 1;
      }
    }
    get signed() {
      return (this.data.stamp?.day ?? -Infinity) >= this.current;
    }
    get streak() {
      const last2 = this.data.stamp;
      return last2 && last2.day >= this.current - 1 ? last2.streak : 0;
    }
    get index() {
      return (this.streak - Number(this.signed)) % 7;
    }
    get scale() {
      return dailyScale(this.s.rank ?? 1);
    }
    get report() {
      return {
        open: this.open,
        pending: this.pending,
        signed: this.signed,
        streak: this.streak,
        day: this.index + 1,
        scale: this.scale,
        ...this.data
      };
    }
    show() {
      this.pending = false;
      this.open = true;
      this.current = civilDay(this.now());
    }
    sign(rng = Math.random) {
      this.current = civilDay(this.now());
      if (this.signed || this.current < civilDay(this.data.seen)) return;
      const day = this.index, streak = this.streak + 1;
      const bonus2 = stampBonus(day, rng) * this.scale;
      const amount = stampCoins[day] * this.scale + bonus2;
      const stamp = { day: this.current, streak, amount, bonus: bonus2 };
      if (day === 6) {
        const pool = wings.map((_, i) => i).filter((i) => !this.data.badges.includes(i));
        if (pool.length) {
          stamp.badge = pool[Math.floor(rng() * pool.length)];
          this.data.badges.push(stamp.badge);
        }
      }
      this.s.coins += amount;
      this.data.stamp = stamp;
      this.flash = 2;
      this.persist();
      return stamp;
    }
  };

  // src/returnView.ts
  var mint2 = "#84f4db";
  var sky = "#9ac6db";
  var navy = "#092642";
  var origin = () => screenFit.width / 2 - 540;
  function duration(s) {
    const hours = Math.floor(s / 3600);
    return s < 60 ? s + " \u79D2" : (hours ? hours + " \u5C0F\u65F6 " : "") + Math.floor(s % 3600 / 60) + " \u5206";
  }
  function coast(c2, t) {
    c2.save();
    c2.translate(43, 142);
    const night = [
      "#10244d",
      "#163461",
      "#23467b",
      "#34598c",
      "#536d9e",
      "#947ba1",
      "#ea9b84"
    ];
    night.forEach((tone, i) => box(c2, 0, i * 14, 384, 14, tone));
    for (let i = 0; i < 34; i++) {
      const x = 8 + i * 87 % 364, y = 5 + i * 23 % 63;
      box(c2, x, y, 2, 2, i % 4 ? "#96d2f6" : cream);
      if (Math.sin(i + t * 2) > 0.85) {
        box(c2, x - 2, y, 6, 2, cream);
        box(c2, x, y - 2, 2, 6, cream);
      }
    }
    disk(c2, 300, 49, 27, "#fab26d");
    disk(c2, 300, 47, 24, "#ffedaf");
    for (let i = 0; i < 48; i++) {
      const h = 7 + Math.round(9 * (1 + Math.sin(i * 0.36)) + 5 * Math.cos(i * 0.89));
      box(c2, i * 8, 98 - h, 8, h, "#264575");
    }
    box(c2, 0, 98, 384, 49, "#12527b");
    for (let i = 0; i < 72; i++) {
      const x = (i * 97 + Math.round(5 * Math.sin(t + i))) % 352 + 6;
      box(
        c2,
        x,
        100 + i * 27 % 45,
        7 + i % 15,
        2,
        Math.abs(x - 300) < 31 ? "#ffca83" : i % 3 ? "#267fa5" : "#6ac4ce"
      );
    }
    for (let i = 0; i < 6; i++)
      box(c2, 0, 111 - i * 5, 160 - i * 14, 9, "#0a284a");
    box(c2, 79, 47, 20, 48, "#ffedbf");
    box(c2, 92, 47, 7, 48, "#c78661");
    for (const y of [56, 75]) box(c2, 79, y, 20, 9, "#ef7355");
    box(c2, 73, 42, 32, 6, ink);
    box(c2, 79, 29, 20, 13, ink);
    box(c2, 82, 31, 14, 10, "#ffe876");
    box(c2, 88, 31, 2, 10, "#e69750");
    for (let i = 0; i < 5; i++)
      box(c2, 87 - i * 3, 17 + i * 2, 4 + i * 6, 3, "#f68152");
    for (let i = 0; i < 25; i++)
      box(c2, 99 + i * 6, 33 - Math.floor(i * 0.5), 6, 6 + i, "#ffea9225");
    glyph(c2, "boat", 207, 104 + Math.round(2 * Math.sin(t * 2)), 4);
    c2.restore();
  }
  function report(c2, g2) {
    const d2 = g2.returns.data.latest, rate = estimate(g2.save, g2.hall.rep);
    frame(c2, 26, 121, 418, 540, "#103758", "#386484");
    coast(c2, g2.time);
    const date2 = d2 ? new Date(d2.at) : null;
    label(
      c2,
      date2 ? "\u79BB\u7EBF\u8425\u4E1A \xB7 " + (date2.getMonth() + 1) + " \u6708 " + date2.getDate() + " \u65E5" : "\u79BB\u7EBF\u8425\u4E1A\u9884\u4F30",
      235,
      318,
      22,
      cream
    );
    const coins = d2?.income ?? Math.floor(rate.rate * offlineLimit) * rate.price;
    glyph(c2, "coin", 130, 369, 3.5);
    label(c2, "+" + coins + " \u91D1", 258, 369, 34, brass);
    const values = d2 ? [
      ["\u79BB\u5F00\u65F6\u957F", duration(d2.seconds)],
      ["\u7ED3\u7B97\u65F6\u957F", duration(d2.worked)],
      ["\u8425\u4E1A\u5C55\u5385", d2.halls + " \u4E2A"],
      ["\u552E\u7968\u660E\u7EC6", d2.tickets + " \u5F20 \xD7 " + d2.price + " \u91D1"],
      ["\u8FD4\u9986\u5F53\u65E5\u4EFB\u52A1", d2.today + " \u5F20"]
    ] : [
      ["\u79BB\u7EBF\u65F6\u957F\u4E0A\u9650", "8 \u5C0F\u65F6"],
      ["\u8425\u4E1A\u5C55\u5385", rate.halls + " \u4E2A"],
      ["\u5E38\u89C4\u7968\u4EF7", rate.price + " \u91D1"],
      ["\u9884\u8BA1\u6BCF\u5C0F\u65F6", (rate.rate * 3600).toFixed(1) + " \u5F20"],
      ["\u9884\u8BA1 8 \u5C0F\u65F6", Math.floor(rate.rate * offlineLimit) + " \u5F20"]
    ];
    values.forEach(([k, v], i) => {
      const y = 425 + i * 36;
      box(c2, 54, y + 17, 361, 1, "#295574");
      label(c2, k, 127, y, 17, sky);
      label(c2, v, 318, y, 18, cream);
    });
    label(
      c2,
      d2 ? d2.income ? "\u6536\u76CA\u5DF2\u81EA\u52A8\u5165\u8D26" : "\u4E0D\u8DB3\u4E00\u5F20\u7968\u7684\u5BA2\u6D41\u5DF2\u4FDD\u7559" : "\u79BB\u7EBF\u540E\u81EA\u52A8\u8425\u4E1A\uFF0C\u8FD4\u56DE\u65F6\u5165\u8D26",
      235,
      605,
      18,
      mint2
    );
    label(c2, "\u6700\u591A\u7ED3\u7B97 8 \u5C0F\u65F6 \xB7 \u4E0D\u542B\u4E34\u65F6\u70ED\u5EA6", 235, 636, 16, sky);
  }
  function reveal(c2, remaining, gold8, badge2) {
    const age = 2 - remaining, tint2 = badge2 === void 0 ? brass : wings[badge2].light;
    c2.save();
    c2.globalAlpha = Math.min(1, age * 8, remaining * 3);
    c2.translate(756, 257 + 16 * Math.exp(-6 * age) * Math.sin(age * 13));
    frame(c2, -291, -138, 582, 275, "#072644", brass);
    halo(c2, 0, -20, 140, tint2 + "77");
    for (let i = 0; i < 24; i++) {
      const a2 = i * Math.PI / 12 + age * 0.45;
      const r = 80 + 20 * Math.sin(4 * age + i * 15);
      const x = Math.round(r * 1.65 * Math.cos(a2)), y = Math.round(r * 0.78 * Math.sin(a2)) - 15;
      box(c2, x - 1, y - 4, 3, 9, i % 2 ? brass : cream);
      box(c2, x - 4, y - 1, 9, 3, i % 2 ? brass : cream);
    }
    label(
      c2,
      badge2 === void 0 ? "\u6D77\u98CE\u5B9D\u7BB1" : "\u5168\u65B0\u5C55\u5385\u7EAA\u5FF5\u7AE0",
      0,
      -109,
      22,
      cream
    );
    if (badge2 !== void 0) {
      disk(c2, 0, -16, 58, brass);
      disk(c2, 0, -16, 54, "#713f31");
      disk(c2, 0, -16, 50, wings[badge2].dark);
      emblem(c2, badge2, 0, -16, 8);
      label(c2, wings[badge2].name, 0, 68, 24, tint2);
    } else {
      c2.save();
      c2.scale(2.5, 2.5);
      chest(c2, 0, -6, true, age);
      c2.restore();
    }
    label(c2, "\u989D\u5916\u5956\u52B1  +" + gold8 + " \u91D1", 0, 105, 21, brass);
    c2.restore();
  }
  function returnView(c2, g2) {
    const a2 = g2.returns, d2 = a2.data, s = d2.stamp;
    box(c2, 0, 0, screenFit.width, 720, "#001125cb");
    c2.save();
    c2.translate(origin(), 0);
    frame(c2, 0, 28, 1080, 662, navy, "#4d9fb7");
    box(c2, 15, 37, 1050, 3, brass);
    glyph(c2, "whale", 65, 80, 4);
    label(c2, "\u8425\u4E1A\u62A5\u544A", 174, 80, 28, cream);
    glyph(c2, "coin", 347, 80, 2.5);
    label(c2, String(g2.save.coins), 425, 81, 20, brass);
    label(c2, "\u6D77\u98CE\u7B7E\u5230", 641, 81, 26, cream);
    label(c2, "\u8FDE\u7EED " + a2.streak + " \u5929", 866, 81, 20, mint2);
    action(c2, 982, 53, 73, 54, "\u5173\u95ED", false, true);
    report(c2, g2);
    for (let i = 0; i < 7; i++) {
      const x = 464 + i % 4 * 149, y = i < 4 ? 121 : 257, w = i === 6 ? 289 : 140;
      const done = i < a2.index || i === a2.index && a2.signed, now = i === a2.index && !a2.signed;
      frame(
        c2,
        x,
        y,
        w,
        125,
        now ? "#594127" : done ? "#104a51" : "#103758",
        now ? brass : done ? mint2 : "#37637d"
      );
      const mid = x + w / 2;
      label(
        c2,
        "\u7B2C " + (i + 1) + " \u5929" + (now ? " \xB7 \u4ECA\u5929" : ""),
        mid,
        y + 23,
        17,
        now ? brass : cream
      );
      if (i === 2 || i === 6) chest(c2, mid, y + 63, done, g2.time);
      else
        glyph(c2, "coin", mid, y + 61 + Math.round(Math.sin(g2.time * 2 + i)), 3);
      const prize2 = "+" + stampCoins[i] * a2.scale + " \u91D1";
      label(
        c2,
        done ? "\u5DF2\u7B7E\u5230" : prize2 + (i === 2 ? " + ?" : i === 6 ? " + \u60CA\u559C\u5B9D\u7BB1" : ""),
        mid,
        y + 103,
        17,
        done ? mint2 : brass
      );
    }
    const badges = d2.badges;
    label(c2, "\u5C55\u5385\u7EAA\u5FF5\u7AE0   " + badges.length + " / 6", 566, 417, 19, cream);
    label(c2, "\u6BCF\u9022\u7B2C 7 \u5929\u83B7\u5F97\u4E00\u679A\uFF0C\u96C6\u9F50\u4E3A\u6B62", 876, 417, 16, sky);
    wings.forEach((w, i) => {
      const x = 513 + 96 * i, owned = badges.includes(i);
      frame(
        c2,
        x - 34,
        443,
        68,
        60,
        owned ? w.dark : "#0c304c",
        owned ? brass : "#285375"
      );
      c2.save();
      c2.globalAlpha = owned ? 1 : 0.28;
      emblem(c2, i, x, 472, 4.5);
      c2.restore();
      label(c2, w.name, x, 522, 15, owned ? w.light : sky);
    });
    const signed = a2.signed && s;
    const reward2 = signed ? "\u4ECA\u65E5\u5DF2\u9886 " + s.amount + " \u91D1" + (s.bonus ? "\uFF08\u542B\u60CA\u559C " + s.bonus + " \u91D1\uFF09" : "") + (s.badge !== void 0 ? " \xB7 " + wings[s.badge].name + "\u7EAA\u5FF5\u7AE0" : "") : "\u7B2C 3\u30017 \u5929\u52A0\u8D60\u968F\u673A\u91D1\u5E01 \xB7 \u672C\u5730\u96F6\u70B9\u5237\u65B0\uFF0C\u6F0F\u7B7E\u91CD\u65B0\u5F00\u59CB";
    label(c2, reward2, 758, 565, 17, signed ? mint2 : sky);
    action(
      c2,
      468,
      595,
      576,
      62,
      signed ? "\u8FD4\u56DE\u6C34\u65CF\u9986" : "\u7B7E\u5230\u9886\u53D6  +" + stampCoins[a2.index] * a2.scale + " \u91D1" + ([2, 6].includes(a2.index) ? "  \xB7  \u5F00\u542F\u5B9D\u7BB1" : ""),
      true
    );
    if (a2.flash > 0 && s?.bonus) {
      reveal(c2, a2.flash, s.bonus, s.badge);
    } else if (a2.flash > 0) {
      c2.save();
      c2.globalAlpha = Math.min(1, a2.flash * 2);
      const k = 1 - a2.flash / 2;
      for (let i = 0; i < 14; i++) {
        const x = 475 + i * 42, y = 590 - 135 * k + 44 * Math.sin(k * 6 + i);
        box(c2, x - 1, y - 5, 3, 11, brass);
        box(c2, x - 5, y - 1, 11, 3, cream);
      }
      c2.restore();
    }
    c2.restore();
  }
  function returnTap(g2, px, y) {
    const x = px - origin(), a2 = g2.returns;
    if (x < 0 || x > 1080 || y < 28 || y > 690 || x > 970 && y < 115) {
      a2.open = false;
      return;
    }
    if (x < 468 || x > 1044 || y < 595 || y > 657) return;
    if (a2.signed) {
      a2.open = false;
      return;
    }
    const prize2 = a2.sign();
    if (prize2) g2.ping(prize2.bonus ? 1175 : 784);
    else g2.note("\u8BF7\u68C0\u67E5\u8BBE\u5907\u65E5\u671F");
  }

  // src/life/registry.ts
  function animal(name, alt, zones, speed, lane, weight, points, rate, coast2, lift, palette2, habit) {
    return {
      name,
      alt,
      zones,
      speed,
      lane,
      weight,
      points,
      rate,
      coast: coast2,
      lift,
      colors: palette2.split(" ").map((x) => "#" + x),
      habit
    };
  }
  var additions = [
    animal(
      "\u9E92\u9E9F\u9C7C",
      "\u9752\u74F7",
      [1],
      22,
      485,
      7,
      315,
      9.8,
      0.66,
      0.54,
      "143874 17bfb0 ff9c26 ffed92",
      "\u6247\u52A8\u80F8\u9CCD\u8D34\u7901\u524D\u884C\uFF0C\u505C\u4E0B\u6765\u5544\u98DF\u5C0F\u866B\u3002"
    ),
    animal(
      "\u90A6\u76D6\u5929\u7AFA\u9CB7",
      "\u9ED1\u91D1",
      [1, 2],
      30,
      360,
      10,
      230,
      6.3,
      0.51,
      0.39,
      "172444 a3c4db 222749 fffff5",
      "\u5728\u679D\u72B6\u73CA\u745A\u95F4\u7FA4\u6E38\uFF0C\u5E38\u5F20\u5F00\u957F\u9CCD\u60AC\u505C\u3002"
    ),
    animal(
      "\u7687\u5E1D\u795E\u4ED9",
      "\u84DD\u7130",
      [1],
      39,
      335,
      4,
      360,
      6.7,
      0.28,
      0.62,
      "1b237e 236bc5 ffd845 fff7bb",
      "\u5728\u7901\u58C1\u5916\u6CBF\u5DE1\u6E38\uFF0C\u8F6C\u5F2F\u65F6\u4FA7\u8EAB\u9732\u51FA\u91D1\u7EB9\u3002"
    ),
    animal(
      "\u957F\u543B\u8776\u9C7C",
      "\u674F\u96EA",
      [0, 1],
      28,
      436,
      11,
      205,
      7.7,
      0.43,
      0.78,
      "af5814 ffbd21 182448 fffbc7",
      "\u7EC6\u957F\u7684\u543B\u7528\u6765\u63A2\u53D6\u7901\u7F1D\u91CC\u7684\u98DF\u7269\u3002"
    ),
    animal(
      "\u6708\u4EAE\u9686\u5934\u9C7C",
      "\u6843\u91D1",
      [2],
      61,
      307,
      12,
      250,
      10.5,
      0.57,
      0.96,
      "00607d 24dbb2 f8418d c6ff75",
      "\u5728\u6D77\u8349\u95F4\u5FEB\u901F\u7A7F\u68AD\uFF0C\u6362\u5411\u65F6\u6708\u7259\u5C3E\u53D1\u529B\u3002"
    ),
    animal(
      "\u9EC4\u7BB1\u9C80",
      "\u8393\u51BB",
      [0],
      19,
      432,
      12,
      240,
      14.2,
      0.38,
      0.56,
      "bb6617 ffd034 562b43 fff5a4",
      "\u9760\u7EC6\u5C0F\u7684\u9CCD\u5212\u6C34\uFF0C\u8F6C\u5F2F\u65F6\u8EAB\u4F53\u4ECD\u5F88\u7A33\u5B9A\u3002"
    ),
    animal(
      "\u6781\u5149\u9F99\u9CA4",
      "\u7EEF\u4E91",
      [2],
      33,
      290,
      2,
      400,
      4.6,
      0.34,
      1.1,
      "422584 8172ee 63fff1 fff5cb",
      "\u5E7B\u60F3\u751F\u7269\uFF0C\u957F\u5C3E\u968F\u8EAB\u4F53\u8D77\u4F0F\u62D6\u51FA\u4E24\u9053\u6D41\u5149\u3002"
    ),
    animal(
      "\u84DD\u67AA\u9C7C",
      "\u91D1\u950B",
      [0],
      83,
      186,
      3,
      360,
      8.3,
      0.79,
      0.23,
      "0b3270 1487cf 48ccfe e7ffff",
      "\u6CBF\u5F00\u9614\u6C34\u9762\u75BE\u9A70\uFF0C\u51FA\u529B\u540E\u6536\u9CCD\u6ED1\u884C\u3002"
    ),
    animal(
      "\u7FFB\u8F66\u9C7C",
      "\u871C\u6708",
      [0],
      18,
      244,
      4,
      350,
      2.8,
      0.32,
      0.44,
      "284568 789db5 45647a e1f7ff",
      "\u80CC\u9CCD\u548C\u81C0\u9CCD\u534F\u540C\u5212\u6C34\uFF0C\u5E38\u5728\u4E0A\u5C42\u7F13\u7F13\u6F02\u6E38\u3002"
    ),
    animal(
      "\u8C79\u7EB9\u9CA8",
      "\u767D\u6C99",
      [0, 2],
      43,
      484,
      4,
      365,
      4.3,
      0.25,
      0.42,
      "514059 c99865 3e3046 ffe8b8",
      "\u6CBF\u6C99\u5730\u5DE1\u6E38\uFF0C\u6210\u5BF9\u80CC\u9CCD\u968F\u8EAF\u5E72\u5E73\u7A33\u6446\u52A8\u3002"
    ),
    animal(
      "\u7687\u5E26\u9C7C",
      "\u971C\u7EA2",
      [2],
      25,
      412,
      2,
      400,
      3.8,
      0.15,
      1.32,
      "465995 b5dceb ff474f fdfbef",
      "\u7EA2\u8272\u9CCD\u51A0\u968F\u6D41\u98D8\u52A8\uFF0C\u80CC\u9CCD\u4F20\u9012\u8FDE\u7EED\u6CE2\u7EB9\u3002"
    ),
    animal(
      "\u96EA\u82B1\u6D77\u9CDD",
      "\u7FE0\u7389",
      [1],
      31,
      510,
      7,
      285,
      5.6,
      0.67,
      0.69,
      "161935 484672 ffc426 fffff1",
      "\u8EAB\u4F53\u4ECE\u5934\u81F3\u5C3E\u5448\u6CE2\u6D6A\u5F62\uFF0C\u5728\u77F3\u7F1D\u95F4\u6F5C\u884C\u3002"
    ),
    animal(
      "\u8760\u9CBC",
      "\u767D\u591C",
      [0],
      36,
      314,
      3,
      390,
      2.6,
      0.44,
      1.03,
      "071f4b 255993 64bcdc e4ffff",
      "\u5BBD\u5927\u7684\u80F8\u9CCD\u50CF\u53CC\u7FFC\u4E00\u6837\u8D77\u4F0F\uFF0C\u8FCE\u6D41\u6EE4\u98DF\u3002"
    ),
    animal(
      "\u661F\u6CB3\u9B5F",
      "\u665A\u971E",
      [2],
      27,
      477,
      2,
      395,
      3.4,
      0.21,
      0.47,
      "341453 6935a7 e071e6 99ffff",
      "\u5E7B\u60F3\u751F\u7269\uFF0C\u76D8\u7F18\u6CDB\u8D77\u7EC6\u6CE2\uFF0C\u957F\u5C3E\u62D6\u7740\u661F\u6591\u3002"
    ),
    animal(
      "\u864E\u5C3E\u6D77\u9A6C",
      "\u73CA\u745A",
      [0, 2],
      12,
      416,
      9,
      255,
      13.1,
      0.36,
      0.94,
      "a44628 f5a235 853c37 ffeda1",
      "\u5377\u5C3E\u6500\u9644\u6D77\u8349\uFF0C\u80CC\u9CCD\u6025\u632F\uFF0C\u76F4\u7ACB\u7740\u5347\u964D\u3002"
    ),
    animal(
      "\u53F6\u6D77\u9F99",
      "\u67AB\u7EA2",
      [2],
      14,
      367,
      4,
      355,
      5.3,
      0.58,
      1.06,
      "35613e 8dbd42 edaf40 f8faae",
      "\u53F6\u72B6\u9644\u80A2\u968F\u6C34\u6D41\u6446\u52A8\uFF0C\u85CF\u8EAB\u5728\u85FB\u4E1B\u4E2D\u3002"
    ),
    animal(
      "\u6591\u7EB9\u4E4C\u8D3C",
      "\u58A8\u84DD",
      [2],
      34,
      395,
      8,
      270,
      6.1,
      0.49,
      0.76,
      "6f315f bf738b 783e64 ffe4b9",
      "\u88D9\u8FB9\u9CCD\u6380\u8D77\u7EC6\u6D6A\uFF0C\u89E6\u8155\u5728\u8EAB\u4F53\u4E0B\u65B9\u8212\u5C55\u3002"
    ),
    animal(
      "\u84DD\u73AF\u7AE0\u9C7C",
      "\u91D1\u73AF",
      [1],
      17,
      497,
      4,
      355,
      4.9,
      0.71,
      0.48,
      "8d351e ff9038 1662ff a7fafa",
      "\u516B\u6761\u8155\u8DB3\u4F9D\u6B21\u8737\u66F2\uFF0C\u53D7\u60CA\u65F6\u84DD\u73AF\u66F4\u52A0\u9192\u76EE\u3002"
    ),
    animal(
      "\u8424\u706B\u9C7F",
      "\u6D41\u8424",
      [2],
      49,
      255,
      6,
      325,
      7.6,
      0.82,
      1.19,
      "2f257a 8653be 36daff d6ffff",
      "\u5916\u5957\u819C\u6536\u7F29\u540E\u55B7\u5C04\u524D\u8FDB\uFF0C\u8155\u5C16\u6CDB\u7740\u51B7\u5149\u3002"
    ),
    animal(
      "\u9E66\u9E49\u87BA",
      "\u58A8\u7389",
      [1],
      13,
      417,
      3,
      375,
      2.4,
      0.57,
      0.67,
      "943327 f9d7a5 c25a36 fffae4",
      "\u4F9D\u9760\u58F3\u5185\u6C14\u5BA4\u8C03\u8282\u6D6E\u529B\uFF0C\u89E6\u987B\u8F7B\u8F7B\u63A2\u52A8\u3002"
    ),
    animal(
      "\u7EFF\u6D77\u9F9F",
      "\u73B3\u91D1",
      [0, 2],
      26,
      266,
      5,
      335,
      2.9,
      0.62,
      1.23,
      "14464d 56ac68 c6ab46 fbf8b8",
      "\u524D\u9CCD\u5212\u51FA\u5927\u5F27\u7EBF\uFF0C\u63A5\u7740\u8212\u5C55\u8EAB\u4F53\u957F\u8DDD\u79BB\u6ED1\u884C\u3002"
    ),
    animal(
      "\u661F\u4E91\u6C34\u6BCD",
      "\u6D41\u971E",
      [2],
      11,
      318,
      3,
      390,
      2.25,
      0.46,
      1.22,
      "6230ad 9f66ff ff84dc b6ffff",
      "\u5E7B\u60F3\u751F\u7269\uFF0C\u4F1E\u7F18\u9010\u6B21\u95EA\u4EAE\uFF0C\u957F\u89E6\u987B\u62D6\u51FA\u661F\u5149\u3002"
    ),
    animal(
      "\u6D77\u6708\u6C34\u6BCD",
      "\u6843\u96FE",
      [0, 1],
      9,
      316,
      10,
      210,
      3.05,
      0.38,
      0.8,
      "256aa3 65d8ff e2baff e4ffff",
      "\u900F\u660E\u4F1E\u4F53\u4E00\u6536\u4E00\u653E\uFF0C\u56DB\u679A\u82B1\u74E3\u82E5\u9690\u82E5\u73B0\u3002"
    ),
    animal(
      "\u86CB\u9EC4\u6C34\u6BCD",
      "\u871C\u67DA",
      [0],
      13,
      264,
      7,
      285,
      3.7,
      0.48,
      0.65,
      "ae7731 ffc935 9c60cf fff8c1",
      "\u91D1\u8272\u4F1E\u9876\u5FAE\u5FAE\u51F8\u8D77\uFF0C\u77ED\u8155\u50CF\u82B1\u7403\u822C\u6447\u66F3\u3002"
    ),
    animal(
      "\u767D\u80CC\u6E05\u6D01\u867E",
      "\u8584\u8377",
      [1],
      24,
      504,
      12,
      190,
      11.8,
      0.71,
      0.63,
      "ae2a33 f64e36 ffad43 ffffe8",
      "\u4E24\u6839\u957F\u89E6\u987B\u63A2\u5411\u524D\u65B9\uFF0C\u8179\u90E8\u5F2F\u66F2\u540E\u5F39\u9000\u3002"
    ),
    animal(
      "\u96C0\u5C3E\u87B3\u8782\u867E",
      "\u8D64\u8679",
      [1, 2],
      28,
      512,
      6,
      315,
      9.6,
      0.83,
      0.55,
      "064457 12b595 ed4463 ffe064",
      "\u590D\u773C\u72EC\u7ACB\u8F6C\u52A8\uFF0C\u63A0\u8DB3\u7A81\u7136\u5F39\u51FA\u53C8\u6536\u56DE\u3002"
    ),
    animal(
      "\u9526\u7EE3\u9F99\u867E",
      "\u51B0\u84DD",
      [1],
      17,
      552,
      5,
      350,
      6.5,
      0.48,
      0.32,
      "293264 337a8b ff6935 fff0a9",
      "\u62AB\u7740\u6591\u9A73\u7532\u58F3\uFF0C\u6CBF\u5CA9\u9762\u7F13\u6B65\u641C\u7D22\u98DF\u7269\u3002"
    ),
    animal(
      "\u62DB\u6F6E\u87F9",
      "\u4E39\u971E",
      [0],
      24,
      551,
      12,
      200,
      9.1,
      0.81,
      0.22,
      "8d3424 eb6835 ffb529 fff4c5",
      "\u6A2A\u5411\u5C0F\u8DD1\uFF0C\u505C\u6B65\u65F6\u4F1A\u4E3E\u8D77\u4E00\u53EA\u5DE8\u5927\u7684\u87AF\u3002"
    ),
    animal(
      "\u84DD\u82B1\u87F9",
      "\u77F3\u69B4",
      [0, 2],
      32,
      520,
      9,
      245,
      8.6,
      0.63,
      0.3,
      "194977 298ccb 35daca ffe492",
      "\u6241\u5E73\u7684\u540E\u8DB3\u5982\u5C0F\u6868\uFF0C\u4EA4\u66FF\u5212\u52A8\u8D34\u5E95\u6A2A\u884C\u3002"
    ),
    animal(
      "\u5BC4\u5C45\u87F9",
      "\u7D2B\u6676",
      [1],
      13,
      551,
      10,
      225,
      7.4,
      0.6,
      0.18,
      "873536 ef5846 c68959 fff09c",
      "\u80CC\u7740\u87BA\u58F3\u8D70\u8D70\u505C\u505C\uFF0C\u773C\u67C4\u4F1A\u7F29\u8FDB\u58F3\u53E3\u3002"
    ),
    animal(
      "\u65E5\u8F6E\u6247\u8D1D",
      "\u73AB\u7470",
      [0],
      10,
      550,
      11,
      200,
      3.6,
      0.82,
      0.27,
      "ac4140 ff9162 ffc04a fff2cd",
      "\u6247\u5F62\u53CC\u58F3\u5FEB\u901F\u95ED\u5408\uFF0C\u55B7\u6C34\u5411\u524D\u77ED\u8DF3\u3002"
    ),
    animal(
      "\u7817\u78F2",
      "\u9752\u7130",
      [1],
      0,
      550,
      4,
      370,
      1.56,
      0.1,
      0,
      "265087 12b9c2 4831af fff5d0",
      "\u56FA\u5B9A\u5728\u7901\u5E8A\u4E0A\uFF0C\u6CE2\u6D6A\u72B6\u5916\u5957\u819C\u7F13\u7F13\u8212\u5F20\u3002"
    ),
    animal(
      "\u73CD\u73E0\u8D1D",
      "\u9ED1\u73CD\u73E0",
      [2],
      0,
      550,
      7,
      310,
      1.32,
      0.21,
      0,
      "43385f 926aba f4abc5 fff7ec",
      "\u5728\u6D77\u5E95\u5F00\u5408\u8D1D\u58F3\uFF0C\u73E0\u5149\u4ECE\u5185\u58C1\u95F4\u900F\u51FA\u3002"
    ),
    animal(
      "\u7EA2\u6D77\u661F",
      "\u975B\u661F",
      [0, 1],
      5,
      551,
      12,
      180,
      2.2,
      0.29,
      0.1,
      "a52b3f ee5045 ff9a36 fff0aa",
      "\u4F9D\u9760\u7BA1\u8DB3\u7F13\u6162\u722C\u884C\uFF0C\u4E94\u6761\u8155\u5C16\u8F6E\u6D41\u62AC\u8D77\u3002"
    ),
    animal(
      "\u84DD\u9F99\u6D77\u86DE\u8753",
      "\u70C8\u9633",
      [0],
      12,
      175,
      5,
      345,
      4.1,
      0.39,
      0.83,
      "18226d 3586ee 42ccff f2fdff",
      "\u6F02\u6D6E\u5728\u6C34\u9762\u4E0B\u65B9\uFF0C\u6307\u72B6\u7A81\u8D77\u968F\u6CE2\u5C55\u5F00\u3002"
    ),
    animal(
      "\u6D77\u5154",
      "\u6A31\u96EA",
      [2],
      7,
      550,
      7,
      280,
      2.7,
      0.46,
      0.15,
      "625581 ede2d0 352c53 ffffff",
      "\u89E6\u89D2\u8F7B\u8F7B\u8BD5\u63A2\uFF0C\u8179\u8DB3\u7528\u8FDE\u7EED\u7684\u5C0F\u6CE2\u7F13\u884C\u3002"
    )
  ];
  var bottomDweller = (id) => id === 29 || id >= 38 && id !== 46;
  var fixedShell = (id) => id === 43 || id === 44;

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
    },
    ...additions
  ];
  var total = entries.length;
  var baseId = (id) => id % total;
  var morphs = ["\u539F\u751F\u8272", "\u5F02\u8272", "\u95EA\u8000\u8272", "\u5E7B\u5F69\u8272"];
  var accents = ["#89efce", "#b9adff", "#ffda72", "#ff9ddd"];
  var morphOf = (id) => Math.floor(id / total);
  var morphName = (id) => morphs[morphOf(id)];
  var kinds = [
    ...entries.map((e) => e.name),
    ...entries.map((e) => e.alt + "\xB7" + e.name),
    ...entries.map((e) => "\u95EA\u8000\xB7" + e.name),
    ...entries.map((e) => "\u5E7B\u5F69\xB7" + e.name)
  ];
  function speciesCount(stock) {
    return entries.filter((_, i) => morphs.some((_2, m) => stock[i + m * total])).length;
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
    400,
    ...additions.map((a2) => a2.points)
  ];
  var grounds = weights.map(
    (w, z) => entries.flatMap(
      (e, id) => e.zones.includes(z) ? [[id, w[id] ?? additions[id - 12].weight, speciesPoints[id]]] : []
    )
  );
  function pick(zone, boost, rng) {
    const pool = grounds[zone];
    const weight = ([, w, s]) => w * (s >= 350 ? boost : 1);
    let roll = rng() * pool.reduce((a2, b3) => a2 + weight(b3), 0);
    return pool.find((v) => (roll -= weight(v)) < 0) ?? pool[0];
  }

  // src/fishing/prize.ts
  var ranks = ["\u666E\u901A", "\u4F18\u826F", "\u7A00\u6709", "\u53F2\u8BD7", "\u4F20\u8BF4"];
  var quality = (score) => [550, 640, 760, 900].filter((v) => score >= v).length;
  function draw(d2, rng = Math.random) {
    const zone = d2.zone ?? 0;
    const [base, , species2] = pick(zone, d2.gear?.rare ?? 1, rng);
    const roll = rng() / (d2.gear?.colour ?? 0.12);
    const morph = roll < 0.05 ? 3 : roll < 0.25 ? 2 : roll < 1 ? 1 : 0;
    const colour = [65, 165, 215, 250][morph], form = 90 + Math.floor(rng() * 111);
    const skill = Math.max(0, 150 - Math.round(d2.penalty));
    return {
      zone,
      id: base + morph * total,
      species: species2,
      colour,
      form,
      skill,
      score: species2 + colour + form + skill
    };
  }
  var discovered = (s) => kinds.map((_, i) => s.stock[i] || Number(!!s.best?.[i]));

  // src/goals.ts
  var tracks = [
    {
      key: "catch",
      title: "\u51FA\u6D77\u9493\u9C7C",
      daily: "\u6210\u529F\u9493\u8D77 3 \u5C3E\u9C7C\uFF0C\u653E\u751F\u4E5F\u7B97",
      goal: 3,
      gold: 8,
      metric: "\u7D2F\u8BA1\u9493\u83B7",
      steps: [3, 20, 60, 150],
      icon: "boat"
    },
    {
      key: "book",
      title: "\u56FE\u9274\u6536\u96C6",
      daily: "\u9493\u5230\u6216\u80B2\u6210 2 \u79CD\u751F\u7269\uFF0C\u5DF2\u6536\u5F55\u4E5F\u7B97",
      goal: 2,
      gold: 7,
      metric: "\u56FE\u9274\u7269\u79CD",
      steps: [3, 6, 9, total],
      icon: "book"
    },
    {
      key: "breed",
      title: "\u7E41\u80B2\u65B0\u751F",
      daily: "\u4ECE\u7E41\u80B2\u5BA4\u9886\u53D6 3 \u53EA\u65B0\u4F19\u4F34",
      goal: 3,
      gold: 10,
      metric: "\u80B2\u6210\u5C3E\u6570",
      steps: [3, 15, 45, 120],
      icon: "egg"
    },
    {
      key: "decor",
      title: "\u5C55\u5385\u9020\u666F",
      daily: "\u8BA9\u6E38\u5BA2\u62CD\u4E0B 3 \u5F20\u9020\u666F\u7167",
      goal: 3,
      gold: 6,
      metric: "\u5168\u9986\u7F8E\u89C2\u7EAA\u5F55",
      steps: [35, 90, 200, 400],
      icon: "build"
    },
    {
      key: "sales",
      title: "\u5F00\u9986\u8FCE\u5BA2",
      daily: "\u5168\u9986\u7D2F\u8BA1\u552E\u51FA 25 \u5F20\u95E8\u7968",
      goal: 25,
      gold: 6,
      metric: "\u7D2F\u8BA1\u552E\u7968",
      steps: [50, 300, 1500, 6e3],
      icon: "ticket"
    }
  ];
  function dateKey(now) {
    return now.getFullYear() * 1e4 + (now.getMonth() + 1) * 100 + now.getDate();
  }
  function today(day, rank) {
    return {
      day,
      scale: dailyScale(rank),
      species: [],
      progress: { catch: 0, book: 0, breed: 0, decor: 0, sales: 0 },
      claimed: []
    };
  }
  function award(id, amount, earned, claims) {
    return { id, amount, earned, claimed: claims.includes(id) };
  }
  var ready = (a2) => a2.earned && !a2.claimed;
  var Journal = class {
    constructor(save, persist, beauty, clock = () => /* @__PURE__ */ new Date()) {
      this.save = save;
      this.persist = persist;
      this.clock = clock;
      const initial = !save.journal;
      this.data = save.journal ??= {
        daily: today(dateKey(clock()), save.rank ?? 1),
        caught: save.best?.filter(Boolean).length ?? 0,
        beauty,
        medals: []
      };
      const changed = this.roll();
      if (initial || changed || this.data.beauty < beauty) {
        this.beauty(beauty);
        persist();
      }
    }
    save;
    persist;
    clock;
    data;
    open = false;
    medals = false;
    lastGain = 0;
    flash = 0;
    check = 0;
    cached;
    roll() {
      const day = dateKey(this.clock());
      if (day <= this.data.daily.day) return false;
      this.cached = void 0;
      this.data.daily = today(day, this.save.rank ?? 1);
      this.flash = 0;
      return true;
    }
    tick(dt) {
      this.flash = Math.max(0, this.flash - dt);
      if ((this.check -= dt) > 0) return;
      this.check = 1;
      if (this.roll()) this.persist();
    }
    offlineSales(count2) {
      this.roll();
      this.data.daily.progress.sales += count2;
      this.cached = void 0;
    }
    beauty(points) {
      this.cached = void 0;
      this.data.beauty = Math.max(points, this.data.beauty);
    }
    // Gameplay persists the event and its source transaction together.
    record(key2, ids = []) {
      this.roll();
      this.cached = void 0;
      const d2 = this.data.daily;
      d2.progress[key2] += key2 === "breed" ? ids.length : 1;
      if (key2 === "catch") this.data.caught++;
      for (const id of ids) {
        const species2 = baseId(id);
        if (!d2.species.includes(species2)) d2.species.push(species2);
      }
      d2.progress.book = d2.species.length;
    }
    get lifetime() {
      return {
        catch: this.data.caught,
        book: speciesCount(discovered(this.save)),
        breed: this.save.hatched,
        decor: this.data.beauty,
        sales: this.save.tickets
      };
    }
    snapshot() {
      const d2 = this.data.daily, life = this.lifetime;
      const rows = tracks.map((t) => {
        const count2 = d2.progress[t.key], value = life[t.key];
        return {
          key: t.key,
          count: count2,
          value,
          daily: award(t.key, t.gold * d2.scale, count2 >= t.goal, d2.claimed),
          medals: t.steps.map(
            (n, i) => award(t.key + "-" + n, medalRewards[i], value >= n, this.data.medals)
          )
        };
      });
      const done = rows.filter((r) => r.daily.earned).length;
      const chest2 = award("chest", 8 * d2.scale, done === rows.length, d2.claimed);
      const daily = [...rows.map((r) => r.daily), chest2], medals = rows.flatMap((r) => r.medals);
      return {
        day: d2.day,
        rows,
        done,
        chest: chest2,
        daily,
        medals,
        available: daily.filter(ready).length + medals.filter(ready).length
      };
    }
    get summary() {
      return this.cached ??= this.snapshot();
    }
    get report() {
      return {
        ...this.summary,
        tab: this.medals ? "medals" : "daily",
        open: this.open
      };
    }
    get available() {
      return this.summary.available;
    }
    show() {
      if (this.roll()) this.persist();
      this.open = true;
      this.flash = 0;
      const r = this.report;
      this.medals = !r.daily.some(ready) && r.medals.some(ready);
    }
    claim(id) {
      if (this.roll()) {
        this.persist();
        return 0;
      }
      const r = this.report;
      const pool = this.medals ? r.medals : r.daily;
      const claims = this.medals ? this.data.medals : this.data.daily.claimed;
      let sum2 = 0;
      for (const a2 of pool)
        if (ready(a2) && (!id || id === a2.id)) {
          claims.push(a2.id);
          sum2 += a2.amount;
        }
      if (sum2) {
        this.cached = void 0;
        this.lastGain = sum2;
        this.flash = 1.5;
        this.save.coins += sum2;
        this.persist();
      }
      return sum2;
    }
  };

  // src/goalView.ts
  var aqua2 = "#80f1dc";
  var slate2 = "#99bfd0";
  var navy2 = "#082640";
  var tints = ["#64d3ff", "#8ff4d7", "#ffacb8", "#c1db83", "#ffc164"];
  function badge(c2, x, y, i, done) {
    const metal = done ? ["#f39357", "#d1ebfa", "#ffd45c", "#86ffe6"][i] : "#527995";
    box(c2, x - 10, y + 4, 7, 14, done ? "#f45853" : "#255477");
    box(c2, x + 3, y + 4, 7, 14, done ? "#f45853" : "#255477");
    step(c2, x - 13, y - 15, 26, 26, ink, 6);
    step(c2, x - 11, y - 13, 22, 22, metal, 6);
    step(c2, x - 8, y - 10, 16, 16, done ? "#905535" : navy2, 5);
    label(c2, ["I", "II", "III", "IV"][i], x, y - 1, 12, metal);
  }
  var left = () => screenFit.width / 2 - 540;
  var rowY = (i) => 144 + i * 86;
  function goalView(c2, g2) {
    const j = g2.journal, r = j.report, m = j.medals;
    const pool = m ? r.medals : r.daily;
    const sum2 = pool.filter(ready).reduce((n, a2) => n + a2.amount, 0);
    const count2 = (n) => n ? " \xB7 " + n : "";
    box(c2, 0, 0, screenFit.width, 720, "#001023c9");
    c2.save();
    c2.translate(left(), 0);
    frame(c2, 0, 28, 1080, 662, navy2, "#55a6b9");
    box(c2, 15, 37, 1050, 3, brass);
    glyph(c2, "whale", 58, 82, 4);
    label(c2, "\u9986\u957F\u65E5\u5FD7", 160, 81, 28, cream);
    action(
      c2,
      276,
      54,
      199,
      54,
      "\u6BCF\u65E5\u4EFB\u52A1" + count2(r.daily.filter(ready).length),
      !m
    );
    action(
      c2,
      487,
      54,
      199,
      54,
      "\u957F\u671F\u6210\u5C31" + count2(r.medals.filter(ready).length),
      m
    );
    glyph(c2, "coin", 779, 81, 2.4);
    label(c2, String(g2.save.coins), 877, 82, 23, brass);
    action(c2, 991, 54, 65, 54, "\u5173\u95ED", false, true);
    box(c2, 26, 125, 1028, 2, "#2a5875");
    tracks.forEach((t, i) => {
      const row = r.rows[i], y = rowY(i), d2 = row.daily;
      step(c2, 25, y, 1030, 77, i % 2 ? "#103652" : "#123b59", 5);
      box(c2, 26, y + 6, 4, 65, tints[i]);
      step(c2, 44, y + 10, 58, 57, "#082944", 5);
      glyph(c2, t.icon, 73, y + 38, 3);
      label(c2, t.title, 174, y + 39, 21, tints[i]);
      if (m) {
        label(c2, t.metric + "  " + row.value, 324, y + 39, 17, cream);
        row.medals.forEach((a2, k) => {
          const x = 424 + k * 155, hot = ready(a2);
          frame(
            c2,
            x,
            y + 7,
            146,
            61,
            hot ? "#613f26" : a2.claimed ? "#134e55" : navy2,
            hot ? brass : a2.claimed ? "#3a9c9b" : "#28546e"
          );
          badge(c2, x + 25, y + 30, k, a2.earned);
          label(
            c2,
            "\u8FBE\u5230 " + t.steps[k],
            x + 91,
            y + 24,
            17,
            a2.earned ? cream : slate2
          );
          label(
            c2,
            a2.claimed ? "\u5DF2\u9886\u53D6" : (hot ? "\u9886 " : "+") + a2.amount + " \u91D1",
            x + 91,
            y + 47,
            17,
            a2.claimed ? aqua2 : hot ? brass : slate2
          );
        });
      } else {
        const ratio = Math.min(1, row.count / t.goal);
        label(c2, t.daily, 396, y + 39, 18, cream);
        step(c2, 575, y + 33, 154, 12, ink, 2);
        box(c2, 577, y + 35, Math.floor(150 * ratio), 8, tints[i]);
        label(
          c2,
          Math.min(t.goal, row.count) + " / " + t.goal,
          778,
          y + 39,
          17,
          d2.earned ? aqua2 : cream
        );
        glyph(c2, "coin", 839, y + 39, 1.8);
        label(c2, "+" + d2.amount, 884, y + 39, 17, brass);
        action(
          c2,
          928,
          y + 11,
          113,
          54,
          d2.claimed ? "\u5DF2\u9886\u53D6" : d2.earned ? "\u9886\u53D6" : ["\u53BB\u9493\u9C7C", "\u53BB\u6536\u96C6", "\u53BB\u7E41\u80B2", "\u53BB\u88C5\u4FEE", "\u56DE\u5C55\u5385"][i],
          ready(d2),
          !d2.claimed
        );
      }
    });
    box(c2, 26, 580, 1028, 2, "#2a5875");
    if (m) {
      badge(c2, 65, 631, 3, true);
      label(
        c2,
        "\u5DF2\u8FBE\u6210 " + r.medals.filter((a2) => a2.earned).length + " / " + r.medals.length,
        192,
        631,
        21,
        cream
      );
      label(c2, "\u6BCF\u679A\u52CB\u7AE0\u4EC5\u5956\u52B1\u4E00\u6B21\uFF0C\u70B9\u4EAE\u540E\u53EF\u9886\u53D6", 515, 631, 17, slate2);
    } else {
      chest(c2, 67, 631, r.chest.earned, g2.time);
      label(c2, "\u5168\u52E4\u5B9D\u7BB1  " + r.done + " / 5", 191, 619, 19, cream);
      label(
        c2,
        r.chest.claimed ? "\u5956\u52B1\u5DF2\u9886\u53D6" : "\u5B8C\u6210\u4E94\u9879  +" + r.chest.amount + " \u91D1",
        191,
        647,
        16,
        brass
      );
      label(c2, "\u672C\u5730\u65F6\u95F4 00:00 \u5237\u65B0\uFF0C\u8BF7\u53CA\u65F6\u9886\u5956", 491, 632, 17, slate2);
      if (ready(r.chest)) action(c2, 652, 605, 125, 54, "\u5F00\u5B9D\u7BB1", true);
    }
    action(
      c2,
      800,
      602,
      250,
      58,
      sum2 ? "\u4E00\u952E\u9886\u53D6  +" + sum2 + " \u91D1" : "\u6682\u65E0\u53EF\u9886",
      !!sum2
    );
    if (j.flash > 0) {
      c2.save();
      c2.globalAlpha = Math.min(1, j.flash * 3);
      const y = 80 - Math.round(Math.sin(j.flash * 4) * 3);
      step(c2, 714, y - 26, 259, 52, "#083149", 5);
      glyph(c2, "coin", 757, y, 2.4);
      label(c2, "\u5165\u8D26  +" + j.lastGain + " \u91D1", 871, y + 1, 22, brass);
      c2.restore();
    }
    c2.restore();
  }
  function goalTap(g2, px, y) {
    const x = px - left(), j = g2.journal;
    if (x < 0 || x > 1080 || y < 28 || y > 690 || x >= 981 && y < 118) {
      j.open = false;
      return;
    }
    if (y >= 48 && y <= 115 && x >= 276 && x < 688) {
      j.medals = x >= 481;
      return;
    }
    const collect = (id) => {
      if (j.claim(id)) g2.ping(880);
    };
    if (y >= 596 && y <= 667) {
      if (x >= 800 && x <= 1050) collect();
      else if (!j.medals && x >= 645 && x <= 780) collect("chest");
      return;
    }
    const i = Math.floor((y - rowY(0)) / 86);
    if (i < 0 || i >= tracks.length || y - rowY(i) > 77) return;
    const row = j.report.rows[i];
    if (j.medals) {
      const k = Math.floor((x - 424) / 155);
      if (row.medals[k] && (x - 424) % 155 < 146) collect(row.medals[k].id);
    } else if (x >= 920 && x <= 1050) {
      if (row.daily.earned) return collect(row.daily.id);
      j.open = false;
      if (i === 0 || i === 1) g2.goFishing();
      if (i === 2) {
        g2.nursery.open = true;
        g2.nursery.advance(0);
      }
      if (i === 3) g2.designer.enter();
    }
  }

  // src/hatchery/timeline.ts
  var duration2 = 68;
  var intro = 20;
  var revealEnd = 32;
  var burstAt = (i) => intro + 4 * i + 1.55;
  var stages = ["\u914D\u5BF9", "\u4EA7\u5375", "\u5B75\u5316", "\u7834\u58F3", "\u6210\u957F", "\u6210\u5E74"];
  function stage(t) {
    return [4, 10, intro, revealEnd, duration2].filter((v) => t >= v).length;
  }
  function smooth(n) {
    const u = Math.min(1, Math.max(0, n));
    return u * u * (3 - 2 * u);
  }

  // src/decorShop.ts
  var count = (room, k) => room.items.filter((a2) => a2.kind === k).length;
  function inventory(room) {
    return room.owned ??= {
      floors: Array.from(/* @__PURE__ */ new Set([0, room.base, ...Object.values(room.tiles)])),
      counts: furniturePrices.map((_, k) => count(room, k))
    };
  }
  function quote(room, category, choice2) {
    const stock = inventory(room);
    if (category === 0)
      return stock.floors.includes(choice2) ? 0 : floorPrices[choice2];
    return count(room, choice2) < stock.counts[choice2] ? 0 : furniturePrices[choice2];
  }
  function purchase(before, after) {
    const stock = inventory(after);
    let cost = 0;
    for (const k of /* @__PURE__ */ new Set([after.base, ...Object.values(after.tiles)])) {
      if (!stock.floors.includes(k)) {
        stock.floors.push(k);
        cost += floorPrices[k];
      }
    }
    if (after.items.length > before.items.length) {
      const k = after.items[after.items.length - 1].kind;
      if (count(after, k) > stock.counts[k]) {
        stock.counts[k]++;
        cost += furniturePrices[k];
      }
    }
    return cost;
  }

  // src/interior.ts
  var cols = 29;
  var tile = (x, y) => x + y * cols;
  var seat = (kind) => kind >= 3 && kind < 6;
  function footprint(a2) {
    const p = tile(a2.col, a2.row);
    return seat(a2.kind) ? [p - 1, p, p + 1] : [p];
  }
  function blocks(list) {
    return new Set(list.flatMap(footprint));
  }
  var floors = ["\u672C\u5385\u77F3\u7EB9", "\u67DA\u6728", "\u767D\u8D1D", "\u78A7\u7389", "\u661F\u7802", "\u82B1\u7816"];
  var furniture = [
    "\u68D5\u6988",
    "\u7EE3\u7403",
    "\u8568\u4E1B",
    "\u957F\u6905",
    "\u8F6F\u5EA7",
    "\u82B1\u56ED\u6905",
    "\u94DC\u706F",
    "\u6C34\u6BCD\u706F",
    "\u6676\u706F"
  ];
  var Designer = class {
    constructor(g2) {
      this.g = g2;
    }
    g;
    open = false;
    category = 0;
    choice = 1;
    selected = -1;
    message = "";
    history = [];
    gesture;
    get editing() {
      return !!this.gesture;
    }
    get room() {
      return (this.g.save.rooms ??= {})[this.g.hall.wing] ??= {
        base: 0,
        tiles: {},
        items: []
      };
    }
    get report() {
      return {
        open: this.open,
        category: this.category,
        choice: this.choice,
        selected: this.selected,
        message: this.message,
        room: this.room
      };
    }
    enter() {
      this.g.hall.cancel();
      this.g.hall.camera.overview = false;
      inventory(this.room);
      this.open = true;
      this.history = [];
      this.selected = -1;
      this.category = 0;
      this.choice = 1;
      this.message = "";
    }
    close() {
      this.finish();
      this.open = false;
      this.g.hall.rep.refreshDecor();
      this.g.journal?.beauty(this.g.hall.rep.decor.points);
      this.g.hall.repath();
      this.g.persist();
    }
    load(s) {
      this.g.save.rooms[this.g.hall.wing] = JSON.parse(s);
      this.selected = -1;
      this.message = "";
    }
    record(s) {
      if (JSON.stringify(this.room) === s) return;
      const cost = purchase(JSON.parse(s), this.room);
      if (cost > this.g.save.coins) {
        this.load(s);
        this.message = "\u8FD8\u5DEE " + (cost - this.g.save.coins) + " \u91D1 \xB7 \u672A\u8D2D\u4E70";
        return;
      }
      this.g.save.coins -= cost;
      if (cost) this.message = "\u5DF2\u652F\u4ED8 " + cost + " \u91D1 \xB7 \u672C\u6B21\u88C5\u4FEE\u53EF\u64A4\u9500\u9000\u6B3E";
      this.history.push({ room: s, cost });
      if (this.history.length > 40) this.history.shift();
      this.g.persist();
    }
    action(name) {
      if (this.gesture) return;
      const r = this.room, before = JSON.stringify(r);
      this.message = "";
      if (name === "undo") {
        const s = this.history.pop();
        if (s) {
          this.load(s.room);
          this.g.save.coins += s.cost;
          if (s.cost) this.message = "\u5DF2\u9000\u56DE " + s.cost + " \u91D1";
          this.g.persist();
        }
        return;
      }
      if (name === "fill" && this.category === 0) {
        r.base = this.choice;
        r.tiles = {};
      }
      if (name === "remove" && this.selected >= 0) {
        r.items.splice(this.selected, 1);
        this.selected = -1;
      }
      this.record(before);
    }
    down(x, y, id) {
      if (this.gesture) return;
      const h = this.g.hall;
      y += h.camera.offset;
      if (this.category === 4) {
        h.camera.start(id, y - h.camera.offset);
        return;
      }
      let dx = 0, dy = 0;
      if (this.category !== 0) {
        this.selected = -1;
        for (let i = this.room.items.length - 1; i >= 0; i--) {
          const a2 = this.room.items[i], u = 46 + 26 * a2.col - x, v = 222 + 26 * a2.row - y;
          if (Math.abs(u) < (seat(a2.kind) ? 38 : 16) && v >= -9 && v < (seat(a2.kind) ? 28 : 48)) {
            this.selected = i;
            dx = u;
            dy = v;
            break;
          }
        }
      }
      this.gesture = { id, start: JSON.stringify(this.room), last: -1, dx, dy };
      this.move(x, y - h.camera.offset, id);
    }
    move(x, y, id) {
      const d2 = this.gesture, h = this.g.hall;
      if (h.camera.drag(id, y)) return;
      if (!d2 || d2.id !== id) return;
      const col = Math.round((x + d2.dx - 46) / 26), row = Math.round((y + h.camera.offset + d2.dy - 222) / 26), p = tile(col, row);
      if (col < 0 || col >= cols || row < 0 || row >= h.lastRow || p === d2.last)
        return;
      d2.last = p;
      this.message = "";
      if (this.category === 0) {
        this.room.tiles[p] = this.choice;
        return;
      }
      const items2 = this.room.items, kind = items2[this.selected]?.kind ?? (this.category - 1) * 3 + this.choice;
      const next = { col, row, kind }, others = items2.filter((_, i) => i !== this.selected);
      const occupied2 = blocks(others);
      if (row < 1 || seat(kind) && (col < 1 || col >= cols - 1) || footprint(next).some((k) => occupied2.has(k)) || !h.fits(h.local, [...others, next])) {
        this.message = "\u8BF7\u907F\u5F00\u5C55\u7F38\u548C\u901A\u9053";
        return;
      }
      if (this.selected < 0) this.selected = items2.length;
      items2[this.selected] = next;
    }
    finish(cancel = false) {
      const d2 = this.gesture;
      this.gesture = void 0;
      this.g.hall.camera.release();
      if (!d2) return;
      if (cancel) this.load(d2.start);
      else this.record(d2.start);
    }
  };

  // src/interiorArt.ts
  var palettes = [
    ["#205180", "#215485", "#4b88b0"],
    ["#885135", "#975d3a", "#cd9456"],
    ["#82a5b9", "#b1ced3", "#f4ffff"],
    ["#0f555a", "#257b76", "#56cfa9"],
    ["#382e60", "#514f8a", "#b997e9"],
    ["#9b4855", "#b4515b", "#ffcb7d"]
  ];
  function paving(c2, x, y, k, wing, n) {
    const p = palettes[k], w = wings[wing];
    box(c2, x, y, 26, 26, k === 1 ? "#63351f" : "#193552");
    box(c2, x, y, 25, 25, p[(n % 2 + 2) % 2]);
    box(c2, x, y, 25, 1, p[2]);
    box(c2, x, y + 1, 1, 23, p[2] + "6c");
    if (k === 0) {
      box(c2, x + 2, y + 1, 21, 1, "#aef5ff35");
      box(c2, x + 2, y + 22, 22, 2, "#0a294028");
      box(c2, x + 5, y + 6, 8, 1, "#96cffe17");
    }
    if (k === 0 && wing) box(c2, x, y, 25, 25, w.dark + "94");
    if (k === 1)
      for (let j = 0; j < 3; j++) {
        box(c2, x, y + j * 8, 26, 1, "#573c34");
        box(c2, x + 2 + (n + j) % 6, y + j * 8 + 3, 13, 1, "#ffca8166");
        box(c2, x + 3, y + 2 + j * 8, 1, 1, cream);
      }
    else if (k > 2 || !k && n % 7 === 0) {
      const col = k ? p[2] : w.light;
      for (let i = -3; i <= 3; i++)
        box(c2, x + 10 + Math.abs(i), y + 13 + i, 7 - 2 * Math.abs(i), 1, col);
      if (k === 5)
        for (const a2 of [3, 19])
          for (const b3 of [3, 19]) step(c2, x + a2, y + b3, 4, 4, cream, 1);
    } else box(c2, x + 2, y + 2, 2, 2, p[2]);
  }
  function objectArt(c2, k, x, y, t, w) {
    const theme = wings[w];
    c2.save();
    c2.translate(Math.round(x), Math.round(y));
    c2.scale(2, 2);
    const b3 = (x2, y2, a2, h, col) => box(c2, x2, y2, a2, h, col);
    step(
      c2,
      k < 3 || k > 5 ? -8 : -18,
      -2,
      k < 3 || k > 5 ? 16 : 36,
      5,
      "#06173577"
    );
    if (k < 3) {
      for (let j = 0; j < 9; j++) {
        const a2 = (j - 4) * 0.38 + Math.sin(t * 1.9 + j) * 0.07;
        for (let m = 0; m < 9; m++) {
          const X3 = Math.round(Math.sin(a2) * m * (k === 0 ? 1.32 : 1)), Y3 = -7 - Math.round(
            (k === 0 ? 2.5 : 1.88) * m + (1 - Math.cos(a2)) * -12 - m * m * 0.034
          );
          b3(X3 - 2, Y3, 4, 3, "#094348");
          b3(X3 - 1, Y3, 3, 2, j % 2 ? "#169472" : "#32bb81");
          b3(X3, Y3, 1, 1, "#bded76");
        }
      }
      if (k === 1)
        for (const [a2, d2] of [
          [-5, -13],
          [4, -12],
          [0, -17]
        ]) {
          disk(c2, a2, d2, 4, "#823b73");
          disk(c2, a2, d2 - 1, 3, theme.light);
          b3(a2 - 2, d2 - 2, 2, 2, cream);
          b3(a2 + 1, d2, 2, 1, brass);
        }
      step(c2, -6, -8, 12, 9, ink);
      b3(-4, -6, 8, 6, "#b96539");
      b3(-3, -5, 2, 4, brass);
      b3(-6, -8, 12, 2, cream);
      b3(-6, -6, 12, 1, "#f2a345");
    } else if (k < 6) {
      for (const a2 of [-15, 12]) {
        b3(a2, -9, 3, 10, ink);
        b3(a2, -5, 2, 5, brass);
      }
      step(c2, -18, -14, 36, 12, ink);
      for (let j = 0; j < 3; j++) {
        b3(-16, -13 + j * 3, 32, 2, k === 4 ? theme.dark : "#b15e38");
        b3(-16, -13 + j * 3, 32, 1, k === 4 ? theme.light : "#ffbc6e");
      }
      b3(-18, -6, 36, 4, "#603e38");
      b3(-16, -6, 32, 2, k === 3 ? "#ffba65" : theme.light);
      for (const a2 of [-17, 14]) {
        b3(a2, -8, 3, 5, ink);
        b3(a2, -9, 3, 2, brass);
        if (k === 5) disk(c2, a2 + 1, -12, 3, "#5bca72");
      }
    } else {
      const tint2 = [brass, "#ffa0ec", theme.light][k - 6];
      step(c2, -5, -3, 10, 4, ink, 1);
      b3(-3, -3, 6, 1, brass);
      b3(-1, -19, 3, 16, ink);
      b3(0, -19, 1, 15, brass);
      halo(c2, 0, -21, 27, tint2 + "68");
      disk(c2, 0, -21, 7, ink);
      disk(c2, 0, -21, 6, tint2);
      disk(c2, -1, -22, 4, cream);
      if (k === 6) {
        b3(-7, -27, 14, 2, ink);
        b3(-3, -29, 6, 2, brass);
        b3(-4, -26, 1, 11, "#b66d36");
        b3(3, -26, 1, 11, "#b66d36");
      }
      if (k === 7)
        for (let j = -2; j <= 2; j++)
          b3(j * 2, -17, 1, 5 + Math.round(2 * Math.sin(t * 3 + j)), tint2);
      if (k === 8) emblem(c2, w, 0, -21, 0.9);
      halo(c2, 0, -21, 15 + Math.sin(t * 2), tint2 + "77");
    }
    c2.restore();
  }
  function interior(c2, g2, bg2) {
    const h = g2.hall, room = g2.designer.room, w = wings[h.wing], t = g2.time;
    for (let y = 0; y < 638 + h.extra; y += 300)
      for (const side of [0, 1])
        c2.drawImage(
          bg2,
          side ? bg2.width * 0.92 : 0,
          bg2.height * 0.29,
          bg2.width * 0.08,
          bg2.height * 0.4,
          side ? 788 : 0,
          y,
          33,
          300
        );
    for (let j = 0; j < h.lastRow + 7; j++) {
      const y = 209 + j * 26;
      if (!h.camera.overview && (y + 26 < h.camera.offset || y > 640 + h.camera.offset))
        continue;
      for (let i = 0; i < 29; i++)
        paving(
          c2,
          33 + i * 26,
          y,
          room.tiles[tile(i, j)] ?? room.base,
          h.wing,
          i + 5 * j
        );
    }
    for (let x = 33; x < 787; x += 52) {
      const wave2 = 6 * Math.sin(t + x);
      box(c2, x, 204 + wave2, 42, 3, "#78faff4a");
      halo(c2, x, 212 + wave2, 69, "#58f5ff34");
    }
    for (const x of [30, 788]) {
      box(c2, x, 191, 3, 450 + h.extra, brass);
      box(c2, x, 193, 1, 450 + h.extra, cream);
    }
    for (let j = 0; j <= h.extra / 130; j++) {
      const y = 361 + j * 130;
      if (!room.base && j === 0 && !Object.keys(room.tiles).length) {
        disk(c2, 410, y, 42, "#08275299");
        disk(c2, 410, y, 39, w.light + "88");
        disk(c2, 410, y, 37, w.dark);
        disk(c2, 410, y, 31, "#112c50");
        emblem(c2, h.wing, 410, y, 4);
      }
    }
    for (const x of [349, 514]) {
      step(c2, x - 21, 482 + h.extra, 42, 161, ink, 5);
      box(c2, x - 18, 486 + h.extra, 36, 154, x === 349 ? "#8a3652" : "#136a71");
      for (const a2 of [-15, 15]) box(c2, x + a2, 487 + h.extra, 1, 152, brass);
      label(c2, x === 349 ? "\u5165" : "\u51FA", x, 558 + h.extra, 18, cream);
    }
    for (const x of [65, 149, 650, 745]) {
      objectArt(c2, (h.wing + x) % 3, x, 573 + h.extra, t, h.wing);
    }
    for (const x of [105, 695])
      objectArt(c2, 6 + h.wing % 3, x, 565 + h.extra, t, h.wing);
    for (let x = 27; x <= 805; x += 13) box(c2, x, 195, 7, 2, brass);
    if (g2.designer.open)
      for (let j = 0; j < h.lastRow; j++)
        for (let i = 0; i < 29; i++)
          box(c2, 33 + i * 26, 209 + j * 26, 24, 24, "#bef9fa1a");
  }

  // src/deck.ts
  function plate(c2, x, y, w, h, text, hot = false, icon2) {
    step(c2, x, y + 3, w, h, "#05132b", 6);
    step(c2, x, y, w, h, hot ? "#a65725" : "#041938", 5);
    step(c2, x + 2, y + 2, w - 4, h - 5, hot ? "#fff4a6" : "#4992a6", 4);
    step(c2, x + 4, y + 4, w - 8, h - 10, hot ? brass : "#133958", 3);
    box(c2, x + 8, y + 4, w - 16, 2, "#ffffff4a");
    if (icon2) glyph(c2, icon2, x + 25, y + h / 2, 1.9);
    label(
      c2,
      text,
      x + w / 2 + (icon2 ? 13 : 0),
      y + h / 2,
      Math.min(21, (w - (icon2 ? 44 : 15)) / Math.max(1, text.length * 0.9)),
      hot ? ink : cream
    );
  }
  function deck(g2, watch2, c2, px = -1, py = -1) {
    const h = g2.hall, d2 = g2.designer, a2 = g2.growth, s = g2.save, W3 = screenFit.width, L = mapLeft(), w = Math.min(244, L - 24), l = (L - w) / 2, r = W3 - l - w, theme = wings[h.wing];
    let action2;
    function btn(x, y, v, height, name, fn, hot = false, icon2) {
      if (c2) plate(c2, x, y, v, height, name, hot, icon2);
      if (px >= x && px < x + v && py >= y && py < y + height) action2 = fn;
    }
    function text(str, x, y, size = 17, col = cream) {
      if (c2) label(c2, str, x, y, size, col);
    }
    if (c2) {
      for (const x of [l, r]) {
        step(c2, x - 6, 12, w + 12, 695, "#041a38ed", 7);
        box(c2, x + 4, 16, w - 8, 2, theme.light);
      }
      step(c2, L, 7, 821, 43, "#052241dc", 4);
      step(c2, L, 695, 821, 25, "#051a35dc", 3);
    }
    text(
      "\u6211\u7684\u6C34\u65CF\u4E16\u754C",
      l + w / 2,
      51,
      Math.min(24, Math.floor((w - 12) / 6)),
      brass
    );
    text(theme.name, L + 102, 28, 21, theme.light);
    text("\u5C55\u7F38 " + h.size.tanks + " / " + h.limit, L + 301, 28);
    text("\u5728\u5C55 " + h.size.fish + " / " + h.size.space + " \u5C3E", L + 497, 28);
    text("\u91D1\u5E01 " + s.coins, L + 703, 28, 20, brass);
    const left2 = (y, str, fn, hot = false) => btn(l + 3, y, w - 6, 58, str, fn, hot);
    const right = (y, str, fn, hot = false, icon2) => btn(r + 3, y, w - 6, 59, str, fn, hot, icon2);
    if (d2.open) {
      const tag = (k) => {
        const cost = quote(d2.room, d2.category, k);
        return cost ? cost + "\u91D1" : d2.category ? "\u5E93\u5B58" : "\u5DF2\u8D2D";
      };
      text("\u5C55\u5385\u88C5\u4FEE", l + w / 2, 105, 21, theme.light);
      ["\u5730\u677F", "\u7EFF\u690D", "\u5EA7\u6905", "\u706F\u5149", "\u79FB\u52A8\u5730\u56FE"].forEach(
        (name, i) => left2(
          154 + 69 * i,
          name,
          () => {
            d2.category = i;
            d2.choice = 0;
            d2.selected = -1;
            d2.message = "";
          },
          d2.category === i
        )
      );
      left2(531, "\u64A4\u9500", () => d2.action("undo"));
      left2(615, "\u5B8C\u6210\u88C5\u4FEE", () => d2.close(), true);
      text(d2.category === 4 ? "\u62D6\u52A8\u5730\u9762" : "\u9009\u62E9\u6837\u5F0F", r + w / 2, 55, 21, brass);
      if (d2.category === 0) {
        floors.forEach((name, i) => {
          const y = 98 + i * 76;
          right(
            y,
            "\u3000 " + name + " " + tag(i),
            () => d2.choice = i,
            d2.choice === i
          );
          if (c2) paving(c2, r + 16, y + 15, i, h.wing, 0);
        });
        right(591, "\u6574\u5385\u94FA\u8BBE", () => d2.action("fill"), true);
      } else if (d2.category < 4) {
        for (let i = 0; i < 3; i++) {
          const k = 3 * (d2.category - 1) + i, y = 125 + i * 125;
          btn(
            r + 4,
            y,
            w - 8,
            108,
            "",
            () => {
              d2.choice = i;
              d2.selected = -1;
            },
            d2.choice === i
          );
          if (c2) objectArt(c2, k, r + w / 2, y + 66, g2.time, h.wing);
          text(
            furniture[k] + " " + tag(k),
            r + w / 2,
            y + 86,
            16,
            d2.choice === i ? ink : cream
          );
        }
        if (d2.selected >= 0) right(580, "\u6536\u56DE\u5E93\u5B58", () => d2.action("remove"));
      } else text("\u6EDA\u8F6E\u4E5F\u53EF\u6D4F\u89C8", r + w / 2, 125);
      text(
        d2.message || [
          "\u9996\u6B21\u94FA\u8BBE\u8D2D\u4E70\u672C\u5385\u6B3E\u5F0F \xB7 \u4E4B\u540E\u53EF\u514D\u8D39\u94FA\u8BBE",
          "\u70B9\u7A7A\u5730\u8D2D\u4E70\u6216\u590D\u7528 \xB7 \u62D6\u52A8\u514D\u8D39 \xB7 \u6536\u56DE\u672C\u5385\u5E93\u5B58",
          "\u70B9\u7A7A\u5730\u8D2D\u4E70\u6216\u590D\u7528 \xB7 \u62D6\u52A8\u514D\u8D39 \xB7 \u6536\u56DE\u672C\u5385\u5E93\u5B58",
          "\u70B9\u7A7A\u5730\u8D2D\u4E70\u6216\u590D\u7528 \xB7 \u62D6\u52A8\u514D\u8D39 \xB7 \u6536\u56DE\u672C\u5385\u5E93\u5B58",
          "\u4E0A\u4E0B\u62D6\u52A8\u5730\u56FE"
        ][d2.category],
        W3 / 2,
        707,
        16,
        d2.message ? "#ffb193" : cream
      );
    } else if (h.preview) {
      text("\u5E03\u7F6E\u5C55\u7F38", l + w / 2, 160, 21);
      right(
        480,
        h.selected === h.tanks.length ? "\u5EFA\u9020 " + h.cost + " \u91D1" : "\u786E\u8BA4\u79FB\u52A8",
        () => h.place(),
        true
      );
      right(565, "\u53D6\u6D88", () => h.cancel());
      text(
        h.valid ? "\u62D6\u52A8\u5C55\u7F38\u5230\u5408\u9002\u4F4D\u7F6E" : "\u8BF7\u907F\u5F00\u5BB6\u5177\u3001\u5C55\u7F38\u548C\u89C2\u8D4F\u901A\u9053",
        W3 / 2,
        707,
        17,
        h.valid ? cream : "#ff988d"
      );
    } else {
      left2(
        89,
        "Lv." + a2.rank + (a2.due ? a2.cost ? "  \u6269\u5EFA" : "  \u5347\u7EA7\u9886\u5956" : "  \u6210\u957F \u203A"),
        () => a2.open = true,
        a2.due && !a2.shortage
      );
      if (c2) {
        box(c2, l + 12, 158, w - 24, 7, ink);
        box(c2, l + 12, 158, (w - 24) * a2.progress, 7, theme.light);
      }
      text(
        a2.rank === maxRank ? "\u5DF2\u6EE1\u7EA7" : a2.due ? a2.shortage ? "\u8FD8\u5DEE " + a2.shortage + " \u91D1" : "\u53EF\u5347\u7EA7 \xB7 " + a2.xp + " XP" : a2.xp + " / " + threshold(a2.rank + 1) + " XP",
        l + w / 2,
        187,
        16
      );
      wings.forEach((item, i) => {
        const y = 214 + 57 * i;
        if (i < a2.count) {
          btn(
            l + 3,
            y,
            w - 6,
            50,
            "\u3000" + item.name,
            () => a2.select(i),
            i === h.wing
          );
        } else {
          if (c2) {
            step(c2, l + 4, y, w - 8, 50, "#0c2741", 4);
            emblem(c2, i, l + 24, y + 26, 2);
          }
          text(item.name, l + w / 2 + 13, y + 18, 16, "#bdd6ea");
          text("Lv." + item.at + " \u5F00\u653E", l + w / 2 + 13, y + 36, 13, "#88a9bf");
        }
        if (c2 && i < a2.count) emblem(c2, i, l + 25, y + 26, 2.6);
      });
      btn(
        l + 3,
        560,
        w - 6,
        58,
        g2.returns.signed ? "\u8425\u4E1A\u62A5\u544A" : "\u6BCF\u65E5\u7B7E\u5230",
        () => g2.returns.show(),
        !g2.returns.signed,
        "ticket"
      );
      const n = g2.journal.available;
      btn(
        l + 3,
        629,
        w - 6,
        61,
        n ? "\u4EFB\u52A1\u6210\u5C31 \xB7 " + n : "\u4EFB\u52A1\u4E0E\u6210\u5C31",
        () => g2.journal.show(),
        n > 0,
        "coin"
      );
      right(
        36,
        "\u4EBA\u6C14 " + h.rep.value,
        () => h.reportOpen = true,
        false,
        "whale"
      );
      right(
        105,
        "\u7968\u4EF7 " + h.price + " \u91D1",
        () => h.reportOpen = true,
        false,
        "ticket"
      );
      right(
        192,
        h.camera.overview ? "\u8FD4\u56DE\u5C55\u5385" : "\u5168\u666F\u5730\u56FE",
        () => h.camera.overview = !h.camera.overview
      );
      right(260, "\u81EA\u7531\u88C5\u4FEE", () => d2.enter());
      right(
        328,
        h.local.length >= h.limit ? "\u672C\u5385\u5DF2\u6EE1" : "\u5EFA\u7F38 " + h.cost + "\u91D1",
        () => h.build(),
        false,
        "build"
      );
      right(
        415,
        "\u6682\u517B\u7BB1 " + s.stock.reduce((n2, _, k) => n2 + g2.exhibits.reserve(k), 0),
        () => {
          let i = s.tanks.findIndex(
            (t, j) => (t.wing ?? 0) === h.wing && s.exhibits[j].residents.length < h.capacity(j)
          );
          if (i < 0) i = s.tanks.findIndex((t) => (t.wing ?? 0) === h.wing);
          watch2(i);
          g2.exhibits.tab = "fish";
          const first = s.stock.findIndex((_, k) => g2.exhibits.reserve(k) > 0);
          g2.exhibits.page = Math.max(0, Math.floor(first / 6));
        }
      );
      right(
        483,
        g2.nursery.brood ? g2.nursery.ready ? "\u9886\u53D6\u65B0\u751F" : g2.nursery.brood.elapsed >= intro && g2.nursery.time < revealEnd ? "\u5F85\u63ED\u6653" : "\u7E41\u80B2\u4E2D" : "\u7E41\u80B2\u5BA4",
        () => {
          g2.nursery.open = true;
          g2.nursery.advance(0);
        },
        false,
        "egg"
      );
      right(
        551,
        "\u56FE\u9274 " + speciesCount(discovered(s)) + "/" + total,
        () => g2.atlas.page = "book",
        false,
        "book"
      );
      right(626, "\u51FA\u6D77\u9493\u9C7C", () => g2.goFishing(), true, "boat");
      text(
        h.camera.overview ? "\u70B9\u9009\u5730\u56FE\u5B9A\u4F4D" : h.extra ? "\u4E0A\u4E0B\u6ED1\u52A8\u5730\u677F\u6D4F\u89C8 \xB7 \u70B9\u51FB\u89C2\u8D4F \xB7 \u62D6\u52A8\u79FB\u7F38" : "\u552E\u7968 " + s.tickets + "  \xB7  \u62CD\u7167 " + s.photos + "    \uFF5C    \u70B9\u9C7C\u7F38\u89C2\u8D4F \xB7 \u62D6\u52A8\u79FB\u7F38",
        W3 / 2,
        707,
        16
      );
    }
    if (action2) {
      action2();
      return true;
    }
    return false;
  }

  // src/life/motion.ts
  var { sin, cos, max } = Math;
  var strokes = additions.map((a2, i) => ({
    rate: a2.rate,
    flex: i === 10 || i === 11 ? 1.65 : i === 5 || i === 8 ? 0.32 : 0.83,
    sweep: 0.7 + a2.lift * 0.38,
    finRate: a2.rate * (i < 12 ? 1.28 : 1.72),
    fan: 1,
    turn: 5 + a2.speed * 0.084,
    coast: a2.coast,
    cycle: 1.1 + a2.rate * 0.2,
    lift: a2.lift
  }));
  function current(f, id, dx, dy, sea5) {
    const t = f.clock, w = f.beat, a2 = additions[id - 12], floor3 = sea5 ? 563 : 325;
    const pulse2 = max(0, cos(w)) ** 3;
    if (bottomDweller(id)) {
      const bed2 = floor3 - f.bed * 11;
      if (fixedShell(id)) return { dx: 0, dy: (bed2 - f.y) * 5 };
      const step4 = 0.07 + 0.93 * (0.5 + 0.5 * sin(t * a2.rate * 0.34)) ** 2;
      const hop = id === 42 ? max(0, sin(w)) ** 3 * 19 : id === 40 ? pulse2 * 8 : id === 29 ? pulse2 * 14 : 0;
      dx = f.feeding ? Math.max(-44, Math.min(44, dx)) : f.dir * a2.speed * (id === 42 ? pulse2 * 4 : id === 45 || id === 47 ? step4 + 0.42 : step4 * 1.6);
      dy = (bed2 - hop - f.y) * 6;
    } else if (!f.feeding) {
      if (!sea5) dy += (147 + (a2.lane - 150) * 0.38 - f.y) * 0.41;
      if (id >= 33 && id <= 35) {
        dx = dx * 0.55 + 7 * sin(0.65 * t);
        dy = dy * 0.36 + 10 - 54 * pulse2 + (sea5 ? a2.lane - f.y : 223 - f.y) * 0.48;
      } else if (id === 36 || id === 37) {
        dx *= 0.48 + 2.2 * pulse2;
        dy += sin(w * 0.5) * 19;
      } else if (id === 26 || id === 27) {
        dx *= 0.74;
        dy += 18 * cos(1.9 * t);
      } else if (id === 24 || id === 32) {
        dx *= 0.76 + 0.62 * pulse2;
        dy += 17 * sin(w - 0.45);
      } else if (id === 30 || id === 28) {
        dx *= 0.55 + 2 * pulse2;
        dy -= 22 * pulse2;
      } else if (id === 22 || id === 23) {
        dy += 17 * sin(w);
      } else if (id === 15 || id === 12) {
        dy += 22 * cos(t * 2.3);
      } else if (id === 46) {
        dy += (sea5 ? 182 - f.y : 164 - f.y) * 1.4;
        dx *= 0.66;
      }
    }
    return { dx, dy };
  }

  // src/swim.ts
  var { sin: sin2, cos: cos2, abs, exp, hypot } = Math;
  function gait(rate, flex, sweep, finRate, fan, turn, coast2, cycle, lift) {
    return { rate, flex, sweep, finRate, fan, turn, coast: coast2, cycle, lift };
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
    gait(8.5, 0.78, 0.94, 10.6, 1.13, 10.4, 0.39, 3.6, 1.04),
    ...strokes
  ];
  var gaitFor = (k) => gaits[baseId(k)];
  function drive(f) {
    const g2 = gaitFor(f.k);
    const wave2 = 0.5 + 0.5 * sin2(f.clock * g2.cycle);
    return 1 - g2.coast * (1 - wave2 * wave2);
  }
  function pose(f, dt) {
    const g2 = gaitFor(f.k), speed = hypot(f.vx, f.vy);
    const follow = (v, target2, rate2) => v + (target2 - v) * (1 - exp(-dt * rate2));
    const rate = g2.turn * (f.feeding ? 1.32 : 1) / Math.sqrt(f.size);
    const goal = f.trapped ? f.dir : Math.tanh(f.vx / (f.feeding ? 15 : baseId(f.k) >= 12 ? 1.95 : 10));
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
      return s * s * (curve + 1.86 * g2.flex * push * sin2(w - 2.25 * s));
    }
    return { offset, push, bend, g: g2 };
  }

  // src/life/lustre.ts
  var { sin: sin3, cos: cos3, abs: abs2 } = Math;
  var colors = [
    "#ff648f",
    "#ffbc58",
    "#fbff97",
    "#42ffd0",
    "#52cdff",
    "#8971ff",
    "#ee74ff"
  ];
  var metals = ["#ffbc47", "#62deff", "#ff9269", "#7df3ce"];
  function buffer() {
    const a2 = document.createElement("canvas");
    a2.width = 192;
    a2.height = 160;
    return a2.getContext("2d");
  }
  var mask;
  var tint;
  function star(c2, x, y, r, col) {
    if (r < 0.38) return;
    halo(c2, x, y, r * 2.7, col + "74");
    c2.fillStyle = col;
    c2.fillRect(x - 0.38, y - r, 0.76, 2 * r);
    c2.fillRect(x - r * 0.78, y - 0.38, r * 1.56, 0.76);
    c2.fillStyle = "#ffffed";
    c2.fillRect(x - 0.57, y - 0.57, 1.14, 1.14);
  }
  function film(c2, t, id, prism, bank) {
    const h = t * 0.86 + id * 0.48, dx = sin3(h) * 7;
    tint ??= buffer();
    tint.save();
    tint.translate(96, 80);
    tint.scale(2, 2);
    const dy = 9 + 5 * sin3(h * 0.83);
    const field2 = prism ? tint.createLinearGradient(-75 + dx, -27 - dy, 75 + dx, 2 * dy + 9) : tint.createLinearGradient(-25 + dx, -9, 25 + dx, dy);
    if (prism) {
      const phase = t * 0.23 % 1;
      for (let i = -21; i <= 21; i++) {
        const u = (1 + i / 7 + phase) / 3;
        if (u >= 0 && u <= 1) field2.addColorStop(u, colors[(i + 21) % 7]);
      }
    } else {
      const metal = metals[id % 4];
      ["#563998", metal, "#fff6c5", metal, "#8562bf", "#feebaf", metal].forEach(
        (col, j) => field2.addColorStop(j / 6, col)
      );
    }
    tint.fillStyle = field2;
    tint.fillRect(-48, -40, 96, 80);
    tint.globalCompositeOperation = "luminosity";
    tint.drawImage(c2.canvas, -48, -40, 96, 80);
    tint.restore();
    c2.globalCompositeOperation = "source-atop";
    c2.globalAlpha = prism ? 0.91 : 0.82;
    c2.drawImage(tint.canvas, -48, -40, 96, 80);
    c2.globalAlpha = 1;
    const pos = sin3(h * 1.48) * 29 + bank * 4;
    const gleam = c2.createLinearGradient(pos - 9, -4, pos + 9, 4);
    const stops = [
      [0, "#ffe3a300"],
      [0.27, "#fff4c42e"],
      [0.42, "#fff4c483"],
      [0.48, "#ffffefce"],
      [0.53, "#fffff580"],
      [0.66, "#a4faff00"],
      [0.76, "#b6fcff7e"],
      [0.82, "#adfaff00"],
      [1, "#ffffff00"]
    ];
    for (const [u, col] of stops) gleam.addColorStop(u, col);
    c2.fillStyle = gleam;
    c2.globalAlpha = prism ? 0.56 : 0.86;
    c2.fillRect(-48, -40, 96, 80);
    for (let j = 0; j < (prism ? 3 : 1); j++) {
      c2.fillStyle = prism ? ["#95ffff", "#fff8e2", "#ffb9f5"][j] : "#fff4c0";
      for (let x = -29; x < 29; x++) {
        c2.globalAlpha = 0.14 + 0.28 * (0.5 + 0.5 * cos3(x * 0.32 - h * 4 + j));
        const y = -5 + j * 5 + sin3(x * 0.19 - h * 2 + j * 0.75) * 2 + bank * x * 0.08;
        c2.fillRect(x, y, 1, 0.78);
      }
    }
    c2.globalAlpha = 1;
  }
  function lustre(c2, f, x, y, scale, paint) {
    const k = f.k, id = baseId(k), prism = morphOf(k) === 3, t = f.clock, s = f.size * scale;
    if (s <= 0) return;
    mask ??= buffer();
    mask.clearRect(0, 0, 192, 160);
    mask.save();
    mask.setTransform(2, 0, 0, 2, 96, 80);
    const size = f.size;
    try {
      f.k = id;
      f.size = 1;
      paint(mask, f, 0, 0, 1);
    } finally {
      f.k = k;
      f.size = size;
    }
    film(mask, t, id, prism, f.turn);
    mask.restore();
    c2.save();
    c2.translate(x, y);
    c2.scale(s, s);
    c2.imageSmoothingEnabled = false;
    if (s > 1) halo(c2, 0, 0, 29, prism ? "#87aaff54" : "#ffe69938");
    if (prism && s > 1) {
      const fixed = bottomDweller(id), jelly3 = id >= 33 && id <= 35;
      for (let j = 0; j < 13; j++) {
        const age = (t * 0.68 + j * 0.383) % 1, phase = j * 17.41;
        const u = fixed || jelly3 ? sin3(phase) * 15 + 3 * sin3(age * 4) : -(13 + age * 23) * f.trunk;
        const v = fixed ? -age * 19 : jelly3 ? 7 + age * 15 : sin3(phase) * 4 + 3 * sin3(age * 5 - f.beat * 0.52) - age * 4;
        const r = sin3(age * Math.PI);
        c2.fillStyle = colors[j % 7] + "bf";
        c2.fillRect(u, v, r * 1.3, r * 1.3);
        if (j % 4 === 0) star(c2, u, v, r * 1.6, colors[j % 7]);
      }
    }
    c2.drawImage(mask.canvas, -48, -40, 96, 80);
    for (let j = 0; j < (s > 1 ? 7 : 2); j++) {
      const a2 = t * (1.9 + j * 0.09) + j * 13.71 + id;
      const r = Math.max(0, sin3(a2)) ** 5;
      const u = sin3(j * 3.84 + id) * (10 + 9 * abs2(f.trunk));
      star(
        c2,
        u,
        cos3(j * 4.53 + id) * 10 - 2 * r,
        r * (j % 2 ? 2.7 : 1.85),
        prism ? colors[j % 7] : "#ffed9b"
      );
    }
    c2.restore();
  }

  // src/life/brush.ts
  var { sin: sin4, cos: cos4, PI } = Math;
  var morphs2 = [
    "065375 61efdd fff4c9 e9ffff",
    "25152e fcbc31 64351c ffffaa",
    "331b77 3181f6 56ffff ffffff",
    "ad4258 ffb279 fffff3 fff1b0",
    "9b265c f469a1 ffd063 fff8de",
    "783979 ff74a8 79e7fd ffeabe",
    "92254e fa674e ffe3af fffff5",
    "8b361e fda733 ffe263 fffacb",
    "723275 ec88ae ffe4ba fffbe7",
    "855565 f6d8b5 a65c6e ffffff",
    "b5395e ff8594 ffe9bf ffffea",
    "004c6e 01c18c f4b443 c4fff1",
    "5669a0 b3daff 89fff8 ffffff",
    "8f1452 ff536c fdbf57 fffcd4",
    "9b2043 ff6261 b1306c ffc8ae",
    "871526 ef472f ffad3b fff296",
    "172563 4b93e7 203667 a3fff5",
    "682eb0 982da8 ffd837 fffda2",
    "342ba4 664bee 81ffda fffade",
    "0c1e40 3e6286 152348 77f6dc",
    "9d4527 df9155 856739 fff3ac",
    "982768 db4e97 ff9e65 ffe0be",
    "81388e ff9fda f95376 fffffd",
    "a7571d ff9731 c2ed58 fffdd5",
    "077083 29e5c5 f1ff92 fffff0",
    "a73832 ff625b 42e3ec ffff75",
    "1c3379 5fa6ff 72ffff eaffff",
    "7e2d61 fc4289 ffc61a fff09b",
    "8b2443 e5416a ff924e ffe691",
    "4a2e82 9b76ff 3a78c6 f7d8ff",
    "92225a f4447e ff89c3 ffe0c6",
    "115275 39fbd7 334dea e4fff4",
    "1b183e 384e71 67d8c6 aedafa",
    "381687 7658ff 46bdff f8f5ff",
    "852734 ff7138 ffcb41 ffffaa",
    "9b496f ffb3cd 812759 fffffe"
  ].map((s) => s.split(" ").map((v) => "#" + v));
  var ink2 = "#081a3a";
  var shine = "#fffef0";
  function brush(c2, f, id, rare2) {
    const [d2, b3, a2, h] = rare2 ? morphs2[id - 12] : additions[id - 12].colors;
    const w = f.beat, l = f.finBeat, t = f.clock;
    function fill(color, border) {
      c2.fillStyle = color;
      c2.fill();
      if (border) {
        c2.lineWidth = border;
        c2.strokeStyle = ink2;
        c2.stroke();
      }
    }
    function oval(x, y, rx, ry, color, ang = 0, border = 0) {
      c2.beginPath();
      c2.ellipse(x, y, Math.abs(rx), Math.abs(ry), ang, 0, 2 * PI);
      fill(color, border);
    }
    function path3(p) {
      c2.beginPath();
      for (let i = 0; i < p.length; i += 2) c2.lineTo(p[i], p[i + 1]);
    }
    function poly3(color, p, border = 0.85) {
      path3(p);
      c2.closePath();
      fill(color, border);
    }
    function line5(color, width, ...p) {
      path3(p);
      c2.strokeStyle = color;
      c2.lineWidth = width;
      c2.stroke();
    }
    function dot2(x, y, r, color) {
      oval(x, y, r, r, color);
    }
    function grad(y, end, x = b3, top2 = h, low = d2) {
      const g2 = c2.createLinearGradient(0, y, 0, end);
      g2.addColorStop(0, top2);
      g2.addColorStop(0.38, x);
      g2.addColorStop(1, low);
      return g2;
    }
    function eye(x, y, r = 2) {
      dot2(x, y, r + 0.6, ink2);
      dot2(x, y, r, h);
      dot2(x + 0.16 * r, y, 0.78 * r, ink2);
      dot2(x - 0.16 * r, y - 0.35 * r, 0.29 * r, shine);
    }
    function fin(x, y, u, v, width, col = a2, shear = 0) {
      const len = Math.hypot(u, v) || 1, m = -v / len * width, n = u / len * width;
      poly3(
        col + "dc",
        [
          x,
          y,
          x + 0.46 * u + m * 0.6,
          y + 0.46 * v + n * 0.6,
          x + u + m,
          y + v + n,
          x + u * 1.14 + shear,
          y + v * 1.14,
          x + u - m,
          y + v - n,
          x + 0.4 * u - m * 0.6,
          y + 0.4 * v - n * 0.6
        ],
        0.68
      );
      for (let i = -2; i <= 2; i++)
        line5(
          i === 2 ? h : d2 + "a0",
          0.48,
          x,
          y,
          x + u + m * i / 2,
          y + v + n * i / 2
        );
    }
    return {
      c: c2,
      f,
      id,
      d: d2,
      b: b3,
      a: a2,
      h,
      w,
      l,
      t,
      oval,
      poly: poly3,
      line: line5,
      dot: dot2,
      grad,
      eye,
      fin
    };
  }

  // src/life/reefFish.ts
  var { sin: sin5, cos: cos5, abs: abs3, PI: PI2 } = Math;
  var forms = [
    [17, 13, 8, 11, 2],
    [13, 12, 10, 10, 6],
    [16, 13, 12, 9, 1],
    [14, 12, 11, 7, 0],
    [19, 15, 6, 11, 6],
    [15, 11, 10, 6, -1],
    [17, 13, 8, 12, 4],
    [22, 18, 5, 12, 8],
    [12, 9, 13, 3, 0],
    [23, 16, 6, 11, 5]
  ];
  function reefFish(p) {
    const { id, f, c: c2, d: d2, b: b3, a: a2, h, w, l, oval, poly: poly3, line: line5, dot: dot2, grad, eye, fin } = p;
    const [nose, root, H3, F, fork] = forms[id - 12];
    const phi = sin5(w - 2.7), drift = f.turn * 4;
    const ry = 2.2 * phi + drift + f.coil * 3, ty = ry + sin5(w - 3.6) * 3 + f.turn * 3;
    const length = id === 18 ? 18 : id === 19 ? 11 : 9;
    const tip = -root - length * (1 - 0.5 * abs3(f.turn)) + 2 * phi * phi;
    const wave2 = (x) => Math.pow(Math.max(0, -x / root), 2) * ry;
    if (id !== 20) {
      const tail = [-root + 3, ry - 2];
      for (let i = -8; i <= 8; i++) {
        const v = i / 8;
        tail.push(
          tip + fork * (1 - abs3(v)) + (id === 21 ? v * 4 : 0) + 0.85 * sin5(v * 3 + w),
          ty + F * v * (1 + 0.1 * cos5(w))
        );
      }
      tail.push(-root + 3, ry + 2);
      poly3(grad(ty - F, ty + F, id === 14 ? b3 : a2), tail);
      for (let j = 2; j < 36; j += 4)
        line5(j % 8 === 2 ? h : d2, 0.58, -root, ry, tail[j], tail[j + 1]);
      if (id === 12 || id === 16)
        for (let i = -2; i < 3; i++) dot2(tip + 3, ty + i * 3, 1.1, b3);
    }
    if (id === 20) {
      for (const sign of [-1, 1])
        fin(-5, sign * 7, -4 + sin5(l) * 4, sign * 15, 4, a2);
      for (let j = -3; j <= 3; j++)
        oval(-10 + abs3(j), j * 2.5, 2.3, 2.1, a2, 0, 0.65);
    } else if (id === 21 || id === 19) {
      poly3(grad(-16, -2), [
        -10,
        -3,
        -4,
        -9,
        -4,
        id === 21 ? -15 : -11,
        6,
        -4,
        13,
        -3
      ]);
      poly3(b3, [-15, ry, -15, -7 + ry, -8, ry]);
      if (id === 19) poly3(b3, [8, -3, 36, -3.4, 15, 0.3]);
    } else if (id === 17) {
      fin(-7, -6, -3 + sin5(l), -6, 2, h);
      fin(-8, 6, -3 + cos5(l), 5, 2, h);
    } else {
      const high = id === 13 ? 13 : id === 12 ? 9 : 5;
      const crest4 = [
        -root,
        ry - 1,
        -root - 2 + sin5(l),
        -H3 - 0.5,
        -6,
        -H3 - high * 0.54,
        1,
        -H3 - high,
        6,
        -H3 * 0.73,
        9,
        -H3 * 0.42
      ];
      if (id === 13)
        crest4.splice(
          4,
          2,
          -8,
          -H3 - 3,
          -15 + 3 * sin5(l * 0.6),
          -H3 - high,
          0,
          -H3 - 4
        );
      poly3(grad(-H3 - high, -2, id === 14 ? b3 : a2), crest4);
      for (let i = -9; i <= 2; i += 2)
        line5(h, 0.6, i, -H3 * 0.54, i - 2, -H3 - high * 0.55 - i * 0.22);
      fin(-4, H3 * 0.59, -8, H3 * 0.5, 3, id === 14 ? b3 : a2);
    }
    if (id === 18 || id === 13)
      for (const sign of [-1, 1]) {
        const trail = [];
        for (let j = 0; j <= 20; j++)
          trail.push(
            4 - j * 1.62,
            H3 * 0.72 + sign * j * 0.45 + 2.6 * sin5(w - j * 0.25)
          );
        line5(a2, 1.8, ...trail);
        line5(h, 0.68, ...trail);
      }
    const points = [];
    for (let i = 0; i < 48; i++) {
      const u = i * PI2 / 24, x = (nose + root) / 2 * cos5(u) + (nose - root) / 2;
      const box4 = id === 17 || id === 14, slim = id === 21 || id === 19;
      const v = sin5(u);
      const y = Math.sign(v) * abs3(v) ** (box4 ? 0.48 : 0.95) * H3 * (0.86 + 0.22 * Math.tanh((x + 5) / 6)) * (slim ? 0.85 : 1);
      points.push(x, y + wave2(x));
    }
    poly3(grad(-H3, H3), points, 1.2);
    c2.save();
    c2.clip();
    for (let j = -4; j <= 4; j++)
      for (let i = -6; i <= 6; i++)
        if ((i + j) % 2 === 0)
          line5(
            shine + "47",
            0.54,
            i * 2.3,
            j * 2,
            i * 2.3 - 0.8,
            j * 2 + 0.7,
            i * 2.3,
            j * 2 + 1.5
          );
    switch (id) {
      case 12:
        for (let j = -2; j <= 2; j++) {
          let points2 = [];
          for (let i = -15; i < 13; i++)
            points2.push(i, j * 4 + 2 * sin5(i * 0.51 + j));
          line5(d2, 3.6, ...points2);
          line5(a2, 1.9, ...points2);
        }
        for (const x of [-6, 2, 11]) {
          dot2(x, -3, 2.3, d2);
          dot2(x, -3, 1.3, h);
        }
        break;
      case 13:
        for (const x of [-9, 1, 9]) {
          line5(a2, 4, x - 3, -13, x + 1, 10);
          for (let j = -2; j <= 2; j++) dot2(x + j * 0.55 - 1, j * 3, 0.76, h);
        }
        break;
      case 14:
        for (let j = -5; j <= 5; j++)
          line5(
            a2,
            1.43,
            -17,
            j * 2.45 + 3,
            -6,
            j * 2.45 + 1,
            4,
            j * 2.35 - 1,
            12,
            j * 2.3 - 2
          );
        line5(h, 7, 6, -11, 11, 5);
        line5(d2, 5, 6, -11, 11, 5);
        break;
      case 15:
        poly3(a2, [0, -14, 15, -13, 18, 2, 8, 0], 0);
        line5(h, 2, 3, -12, 11, 3);
        dot2(-7, 5, 2.6, ink2);
        dot2(-7, 5, 1.4, h);
        break;
      case 16:
        for (let j = -3; j <= 3; j++)
          line5(a2, 1, -20, 2 * j, 7, j * 1.6, 12, j * 0.5, 20, 2 * j);
        oval(-10, 0, 3, 5, h);
        break;
      case 17:
        for (let i = -2; i <= 2; i++)
          for (let j = -2; j <= 2; j++)
            dot2(i * 5 + j % 2 * 2.3, j * 4, 1.14, a2);
        break;
      case 18:
        for (let j = 0; j < 7; j++)
          oval(-11 + j * 3.5, 3 * sin5(j * 4), 2 + cos5(j), 3.1, j % 2 ? h : a2, j);
        break;
      case 19:
      case 21:
        poly3(h, [-20, 0, 23, 0.5, 25, 9, -22, 8], 0);
        for (let j = -4; j <= 4; j++) {
          if (id === 21) {
            dot2(j * 4, -2.5, 1.22, a2);
            dot2(j * 4 - 1, 0, 0.68, a2);
          } else line5(a2, 0.81, j * 4, -6, j * 4 - 1, -1);
        }
        break;
      case 20:
        for (let j = 0; j < 38; j++)
          dot2(
            10 * cos5(j * 4) * sin5(j),
            10 * sin5(j * 3),
            0.38 + j % 3 * 0.34,
            h + "9e"
          );
    }
    line5(shine + "8c", 1, -12, -H3 * 0.55, 0, -H3 * 0.78, 10, -H3 * 0.59);
    c2.restore();
    if (id === 15) poly3(b3, [10, -2, 22, 2, 22, 4, 10, 3]);
    const ex = nose - (id === 20 ? 3 : 5);
    if (id !== 17) line5(d2, 0.83, ex - 3, -H3 * 0.5, ex - 4, 0, ex - 2, H3 * 0.54);
    const fan = sin5(l) * 2;
    fin(
      ex - 3,
      1,
      -6 - 0.25 * H3 + fan,
      3.7 + cos5(l) * 2,
      id === 21 ? 1.7 : 3.3,
      id === 13 ? h : id === 17 ? h : b3
    );
    if (id === 21) for (let j = 0; j < 4; j++) line5(d2, 0.6, 10 + j, -2, 9 + j, 1);
    eye(ex, -H3 * 0.26, id === 21 || id === 19 ? 1.55 : 2.1);
    const lip = id === 15 ? 22 : nose;
    line5(ink2, 0.82, lip - 2, 1, lip, 1.5 + f.chomp);
    if (id === 18) line5(a2, 0.65, lip, 2, lip + 3, 5, lip - 3, 7 + 2 * cos5(l));
  }
  function ribbon(p) {
    const { id, f, d: d2, b: b3, a: a2, h, w, l, poly: poly3, line: line5, eye, dot: dot2, grad } = p;
    const silver = id === 22;
    const y = (i) => sin5(w - i * 0.18) * (1 + i * 0.155) + f.turn * i * 0.11;
    const left2 = [], right = [], crest4 = [], stripe = [];
    for (let i = 0; i <= 42; i++) {
      const x = 19 - i * 1.17, Y3 = y(i), r = (silver ? 3.6 : 5.2) * (1 - i / 51);
      left2.push(x, Y3 - r);
      right.unshift(x, Y3 + r);
      crest4.push(x, Y3 - r - (silver ? 2 : 1) - 0.6 * sin5(i * 0.6 - w));
      stripe.push(x, Y3 - r * 0.2);
    }
    poly3(a2, [...crest4, ...right], 0.6);
    poly3(b3, [...left2, ...right], 0.86);
    line5(d2, 1.45, ...stripe);
    line5(h, 0.6, ...left2);
    for (let j = 3; j < 42; j++) {
      const x = 19 - j * 1.17, Y3 = y(j), taper = 1 - j / 51;
      if (silver) {
        line5(h, 0.66, x, Y3 + taper * 2, x - 0.7, Y3 - taper * 2);
        if (j % 5 === 0) dot2(x, Y3, 0.77, d2);
      } else {
        const u = 1.3 * sin5(j * 1.7) * taper;
        dot2(x, Y3 + u, 2 * taper, j % 3 ? h : a2);
        dot2(x + 0.5, Y3 - u + 2 * taper, taper, d2);
        dot2(x + 0.6, Y3 - 3 * taper, taper, h);
      }
    }
    const cy = y(0);
    p.oval(17, cy, 7, 5, grad(-5, 6), 0, 0.9);
    if (silver)
      for (let j = 0; j < 3; j++)
        line5(
          a2,
          1.2,
          15 + j * 2,
          cy - 4,
          11 + j * 3,
          -13,
          -4 + j * 3,
          -13 + sin5(l + j) * 2
        );
    else for (let j = 0; j < 6; j++) dot2(12 + j, cy - 3 + cos5(j), 0.65, h);
    poly3(ink2, [18, cy + 1, 24, cy, 24, cy + 2 + sin5(l)], 0);
    eye(19, cy - 1.6, 1.65);
  }

  // src/life/drifters.ts
  var { sin: sin6, cos: cos6, PI: PI3, abs: abs4 } = Math;
  function ray(p) {
    const { id, b: b3, a: a2, d: d2, h, w, line: line5, eye, dot: dot2, poly: poly3, grad, oval } = p;
    const manta = id === 24;
    const tail = [];
    for (let i = 0; i < 25; i++) tail.push(-6 - i, 2 + 3 * sin6(w - i * 0.19));
    line5(d2, 1.8, ...tail);
    line5(h, 0.52, ...tail);
    for (const side of [-1, 1]) {
      const wing = [13, 0];
      for (let j = 0; j <= 18; j++) {
        const u = j / 18, angle = u * 2 * PI3;
        const length = manta ? 1 - abs4(u * 2 - 1) : sin6(PI3 * u);
        const x = 13 - 25 * u - length * (manta ? 10 : 3);
        const y = side * length * ((manta ? 13 : 12) + 5 * sin6(w - length * 1.6 + angle * 0.2));
        wing.push(x, y);
      }
      poly3(grad(-15, 15, b3, manta ? b3 : a2, d2), wing);
      for (let j = 1; j < 9; j++) {
        const x = 10 - j * 2.2;
        dot2(x - 4, side * (5 + 3 * sin6(j * 0.37)), j % 2 ? 0.7 : 1.2, h);
        line5(a2 + "85", 0.62, x, side * 2, x - 3, side * (5 + 3 * sin6(j * 0.35)));
      }
    }
    oval(1, 0, 14, 5.4, grad(-6, 6), 0, 0.6);
    for (const side of [-1, 1]) {
      if (manta) {
        line5(b3, 2.7, 12, side * 2, 18, side * 4, 18, side * 2);
        line5(h, 0.74, 12, side * 2, 18, side * 4);
        line5(a2, 1, -9, side * 3, -1, side * 2, 4, side * 3);
        for (let j = 0; j < 7; j++)
          dot2(-7 + j * 1.3, side * (4 + sin6(j)), 0.52, h);
      } else
        for (let j = 0; j < 7; j++)
          dot2(-10 + 3 * j, side * 2.3, 1 + sin6(w + j) * 0.43, a2);
      eye(10, side * 3.3, 1.3);
    }
  }
  function horse(p) {
    const { id, d: d2, b: b3, a: a2, h, w, l, t, fin, line: line5, dot: dot2, oval, grad, eye } = p;
    const leaf2 = id === 27;
    const chain = [];
    for (let i = 0; i < 38; i++) {
      const q = i * 0.21 + 0.8;
      const x = leaf2 ? -5 - i * 0.55 + 4 * sin6(q * 0.6 + t) : -3 + (8 - i * 0.18) * cos6(q + 2.8);
      const y = leaf2 ? 8 + i * 0.19 + sin6(q * 0.7 + t) * 4 : 12 + (8 - i * 0.18) * sin6(q + 2.8);
      chain.push(x, y);
      if (leaf2 && i % 8 === 0) fin(x, y, -6, 5 * sin6(i) + sin6(w), 2.4, b3);
    }
    line5(d2, 3.1, ...chain);
    line5(b3, 1.8, ...chain);
    for (let i = 0; i < chain.length; i += 6)
      dot2(chain[i], chain[i + 1], 0.74, h);
    line5(d2, 5, 2, -12, -4, -7, -3, 3, chain[0], chain[1]);
    line5(b3, 3, 2, -12, -4, -7, -3, 3, chain[0], chain[1]);
    fin(-4, -2, -6 + sin6(l) * 2, 1, 4, leaf2 ? b3 : h);
    oval(-1, 2, 5.3, 8.7, grad(-6, 10), -0.3, 0.85);
    for (let j = -4; j <= 4; j++) {
      line5(h, 0.65, -3, j * 1.6 + 1, 1, j * 1.6 + 1, 3, j * 1.6);
      dot2(-4, j * 1.9, 1, a2);
      if (leaf2 && j % 2 === 0)
        fin(-3, j * 2, -7 + cos6(j), -4 + sin6(t + j) * 3, 2.5, b3);
    }
    for (let j = 0; j < 4; j++)
      fin(1 + j, -13, -5 + j, -4 - j % 2 * 3, 1.2, leaf2 ? b3 : a2);
    oval(3, -11, 6, 5, grad(-16, -5), 0, 1);
    line5(d2, 4, 6, -10, 15, -7);
    line5(b3, 2.3, 6, -10, 15, -7);
    dot2(15, -7, 1.3, a2);
    eye(5, -12, 2.1);
  }
  function spiral(p, x, y, r) {
    const { b: b3, a: a2, d: d2, h, grad, line: line5, oval } = p;
    oval(x, y, r, r, grad(y - r, y + r), 0, 1);
    const curl = [];
    for (let i = 0; i <= 64; i++) {
      const q = i * PI3 / 16, k = r * (0.06 + i * i / 4300);
      curl.push(x + k * cos6(q), y + k * sin6(q));
      if (i > 36 && i % 2 === 0)
        line5(
          i % 4 ? d2 : a2,
          1.6,
          x + k * cos6(q),
          y + k * sin6(q),
          x + r * cos6(q + 0.19),
          y + r * sin6(q + 0.19)
        );
    }
    line5(d2, 1.65, ...curl);
    line5(h, 0.76, ...curl);
    line5(
      h,
      1.3,
      x - r * 0.7,
      y - r * 0.53,
      x - r * 0.4,
      y - r * 0.78,
      x,
      y - r * 0.84
    );
  }
  function cephalopod(p) {
    const { id, b: b3, d: d2, a: a2, h, w, l, oval, grad, line: line5, eye, dot: dot2, poly: poly3, fin } = p;
    const oct = id === 29, naut = id === 31, squid = id === 30;
    const R = 1 + 0.08 * sin6(w);
    if (naut) spiral(p, -4, -3, 13);
    else if (oct) {
      oval(-2, -5, 10 * R, 10 / R, grad(-16, 5), 0, 1);
      for (let i = 0; i < 7; i++) {
        dot2(-3 + 6 * cos6(i * 2.4), -6 + 5 * sin6(i * 2.4), 1.95, a2);
        dot2(-3 + 6 * cos6(i * 2.4), -6 + 5 * sin6(i * 2.4), 0.95, d2);
      }
    } else {
      if (squid)
        for (const v of [-1, 1]) fin(8, 0, 5, v * (7 + 2 * sin6(l)), 5, b3);
      else
        for (const v of [-1, 1])
          for (let i = 0; i < 24; i++)
            oval(
              -8 + i,
              v * (6 + sin6(w - i * 0.48) * 1.5) * sin6(PI3 * i / 24),
              2.5,
              3,
              i % 3 ? a2 : h,
              0.3
            );
      poly3(grad(-8, 8), [
        -9,
        -5,
        0,
        -8 * R,
        11,
        -6 * R,
        21,
        0,
        11,
        6 * R,
        0,
        8 * R,
        -9,
        5
      ]);
      for (let j = 0; j < 7; j++)
        line5(
          j % 2 ? a2 : h,
          1,
          -4 + j * 2.7,
          -4,
          -2 + j * 2.7,
          0,
          -4 + j * 2.7,
          3
        );
    }
    for (let i = 0; i < (naut ? 12 : 8); i++) {
      const trail = [];
      for (let j = 0; j <= 14; j++) {
        const u = j / 14, q = l * 0.62 + i * 2.38 - j * 0.34;
        const x2 = oct ? (i - 3.5) * (1.4 + 4 * u) + u * 4 * sin6(q) : naut ? 7 + 12 * u + 3 * u * cos6(q) : -8 - u * (13 + (squid && i % 4 === 0 ? 10 : 0));
        const y = oct ? 2 + u * (12 + 4 * cos6(q)) : (i - 3.5) * (naut ? 0.91 : 1.1) + sin6(q) * u * 3 + (naut ? 4 : 0);
        trail.push(x2, y);
      }
      line5(d2, naut ? 1.15 : oct ? 3.4 : 2.1, ...trail);
      line5(i % 2 ? h : b3, naut ? 0.62 : oct ? 2.2 : 1.2, ...trail);
      if (oct || squid)
        for (let k = 8; k <= 28; k += 8)
          dot2(trail[k], trail[k + 1], oct ? 1.15 : 0.85, a2);
    }
    const x = oct ? 4 : naut ? 8 : -6;
    oval(x, 0, 6, 5.3, grad(-6, 6), 0, 0.75);
    eye(x + 1, -1, 2.6);
    if (!naut && !oct) line5(ink2, 1, x - 1, -1, x + 3, -1);
  }
  function turtle(p) {
    const { d: d2, b: b3, a: a2, h, w, fin, oval, line: line5, dot: dot2, grad, eye } = p;
    for (const v of [-1, 1]) {
      fin(-8, 0, -9, v * (9 + sin6(w + 0.7) * 2), 3, b3);
      const u = sin6(w) * 8;
      fin(7, v * 4, u - 3, v * (12 + 3 * cos6(w)), 3.9, b3);
      for (let i = 1; i < 4; i++)
        dot2(
          7 + (u - 3) * i / 4,
          v * (4 + (12 + 3 * cos6(w)) * i / 4),
          1.15,
          h
        );
    }
    oval(15, 0, 6.4, 4.7, grad(-5, 5), 0, 0.92);
    for (let j = 0; j < 5; j++) dot2(12 + cos6(3 * j) * 2, sin6(3 * j) * 3, 1, d2);
    eye(17, -1.6, 1.5);
    line5(ink2, 0.72, 18, 1, 21, 1);
    oval(-1, 0, 14, 9.5, grad(-10, 10, a2, h, d2), 0, 1);
    for (let j = -1; j <= 1; j++)
      for (let i = -1; i <= 1; i++) {
        const x = -1 + i * (j ? 6 : 7), y = 5.4 * j;
        oval(x, y, 3.7, j ? 2.2 : 3.3, j ? b3 : d2, 0.22 * j * i, 0.67);
        line5(h, 0.65, x - 2, y, x - 1, y - 1, x + 1, y - 1);
      }
  }
  function jelly(p) {
    const { id, w, l, t, d: d2, b: b3, a: a2, h, oval, poly: poly3, dot: dot2, line: line5, grad } = p;
    const egg2 = id === 35, moon = id === 34;
    const squeeze = (1 + sin6(w)) * 0.5;
    const r = (moon ? 16 : 14) - squeeze * (egg2 ? 2.5 : 4);
    const bottom = -2 - 4 * squeeze;
    const height = egg2 ? 6 : 10 + 3 * squeeze;
    for (let i = -5; i <= 5; i++) {
      const tendril = [];
      const len = (egg2 ? 10 : moon ? 14 : 24) * (1 - 0.08 * abs4(i) + 0.13 * cos6(i * 4));
      for (let j = 0; j <= 16; j++) {
        const u = j / 16, x = i * r * 0.155 + u * (2.5 * sin6(t * 2.6 - j * 0.32 + i) + sin6(l * 0.5 - j) * 0.7), y = bottom + u * len;
        tendril.push(x, y);
        if (j % 3 === 1 && i % 2 === 0)
          dot2(x, y, egg2 ? 2.15 : 1.1, egg2 ? a2 : b3 + "aa");
      }
      line5(
        i % 2 ? h + "ac" : a2 + "cc",
        egg2 ? 2.2 : moon ? 1.05 : 0.86,
        ...tendril
      );
      if (!moon) dot2(tendril[32], tendril[33], egg2 ? 1.5 : 1, h);
    }
    if (egg2) oval(0, bottom - 4, 7.2, 7.3, grad(-16, -6, b3, h, d2));
    const cap = [];
    for (let i = -20; i <= 20; i++) {
      const q = PI3 * i / 40;
      cap.push(sin6(q) * r, bottom - height * cos6(q));
    }
    for (let i = 20; i >= -20; i--)
      cap.push(i * r / 20, bottom + 1.4 * sin6(i * 0.87 + l * 0.31));
    poly3(
      grad(
        bottom - height,
        bottom,
        egg2 ? h + "cb" : b3 + "b0",
        h + "d9",
        d2 + "96"
      ),
      cap,
      0.68
    );
    for (let i = -4; i <= 4; i++) {
      const x = i * r / 4.5;
      line5(
        h + "8a",
        0.64,
        x * 0.3,
        bottom - height * 0.85,
        x * 0.93,
        bottom - height * 0.5,
        x,
        bottom
      );
      dot2(x, bottom + sin6(l * 0.31 + i) * 0.76, egg2 ? 1.5 : 1, i % 2 ? h : a2);
    }
    if (moon)
      for (let i = 0; i < 4; i++)
        oval(
          3.6 * cos6(i * PI3 / 2),
          bottom - 5 + 2.3 * sin6(i * PI3 / 2),
          2.6,
          1.5,
          a2 + "b8",
          i * PI3 / 2
        );
    oval(-r * 0.33, bottom - height * 0.75, 3.8, 1.2, shine + "aa", -0.29);
  }

  // src/life/shore.ts
  var { sin: sin7, cos: cos7, PI: PI4, abs: abs5, max: max2 } = Math;
  function shrimp(p) {
    const { id, d: d2, b: b3, a: a2, h, l, w, fin, line: line5, dot: dot2, oval, eye, grad } = p;
    const mantis = id === 37, lobster = id === 38;
    const kick = sin7(w) * (0.8 + p.f.effort);
    for (const s of [-1, 1]) {
      const antenna = [];
      for (let i = 0; i <= 14; i++)
        antenna.push(
          11 + i * (lobster ? 1.85 : 1.2),
          -4 - i * (s < 0 ? lobster ? 1.65 : 1.1 : 0.52) + i * i * 0.038 + i * 0.16 * sin7(l * 0.34 - i * 0.13 + s)
        );
      line5(lobster ? a2 : h, lobster ? 1.12 : 0.7, ...antenna);
    }
    if (lobster)
      for (let j = 0; j < 4; j++) {
        const x = 5 - j * 4;
        line5(d2, 2.5, x, 1, x - 3, 5, x - 10 + sin7(l + j) * 2, 10 + j * 0.9);
        line5(a2, 1, x, 1, x - 3, 5, x - 10 + sin7(l + j) * 2, 10 + j * 0.9);
      }
    for (let j = 0; j < 6; j++) {
      const x = 8 - j * 3, u = sin7(l - j * 1.4);
      line5(d2, 1.7, x, 1, x + 3 + u, 7, x + 1 + u * 3, 12 - 2 * cos7(l - j * 1.4));
      line5(
        j % 2 ? a2 : h,
        0.85,
        x,
        1,
        x + 3 + u,
        7,
        x + 1 + u * 3,
        12 - 2 * cos7(l - j * 1.4)
      );
    }
    for (let j = 7; j >= 0; j--) {
      const x = 3 - 2.8 * j, y = -4 + 0.19 * j * j + kick * j * j * 0.071;
      if (j === 7)
        for (let i = -1; i <= 1; i++)
          fin(x, y, -6 + i * i * 2, i * 5 + kick, 2.1, i ? b3 : a2);
      oval(
        x,
        y,
        3.4,
        5.8 - 0.4 * j,
        grad(y - 5, y + 5, j % 2 && mantis ? a2 : b3),
        j * 0.095,
        0.8
      );
      line5(lobster ? a2 : h, 1, x - 1, y - 3, x, y + 1, x - 1, y + 2);
    }
    oval(6, -2, 9, 6, grad(-9, 5), 0.2, 0.9);
    for (let j = 0; j < 8; j++)
      dot2(j * 1.7, -3 + sin7(4 * j) * 1.8, 0.82, lobster ? a2 : h);
    for (const s of [-1, 1]) {
      const x = 12 + s * 2 + sin7(w + s), y = -7 + s;
      line5(d2, 2.5, 10, -3, x, y);
      eye(x, y, mantis ? 2.4 : 1.6);
      const thrust = mantis ? max2(0, cos7(w * 0.43)) ** 9 * 8 : 0;
      line5(d2, 2.5, 9, 1, 13, 6, 18 + thrust, 4 + s * 2 + sin7(l * 0.52));
      line5(a2, 1.23, 9, 1, 13, 6, 18 + thrust, 4 + s * 2 + sin7(l * 0.52));
      if (mantis) oval(17 + thrust, 3 + s * 2, 3.6, 2, a2, -0.65, 0.88);
    }
    if (lobster)
      for (let i = 0; i < 5; i++)
        p.poly(a2, [i * 2, -5, i * 2 - 2, -10 + cos7(i), i * 2 + 2, -6], 0.45);
    if (!mantis && !lobster) line5(h, 1.8, -14, -1, -6, -6, 5, -7, 14, -4);
  }
  function crab(p) {
    const { id, d: d2, b: b3, a: a2, h, t, l, w, oval, dot: dot2, eye, poly: poly3, line: line5, grad } = p;
    const hermit = id === 41, blue5 = id === 40;
    if (hermit) spiral(p, -4, -5, 12);
    const off = hermit ? 5 : 0;
    for (const s of [-1, 1]) {
      for (let i = 0; i < 4; i++) {
        const u = w * 1.2 + i * 2.5 + s, foot = s * (22 - i * 3.7) + 2 * sin7(u), y = 13 - 3 * max2(0, cos7(u));
        const pts = [
          off + 5 * s,
          3,
          off + s * (16 - i * 2),
          1 + i * 1.4,
          off + foot,
          y
        ];
        line5(ink2, 2.55, ...pts);
        line5(i % 2 ? a2 : b3, 1.48, ...pts);
        dot2(pts[2], pts[3], 1, h);
        if (blue5 && !i) oval(foot, y - 2, 3.8, 1.7, b3, s * sin7(w), 0.72);
      }
    }
    const W3 = hermit ? 7 : blue5 ? 15 : 11;
    poly3(
      grad(-8, 9),
      [
        off - W3,
        0,
        off - W3 * 0.67,
        -6,
        off + W3 * 0.67,
        -6,
        off + W3,
        0,
        off + W3 * 0.54,
        8,
        off - W3 * 0.54,
        8
      ],
      1
    );
    for (let i = -3; i <= 3; i++)
      dot2(off + i * W3 * 0.23, 1.5 * cos7(i * 3), 1.14, i % 2 ? h : a2);
    for (const s of [-1, 1]) {
      const big = s === -1 && id === 39;
      const x = off + s * (big ? 17 : hermit ? 10 : 18), y = big ? -9 + 5 * sin7(t * 2) : -2 + 2 * sin7(w * 0.6 + s);
      line5(d2, 4, off + s * 5, 4, x, 5, x, y);
      line5(b3, 2, off + s * 5, 4, x, 5, x, y);
      const r = big ? 7 : 4;
      oval(x, y, r, r * 0.85, grad(y - r, y + r, big ? a2 : b3), s * 0.4, 0.9);
      line5(
        big ? a2 : b3,
        2.6,
        x + s * r * 0.6,
        y,
        x + s * r * 0.68,
        y - r,
        x,
        y - r * 1.4
      );
      line5(
        h,
        1.75,
        x - s * r * 0.4,
        y,
        x - s * r * 0.5,
        y - r * (1 + 0.3 * sin7(l * 0.5))
      );
      const ex = off + s * 4, ey = -7.4 + (hermit ? sin7(w) * 2 : 0);
      line5(b3, 2.8, ex, -3, ex, ey);
      eye(ex, ey, 1.8);
    }
    line5(d2, 0.85, off - 2, 4, off, 5, off + 2, 4);
  }
  function shell(p) {
    const { id, d: d2, b: b3, a: a2, h, l, w, t, poly: poly3, dot: dot2, oval, line: line5, grad } = p;
    const clam = id === 43, pearl2 = id === 44;
    const lift = (clam ? 3 + sin7(w) : pearl2 ? 5 + 3 * sin7(w) : 3 + 3 * sin7(w + 0.45)) - p.f.chomp * 3;
    const R = clam ? 19 : 15;
    const rim = (x) => Math.sqrt(max2(0, 1 - x * x)) * (clam ? 1 + cos7(5 * PI4 * x) * 0.22 : 1);
    oval(0, 7, R, 6, grad(1, 14), 0, 1);
    const fan = [-7, 9, -R, 3];
    for (let j = -24; j <= 24; j++) {
      const u = j / 24;
      fan.push(u * R, 3 - (9 + lift) * rim(u) + 0.5 * cos7(j * 1.57));
    }
    fan.push(R, 3, 7, 9);
    poly3(grad(-16, 9, pearl2 ? d2 : b3, h, d2), fan);
    for (let j = -10; j <= 10; j++) {
      const x = j * 0.095;
      line5(j % 2 ? d2 : h, 0.84, x * 4, 8, x * R, 3 - (8 + lift) * rim(x));
    }
    if (pearl2) {
      oval(0, 1, 13, 7, grad(-7, 9, h, shine, a2), 0, 0.75);
      const r = 5 + sin7(t) * 0.35;
      dot2(0, 1, r + 0.6, d2);
      dot2(0, 1, r, grad(-4, 6, h, shine, b3));
      dot2(-2, -1, 1.45, shine);
      dot2(1, -2.5, 0.65, shine);
      line5(h, 0.76, 1, 4, 3, 3, 4, 1);
    }
    if (clam)
      for (let i = -2; i <= 2; i++) {
        const x = i * 6;
        oval(x, -1 + cos7(i * l * 0.05), 4, 3.6 + lift * 0.55, b3, i * 0.21, 0.72);
        for (let j = -1; j <= 1; j++)
          dot2(x + 1.7 * j, -3 + sin7(t + i + j), 0.9, j ? a2 : h);
      }
    const lip = [];
    for (let i = -16; i <= 16; i++) {
      const x = i / 16, y = 3 + (lift - 2) * rim(x);
      lip.push(x * R, y);
    }
    poly3(grad(1, 14, clam ? h : b3, h, d2), [...lip, 9, 12, 0, 14, -9, 12]);
    line5(h, 1.3, ...lip);
    for (let i = -6; i <= 6; i++)
      line5(
        a2,
        1,
        i * 1.15,
        12 - abs5(i) * 0.3,
        i * 2.23,
        5 + rim(i / 7) * (lift - 2)
      );
  }
  function star2(p) {
    const { b: b3, a: a2, h, w, d: d2, poly: poly3, grad, line: line5, dot: dot2 } = p;
    for (let i = 0; i < 5; i++) {
      const u = i * PI4 * 0.4 - PI4 * 0.5 + sin7(w * 0.28) * 0.14, x = cos7(u), y = sin7(u) * 0.72;
      const bend = sin7(w - i * 2) * 2;
      const ex = x * 20 - y * bend, ey = y * 20 + x * bend;
      poly3(grad(-14, 15), [
        -y * 7,
        x * 6,
        x * 12 - y * 3,
        y * 12 + x * 3,
        ex,
        ey,
        x * 12 + y * 3,
        y * 12 - x * 3,
        y * 7,
        -x * 6
      ]);
      line5(a2, 2, 0, 0, ex * 0.86, ey * 0.86);
      for (let j = 2; j <= 5; j++) dot2(ex * j / 6, ey * j / 6, 1, h);
    }
    dot2(0, 0, 5, b3);
    dot2(0, 0, 2.9, a2);
    dot2(0, 0, 1, d2);
  }
  function slug(p) {
    const { id, d: d2, b: b3, a: a2, h, t, w, line: line5, dot: dot2, oval, eye, grad, fin } = p;
    if (id === 46) {
      for (let j = 0; j < 3; j++)
        for (const s of [-1, 1])
          for (let i = 0; i < 6; i++) {
            const x = 9 - j * 8, u = i * 2.6 - 8 + sin7(w - i * 0.3 + j) * 2, v = s * (16 - j * 3 - i * 0.85);
            fin(x, 0, u, v, 1.2, i % 2 ? b3 : a2);
            dot2(x + u, 0.93 * v, 1, d2);
          }
      for (let j = 0; j <= 30; j++)
        dot2(14 - j, 2 * sin7(w - j * 0.2), 4 - j * 0.12, j % 2 ? h : b3);
      eye(12, -1, 1.3);
    } else {
      for (let i = 0; i < 8; i++)
        oval(-10, 0, 1.6, 7, h, i * 0.5 + sin7(w) * 0.25, 0.62);
      oval(0, 3, 16, 8, grad(-6, 12, b3, h, d2), 0, 0.92);
      for (let j = 0; j < 17; j++)
        dot2(11 * sin7(7 * j), 2 + 4 * cos7(j * 4), 0.62, a2);
      for (let i = -6; i <= 6; i++)
        oval(i * 2, 9 + sin7(w - i * 0.87), 2.25, 1.5, h);
      for (const s of [-1, 1]) {
        const x = 9 + 4 * s;
        line5(h, 3, x, 0, x + s * 2, -10);
        oval(x + s * 2, -10, 2.4, 5, a2, s * 0.32 + sin7(t + s) * 0.22, 0.6);
        dot2(x, -10, 0.8, h);
      }
      eye(12, 1, 1.2);
    }
  }

  // src/life/draw.ts
  var artists = [
    ...Array.from({ length: 10 }, () => reefFish),
    ribbon,
    ribbon,
    ray,
    ray,
    horse,
    horse,
    cephalopod,
    cephalopod,
    cephalopod,
    cephalopod,
    turtle,
    jelly,
    jelly,
    jelly,
    shrimp,
    shrimp,
    shrimp,
    crab,
    crab,
    crab,
    shell,
    shell,
    shell,
    star2,
    slug,
    slug
  ];
  var buffer2;
  function drawLife(target2, f, id, rare2, x, y, scale) {
    if (!buffer2) {
      const surface3 = document.createElement("canvas");
      surface3.width = 176;
      surface3.height = 128;
      buffer2 = surface3.getContext("2d");
    }
    const c2 = buffer2;
    c2.setTransform(1, 0, 0, 1, 0, 0);
    c2.clearRect(0, 0, 176, 128);
    c2.setTransform(2, 0, 0, 2, 88, 64);
    c2.lineJoin = "round";
    c2.lineCap = "round";
    const face2 = f.trunk;
    const overhead = id === 24 || id === 25 || id === 32;
    const fixed = overhead || id === 29 || id >= 33 && id <= 35 || id >= 39 && id <= 45;
    const dir = face2 < 0 ? -1 : 1;
    const tall = id === 26 || id === 27;
    const mag = Math.abs(face2);
    const flip = id === 28 || id === 30 ? -1 : 1;
    const zoom = id === 19 || id === 21 || id === 22 || id === 23 ? 0.83 : id === 33 || tall ? 0.91 : 1;
    const s = scale * f.size * zoom;
    const rock2 = f.pulse * 0.32 * Math.sin(f.beat) + (id === 43 || id === 44 ? 0 : 0.035 * Math.sin(f.finBeat * 0.41));
    c2.save();
    c2.scale(fixed ? 1 : dir * flip * (0.21 + 0.79 * mag), 1);
    if (!fixed) c2.globalAlpha = Math.min(1, 0.08 + mag * 4.4);
    const p = brush(c2, f, id, rare2);
    artists[id - 12](p);
    c2.restore();
    if (!fixed && mag < 0.48) {
      c2.save();
      c2.globalAlpha = Math.min(1, (0.48 - mag) * 3);
      const r = id === 24 || id === 25 ? 3.7 : id === 20 ? 11 : id === 22 ? 4.8 : 6;
      const cy = tall ? -9 : 0;
      p.oval(0, cy, 5.7, r, p.grad(cy - r, cy + r), 0, 0.9);
      for (const sign of [-1, 1]) p.eye(4 * sign, cy - 1.4, 1.28);
      p.line(p.d, 1, -1.6, cy + 1, 1.6, cy + 1);
      c2.restore();
    }
    if (rare2)
      for (let j = 0; j < 4; j++) {
        const bright = Math.max(0, Math.sin(f.clock * 3 + j * 4));
        if (bright > 0.25) {
          const u = 14 * Math.sin(j * 5), v = 8 * Math.cos(j * 2);
          p.line("#fffacb", 0.72, u - bright * 2, v, u + bright * 2, v);
          p.line("#fffacb", 0.72, u, v - bright * 2, u, v + bright * 2);
        }
      }
    target2.save();
    target2.translate(x, y);
    target2.rotate(
      (overhead ? Math.acos(Math.max(-1, Math.min(1, face2))) : 0) + rock2 + (bottomDweller(id) ? 0 : f.pitch * (fixed || tall ? 0.23 : 0.9))
    );
    target2.imageSmoothingEnabled = false;
    target2.drawImage(c2.canvas, -44 * s, -32 * s, 88 * s, 64 * s);
    target2.restore();
  }

  // src/fishSkin.ts
  var { sin: sin8, cos: cos8, abs: abs6 } = Math;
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
  var ink3 = "#0c173a";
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
  function mix(a2, b3, t) {
    const u = 1 - t;
    return u * (a2 >> 16) + t * (b3 >> 16) << 16 | u * (a2 >> 8 & 255) + t * (b3 >> 8 & 255) << 8 | (u * (a2 & 255) + t * (b3 & 255) | 0);
  }
  var density = 3;
  var skins = /* @__PURE__ */ new Map();
  function skin(k, front2 = false) {
    const key2 = front2 ? ~k : k;
    const cached = skins.get(key2);
    if (cached) return cached;
    const id = baseId(k), alt = k >= total, h = species[id][4];
    const [dark, base, light2, fin] = (alt ? rare[id] : species[id]).slice(0, 4).map((v) => rgb(String(v)));
    const sheet3 = document.createElement("canvas");
    const W3 = sheet3.width = 36 * density, H3 = sheet3.height = 30 * density;
    const c2 = sheet3.getContext("2d");
    const image = c2.createImageData(W3, H3), pixels3 = image.data;
    const pearl2 = alt ? 16776689 : 16775654, shadow2 = alt ? 2496839 : 792892;
    const line5 = mix(shadow2, dark, 0.42), rows = outlines[id];
    const frost = alt ? 16774087 : 12778239;
    function pigment(x, y, q) {
      let col = q < -0.72 ? dark : q < -0.39 ? mix(dark, base, 0.56) : q < -0.19 ? mix(dark, base, 0.83) : q > 0.54 ? light2 : q > 0.35 ? mix(base, light2, 0.66) : q > 0.17 ? mix(base, light2, 0.28) : base;
      if (front2) {
        const width = abs6(x - 2);
        if (id === 0 && width > 10) return pearl2;
        if (id === 6 && width < 3) return shadow2;
        if (id === 7 && q < -0.48 && abs6(width - 5) < 1.6) return line5;
        if (id === 8 && abs6(width - 3 + y * 0.24) < 1.1) return pearl2;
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
            return d2 < 0 ? q > 0.38 ? 12443125 : pearl2 : alt ? 3232133 : shadow2;
          if (alt && x < 6 && abs6(q) < 0.2) return 15728383;
          if (alt && x > 9) return q > 0.48 ? light2 : fin;
          break;
        }
        case 1:
          if (alt && abs6(y - 3.1 + sin8(x * 0.38) * 1.6) < 0.51) return 16774578;
          if (x < -9 && abs6(y) < (-x - 8) * 0.68) return fin;
          if ((x + 2) ** 2 / 32 + (y + 2.6) ** 2 / 4.4 > 1 && ((y + 3 + 0.02 * (x - 1) ** 2) ** 2 / 21 + (x - 2) ** 2 / 109 < 1 || x < 1 && abs6(y + 1 + 0.18 * x) < 1.6))
            return shadow2;
          if (alt && abs6(y - 3 + cos8(x * 0.46) * 1.4) < 0.8) return light2;
          break;
        case 2: {
          let r = Math.hypot(x + 6, y + 5);
          if (r < 3.65)
            return r < 2.36 ? shadow2 : r < 2.98 ? pearl2 : alt ? fin : 16287760;
          if (abs6(x - 11.4 - y * 0.27) < 2.6)
            return abs6(x - 11.4 - y * 0.27) < 1.65 ? shadow2 : pearl2;
          if (x < 7 && abs6((x + 0.55 * abs6(y - 1) + 24) % 3.6 - 1.8) < 0.48)
            return alt ? dark : 16030234;
          break;
        }
        case 3:
          if (abs6(y + 1.5 + 0.024 * x * x) < 0.35 && x > 0)
            return alt ? 16769685 : 7727871;
          if (x < -3 + 1.3 * sin8(y * 0.6) + 0.23 * y)
            return q < -0.4 ? mix(fin, dark, 0.33) : q > 0.4 ? mix(fin, pearl2, 0.43) : fin;
          if (abs6(y + 2.7 + 0.02 * (x - 6) ** 2) < 0.78 && x > 2) return shadow2;
          if (alt && q < -0.24 && x < 10) return 15286140;
          break;
        case 4:
          if (y > 1 && y < 2 && x < 10) return alt ? 10660863 : 10158079;
          if (abs6(y + 0.4 + 9e-3 * x * x) < 0.65) return pearl2;
          if (y < 0 && y > -2.1 - 9e-3 * x * x) return shadow2;
          if (alt && y < 0 && cos8(x * 2.1 + y * 1.2) > 0.85) return light2;
          break;
        case 5:
          if (x < 6 && abs6(y + 0.026 * x * x) < 0.38 && cos8(2 * x) > 0.06)
            return 16774320;
          if (abs6(y - 2 + 0.53 * (x - 6)) < 0.8 && x > 2)
            return alt ? 15357083 : 12265575;
          if (x < 7 && abs6(y + 2 + 0.022 * x * x) < 0.72)
            return alt ? pearl2 : 16759626;
          if (alt && q < -0.52) return 15361690;
          break;
        case 6:
          col = alt ? col : pearl2;
          if (abs6(x + 6 - 0.34 * y) < 2.17 && alt) return 12407335;
          if (abs6(x - 8 - 0.32 * y) < 1.72 && alt) return 12079386;
          if (!alt && x < -6 && q < -0.58) return fin;
          if (abs6(x + 6 - 0.34 * y) < 3.2 || abs6(x - 8 - 0.32 * y) < 2.7)
            return alt ? 8663341 : shadow2;
          if (x < -7 && y > 1) return fin;
          if (alt && abs6(x - 0.32 * y) < 1) return pearl2;
          break;
        case 7: {
          if (q > 0.08 + 0.09 * cos8(x * 0.64)) return light2;
          const r = Math.hypot(
            (x + 24 + Math.floor((y + 15) / 4) % 2 * 2.6) % 5.2 - 2.6,
            (y + 15) % 4 - 2
          );
          if (r < 1.5)
            return r > 1.22 ? 16768640 : alt ? r < 0.84 ? pearl2 : dark : r < 0.85 ? shadow2 : line5;
          break;
        }
        case 8: {
          const s = (x + 24 - y * 0.39 + sin8(y * 0.65 + x * 0.3) * 0.62) % 5.2;
          return s < 0.85 || s > 4.7 ? pearl2 : s > 2.35 && s < 2.81 ? light2 : s < 1.56 || s > 3.72 ? dark : col;
        }
        case 9: {
          if (x > 15) return y < 0.6 ? pearl2 : 9952220;
          if (x > 8 && abs6(y - 3 + 0.19 * x) < 0.41) return 16762473;
          if (x > 7) {
            if (abs6(y - 2.2 * sin8((x - 7) * 0.7)) < 0.72 || abs6(y + 5 - 0.39 * (x - 9)) < 0.6)
              return fin;
          } else {
            const dy = (y + 16) % 4 - 2, dx = (x + 28 + Math.floor((y + 16) / 4) % 2 * 2.1) % 4.2;
            if (abs6(dx - 1 - 0.42 * dy * dy) < 0.68) return dark;
            if (abs6(dx - 2 - 0.42 * dy * dy) < 0.57)
              return alt ? light2 : 7339990;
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
          if (x < 9 && q < 0.47 && abs6((x + 23 - y * 0.16) % 4.75 - 2.37) < 1.05 - 0.74 * q && y < 3 + 2 * sin8(x * 1.3))
            return alt ? 4268921 : shadow2;
          if (x < -7 && abs6(y) > 3.7 && cos8(x * 2.5 + y) > 0.25)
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
    const mask3 = new Uint8Array(W3 * H3);
    for (let i = 0; i < W3; i++) {
      const x = (i + 0.5) / density - 16;
      if (x < -14 || x > 18) continue;
      const n = knots.findIndex((v) => v >= x), t = (x - knots[n - 1]) / (knots[n] - knots[n - 1]);
      const lo = rows[n - 1], hi = rows[n];
      const a2 = (hi - (rows[n - 2] ?? lo)) * 0.5, b3 = ((rows[n + 1] ?? hi) - lo) * 0.5;
      const r = h * (front2 ? Math.sqrt(1 - ((x - 2) / 16) ** 2) : lo + (hi - lo) * t * t * (3 - 2 * t) + t * (1 - t) * (a2 * (1 - t) - b3 * t));
      const axis = front2 ? 0 : (id === 7 ? 0.25 : id === 10 ? 0.48 : id === 6 || id === 2 ? 1.58 : 1) * Math.max(0, (x - 9) / 9);
      for (let j = 0; j < H3; j++) {
        const y = (j + 0.5) / density - 15, q = (y - axis) / r;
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
          const glint2 = sin8(
            row * 7 + Math.floor((x + 30 + 1.24 * (row % 2)) / 2.48) * 4.3
          );
          if (k2 > 0.13 && k2 < 0.49) col = mix(col, line5, 0.135);
          else if (k2 > 0.54 && k2 < 1.16 && dy < 0.15 && dy > -0.65)
            col = mix(col, frost, glint2 > 0.78 ? 0.41 : glint2 > 0 ? 0.19 : 0.085);
        }
        if (!front2 && x > 5 && x < 12 && abs6(y) < h * 0.56) {
          const slit = x - 6.1 - 0.08 * (y + 0.65) ** 2;
          if (abs6(slit) < 0.32) col = mix(col, line5, 0.6);
          else if (slit > 0.32 && slit < 0.96) col = mix(col, pearl2, 0.52);
          if ((x - 10) ** 2 / 5 + (y - 1.6) ** 2 / 1.4 < 1 && id !== 10)
            col = mix(col, alt ? 16756703 : 16746616, 0.37);
          if (abs6(x - 10 + 0.48 * y) < 1.82 && abs6(y - 1) < 0.3)
            col = mix(col, pearl2, 0.65);
        }
        const sheen = q + 0.64 + 3e-3 * (x - 2) ** 2;
        if (abs6(sheen) < 0.12 && x > -8 && x < 12 && q < -0.26)
          col = mix(col, frost, abs6(sheen) < 0.058 ? 0.37 : 0.14);
        if (q < -0.84 && x > -3 && x < 10) col = mix(col, 16777215, 0.39);
        if (!front2 && alt && x < 6 && abs6(q) < 0.68 && (i * 17 + j * 37) % 197 === 0)
          col = 16775340;
        set(i, j, col);
        mask3[j * W3 + i] = 1;
      }
    }
    for (let j = 2; j < H3 - 2; j++)
      for (let i = 2; i < W3 - 2; i++) {
        const p = j * W3 + i;
        if (mask3[p]) continue;
        if (mask3[p + 1] || mask3[p - 1] || mask3[p + W3] || mask3[p - W3])
          set(i, j, mix(shadow2, dark, j < H3 / 2 ? 0.52 : 0.29));
        else if (mask3[p + 2] || mask3[p - 2] || mask3[p + W3 * 2] || mask3[p - W3 * 2] || mask3[p + 1 + W3] || mask3[p + 1 - W3] || mask3[p - 1 + W3] || mask3[p - 1 - W3])
          set(i, j, shadow2);
      }
    c2.putImageData(image, 0, 0);
    skins.set(key2, sheet3);
    return sheet3;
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
  function crest2(k) {
    const old = cache.get(k);
    if (old) return old;
    const id = baseId(k), alt = k >= total;
    const [dark, base, light2, fin] = alt ? rare[id] : species[id];
    const rim = [0, 1, 2, 6, 9, 11].includes(id);
    const dye = [0, 1, 2, 9].includes(id) ? base : fin;
    const accent = id === 11 || id === 9 || id === 1 ? alt ? "#ffbdf6" : "#57efff" : id === 0 ? "#ffedcf" : light2;
    const sheet3 = document.createElement("canvas");
    sheet3.width = 102;
    sheet3.height = 126;
    const c2 = sheet3.getContext("2d");
    c2.translate(51, 63);
    c2.scale(3, 3);
    function vane(p, sign) {
      c2.save();
      c2.scale(1, sign);
      const path3 = new Path2D();
      path3.moveTo(p[0], p[1]);
      for (let i = 2; i < p.length; i += 2) path3.lineTo(p[i], p[i + 1]);
      path3.lineTo(p[p.length - 2] + 1.55, 0.55);
      path3.lineTo(p[0] - 0.45, 0.55);
      path3.closePath();
      const peak = Math.max(...p.filter((_, i) => i % 2));
      const g2 = c2.createLinearGradient(-2, peak * 0.38, -2, peak);
      g2.addColorStop(0, ink3);
      g2.addColorStop(0.38, dark);
      g2.addColorStop(0.81, dye);
      g2.addColorStop(1, accent);
      c2.fillStyle = g2;
      c2.fill(path3);
      c2.lineJoin = "round";
      c2.strokeStyle = ink3;
      c2.lineWidth = 1.34;
      c2.stroke(path3);
      c2.clip(path3);
      for (let i = -15; i <= 11; i += 1.62) {
        c2.beginPath();
        c2.moveTo(i + 6, 2);
        c2.quadraticCurveTo(i + 1, peak * 0.8, i, peak + 1);
        c2.lineWidth = 0.38;
        c2.strokeStyle = light2 + "b8";
        c2.stroke();
        c2.translate(0.48, 0);
        c2.strokeStyle = ink3 + "55";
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
        c2.strokeStyle = id === 9 ? fin : ink3;
        c2.stroke(path3);
      }
      c2.strokeStyle = accent;
      c2.lineWidth = rim ? 0.84 : 1.16;
      c2.stroke(path3);
      if (sign > 0) {
        c2.fillStyle = "#15165142";
        c2.fillRect(-17, 0, 34, 20);
      }
      c2.restore();
    }
    vane(sails[id][0], -1);
    vane(sails[id][1], 1);
    if (id === 10) vane([6, 3, 2, 8, -2, 10, 0, 7, -2, 3], -1);
    cache.set(k, sheet3);
    return sheet3;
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
        const x = i - 9.5, y = j - 9.5, r = Math.hypot(x, y);
        if (r > 9.7) continue;
        const pupil = Math.hypot(x - 0.75, y + 0.4);
        let color = r > 8.58 ? ink3 : r > 7.64 ? y < 0 ? "#713854" : "#fff3ce" : y < -3 ? "#584266" : y > 4 ? "#ffeb99" : hue;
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

  // src/shoal.ts
  var clamp = (n, a2, b3) => Math.min(b3, Math.max(a2, n));
  var { sin: sin9, cos: cos9, abs: abs7, random, hypot: hypot2 } = Math;
  var Fish = class {
    constructor(k, x, y, dir) {
      this.k = k;
      this.x = x;
      this.y = y;
      this.dir = dir;
      this.trunk = this.tipFace = this.tailFace = this.face = dir;
      this.vx = fixedShell(baseId(k)) ? 0 : dir * 32;
    }
    k;
    x;
    y;
    dir;
    density = 1;
    bed = Math.random();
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
    update(dt, group, sea5, splash2) {
      this.clock += dt;
      this.fear = Math.max(0, this.fear - dt * 1.4);
      if (this.trapped) {
        this.caughtTime += dt;
        const t2 = this.caughtTime;
        this.pulse = Math.min(1, t2 * 18) * Math.exp(-t2 * 1.35) * (0.35 + 0.65 * Math.pow(cos9(t2 * 10 / this.size), 2));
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
      const flying = kind === 4 && sea5;
      const top2 = sea5 ? 106 : 135, bottom = sea5 ? 594 : 330;
      if (flying) this.next -= dt;
      if (this.x < 58 + Math.max(0, -this.vx) * 0.16) this.dir = 1;
      if (this.x > 347 - Math.max(0, this.vx) * 0.16) this.dir = -1;
      if (flying && this.next < 0 && !this.fear && abs7(this.vx) > 20 && this.dir * this.vx > 0 && (this.dir === 1 ? this.x > 101 && this.x < 199 : this.x < 304 && this.x > 206))
        this.launch = true;
      const t = this.clock;
      const gait2 = gaitFor(this.k);
      const crowded = !sea5 && group.length > 5;
      this.density += (Math.max(0.67, 1 - 0.052 * Math.max(0, group.length - 5)) - this.density) * (1 - Math.exp(-4 * dt)) * (sea5 ? 0 : 1);
      const surge = drive(this) - 1 + gait2.coast * 0.625;
      let dx = this.dir * (profile2.speed * (1 + surge * 0.86) + 5 * cos9(t * 0.78)), dy = gait2.lift * (25 * sin9(t * gait2.cycle * 0.64) + 16 * cos9(t * 0.8));
      for (const b3 of group) {
        if (b3 === this || b3.trapped || b3.air) continue;
        const u = this.x - b3.x, v = this.y - b3.y, r = hypot2(u, v * (crowded ? 1.55 : 1)) || 1;
        if (crowded && r < 75) {
          dx += u / r * (75 - r) * 1.85;
          dy += v / r * (75 - r) * 3.1;
        } else if (r < 51) {
          dx += u / r * (51 - r) * 2;
          dy += v / r * (51 - r) * 2;
        } else if (!crowded && r < 130 && baseId(b3.k) === kind) {
          dy += b3.vy * 0.2 - v * 0.25;
          dx -= u * 0.18;
        }
      }
      if (sea5) dy += (profile2.lane - this.y) * 0.58;
      if (kind === 7) {
        dx *= 0.65 + 0.32 * sin9(t * 2);
        dy *= 0.7;
      }
      if (kind === 10) dy *= 0.56;
      if (kind === 11) dy += 25 * sin9(t * 2.9);
      if (kind === 9) dy += 20 * sin9(t * 1.6);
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
        if (abs7(dx) > 8) this.dir = Math.sign(dx);
      }
      if (kind >= 12) ({ dx, dy } = current(this, kind, dx, dy, sea5));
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
      this.dir = cos9(a2) > 0 ? 1 : -1;
      this.vx = cos9(a2) * 182;
      this.vy = sin9(a2) * 150;
      this.fear = 1;
    }
  };
  function settle(f, others) {
    if (!bottomDweller(baseId(f.k))) return f;
    const occupied2 = others.filter((o) => o !== f && bottomDweller(baseId(o.k)));
    let gap = -1;
    for (let x = 48; x <= 356; x += 7) {
      const space = Math.min(
        ...occupied2.map((o) => Math.abs(x - o.x)),
        (fixedShell(baseId(f.k)) ? 136 : 188) - Math.abs(x - 202) * 0.85
      );
      if (space > gap) {
        gap = space;
        f.x = x;
      }
    }
    f.y = 325 - f.bed * 11;
    return f;
  }
  function spawn(list, sea5) {
    const group = [];
    list.forEach((k, i) => {
      const f = new Fish(
        k,
        64 + i * 113 % 280,
        sea5 ? baseId(k) === 4 ? 158 : clamp(entries[baseId(k)].lane + i * 71 % 200 - 100, 188, 555) : bottomDweller(baseId(k)) ? 320 : 160 + i * 59 % 144,
        i % 2 ? 1 : -1
      );
      group.push(sea5 ? f : settle(f, group));
    });
    return group;
  }

  // src/fishArt.ts
  var { sin: sin10, cos: cos10, abs: abs8 } = Math;
  function paintFish(c2, f, x, y, scale) {
    if (f.k >= total * 2) return lustre(c2, f, x, y, scale, paintBase);
    paintBase(c2, f, x, y, scale);
  }
  function paintBase(c2, f, x, y, scale) {
    const id = baseId(f.k), alt = f.k >= total;
    if (id >= 12) return drawLife(c2, f, id, alt, x, y, scale);
    const [dark, base, light2, fin] = alt ? rare[id] : species[id];
    const [, , , , h, len] = species[id];
    const { g: g2, offset, bend, push } = spine(f);
    const a2 = f.trunk, m = abs8(a2), side = a2 < 0 ? -1 : 1, w = f.beat, stroke = sin10(w) * f.pulse;
    const finPhase = f.finBeat, breath = sin10(finPhase * 0.5);
    const scaleX = 0.5 + 0.5 * m;
    const deform = (u) => offset(u) * m;
    const detail = scale * f.size > 0.66;
    c2.save();
    c2.translate(
      x + stroke * 2,
      y + scale * f.size * (breath * 0.31 * g2.lift + sin10(w) * 0.18 * push) + stroke * 3
    );
    c2.rotate(f.pitch + 0.024 * sin10(w - 0.8) * push * g2.flex + 0.59 * stroke);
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
        c2.strokeStyle = ink3;
        c2.stroke();
      }
    }
    function ray2(color, x2, y2, u, v, width = 0.55) {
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
    const projection = clamp(abs8(t) * 1.65, 0, 1);
    const sweep = push * g2.sweep * projection;
    c2.save();
    c2.globalAlpha = opacity * clamp(abs8(t) * 4 - 0.68, 0, 1);
    const fanWave = sin10(w - 3.6);
    const tip = rx - 6 * f.tailFace - 6 * f.tipFace + t * 1.55 * sweep * fanWave * fanWave;
    const ty = ry * 0.94 + 3.05 * sweep * fanWave + 3.1 * bend * projection;
    const fork = [-1, 2, 1, 3, 5, 5.5, 2, -1, -1, 2, 6, 0][id];
    const span = [6, 7, 6, 6, 6, 8, 6, 4, 8, 7, 7, 6][id] * (0.16 + 0.84 * projection ** 2) * (0.93 + 0.12 * bend + 0.07 * cos10(w - 3.22));
    const edge = (u) => tip + t * (fork * (1 - abs8(u)) * (0.55 + 0.45 * projection) + (fork < 1 ? 3 * u * u : 0) + u * (ty - ry) * 0.33);
    const lip = (u) => ty + span * u + 0.66 * sweep * (sin10(w - 3.6 - abs8(u) * 0.84) - fanWave);
    const hingeX = rx - 3.4 * t, hingeY = ry + 1.43 * sweep * sin10(w - 2.91) + 1.8 * bend * projection;
    const tail = [rx + a2 * 1.4, ry - 1.82, hingeX, hingeY - 2.24];
    for (let j = -4; j <= 4; j++) tail.push(edge(j / 4), lip(j / 4));
    tail.push(hingeX, hingeY + 2.24, rx + a2 * 1.4, ry + 1.82);
    const caudal = c2.createLinearGradient(rx, ry, tip, ty);
    caudal.addColorStop(0, dark);
    caudal.addColorStop(0.31, fin);
    caudal.addColorStop(0.72, fin + "ec");
    caudal.addColorStop(1, light2 + "e6");
    shape4(caudal, tail, 0.95);
    c2.save();
    c2.clip();
    if (detail) {
      for (let j = -4; j < 4; j++) {
        const u = j / 4, v = u + 0.25;
        const trim = 0.8 * t;
        ray2(light2 + "d9", edge(u) + trim, lip(u), edge(v) + trim, lip(v), 0.63);
        if (id === 8 || id === 7 || id === 2 || id === 11 || alt) {
          const d2 = 0.68;
          c2.fillStyle = alt ? "#fffad1" : id === 11 ? "#73f8ff" : ink3 + "bc";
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
          const a3 = i / 4, b3 = a3 + 0.25;
          ray2(
            id === 9 ? light2 : ink3,
            edge(a3) + t * 1.35,
            lip(a3) * 0.91 + ty * 0.09,
            edge(b3) + t * 1.35,
            lip(b3) * 0.91 + ty * 0.09,
            0.82
          );
        }
    }
    c2.restore();
    c2.restore();
    c2.save();
    c2.scale(side * Math.max(m, 0.075), 1);
    const flutter = (id === 7 ? 1.3 : 0.42) * sin10(finPhase - 1.2);
    c2.transform(
      1,
      -deform(-11) / 14,
      0.045 * sin10(w - 1.45) * m,
      1 + 0.047 * flutter + 0.05 * bend,
      0,
      deform(-4)
    );
    c2.drawImage(crest2(f.k), -17, -21, 34, 42);
    if (id === 6) {
      const sway = 2.5 * sin10(finPhase * 0.73 - 1.6) + 1.4 * sin10(w - 2.8) + bend * 3;
      const streamer = c2.createLinearGradient(0, -13, 0, -26);
      streamer.addColorStop(0, fin);
      streamer.addColorStop(0.46, light2);
      streamer.addColorStop(1, "#fffef3");
      c2.beginPath();
      c2.moveTo(-0.6, -h + 1);
      c2.bezierCurveTo(-4, -22, -6, -27, -15, -26 + sway * 0.6);
      c2.quadraticCurveTo(-21, -25 + sway, -24, -27 + sway);
      c2.bezierCurveTo(-19, -22 + sway, -14, -25 + sway, -10, -21);
      c2.quadraticCurveTo(-8, -19, -8, -10);
      c2.closePath();
      c2.lineWidth = 1.15;
      c2.strokeStyle = ink3;
      c2.stroke();
      c2.fillStyle = streamer;
      c2.fill();
      c2.beginPath();
      c2.moveTo(-5, -14);
      c2.quadraticCurveTo(-6, -24, -14, -25 + sway * 0.72);
      c2.lineWidth = 0.78;
      c2.strokeStyle = fin;
      c2.stroke();
      ray2("#ffffffdc", -3, -16, -6, -21, 0.57);
    }
    if (id === 8)
      for (let j = -3; j <= 3; j++) {
        const end = j * 5.5 - 3 + sin10(finPhase - 0.4 * j) * 1.6, v = -22 + abs8(j) * 2 + sin10(w * 0.4 + j);
        shape4(fin, [j * 3 - 2, -6, end, v, j * 3 + 2, -7], 1);
        ray2(light2, j * 3, -8, end, v, 0.8);
        for (let s of [0.44, 0.69, 0.85]) {
          const sx = j * 3 + (end - j * 3) * s, sy = -7 + (v + 7) * s;
          ray2(s === 0.69 ? dark : light2, sx - 0.74, sy, sx + 0.74, sy, 0.88);
        }
        ray2(
          ink3,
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
        const step4 = scale * f.size > 1.45 ? 2 : 4;
        for (let i = 0; i < 24 * density; i += step4) {
          const u = i / density - 16;
          c2.drawImage(
            body,
            i,
            0,
            step4 + 1,
            body.height,
            u,
            deform(u + 0.5 * step4 / density) - 15,
            (step4 + 1) / density,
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
    const jaw = 0.57 + f.chomp * (1.4 + sin10(w * 2));
    shape4(ink3, [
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
      ray2(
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
      const ex = d2 * head < 0 ? d2 * (5 + abs8(head) * 9) : (id === 2 || id === 6 ? 5 : 6) * head + d2 * 5, ey = -h * 0.29;
      c2.save();
      c2.translate(ex, ey);
      const radius = id === 10 ? 1.81 : id === 7 ? 3.15 : 2.57;
      c2.scale(visible * radius / 2.5, (0.65 + 0.35 * visible) * radius / 2.5);
      c2.drawImage(iris(f.k), -2.86, -2.86, 5.72, 5.72);
      c2.restore();
      const wing = f.wing, fan = [0.89, 1, 0.82, 0.79, 1.75, 0.86, 0.9, 0.7, 1.74, 0.98, 0.7, 0.95][id];
      const start = 5 * a2 + d2 * (1 - m) * 5;
      const phase = finPhase + 0.55 * d2 * (1 - m) + 0.41 * d2 * f.turn;
      const scull = sin10(phase + 0.22 * sin10(phase));
      const strokeSize = g2.fan * (1 - 0.36 * f.effort + 0.46 * bend) * (1 - wing);
      const reach = -(8 + wing * 8 + 1.45 * strokeSize * cos10(phase)) * a2 * fan + d2 * (1 - m) * (8 + 2 * scull) * visible;
      const v = 1.56 + scull * strokeSize * 1.72 + wing * 8 + deform(-4) * 0.47;
      const spread = fan * (4.1 + strokeSize * cos10(phase - 0.43) + wing * 2 + 1.16 * bend);
      const color = [0, 1, 5, 7, 8, 9].includes(id) ? fin : base;
      const blade = id === 4 || id === 10;
      const arc = (j) => start + reach * (blade ? 1 - 0.66 * j : 1 - 0.35 * j * j + 0.07 * sin10(j * 3));
      const edgeY = (j) => v + spread * (blade ? j * 0.62 : j) + strokeSize * 0.94 * (sin10(phase - j * 1.28) - sin10(phase));
      const points = [start, 0.6, start + reach * 0.72, v - 0.47];
      for (let i = 0; i <= 5; i++) points.push(arc(i / 5), edgeY(i / 5));
      points.push(start + reach * 0.34, edgeY(1) - 0.55, start, 2.85);
      c2.globalAlpha = opacity * visible * 0.88;
      const membrane = c2.createLinearGradient(
        start,
        0,
        start + reach,
        v + spread * 0.68
      );
      membrane.addColorStop(0, dark);
      membrane.addColorStop(0.37, color);
      membrane.addColorStop(0.81, (id === 4 ? fin : color) + "c0");
      membrane.addColorStop(1, light2 + "da");
      shape4(membrane, points, 0.62);
      if (detail)
        for (let j = 0; j < 5; j++) {
          const u = j / 5;
          ray2(
            id === 0 ? ink3 : light2 + "ef",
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
          ray2(
            j % 2 ? "#ffffff97" : "#15254e66",
            start,
            1 + j * 0.34,
            arc(u),
            edgeY(u),
            id === 8 ? 0.76 : 0.33
          );
        }
        ray2("#fffccebe", start, 0.67, start + reach * 0.72, v - 0.39, 0.57);
      }
      if (id === 8)
        for (let j = 0; j < 5; j++) {
          const u = j * 0.25;
          ray2(
            j % 2 ? light2 : fin,
            start,
            1 + j * 0.42,
            arc(u) + reach * (0.1 + 0.09 * cos10(j)),
            edgeY(u) + j * 0.91,
            1.14
          );
          ray2(
            ink3,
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
        const r = 0.12 + 1.07 * (0.5 + 0.5 * sin10(f.clock * 3 + i * 2)) ** 3;
        const u = cos10(f.clock * 0.66 + i * 2.1) * 21, v = sin10(f.clock * 0.66 + i * 2.1) * 17;
        c2.fillStyle = "#fffdba";
        c2.fillRect(u - 0.45, v - r, 0.9, 2 * r);
        c2.fillRect(u - r, v - 0.45, 2 * r, 0.9);
      }
    c2.restore();
  }

  // src/reefArt.ts
  var { sin: sin11, cos: cos11, abs: abs9, round, PI: PI5 } = Math;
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
    const r = randomStream(seed + 342);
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
        const left2 = -span + 0.18 * w * u;
        for (let i = 0; i <= 2 * span; i++) {
          const v = i / (span * 2 || 1), n = u - 0.22 * v + 0.07 * sin11(v * 4 + seed) + 0.025 * sin11(i * 0.52);
          const band = n < 0.02 ? 0 : n < 0.14 ? 1 : n < 0.35 ? 2 : n < 0.54 ? 3 : n < 0.72 ? 4 : 5;
          const streak = sin11(n * 32 + v * 3) > 0.92 && v < 0.76 && u > 0.25;
          dot(
            c2,
            left2 + i,
            -j,
            1,
            1,
            pal[i < 1 || i > span * 2 - 1 ? 0 : Math.min(6, band + (streak || r() > 0.984 ? 1 : 0))]
          );
        }
      }
    } else {
      c2.scale(w / 30, h / 48);
      const a2 = r() * 9 - 5, b3 = r() * 9 - 5;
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
      poly(c2, pal[1], [b3, -40, -7, -30, -3, -27, -13, -16, -6, -27, -9, -30]);
      poly(c2, pal[0], [23, -29, 15, -22, 19, -14, 10, -8, 17, -15, 12, -23]);
      poly(c2, pal[4], [12, -22, 16, -15, 9, -10, 13, -16]);
      for (let j = 0; j < 47; j++) {
        const i = r() * 36 - 19, v = -r() * 23 - 9;
        dot(c2, i, v, 1 + ~~(r() * 3), 1, r() > 0.6 ? "#b2fcff64" : "#00174669");
      }
      if (w > 14)
        for (let j = 0; j < 36; j++) {
          const i = r() * 25 - 18, v = -41 + abs9(i + 6) * 0.47 + r() * 3;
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
    const colors3 = palette2.map(
      (s) => 4278190080 | parseInt(s.slice(5) + s.slice(3, 5) + s.slice(1, 3), 16)
    );
    function node(x, y, r, depth2, bud = false) {
      const n = Math.ceil(r + 1);
      for (let j = -n; j <= n; j++)
        for (let i = -n; i <= n; i++) {
          const ax = round(x) + X + i, ay = round(y) + Y + j;
          if (ax < 0 || ax >= W || ay < 0 || ay >= H) continue;
          const k = ax + ay * W;
          const dx = ax - X - x, dy = ay - Y - y, d2 = dx * dx + dy * dy;
          if (d2 > (r + 0.86) ** 2) continue;
          const z = Math.sqrt(Math.max(0, r * r - d2));
          const height = 3 + depth2 * 12 + z + (bud ? 1 : 0);
          if (zBuffer[k] > height) continue;
          zBuffer[k] = height;
          const light2 = (z * 0.73 - dx * 0.55 - dy * 0.66) / r;
          const band = light2 < -0.1 ? 0 : light2 < 0.31 ? 1 : light2 < 0.65 ? 2 : light2 < 0.92 ? 3 : 4;
          const tone = z === 0 ? 0 : bud ? dy < -0.48 ? 6 : dy < 0.8 ? 5 : 4 : Math.min(5, band + (depth2 === 0 ? -1 : depth2 - 1));
          pixels3[k] = colors3[Math.max(0, tone)];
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
          Math.min(1.33, angle + bend * u + 0.16 * sin11(u * 5 + n))
        );
        x += sin11(a2);
        y -= cos11(a2);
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
        (purple ? 29 : 32) - abs9(i) * 3.2,
        i * (purple ? 0.54 : 0.43),
        purple ? 4 : 3,
        0
      );
    for (let i = -2; i <= 2; i++)
      fork(i * 4, -2, 23 - abs9(i) * 2, i * 0.55 + (rand() - 0.5) * 0.22, 3, 1);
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
    const r = randomStream(456 + k);
    for (let j = 0; j < 15; j++) {
      const x = (r() - 0.5) * (k % 3 === 2 ? 91 : 53), y = 1 + round(r() * 6);
      const radius = 1 + round(r() * 4);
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
  var palettes2 = [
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
    const kelp2 = k === 4, p = palettes2[kelp2 ? 1 : 0];
    const current2 = time * 1.46 + phase;
    const count2 = kelp2 ? 9 : 15;
    for (let n = 0; n < count2; n++) {
      const d2 = n % 2 ? 1 : -1, idx = n >> 1, s = sin11(n * 37.15), lateral = d2 * (0.5 + 0.5 * s);
      const h = round(
        (kelp2 ? 143 : 139) - idx * (kelp2 ? 14 : 10) - abs9(lateral) * 16 + 9 * cos11(n * 7)
      );
      const spread = d2 * (8 + idx * (kelp2 ? 6 : 4) + s * 7);
      const shade3 = n < 4 ? 0 : n < 9 ? 1 : 2;
      const curl = n * 2.9;
      for (let j = 0; j < 2 * h; j++) {
        const u = j / (2 * h), y = 2 * Y - j;
        const flow = sin11(current2 - 1.72 * u + n * 0.13) + 0.34 * sin11(time * 2.26 + phase * 0.56 - 3 * u + curl);
        const x = round(
          2 * (X + d2 * (idx * 1.6 + 1) + spread * u ** 1.74 + u * (h * 0.103 * flow + (kelp2 ? 4 : 7) * sin11(j * 0.0435 + curl + current2 * 0.47)))
        );
        const twist = cos11(j * 0.042 + curl + 0.69 * flow);
        const r = kelp2 ? 2 : Math.max(
          1,
          round(
            (4.6 + 6.3 * abs9(twist)) * sin11(PI5 * (0.07 + 0.93 * u)) ** 0.64
          )
        );
        const level = shade3 + Math.floor(u * 1.95);
        if (kelp2 && j > 8 && (j + n * 7) % 17 === 0) {
          const side = (j + n * 7) % 34 === 0 ? 1 : -1;
          const len = (24 + 7 * cos11(j * 0.03 + curl)) * Math.min(1, (1 - u) * 6);
          for (let a2 = 0; a2 <= len; a2++) {
            const v = a2 / len, ax = x + side * a2;
            if (ax < 0 || ax >= LW) continue;
            const ay = y - round(
              a2 * (0.93 + 0.21 * flow + 0.23 * side * twist) - 4 * sin11(PI5 * v)
            );
            const radius = round(5.4 * sin11(v * PI5) ** 0.71);
            for (let b3 = -radius; b3 <= radius; b3++) {
              if (ay + b3 < 0 || ay + b3 >= LH) continue;
              const tone = b3 === -radius ? 5 : b3 === 0 ? 4 : b3 === radius ? 0 : b3 < 0 ? 3 : 2;
              buf[(ay + b3) * LW + ax] = p[level + tone];
            }
          }
        }
        for (let a2 = -r; a2 <= r; a2++) {
          if (x + a2 < 0 || x + a2 >= LW) continue;
          const v = a2 / r;
          const tone = kelp2 ? a2 === -2 ? 4 : a2 === 0 ? 3 : 1 : a2 === r ? 0 : a2 === -r ? 4 : abs9(v + 0.27 * twist) < 0.1 ? 5 : v < -0.56 ? 4 : v < 0 ? 3 : v < 0.58 ? 2 : 1;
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
      c2.ellipse(8 - j * 3, 3, w * (1.37 - j * 0.33), 9 - j * 2, 0, 0, 2 * PI5);
      c2.fill();
    }
    if (k % 3 === 1) c2.drawImage(grass(k, t, phase), -X, -Y, W, H);
    c2.drawImage(sprite(k), -X, -Y);
    c2.restore();
  }

  // src/seabed.ts
  var { sin: sin12, cos: cos12, PI: PI6 } = Math;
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
    const sheet3 = document.createElement("canvas");
    sheet3.width = W3;
    sheet3.height = H3;
    const b3 = sheet3.getContext("2d");
    b3.imageSmoothingEnabled = false;
    const art = w > h ? wide : deep;
    b3.drawImage(art, 0, 0, W3, H3 * (art === wide ? 0.76 : 0.84));
    const fade = b3.createLinearGradient(0, 0, 0, H3);
    fade.addColorStop(0, "#2dfbff2b");
    fade.addColorStop(0.28, "#0649ab10");
    fade.addColorStop(0.46, "#0759ba20");
    fade.addColorStop(0.58, "#0572ae83");
    fade.addColorStop(0.67, "#0265ac");
    fade.addColorStop(1, "#08457d");
    b3.fillStyle = fade;
    b3.fillRect(0, 0, W3, H3);
    b3.globalCompositeOperation = "destination-out";
    const mask3 = b3.createLinearGradient(0, 0.48 * H3, 0, 0.69 * H3);
    mask3.addColorStop(0, "#0000");
    mask3.addColorStop(1, "#000");
    b3.fillStyle = mask3;
    b3.fillRect(0, 0, W3, H3);
    b3.globalCompositeOperation = "destination-over";
    b3.drawImage(sand, 0, 0, W3, H3);
    b3.globalCompositeOperation = "source-over";
    const shade3 = b3.createLinearGradient(0, H3 * 0.61, 0, H3);
    shade3.addColorStop(0, "#08518b00");
    shade3.addColorStop(0.36, "#0b92a116");
    shade3.addColorStop(0.81, "#dc82341e");
    shade3.addColorStop(1, "#00447554");
    b3.fillStyle = shade3;
    b3.fillRect(0, 0, W3, H3);
    let seed = 218;
    function random4() {
      return (seed = seed * 16807 % 2147483647) / 2147483647;
    }
    for (let n = 0; n < W3 * 2.1; n++) {
      const x = Math.floor(random4() * W3), v = random4(), y = Math.floor((0.61 + 0.39 * v) * H3);
      const s = 1 + Math.floor(v * random4() * 4);
      b3.fillStyle = n % 3 === 0 ? "#5c49653d" : "#1264822e";
      b3.fillRect(x, y, s + 1, 1);
      b3.fillStyle = n % 3 === 0 ? "#ffdc9ba0" : "#ffffd989";
      b3.fillRect(x - 1, y - 1, s, 1);
    }
    for (let i = 0; i < 24; i++) {
      const v = random4(), x = random4() * W3, y = (0.68 + 0.32 * v) * H3;
      b3.save();
      b3.translate(x, y);
      b3.scale((0.24 + v) * H3 / 920, (0.24 + v) * H3 / 920);
      b3.fillStyle = "#194e7038";
      b3.fillRect(-6, 0, 16, 3);
      b3.rotate(random4() - 0.5);
      for (let j = -3; j <= 3; j++) {
        b3.fillStyle = j % 2 ? "#ffdda1" : "#e7987c";
        b3.fillRect(j * 2, -8 + Math.abs(j), 2, 9 - Math.abs(j) * 1.6);
        b3.fillStyle = "#fff8ce";
        b3.fillRect(j * 2, -8 + Math.abs(j), 2, 2);
      }
      b3.restore();
    }
    for (let i = 0; i < 2; i++) {
      b3.save();
      b3.translate(i ? W3 : 0, H3);
      b3.scale(i ? -1 : 1, 1);
      const scale = Math.min(H3 / 720, W3 / 424);
      for (let j = 0; j < 7; j++) {
        const x = (j * 15 - 12) * scale, y = scale * (-24 + 4 * j + 6 * sin12(j * 4));
        ornament(b3, j % 3 === 0 ? 5 : 2, x, y, scale * (1.33 - j * 0.15), 0);
      }
      for (let j = 0; j < 3; j++)
        ornament(
          b3,
          j === 0 ? i ? 0 : 3 : 2,
          scale * (18 + 32 * j),
          -4 * scale,
          scale * (0.83 - j * 0.21),
          0
        );
      b3.restore();
    }
    backdrops.set(mini, sheet3);
    c2.drawImage(sheet3, 0, 0, w, h);
  }
  function shafts(c2, t, w, h) {
    c2.save();
    c2.globalCompositeOperation = "screen";
    const beam = c2.createLinearGradient(0, 0, 0, h * 0.88);
    beam.addColorStop(0, "#adfff8");
    beam.addColorStop(0.35, "#62eef593");
    beam.addColorStop(1, "#3b95f900");
    for (let j = 0; j < 19; j++) {
      const x = (j * 0.081 - 0.29) * w + sin12(t * 0.41 + j * 0.7) * w * 0.027;
      const drift = h * (-0.13 + 0.056 * sin12(t * 0.44 + j * 0.25)) - (x - w * 0.5) * 0.18;
      const size = 2 + w * (6e-3 + 0.026 * (1 + cos12(j * 3.75 + t * 0.34)));
      for (let i = 0; i < 2; i++) {
        const r = i ? size * 0.35 : size;
        c2.globalAlpha = (i ? 0.083 : 0.052) * (1 + 0.7 * sin12(j * 9 + t * 0.67));
        c2.fillStyle = beam;
        c2.beginPath();
        c2.moveTo(x - r, 0);
        c2.lineTo(x + r, 0);
        c2.lineTo(x - drift + r * 2.2, h * 0.88);
        c2.lineTo(x - drift - r * 2.2, h * 0.88);
        c2.closePath();
        c2.fill();
      }
    }
    c2.restore();
  }
  function caustics(c2, t, w, h, top2) {
    c2.save();
    c2.globalCompositeOperation = "screen";
    const step4 = Math.max(w / 13, h * 0.086);
    const depth2 = h * (1 - top2);
    const cols2 = Math.ceil(w / step4) + 2;
    function point2(i, j) {
      const a2 = i * 3.26 + j * 6.74, b3 = j * 0.73 + i * 1.6;
      const u = (j + 0.18 * sin12(t * 0.97 + a2) + 0.14 * cos12(b3 - t * 0.59)) / 7;
      return [
        (i - 0.5 + j % 2 * 0.5 + 0.24 * sin12(t * 0.74 + b3) + 0.13 * cos12(a2 - t * 1.23)) * step4,
        h * top2 + depth2 * (0.44 * u + 0.56 * u * u)
      ];
    }
    let last2 = Array.from({ length: cols2 }, (_, i) => point2(i, 0));
    for (let j = 1; j <= 8; j++) {
      const row = Array.from({ length: cols2 }, (_, i) => point2(i, j));
      for (let i = 1; i < cols2 - 1; i++) {
        const [x, y] = row[i];
        for (const k of [0, 1]) {
          const [u, v] = last2[i + k - 1 + j % 2];
          const glow2 = 0.5 + 0.5 * sin12(t * 1.32 + i * 7.2 + j * 4.68 + k * 2.76);
          c2.beginPath();
          c2.moveTo(x, y);
          c2.quadraticCurveTo(
            (x + u) * 0.5 + step4 * 0.16 * sin12(j * 3 + t + i),
            (y + v) * 0.5 + depth2 * 0.023 * cos12(i * 4 - t + k),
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
      const y = h - (j * 59 + t * (3 + u * 10)) % h, x = j * 127.3 % w + sin12(t * 0.61 + j + y * 0.013) * (5 + u * 8);
      c2.globalAlpha = (0.27 + 0.21 * cos12(t * 1.5 + j)) * (0.62 + u);
      if (j % 9 === 0) {
        const r = 1.15 + 2.3 * (0.5 + 0.5 * sin12(j * 6.7));
        c2.beginPath();
        c2.arc(x, y, r, 0, 2 * PI6);
        c2.strokeStyle = "#87ffff";
        c2.lineWidth = 0.65;
        c2.stroke();
        c2.fillStyle = "#ffffff";
        c2.fillRect(x - r * 0.65, y - r * 0.76, 1.22, 1.12);
      } else {
        c2.fillStyle = "#b7faff";
        c2.fillRect(x, y, 0.72 + u, 0.72 + u);
      }
    }
    c2.restore();
  }

  // src/patrol.ts
  var { sin: sin13, cos: cos13 } = Math;
  function whalePose(t) {
    const p = t * 0.255 - 0.46;
    return {
      x: 202 - 79 * sin13(p),
      phase: p,
      depth: cos13(p),
      lift: sin13(t * 0.64) * 5 + sin13(p * 2) * 5
    };
  }

  // src/feeding.ts
  var { abs: abs10, sin: sin14, cos: cos14, hypot: hypot3, exp: exp2, random: random2, min, max: max3 } = Math;
  var newChase = () => ({
    target: null,
    bites: 0,
    rest: 0,
    pause: 0,
    dir: 1
  });
  function formation(t, id, j) {
    const a2 = t * (0.35 + id * 0.055) + id * 2.55 - j * 0.054, phase = j * 8.9;
    const x = 405 * (0.5 + 0.36 * sin14(a2)) + cos14(phase) * 22;
    let y = [0.32, 0.68, 0.55][id] * 720 + sin14(a2 * 2 + id) * 52.56 + sin14(phase) * 36 + sin14(t * 2 + phase) * 2;
    if (id === 2) y += clamp((140 - abs10(x - whalePose(t).x)) / 86, 0, 1) * 51;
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
      const count2 = this.main ? 12 : Math.min(10, 2 + fish.length * 2);
      if (!this.main && !fish.length) {
        this.message = "\u7A7A\u7F38 \xB7 \u5148\u653E\u5165\u5C0F\u9C7C";
        return false;
      }
      if (!this.main && fish.every((f) => this.state(f).rest > 0)) {
        this.message = "\u5C0F\u9C7C\u5403\u9971\u5566\uFF0C\u4F11\u606F\u4E00\u4F1A\u513F";
        return false;
      }
      if (this.food.length >= count2 * 2) {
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
          (a2, b3) => hypot3(a2.x - x, a2.y - 80) - hypot3(b3.x - x, b3.y - 80)
        );
        for (const f of this.scouts) {
          const u = min(1, f.returning / 4), mix3 = u * u * (3 - 2 * u), home = formation(time, f.id, f.j);
          for (const key2 of ["x", "y", "face", "pitch"])
            f[key2] += (home[key2] - f[key2]) * mix3;
          f.returning = 0;
        }
        this.scouts.push(...candidates.slice(0, max3(0, 16 - this.scouts.length)));
      }
      const dropX = clamp(x, this.main ? 16 : 54, this.main ? 389 : 351);
      this.effects.push({ x: dropX, y: 82, kind: "surface", age: 0 });
      for (let i = 0; i < count2; i++) {
        const spread = (i + random2()) / count2 - 0.5;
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
      s.rest = max3(0, s.rest - dt);
      s.pause = max3(0, s.pause - dt);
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
          if (small && bottomDweller(baseId(f.k)) && (p2.y < 364 || fixedShell(baseId(f.k)) && abs10(x - p2.x) * ratio > 42))
            continue;
          if (p2.age < 0.15 || p2.y > (small ? 472 : 545)) continue;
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
      if (p.y > (small ? 480 : 550)) {
        s.target = null;
        return;
      }
      const dx = (p.x - x) * ratio, dy = p.y - y, dist = hypot3(dx, dy) || 1e-3;
      const radius = small ? min(1.48, ratio * 1.04) * 28 * f.size * f.density : 7;
      const threshold2 = small ? 10 : 5;
      const toward = dx * f.face;
      if (dist < radius + threshold2 && (small && bottomDweller(baseId(f.k)) || toward >= -3 || dist < threshold2) && dy < radius * 0.8 + threshold2) {
        this.bite(s, p, x, f);
        return { x: s.dir * 20, y: 16 };
      }
      const speed = small ? 129 + entries[baseId(f.k)].speed : 151;
      const v = min(speed, 45 + dist * 1.5);
      let vx = dx / dist * v, vy = dy / dist * v + p.speed * 0.67;
      for (const b3 of group) {
        if (b3 === f) continue;
        const u = (x - px(b3)) * ratio, h = y - py(b3), r = hypot3(u, h) || 1, space = small ? 51 : 16;
        if (r < space) {
          const push = (space - r) * min(1, dist / 64) * (small ? 2.6 : 4);
          vx += u / r * push;
          vy += h / r * push;
        }
      }
      return { x: vx / ratio / (small ? 0.86 : 1), y: vy / (small ? 1.735 : 1) };
    }
    step(dt, t, group, ratio) {
      this.cooldown = max3(0, this.cooldown - dt);
      for (const p of this.food) {
        p.age += dt;
        if (p.age < 0) continue;
        p.vx *= exp2(-dt * 2.1);
        p.x = clamp(
          p.x + dt * (p.vx + 7 * sin14(p.age * 2 + p.seed) + 3 * cos14(t)),
          this.main ? 12 : 52,
          this.main ? 393 : 353
        );
        p.y += dt * (p.speed * (1 - exp2(-p.age * 3)) + 5 * sin14(p.seed + p.age * 3));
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
        const a2 = 1 - exp2(-dt * (steer ? 6 : 3));
        f.vx += ((steer?.x ?? clamp((home.x - f.x) * 2, -170, 170)) - f.vx) * a2;
        f.vy += ((steer?.y ?? clamp((home.y - f.y) * 2, -180, 180)) - f.vy) * a2;
        f.x = clamp(f.x + dt * f.vx, 6, 399);
        f.y = clamp(f.y + dt * f.vy, 72, 630);
        f.face += (Math.tanh(f.vx / 15) - f.face) * a2;
        f.pitch += (Math.atan2(f.vy, abs10(f.vx) * ratio + 20) * f.face - f.pitch) * a2;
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
  function drawFood(c2, water4, w, h, t, show) {
    const scale = h === 720 ? 1 : 0.42;
    c2.save();
    for (const p of water4.food) {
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
    for (const e of water4.effects) {
      const x = w * e.x / 405, y = h * e.y / 720, a2 = e.age;
      c2.globalAlpha = 1 - a2 / 1.05;
      if (e.fish && a2 < 0.16) {
        const f = e.fish, small = !water4.main;
        const cx = small ? 28.35 + 0.86 * f.x : f.x, cy = small ? 122.4 + (f.y - 135) * 1.735 : f.y;
        const dist = small ? f.size * f.density * 27 * min(1.48, w / 390) : 7;
        const u = a2 / 0.16, blend = u * u * (3 - 2 * u);
        const mx = cx * w / 405 + cos14(f.pitch) * f.face * dist, my = cy * h / 720 + sin14(f.pitch) * f.face * dist;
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
            let r = (a2 * 65 + 5) * (1 + i * 0.46) * scale;
            c2.beginPath();
            c2.ellipse(x, y, r, r * 0.17, 0, 0, 6.29);
            c2.stroke();
          }
        for (let i = 1; i <= 6; i++) {
          c2.beginPath();
          c2.arc(
            x + sin14(i * 4) * a2 * 34 * scale,
            y - (e.kind === "surface" ? sin14(a2 * 5) * 18 : i * a2 * 8) * scale,
            (1 + i % 3) * scale,
            0,
            6.29
          );
          c2.stroke();
        }
      }
    }
    if (show && h === 720 && (t - water4.last > 5 || water4.message)) {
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
        t - water4.last < 2 && water4.message ? water4.message : "\u8F7B\u70B9\u6C34\u9762 \xB7 \u6492\u9C7C\u98DF",
        w / 2,
        104
      );
    }
    c2.restore();
  }

  // src/whale.ts
  var { sin: sin15, cos: cos15, atan2, hypot: hypot4, max: max4, min: min2, PI: PI7 } = Math;
  var W2 = 380;
  var H2 = 170;
  var surface = document.createElement("canvas");
  surface.width = W2;
  surface.height = H2;
  var ctx = surface.getContext("2d");
  var frame2 = ctx.createImageData(W2, H2);
  var pixels = new Uint32Array(frame2.data.buffer);
  var depth = new Float32Array(W2 * H2);
  var rgb2 = (r, g2, b3) => 4278190080 | min2(255, b3) << 16 | min2(255, g2) << 8 | min2(255, r);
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
      const a2 = profile[max4(0, h - 1)] ?? profile[0], b3 = profile[h] ?? profile[profile.length - 1];
      const height = a2[1] + (b3[1] - a2[1]) * (x - a2[0]) / (b3[0] - a2[0] || 1);
      const q = y / height + 0.032 * sin15(i * 0.12) + 0.012 * cos15(i * 0.51);
      let color = q > 0.34 ? q > 0.75 ? rgb2(149, 203, 223) : rgb2(213, 238, 242) : q > 0.22 ? rgb2(113, 185, 212) : q > 0.09 ? rgb2(39, 131, 177) : q < -0.52 ? rgb2(14, 61, 112) : q < -0.17 ? rgb2(17, 78, 134) : rgb2(21, 98, 148);
      const row = Math.floor((y + 40) / 8), col = Math.floor((i + row % 2 * 6) / 12);
      const u = (i + row % 2 * 6) % 12 - 5.5 + 1.3 * sin15(3 * row + col), v = (y + 40) % 8 - 4 + sin15(col * 8 + row);
      if (q < 0.24) {
        if ((i + Math.round(y * 0.13) + 100) % 24 <= 1) color = rgb2(43, 128, 170);
        if (Math.abs((y + 40) % 16 - 8) < 0.7) color = rgb2(48, 124, 166);
        if (Math.abs(q + 0.17) < 0.035 && x > -86) color = rgb2(65, 158, 194);
        if (u * u + v * v < 6.9) color = rgb2(71, 158, 189);
        if (u * u + v * v < 3.2 + 1.95 * sin15(row * 8 + col))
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
  function tri(a2, b3, c2, fin = false) {
    const bx = b3.x - a2.x, by = b3.y - a2.y, cx = c2.x - a2.x, cy = c2.y - a2.y, det = bx * cy - by * cx;
    if (Math.abs(det) < 1e-3) return;
    const x0 = max4(0, Math.floor(min2(a2.x, b3.x, c2.x))), x1 = min2(W2 - 1, Math.ceil(max4(a2.x, b3.x, c2.x)));
    const y0 = max4(0, Math.floor(min2(a2.y, b3.y, c2.y))), y1 = min2(H2 - 1, Math.ceil(max4(a2.y, b3.y, c2.y)));
    for (let y = y0; y <= y1; y++)
      for (let x = x0; x <= x1; x++) {
        const u = ((x - a2.x) * cy - (y - a2.y) * cx) / det, v = ((y - a2.y) * bx - (x - a2.x) * by) / det, w = 1 - u - v;
        if (u < -1e-4 || v < -1e-4 || w < -1e-4) continue;
        const z = w * a2.z + u * b3.z + v * c2.z, k = y * W2 + x;
        if (z <= depth[k]) continue;
        depth[k] = z;
        const i = Math.round(w * a2.s + u * b3.s + v * c2.s) + 132, j = Math.round(w * a2.h + u * b3.h + v * c2.h) + 40;
        let base = fin ? rgb2(24, 101, 156) : skin2[j * 256 + i];
        if (fin) {
          const d2 = Math.abs(w * a2.d + u * b3.d + v * c2.d);
          const f = d2 > 3 ? d2 : j + 86;
          const r = Math.floor(f / 7);
          const du = (i + r % 2 * 4) % 9 - 4, dv = f % 7 - 3;
          base = rgb2(18, 76, 133);
          if ((i + r * 2) % 13 === 0) base = rgb2(32, 103, 154);
          if (du * du + dv * dv < 3.1) base = rgb2(72, 157, 189);
          if (du * du + dv * dv < 1.48) base = rgb2(151, 221, 231);
          if (d2 > 82 || j < -10 || i > 281) base = rgb2(69, 158, 201);
        }
        if (!fin && j < 39) {
          const d2 = w * a2.d + u * b3.d + v * c2.d;
          if (i < 10 && j < 37 || j < 25 && Math.abs(d2) < 20) {
            const row = Math.round(d2 / 8), v2 = d2 - row * 8, u2 = (i + 64 + row % 2 * 5) % 11 - 5;
            base = u2 * u2 + v2 * v2 < 3.4 ? rgb2(189, 226, 238) : rgb2(17, 83, 141);
          }
        }
        const light2 = w * a2.l + u * b3.l + v * c2.l;
        pixels[k] = rgb2(
          (base & 255) * light2,
          (base >> 8 & 255) * light2,
          (base >> 16 & 255) * light2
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
      const yaw = atan2(-0.59 * sin15(q), cos15(q)) + 0.07 * sin15(t * 2.25 - s * 0.024) + 0.43 * (max4(0, s + 45) / 210) ** 2 * sin15(t * 2.25 - s * 0.029);
      const dx = cos15(yaw), dz = sin15(yaw);
      sections.push({ x, z, dx, dz });
      x += dx;
      z += dz;
    }
    const origin2 = sections[132];
    function vert(s, h, d2, l) {
      const section = sections[s + 132], zz = section.z - origin2.z + section.dx * d2;
      return {
        x: W2 / 2 + section.x - origin2.x - section.dz * d2,
        y: H2 / 2 + h + zz * 0.115 + s * 0.038 * sin15(t * 0.65) + 2 * sin15(t * 1.6 - s * 0.015),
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
        const theta = k * PI7 / 16, up = cos15(theta), d2 = sin15(theta);
        const shine2 = 0.17 * max4(
          0,
          sin15(s * 0.12 + up * 6 + t * 0.95) + cos15(s * 0.07 - d2 * 5 - t * 1.35) - 0.8
        );
        ring4.push(
          vert(
            s,
            -radius * up,
            width * d2,
            0.9 + 0.31 * up + 0.13 * Math.abs(d2) + shine2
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
      const flap = sin15(t * 1.55 + side * 0.38) * 6;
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
      surface,
      pose2.x - W2 * scale / 2,
      (full ? 344 : 115) + pose2.lift * (full ? 2 : 1) - H2 * scale / 2,
      W2 * scale,
      H2 * scale
    );
    c2.restore();
  }

  // src/ocean.ts
  var { sin: sin16, cos: cos16, PI: PI8 } = Math;
  var bg = new Image();
  var wide2 = new Image();
  wide2.src = "assets/panorama.png";
  bg.src = "assets/ocean.png";
  function school(water4, c2, t, id, height, width) {
    const full = height === 720, near = id === 1;
    for (let j = 0; j < (near ? 19 : 14); j++) {
      let mix4 = function(k) {
        return scout ? scout[k] + (home[k] - scout[k]) * blend : home[k];
      };
      var mix3 = mix4;
      const home = formation(t, id, j), scout = water4.scouts.find((f) => f.id === id && f.j === j);
      const u = Math.min(1, (scout?.returning ?? 0) / 4), blend = u * u * (3 - 2 * u);
      const x = mix4("x") * width / 405, y = mix4("y") * height / 720, phase = j * 8.9;
      const size = (0.85 + sin16(j * 18) * 0.17) * (full ? 1.3 : 0.68) * (near ? 1.1 : 0.81);
      c2.save();
      c2.translate(x, y);
      c2.scale(size, size);
      const face2 = mix4("face");
      c2.rotate(mix4("pitch"));
      c2.scale(Math.sign(face2) * (0.26 + 0.74 * Math.abs(face2)), 1);
      const flick = sin16(phase + t * 10) * 1.8;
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
  function ocean(c2, g2, full = false, span = 357) {
    const width = full ? c2.canvas.width / 2 : span, height = full ? 720 : span > 400 ? 176 : 145, t = g2.time;
    c2.save();
    if (!full) {
      c2.translate(24, span > 400 ? 12 : 43);
      c2.beginPath();
      c2.roundRect(0, 0, width, height, [23, 23, 2, 2]);
      c2.clip();
    }
    c2.imageSmoothingEnabled = true;
    if (!full && span > 400)
      c2.drawImage(
        wide2,
        0,
        wide2.height * 0.24,
        wide2.width,
        wide2.height * 0.46,
        0,
        0,
        width,
        height
      );
    else c2.drawImage(width > height ? wide2 : bg, 0, 0, width, height);
    shafts(c2, t, width, height);
    caustics(c2, t, width, height, 0.865);
    school(g2.mainWater, c2, t, 0, height, width);
    school(g2.mainWater, c2, t, 2, height, width);
    c2.save();
    if (!full)
      c2.translate(
        span > 400 ? whalePose(t).x * (span / 405 - 1) : -24,
        span > 400 ? -27 : -43
      );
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
      c2.fillRect(width - 74, height - 26, 69, 22);
      c2.font = 'bold 12px "Microsoft YaHei"';
      c2.textAlign = "center";
      c2.textBaseline = "middle";
      c2.fillStyle = "#fff7ce";
      c2.fillText("\u5168\u5C4F\u89C2\u8D4F", width - 40, height - 15);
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

  // src/life/archiveView.ts
  var blue = "#103757";
  var mint3 = "#89ebdf";
  var muted = "#97bcd3";
  var serial = (id) => "#" + String(id).padStart(4, "0");
  function date(ms) {
    const d2 = new Date(ms);
    return [d2.getFullYear(), d2.getMonth() + 1, d2.getDate()].map((n) => String(n).padStart(2, "0")).join(".");
  }
  function archiveView(c2, g2, bg2) {
    const a2 = g2.atlas.archive, t = g2.time, item = a2.selected;
    const location2 = (uid) => a2.slots.has(uid) ? "\u5C55\u7F38 " + (a2.slots.get(uid) + 1) : "\u6682\u517B\u7BB1";
    c2.save();
    c2.translate(screenFit.width / 2 - 540, 0);
    function plate2(x, y, w, h, fill, border) {
      step(c2, x, y, w, h, border, 7);
      step(c2, x + 2, y + 2, w - 4, h - 4, fill, 5);
    }
    function button5(x, y, w, str, on = false) {
      plate2(x, y, w, 48, on ? brass : blue, on ? "#fff0b2" : "#427697");
      label(c2, str, x + w / 2, y + 24, 19, on ? ink : cream);
    }
    plate2(0, 26, 1080, 650, "#061e3b", brass);
    button5(23, 48, 132, "\u2039 \u56FE\u9274");
    label(c2, "\u4E2A\u4F53\u6863\u6848", 540, 72, 30, cream);
    label(
      c2,
      "\u9986\u85CF  " + (g2.save.individuals?.length ?? 0) + "  \u53EA",
      966,
      72,
      20,
      mint3
    );
    ["\u5168\u90E8", "\u672C\u7269\u79CD", "\u5728\u5C55", "\u6682\u517B"].forEach((name, j) => {
      if (j === 1 && g2.atlas.index === total) return;
      button5(536 + j * 129, 123, 122, name, j === a2.filter);
    });
    a2.items.slice(a2.page * 6, a2.page * 6 + 6).forEach((b3, i) => {
      const y = 188 + i * 68, active = i === a2.row, tone2 = accents[morphOf(b3.kind)];
      plate2(
        536,
        y,
        510,
        60,
        active ? "#205471" : "#102f4d",
        active ? brass : "#214969"
      );
      box(c2, 546, y + 12, 4, 36, tone2);
      label(c2, serial(b3.uid), 590, y + 30, 17, muted);
      label(c2, entries[baseId(b3.kind)].name, 714, y + 20, 18, cream);
      label(c2, morphName(b3.kind), 714, y + 42, 15, tone2);
      label(
        c2,
        b3.score ? b3.score + " \u5206" : "\u672A\u8BC4\u7EA7",
        857,
        y + 30,
        18,
        b3.score ? brass : muted
      );
      label(c2, location2(b3.uid), 978, y + 30, 18, mint3);
    });
    button5(536, 604, 144, "\u2039 \u4E0A\u4E00\u9875");
    button5(902, 604, 144, "\u4E0B\u4E00\u9875 \u203A");
    label(
      c2,
      a2.page + 1 + " / " + a2.pages + "   \xB7   " + a2.items.length + " \u53EA",
      791,
      628,
      18,
      cream
    );
    if (!item) {
      label(c2, "\u6682\u65E0\u7B26\u5408\u6761\u4EF6\u7684\u4E2A\u4F53", 791, 365, 21, muted);
      label(c2, "\u9493\u83B7\u540E\u9009\u62E9\u5E26\u56DE\uFF0C\u6216\u9886\u53D6\u7E41\u80B2\u5E7C\u4F53", 266, 361, 21, cream);
      label(c2, "\u653E\u751F\u53EA\u4FDD\u7559\u56FE\u9274\u548C\u6700\u9AD8\u5206\u8BB0\u5F55", 266, 402, 18, mint3);
      c2.restore();
      return;
    }
    const k = item.kind, tone = accents[morphOf(k)], id = baseId(k), p = item.prize;
    plate2(24, 122, 486, 463, blue, tone);
    c2.save();
    c2.beginPath();
    c2.rect(30, 128, 474, 222);
    c2.clip();
    c2.drawImage(bg2, 30, 128, 474, 222);
    c2.translate(30, 128);
    light(c2, t, 474, 222);
    sampleSwim(a2.model, t, 1, item.uid * 0.8);
    const bed2 = bottomDweller(id);
    paintFish(
      c2,
      a2.model,
      237 + (bed2 ? 0 : 15 * Math.sin(t)),
      bed2 ? 152 : 118 + 4 * Math.sin(t * 1.7),
      id === 6 ? 2.95 : 3.5
    );
    c2.restore();
    step(c2, 41, 139, 105, 34, "#062040df", 4);
    label(c2, serial(item.uid), 93, 156, 20, cream);
    step(c2, 386, 139, 100, 34, "#062040df", 4);
    label(c2, morphName(k), 436, 156, 19, tone);
    label(c2, kinds[k], 267, 379, 25, tone);
    label(
      c2,
      location2(item.uid) + "    \xB7    " + (item.score ? ranks[quality(item.score)] + "   " + item.score + " / 1000" : "\u672A\u8BC4\u7EA7"),
      267,
      416,
      20,
      cream
    );
    box(c2, 50, 442, 434, 2, "#35607c");
    label(
      c2,
      item.source + (p?.zone != null ? " \xB7 " + seas[p.zone] : ""),
      155,
      471,
      18,
      mint3
    );
    label(
      c2,
      item.at ? date(item.at) : item.source === "\u5F00\u9986\u8D60\u9001" ? "\u5F00\u9986\u9996\u65E5" : "\u65E5\u671F\u672A\u77E5",
      392,
      471,
      18,
      muted
    );
    if (p) {
      ["\u7269\u79CD", "\u82B1\u8272", "\u54C1\u76F8", "\u9493\u6280"].forEach((name, j) => {
        label(c2, name, 105 + j * 108, 512, 16, muted);
        label(
          c2,
          String([p.species, p.colour, p.form, p.skill][j]),
          105 + j * 108,
          547,
          22,
          cream
        );
      });
    } else if (item.parents) {
      label(
        c2,
        item.parentUids ? item.parents.map(
          (k2, i) => serial(item.parentUids[i]) + " " + entries[baseId(k2)].name
        ).join(" \xD7 ") : "\u4EB2\u672C\u82B1\u8272   " + item.parents.map(morphName).join(" \xD7 "),
        267,
        517,
        18,
        cream
      );
      label(c2, item.origin ?? "", 267, 551, 17, tone);
    } else
      label(
        c2,
        item.source === "\u5F00\u9986\u8D60\u9001" ? "\u5F00\u9986\u4F19\u4F34   \xB7   \u4E0D\u8BA1\u5165\u56FE\u9274\u8FDB\u5EA6" : "\u65E9\u671F\u8BB0\u5F55\u672A\u4FDD\u5B58\u6765\u6E90\u548C\u8BC4\u5206\u660E\u7EC6",
        267,
        530,
        18,
        muted
      );
    button5(24, 604, 486, "\u67E5\u770B\u8BE5\u82B1\u8272\u56FE\u9274  \u203A", true);
    c2.restore();
  }

  // src/hatchery/art.ts
  var aqua3 = "#85f4e3";
  var muted2 = "#a7ccdf";
  var navy3 = "#071d3b";
  function panel2(c2, x, y, w, h, border = "#4985a0", fill = "#0e3456") {
    step(c2, x, y + 4, w, h, "#041329", 8);
    step(c2, x, y, w, h, border, 8);
    step(c2, x + 3, y + 3, w - 6, h - 6, fill, 6);
    box(c2, x + 10, y + 4, w - 20, 2, "#ffffff26");
  }
  function button(c2, x, y, w, h, str, hot = false) {
    panel2(c2, x, y, w, h, hot ? "#fff3ad" : "#4b91ad", hot ? brass : "#134368");
    label(c2, str, x + w / 2, y + h / 2, hot ? 23 : 20, hot ? ink : cream);
  }
  var sprites = Array.from({ length: 9 }, () => new Fish(0, 0, 0, 1));
  function swim(c2, i, k, x, y, t, size, dir = 1) {
    const f = sprites[i];
    f.k = k;
    f.size = 1;
    f.pitch = 0.045 * Math.cos(t * 1.4 + i);
    f.effort = 0.52;
    sampleSwim(f, t, dir, i * 2, size < 1);
    paintFish(c2, f, x, y, size * (baseId(k) === 6 ? 0.79 : 1));
  }
  var numberTag = (uid) => "#" + String(uid).padStart(4, "0");

  // src/life/individuals.ts
  function register(s, kind, source, data2 = {}) {
    const items2 = s.individuals ??= [];
    const uid = items2.length + 1;
    items2.push({
      uid,
      kind,
      source,
      score: data2.prize?.score ?? 0,
      at: source === "\u65E7\u6863\u8FC1\u5165" || source === "\u5F00\u9986\u8D60\u9001" ? void 0 : Date.now(),
      ...data2
    });
    return uid;
  }
  function restoreIndividuals(s, starters2) {
    if (s.individuals) return;
    s.individuals = [];
    const remaining = s.stock.slice();
    for (const k of starters2) remaining[k]++;
    const fresh = !s.stock.some(Boolean);
    function restore(k, score) {
      remaining[k]--;
      return register(s, k, fresh ? "\u5F00\u9986\u8D60\u9001" : "\u65E7\u6863\u8FC1\u5165", { score });
    }
    for (const e of s.exhibits)
      e.uids = e.residents.map((k, i) => restore(k, e.scores?.[i] ?? 0));
    remaining.forEach((n, k) => {
      for (let j = 0; j < n; j++) restore(k, s.heldScores?.[k]?.[j] ?? 0);
    });
  }
  function locations(s) {
    const slots2 = /* @__PURE__ */ new Map();
    s.exhibits.forEach((e, i) => e.uids?.forEach((uid) => slots2.set(uid, i)));
    return slots2;
  }
  function reservedId(s, k, score) {
    const slots2 = locations(s);
    return s.individuals?.find(
      (a2) => a2.kind === k && a2.score === score && !slots2.has(a2.uid)
    )?.uid;
  }

  // src/hatchery/genetics.ts
  var rareSpecies = (id) => speciesPoints[baseId(id)] >= 350;
  var special = (id) => rareSpecies(id) || morphOf(id) >= 2;
  var parentChance = 0.2;
  var weights2 = speciesPoints.map((p) => p >= 350 ? 1 : p >= 280 ? 3 : 6);
  var sum = weights2.reduce((a2, b3) => a2 + b3, 0);
  function colourChances(pair) {
    const bonus2 = pair.reduce((n, k) => n + morphOf(k), 0);
    return [880 - 30 * bonus2, 90 + 20 * bonus2, 24 + 8 * bonus2, 6 + 2 * bonus2];
  }
  function weighted(list, value) {
    const idx = list.findIndex((w) => (value -= w) < 0);
    return idx < 0 ? list.length - 1 : idx;
  }
  function hatch(pair, rng = Math.random) {
    const roll = rng();
    const species2 = roll < parentChance ? baseId(pair[roll < parentChance / 2 ? 0 : 1]) : weighted(weights2, (roll - parentChance) * sum / (1 - parentChance));
    const colour = weighted(colourChances(pair), rng() * 1e3);
    const related = pair.some((k) => baseId(k) === species2);
    const matching = pair.some((k) => morphOf(k) === colour);
    return {
      id: species2 + colour * total,
      origin: (related ? "\u4EB2\u7F18\u7269\u79CD" : "\u968F\u673A\u7269\u79CD") + " \xB7 " + (matching ? "\u540C\u6E90\u82B1\u8272" : "\u65B0\u82B1\u8272")
    };
  }

  // src/hatchery/eggArt.ts
  var { cos: cos17, sin: sin17, PI: PI9 } = Math;
  var tau = 2 * PI9;
  function glint(c2, x, y, r, col) {
    if (r < 0.5) return;
    halo(c2, x, y, r * 2.3, col + "58");
    box(c2, x - r * 0.7, y - 1, 1.4 * r, 2, col);
    box(c2, x - 1, y - r, 2, 2 * r, col);
    box(c2, x - 2, y - 2, 4, 4, "#fffdea");
  }
  function pearl() {
    const buf2 = document.createElement("canvas");
    buf2.width = 52;
    buf2.height = 60;
    const c2 = buf2.getContext("2d");
    for (let y = -29; y < 30; y++)
      for (let x = -25; x < 26; x++) {
        const u = x / (24 + y * 0.126), v = y / 28, r = Math.hypot(u, v);
        if (r > 1) continue;
        const d2 = Math.hypot(u + 0.21, v + 0.34) + 0.023 * (x + y & 1);
        const col = r > 0.953 ? "#102449" : r > 0.899 ? "#fff4b9" : r > 0.824 ? v < -0.24 ? "#a6fff5" : "#43a7ce" : r > 0.745 ? "#235589" : r > 0.68 ? "#78eada" : d2 < 0.4 ? "#fffbd3" : d2 < 0.63 ? "#ffe17c" : d2 < 0.83 ? "#ffa761" : d2 < 1 ? "#d85b75" : "#724997";
        box(c2, x + 26, y + 30, 1, 1, col);
      }
    for (const d2 of [-1, 1])
      for (let j = 0; j < 5; j++) {
        const x = 26 + d2 * (12 + j * 2), y = 30 + Math.floor(13 * cos17(j * 1.9));
        box(c2, x, y, 2, 2, "#fff9c7");
      }
    return buf2;
  }
  var sprite2;
  function egg(c2, age, t, until, tone) {
    const charge = smooth(1 - until / 1.55), pulse2 = 0.5 + 0.5 * sin17(t * 4);
    halo(c2, 0, 0, 95 + charge * 40, tone + "75");
    c2.save();
    c2.translate(charge * 4 * sin17(t * 42), -charge * 15);
    c2.rotate(0.045 * sin17(t * 2) + charge * 0.088 * sin17(t * 31));
    const scale = (0.68 + 0.32 * smooth(age / 5)) * (1 + 0.024 * pulse2 + 0.16 * charge);
    c2.scale(scale, scale);
    c2.imageSmoothingEnabled = false;
    sprite2 ??= pearl();
    c2.drawImage(sprite2, -78, -90, 156, 180);
    if (age > 2) {
      c2.save();
      c2.globalAlpha *= smooth((age - 2) / 3) * 0.74;
      c2.rotate(0.3 * sin17(t * 2.5));
      for (let j = 0; j < 19; j++) {
        const a2 = j * 0.24 + sin17(t * 3) * 0.1, r = 19 + j * 0.27, w = 4 + j * 0.47;
        box(
          c2,
          Math.round(cos17(a2) * r - w / 2),
          Math.round(sin17(a2) * r - w / 2),
          w,
          w,
          "#923465"
        );
      }
      box(c2, -9, -31, 13, 14, "#492552");
      box(c2, -6, -29, 5, 5, "#ffebae");
      c2.restore();
    }
    box(c2, -38, -47, 15, 9, "#ffffff");
    box(c2, -44, -38, 9, 14, "#ffffe2");
    glint(c2, -31, -46, 10 + pulse2 * 5, "#fffddd");
    if (charge > 0) {
      const path3 = [
        -27,
        -69,
        -12,
        -48,
        -21,
        -35,
        6,
        -21,
        -6,
        0,
        17,
        14,
        5,
        33,
        20,
        51,
        15,
        77
      ];
      const points = path3.slice(0, 4 + Math.floor(charge * 7) * 2);
      line(c2, "#653256", 7, ...points);
      line(c2, "#fffeb8", 3, ...points);
      if (charge > 0.48) line(c2, "#ffffcf", 3, 6, -21, 24, -28, 33, -17, 56, -22);
      halo(
        c2,
        0,
        0,
        104,
        "#fff3b9" + Math.round(205 * charge).toString(16).padStart(2, "0")
      );
    }
    c2.restore();
  }
  function burst(c2, a2, t, col, rare2) {
    const n = rare2 ? 36 : 16;
    c2.save();
    const fade = 1 - smooth(a2 / 1.7);
    if (a2 < 0.85)
      for (const d2 of [-1, 1]) {
        const drift = 1 - (1 - a2 / 0.85) ** 3;
        c2.save();
        c2.globalAlpha *= 1 - smooth(a2 / 0.85);
        c2.translate(102 * d2 * drift, -15 - 15 * sin17(drift * PI9) + 96 * a2 * a2);
        c2.scale(d2 * (1 - drift * 0.51), 1 - drift * 0.51);
        c2.rotate(drift * 1.34);
        shape(
          c2,
          "#fff1bb",
          [
            -12,
            -81,
            15,
            -81,
            40,
            -66,
            60,
            -37,
            69,
            3,
            64,
            38,
            45,
            65,
            21,
            81,
            12,
            81,
            1,
            53,
            14,
            32,
            -6,
            8,
            14,
            -16,
            -8,
            -35,
            4,
            -52
          ],
          3
        );
        shape(
          c2,
          "#57c3ce",
          [
            2,
            -73,
            17,
            -73,
            39,
            -57,
            54,
            -32,
            61,
            5,
            53,
            37,
            38,
            58,
            20,
            69,
            12,
            54,
            24,
            30,
            5,
            8,
            25,
            -15,
            1,
            -34,
            14,
            -51
          ]
        );
        shape(
          c2,
          "#246997",
          [23, -57, 45, -26, 51, 9, 41, 40, 26, 53, 31, 30, 17, 8, 34, -16]
        );
        box(c2, 39, -19, 7, 16, "#fff6cc");
        c2.restore();
      }
    if (a2 < 1.7) {
      c2.globalAlpha *= fade;
      for (let j = 0; j < n; j++) {
        const q = j * 2.4, r = 15 + (1 - (1 - Math.min(1, a2 / 1.6)) ** 3) * (63 + j * 73 % 98);
        c2.save();
        c2.translate(cos17(q) * r, sin17(q) * r + a2 * a2 * 50);
        c2.rotate(q + a2 * (j % 7 - 3));
        const k = j % 3 + 1;
        c2.scale(k, k);
        shape(
          c2,
          j % 2 ? "#fff1b4" : "#6ee8ec",
          [-3, -4, 1, -2, 4, -4, 3, 2, -1, 4, -3, 1]
        );
        box(c2, -2, 1, 4, 1, "#ed9169");
        c2.restore();
      }
      c2.strokeStyle = col;
      c2.lineWidth = 3;
      c2.beginPath();
      c2.arc(0, 0, 18 + 145 * smooth(a2 / 0.84), 0, tau);
      c2.stroke();
      halo(
        c2,
        0,
        0,
        165,
        "#fff8cb" + Math.round(255 * (1 - smooth(a2 / 0.57))).toString(16).padStart(2, "0")
      );
    }
    c2.restore();
    if (rare2)
      for (let j = 0; j < 19; j++) {
        const angle = t * 0.33 + j * 2.4, r = 87 + j % 4 * 16;
        glint(
          c2,
          cos17(angle) * r,
          sin17(angle) * r * 0.83,
          3 + 6 * sin17(j * 3.8 + t * 3),
          j % 3 ? col : "#fffcdb"
        );
      }
  }
  function rays(c2, t, col, power) {
    c2.save();
    c2.rotate(t * 0.16);
    for (let j = 0; j < 18; j++) {
      c2.rotate(tau / 18);
      c2.globalAlpha = 0.07 * power * (1.5 + sin17(t * 2 + j));
      shape(c2, col, [0, 0, 185, -5 - j % 4 * 5, 185, 12 + j % 5 * 4]);
    }
    c2.restore();
  }
  function filigree(c2, t, tone, power) {
    c2.save();
    c2.globalAlpha *= power;
    for (const d2 of [-1, 1]) {
      c2.save();
      c2.scale(d2, 1);
      for (const v of [-1, 1]) {
        c2.save();
        c2.scale(1, v);
        line(
          c2,
          "#ffd07a",
          3,
          95,
          194,
          135,
          194,
          135,
          184,
          149,
          184,
          149,
          169,
          160,
          169,
          160,
          136
        );
        for (let j = 0; j < 4; j++)
          box(c2, 151 - j * 6, 189 - j * 6, 5, 5, "#fff2b5");
        glint(c2, 155, 189, 7 + 3 * sin17(t * 3 + d2 + v), tone);
        c2.restore();
      }
      for (let j = 0; j < 7; j++) {
        const y = (j - 3) * 23, r = 2 + 2 * (1 + sin17(j + t * 4));
        shape(c2, j % 2 ? tone : "#fff3ab", [
          161 - r,
          y,
          161,
          y - r * 1.7,
          161 + r,
          y,
          161,
          y + r * 1.7
        ]);
      }
      c2.restore();
    }
    c2.restore();
  }
  function orbit(c2, t, tone, power) {
    c2.save();
    c2.globalAlpha *= power;
    for (let j = 0; j < 48; j++) {
      const a2 = j * PI9 / 24 + t * 0.36;
      const x = 111 * cos17(a2), y = 95 * sin17(a2);
      if (j % 6 === 0) glint(c2, x, y, 6 + 3 * cos17(t * 3 + j), tone);
      else box(c2, x, y, 3, 3, j % 2 ? "#fff1bc" : tone);
    }
    c2.restore();
  }

  // src/hatchery/pairView.ts
  function pairView(c2, g2, bg2) {
    const n = g2.nursery, t = g2.time, slots2 = locations(g2.save);
    panel2(c2, 0, 109, 533, 562, "#69b8bd", navy3);
    panel2(c2, 549, 109, 551, 562, "#69b8bd", navy3);
    label(c2, "\u4EB2\u672C\u914D\u5BF9", 266, 139, 23, cream);
    const pair = n.pair;
    for (let i = 0; i < 2; i++) {
      const x = 21 + i * 253, k = pair[i], on = i === n.slot;
      panel2(
        c2,
        x,
        169,
        237,
        231,
        on ? brass : "#386785",
        on ? "#18496a" : "#123350"
      );
      if (k == null) continue;
      c2.drawImage(bg2, x + 6, 175, 225, 144);
      step(c2, x + 10, 180, 92, 29, navy3, 4);
      label(
        c2,
        (i ? "B  " : "A  ") + numberTag(n.ids[i]),
        x + 56,
        195,
        16,
        on ? brass : cream
      );
      swim(
        c2,
        i,
        k,
        x + 118,
        255 + 6 * Math.sin(t * 1.9 + i),
        t,
        2.48,
        i ? -1 : 1
      );
      label(c2, entries[baseId(k)].name, x + 118, 343, 22, cream);
      label(c2, morphName(k), x + 118, 376, 18, accents[morphOf(k)]);
    }
    step(c2, 243, 237, 48, 46, navy3, 6);
    label(c2, "\u2665", 267, 261, 28 + Math.sin(t * 3) * 2, "#ff8e9d");
    label(c2, "\u6BCF\u679A\u5375\u72EC\u7ACB\u62BD\u53D6   \xB7   48 \u79CD\u751F\u7269\u5747\u6709\u673A\u4F1A", 266, 438, 20, cream);
    const rates = colourChances(pair);
    rates.forEach((rate, i) => {
      const x = 84 + 121 * i;
      step(c2, x - 55, 468, 110, 69, "#103351", 4);
      label(c2, morphs[i], x, 488, 17, accents[i]);
      label(c2, rate / 10 + "%", x, 516, 20, cream);
    });
    label(
      c2,
      "\u4EB2\u672C\u4FDD\u7559   \xB7   20% \u62BD\u53D6\u4EB2\u672C\u7269\u79CD\uFF0C80% \u62BD\u53D6\u5168\u56FE\u9274",
      266,
      560,
      17,
      muted2
    );
    button(c2, 22, 582, 489, 63, "\u5F00\u59CB\u7E41\u80B2   \xB7   3 \u679A\u5375   \xB7   68 \u79D2", true);
    label(
      c2,
      "\u9009\u62E9\u4EB2\u672C " + (n.slot ? "B" : "A") + "    \xB7    \u70B9\u51FB\u5DE6\u4FA7\u5361\u7247\u5207\u6362",
      823,
      141,
      21,
      aqua3
    );
    n.visible.forEach((a2, i) => {
      const x = 565 + i % 2 * 261, y = 172 + Math.floor(i / 2) * 132, k = a2.kind, slot = n.ids.indexOf(a2.uid), selected = slot >= 0;
      panel2(
        c2,
        x,
        y,
        253,
        121,
        selected ? brass : "#2d6382",
        selected ? "#1b506b" : "#103556"
      );
      if (selected) {
        step(c2, x + 8, y + 8, 30, 27, brass, 4);
        label(c2, slot ? "B" : "A", x + 23, y + 22, 18, ink);
      }
      swim(c2, 2 + i, k, x + 55, y + 65, t, 1.34);
      label(c2, numberTag(a2.uid), x + 172, y + 21, 16, muted2);
      label(c2, entries[baseId(k)].name, x + 172, y + 49, 20, cream);
      label(c2, morphName(k), x + 172, y + 76, 16, accents[morphOf(k)]);
      label(
        c2,
        slots2.has(a2.uid) ? "\u5C55\u7F38 " + (slots2.get(a2.uid) + 1) : "\u6682\u517B\u7BB1",
        x + 172,
        y + 100,
        15,
        aqua3
      );
    });
    button(c2, 567, 588, 131, 56, "\u2039 \u4E0A\u4E00\u9875");
    button(c2, 935, 588, 145, 56, "\u4E0B\u4E00\u9875 \u203A");
    label(c2, n.page + 1 + " / " + n.pages, 819, 616, 20, cream);
    glint(c2, 177, 138, 8, brass);
    glint(c2, 355, 138, 8, brass);
  }

  // src/hatchery/incubator.ts
  var { sin: sin18, cos: cos18, PI: PI10 } = Math;
  function water(c2, bg2, x, y, w, h, t) {
    c2.drawImage(bg2, x, y, w, h);
    box(c2, x, y, w, h, "#041c4377");
    for (let j = 0; j < 23; j++) {
      const px = x + 10 + j * 61 % (w - 20) + 4 * sin18(t + j), py = y + h - 6 - (j * 113 + t * 19) % (h - 12);
      box(c2, px, py, 2 + j % 3, 2 + j % 3, "#acffff88");
    }
  }
  function laying(c2, g2, bg2) {
    const b3 = g2.nursery.brood, t = g2.time, a2 = g2.nursery.time;
    panel2(c2, 0, 129, 1100, 428, aqua3, navy3);
    c2.save();
    c2.beginPath();
    c2.rect(7, 136, 1086, 414);
    c2.clip();
    water(c2, bg2, 7, 136, 1086, 414, t);
    for (let i = 0; i < 2; i++) {
      const dir = i ? -1 : 1, approach = smooth(a2 / 4), leave = smooth((a2 - 7) / 3);
      const x = 550 - dir * (330 - approach * 205 + leave * 615 + 15 * sin18(t * 1.7 + i));
      swim(
        c2,
        i,
        b3.parents[i],
        x,
        287 + sin18(t * 1.6 + i) * 15 - 70 * leave,
        t,
        3.26,
        dir * Math.tanh((0.22 - leave) * 9)
      );
    }
    for (let j = 0; j < 8; j++) {
      const u = (a2 * 0.38 + j * 0.33) % 1;
      c2.globalAlpha = sin18(u * PI10) * (1 - smooth((a2 - 6) / 3));
      label(
        c2,
        "\u2665",
        550 + 44 * sin18(j * 5 + u),
        310 - u * 146,
        13 + j % 4 * 4,
        "#ff9ab0"
      );
    }
    c2.globalAlpha = 1;
    for (let i = 0; i < 3; i++) {
      const age = a2 - 4 - i * 1.32;
      if (age <= 0) continue;
      const drop = smooth(age / 2.5), rise = smooth((a2 - 8.75) / 1.25);
      c2.save();
      c2.translate(
        550 + (256 + 114 * rise) * (i - 1) * drop,
        314 + 139 * drop - 24 * sin18(drop * PI10) + sin18(t * 2 + i) * 5 * (1 - rise) - 145 * rise
      );
      const s = (0.81 + 0.19 * rise) * smooth(age / 0.6);
      c2.scale(s, s);
      egg(c2, age, t + i, 10, aqua3);
      c2.restore();
    }
    c2.restore();
  }
  function capsule(c2, g2, bg2, i) {
    const n = g2.nursery, b3 = n.brood, id = b3.children[i].id, t = g2.time, a2 = n.time, age = a2 - burstAt(i), m = morphOf(id);
    const rare2 = special(id), focus = age >= -1.55 && age < 2.45;
    const charge = smooth((age + 1.55) / 1.55);
    const tone = age < -1.55 ? aqua3 : m === 3 ? accents[3] : rare2 ? "#ffdb79" : accents[m];
    const x = 180 + i * 370;
    c2.save();
    c2.translate(x, 343);
    const scale = 1 + 0.035 * charge * (1 - smooth((age - 1.4) / 1));
    c2.scale(scale, scale);
    if (focus && rare2) {
      c2.save();
      c2.globalAlpha = charge * (1 - smooth((age - 1.6) / 0.85));
      halo(c2, 0, 0, 280, tone + "85");
      c2.restore();
    }
    panel2(c2, -167, -201, 334, 402, tone, navy3);
    panel2(c2, -158, -192, 316, 384, tone + "80", "#0b2947");
    c2.save();
    c2.beginPath();
    c2.rect(-152, -186, 304, 290);
    c2.clip();
    water(c2, bg2, -152, -186, 304, 290, t + i);
    box(
      c2,
      -152,
      -186,
      304,
      290,
      rare2 && age >= -1.55 ? "#2f105167" : "#02173748"
    );
    c2.translate(0, -35);
    const glow2 = charge * (1 - smooth((age - 1.4) / 1));
    if (focus || age >= 0 && rare2)
      rays(
        c2,
        t + i,
        tone,
        glow2 * (rare2 ? 1.8 : 1.1) + (rare2 ? charge * 0.52 : 0)
      );
    if (rare2) orbit(c2, t, tone, charge);
    if (age < 0) {
      for (let j = 0; j < 14; j++) {
        const angle = t + charge * 2.6 + j * 2.4, r = (97 + 24 * sin18(j * 3 + t)) * (1 - charge * 0.42);
        glint(
          c2,
          cos18(angle) * r,
          sin18(angle) * r * 0.88,
          2 + 4 * sin18(t * 3 + j) + charge * 4,
          tone
        );
      }
      egg(c2, a2 - 4 - i * 1.32, t + i, -age, tone);
    } else {
      const growth = smooth((a2 - revealEnd) / (duration2 - revealEnd)), bed2 = bottomDweller(baseId(id)), u = t * 0.67 + 2 * i;
      const s = (1.38 + growth * 1.88 + 2.08 * (1 - smooth((age - 1.22) / 1.25))) * smooth(age / 0.48);
      const dir = bed2 ? 1 : 1 + smooth((age - 2) / 1.7) * (Math.tanh(5 * cos18(u)) - 1);
      halo(c2, 0, 0, 138, tone + (rare2 ? "80" : "45"));
      swim(
        c2,
        i,
        id,
        bed2 ? 0 : sin18(u) * 32 * smooth((age - 1) / 2),
        bed2 ? 54 * smooth((age - 1) / 2) : sin18(t * 1.8 + i) * 10 - 13 * sin18(PI10 * smooth(age / 1.18)),
        t,
        s,
        dir
      );
      burst(c2, age, t, tone, rare2);
    }
    c2.restore();
    if (rare2) filigree(c2, t, tone, charge);
    const title = age < 0 ? "\u79D8\u5375  0" + (i + 1) : rareSpecies(id) ? m >= 2 ? "\u53CC\u91CD\u73CD\u7A00" : "\u7A00\u6709\u7269\u79CD" : m >= 2 ? "\u73CD\u7A00\u82B1\u8272" : m === 1 ? "\u5F02\u8272\u65B0\u751F" : "\u65B0\u751F\u4F19\u4F34";
    step(c2, -104, -179, 208, 36, rare2 && age >= 0 ? tone : navy3, 6);
    label(c2, title, 0, -160, 20, rare2 && age >= 0 ? ink : cream);
    glint(c2, -123, -160, 9, tone);
    glint(c2, 123, -160, 9, tone);
    const fresh = age >= 0 && !g2.save.stock[id] && !g2.save.best?.[id] && !b3.children.slice(0, i).some((child) => child.id === id);
    if (fresh) {
      step(c2, -142, 64, 82, 31, navy3, 4);
      label(c2, "\u65B0\u53D1\u73B0", -101, 80, 17, brass);
    }
    label(
      c2,
      age < 0 ? focus ? "\u5373\u5C06\u7834\u58F3" : "\u672A\u77E5\u751F\u7269" : entries[baseId(id)].name,
      0,
      131,
      25,
      cream
    );
    label(
      c2,
      age < 0 ? "\u2726   \u2726   \u2726" : morphName(id) + "   \xB7   " + (a2 >= duration2 ? "\u6210\u5E74" : a2 < revealEnd ? "\u521D\u751F" : "\u6210\u957F\u4E2D"),
      0,
      168,
      19,
      tone
    );
    if (focus && age >= 0) {
      const r = 1 - smooth(age / 0.7);
      if (r > 0) {
        c2.globalAlpha = r * 0.85;
        halo(c2, 0, -30, 220, "#fffedb");
        c2.globalAlpha = 1;
      }
      for (let j = 0; j < (rare2 ? 18 : 6); j++) {
        const angle = j * 2.4 + t * 0.45;
        glint(
          c2,
          cos18(angle) * 164,
          sin18(angle) * 194,
          4 + sin18(j + t * 5) * 5,
          tone
        );
      }
    }
    c2.restore();
  }
  function incubator(c2, g2, bg2) {
    const n = g2.nursery, b3 = n.brood, a2 = n.time, replay = n.replay >= 0;
    const reveal3 = a2 >= intro && a2 < revealEnd;
    const focus = Math.floor((a2 - intro) / 4);
    if (a2 < 10) laying(c2, g2, bg2);
    else {
      const i = Math.floor((a2 - intro) / 4);
      const magic = reveal3 && special(b3.children[i].id);
      const u = a2 - intro - i * 4;
      for (const j of [0, 1, 2]) {
        capsule(c2, g2, bg2, j);
        if (magic && j !== i) {
          c2.save();
          c2.globalAlpha = 0.45 * smooth(u) * (1 - smooth(u - 3));
          step(c2, 12 + j * 370, 138, 336, 415, navy3, 9);
          c2.restore();
        }
      }
    }
    if (a2 >= 9.68 && a2 < 10.42) {
      c2.save();
      c2.globalAlpha = 0.8 * (1 - smooth(Math.abs(a2 - 10) / 0.34));
      for (let j = 0; j < 3; j++) halo(c2, 180 + j * 370, 308, 227, "#c3fff9");
      c2.restore();
    }
    const status = replay ? "\u6210\u957F\u56DE\u653E" : reveal3 ? "\u7B2C " + (focus + 1) + " \u679A\u79D8\u5375" : stages[stage(a2)];
    const info = n.ready ? "\u5DF2\u957F\u6210   \xB7   \u9886\u53D6\u540E\u6536\u5F55\u56FE\u9274" : reveal3 ? "\u7834\u58F3\u63ED\u6653" : a2 < 10 ? "\u4EB2\u672C\u4E0D\u4F1A\u6D88\u8017" : a2 < 20 ? "\u6B63\u5728\u5B55\u80B2\u65B0\u751F\u547D" : "\u5E7C\u4F53\u6B63\u5728\u957F\u5927";
    label(c2, status + "    /    " + info, 550, 101, 21, cream);
    const p = (replay ? a2 : b3.elapsed) / duration2;
    step(c2, 5, 573, 1090, 12, "#215175", 3);
    if (p > 5e-3) step(c2, 5, 573, 1090 * p, 12, aqua3, 3);
    glint(c2, 5 + p * 1090, 579, 10, cream);
    label(
      c2,
      b3.parents.map((k) => entries[baseId(k)].name).join("   \xD7   "),
      228,
      626,
      21,
      cream
    );
    label(
      c2,
      replay ? "\u56DE\u653E\u4E0D\u6539\u53D8\u7ED3\u679C" : b3.elapsed >= duration2 ? "\u672C\u7A9D\u5DF2\u957F\u6210" : "\u8DDD\u6210\u5E74 " + Math.ceil(duration2 - b3.elapsed) + " \u79D2   \xB7   \u79BB\u5F00\u540E\u7EE7\u7EED\u6210\u957F",
      228,
      660,
      17,
      muted2
    );
    if (n.ready) button(c2, 490, 611, 219, 60, "\u6210\u957F\u56DE\u653E");
    button(
      c2,
      739,
      611,
      356,
      60,
      replay ? "\u7ED3\u675F\u56DE\u653E" : n.ready ? "\u5168\u90E8\u9886\u53D6   \xB7   \u6682\u517B\u7BB1" : reveal3 ? b3.elapsed >= revealEnd ? "\u8DF3\u8FC7\u63ED\u6653" : "\u540E\u53F0\u6210\u957F" : "\u540E\u53F0\u6210\u957F",
      n.ready
    );
  }

  // src/nurseryView.ts
  function nurseryView(c2, g2, bg2) {
    c2.save();
    box(c2, 0, 0, screenFit.width, 720, "#03153785");
    c2.translate(screenFit.width / 2 - 550, 0);
    button(c2, 3, 30, 150, 54, "\u2039 \u5C55\u5385");
    const b3 = g2.nursery.brood;
    label(c2, b3 ? "\u7E41\u80B2\u76F2\u76D2" : "\u7E41\u80B2\u5BA4", 550, 53, 34, cream);
    for (const d2 of [-1, 1]) {
      box(c2, 550 + d2 * 142 - 36, 52, 72, 2, "#ffdf9577");
      glint(c2, 550 + d2 * 96, 53, 10, brass);
    }
    label(
      c2,
      "\u7B2C  " + (Math.floor(g2.save.hatched / 3) + 1) + "  \u7A9D",
      1008,
      56,
      22,
      cream
    );
    if (b3) incubator(c2, g2, bg2);
    else pairView(c2, g2, bg2);
    c2.restore();
  }

  // src/folio.ts
  var sheet2 = document.createElement("canvas");
  sheet2.width = 810;
  sheet2.height = 1440;
  var b = sheet2.getContext("2d");
  b.scale(2, 2);
  var backdrop = new Image();
  backdrop.src = "assets/panorama.png";
  function leaves(g2) {
    const center = screenFit.width / 2;
    if (g2.atlas.card || g2.atlas.page === "map")
      return [{ x: center - 202.5, y: 0, start: 0, end: 720, k: 1 }];
    const cut = 452, k = 1.36;
    return [
      { x: center - 12 - 405 * k, y: (720 - cut * k) / 2, start: 0, end: cut, k },
      {
        x: center + 12,
        y: (720 - (720 - cut) * k) / 2 + 25,
        start: cut,
        end: 720,
        k
      }
    ];
  }
  function bookPoint(g2, x, y) {
    if (!g2.atlas.card && g2.atlas.page === "book" && y >= 582 && y < 655 && x >= screenFit.width / 2 + 12 && x <= screenFit.width / 2 + 563) {
      g2.atlas.archive.show(g2);
      return;
    }
    const pages = leaves(g2);
    if (pages.length === 2) {
      const p = pages[1], i = Math.floor((x - p.x) / 138);
      if (y >= p.y - 74 && y < p.y - 8 && i >= 0 && i < 4)
        return { x: 0, y: 0, shelf: i };
    }
    for (const p of pages) {
      const u = (x - p.x) / p.k, v = (y - p.y) / p.k + p.start;
      if (u >= 0 && u < 405 && v >= p.start && v < p.end) return { x: u, y: v };
    }
  }
  function folio(c2, g2) {
    const w = screenFit.width;
    c2.drawImage(backdrop, 0, 0, w, 720);
    box(c2, 0, 0, w, 720, "#001d3e9d");
    if (g2.nursery.open) return nurseryView(c2, g2, backdrop);
    if (g2.atlas.archive.open) return archiveView(c2, g2, backdrop);
    b.clearRect(0, 0, 405, 720);
    g2.atlas.render(b);
    const pages = leaves(g2);
    for (const p of pages) {
      const width = 405 * p.k, height = (p.end - p.start) * p.k;
      step(c2, p.x - 5, p.y - 5, width + 10, height + 10, brass, 6);
      c2.drawImage(
        sheet2,
        0,
        p.start * 2,
        810,
        (p.end - p.start) * 2,
        p.x,
        p.y,
        width,
        height
      );
    }
    if (pages.length === 2) {
      const p = pages[1];
      step(c2, p.x, 589, 548, 60, brass, 6);
      step(c2, p.x + 3, 592, 542, 54, "#103b57", 4);
      label(
        c2,
        "\u4E2A\u4F53\u6863\u6848    \xB7    " + (g2.save.individuals?.length ?? 0) + " \u53EA     \u203A",
        p.x + 274,
        619,
        23,
        cream
      );
      ["\u73CA\u745A\u90BB\u5C45", "\u5947\u9CCD\u5F02\u5F69", "\u6D6E\u6E38\u5947\u9047", "\u867E\u87F9\u8D1D\u7C7B"].forEach((name, i) => {
        const active = g2.atlas.shelf === i, x = p.x + 138 * i, y = p.y - 72;
        step(c2, x, y, 133, 56, active ? brass : "#44768a", 5);
        if (!active) step(c2, x + 2, y + 2, 129, 52, "#092b48", 4);
        label(c2, name, x + 66, y + 28, 21, active ? "#081c39" : cream);
      });
    }
  }

  // src/fishing/horizon.ts
  var { sin: sin19, cos: cos19, abs: abs11, floor, round: round2, sqrt, max: max5 } = Math;
  function wash(c2, y, h, colors3) {
    const g2 = c2.createLinearGradient(0, y, 0, y + h);
    colors3.forEach((s, i) => g2.addColorStop(i / (colors3.length - 1), s));
    c2.fillStyle = g2;
    c2.fillRect(-c2.canvas.width, y, 3 * c2.canvas.width, h);
  }
  function randomStream2(seed) {
    return () => (seed = seed * 16807 % 2147483647) / 2147483647;
  }
  function sunset(c2, pad) {
    const rand = randomStream2(653);
    wash(c2, 0, 181, ["#5238ae", "#b768d3", "#ff8d9c", "#ffcf87", "#ffeaa6"]);
    for (let i = 0; i < 52 + pad / 4; i++) {
      const x = floor(rand() * (452 + pad * 2)) - 24 - pad, y = floor(53 + rand() * 105), w = floor(rand() * 56) + 10;
      box(c2, x, y, w, 1, rand() > 0.5 ? "#ffead59e" : "#e36fa695");
    }
    for (let x = 0; x < 270; x++) {
      const r = 137, dx = x - 132;
      const y = round2(197 - sqrt(r * r - dx * dx));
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
    for (let i = 0; i < 39 + pad / 5; i++) {
      const x = round2(rand() * (460 + pad * 2)) - 36 - pad, y = round2(rand() * 39) + 110, w = round2(6 + rand() * 18);
      if (abs11(x - 246) < 42) continue;
      for (let j = 0; j < 5; j++) {
        const u = x + j * 9, r = round2(w * (0.4 + rand() * 0.62));
        for (let h = 0; h < r; h += 2) {
          const a2 = floor(sqrt(r * r - h * h));
          box(
            c2,
            u - a2,
            y - h,
            2 * a2 + 1,
            2,
            h > r - 4 ? "#fff2bf" : h > r * 0.6 ? "#ffcb9e" : h > r * 0.25 ? "#fc97a1" : "#dc7ca7"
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
    for (let x = -pad; x < 405 + pad; x += 2) {
      const h = max5(
        1,
        10 + 9 * sin19(x * 0.047) + 3 * cos19(x * 0.173) + 2 * rand() - max5(0, 28 - abs11(x - 246))
      );
      box(c2, x, 181 - floor(h), 2, h, "#d97696");
    }
    for (let x = -100; x < 115; x++) {
      const top2 = round2(
        126 + abs11(x - 30) * 0.49 + 3 * sin19(x * 0.14) + rand() * 2
      );
      const gap = abs11(x - 56) < 22 ? round2(33 * sqrt(1 - ((x - 56) / 22) ** 2)) : 0;
      for (let y = top2; y < 181 - gap; y++) {
        const band = sin19(y * 0.74 + x * 0.15) + sin19(x * 0.18 + y * 0.06) + rand() * 0.55;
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
    for (let x = 323; x < 416; x++) {
      const y = round2(150 + abs11(x - 367) * 0.67 + sin19(x * 0.46) * 3 + rand() * 3);
      if (y > 180) continue;
      box(c2, x, y, 1, 181 - y, "#5c3569");
      box(c2, x, y, 1, 5, "#b65272");
      box(c2, x, y, 1, 2, "#ffb668");
    }
    for (let i = 0; i < 15; i++) {
      const x = 338 + floor(rand() * 64);
      disk(
        c2,
        x,
        round2(149 + abs11(x - 367) * 0.67),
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
      const x = round2(341 + rand() * 64), y = round2(145 + abs11(x - 366) * 0.7);
      for (let i = 0; i < 3; i++) {
        const r = 2 + rand() * 4;
        disk(c2, x + i * 2, y - i, r, ["#452658", "#90386e", "#da5773"][i]);
        box(c2, x + i * 2 - 1, y - i - r, 3, 1, "#ffb469");
      }
    }
    halo(c2, 362, 104, 18, "#ffe17fa9");
    box(c2, 372, 140, 19, 16, "#ffce91");
    shape(c2, "#e54952", [369, 141, 380, 132, 394, 141], 2);
    box(c2, 377, 146, 5, 10, "#73345d");
  }
  function fjord(c2, pad) {
    const rand = randomStream2(719);
    wash(c2, 0, 181, ["#0c153d", "#1f3470", "#156791", "#48aaa5", "#9fedc2"]);
    for (let x = -pad; x < 405 + pad; x++) {
      const y = 74 + 19 * sin19(x * 0.021) + 9 * sin19(x * 0.045) + 3 * cos19(x * 0.1);
      const h = 44 + 12 * sin19(x * 0.05) + rand() * 12;
      for (let j = 0; j < h; j += 2) {
        c2.globalAlpha = (1 - j / h) ** 2 * (0.26 + 0.18 * sin19(x * 0.034));
        box(c2, x, round2(y - j), 1, 2, j < 5 ? "#5bffd7" : "#46e7cd");
      }
    }
    c2.globalAlpha = 1;
    for (let i = 0; i < 141 + pad / 2; i++) {
      const x = floor(rand() * (405 + pad * 2)) - pad, y = floor(rand() * 131);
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
    for (let layer3 = 0; layer3 < 3; layer3++) {
      for (let x = -pad; x < 405 + pad; x += 2) {
        const h = round2(
          11 + Math.min(283, abs11(x - 212)) * (0.31 - layer3 * 0.055) + 19 * sin19(x * 0.035 + layer3 * 4) + 6 * sin19(x * 0.11) + rand() * 3 - layer3 * 8
        );
        if (h <= 0) continue;
        box(c2, x, 181 - h, 2, h, ["#40769a", "#235878", "#143e59"][layer3]);
        if (!layer3 && h > 68)
          box(c2, x, 181 - h, 2, (h - 64) * (0.21 + rand() * 0.56), "#bddcf1");
      }
    }
    for (let layer3 = 0; layer3 < 3; layer3++)
      for (let x = -pad; x < 405 + pad; x += 3) {
        const d2 = Math.min(170, abs11(x - 214) - 68);
        if (d2 < 0) continue;
        const y = round2(180 - d2 * (0.29 - 0.11 * layer3) + sin19(x * 0.06) * 4), h = round2((10 + rand() * 29) * (d2 / 130 + 0.12));
        const color = ["#19516a", "#0a374e", "#082a40"][layer3];
        box(c2, x, y, 4, 182 - y, color);
        for (let j = 0; j < h; j += 2) {
          const w = round2((j + 2) * 0.16 + sin19(j) * 1.5);
          box(c2, x - w, y - h + j, 2 * w + 1, 3, color);
          if (rand() > 0.52) box(c2, x + w, y - h + j, 2, 1, "#359689");
        }
      }
    for (let i = 0; i < 6; i++) {
      const x = 312 + i * 16, y = 169 + round2(3 * sin19(i));
      box(c2, x, y, 13, 9, "#1c2b4a");
      shape(c2, "#213952", [x - 2, y, x + 6, y - 7, x + 15, y]);
      box(c2, x + 2, y + 2, 3, 4, "#ffd475");
      box(c2, x + 8, y + 2, 2, 3, "#ff9d40");
      halo(c2, x + 5, y + 4, 12, "#ffcb614f");
    }
  }
  var skies = [];
  function horizon(z, width = 405) {
    const pad = (width - 405) / 2;
    const key2 = z + (width === 405 ? 0 : 3);
    if (skies[key2]?.width !== width) {
      const canvas2 = document.createElement("canvas");
      canvas2.width = width;
      canvas2.height = 268;
      const c2 = canvas2.getContext("2d");
      c2.translate(pad, 0);
      if (z === 1) sunset(c2, pad);
      else fjord(c2, pad);
      wash(
        c2,
        181,
        87,
        z === 1 ? ["#ef7999", "#b25292", "#844694", "#533f9c", "#207dc7"] : ["#226886", "#13355a", "#124565", "#08616e"]
      );
      skies[key2] = canvas2;
    }
    return skies[key2];
  }
  function ambience(c2, t, z) {
    const night = z === 2;
    if (night) {
      for (let i = 0; i < 40; i++) {
        const x = 314 + i % 6 * 16 + sin19(t * 1.5 + i) * 2, y = 182 + i % 7 * 2;
        box(c2, x, y, 3, 1, "#ffda757a");
      }
      for (let i = 0; i < 46; i++) {
        const x = i * 127 % 405, y = i * 73 % 128;
        c2.globalAlpha = 0.5 + 0.5 * sin19(i + t * 2);
        box(c2, x - 1, y, 3, 1, cream);
        box(c2, x, y - 1, 1, 3, cream);
      }
      c2.globalAlpha = 1;
    } else {
      c2.save();
      c2.translate(362, 104);
      c2.scale(0.38 + 0.62 * abs11(sin19(t * 0.52)), 1);
      shape(c2, "#fff9c22c", [0, 0, -171, -14, -175, 9]);
      c2.restore();
    }
    for (let i = 0; i < 116; i++) {
      const x = round2(246 + sin19(i * 2.2 + t * 0.55) * (6 + i * 0.33)), y = 182 + floor((i * 11.31 + t * 3) % 83);
      box(c2, x, y, round2(1 + i * 0.1), 1, night ? "#c5fedea8" : "#ffb953dc");
      if (i % 3 === 0) box(c2, x + 3, y, 5, 1, cream);
    }
  }

  // src/fishing/sunlit.ts
  var { sin: sin20, cos: cos20, abs: abs12 } = Math;
  var top = document.createElement("canvas");
  top.width = 405;
  top.height = 86;
  var ctx2 = top.getContext("2d");
  var field = ctx2.createImageData(405, 86);
  var pixels2 = new Uint32Array(field.data.buffer);
  var a = new Float32Array(405);
  var b2 = new Float32Array(405);
  var d = new Float32Array(405);
  function highlights(c2, t, sun2 = 274) {
    for (let i = 0; i < 405; i++) {
      a[i] = sin20(i * 0.092 + t * 0.91) + 0.61 * sin20(i * 0.19 - t * 0.74);
      b2[i] = cos20(i * 0.048 - t * 1.6) * 0.83 + sin20(i * 0.22 + t * 1.75) * 0.4;
      d[i] = sin20(i * 0.029 + t * 0.73) * 0.72 + sin20(i * 0.056 - t * 1.34);
    }
    for (let j = 0; j < 86; j++) {
      const v = j / 86;
      const y = 17 * Math.sqrt(j + 4);
      const p = sin20(y * 0.91 + t * 1.21), q = cos20(y * 1.51 - t * 1.72), r = sin20(y * 0.27 - t);
      const weight = sin20(y * 0.71 + t * 0.44);
      for (let i = 0; i < 405; i++) {
        const s = a[i] * p + b2[i] * q + d[i] * r + weight;
        const shine2 = abs12(i - sun2) < (12 + v * 43) * (1 + b2[i] * 0.38);
        pixels2[i + j * 405] = shine2 && s > 1.45 ? 3403350015 : s > 2.62 ? 2986344178 : s > 1.56 ? 1728050552 : s > 0.74 ? 872148596 : s < -2.6 ? 1939101444 : s < -1.28 ? 1235770115 : s < -0.75 ? 682322178 : 0;
      }
    }
    ctx2.putImageData(field, 0, 0);
    c2.drawImage(top, 0, 181);
  }

  // src/fishing/biomes.ts
  var { sin: sin21, cos: cos21, abs: abs13, round: round3, floor: floor2 } = Math;
  var beds = [];
  function bed(z, width = 405) {
    if (beds[z]?.width === width) return beds[z];
    const canvas2 = document.createElement("canvas");
    canvas2.width = width;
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
      for (let x = 0; x < width; x += 2) {
        const d2 = abs13(x - width * 0.53) / (width * 0.51);
        const h = round3(
          99 + 125 * d2 + 20 * sin21(x * 0.043 + 4 * j) + 6 * sin21(x * 0.17) + rand() * 12 - 31 * j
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
            const w = round3(2 + 1.2 * sin21(i * 0.19));
            box(
              c2,
              round3(x + 8 * sin21(i * 0.044 + x)),
              458 - h - i,
              w,
              4,
              "#0534405a"
            );
          }
        }
      }
    for (let y = 334; y < 458; y++) {
      const v = y - 334, x = width / 2 + 20 * sin21(v * 0.072), w = 12 + 0.87 * v + 9 * sin21(y * 0.18) + rand() * 8;
      box(c2, x - w, y, 2 * w, 1, forest ? "#217577" : "#86639d");
      for (let i = 0; i < w * 0.48; i++) {
        const a2 = rand() * 2 - 1;
        box(
          c2,
          x + w * a2,
          y,
          1 + rand() * 6,
          1,
          abs13(a2) > 0.77 ? "#17193a66" : rand() < 0.5 ? "#fff0ce55" : "#7cdfea4a"
        );
      }
    }
    for (const side of [0, width]) {
      const sign = side ? -1 : 1;
      for (let j = 0; j < 8; j++) {
        const x = side + sign * (j * 12 + floor2(rand() * 24)), y = 228 + 31 * j + round3(rand() * 26) + 13 * sin21(j * 2 + side);
        ornament(c2, j % 3 === 0 ? 2 : 5, x, y, 1 + rand() * 0.55, 0);
        if (!forest) {
          for (let i = 0; i < 9; i++) {
            const a2 = round3(x + rand() * 80 - 40), b3 = round3(y - rand() * 47), r = round3(12 + rand() * 23);
            const pal = [
              ["#782651", "#ed533e", "#ffb258", "#fff49b"],
              ["#731263", "#dd399b", "#ff84a6", "#ffe5b7"],
              ["#36246a", "#884cd3", "#d595ff", "#fbd8ff"]
            ][(i + j) % 3];
            for (let k = -r; k <= r; k++) {
              const h = round3(6 * (1 - (k / r) ** 2) + rand() * 2);
              box(c2, a2 + k, b3 - h, 1, h * 2 + 5, pal[0]);
              box(c2, a2 + k, b3 - h, 1, h + 4, pal[1]);
              box(c2, a2 + k, b3 - h, 1, h, pal[2]);
              box(c2, a2 + k, b3 + h - 3, 1, 2, pal[3]);
              if (rand() > 0.57) box(c2, a2 + k, b3 - h, 1, 1, pal[3]);
            }
          }
          ornament(
            c2,
            j % 2 ? 3 : 0,
            x + sign * 9,
            y - 12,
            (j % 3 === 0 ? 0.84 : 0.34) + rand() * 0.29,
            0
          );
        } else {
          for (let i = 0; i < 26; i++) {
            const a2 = x + rand() * 77 - 36, b3 = y - 15 + rand() * 14;
            disk(c2, a2, b3, 1 + rand() * 3, rand() > 0.6 ? "#3d9e68" : "#186266");
          }
        }
      }
    }
    if (forest) {
      const p = c2.getImageData(0, 0, width, 458), d2 = p.data;
      for (let i = 0; i < d2.length; i += 4) {
        const r = d2[i], g2 = d2[i + 1], b3 = d2[i + 2];
        if (r > g2 && r > b3) {
          d2[i] = r * 0.16;
          d2[i + 1] = r * 0.45;
          d2[i + 2] = g2 * 0.42 + 35;
        }
      }
      c2.putImageData(p, 0, 0);
      for (let j = 0; j < 18; j++) {
        const x = (j % 2 ? width : 0) + (j % 2 ? -1 : 1) * (16 + rand() * 96), y = round3(341 + rand() * 114);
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
  function frond(colors3, palette2, length, bend) {
    const key2 = palette2 + ":" + length + ":" + bend;
    const found = blades.get(key2);
    if (found) return found;
    const cv = document.createElement("canvas");
    cv.width = 45;
    cv.height = 38;
    const b3 = cv.getContext("2d");
    for (let j = 0; j < length; j++) {
      const v = j / length, w = round3(5 * sin21(v * Math.PI) ** 0.82);
      const x = round3(7 + v * 20 + bend * v * v + 3 * sin21(v * 5) * v), y = 36 - j;
      box(b3, x - w, y, w * 2 + 1, 2, colors3[0]);
      box(b3, x - w + 1, y, 2 * w, 1, colors3[1]);
      box(b3, x, y, w, 1, colors3[2]);
      box(b3, x + w, y, 1, 1, colors3[3]);
    }
    blades.set(key2, cv);
    return cv;
  }
  function kelp(c2, x, y, h, t, i) {
    const phase = i * 1.85 + t * 0.94;
    const stem = (v) => round3(x + sin21(phase - v * 6) * (2 + v * 10) + v * 14 * sin21(phase * 0.61));
    const leaves2 = [
      ["#093c42", "#087765", "#36b886", "#83dea1"],
      ["#063f50", "#006359", "#1e9b70", "#bada6a"],
      ["#073d49", "#006e74", "#26b5a6", "#86e7ae"]
    ][i % 3];
    for (let j = 0; j < h; j += 3) {
      const u = stem(j / h);
      box(c2, u - 1, y - j, 4, 5, leaves2[0]);
      box(c2, u, y - j, 2, 4, leaves2[2]);
      if (j % 15) continue;
      const s = j % 30 ? 1 : -1, len = 26 + 8 * sin21(j + i), bend = sin21(phase - j * 0.03);
      c2.save();
      c2.translate(u, y - j);
      c2.scale(s, 1);
      c2.drawImage(
        frond(leaves2, i % 3, round3(len / 3) * 3, round3(8 * bend * s)),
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
  function jelly2(c2, t, i) {
    const x = 67 + i * 57 + 15 * sin21(0.51 * t + i), y = 367 + i * 49 + 18 * sin21(0.92 * t + i);
    c2.save();
    c2.translate(x, y);
    c2.scale(0.72 - i * 0.09, 0.72 - i * 0.09);
    const q = sin21(t * 2.9 + i);
    halo(c2, 0, 0, 40, "#ffb2ff70");
    for (let j = -3; j <= 3; j++)
      for (let k = 0; k < 37; k += 2)
        box(
          c2,
          round3(j * 3 + sin21(t * 2 - k * 0.16 + j) * k * 0.14),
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
  function habitat(c2, z, t, width = 405) {
    c2.drawImage(bed(z, width), 0, 262, width, 458);
    if (z === 2) {
      for (let i = 0; i < 12; i++) {
        const x = i < 6 ? i * 15 : width - (i - 6) * 14;
        kelp(
          c2,
          x,
          582 + i % 6 * 25,
          220 + 35 * sin21(i * 7) - i % 6 * 20,
          t,
          i
        );
      }
      for (let i = 0; i < 49; i++) {
        const x = i * 61 % width + 7 * sin21(t + i), y = 645 - (i * 37 + t * 6) % 346;
        c2.globalAlpha = 0.55 + 0.43 * sin21(t * 2 + i);
        halo(c2, x, y, 9, "#8effbf87");
        disk(c2, x, y, 1, "#c8ffae");
      }
      c2.globalAlpha = 1;
    } else
      for (let i = 0; i < 3; i++) {
        c2.save();
        c2.translate((width - 405) * (i + 0.5) / 3, 0);
        jelly2(c2, t, i);
        c2.restore();
      }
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
  var colors2 = [
    ["#ffcc5a", "#44f8d9", "#ff6654"],
    ["#eafffc", "#55ffe6", "#f8a1ff"],
    ["#ff894f", "#70ffad", "#ffb6f5"]
  ];
  var price = gearCost;
  function bonus(slot, id, lv) {
    const n = Math.max(1, lv) - 1;
    return [
      [7 * n, 20 + 10 * n, 15 + 6 * n],
      [8 * n, 10 + 5 * n, 5 + 2 * n],
      [10 * n, 25 + 10 * n, 5 + 3 * n]
    ][slot][id];
  }
  function description(slot, id, lv) {
    const b3 = bonus(slot, id, lv);
    if (!b3) return ["\u6807\u51C6\u6536\u7EBF\u901F\u5EA6", "\u6807\u51C6\u8FC7\u8F7D\u5BB9\u5FCD", "\u6807\u51C6\u7B49\u9C7C\u65F6\u95F4"][slot];
    return [
      ["\u6536\u7EBF\u901F\u5EA6 +" + b3 + "%", "\u63D0\u7AFF\u7A97\u53E3 +" + b3 + "%", "\u6536\u7EBF\u901F\u5EA6 +" + b3 + "%"],
      ["\u8FC7\u8F7D\u5BB9\u5FCD +" + b3 + "%", "\u5378\u529B\u901F\u5EA6 +" + b3 + "%", "\u53D7\u529B\u51CF\u514D " + b3 + "%"],
      [
        "\u7B49\u9C7C\u65F6\u95F4 \u2212" + b3 + "%",
        "\u7A00\u6709\u7269\u79CD\u6743\u91CD +" + b3 + "%",
        "\u7A00\u6709\u82B1\u8272\u6982\u7387 " + (12 + b3) + "%"
      ]
    ][slot][id];
  }
  function stats(k) {
    const [rod, line5, bait] = k.active;
    const [r, l, b3] = k.active.map(
      (id, i) => bonus(i, id, k.levels[i][id]) / 100
    );
    return {
      rod,
      line: line5,
      bait,
      speed: rod === 1 ? 1 : 1 + r,
      window: rod === 1 ? 1 + r : 1,
      limit: line5 === 0 ? 1 + l : 1,
      relief: line5 === 1 ? 1 + l : 1,
      load: line5 === 2 ? 1 - l : 1,
      wait: bait === 0 ? 1 - b3 : 1,
      rare: bait === 1 ? 1 + b3 : 1,
      colour: 0.12 + (bait === 2 ? b3 : 0)
    };
  }

  // src/fishing/duel.ts
  var sat = (n) => Math.min(1, Math.max(0, n));
  function ease(n) {
    n = sat(n);
    return n * n * (3 - 2 * n);
  }
  var { sin: sin22, exp: exp3 } = Math;
  var pulse = (x, w) => exp3(-((x / w) ** 2));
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
          const cycle = (a2 + 0.07 * sin22(a2 * 2.4)) % 2.38;
          this.run = pulse(cycle - 1.24, 0.42) * (0.92 + 0.08 * sin22(a2 * 4));
          const target2 = (this.holding ? 0.54 : 0.12) + this.run * (this.holding ? 0.85 : 0.51) + 0.18 * pulse(a2 - 0.19, 0.12);
          this.tension += (target2 * this.gear.load - this.tension) * (1 - exp3(-dt * 6 * (this.holding ? 1 : this.gear.relief)));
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
          force = this.tension + 0.12 * pulse(a2 - 0.21, 0.085) + 0.065 * sin22(a2 * 18) * this.run;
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
          force = 0.29 + 0.07 * sin22(a2 * 7) * exp3(-a2);
          break;
      }
      if (this.phase === "landed" || this.phase === "lost") {
        this.run *= exp3(-dt * 4);
        this.tension *= exp3(-dt * 5);
      }
      this.swim += dt * (1 + this.run * 2 + (this.phase === "fight" ? 1 : 0));
      this.velocity += dt * (390 * (force - this.flex) - 24 * this.velocity);
      this.flex += this.velocity * dt;
    }
  };

  // src/fishing/cardArt.ts
  var { sin: sin23, cos: cos22, PI: PI11 } = Math;
  var sea3 = new Image();
  sea3.src = "assets/panorama.png";
  var hues = ["#bde6f1", "#56ffcd", "#59cfff", "#e2a1ff", "#ffcd54"];
  var enamel = ["#154566", "#075259", "#103f87", "#48247a", "#52294a"];
  var gold = "#ffcc65";
  var navy4 = "#092346";
  function spark(c2, x, y, r, color) {
    x = Math.round(x);
    y = Math.round(y);
    r = Math.round(r);
    if (r < 1) return;
    box(c2, x - 1, y - r, 2, 2 * r, color);
    box(c2, x - r * 0.7, y - 1, r * 1.4, 2, color);
    if (r > 4) box(c2, x - 2, y - 2, 4, 4, cream);
  }
  function jewel(c2, x, y, r, col) {
    shape(c2, col, [x, y - r, x + r, y, x, y + r, x - r, y], 1.5);
    shape(c2, "#ffffff97", [x - r + 1, y, x, y - r + 1, x, y]);
    shape(c2, "#0e194556", [x, y, x + r - 1, y, x, y + r - 1]);
    box(c2, x - 1, y - 2, 2, 2, cream);
  }
  function frame3(c2, x, y, w, h, col, fill) {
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
    frame3(c2, 52, 100, 301, 452, gold, "#0e4163");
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
    for (const r of [110, 103, 87, 82]) {
      c2.beginPath();
      c2.arc(0, 0, r, 0, PI11 * 2);
      c2.strokeStyle = r % 2 ? gold : "#63d4ce";
      c2.lineWidth = 2;
      c2.stroke();
    }
    for (let i = 0; i < 32; i++) {
      const a2 = i * PI11 / 16 + t * 0.39;
      jewel(
        c2,
        95 * cos22(a2),
        95 * sin23(a2),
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
    disk(c2, 0, 4, 24, navy4);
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
    f.pitch = 0.045 * sin23(t * 1.87);
    f.effort = 0.38;
    sampleSwim(f, t, 1, 2);
    paintFish(c2, f, x, y, size);
  }
  function face(c2, p, f, t, a2, record, first) {
    const rank = quality(p.score), col = hues[rank], rare2 = p.id >= total, k = baseId(p.id), e = entries[k];
    const bloom = rare2 ? ease((a2 - 0.33) / 0.38) : 1;
    frame3(c2, 52, 100, 301, 452, col, enamel[rank]);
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
    else if (sea3.naturalWidth) c2.drawImage(sea3, 68, 155, 269, 191);
    box(c2, 68, 155, 269, 191, "#00194345");
    halo(c2, 202, 247, 144, col + "87");
    for (let i = 0; i < 9; i++) {
      const x = 36 + 43 * i + 14 * sin23(i + t * 0.64);
      shape(c2, "#ddfff523", [x, 155, x + 7, 155, x - 22, 346, x - 48, 346]);
    }
    for (const s of [-1, 1]) {
      const x = 202 + s * 122;
      ornament(c2, 1, x, 357, 0.88, t);
      ornament(c2, p.zone === 2 ? 4 : 0, x - s * 15, 354, 0.64, t);
      ornament(c2, 2, x - s * 36, 360, 0.7, t);
    }
    for (let i = 0; i < 23; i++) {
      const x = 73 + i * 87 % 254 + 4 * sin23(i + t), y = 350 - (i * 31 + t * 18) % 202;
      c2.beginPath();
      c2.arc(x, y, 1 + i % 3, 0, 2 * PI11);
      c2.strokeStyle = "#cafaff9a";
      c2.lineWidth = 1;
      c2.stroke();
    }
    const draw3 = (id) => portrait(
      c2,
      f,
      id,
      t,
      212 + 7 * sin23(t * 1.4),
      245 + 6 * sin23(t * 2),
      k >= 12 ? 3.53 : k === 6 ? 3.08 : k === 8 ? 3.2 : k === 10 ? 3.35 : k === 4 ? 3.58 : 4.05
    );
    if (bloom < 1) draw3(k);
    if (bloom > 0) {
      c2.save();
      c2.beginPath();
      c2.rect(68, 155, 269 * bloom, 191);
      c2.clip();
      draw3(p.id);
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
          3 + 4 * sin23(t * 4 + i * 14),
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
      step(c2, 76, 165, 70, 22, navy4);
      label(c2, "\u7A00\u6709\u7269\u79CD", 111, 177, 13, gold);
    }
    if (rare2 && bloom > 0.55) {
      step(c2, 247, 165, 82, 22, "#632166");
      label(c2, morphName(p.id), 288, 177, 14, "#fff1ac");
    }
    const name = rare2 && bloom > 0.55 ? kinds[p.id] : e.name;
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
      label(c2, ["\u7269\u79CD", "\u82B1\u8272", "\u54C1\u76F8", "\u9493\u6280"][i], x, 471, 13, "#a5d1e7");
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

  // src/fishing/outfitView.ts
  var mint4 = "#6bffe6";
  var blue2 = "#164c74";
  var navy5 = "#092444";
  var school2 = entries.map((e, i) => new Fish(i, 0, 0, 1));
  var clear = new Image();
  clear.src = "assets/reef.png";
  function button2(c2, x, y, w, h, title, fill = blue2, n = 16) {
    step(c2, x, y, w, h, ink, 5);
    step(c2, x + 2, y + 2, w - 4, h - 6, fill, 4);
    box(c2, x + 6, y + 3, w - 12, 2, "#ffffff70");
    label(
      c2,
      title,
      x + w / 2,
      y + h / 2 - 1,
      n,
      fill === blue2 || fill === navy5 ? cream : ink
    );
  }
  function icon(c2, tab, i, x, y) {
    const col = colors2[tab][i];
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
      disk(c2, -5, 11, 3, blue2);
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
        const a2 = Math.cos(j * 1.28) * 6, b3 = -13 + j * 3.5;
        disk(c2, a2, b3, 6, ink);
        disk(c2, a2, b3, 5, col);
        disk(c2, a2 - 2, b3 - 2, 1.5, cream);
      }
    }
    c2.restore();
  }
  function map(c2, g2) {
    label(c2, "\u9009\u62E9\u6D77\u57DF", 202, 62, 22, cream);
    for (let z = 0; z < 3; z++) {
      const y = 105 + 173 * z, active = z === g2.zone;
      step(c2, 25, y, 355, 160, active ? brass : ink, 6);
      step(c2, 28, y + 3, 349, 154, navy5, 4);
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
      step(c2, 284, y + 51, 82, 34, active ? brass : mint4, 3);
      label(c2, active ? "\u5F53\u524D\u6D77\u57DF" : "\u524D\u5F80 \u203A", 325, y + 69, 15, ink);
      const ids = grounds[z].map((v) => v[0]);
      const special2 = ids.filter((id) => entries[id].zones.length === 1);
      label(
        c2,
        "\u4E13\u5C5E  " + special2.slice(0, 3).map((id) => entries[id].name).join(" \xB7 ") + " \u7B49 " + special2.length + " \u79CD",
        202,
        y + 108,
        14,
        brass
      );
      const preview = ids.filter((_, i) => i % 3 === 0).slice(0, 7);
      preview.forEach(
        (id, j) => portrait(
          c2,
          school2[id],
          id,
          g2.time + j,
          36 + (j + 0.5) * 337 / preview.length,
          y + 136,
          0.73
        )
      );
    }
    label(c2, "\u9009\u62E9\u4E00\u7247\u6D77\u57DF\uFF0C\u7ACB\u5373\u542F\u822A", 202, 648, 14, mint4);
  }
  function locker(c2, g2) {
    const o = g2.outfit, k = o.kit, tab = o.tab, s = o.selected, l = k.levels[tab][s];
    label(c2, "\u9493\u5177\u7BB1", 202, 66, 22, cream);
    disk(c2, 290, 66, 9, "#ab602a");
    disk(c2, 290, 65, 8, brass);
    box(c2, 289, 60, 3, 9, cream);
    label(c2, "" + g2.save.coins, 331, 66, 15, brass);
    categories.forEach(
      (v, j) => button2(c2, 25 + j * 119, 104, 116, 48, v, j === tab ? brass : blue2)
    );
    for (let j = 0; j < 3; j++) {
      const y = 165 + j * 100, lv = k.levels[tab][j], active = k.active[tab] === j;
      step(c2, 30, y, 345, 92, j === s ? mint4 : ink, 5);
      step(c2, 32, y + 2, 341, 88, j === s ? "#17577a" : "#11385c", 4);
      step(c2, 40, y + 10, 70, 70, navy5, 5);
      icon(c2, tab, j, 75, y + 46);
      label(c2, items[tab][j], 172, y + 26, 17, cream);
      label(c2, lv ? "Lv." + lv : "\u672A\u89E3\u9501", 265, y + 26, 14, brass);
      if (active) label(c2, "\u5DF2\u88C5\u5907", 331, y + 26, 14, mint4);
      label(c2, description(tab, j, lv), 226, y + 60, 15, "#ccf7ff");
    }
    step(c2, 30, 477, 345, 100, navy5, 5);
    label(
      c2,
      l === 5 ? "\u5DF2\u8FBE\u6EE1\u7EA7" : !l ? "\u89E3\u9501\u540E\u81EA\u52A8\u88C5\u5907" : "\u5347\u7EA7\u81F3 Lv." + (l + 1) + " \u540E\u81EA\u52A8\u88C5\u5907",
      202,
      498,
      15,
      cream
    );
    label(c2, description(tab, s, Math.min(l + 1, 5)), 202, 527, 16, mint4);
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
      l && k.active[tab] !== s ? mint4 : blue2
    );
    button2(
      c2,
      177,
      602,
      198,
      57,
      l === 5 ? "\u5DF2\u6EE1\u7EA7" : (l ? "\u5347\u7EA7" : "\u89E3\u9501") + " \xB7 " + price(l) + " \u91D1\u5E01",
      l === 5 ? blue2 : brass
    );
  }
  function outfitView(c2, g2) {
    const o = g2.outfit;
    if (!o.available) return;
    if (!o.screen) {
      button2(c2, 14, 637, 91, 54, "\u6D77\u57DF", blue2, 17);
      button2(c2, 300, 637, 91, 54, "\u88C5\u5907", blue2, 17);
      return;
    }
    box(c2, 0, 0, 405, 720, "#030f28bb");
    frame3(c2, 10, 22, 385, 665, brass, "#103458");
    button2(c2, 30, 46, 79, 40, "\u2039 \u8FD4\u56DE", navy5, 14);
    if (o.screen === "sea") map(c2, g2);
    else locker(c2, g2);
  }

  // src/fishing/wideOutfit.ts
  var panel3 = document.createElement("canvas");
  panel3.width = 810;
  panel3.height = 1440;
  var draw2 = panel3.getContext("2d");
  draw2.scale(2, 2);
  function regions(gear) {
    const mid = screenFit.width / 2;
    if (!gear)
      return [0, 1, 2].map((i) => ({
        x: mid - 559 + 378 * i,
        y: 238,
        u: 24,
        v: 104 + 173 * i,
        w: 357,
        h: 164,
        k: 1.02
      }));
    return [
      { x: mid - 548, y: 60, u: 17, v: 33, w: 371, h: 432, k: 1.37 },
      { x: mid + 22, y: 302, u: 21, v: 468, w: 364, h: 202, k: 1.4 }
    ];
  }
  function equipment(c2, g2) {
    const o = g2.outfit, gear = o.screen === "gear", mid = screenFit.width / 2;
    box(c2, 0, 0, mid * 2, 720, "#031a37ba");
    draw2.clearRect(0, 0, 405, 720);
    outfitView(draw2, g2);
    if (!gear) {
      plate(c2, 34, 34, 142, 60, "\u2039 \u8FD4\u56DE");
      label(c2, "\u9009\u62E9\u6D77\u57DF", mid, 146, 39, cream);
      label(c2, "\u9009\u62E9\u4E00\u7247\u6D77\u57DF\uFF0C\u7ACB\u5373\u542F\u822A", mid, 488, 24, cream);
    } else {
      label(c2, items[o.tab][o.selected], mid + 275, 227, 32, brass);
    }
    for (const r of regions(gear)) {
      step(c2, r.x - 5, r.y - 5, r.w * r.k + 10, r.h * r.k + 10, brass, 6);
      c2.drawImage(
        panel3,
        r.u * 2,
        r.v * 2,
        r.w * 2,
        r.h * 2,
        r.x,
        r.y,
        r.k * r.w,
        r.k * r.h
      );
    }
  }
  function gearTap(g2, x, y) {
    if (g2.outfit.screen === "sea" && x < 195 && y < 110) {
      g2.outfit.screen = null;
      return;
    }
    for (const r of regions(g2.outfit.screen === "gear")) {
      const u = (x - r.x) / r.k, v = (y - r.y) / r.k;
      if (u >= 0 && u <= r.w && v >= 0 && v <= r.h) {
        g2.outfit.down(r.u + u, r.v + v);
        return;
      }
    }
  }

  // src/fishing/rod.ts
  var { sin: sin24, cos: cos23 } = Math;
  function rodPose(t, roll, d2) {
    const a2 = d2.age, cast = d2.phase === "cast", wind = cast ? ease(a2 / 0.31) * (1 - ease((a2 - 0.31) / 0.31)) : 0;
    const strike = d2.pull * (0.65 + 0.35 * pulse(a2 - 0.21, 0.13));
    const lift = wind * 1.2 + strike * 0.63 + (d2.phase === "ready" ? 0.22 : 0) + (d2.phase === "landed" ? 0.41 + 0.3 * ease(a2 / 0.55) : d2.phase === "release" ? 0.71 - 0.49 * ease(a2 / 0.48) : 0) + (d2.phase === "cast" ? 0.22 * (1 - ease(a2 / 0.25)) : 0) + (d2.phase === "lost" ? 0.22 * ease(a2 / 0.5) + (d2.previous?.phase === "fight" ? 0.41 : 0) * (1 - ease(a2 / 0.29)) : 0);
    const snap = cast ? pulse(a2 - 0.64, 0.21) : 0;
    const hand = sin24(t * 2.23) * 0.48 + 1.26 * sin24(t * 1.48 + 0.4);
    const ax = 40, ay = -52 + hand - lift * 12 + snap * 5 + d2.flex * 3;
    const lean = -0.17 * lift + 0.09 * snap - 0.06 * d2.flex;
    const angle = -0.86 - lift * 0.77 + snap * 0.34 - roll * 0.55 + hand * 0.011;
    const bend = 0.61 + [1.29, 1.44, 1.1][d2.gear.rod] * d2.flex + 0.024 * sin24(t * 2.5) - wind * 0.26;
    const points = [[ax, ay]];
    for (let i = 0; i < 32; i++) {
      const u = (i + 0.5) / 32;
      const r = angle + bend * (0.27 * u + 0.73 * u ** 1.55);
      points.push([points[i][0] + 4.58 * cos23(r), points[i][1] + 4.58 * sin24(r)]);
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
  var { sin: sin25, cos: cos24, PI: PI12 } = Math;
  var mix2 = (a2, b3, q) => a2 + (b3 - a2) * q;
  function rig(p, t, d2) {
    const original = { ...p };
    const rod = rodPose(t, p.roll, d2);
    const x = p.x + cos24(p.roll) * rod.x - sin25(p.roll) * rod.y, y = p.y + sin25(p.roll) * rod.x + cos24(p.roll) * rod.y;
    const s = d2.phase, a2 = d2.age, water4 = p.floatY;
    const air = s === "ready" || s === "cast" && a2 < 1.05;
    let dip = d2.peck * 8, fish = 0, pitch = -0.18, offset = 0;
    if (s === "nibble") {
      fish = ease(a2 / 0.4);
      offset = 135 * (1 - ease(a2 / 0.96)) + 19 * pulse(a2 - 1.3, 0.19) + 14 * pulse(a2 - 1.92, 0.18) + 5 * (1 - d2.peck);
    }
    if (s === "bite" || s === "fight" || s === "landed") {
      const bite = s === "bite" ? ease(a2 / 0.23) : s === "fight" ? ease(((d2.previous?.age ?? 0) + a2) / 0.23) : 1;
      dip = 31 * bite + 3 * sin25(t * 8) * bite;
      fish = 1;
      pitch += bite * (0.35 + 0.17 * sin25(t * 9));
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
        251 + (1 - k) * (49 + 43 * d2.run + 32 * sin25(3 * t)) + kick * 4 * sin25(t * 14),
        q
      );
      p.baitY = mix2(
        p.baitY,
        284 + (1 - k) * (117 + 47 * d2.run + 17 * sin25(t * 4)) + kick * (4 + 3 * d2.run) * cos24(t * 12),
        q
      );
      pitch = mix2(
        pitch,
        -1.24 + (0.65 * sin25(t * 4.4) + (0.17 + 0.19 * d2.run) * sin25(t * 18)) * kick + 0.13 * sin25(t * 3),
        q
      );
      if (s === "landed") {
        p.baitY -= 68 * ease(a2 / 0.53);
        p.baitX += 6 * sin25(a2 * 4) * ease(a2 / 0.5);
        pitch -= 0.23 * ease(a2 / 0.4);
      }
      const slack = s === "landed" ? 0 : 1 - sat(d2.tension * 1.8);
      p.floatX = mix2(p.floatX, mix2(x, p.baitX, 0.44) + slack * 5, q);
      p.floatY = mix2(p.floatY, mix2(y, p.baitY, 0.44) + slack * 11, q);
      p.angle = mix2(p.angle, Math.atan2(x - p.baitX, p.baitY - y), q);
    }
    const readyX = x + 6 * sin25(t * 2), readyY = y + 39;
    if (s === "cast" || s === "ready" || s === "lost" || s === "release") {
      const f = s === "cast" ? sat((a2 - 0.46) / 0.59) : s === "lost" ? 1 - ease(a2 / 0.65) : 0;
      const arc = s === "cast" ? sin25(PI12 * f) : 0;
      const sink = s === "cast" ? ease((a2 - 0.99) / 0.69) : f;
      const launch = ease(f / 0.19) * (1 - f);
      p.floatX = mix2(readyX, p.floatX, f) + arc * 16 - 18 * launch;
      p.floatY = mix2(readyY, p.floatY, f) - arc * 90 + 6 * pulse((s === "cast" ? a2 : 0) - 1.1, 0.06);
      p.angle += arc * 1.15;
      p.baitX = mix2(p.floatX + 4 * sin25(t * 2 - 0.45) - arc * 28, p.baitX, sink);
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
        water: water4,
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
      const fishX = 251 + 6 * sin25((d2.progress + a2) * 4) + swim2 * 126, fishY = 216 + drop * 99 + 65 * swim2;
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
        water: water4,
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
      water: water4,
      air,
      fish,
      pitch,
      offset,
      fishX: p.baitX,
      fishY: p.baitY
    };
  }

  // src/fishing/tide.ts
  var { sin: sin26, cos: cos25, atan2: atan22 } = Math;
  var surface2 = 270;
  function wave(x, t) {
    return surface2 + 4.8 * sin26(0.021 * x - t * 1.34) + 2.6 * sin26(0.039 * x + t * 1.91 + 0.7) + 1.18 * cos25(0.094 * x - t * 2.73) + 0.54 * sin26(0.183 * x + t * 4.1);
  }
  function tide(t) {
    const x = 133 + 4.4 * sin26(t * 0.65) + 1.5 * sin26(t * 1.63);
    const sample = (dx) => wave(x + dx, t - 0.19);
    const y = 0.18 * (sample(-68) + sample(68)) + 0.22 * (sample(-34) + sample(34)) + 0.2 * sample(0) - 0.7;
    const roll = atan22(
      sample(58) - sample(-58) + 0.37 * (sample(38) - sample(-38)),
      152
    );
    const floatX = 316 + 5 * sin26(t * 0.89 + 1) + 2.4 * cos25(t * 1.76);
    const floatY = wave(floatX, t - 0.045);
    const angle = 0.16 * cos25(t * 2.3) + 0.1 * sin26(t * 1.72);
    const baitX = floatX + 5 * sin26(t * 1.37 - 0.9) + 3 * sin26(t * 0.74);
    const baitY = 407 + 2.9 * sin26(t * 1.42 - 0.65) + 0.26 * (floatY - surface2);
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

  // src/ambienceScore.ts
  function roomScore(room, rank = 1) {
    const items2 = room?.items ?? [], rows = 10 + 5 * extensions(rank);
    const floorAt = (x, y) => room?.tiles[tile(x, y)] ?? room?.base ?? 0;
    let painted = 0;
    const patterns = /* @__PURE__ */ new Set();
    const spots = [];
    for (let y = 0; y < rows; y++)
      for (let x = 0; x < cols; x++) {
        const k = floorAt(x, y);
        if (!k) continue;
        painted++;
        patterns.add(k);
        if (x % 5 === 2 && y % 4 === 2) spots.push({ col: x, row: y, weight: 1 });
      }
    if (painted && !spots.length) {
      const p = Number(Object.keys(room.tiles).find((i) => room.tiles[+i] > 0));
      if (Number.isFinite(p))
        spots.push({ col: p % cols, row: Math.floor(p / cols), weight: 1 });
    }
    const flooring = painted ? Math.min(
      16,
      Math.ceil(12 * painted / (cols * rows)) + Math.min(4, (patterns.size - 1) * 2)
    ) : 0;
    const category = (n) => {
      const group = items2.filter((a2) => Math.floor(a2.kind / 3) === n);
      return Math.min(
        18,
        new Set(group.map((a2) => a2.kind)).size * 4 + Math.min(6, group.length * 2)
      );
    };
    const greenery = category(0), comfort = category(1), lighting = category(2);
    const lights = items2.filter((a2) => a2.kind >= 6);
    const plants = items2.filter((a2) => a2.kind < 3);
    let pairs = 0;
    for (const a2 of items2) {
      if (seat(a2.kind)) continue;
      const match = (a2.kind < 3 ? lights : plants).some(
        (b3) => (a2.col - b3.col) ** 2 + (a2.row - b3.row) ** 2 <= 16
      );
      if (match && a2.kind < 3) pairs++;
      spots.push({
        col: a2.col,
        row: a2.row,
        weight: 3 + (match ? 5 : 0) + (floorAt(a2.col, a2.row) ? 1 : 0)
      });
    }
    const harmony = Math.min(
      30,
      Math.min(pairs, lights.length) * 8 + (comfort && lighting && greenery ? 6 : 0)
    );
    const score = flooring + greenery + comfort + lighting + harmony;
    return { score, flooring, greenery, comfort, lighting, harmony, spots };
  }
  function interiors(save) {
    const rooms = Array.from(
      { length: wingCount(save.rank ?? 1) },
      (_, i) => roomScore(save.rooms?.[i], save.rank)
    );
    const points = rooms.reduce((n, r) => n + r.score, 0);
    return { rooms, points, ...decorBenefits(points) };
  }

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
      const star3 = fish.filter((f) => f.points > 0).sort((a2, b3) => b3.points - a2.points || b3.score - a2.score)[0];
      return { power, star: star3, fish };
    });
    return {
      tanks,
      appeal: tanks.reduce((n, t) => n + t.power, 0),
      stockBonus: schoolBonus(tanks.reduce((n, t) => n + t.fish.length, 0)),
      diversity: varietyIncome(varieties.size)
    };
  }
  var Reputation = class {
    constructor(save) {
      this.save = save;
      this.display = survey(save);
      this.decor = interiors(save);
      save.decorBuzz = Math.min(sceneryHeatLimit, save.decorBuzz ?? 0);
      save.scenePhotos ??= 0;
      save.rests ??= 0;
      save.decorIncome ??= 0;
      save.press ??= 0;
      save.premium ??= 0;
      save.starPhotos ??= 0;
    }
    save;
    display;
    decor;
    decorFade = 0;
    fade = 0;
    refreshDecor() {
      this.decor = interiors(this.save);
      if (!this.decor.points) {
        this.save.decorBuzz = 0;
        this.decorFade = 0;
      }
    }
    get decorHeat() {
      return this.save.decorBuzz ?? 0;
    }
    get decorExtra() {
      return this.decor.fee + this.premium - ticketPremium(this.display.appeal + this.buzz);
    }
    snapScene() {
      this.save.scenePhotos++;
      this.save.decorBuzz = Math.min(sceneryHeatLimit, this.decorHeat + 1);
    }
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
      return Math.min(
        100,
        this.display.appeal + this.buzz + this.decor.popularity + this.decorHeat
      );
    }
    get premium() {
      return ticketPremium(this.value);
    }
    get bonus() {
      return rankBonus(this.save.rank);
    }
    get base() {
      const levels = this.save.tanks.reduce(
        (n, t, i) => n + (this.save.exhibits?.[i]?.residents.length ? t.level : 0),
        0
      );
      return 3 + exhibitIncome(levels) + this.display.diversity + this.display.stockBonus + this.bonus;
    }
    get price() {
      return this.base + this.premium + this.decor.fee;
    }
    get flow() {
      return traffic(this.value, extensions(this.save.rank));
    }
    tick(dt) {
      if (this.decorHeat > 0 && (this.decorFade += dt) >= 10) {
        this.decorFade = 0;
        this.save.decorBuzz = this.decorHeat - 1;
      }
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
        decor: {
          fee: this.decor.fee,
          extra: this.decorExtra,
          popularity: this.decor.popularity,
          heat: this.decorHeat,
          ratings: this.decor.rooms.map((r) => r.score)
        },
        basePrice: this.base,
        premium: this.premium,
        flow: this.flow,
        ...this.display
      };
    }
  };

  // src/fishing/ceremony.ts
  var { sin: sin27, cos: cos26, PI: PI13, round: round4 } = Math;
  function orbit2(c2, a2, colour, double) {
    if (a2 < -1.04 || a2 > 1.42) return;
    c2.save();
    if (a2 < 0) {
      const k = ease((a2 + 1.04) / 1.04);
      c2.globalAlpha = ease(k * 4);
      for (let j = 0; j < 18; j++) {
        const r = (1 - k) * (177 + 31 * sin27(j * 7)), theta = j * 2.4 + k * 3;
        for (let i = 3; i >= 0; i--) {
          const x = round4(202 + (r + i * 4) * cos26(theta - i * 0.039)), y = round4(326 + (r + i * 4) * sin27(theta - i * 0.039));
          if (i) box(c2, x, y, 2, 2, "#ffe39997");
          else spark(c2, x, y, 4 + j % 4, j % 2 ? cream : colour);
        }
      }
      halo(c2, 202, 326, 102, "#fff3a464");
    } else {
      for (const offset of double ? [0, 0.55] : [0]) {
        const k = sat((a2 - offset) / 0.84);
        if (k <= 0 || k >= 1) continue;
        c2.globalAlpha = sin27(PI13 * k) * 0.92;
        const tint2 = offset ? "#ffe085" : colour;
        for (let i = 0; i < 16; i++) {
          const theta = i * PI13 / 8 + k * 0.24, r = 32 + 300 * (1 - (1 - k) ** 3);
          const x = round4(202 + cos26(theta) * r), y = round4(281 + sin27(theta) * r);
          line(
            c2,
            tint2,
            1.6,
            x,
            y,
            x - 34 * cos26(theta) * (1 - k),
            y - 34 * sin27(theta) * (1 - k)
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
      spark(c2, 91 * k, -15, 6 + sin27(a2 * 5) * 2, cream);
      c2.restore();
    }
    c2.restore();
  }

  // src/fishing/reveal.ts
  var { cos: cos27, sin: sin28, PI: PI14 } = Math;
  var gold2 = "#ffcc66";
  var teal = "#6affe0";
  function button3(c2, x, y, w, text, fill) {
    step(c2, x, y, w, 54, ink, 6);
    step(c2, x + 2, y + 2, w - 4, 49, fill, 5);
    box(c2, x + 8, y + 4, w - 16, 2, "#ffffff91");
    box(c2, x + 7, y + 45, w - 14, 5, "#05143338");
    label(
      c2,
      text,
      x + w / 2,
      y + 26,
      17,
      fill === gold2 || fill === teal ? ink : cream
    );
  }
  function choice(c2, g2) {
    const l = g2.landing, p = l.prize, t = g2.time, confirm = l.screen === "confirm", swap = l.screen === "swap";
    frame3(c2, 23, 66, 359, 524, hues[quality(p.score)], "#10345a");
    label(
      c2,
      confirm ? "\u653E\u56DE" + seas[g2.zone] + "\uFF1F" : swap ? "\u9009\u62E9\u4E00\u5C3E\u79FB\u56DE\u6682\u517B\u7BB1" : "\u9009\u62E9\u5165\u4F4F\u7684\u9C7C\u7F38",
      202,
      109,
      22,
      cream
    );
    label(c2, kinds[p.id] + "  \xB7  " + p.score + " \u5206", 202, 146, 16, gold2);
    if (confirm) {
      halo(c2, 202, 290, 140, "#47ebff80");
      portrait(c2, l.fish, p.id, t, 212, 289 + 6 * sin28(t * 2), 4);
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
        const list = g2.exhibits.list[i].residents, capacity2 = g2.hall.capacity(i), full = list.length >= capacity2;
        const slot = l.swapPage * 5 + j;
        if (swap && list[slot] === void 0) break;
        step(c2, 40, y, 325, 58, ink, 4);
        step(c2, 42, y + 2, 321, 54, "#17527a", 3);
        if (swap) {
          portrait(c2, l.fish, list[slot], t + j, 82, y + 29, 1.07);
          const old = g2.hall.rep.display.tanks[i].fish[slot];
          const delta = appeal(p.id, p.score).points - old.points;
          label(
            c2,
            kinds[list[slot]] + (old.score ? " " + old.score + "\u5206" : ""),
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
          label(c2, "\u6362\u5165 \u203A", 322, y + 29, 14, gold2);
        } else {
          label(
            c2,
            wings[wingOf(tank2)].name + " " + (i + 1),
            84,
            y + 19,
            11,
            cream
          );
          label(
            c2,
            "Lv." + tank2.level + "  " + list.length + "/" + capacity2,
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
              list.length > 3 ? Math.min(0.59, 3.25 / list.length) : 0.79
            )
          );
          label(
            c2,
            full ? "\u6362\u9C7C \u203A" : "\u5165\u4F4F \u203A",
            328,
            y + 29,
            15,
            full ? gold2 : teal
          );
        }
      }
      const pages = Math.ceil(
        (swap ? g2.exhibits.list[l.tank].residents.length : g2.hall.tanks.length) / 5
      );
      const count2 = swap ? g2.exhibits.list[l.tank].residents.length : g2.hall.tanks.length - l.page * 5;
      if (count2 <= 3) {
        const y = pages > 1 && !swap ? 472 : 500;
        halo(c2, 202, y, 75, "#28cde852");
        for (const sign of [-1, 1]) {
          ornament(c2, 1, 202 + sign * 135, y + 56, 0.85, t);
          ornament(c2, 0, 202 + sign * 118, y + 62, 0.61, t);
          ornament(c2, 2, 202 + sign * 95, y + 62, 0.79, t);
        }
        portrait(c2, l.fish, p.id, t, 208 + sin28(t) * 8, y + sin28(t * 2) * 4, 2.6);
      }
      if (pages > 1) {
        label(c2, "\u2039 \u4E0A\u9875", 100, 553, 15, cream);
        label(
          c2,
          (swap ? l.swapPage : l.page) + 1 + " / " + pages,
          202,
          553,
          15,
          teal
        );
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
  function reveal2(c2, g2) {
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
      c2.rotate(PI14 / 12);
      c2.save();
      c2.rotate(t * 0.09);
      shape(c2, i % 2 ? "#ffffed0e" : col + "14", [0, 0, -13, -460, 38, -460]);
      c2.restore();
    }
    c2.translate(-202, -302);
    const shine2 = l.rare ? 0.59 : 0;
    const flip = ease((a2 + 0.32) / 0.64);
    const zoom = (0.26 + 0.74 * appear) * (1 + 0.055 * pulse(a2 - 0.28, 0.17));
    c2.save();
    c2.translate(
      202 + 49 * (1 - appear),
      326 - 94 * (1 - appear) + 2 * sin28(t * 2)
    );
    c2.rotate((1 - appear) * 0.36);
    c2.scale(Math.max(0.015, Math.abs(cos27(PI14 * flip))) * zoom, zoom);
    c2.translate(-202, -326);
    if (a2 < 0) reverse(c2, t);
    else face(c2, p, l.fish, t, a2, l.record, l.first);
    c2.restore();
    if (l.special) orbit2(c2, a2, col, l.rare);
    for (const start of l.rare ? [0, shine2] : [0]) {
      const q = a2 - start;
      if (q < 0) continue;
      const r = ease(q / 1.35);
      c2.save();
      c2.globalAlpha = 0.76 * (1 - r);
      halo(c2, 202, 266, 340, (start ? "#ffdb9b" : "#d5fffe") + "ce");
      for (let i = 0; i < (l.special ? 72 : 32); i++) {
        const angle = i * 2.4, dist = (1 - (1 - r) ** 4) * (210 + i * 53 % 210);
        spark(
          c2,
          202 + dist * cos27(angle),
          266 + dist * sin28(angle) + 66 * r * r,
          4 + i % 7,
          [gold2, cream, col, teal][i % 4]
        );
      }
      c2.restore();
    }
    for (let i = 0; i < 42; i++)
      spark(
        c2,
        i % 2 ? 16 + i * 31 % 32 : 357 + i * 31 % 32,
        705 - (i * 37 + t * 24) % 702,
        3 + 3 * sin28(t * 3 + i),
        i % 2 ? gold2 : col
      );
    const title = a2 < 0 ? seas[g2.zone] + " \xB7 \u79D8\u85CF" : l.rare && a2 > 0.55 ? p.species >= 350 ? "\u73CD\u7A00\u53CC\u95EA" : morphName(p.id) + "\u73B0\u8EAB" : p.species >= 350 ? "\u7A00\u6709\u7269\u79CD\u73B0\u8EAB" : seas[g2.zone];
    label(c2, title, 202, 57, 24, cream);
    for (const v of [-1, 1])
      spark(c2, 202 + v * 120, 56, 9 + 2 * sin28(t * 5), gold2);
    if (l.special) flourish(c2, a2 - (l.rare ? 0.55 : 0), col);
    if (l.ready) {
      const power = appeal(p.id, p.score).points;
      if (power) {
        step(c2, 115, 562, 175, 29, ink, 4);
        label(c2, "\u5C55\u51FA\u4EBA\u6C14  +" + power, 202, 577, 15, gold2);
      }
      button3(c2, 29, 602, 119, "\u653E  \u751F", "#224e74");
      button3(c2, 157, 602, 219, "\u5E26\u56DE\u6C34\u65CF\u9986  \u203A", gold2);
      label(c2, "\u653E\u751F\u4E5F\u4F1A\u4FDD\u7559\u56FE\u9274\u4E0E\u6700\u9AD8\u5206", 202, 681, 13, "#b0dae4");
    } else label(c2, "\u8F7B\u89E6\u8DF3\u8FC7", 202, 636, 14, cream);
    c2.restore();
  }

  // src/fishing/shadows.ts
  var { cos: cos28, sin: sin29, tanh } = Math;
  var shoals = [
    [1, 5, 24, 0],
    [6, 8, 14, 2],
    [10, 11, 30, 3]
  ].map((ids) => ids.map((k) => new Fish(k, 0, 0, 1)));
  var stencil = document.createElement("canvas");
  stencil.width = 172;
  stencil.height = 116;
  var mask2 = stencil.getContext("2d");
  var shade = mask2.createLinearGradient(0, 22, 0, 94);
  shade.addColorStop(0, "#137899");
  shade.addColorStop(0.22, "#064470");
  shade.addColorStop(0.62, "#052754");
  shade.addColorStop(1, "#266e9d");
  function mysteries(c2, t, z) {
    for (const [i, f] of shoals[z].entries()) {
      const rate = 0.235 + 0.038 * i;
      const p = t * rate + i * 1.7 - 0.36;
      const yaw = (delay) => tanh(5 * cos28(p - rate * delay));
      f.size = 1;
      f.effort = 0.44;
      f.pitch = 0.116 * cos28(2 * p + 1) * yaw(0);
      sampleSwim(f, t, yaw(0), i * 3);
      f.trunk = yaw(0.1);
      f.tailFace = yaw(0.22);
      f.tipFace = yaw(0.34);
      f.turn = f.face - f.tailFace;
      mask2.clearRect(0, 0, 172, 116);
      paintFish(mask2, f, 86, 58, 2.2);
      mask2.globalCompositeOperation = "source-in";
      mask2.fillStyle = shade;
      mask2.fillRect(0, 0, 172, 116);
      mask2.globalCompositeOperation = "source-over";
      const size = [1.36, 1.1, 1.02, 0.89][i] / 2.2;
      c2.save();
      c2.globalAlpha = 0.68 - 0.085 * i + 0.08 * sin29(p);
      c2.translate(201 + 153 * sin29(p), 388 + i * 56 + 15 * sin29(p * 2 + 1));
      c2.drawImage(stencil, -86 * size, -58 * size, 172 * size, 116 * size);
      c2.restore();
    }
  }
  var target = new Fish(1, 0, 0, 1);
  function quarry(c2, r, d2) {
    const f = target;
    f.k = d2.released >= 0 ? d2.released : 1;
    f.size = 1;
    f.pitch = 0;
    f.effort = 0.5 + 0.5 * d2.run;
    f.coil = d2.phase === "fight" ? d2.run * (0.52 + 0.45 * sin29(d2.swim * 7)) : 0;
    sampleSwim(f, d2.swim, 1, 1);
    f.tailPitch = (0.45 + 0.6 * d2.run) * sin29(d2.swim * 5);
    mask2.clearRect(0, 0, 172, 116);
    paintFish(mask2, f, 86, 58, 2.2);
    if (d2.released < 0) {
      mask2.globalCompositeOperation = "source-in";
      mask2.fillStyle = shade;
      mask2.fillRect(0, 0, 172, 116);
      mask2.globalCompositeOperation = "source-over";
    }
    c2.save();
    c2.globalAlpha = r.fish * 0.93;
    c2.translate(r.fishX - r.offset, r.fishY + r.offset * 0.22);
    c2.rotate(r.pitch);
    c2.drawImage(stencil, -81, -35, 106, 71);
    c2.restore();
  }

  // src/fishing/coast.ts
  var { sin: sin30, cos: cos29, PI: PI15, abs: abs14, round: round5 } = Math;
  var reef = new Image();
  var water2 = new Image();
  reef.src = "assets/reef.png";
  water2.src = "assets/ocean.png";
  var backdrop2 = document.createElement("canvas");
  backdrop2.width = 810;
  backdrop2.height = 1440;
  var ready2 = false;
  function landscape() {
    const b3 = backdrop2.getContext("2d");
    b3.scale(2, 2);
    b3.imageSmoothingEnabled = false;
    b3.drawImage(reef, 0, 0, reef.width, reef.height * 0.12, 0, 65, 405, 116);
    b3.globalCompositeOperation = "destination-in";
    const fade = b3.createLinearGradient(0, 64, 0, 104);
    fade.addColorStop(0, "#fff0");
    fade.addColorStop(1, "#fff");
    b3.fillStyle = fade;
    b3.fillRect(0, 0, 405, 190);
    b3.globalCompositeOperation = "destination-over";
    const sky2 = b3.createLinearGradient(0, 0, 0, 179);
    sky2.addColorStop(0, "#0960cd");
    sky2.addColorStop(0.52, "#1b9ffa");
    sky2.addColorStop(1, "#9defff");
    b3.fillStyle = sky2;
    b3.fillRect(0, 0, 405, 190);
    b3.globalCompositeOperation = "source-over";
    halo(b3, 274, 91, 70, "#fffebeab");
    halo(b3, 274, 91, 36, "#fffac9ce");
    disk(b3, 274, 91, 17, "#fff6b1");
    disk(b3, 274, 90, 15, "#ffffea");
    const sea5 = b3.createLinearGradient(0, 180, 0, 278);
    sea5.addColorStop(0, "#0363b2");
    sea5.addColorStop(0.22, "#099ed1");
    sea5.addColorStop(0.65, "#05c4cb");
    sea5.addColorStop(1, "#16dee0");
    b3.fillStyle = sea5;
    b3.fillRect(0, 180, 405, 100);
    box(b3, 0, 180, 405, 1.5, "#e0ffff");
    b3.drawImage(water2, 0, 262, 405, 458);
    const veil = b3.createLinearGradient(0, 263, 0, 640);
    veil.addColorStop(0, "#00e2dc77");
    veil.addColorStop(0.37, "#00c4cc32");
    veil.addColorStop(0.87, "#06327912");
    veil.addColorStop(1, "#092a5900");
    b3.fillStyle = veil;
    b3.fillRect(0, 262, 405, 415);
    ready2 = true;
  }
  function gull(c2, x, y, s, t) {
    const flap = sin30(t * 4.3) * 3.2 + 3;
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
    if (!ready2 && reef.naturalWidth && water2.naturalWidth) landscape();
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
          95 + sin30(i * 11) * 13 + 9 * sin30(t * 0.67 + i),
          0.51 + 0.25 * cos29(i * 7.5),
          t + i
        );
      }
    c2.save();
    c2.globalAlpha = z === 2 ? 0.33 : z === 1 ? 0.53 : 1;
    highlights(c2, t, z ? 246 : 274);
    for (let i = 0; i < 315; i++) {
      const d2 = i * 47.51 % 101 / 101;
      const x = (i * 143.82 + t * (2 + d2 * 12)) % 449 - 28;
      const y = 181 + d2 * d2 * 91 + sin30(t * 1.62 + i * 0.93) * d2 * 2.6;
      const width = (2 + d2 * 12) * (0.7 + 0.3 * cos29(t * 2.1 + i));
      const flash = abs14(x - (z ? 246 : 274)) < 9 + d2 * 56 && sin30(t * 2.8 + i) > 0.13;
      box(
        c2,
        round5(x),
        round5(y),
        round5(width),
        d2 > 0.58 ? 1.6 : 1,
        flash ? "#fffdd9" : i % 4 ? "#baffff88" : "#006ba897"
      );
    }
    c2.restore();
    if (z) ambience(c2, t, z);
    for (let i = 0; i < 16; i++) {
      const x = (z ? 247 : 277) + sin30(i * 9.11) * (i * 2 + 4), y = 183 + i * 5.15 + sin30(t * 1.81 + i);
      const r = Math.max(0, sin30(t * 2.3 + i * 8)) ** 4 * 3;
      if (r > 0.3) {
        box(c2, x - r * 1.6, y, r * 3.2, 1.3, cream);
        box(c2, x, y - r, 1.2, r * 2, cream);
      }
    }
  }
  function shadow(c2, x, y, dir, t, scale, color) {
    c2.save();
    c2.translate(x, y);
    c2.rotate(0.07 * sin30(t * 0.83) * dir);
    c2.scale(dir, 1);
    c2.scale(scale, scale);
    const w = sin30(t * 5.4), tip = -31 + 2 * w * w;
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
  function below(c2, t, z, width = 405) {
    c2.save();
    c2.translate(0, 268);
    shafts(c2, t, width, 452);
    caustics(c2, t, width, 452, 0.818);
    plankton(c2, t, width, 452);
    c2.restore();
    for (let j = 0; j < 3; j++)
      for (let i = 0; i < 7; i++) {
        const p = t * 0.32 + j * 2.3 + i * 0.087;
        shadow(
          c2,
          width / 2 + (width / 2 + 20) * sin30(p),
          343 + 85 * j + 12 * sin30(i * 8.9) + 18 * cos29(p * 1.7),
          Math.tanh(6 * cos29(p)),
          t + i,
          0.26 + 0.08 * cos29(i * 2),
          "#074a8557"
        );
      }
    c2.save();
    c2.translate((width - 405) / 2, 0);
    mysteries(c2, t, z);
    c2.restore();
    if (!z) {
      ornament(c2, 1, 12, 618, 0.75, t, 1.4);
      ornament(c2, 4, width - 18, 619, 0.85, t, 2.3);
      ornament(c2, 3, 18, 641, 0.55, t);
      ornament(c2, 0, width - 20, 644, 0.6, t);
    }
    for (let n = 0; n < 16; n++) {
      const x = (n % 2 ? width - 67 : 61) + 11 * sin30(n * 17) + 3.3 * sin30(t * 1.5 + n), y = 622 - (t * (11 + n % 5) + n * 64) % 300;
      const r = 0.8 + n % 4 * 0.68;
      c2.strokeStyle = "#a9ffffa6";
      c2.lineWidth = 0.65;
      c2.beginPath();
      c2.arc(x, y, r, 0, PI15 * 2);
      c2.stroke();
      box(c2, x - r * 0.65, y - r * 0.85, 1.1, 1.1, "#f3ffff");
    }
  }
  function foam(c2, t, p) {
    for (let x = 0; x < 405; x += 2) {
      const y = round5(wave(x, t)), dx = abs14(x - p.x), wake = dx > 52 && dx < 95;
      const f = sin30(x * 0.122 - t * 2) + sin30(x * 0.253 + t * 1.57) + sin30(x * 1.1);
      const crest4 = round5(Math.max(0.2, 1.15 + f * 0.9 + (wake ? 1.6 : 0)));
      box(c2, x, y - crest4, 2, crest4 + 2, "#eaffff");
      box(c2, x, y + 1, 2, 1.7, "#72faff");
      if (f > 0.05) box(c2, x, y + 4 + round5(f * 1.7), 2, 1.5, "#cfffff9e");
      if (wake && f > 1) box(c2, x, y - round5(f * 3.3), 2, 2, "#ffffff");
    }
  }

  // src/fishing/wide.ts
  var water3 = new Image();
  water3.src = "assets/panorama.png";
  var layer = document.createElement("canvas");
  layer.width = 810;
  layer.height = 1440;
  var sea4 = layer.getContext("2d");
  sea4.scale(2, 2);
  function panorama(c2, t, zone) {
    const w = screenFit.width;
    if (!zone) skySea(sea4, t, zone);
    const dx = (w - 405) / 2;
    if (zone) {
      c2.drawImage(horizon(zone, w), 0, 0, w, 273);
      c2.save();
      c2.translate(dx, 0);
      ambience(c2, t, zone);
      c2.restore();
      for (let x = 0; x < w; x += 405) {
        c2.save();
        c2.translate(x, 0);
        c2.globalAlpha = 0.46;
        highlights(c2, t, dx + 246 - x);
        c2.restore();
      }
      for (let j = 0; j < 840; j++) {
        const d2 = j * 17.33 % 97 / 97;
        box(
          c2,
          (j * 77.51 + t * (3 + 8 * d2)) % w,
          183 + 82 * d2 * d2,
          3 + 9 * d2,
          1,
          zone === 1 ? "#ffe28955" : "#93fdfd55"
        );
      }
    } else {
      c2.drawImage(layer, 0, 0, 810, 560, dx, 0, 405, 280);
      for (const side of [-1, 1]) {
        c2.save();
        c2.translate(side < 0 ? dx : dx + 405, 0);
        c2.scale(side, 1);
        for (let i = 0; i < 2; i++) {
          const a2 = side < 0 ? 0 : 584;
          c2.save();
          c2.translate(i * dx / 2, 0);
          if (side > 0 === (i === 0)) {
            c2.translate(dx / 2, 0);
            c2.scale(-1, 1);
          }
          c2.drawImage(layer, a2, 0, 226, 560, 0, 0, dx / 2 + 0.5, 280);
          c2.restore();
        }
        c2.restore();
      }
    }
    c2.save();
    c2.beginPath();
    c2.moveTo(0, 720);
    for (let x = 0; x <= w + 4; x += 3) c2.lineTo(x, wave(x - dx, t));
    c2.lineTo(w, 720);
    c2.closePath();
    c2.clip();
    if (!zone) c2.drawImage(water3, 0, 260, w, 460);
    else habitat(c2, zone, t, w);
    below(c2, t, zone, w);
    for (let i = 0; i < 12; i++) {
      const x = 44 + i * 119;
      ornament(
        c2,
        zone === 2 ? 4 : i % 5,
        x,
        689 + Math.sin(i * 7) * 46,
        0.57 + 0.27 * Math.cos(i * 3),
        t,
        i
      );
    }
    c2.restore();
    for (let x = 0; x < w; x += 2) {
      if (x >= dx && x < dx + 405) continue;
      const y = Math.round(wave(x - dx, t));
      box(c2, x, y - 1, 2, 3, "#d6fcff");
      if (Math.sin(x * 0.12 - t) > 0) box(c2, x, y + 2, 2, 2, "#8ffaff");
    }
  }
  function fishUI(c2, g2) {
    const w = screenFit.width, f = g2.fishing;
    if (g2.outfit.screen && !g2.landing.prize) return equipment(c2, g2);
    if (g2.landing.prize) {
      c2.save();
      box(c2, 0, 0, w, 720, "#04132d88");
      c2.translate((w - 405) / 2, 0);
      reveal2(c2, g2);
      c2.restore();
      return;
    }
    if (!f.hud) return;
    plate(c2, 23, 20, 144, 58, "\u2039 \u8FD4\u822A");
    plate(c2, w / 2 - 123, 18, 246, 60, seas[g2.zone]);
    plate(c2, w - 252, 20, 116, 58, g2.save.quiet ? "\u5F00\u58F0\u97F3" : "\u9759\u97F3");
    plate(c2, w - 124, 20, 104, 58, "\u9690\u85CF");
    if (g2.outfit.available) {
      plate(c2, 26, 613, 149, 76, "\u6D77\u57DF");
      plate(c2, 192, 613, 149, 76, "\u88C5\u5907");
    }
    c2.save();
    c2.translate(w - 237, 692);
    c2.scale(1.4, 1.4);
    c2.translate(-202, -693);
    controls(c2, f.duel);
    c2.restore();
  }
  function fishingTap(g2, x, y, id, watch2) {
    const w = screenFit.width, f = g2.fishing, local = x - (w - 405) / 2;
    if (g2.landing.prize) {
      g2.landing.down(local, y, watch2);
      return;
    }
    if (!f.hud) {
      f.hud = true;
      return;
    }
    if (g2.outfit.screen) return gearTap(g2, x, y);
    if (y < 88) {
      if (x < 175) g2.returnFromFishing();
      else if (x > w - 130) f.hud = false;
      else if (x > w - 260) g2.sound.toggle();
      else if (Math.abs(x - w / 2) < 130) g2.outfit.down(200, 30);
    } else if (g2.outfit.available && y > 598 && x < 353)
      g2.outfit.down(x < 185 ? 50 : 350, 651);
    else if (y > 530 || ["fight", "bite"].includes(f.duel.phase))
      f.duel.press(id);
  }

  // src/spotlight.ts
  var gold3 = "#ffd166";
  var aqua4 = "#71f6d6";
  var navy6 = "#0a2446";
  var models = kinds.map((k, i) => new Fish(i, 0, 0, 1));
  function stars(g2) {
    return g2.hall.rep.display.tanks.flatMap(
      (tank2, i) => tank2.fish.filter((v) => v.points).map((v) => ({ ...v, tank: i }))
    ).sort((a2, b3) => b3.points - a2.points || b3.score - a2.score);
  }
  function crest3(c2, x, y, t) {
    c2.save();
    c2.translate(x, y);
    shape(c2, gold3, [-8, -4, -4, -1, 0, -7, 4, -1, 8, -4, 6, 4, -6, 4], 1.4);
    box(c2, -6, 2, 12, 1, cream);
    box(c2, -5, 4, 10, 1, "#d66b25");
    box(c2, -1, -2, 3, 3, "#ed614d");
    spark(c2, 4, -4, 2 + 2 * Math.sin(t * 4), cream);
    c2.restore();
  }
  function placard(c2, value, t) {
    halo(c2, 0, -91, 44, "#ffca5546");
    step(c2, -34, -108, 68, 24, ink, 4);
    step(c2, -32, -106, 64, 19, gold3, 3);
    step(c2, -31, -105, 62, 17, "#70304c", 3);
    crest3(c2, -19, -96, t);
    label(c2, "+" + value, 9, -96, 13, cream);
    const x = 38 * Math.sin(t * 1.14);
    spark(c2, x, -84, 4, gold3);
  }
  function showReport(c2, g2) {
    const h = g2.hall, r = h.rep, s = g2.save, t = g2.time;
    c2.save();
    box(c2, 0, 0, 405, 720, "#05142bc9");
    frame3(c2, 13, 30, 379, 653, gold3, "#103559");
    label(c2, "\u6211\u7684\u6C34\u65CF\u4E16\u754C", 202, 70, 23, cream);
    step(c2, 314, 53, 57, 33, navy6, 4);
    label(c2, "\u5173\u95ED", 343, 70, 14, aqua4);
    step(c2, 31, 99, 343, 116, navy6, 5);
    crest3(c2, 55, 124, t);
    label(c2, "\u4EBA\u6C14", 87, 124, 16, cream);
    label(c2, "" + r.value, 140, 122, 25, gold3);
    label(
      c2,
      "\u5BA2\u6D41\u901F\u5EA6 +" + Math.round((r.flow - 1) * 100) + "%",
      297,
      124,
      15,
      aqua4
    );
    for (let i = 0; i < 25; i++) {
      const x = 47 + i * 12.5;
      box(c2, x, 147, 10, 11, "#254c6b");
      const w = Math.min(1, Math.max(0, (r.value - i * 4) / 4)) * 10;
      box(c2, x, 147, w, 11, i < 15 ? "#29d8b6" : "#ffbb43");
      box(c2, x, 147, w, 3, cream);
    }
    label(
      c2,
      "\u5C55\u9C7C " + r.display.appeal + "  \xB7  \u88C5\u4FEE " + r.decor.popularity + "  \xB7  \u70ED\u5EA6 " + (r.buzz + r.decorHeat) + "  \xB7  \u4E0A\u9650 100",
      202,
      185,
      14,
      cream
    );
    label(c2, "\u95E8\u7968 " + h.price + " \u91D1", 97, 241, 19, gold3);
    label(
      c2,
      "\u57FA\u7840 " + r.base + " + \u88C5\u4FEE " + r.decor.fee + " + \u4EBA\u6C14 " + r.premium,
      263,
      241,
      13,
      cream
    );
    step(c2, 31, 266, 343, 61, navy6, 4);
    const watching = g2.halls.flatMap((a2) => a2.guests).filter((v) => v.phase === "watch" || v.phase === "photo").length;
    [
      [watching, "\u56F4\u89C2\u4E2D"],
      [s.starPhotos, "\u660E\u661F\u7167"],
      [s.premium + " \u91D1", "\u7D2F\u8BA1\u4EBA\u6C14\u52A0\u6210"]
    ].forEach(([value, title], i) => {
      const x = [82, 186, 303][i];
      label(c2, String(value), x, 286, 17, i === 2 ? gold3 : aqua4);
      label(c2, String(title), x, 310, 12, cream);
    });
    label(c2, "\u660E\u661F\u9C7C\u699C", 202, 354, 18, gold3);
    for (const d2 of [-1, 1]) {
      line(c2, "#67c1bf", 1, 202 + 55 * d2, 354, 202 + 133 * d2, 354);
      spark(c2, 202 + 134 * d2, 354, 5, gold3);
    }
    const top2 = stars(g2).slice(0, 3);
    for (const [i, v] of top2.entries()) {
      const y = 377 + i * 75;
      step(c2, 31, y, 343, 69, navy6, 5);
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
        aqua4
      );
      label(c2, "+" + v.points, 337, y + 21, 17, gold3);
      label(c2, v.tank + 1 + " \u7F38 \u203A", 337, y + 47, 12, cream);
    }
    if (!top2.length) {
      halo(c2, 202, 416, 61, "#28cde876");
      portrait(c2, models[13], 13, t, 212, 412 + Math.sin(t * 1.7) * 4, 1.73);
      spark(c2, 152, 397, 6, gold3);
      spark(c2, 258, 421, 5, aqua4);
    }
    if (top2.length < 3) {
      const y = [468, 503, 540][top2.length];
      label(c2, "\u5C55\u51FA\u7A00\u6709\u7269\u79CD\u3001\u7A00\u6709\u82B1\u8272\u6216 640 \u5206\u4EE5\u4E0A\u7684\u9C7C", 202, y + 8, 14, cream);
      label(
        c2,
        "\u7A00\u6709\u7269\u79CD +12  \xB7  \u7A00\u6709\u82B1\u8272 +16  \xB7  \u8BC4\u5206 +6 \u81F3 24",
        202,
        y + 33,
        13,
        aqua4
      );
      if (top2.length < 2)
        label(
          c2,
          "\u6BCF\u6EE1 20 \u4EBA\u6C14\uFF0C\u95E8\u7968\u52A0 1 \u91D1\uFF0C\u6700\u591A\u52A0 5 \u91D1",
          202,
          y + 62,
          12,
          cream
        );
    }
    label(c2, "\u660E\u661F\u7167\u6BCF\u5F20 +2 \u70ED\u5EA6\uFF0C\u4E0A\u9650 15\uFF0C\u6BCF 8 \u79D2\u51CF 1", 202, 625, 13, cream);
    label(c2, "\u5728\u5C55\u7269\u79CD\u3001\u6570\u91CF\u548C\u6709\u9C7C\u7684\u5C55\u7F38\u7B49\u7EA7\u5171\u540C\u63D0\u5347\u7968\u4EF7", 202, 649, 12, aqua4);
    c2.restore();
  }

  // src/life/migration.ts
  function upgradeCatalog(s) {
    const old = s.catalogSize ?? (s.stock.length <= 24 ? 12 : total);
    const move = (id) => id >= old ? id - old + total : id;
    if (old < total) {
      const inventory2 = Array(kinds.length).fill(0);
      s.stock.forEach((v, k) => inventory2[move(k)] = v);
      s.stock = inventory2;
      for (const e of s.exhibits ?? []) e.residents = e.residents.map(move);
      if (s.best) {
        const best = Array(kinds.length).fill(null);
        s.best.forEach((p, i) => {
          if (p) best[move(i)] = { ...p, id: move(p.id) };
        });
        s.best = best;
      }
      if (s.heldScores)
        s.heldScores = Object.fromEntries(
          Object.entries(s.heldScores).map(([id, list]) => [move(+id), list])
        );
      if (s.pending) s.pending = { ...s.pending, id: move(s.pending.id) };
      if (s.brood) {
        s.brood.parents = s.brood.parents.map(move);
        for (const child of s.brood.children) child.id = move(child.id);
      }
    }
    s.catalogSize = total;
    s.stock = kinds.map((_, i) => s.stock[i] ?? 0);
    if (s.best) s.best = kinds.map((_, i) => s.best[i] ?? null);
    return s;
  }

  // src/fishing/foamSound.ts
  function foamSound(ctx3) {
    const rate = ctx3.sampleRate, buf2 = ctx3.createBuffer(2, rate, rate);
    let seed = 60519;
    const rng = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    for (let j = 0; j < 280; j++) {
      const t = rng() ** 1.74 * 0.81, hz = 235 + 2100 * rng() ** 2 + 730 * t;
      const start = Math.floor(rate * t), len = Math.floor(rate * (0.016 + 7 / hz + rng() * 0.035));
      const vol = (0.018 + 0.042 * rng()) * (1 - t) ** 1.52, pan = rng(), pitch = 0.12 + 0.31 * rng();
      const a2 = buf2.getChannelData(0), b3 = buf2.getChannelData(1);
      for (let i = 0; i < len; i++) {
        const u = i / len, phase = 2 * Math.PI * hz * i / rate * (1 + pitch * u);
        const sample = vol * Math.min(1, u * 30) * Math.exp(-5 * u) * (Math.sin(phase) + 0.24 * (rng() - 0.5));
        a2[start + i] += sample * (1 - pan);
        b3[start + i] += sample * pan;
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
    bell(f, vol, pan, delay = 0, duration3 = 1.24, out = this.mix) {
      for (const [ratio, gain, tail] of [
        [1, 1, 1],
        [2.006, 0.28, 0.67],
        [3.98, 0.105, 0.31],
        [5.08, 0.046, 0.2]
      ]) {
        this.tone(
          f * ratio,
          f * ratio * 0.999,
          duration3 * tail * 1.39,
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
        duration3,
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
  var { sin: sin31, cos: cos30 } = Math;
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
      const t = this.age, z = this.zone, v = this.v, b3 = this.bus;
      this.beds.forEach(({ gain, filter }, i) => {
        const surf = 0.5 + 0.32 * sin31(t * (1.03 + 0.14 * i) + 2 * i) + 0.18 * cos30(t * 2.21 + i * 4);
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
        this.nextLap = t + 1.58 + 0.46 * sin31(t * 7) + z * 0.4;
        const side = 0.7 * sin31(t * 2.5);
        v.bubbles(0.22, side, 0.72 + 0.14 * cos30(t), b3);
        v.hiss(720, 205, 0.82, 0.104, side, 0, 0.075, 0.67, b3);
        for (let j = 0; j < 4; j++)
          v.drop(235 + 97 * j + 67 * cos30(t + j), 0.015, 0.045 * j * j, side, b3);
      }
      if (t < this.nextCall) return;
      const p = 0.65 * cos30(t * 0.53), n = this.count++;
      this.nextCall = t + [7.3, 5.6, 3.4][z] + 1.2 * sin31(n * 23 + 2);
      if (!z) {
        for (const j of [0, 1]) {
          const hz = (918 + 43 * sin31(n)) * (1 - 0.12 * j);
          v.tone(
            hz,
            hz * 0.46,
            0.82,
            0.029 - j * 0.01,
            p,
            j * 0.54,
            0.125,
            "triangle",
            b3
          );
          v.tone(hz * 2, hz * 1.12, 0.54, 0.011, p, j * 0.54, 0.13, "sine", b3);
        }
      } else if (z === 1) {
        const f = n % 2 ? 392 : 330;
        v.bell(f, 0.038, p, 0, 2.2, b3);
        v.bell(f * 1.5, 0.015, p, 0.38, 1.6, b3);
        v.hiss(1400, 460, 1.8, 0.066, -p, 0.16, 0.32, 1.1, b3);
      } else {
        for (let j = 0; j < 6; j++) {
          const f = 3420 + 42 * cos30(n + j * 0.7);
          v.tone(f, f * 1.049, 0.095, 0.012, p, j * 0.071, 0.022, "sine", b3);
        }
        v.hiss(670, 1190, 2, 0.036, -p, 0.05, 0.53, 1.6, b3);
        if (n % 2 === 0) v.tone(524, 331, 1.12, 0.029, -p, 0.68, 0.18, "sine", b3);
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
            const r = sample(), angle = r.pitch + 0.17 * Math.sin(d2.swim * 6);
            this.wake.push({
              x: r.fishX - 61 * Math.cos(angle),
              y: r.fishY - 61 * Math.sin(angle),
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
    swapPage = 0;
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
      this.swapPage = 0;
      this.tank = -1;
      this.screen = "card";
      this.fish = new Fish(p.id, 0, 0, 1);
      this.fish.size = 1;
      this.first = !s.stock[p.id] && !s.best?.[p.id];
      this.record = p.score > (s.best?.[p.id]?.score ?? 0);
      if (!s.pending) this.g.journal.record("catch", [p.id]);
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
        page: this.screen === "swap" ? this.swapPage : this.page,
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
      if (this.screen === "swap" && y >= 540 && y <= 592) {
        this.swapPage = Math.max(
          0,
          Math.min(
            Math.floor((g2.exhibits.list[this.tank].residents.length - 1) / 5),
            this.swapPage + (x < 146 ? -1 : x > 258 ? 1 : 0)
          )
        );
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
        const slot = this.swapPage * 5 + j;
        if (slot < g2.exhibits.list[this.tank].residents.length)
          this.keep(this.tank, slot, view);
        return;
      }
      const i = this.page * 5 + j;
      if (!g2.hall.tanks[i]) return;
      this.swapPage = 0;
      this.tank = i;
      if (g2.exhibits.list[i].residents.length >= g2.hall.capacity(i))
        this.screen = "swap";
      else this.keep(i, -1, view);
    }
    keep(i, j, view) {
      const g2 = this.g, p = this.prize;
      if (!p) return;
      if (i >= 0 && !g2.exhibits.receive(i, p.id, j, p.score, p)) return;
      if (i < 0) {
        register(g2.save, p.id, "\u9493\u83B7", { prize: p });
        g2.exhibits.storeScore(p.id, p.score);
      }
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

  // src/breeding.ts
  var Nursery = class {
    constructor(g2) {
      this.g = g2;
      const s = g2.save;
      s.hatched ??= 0;
      this.ids = this.brood?.parentUids?.slice() ?? this.visible.slice(0, 2).map((a2) => a2.uid);
      if (this.brood) this.advance(0);
    }
    g;
    open = false;
    page = 0;
    slot = 0;
    ids = [];
    replay = -1;
    get brood() {
      return this.g.save.brood;
    }
    get visible() {
      const list = this.g.save.individuals ?? [];
      const end = Math.max(0, list.length - this.page * 6);
      return list.slice(Math.max(0, end - 6), end).reverse();
    }
    get pages() {
      return Math.max(1, Math.ceil((this.g.save.individuals?.length ?? 0) / 6));
    }
    get pair() {
      return this.brood?.parents ?? this.ids.map(
        (id) => this.g.save.individuals.find((a2) => a2.uid === id).kind
      );
    }
    get valid() {
      return this.ids.length === 2 && this.ids[0] !== this.ids[1] && this.ids.every((id) => this.g.save.individuals?.some((a2) => a2.uid === id));
    }
    get time() {
      return this.replay >= 0 ? this.replay : this.brood?.shown ?? 0;
    }
    get ready() {
      return this.brood?.elapsed === duration2 && this.time === duration2 && this.replay < 0;
    }
    get report() {
      const t = this.time;
      return {
        pair: this.pair,
        ids: this.brood ? this.brood.parentUids : this.ids,
        slot: this.slot,
        page: this.page,
        valid: this.valid,
        time: t,
        elapsed: this.brood?.elapsed,
        replay: this.replay,
        ready: this.ready,
        children: this.brood?.children.map(
          (a2, i) => t >= burstAt(i) ? a2.id : null
        )
      };
    }
    pick(uid) {
      if (this.brood || !this.g.save.individuals?.some((a2) => a2.uid === uid))
        return;
      if (this.ids[1 - this.slot] === uid) {
        this.ids.reverse();
        this.slot = 1 - this.slot;
        return;
      }
      this.ids[this.slot] = uid;
      this.slot = 1 - this.slot;
      this.g.ping(460);
    }
    start() {
      if (this.brood || !this.valid) return;
      const parents = this.pair;
      this.g.until = 0;
      this.g.save.brood = {
        parents,
        parentUids: this.ids.slice(),
        children: Array.from({ length: 3 }, () => hatch(parents)),
        started: Date.now(),
        elapsed: 0,
        shown: 0
      };
      this.g.persist();
      this.g.ping(490);
    }
    advance(dt) {
      const b3 = this.brood;
      if (!b3) return;
      if (b3.elapsed >= duration2 && b3.shown === duration2 && this.replay < 0)
        return;
      const prev = this.time, old = stage(b3.elapsed);
      b3.elapsed = Math.min(
        duration2,
        Math.max((Date.now() - b3.started) / 1e3, b3.elapsed + dt)
      );
      const shown = b3.shown ?? Math.min(b3.elapsed, intro);
      if (b3.elapsed <= intro || shown >= revealEnd) b3.shown = b3.elapsed;
      else
        b3.shown = Math.min(
          b3.elapsed,
          Math.max(intro, shown) + (this.open ? Math.min(dt, Math.max(0, b3.elapsed - intro)) : 0)
        );
      if (this.replay >= 0) {
        this.replay += dt * (prev < intro ? 2.5 : prev < revealEnd ? 1 : 4);
        if (this.replay >= duration2) this.replay = -1;
      }
      if (b3.shown >= revealEnd) b3.shown = b3.elapsed;
      const t = this.time;
      if (this.open && dt > 0) {
        if (stage(prev) !== stage(t)) this.g.ping(280 + stage(t) * 70);
        if (prev < revealEnd && t >= intro)
          b3.children.forEach((child, i) => {
            const notes = special(child.id) ? [523, 659, 784, 1047, 1319] : [440, 660];
            notes.forEach((f, j) => {
              const at = burstAt(i) + j * 0.135;
              if (prev < at && t >= at) this.g.ping(f);
            });
          });
      }
      if (old !== stage(b3.elapsed) || stage(prev) !== stage(t)) this.g.persist();
    }
    close() {
      this.open = false;
      this.replay = -1;
      this.g.until = 0;
      if (this.brood) this.g.persist();
    }
    collect() {
      const b3 = this.brood;
      if (!b3 || !this.ready) return;
      for (const baby of b3.children) {
        this.g.save.stock[baby.id]++;
        register(this.g.save, baby.id, "\u7E41\u80B2", {
          parents: b3.parents,
          parentUids: b3.parentUids,
          origin: baby.origin
        });
      }
      this.g.save.hatched += b3.children.length;
      this.g.journal.record(
        "breed",
        b3.children.map((a2) => a2.id)
      );
      this.g.save.brood = void 0;
      this.g.exhibits.page = Math.floor(b3.children[0].id / 6);
      this.page = this.slot = 0;
      this.close();
      this.g.persist();
      this.g.ping(680);
      this.g.note("3 \u53EA\u65B0\u4F19\u4F34\u5DF2\u5165\u6682\u517B\u7BB1\uFF0C\u56FE\u9274\u5DF2\u66F4\u65B0");
    }
    down(x, y) {
      if (x < 0 || x > 1100) return;
      if (y >= 28 && y < 92 && x < 160) return this.close();
      const b3 = this.brood;
      if (b3) {
        if (y < 603 || y > 678) return;
        if (this.replay >= 0) {
          if (x >= 735) this.replay = -1;
          return;
        }
        if (this.ready) {
          if (x >= 735) this.collect();
          else if (x >= 488 && x < 715) this.replay = 0;
        } else if (x >= 735) {
          if (this.time >= intro && this.time < revealEnd && b3.elapsed >= revealEnd) {
            b3.shown = b3.elapsed;
            this.g.persist();
          } else this.close();
        }
        return;
      }
      if (x < 536) {
        if (y >= 152 && y < 410) this.slot = x < 268 ? 0 : 1;
        if (y >= 575 && y <= 651 && x >= 22 && x <= 510) this.start();
        return;
      }
      if (y >= 172 && y < 568) {
        const i = Math.floor((y - 172) / 132) * 2 + (x >= 815 ? 1 : 0);
        const a2 = this.visible[i];
        if (a2) this.pick(a2.uid);
      } else if (y >= 583 && y <= 650) {
        if (x < 699) this.page = Math.max(0, this.page - 1);
        if (x >= 932) this.page = Math.min(this.pages - 1, this.page + 1);
      }
    }
  };

  // src/life/archive.ts
  var Archive = class {
    open = false;
    filter = 0;
    page = 0;
    row = 0;
    items = [];
    slots = /* @__PURE__ */ new Map();
    model = new Fish(0, 0, 0, 1);
    get selected() {
      return this.items[this.page * 6 + this.row];
    }
    get pages() {
      return Math.max(1, Math.ceil(this.items.length / 6));
    }
    show(g2, filter = 0) {
      this.open = true;
      this.filter = filter;
      this.slots = locations(g2.save);
      this.items = (g2.save.individuals ?? []).filter(
        (a2) => filter === 0 || (filter === 1 ? baseId(a2.kind) === g2.atlas.index : this.slots.has(a2.uid) === (filter === 2))
      ).reverse();
      this.select(0, 0);
    }
    select(page, row) {
      this.page = page;
      this.row = row;
      if (this.selected) {
        this.model = new Fish(this.selected.kind, 0, 0, 1);
        this.model.size = 1;
      }
    }
    down(g2, u, y) {
      const x = u - screenFit.width / 2 + 540;
      if (x < 0 || x > 1080) return;
      if (y >= 38 && y < 103 && x < 170) {
        this.open = false;
        return;
      }
      if (x < 526) {
        if (x >= 24 && x <= 510 && y > 588 && y < 657 && this.selected) {
          g2.atlas.morph = morphOf(this.selected.kind);
          g2.atlas.select(baseId(this.selected.kind));
          this.open = false;
        }
        return;
      }
      if (y >= 118 && y < 176) {
        const i = Math.floor((x - 536) / 129);
        if (i >= 0 && i < 4 && (i !== 1 || g2.atlas.index !== total))
          this.show(g2, i);
      } else if (y >= 188 && y < 596) {
        const r = Math.floor((y - 188) / 68);
        if (this.items[this.page * 6 + r]) this.select(this.page, r);
      } else if (y >= 599 && y < 658) {
        if (x < 683 && this.page > 0) this.select(this.page - 1, 0);
        if (x > 910 && this.page + 1 < this.pages) this.select(this.page + 1, 0);
      }
    }
  };

  // src/wingWater.ts
  function wingWater(c2, i, t, width, height, mini) {
    const w = wings[i], sin39 = Math.sin;
    c2.save();
    const tint2 = c2.createLinearGradient(0, 0, 0, height);
    tint2.addColorStop(0, w.light + "42");
    tint2.addColorStop(0.48, w.dark + "65");
    tint2.addColorStop(1, w.dark + "28");
    c2.fillStyle = tint2;
    c2.fillRect(0, 0, width, height);
    c2.scale(width / 405, height / 720);
    if (i === 1 || i === 2) {
      c2.globalAlpha = 0.58;
      for (const [j, x] of [9, 57, 320, 384, 355, 33].entries()) {
        ornament(
          c2,
          i === 1 ? j % 2 ? 0 : 3 : j % 2 ? 1 : 4,
          x,
          462 + 23 * (j % 3),
          1.46 + sin39(j * 4) * 0.48,
          t,
          j
        );
      }
    }
    if (i === 3) {
      for (let j = 0; j < 6; j++) {
        const phase = t * 2.15 + j * 7, x = 44 + j * 63 + sin39(phase * 0.35) * 17, y = 118 + j * 137 % 306 + sin39(phase * 0.47) * 21 + sin39(phase) * 4;
        c2.save();
        c2.translate(x, y);
        const k = 0.55 + j % 3 * 0.32;
        c2.scale(k, k);
        halo(c2, 0, 5, 56, "#db9bff66");
        for (let b3 = -2; b3 <= 2; b3++)
          for (let m = 0; m < 14 + 3 * sin39(b3); m++) {
            const d2 = b3 * 6 + sin39(m * 0.48 - phase * 0.7 + b3) * m * 0.34;
            box(c2, Math.round(d2), 4 * m, 2, 4, m % 4 ? "#eac4ff81" : "#fff1ffbb");
          }
        for (let n = 0; n <= 9; n++) {
          const a2 = Math.round(
            Math.sqrt(100 - n * n) * (2.05 + 0.24 * sin39(phase))
          );
          box(
            c2,
            -a2,
            -n * 2,
            a2 * 2,
            2,
            n === 9 ? "#fffaffdd" : n === 0 ? "#ffcfefed" : "#bc95ffb0"
          );
          box(c2, -a2 + 3, -n * 2, 3, 2, "#fff2ffcc");
        }
        for (let n = -2; n <= 2; n++) step(c2, n * 7 - 3, 0, 6, 5, "#ffbff0");
        c2.restore();
      }
    }
    if (i === 4) {
      for (const [j, x] of [17, 83, 287, 360].entries()) {
        const y = 147 + j * 101 % 198;
        for (let n = 0; n < 12; n++) {
          const Y3 = y + n * 28;
          if (Y3 > 466) break;
          step(c2, x, Y3, 37, 28, "#1b3859ab");
          box(c2, x + 2, Y3, 32, 2, "#eece8d80");
          for (let a2 = 0; a2 < 4; a2++)
            box(c2, x + 4 + a2 * 8, Y3 + 2, 4, 24, "#d7aa6647");
        }
        step(c2, x - 7, y - 12, 51, 13, "#493f4da6");
        box(c2, x - 6, y - 11, 49, 3, "#ffcd79a4");
        for (let n = 0; n < 6; n++)
          box(c2, x + n * 7, y - 9, 3, 10 + 17 * sin39(n + j) ** 2, "#2a806eb5");
      }
    }
    if (i === 5) {
      c2.globalCompositeOperation = "screen";
      for (let n = 0; n < 405; n += mini ? 9 : 3) {
        const y = 104 + sin39(n * 0.017 + t * 0.4) * 29 + sin39(n * 0.024 + t * 0.35) * 23;
        for (let a2 = 0; a2 < 12; a2++)
          box(
            c2,
            n,
            y + a2 * 9,
            mini ? 9 : 3,
            9,
            a2 < 5 ? "#91a2ff22" : a2 === 10 ? "#56ffcb72" : "#6fffdc36"
          );
      }
      for (let n = 0; n < 24; n++) {
        const x = n * 53 % 405, y = 82 + n * 73 % 346;
        const l = 2 + sin39(t * 2 + n) * 2;
        box(c2, x - l, y, l * 2, 1, "#dbffffbb");
        box(c2, x, y - l, 1, l * 2, "#ffffffcc");
      }
    }
    c2.restore();
  }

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
          residents: old.filter((_, j) => j % s.tanks.length === i).slice(0, capacity(t, s.rank)),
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
      restoreIndividuals(s, starters);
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
      return this.g.hall.capacity(this.index);
    }
    sync() {
      while (this.list.length < this.g.hall.tanks.length)
        this.list.push({ residents: [], uids: [], decor: [] });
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
      this.g.hall.cancel();
      this.g.save.wing = this.g.save.tanks[i].wing ?? 0;
      this.g.persist();
      this.index = i;
      this.g.hall.selected = i;
      this.g.hall.camera.focus(this.g.save.tanks[i].row);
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
      values.sort((a2, b3) => a2 - b3);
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
    receive(i, k, swap, score = 0, prize2) {
      const residents = this.list[i].residents, group = this.groups[i];
      if (swap < 0 && residents.length >= this.g.hall.capacity(i)) return false;
      if (swap >= residents.length) return false;
      const slot = swap < 0 ? residents.length : swap;
      const scores = this.list[i].scores;
      if (swap >= 0) this.storeScore(residents[slot], scores[slot]);
      (this.list[i].uids ??= [])[slot] = register(this.g.save, k, "\u9493\u83B7", {
        score,
        prize: prize2
      });
      scores[slot] = score;
      residents[slot] = k;
      this.g.hall.rep.refresh();
      group[slot] = settle(
        new Fish(k, 202, 238, 1),
        group.filter((_, j) => j !== slot)
      );
      return true;
    }
    transfer(k, add) {
      const a2 = this.current.residents, group = this.groups[this.index];
      if (add) {
        if (this.reserve(k) <= 0) return this.g.note("\u6682\u517B\u7BB1\u91CC\u6CA1\u6709" + kinds[k]);
        if (a2.length >= this.capacity)
          return this.g.note("\u7F38\u5DF2\u6EE1\uFF0C\u8BF7\u5148\u6536\u56DE\u4E00\u5C3E\u6216\u5347\u7EA7");
        const uid = reservedId(this.g.save, k, this.topScore(k));
        if (!uid) return this.g.note("\u672A\u627E\u5230\u4E2A\u4F53\u6863\u6848");
        (this.current.uids ??= []).push(uid);
        this.current.scores.push(this.g.save.heldScores?.[k]?.pop() ?? 0);
        a2.push(k);
        group.push(settle(new Fish(k, 202, 175 + Math.random() * 100, 1), group));
      } else {
        const j = this.bestSlot(k);
        if (j < 0) return this.g.note("\u672C\u7F38\u6CA1\u6709" + kinds[k]);
        this.storeScore(k, this.current.scores.splice(j, 1)[0]);
        this.current.uids.splice(j, 1);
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
    down(x, y, width, id, exit) {
      if (this.drag) return;
      const { unit, center, w, scale } = layout(width);
      const u = (x - center) / w + 0.5;
      if (this.tab === "view" && this.g.controlsUntil <= this.g.time) {
        this.g.controlsUntil = this.g.time + 7;
        return;
      }
      if (y < 74) {
        if (x < 96 * unit) {
          if (this.tab === "view") exit();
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
            this.g.hall.upgrade();
            this.g.controlsUntil = this.g.time + 7;
          }
        } else this.g.controlsUntil = 0;
        return;
      }
      if (this.tab === "fish") {
        if (u < 0 || u > 1) return;
        if (y >= 126 && y <= 176) {
          const span = total / 6;
          this.page = Math.min(3, Math.floor(u * 4)) * span + this.page % span;
          return;
        }
        const row = Math.floor((y - 289) / 55);
        if (row >= 0 && row < 6 && u > 0.64)
          this.transfer(this.page * 6 + row, u > 0.816);
        if (y > 632) {
          if (u < 0.26)
            this.page = (this.page + kinds.length / 6 - 1) % (kinds.length / 6);
          else if (u > 0.74) this.page = (this.page + 1) % (kinds.length / 6);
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
      }).sort((a3, b3) => a3.dist - b3.dist)[0];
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

  // src/garden.ts
  var ink4 = "#081e43";
  var gold4 = "#ffc558";
  var milk = "#ffefc8";
  var icons = kinds.map((_, k) => new Fish(k, 0, 0, 1));
  function label2(c2, s, x, y, n = 14, color = ink4) {
    c2.font = "bold " + n + 'px "Microsoft YaHei",sans-serif';
    c2.fillStyle = color;
    c2.textAlign = "center";
    c2.textBaseline = "middle";
    c2.fillText(s, x, y);
  }
  function button4(c2, x, y, w, h, s, bg2 = milk, n = 15) {
    c2.fillStyle = ink4;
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
    const wing = wingOf(g2.save.tanks[i]);
    if (wing) wingWater(c2, wing, g2.time, width, height, mini);
    else if (i % 3) {
      c2.fillStyle = i % 3 === 1 ? "#5638af50" : "#02ad9450";
      c2.fillRect(0, 0, width, height);
    }
    const scale = mini ? 0.18 : layout(width).scale;
    const decor = content.decor.slice().sort((a2, b3) => a2.y - b3.y);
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
      if (bottomDweller(baseId(f.k))) {
        const x = (0.07 + f.x / 405 * 0.86) * width, y = (0.17 + (325 - f.bed * 11 - 135) / 195 * 0.47) * height + scale * 15 * f.size * f.density;
        c2.fillStyle = "#0923424d";
        c2.beginPath();
        c2.ellipse(
          x,
          y,
          31 * scale * f.size * f.density,
          5 * scale,
          0,
          0,
          Math.PI * 2
        );
        c2.fill();
      }
      paintFish(
        c2,
        f,
        (0.07 + f.x / 405 * 0.86) * width,
        (0.17 + yy * 0.47) * height,
        f.density * (mini ? 0.39 : scale * 1.88)
      );
      if (!mini && ex.tab === "view" && g2.controlsUntil > g2.time && g2.hall.rep.display.tanks[i]?.star?.slot === index)
        crest3(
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
      button4(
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
          wings[wingOf(t)].tank + " " + (i + 1) + "  \xB7  " + ex.current.residents.length + "/" + ex.capacity,
          center - 8,
          39,
          16 * unit
        );
        button4(c2, width - 85 * unit, 39, 45 * unit, 44, "\u25C0");
        button4(c2, width - 32 * unit, 39, 45 * unit, 44, "\u25B6");
      }
      if (ex.tab === "view") {
        const tank2 = g2.hall.rep.display.tanks[i], star3 = tank2.star;
        if (star3)
          button4(
            c2,
            center,
            98,
            Math.min(w, 310),
            36,
            kinds[star3.id] + (star3.score ? " " + star3.score + "\u5206" : "") + " \xB7 \u672C\u7F38\u4EBA\u6C14 +" + tank2.power,
            gold4,
            14 * unit
          );
        button4(c2, pos(0.17), 673, w * 0.31, 53, "\u653E\u9C7C", gold4, 16 * unit);
        button4(c2, pos(0.5), 673, w * 0.31, 53, "\u9020\u666F", milk, 16 * unit);
        button4(
          c2,
          pos(0.83),
          673,
          w * 0.31,
          53,
          t.level === 3 ? "\u5DF2\u6EE1\u7EA7" : "\u5347\u7EA7 " + upgradeCost(t.level) + "\u91D1",
          milk,
          14 * unit
        );
        if (!ex.current.residents.length)
          button4(c2, center, 300, 208, 42, "\u4ECE\u6682\u517B\u7BB1\u653E\u5165\u7B2C\u4E00\u5C3E\u9C7C");
      } else if (ex.tab === "fish") {
        c2.fillStyle = "#061d42ed";
        c2.beginPath();
        c2.roundRect(pos(0), 222, w, 480, 16);
        c2.fill();
        button4(
          c2,
          center,
          198,
          Math.min(w, 306),
          31,
          "\u540C\u6B3E\u4F18\u5148\u79FB\u52A8\u9AD8\u5206\u9C7C \xB7 \u6570\u91CF\u4E0B\u65B9\u4E3A\u8BC4\u5206",
          milk,
          13 * unit
        );
        morphs.forEach(
          (str, m) => button4(
            c2,
            pos((m + 0.5) / 4),
            151,
            w * 0.228,
            43,
            str,
            Math.floor(ex.page * 6 / total) === m ? accents[m] : milk,
            15 * unit
          )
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
          sampleSwim(icons[k], g2.time, 1, k);
          paintFish(c2, icons[k], pos(0.105), y, 0.87 * unit);
          label2(
            c2,
            name,
            pos(0.285),
            y,
            (k >= total ? 10 : 13) * unit,
            k >= total ? gold4 : white
          );
          const best = ex.current.scores[ex.bestSlot(k)], held = ex.topScore(k);
          label2(c2, String(available), pos(0.455), y - (held ? 8 : 0), 15, gold4);
          label2(c2, String(n), pos(0.586), y - (best ? 8 : 0), 15, white);
          if (held) label2(c2, held + "\u5206", pos(0.455), y + 10, 11 * unit, gold4);
          if (best) label2(c2, best + "\u5206", pos(0.586), y + 10, 11 * unit, white);
          button4(c2, pos(0.727), y, w * 0.13, 42, "\u2212", n ? milk : "#7088a0", 22);
          button4(
            c2,
            pos(0.89),
            y,
            w * 0.13,
            42,
            "+",
            available && ex.current.residents.length < ex.capacity ? gold4 : "#7088a0",
            22
          );
        });
        button4(c2, pos(0.145), 664, w * 0.21, 45, "\u25C0");
        button4(
          c2,
          center,
          664,
          w * 0.46,
          45,
          "\u5B8C\u6210   " + (ex.page + 1) + " / " + Math.ceil(kinds.length / 6),
          gold4
        );
        button4(c2, pos(0.855), 664, w * 0.21, 45, "\u25B6");
      } else {
        button4(c2, center, 39, 93 * unit, 44, "\u64A4\u9500");
        button4(c2, width - 49 * unit, 39, 84 * unit, 44, "\u5B8C\u6210", gold4);
        if (ex.selected >= 0) {
          button4(c2, pos(0.29), 107, w * 0.18, 42, "\u7F29\u5C0F");
          button4(c2, pos(0.49), 107, w * 0.18, 42, "\u653E\u5927");
          button4(c2, pos(0.7), 107, w * 0.2, 42, "\u79FB\u9664", "#ffab8c");
        } else
          button4(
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
          label2(c2, s, x, 699, 13 * unit, ex.tool === k ? gold4 : white);
        });
      }
    }
    if (g2.until > g2.time)
      button4(c2, center, 175, Math.min(w, 289), 41, g2.msg, milk, 14 * unit);
  }
  var white = "#fff7df";

  // src/atlas.ts
  var backdrop3 = new Image();
  backdrop3.src = "assets/panorama.png";
  var icons2 = entries.map((_, i) => {
    let f = new Fish(i, 0, 0, 1);
    f.size = 1;
    return f;
  });
  var previews = Array.from({ length: 12 }, () => {
    const canvas2 = document.createElement("canvas");
    canvas2.width = 172;
    canvas2.height = 100;
    const ctx3 = canvas2.getContext("2d");
    ctx3.scale(2, 2);
    return { canvas: canvas2, ctx: ctx3, kind: -1, frame: -1 };
  });
  var navy7 = "#071f42";
  var paper = "#fff0c6";
  var gold5 = "#ffce62";
  var aqua5 = "#73f4e4";
  function txt(c2, s, x, y, size = 14, color = paper) {
    c2.fillStyle = color;
    c2.textAlign = "center";
    c2.textBaseline = "middle";
    c2.font = "bold " + size + 'px "Microsoft YaHei",sans-serif';
    c2.fillText(s, x, y);
  }
  function panel4(c2, x, y, w, h, fill, stroke = navy7) {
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
    shelf = 0;
    index = 0;
    archive = new Archive();
    morph = 0;
    get rare() {
      return this.morph > 0;
    }
    model = new Fish(0, 172, 236, 1);
    select(i) {
      this.index = i;
      if (i < total) this.shelf = Math.floor(i / 12);
      if (i === total) this.morph = 0;
      this.model = new Fish(i + this.morph * total, 172, 236, 1);
      this.model.size = 1;
      if (bottomDweller(i)) this.model.y = 320;
    }
    step(dt) {
      if (this.page === "book" && this.index !== total)
        this.model.update(dt, [this.model], false, () => {
        });
    }
    close() {
      if (this.archive.open) {
        this.archive.open = false;
        return;
      }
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
        this.select(this.index === total ? this.shelf * 12 : total);
        return;
      }
      if (y >= 284 && y < 333 && this.index !== total) {
        this.morph = Math.max(0, Math.min(3, Math.floor((x - 12) / 96)));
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
      if (row >= 0 && row < 3 && col >= 0 && col < 4)
        this.select(this.shelf * 12 + row * 4 + col);
    }
    render(c2) {
      const g2 = this.g, s = discovered(g2.save), t = g2.time;
      c2.save();
      c2.fillStyle = navy7;
      c2.fillRect(0, 0, 405, 720);
      panel4(c2, 12, 14, 73, 38, paper);
      txt(c2, "\u2039 \u5C55\u5385", 48, 33, 15, navy7);
      if (this.page === "map") {
        txt(c2, "\u9009\u62E9\u6D77\u57DF", 203, 35, 21);
        txt(c2, "\u6BCF\u7247\u6D77\u57DF\u90FD\u6709\u4E13\u5C5E\u7269\u79CD\u548C\u7A00\u6709\u82B1\u8272", 202, 91, 14, aqua5);
        seas.forEach((name, z) => {
          const y = 132 + 165 * z;
          panel4(
            c2,
            18,
            y,
            369,
            145,
            ["#15547d", "#553963", "#105c62"][z],
            "#eac689"
          );
          txt(c2, name, 101, y + 28, 18);
          txt(c2, "\u51FA\u53D1  \u203A", 339, y + 28, 16, gold5);
          const ids = entries.map((e2, i) => e2.zones.includes(z) ? i : -1).filter((i) => i >= 0).slice(0, 6);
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
        txt(c2, "\u6700\u9AD8\u5206\u6536\u85CF\u5361", 202, 56, 22, gold5);
        face(c2, g2.save.best[id], icons2[this.index], t, 4, false, false);
        txt(c2, "\u8F7B\u89E6\u8FD4\u56DE\u56FE\u9274", 202, 619, 16, aqua5);
        c2.restore();
        return;
      }
      txt(c2, "\u6D77\u6D0B\u56FE\u9274", 202, 33, 21);
      panel4(c2, 313, 14, 80, 38, gold5);
      txt(c2, guest ? "\u7269\u79CD" : "\u9CB8\u9CA8", 353, 33, 15, navy7);
      txt(
        c2,
        "\u7269\u79CD  " + speciesCount(s) + " / " + total + "     \xB7     \u82B1\u8272  " + s.filter(Boolean).length + " / " + kinds.length,
        202,
        75,
        14,
        aqua5
      );
      c2.save();
      c2.beginPath();
      c2.roundRect(13, 97, 379, 180, 9);
      c2.clip();
      c2.drawImage(backdrop3, 12, 96, 381, 182);
      c2.translate(0, 96);
      light(c2, t, 405, 180);
      if (guest) {
        c2.translate(202, 92);
        c2.scale(0.82, 0.82);
        c2.translate(-202, -344);
        whale(c2, t, true);
      } else {
        let f = this.model;
        const bed2 = bottomDweller(this.index);
        if (bed2) {
          c2.fillStyle = "#07184466";
          c2.beginPath();
          c2.ellipse(202 + (f.x - 202) * 0.47, 167, 52, 5, 0, 0, Math.PI * 2);
          c2.fill();
        }
        paintFish(
          c2,
          f,
          202 + (f.x - 202) * 0.47,
          bed2 ? 132 + (f.y - 320) * 0.67 : 93 + (f.y - 232) * 0.11,
          this.index >= 12 ? 2.84 : this.index === 6 ? 2.45 : this.index === 8 ? 2.75 : this.index === 10 ? 2.86 : 3.22
        );
      }
      c2.restore();
      panel4(c2, 23, 105, guest ? 88 : 100, 24, "#082644cf");
      txt(
        c2,
        guest ? "\u9547\u9986\u751F\u7269" : s[id] ? g2.save.stock[id] ? "\u5728\u9986 \xD7 " + g2.save.stock[id] : "\u5DF2\u6536\u5F55 \xB7 \u653E\u751F" : "\u672A\u6536\u5F55 \xB7 \u9884\u89C8",
        guest ? 67 : 73,
        117,
        12,
        guest || s[id] ? gold5 : paper
      );
      const best = g2.save.best?.[id];
      if (!guest && best) {
        panel4(c2, 215, 105, 166, 24, "#082644e6");
        txt(
          c2,
          ranks[quality(best.score)] + " \xB7 \u6700\u9AD8 " + best.score + " \u5206 \u203A",
          298,
          117,
          13,
          gold5
        );
      }
      if (!guest) {
        morphs.forEach((name, j) => {
          const active = j === this.morph, x = 13 + j * 96, tone = accents[j], owned = s[this.index + j * total];
          panel4(
            c2,
            x,
            289,
            91,
            39,
            active ? tone : "#183e61",
            active ? "#fff1bc" : "#38698a"
          );
          txt(
            c2,
            (owned ? "\u2713 " : "") + name,
            x + 45,
            309,
            15,
            active ? navy7 : tone
          );
        });
      } else txt(c2, "\u6211\u7684\u6C34\u65CF\u4E16\u754C  \xB7  \u4E3B\u7F38\u5E38\u9A7B", 202, 308, 15, gold5);
      panel4(c2, 12, 339, 381, 105, paper, "#d9a049");
      txt(
        c2,
        guest ? "\u9CB8\u9CA8" : this.morph === 1 ? e.alt + "\xB7" + e.name : e.name,
        106,
        359,
        this.morph === 1 ? 16 : 19,
        navy7
      );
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
        navy7
      );
      txt(c2, "\u51FA\u6CA1\u6D77\u57DF", 56, 414, 13, navy7);
      if (guest) txt(c2, "\u6211\u7684\u6C34\u65CF\u4E16\u754C\u4E3B\u7F38 \xB7 \u4E0D\u53EF\u6355\u6349", 238, 414, 14, navy7);
      else
        e.zones.forEach((z, j) => {
          panel4(c2, 96 + j * 143, 397, 132, 35, "#134867");
          txt(c2, seas[z] + "  \u203A", 162 + j * 143, 415, 14, aqua5);
        });
      entries.slice(12 * this.shelf, 12 * this.shelf + 12).forEach((e2, j) => {
        const i = j + this.shelf * 12;
        const x = 14 + i % 4 * 96, y = 460 + Math.floor(j / 4) * 78;
        const known = morphs.some((_, m) => s[i + m * total]), active = i === this.index;
        panel4(
          c2,
          x,
          y,
          89,
          71,
          active ? "#205878" : "#112e50",
          active ? gold5 : "#305573"
        );
        const f = icons2[i], thumb = previews[j], kind = i + this.morph * total, frame6 = Math.floor(t * 15 + j % 4 / 4);
        if (thumb.kind !== kind || thumb.frame !== frame6) {
          thumb.frame = frame6;
          thumb.kind = kind;
          f.k = kind;
          sampleSwim(f, t, 1, i);
          thumb.ctx.clearRect(0, 0, 86, 50);
          paintFish(thumb.ctx, f, 43, 25, i >= 12 ? 0.87 : 0.94);
        }
        c2.drawImage(thumb.canvas, x + 2, y + 2, 86, 50);
        txt(c2, e2.name, x + 45, y + 57, 13, known ? paper : "#a4c2dc");
        accents.forEach((tone, m) => {
          c2.fillStyle = s[i + m * total] ? tone : "#385777";
          c2.fillRect(x + 58 + m * 7, y + 6, 5, 5);
        });
      });
      txt(c2, "\u53F3\u4E0A\u56DB\u8272\u70B9\u4EAE\u4EE3\u8868\u5DF2\u6536\u5F55   \xB7   \u70B9\u6D77\u57DF\u524D\u5F80\u9493\u9C7C", 202, 704, 12, aqua5);
      c2.restore();
    }
  };

  // src/visitorStops.ts
  function fatigueLimit(id) {
    return 108 + id % 5 * 21;
  }
  function pickStop(v, crowd, items2, spots, lastRow, score, route) {
    const tired = !v.rested && v.distance >= fatigueLimit(v.id);
    const camera = !v.scenicPhoto && score > 0 && v.id * 37 % 100 < Math.min(95, 32 + score);
    if (!tired && !camera) return;
    const taken = new Set(
      crowd.filter((other) => other !== v).map((other) => other.slot)
    );
    const free = (p) => p >= 0 && p < cols * (lastRow + 1) && !(Math.floor(p / cols) === lastRow && [12, 18].includes(p % cols)) && !taken.has(p);
    const distance = (p) => Math.abs(p % cols - v.tile % cols) + Math.abs(Math.floor(p / cols) - Math.floor(v.tile / cols));
    const choices = [];
    if (tired)
      for (const a2 of items2) {
        if (!seat(a2.kind)) continue;
        const slot = tile(a2.col, a2.row + 1);
        if (free(slot))
          choices.push({
            kind: "seat",
            col: a2.col,
            row: a2.row,
            slot,
            cost: distance(slot) - 100
          });
      }
    if (camera)
      for (const a2 of spots) {
        for (const [dx, dy] of [
          [0, 2],
          [-1, 2],
          [1, 2],
          [0, 1]
        ]) {
          if (a2.col + dx < 0 || a2.col + dx >= cols) continue;
          const slot = tile(a2.col + dx, a2.row + dy);
          if (free(slot))
            choices.push({
              kind: "scenery",
              col: a2.col,
              row: a2.row,
              slot,
              cost: distance(slot) - a2.weight * 2 + (dx ? 1 : 0) + (dy === 1 ? 2 : 0)
            });
        }
      }
    choices.sort((a2, b3) => a2.cost - b3.cost);
    for (const candidate of choices) {
      const steps = route(candidate.slot);
      if (!steps) continue;
      v.pause = candidate;
      v.target = -3;
      v.slot = candidate.slot;
      v.route = [v.tile, ...steps];
      v.excited = false;
      v.set("walk");
      return true;
    }
  }

  // src/hall.ts
  var X2 = (col) => 46 + 26 * col;
  var Y2 = (row) => 222 + 26 * row;
  var cell = (col, row) => row * cols + col;
  var front = (t) => cell(t.col, t.row + 1);
  var position = (i) => ({
    x: X2(i % cols),
    y: Y2(Math.floor(i / cols))
  });
  var occupied = (i, ts) => ts.some(
    (t) => Math.abs(i % cols - t.col) <= 1 && Math.floor(i / cols) <= t.row && Math.floor(i / cols) >= t.row - 1
  );
  function path2(from, to, ts, lastRow, blocked) {
    const parents = /* @__PURE__ */ new Map([[from, -1]]), queue = [from];
    for (const i of queue) {
      if (i === to) {
        const route = [];
        for (let j = i; j !== from; j = parents.get(j)) route.unshift(j);
        return route;
      }
      for (const j of [i - cols, i + 1, i - 1, i + cols]) {
        if (j < 0 || j >= (lastRow + 1) * cols || Math.abs(j % cols - i % cols) > 1 || parents.has(j) || blocked.has(j) || occupied(j, ts))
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
    pause;
    distance = 0;
    rested = false;
    scenicPhoto = false;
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
          const still = other.phase === "watch" || other.phase === "photo" || other.phase === "rest";
          const room = still ? 24 : 12;
          if (Math.abs(this.dir) === 1) {
            sideY += (Math.abs(dy) > 10 ? Math.sign(dy) : still ? 1 : this.dir) * near * room;
          } else {
            sideX += (Math.abs(dx) > 10 ? Math.sign(dx) : still ? other.x > 410 ? -1 : 1 : this.dir === 0 ? 1 : -1) * near * room;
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
        clamp(Math.round((this.x - 46) / 26), 0, cols - 1),
        Math.max(0, Math.round((this.y - 222) / 26))
      );
    }
    walk(x, y, dt) {
      const dx = x - this.x, dy = y - this.y, d2 = Math.hypot(dx, dy), approach = this.pause && this.route.length === 1 ? 0.45 + 0.55 * Math.min(1, d2 / 23) : 1, speed = dt * (54 + this.id % 4 * 5) * approach;
      this.travelled += Math.min(d2, speed);
      if (this.phase === "walk") this.distance += Math.min(d2, speed);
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
    constructor(g2, wing = 0, shared) {
      this.g = g2;
      this.wing = wing;
      const s = g2.save;
      if (!s.wide) {
        s.tanks?.forEach((t) => t.col += 8);
        s.wide = true;
      }
      s.tanks ??= [
        { col: 10, row: 4, level: 1 },
        { col: 18, row: 4, level: 1 }
      ];
      s.tickets ??= 0;
      s.photos ??= 0;
      this.rep = shared ?? new Reputation(s);
      if (wing) return;
      for (let i = 0; i < 3; i++)
        this.guests.push(
          new Guest(this.counter++, 349, this.extra + 529 + 36 * i)
        );
      for (let i = 0; i < 3; i++) {
        const v = new Guest(
          this.counter++,
          X2(i === 2 ? 14 : this.tanks[i].col),
          i === 2 ? Y2(0) : Y2(this.tanks[i].row + 1)
        );
        v.target = i === 2 ? -1 : i;
        v.slot = v.tile;
        v.set("watch", 1 + i);
        this.guests.push(v);
      }
    }
    g;
    wing;
    camera = new FloorCamera(() => this.extra);
    get extra() {
      return extensions(this.g.save.rank) * bayHeight;
    }
    get lastRow() {
      return 10 + this.extra / 26;
    }
    get limit() {
      return slots(this.g.save.rank);
    }
    capacity(i) {
      return capacity(this.tanks[i], this.g.save.rank);
    }
    get size() {
      let fish = 0, space = 0;
      this.tanks.forEach((t, i) => {
        if (wingOf(t) === this.wing) {
          fish += this.g.save.exhibits[i].residents.length;
          space += this.capacity(i);
        }
      });
      return {
        fish,
        space,
        tanks: this.local.length,
        limit: this.limit,
        offset: this.camera.offset,
        extra: this.extra,
        overview: this.camera.overview
      };
    }
    expand(delta) {
      for (const v of this.guests) {
        if (["queue", "pay", "enter", "out"].includes(v.phase)) {
          v.y += delta;
          v.sy += delta;
        } else if (v.phase === "leave") this.route(v, -2);
      }
      this.floats.length = 0;
    }
    scroll(dt) {
      const a2 = this.camera.edge;
      if (!a2 || !this.grab || !this.preview) return;
      const speed = clamp((a2.y - 506) / 64, 0, 1) - clamp((154 - a2.y) / 64, 0, 1);
      if (speed) {
        this.camera.jump(this.camera.offset + dt * 245 * speed);
        this.move(a2.x, a2.y, a2.id);
      }
    }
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
    get local() {
      return this.tanks.filter((t) => wingOf(t) === this.wing);
    }
    get tanks() {
      return this.g.save.tanks;
    }
    get price() {
      return this.rep.price;
    }
    get cost() {
      return buildCost(this.local.length, this.wing);
    }
    get active() {
      return this.tanks[this.selected];
    }
    get valid() {
      const p = this.preview;
      if (!p) return false;
      const others = this.tanks.filter(
        (t, i) => wingOf(t) === this.wing && i !== this.selected
      );
      if (others.some(
        (t) => Math.abs(t.col - p.col) < 4 && Math.abs(t.row - p.row) < 4
      ))
        return false;
      return this.fits([...others, p], this.items);
    }
    get items() {
      return this.g.save.rooms?.[this.wing]?.items ?? [];
    }
    fits(ts, items2) {
      const blocked = blocks(items2);
      for (const i of blocked) {
        const row = Math.floor(i / cols);
        if (ts.some(
          (t) => Math.abs(t.col - i % cols) <= 2 && row >= t.row - 3 && row <= t.row + 1
        ))
          return false;
      }
      const approaches = items2.filter((a2) => seat(a2.kind)).map((a2) => cell(a2.col, a2.row + 1));
      if (approaches.some(
        (i) => i === cell(12, this.lastRow) || i === cell(18, this.lastRow)
      ))
        return false;
      return [
        cell(18, this.lastRow),
        cell(14, 0),
        ...ts.map(front),
        ...approaches
      ].every(
        (i) => path2(cell(12, this.lastRow), i, ts, this.lastRow, blocked) !== null
      );
    }
    cancel() {
      this.camera.release();
      this.reportOpen = false;
      this.preview = null;
      this.selected = -1;
      this.grab = null;
    }
    upgrade() {
      const tank2 = this.active;
      if (!tank2 || tank2.level >= 3 || !this.spend(upgradeCost(tank2.level)))
        return;
      const old = this.price;
      tank2.level++;
      this.g.persist();
      this.g.note(
        "\u5BB9\u91CF +1" + (this.price > old ? " \xB7 \u7968\u4EF7 +" + (this.price - old) + " \u91D1" : " \xB7 \u5347\u7EA7\u6210\u529F")
      );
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
      this.repath();
      this.cancel();
      this.g.persist();
      this.g.note("\u5C55\u7F38\u5DF2\u5C31\u4F4D");
    }
    repath() {
      for (const v of this.guests) {
        if (!["walk", "watch", "photo", "rest", "leave"].includes(v.phase))
          continue;
        if (!path2(
          v.tile,
          cell(18, this.lastRow),
          this.local,
          this.lastRow,
          blocks(this.items)
        ) || occupied(v.tile, this.local) || blocks(this.items).has(v.tile)) {
          const q = position(cell(12, this.lastRow));
          v.x = v.sx = q.x;
          v.y = v.sy = q.y;
        }
        if (v.phase === "rest" && v.pause && v.tile === v.slot && this.items.some(
          (a2) => seat(a2.kind) && a2.col === v.pause?.col && a2.row === v.pause.row
        ))
          continue;
        if (v.pause) {
          v.pause = void 0;
          v.slot = -1;
          this.next(v);
        } else this.route(v, v.phase === "leave" ? -2 : v.target);
      }
    }
    quickBuild() {
      const p = this.camera.pan;
      if (!p || p.dragged || this.preview || this.local.length >= this.limit)
        return;
      const y = p.y + this.camera.offset;
      const j = Math.floor((y - 441) / bayHeight);
      if (j < 0 || j >= this.extra / bayHeight || Math.abs(y - 441 - j * bayHeight - 72) > 33)
        return;
      const col = [2, 6, 10, 14, 18, 22, 26].find(
        (n) => Math.abs(p.x - X2(n)) < 40
      );
      if (!col) return;
      this.selected = this.tanks.length;
      this.preview = { wing: this.wing, col, row: 13 + j * 5, level: 1 };
      if (!this.valid) this.cancel();
    }
    build() {
      if (this.local.length >= this.limit)
        return this.g.note(
          this.limit === slots(30) ? "\u672C\u5385\u5DF2\u6EE1\uFF0C\u53EF\u5207\u6362\u5C55\u5385" : "\u672C\u5385\u5DF2\u6EE1\uFF0C\u5347\u7EA7\u6C34\u65CF\u9986\u53EF\u6269\u5EFA"
        );
      this.selected = this.tanks.length;
      const last2 = this.lastRow - 2;
      const rows = /* @__PURE__ */ new Set([
        8,
        4,
        ...Array.from({ length: this.extra / bayHeight }, (_, j) => 13 + 5 * j),
        ...Array.from({ length: last2 - 2 }, (_, n) => n + 3)
      ]);
      for (let row of rows)
        for (let col of [
          14,
          6,
          22,
          10,
          18,
          2,
          26,
          ...Array.from({ length: 27 }, (_, i) => 1 + i)
        ]) {
          this.preview = { row, col, level: 1, wing: this.wing };
          if (this.valid) {
            this.camera.focus(row);
            return;
          }
        }
      this.cancel();
      this.g.note("\u7F38\u4F4D\u4E0D\u8DB3\uFF0C\u8BF7\u8C03\u6574\u5E03\u5C40\u6216\u5347\u7EA7\u6269\u5EFA");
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
          else this.upgrade();
        } else if (x < 201) this.build();
        else this.g.goFishing();
        return;
      }
      const screenY = y;
      y += this.camera.offset;
      const hit = this.tanks.findIndex(
        (t) => wingOf(t) === this.wing && Math.abs(X2(t.col) - x) < 49 && y > Y2(t.row) - 86 && y < Y2(t.row) + 9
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
        this.move(x, screenY, id);
        return;
      }
      if (hit < 0 && this.extra) this.camera.start(id, screenY, x);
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
      if (this.camera.drag(id, y)) return;
      const a2 = this.grab;
      if (!a2 || a2.id !== id) return;
      this.camera.edge = { x, y, id };
      y += this.camera.offset;
      if (!this.preview && Math.hypot(x - a2.x, y - a2.y) < 6) return;
      this.preview = {
        wing: this.wing,
        level: this.preview?.level ?? this.active.level,
        col: clamp(Math.round((x + a2.dx - 46) / 26), 1, cols - 2),
        row: clamp(Math.round((y + a2.dy - 222) / 26), 3, this.lastRow - 2)
      };
    }
    // Reserve a reachable viewing tile for the whole approach and visit.
    options(target2, v) {
      const goal = target2 < 0 ? cell(14, 0) : front(this.tanks[target2]);
      return [goal, goal - 1, goal + 1].filter(
        (slot) => !blocks(this.items).has(slot) && !occupied(slot, this.local) && !this.guests.some((o) => o !== v && o.slot === slot)
      );
    }
    route(v, target2) {
      v.pause = void 0;
      v.target = target2;
      v.set(target2 === -2 ? "leave" : "walk");
      const goal = target2 === -2 ? cell(18, this.lastRow) : target2 === -1 ? cell(14, 0) : front(this.tanks[target2]);
      v.excited = false;
      if (target2 !== -2) {
        for (const tile2 of this.options(target2, v)) {
          const steps = path2(
            v.tile,
            tile2,
            this.local,
            this.lastRow,
            blocks(this.items)
          );
          if (steps) {
            v.slot = tile2;
            v.route = [v.tile, ...steps];
            return;
          }
        }
        return this.route(v, -2);
      }
      v.slot = -1;
      v.route = [
        v.tile,
        ...path2(v.tile, goal, this.local, this.lastRow, blocks(this.items)) ?? []
      ];
    }
    detour(v) {
      const rating = this.rep.decor.rooms[this.wing];
      if (!rating?.score) return false;
      const rooms = this.local, blocked = blocks(this.items);
      return pickStop(
        v,
        this.guests,
        this.items,
        rating.spots,
        this.lastRow,
        rating.score,
        (i) => blocked.has(i) || occupied(i, rooms) ? null : path2(v.tile, i, rooms, this.lastRow, blocked)
      );
    }
    next(v) {
      v.extra = false;
      if (this.detour(v)) return;
      if (v.visited.length >= 2) {
        this.route(v, -2);
        return;
      }
      let pick2 = -2, max6 = -Infinity;
      for (const i of [-1, ...this.tanks.map((_, i2) => i2)]) {
        if (i >= 0 && wingOf(this.tanks[i]) !== this.wing || v.visited.includes(i) || i >= 0 && this.g.save.exhibits?.[i]?.residents.length === 0)
          continue;
        const free = this.options(i, v).length;
        if (!free) continue;
        const preference = Math.sin(
          v.id * 17.44 + (i + 2) * 6.91 + v.visited.length * 2.7
        );
        const interest = this.rep.power(i) * 0.18 + free * 1.05 + preference * 1.58;
        if (interest > max6) {
          pick2 = i;
          max6 = interest;
        }
      }
      this.route(v, pick2);
    }
    step(dt) {
      if (this.preview) return;
      if (!this.wing) this.rep.tick(dt);
      for (const f of this.flashes) f.age += dt;
      while (this.flashes[0]?.age > 1.02) this.flashes.shift();
      this.floats = this.floats.filter((f) => (f.life -= dt) > 0);
      const local = this.local;
      const queue = this.guests.filter(
        (v) => v.phase === "queue" || v.phase === "pay"
      );
      if ((this.arrival -= dt) <= 0 && queue.length < 3 && this.guests.length < 13 + this.extra / 26 + Math.ceil(this.rep.value * 0.09) + Math.min(8, this.items.length)) {
        this.guests.push(new Guest(this.counter++, 349, this.extra + 660));
        this.arrival = arrivalInterval(
          this.wing,
          local.some(
            (t) => this.g.save.exhibits?.[this.tanks.indexOf(t)]?.residents.length
          )
        ) / this.rep.flow;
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
            if (v.walk(349, this.extra + 529 + 36 * i, dt) && i === 0) {
              v.dir = -1;
              v.set("pay", 1.65 / this.rep.flow);
            }
            break;
          }
          case "pay":
            if (v.timer <= 0) {
              this.g.save.premium += this.rep.premium;
              this.g.save.decorIncome += this.rep.decorExtra;
              this.g.save.coins += this.price;
              this.g.save.tickets++;
              this.g.journal?.record("sales");
              this.g.persist();
              this.floats.push({
                x: 292,
                y: this.extra + 473,
                text: "+" + this.price,
                life: 1.2
              });
              v.set("enter");
            }
            break;
          case "enter":
            if (v.walk(X2(12), Y2(this.lastRow), dt)) this.next(v);
            break;
          case "walk":
          case "leave": {
            if (v.route.length) {
              const q = position(v.route[0]);
              if (v.walk(q.x, q.y, dt)) {
                v.route.shift();
                if (v.phase === "walk" && !v.pause && !v.rested && v.distance >= fatigueLimit(v.id) && v.route.length > 4 && v.route.length % 6 === 0 && this.items.length)
                  this.detour(v);
              }
            } else if (v.phase === "leave") v.set("out");
            else if (v.pause?.kind === "seat") {
              v.dir = 2;
              v.set("rest", 3.8 + v.id % 3 * 0.47);
            } else if (v.pause?.kind === "scenery") {
              v.dir = 0;
              v.set("watch", 1.05 + 0.15 * (v.id % 3));
            } else {
              v.dir = 0;
              v.set(
                "watch",
                1.8 + v.id % 3 * 0.4 + Math.min(1.65, this.rep.power(v.target) * 0.06)
              );
            }
            break;
          }
          case "rest":
            if (!v.rested && v.elapsed >= 0.72) {
              v.rested = true;
              v.distance = 0;
              this.g.save.rests++;
              this.g.persist();
            }
            if (v.timer <= 0) {
              v.pause = void 0;
              v.slot = -1;
              this.next(v);
            }
            break;
          case "watch":
            if (v.timer <= 0) {
              v.set("photo", 1.35);
            }
            break;
          case "photo":
            if (v.timer <= 0.69 && v.timer + dt > 0.69) {
              if (v.pause?.kind === "scenery") {
                const before = this.rep.decorHeat;
                this.rep.snapScene();
                this.g.journal?.record("decor");
                v.scenicPhoto = true;
                this.flashes.push({
                  x: v.sx,
                  y: v.sy - 52,
                  age: 0,
                  gain: this.rep.decorHeat - before,
                  scenic: true
                });
              } else {
                const before = this.rep.buzz;
                this.rep.photo(v.target);
                if (this.rep.power(v.target) > 0)
                  this.flashes.push({
                    x: v.sx,
                    y: v.sy - 49,
                    gain: this.rep.buzz - before,
                    age: 0
                  });
              }
              this.g.save.photos++;
              this.g.persist();
            }
            if (v.timer <= 0) {
              if (v.pause) {
                v.pause = void 0;
                v.slot = -1;
                this.next(v);
                break;
              }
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
            v.walk(X2(18), this.extra + 672, dt);
            break;
        }
        if (v.phase === "watch" || v.phase === "photo") {
          const star3 = this.rep.display.tanks[v.target]?.star;
          v.excited = !!star3 || !!v.pause;
          const fish = this.g.exhibits.groups[v.target];
          const focus = v.target < 0 ? whalePose(this.g.time).x : fish?.length ? fish[star3?.slot ?? v.id % fish.length].x : 202;
          const view = v.pause ? X2(v.pause.col) : v.target < 0 ? focus + 208 : X2(this.tanks[v.target].col) + (focus - 202) * 0.18;
          v.gaze += (Math.tanh((view - v.x) / 23) - v.gaze) * (1 - Math.exp(-dt * 4));
        }
        v.animate(dt, this.guests, local);
      }
      this.guests = this.guests.filter((v) => v.y < this.extra + 670);
    }
  };

  // src/growth.ts
  var Growth = class {
    constructor(g2) {
      this.g = g2;
      const s = g2.save;
      s.rank ??= 1;
      s.legacyXp ??= legacyCredit(s.rank);
      for (let i = 1; i < this.count; i++) this.addWing(i);
      s.wing = Math.min(s.wing ?? 0, this.count - 1);
    }
    g;
    open = false;
    celebrate = -1;
    get rank() {
      return this.g.save.rank;
    }
    get count() {
      return wingCount(this.rank);
    }
    get xp() {
      return experience(this.g.save);
    }
    get due() {
      return this.rank < maxRank && this.xp >= threshold(this.rank + 1);
    }
    get cost() {
      return expansionCost(this.rank + 1);
    }
    get shortage() {
      return Math.max(0, this.cost - this.g.save.coins);
    }
    get progress() {
      return this.rank === maxRank ? 1 : Math.min(
        1,
        Math.max(0, this.xp - threshold(this.rank)) / (threshold(this.rank + 1) - threshold(this.rank))
      );
    }
    get report() {
      return {
        rank: this.rank,
        xp: this.xp,
        next: this.rank < maxRank ? threshold(this.rank + 1) : null,
        ready: this.due && !this.shortage,
        cost: this.cost,
        shortage: this.shortage,
        open: this.open,
        celebrating: this.celebrate >= 0,
        wing: this.g.save.wing,
        unlocked: this.count
      };
    }
    addWing(i) {
      const g2 = this.g, s = g2.save;
      if (!s.tanks.some((t) => wingOf(t) === i)) {
        s.tanks.push({ wing: i, row: 4, col: 14, level: 1 });
        s.exhibits.push({
          residents: [],
          decor: [0, 1, 2, 3, 4].map((n) => ({
            kind: (n + i) % 6,
            x: [0.12, 0.23, 0.3, 0.78, 0.91][n],
            y: 0.71 + 0.04 * (n % 2),
            size: n % 2 ? 0.84 : 1.2
          }))
        });
        g2.exhibits.sync();
      }
      g2.halls.push(new Hall(g2, i, g2.halls[0].rep));
    }
    select(i) {
      if (i < 0 || i >= this.count) return;
      this.g.hall.cancel();
      this.g.save.wing = i;
      this.open = false;
      this.celebrate = -1;
      this.g.persist();
    }
    promote() {
      if (!this.due || this.shortage || this.celebrate >= 0) return;
      const g2 = this.g, s = g2.save, old = this.count;
      s.coins -= this.cost;
      s.rank = this.rank + 1;
      if (milestones.includes(this.rank))
        for (const h of g2.halls) h.expand(bayHeight);
      s.coins += prize(this.rank);
      if (this.count > old) this.addWing(old);
      g2.hall.rep.refreshDecor();
      g2.journal?.beauty(g2.hall.rep.decor.points);
      this.celebrate = 0;
      g2.persist();
      g2.ping(440);
    }
    tick(dt) {
      if (this.celebrate < 0) return;
      for (const [i, f] of [554, 659, 880, 1318].entries()) {
        const beat = 0.11 * (i + 1);
        if (this.celebrate < beat && this.celebrate + dt >= beat) this.g.ping(f);
      }
      this.celebrate += dt;
    }
    close() {
      this.open = false;
      this.celebrate = -1;
    }
    down(x, y) {
      if (this.celebrate >= 0) {
        if (this.celebrate < 0.55) return;
        this.celebrate = -1;
        if (milestones.includes(this.rank)) {
          this.select(0);
          this.g.hall.camera.overview = true;
        } else if (!this.due) this.close();
        return;
      }
      if (y < 95 || y > 674) {
        this.close();
        return;
      }
      if (x < 31 || x > 374) return;
      if (y >= 579 && y <= 644) {
        if (this.due && !this.shortage) this.promote();
        else this.close();
        return;
      }
      const i = Math.floor((y - 222) / 55);
      if (i >= 0 && i < this.count) this.select(i);
    }
  };

  // src/game.ts
  var { hypot: hypot5, sin: sin32, cos: cos31, random: random3 } = Math;
  function netPose(n, p) {
    const t = n.age - n.flight;
    const smooth3 = (v) => {
      v = clamp(v, 0, 1);
      return v * v * (3 - 2 * v);
    };
    const out = smooth3(n.age / n.flight), back = smooth3((t - 0.28) / 0.68);
    const k = out * (1 - back);
    let fx = 0, fy = 0;
    for (const f of n.hits) {
      fx += f.pulse * cos31(f.beat) * 4;
      fy += f.pulse * sin32(f.beat) * 5;
    }
    const weight = Math.sqrt(n.hits.length || 1);
    return {
      x: p.x + (n.x - p.x) * k + fx / weight,
      y: p.y + (n.y - p.y) * k + fy / weight,
      back,
      r: 9 + (n.r - 9) * out * (1 - 0.46 * smooth3(t / 0.55) - 0.54 * back)
    };
  }
  function catchPose(n, p, i) {
    const { x, y, back, r } = netPose(n, p), f = n.hits[i];
    const a2 = clamp((n.age - n.flight) / 0.32, 0, 1), offset = (1 - a2) ** 2;
    const spread = n.hits.length > 1 ? r * 0.52 : 0, theta = i * 2 * Math.PI / n.hits.length;
    return {
      x: x + (f.x - n.x) * offset + cos31(theta) * spread * (1 - offset) + cos31(f.beat) * f.pulse * 6,
      y: y + (f.y - n.y) * offset + sin32(theta) * spread * (1 - offset),
      scale: 1 - back * 0.68 - a2 * 0.16
    };
  }
  var key = "seabreeze-v1";
  function load() {
    try {
      const s = JSON.parse(localStorage.getItem(key) || "null");
      if (s) {
        upgradeCatalog(s);
        return s;
      }
    } catch {
    }
    return {
      catalogSize: total,
      coins: startingCoins,
      level: 0,
      stock: kinds.map(() => 0)
    };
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
    halls = [new Hall(this)];
    get hall() {
      return this.halls[this.save.wing ?? 0] ?? this.halls[0];
    }
    exhibits = new Exhibits(this);
    growth = new Growth(this);
    designer = new Designer(this);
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
    journal = new Journal(
      this.save,
      () => this.persist(),
      this.hall.rep.decor.points
    );
    returns = new Returns(
      this.save,
      this.hall.rep,
      this.journal,
      () => this.persist()
    );
    sleepingSave;
    active = false;
    checkpoint = 0;
    constructor() {
      this.sea = false;
      this.refreshFish();
      this.landing.resume();
      this.wake();
    }
    sleep() {
      if (!this.active) return;
      if (this.designer.editing) this.designer.finish(true);
      this.persist();
      this.active = false;
      try {
        this.sleepingSave = localStorage.getItem(key);
      } catch {
      }
    }
    wake() {
      if (this.active) return;
      try {
        if (this.sleepingSave !== void 0 && localStorage.getItem(key) !== this.sleepingSave) {
          location.reload();
          return;
        }
      } catch {
      }
      this.returns.resume();
      this.active = true;
      this.persist();
      this.showReport();
    }
    showReport() {
      if (this.returns.pending && !this.journal.open && !this.hall.reportOpen && !this.growth.open && !this.hall.preview && !this.watching && !this.designer.open && !this.fishing.open && !this.nursery.open && this.atlas.page === "closed")
        this.returns.show();
    }
    refreshFish() {
      this.fish = [];
      this.exhibits.sync();
    }
    get radius() {
      return 40 + this.save.level * 5 + this.charge * 23;
    }
    persist() {
      if (this.designer?.editing) return;
      if (this.active) {
        this.returns.mark();
        this.checkpoint = 15;
      }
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
      for (let k of this.bag) {
        this.save.stock[k]++;
        register(this.save, k, "\u9493\u83B7");
      }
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
          n.hits.length ? Array.from(new Set(n.hits.map((f) => kinds[f.k]))).sort((a2, b3) => b3.length - a2.length).slice(0, 2).join(" \xB7 ") + "  +" + n.hits.length : "\u7A7A\u7F51 \xB7 \u8BD5\u7740\u7784\u51C6\u9C7C\u5934\u524D\u65B9"
        );
        this.net = null;
      }
    }
    step(dt) {
      if (!this.active) return;
      this.time += dt;
      this.returns.tick(dt);
      this.showReport();
      if ((this.checkpoint -= dt) <= 0 && !this.designer.editing) this.persist();
      this.journal.tick(dt);
      if (this.fishing.open) {
        this.fishing.tick(dt);
        this.landing.tick(dt);
        this.effects.tick(dt);
      }
      this.nursery.advance(dt);
      this.atlas.step(dt);
      let p = this.player;
      this.mainWater.step(dt, this.time, [], this.watching ? this.ratio : 1);
      this.exhibits.groups.forEach((group, i) => {
        const tank2 = this.save.tanks[i], hall2 = this.hall;
        const y = 222 + tank2.row * 26 - hall2.camera.offset;
        const visible = this.watching ? this.exhibits.index === i : !this.fishing.open && (tank2.wing ?? 0) === hall2.wing && (hall2.camera.overview || y >= -12 && y <= 745);
        this.tankWater(i).step(
          dt,
          this.time,
          group,
          this.watching && this.exhibits.index === i ? this.ratio : 1
        );
        if (!this.sea && !hall2.preview && (visible || this.tankWater(i).food.length))
          for (const f of group) f.update(dt, group, false, () => {
          });
      });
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
        this.growth.tick(dt);
        this.hall.scroll(dt);
        if (!this.designer.open && !this.hall.preview)
          for (const h of this.halls) h.step(dt);
      }
      for (let f of this.fish)
        f.update(dt, this.fish, this.sea, (x, y) => this.burst(x, y, true));
      this.ripples = this.ripples.filter((r) => (r.age += dt) < 0.72);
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
      for (let b3 of this.particles) {
        b3.x += dt * b3.vx;
        b3.y += dt * b3.vy;
        b3.vy += b3.drop ? dt * 440 : 0;
        b3.life -= dt;
      }
      this.particles = this.particles.filter(
        (b3) => b3.life > 0 && (!b3.drop || b3.y <= 107)
      );
    }
  };

  // src/fishing/spray.ts
  var { sin: sin33, cos: cos32, PI: PI16, round: round6 } = Math;
  function ring(c2, x, y, r, t) {
    for (let j = 0; j < 5; j++) {
      const start = j * 1.256 + t * 0.37;
      c2.beginPath();
      c2.ellipse(
        x,
        y,
        r,
        r * 0.194,
        0,
        start,
        start + 0.72 + 0.39 * sin33(j * 5 + t * 7)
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
        const h = (13 + 11 * Math.cos(seed + 4 * j) ** 2) * sin33(crown * PI16) * s;
        const bx = x + u * w, by = y + cos32(j * 1.27) * 3;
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
      const speed = 0.24 + 0.31 * (0.5 + 0.5 * sin33(i * 12.12 + seed)), q = a2 / (speed * (0.64 + 0.36 * s));
      if (q > 1) continue;
      const dir = i % 2 ? 1 : -1, dx = dir * (7 + (10 + 37 * cos32(i * 2.87) ** 2) * q) * s;
      const h = 131 * speed * speed * s;
      const u = round6(x + dx), v = round6(y - 4 * h * q * (1 - q) + 3 * sin33(i));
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
      const x = w.x - 24 * v * cos32(w.angle) + 6 * sin33(w.x + 5 * v), y = w.y - v * 38;
      c2.globalAlpha = (1 - v) * (0.32 + 0.56 * power);
      const r = 1 + 1.2 * sin33(w.x) ** 2 + v;
      c2.beginPath();
      c2.arc(x, y, r, 0, PI16 * 2);
      c2.lineWidth = 0.87;
      c2.strokeStyle = color;
      c2.stroke();
      box(c2, x - r * 0.73, y - r * 0.72, 1.3, 1.3, cream);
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

  // src/fishing/skiff.ts
  var { sin: sin34, cos: cos33, PI: PI17 } = Math;
  var wood = "#863831";
  var teak = "#e27b32";
  var red = "#df4131";
  var blue3 = "#114774";
  function ring2(c2, x, y) {
    disk(c2, x, y, 13, ink);
    for (let i = 0; i < 8; i++) {
      c2.beginPath();
      c2.arc(x, y, 8.8, PI17 * (i - 0.5) / 4, PI17 * (i + 0.5) / 4 + 0.02);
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
    const b3 = (x, y, w, h, col) => box(c2, x, y, w, h, col);
    b3(-17, -57, 4, 32, ink);
    b3(-16, -54, 2, 27, teak);
    disk(c2, -15, -56, 2, brass);
    shape(c2, wood, [-91, -32, 67, -33, 95, -39, 77, -13, -76, -10], 2);
    line(c2, brass, 2, -88, -31, 66, -32, 91, -37);
    for (let i = 0; i < 14; i++) b3(-82 + i * 12, -29, 2, 12, "#4e2932");
    step(c2, -73, -104, 5, 83, ink);
    b3(-72, -101, 2, 76, teak);
    b3(-72, -98, 1, 71, cream);
    disk(c2, -71, -104, 3, ink);
    disk(c2, -71, -105, 2, brass);
    for (let i = 0; i < 3; i++) b3(-74, -58 + i * 3, 7, 2, cream);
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
    b3(-86, -71, 19, 4, ink);
    b3(-86, -70, 16, 1, teak);
    b3(-83, -67, 2, 7, ink);
    step(c2, -89, -61, 14, 19, ink);
    b3(-87, -58, 10, 12, teak);
    b3(-86, -57, 7, 9, "#ffe266");
    b3(-84, -57, 3, 8, cream);
    b3(-89, -46, 14, 2, wood);
    b3(-87, -63, 10, 2, brass);
    step(c2, -60, -42, 34, 23, ink);
    b3(-58, -39, 30, 17, "#147395");
    b3(-56, -38, 25, 11, "#32ced1");
    b3(-58, -41, 31, 5, cream);
    b3(-59, -37, 33, 2, "#9ebcc6");
    b3(-47, -36, 7, 6, ink);
    b3(-45, -35, 3, 4, brass);
    step(c2, -7, -41, 33, 21, ink);
    b3(-6, -39, 30, 16, wood);
    b3(-5, -39, 29, 3, "#ffca66");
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
      blue3,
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
      b3(x, -21 - x * x * 68e-5, 2, 2, wood);
      b3(x, -21.4 - x * x * 68e-5, 1.4, 1.3, brass);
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
      b3(x - 8, -31, 5, 5, ink);
      b3(x + 9, -34, 5, 5, ink);
    }
    ring2(c2, -38, -18);
    for (let x of [21, 29, 37]) line(c2, ink, 2, x, -14, x + 3, -10);
    b3(50, -25, 2, 11, cream);
    b3(46, -21, 10, 2, cream);
    b3(49, -23, 4, 6, brass);
    return canvas2;
  }
  var hull = build();
  function skiff(c2, t) {
    c2.drawImage(hull, -110, -115, 220, 125);
    halo(c2, -82, -52, 16, "#ffc65864");
    for (let i = 0; i < 30; i++) {
      const u = i / 30, y = -99 + u * 2.7 * sin34(t * 4.1 - u * 6) + u * 1.6 * sin34(t * 2.7 - u * 3), h = 17 * (1 - u);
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
  var { sin: sin35, cos: cos34 } = Math;
  var skin3 = "#ffd096";
  var shade2 = "#d67a54";
  var hair = "#482738";
  var chestnut = "#8a4131";
  function angler(c2, t, roll, r) {
    const b3 = (x, y, w, h, col) => box(c2, x, y, w, h, col);
    const breath = sin35(t * 2.23) * 0.78;
    const { ax, ay, lean, angle } = r;
    const rod = (u) => r.points[Math.round(u * 32)];
    c2.save();
    c2.lineCap = "round";
    line(c2, ink, 15, 12, -40, 33, -40, 43, -28);
    line(c2, "#2a4978", 11, 12, -40, 33, -40, 43, -28);
    line(c2, "#6288ae", 3, 16, -44, 34, -44, 40, -37);
    line(c2, cream, 5, 35, -32, 43, -38);
    step(c2, 39, -34, 18, 9, ink);
    b3(42, -32, 12, 4, "#df5436");
    b3(43, -29, 12, 2, cream);
    for (let k = 0; k < 2; k++) {
      for (let i = 0; i < 33; i++) {
        const u = i / 33, x = 4 - i + lean * 24, y = -64 + u * (k ? 8 : 1) + u * (3.8 * sin35(t * 4.6 - 6 * u + k) + 1.7 * cos34(t * 2.8 - u * 4)) + breath;
        b3(x, Math.round(y), 1.3, 6 - u * 2, "#852235");
        b3(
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
    b3(1, -48, 16, 4, ink);
    b3(4, -47, 7, 2, "#b8d2cf");
    step(c2, -4, -45, 31, 7, ink);
    b3(-2, -44, 27, 3, "#27647b");
    c2.save();
    c2.translate(12, -77 + 0.4 * sin35(t * 1.59));
    c2.rotate(0.078 + 0.047 * cos34(t * 1.72) - roll * 0.34);
    step(c2, -17, -12, 34, 27, ink, 5);
    step(c2, -19, -7, 37, 17, ink, 3);
    step(c2, -16, -10, 32, 23, hair, 4);
    step(c2, -6, -6, 24, 20, ink, 4);
    step(c2, -5, -5, 21.5, 17.5, skin3, 3);
    b3(-3, 10, 16, 2.5, shade2);
    b3(13, 7, 3, 2, "#ffb16b");
    step(c2, -7, 0, 8, 9, ink);
    step(c2, -6, 1, 7, 7, skin3);
    b3(-5, 3, 3, 3, shade2);
    b3(-14, 3, 7, 9, hair);
    b3(-17, 1, 5, 7, chestnut);
    b3(-9, 8, 4, 5, chestnut);
    b3(-7, -7, 10, 7, hair);
    b3(-3, -5, 5, 10, hair);
    b3(1, -6, 5, 6, chestnut);
    b3(6, -7, 4, 6, hair);
    b3(10, -7, 5, 5, chestnut);
    b3(-15, -3, 4, 3, "#c96838");
    b3(-10, -4, 3, 2, brass);
    const blink = (t + 0.3) % 3.89;
    const eyeH = 1 + 5 * Math.min(1, Math.abs(blink - 2.14) / 0.09);
    step(c2, 8, 6 - eyeH, 4, eyeH, ink, 0.5);
    if (eyeH > 4) {
      b3(8.4, 6.4 - eyeH, 1.6, 1.8, "white");
      b3(10, 4, 1.5, 1.3, "#427589");
    }
    b3(4, 6, 4.5, 2.1, "#ff8463");
    b3(5, 6, 1, 1, cream);
    b3(13, 8, 2, 1.4, hair);
    step(c2, -18, -24, 32, 18, ink, 5);
    step(c2, -16, -22, 28, 16, "#e69536", 4);
    step(c2, -14, -23, 23, 12, brass, 3);
    b3(-10, -23, 15, 2, "#ffec94");
    b3(-14, -20, 4, 2, cream);
    for (let j = 0; j < 3; j++)
      for (let i = 0; i < 5; i++)
        b3(-12 + i * 5 + j % 2, -19 + j * 2, 2, 1, "#c9752e");
    b3(-17, -14, 30, 6, "#b62b30");
    b3(-16, -14, 24, 3, "#ff5a36");
    step(c2, -25, -10, 51, 8, ink, 3);
    step(c2, -24, -10, 48, 6, "#cb722e", 2);
    b3(-22, -10, 44, 4, brass);
    b3(-18, -10, 36, 1.5, "#fff6ae");
    for (let j = 0; j < 10; j++) b3(-20 + 4 * j, -7, 2, 1, "#ee8c2e");
    disk(c2, -10, -12, 3.8, ink);
    disk(c2, -10, -12, 2.6, "#37ced5");
    b3(-11, -14, 2, 2, cream);
    c2.restore();
    step(c2, -2, -66, 26, 8, ink);
    b3(0, -65, 22, 5, "#d73830");
    b3(1, -65, 19, 2, "#ff8250");
    c2.restore();
    line(c2, ink, 9, 23, -57 + breath, 31, -50, 45, ay - 5);
    line(c2, "#24a999", 6, 23, -57 + breath, 31, -50, 45, ay - 5);
    disk(c2, 45, ay - 5, 4, skin3);
    line(
      c2,
      ink,
      6,
      ax - 17 * cos34(angle),
      ay - 17 * sin35(angle),
      ax + 6 * cos34(angle),
      ay + 6 * sin35(angle)
    );
    line(
      c2,
      "#be622a",
      3.6,
      ax - 17 * cos34(angle),
      ay - 17 * sin35(angle),
      ax + 6 * cos34(angle),
      ay + 6 * sin35(angle)
    );
    for (let pass = 0; pass < 2; pass++) {
      for (let j = 0; j < 32; j++) {
        const u = j / 32, [x, y] = rod(u), [x2, y2] = rod((j + 1) / 32);
        line(
          c2,
          pass ? j % 6 === 1 ? ["#c95129", "#2374ae", "#ffecac"][r.rod] : colors2[0][r.rod] : ink,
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
      b3(x - 0.25, y + 1.35, 1, 1, cream);
    }
    disk(c2, 44, ay + 7, 6.3, ink);
    disk(c2, 44, ay + 7, 4.6, "#7fadd0");
    disk(c2, 44, ay + 7, 3, blue4);
    disk(c2, 44, ay + 7, 1.6, brass);
    line(c2, ink, 1.6, 44, ay + 7, 44 + 6 * cos34(r.reel), ay + 7 + 6 * sin35(r.reel));
    disk(c2, 44 + 6 * cos34(r.reel), ay + 7 + 6 * sin35(r.reel), 1.6, ink);
    const sy = -56 + breath, dx = ax - 15, dy = ay - sy;
    const span = Math.hypot(dx, dy), elbow = Math.sqrt(Math.max(0, 15 * 15 - span * span / 4));
    const mx = 15 + dx * 0.5 - dy / span * elbow, my = sy + dy * 0.5 + dx / span * elbow;
    line(c2, ink, 12, 15, sy, mx, my, ax, ay);
    line(c2, "#158d9b", 8.8, 15, sy, mx, my, ax, ay);
    line(c2, "#59e2c3", 4, 14, sy - 1, mx, my - 2, ax, ay - 2);
    line(c2, cream, 3.5, 32, ay + 1, 35, ay + 7);
    disk(c2, ax, ay, 4.6, ink);
    disk(c2, ax, ay, 3.6, skin3);
    b3(ax - 2, ay - 3, 5, 1.5, cream);
    b3(ax, ay + 1, 3, 1, shade2);
    c2.restore();
  }
  var blue4 = "#27527e";

  // src/fishing/tackle.ts
  function tackle(c2, t, r, d2) {
    const { sin: sin39, cos: cos38 } = Math;
    const { x, y, p, water: water4 } = r;
    const { floatX: u, floatY: v, baitX: a2, baitY: b3 } = p;
    const tight = d2.phase === "landed" ? 0.94 : sat(d2.tension * 1.55 + d2.peck * 0.4);
    const sag = (1 - tight) * (r.air ? 3 : 10 + 4 * sin39(t * 1.7));
    const shake = d2.phase === "fight" ? sin39(t * 39) * d2.run * 1.7 : 0;
    c2.save();
    function strand(x0, y0, x1, y1, drift) {
      c2.beginPath();
      c2.moveTo(x0, y0);
      const len = Math.max(1, Math.hypot(x1 - x0, y1 - y0)), nx = (y1 - y0) / len, ny = (x0 - x1) / len;
      const energy = d2.phase === "fight" ? Math.min(2.6, Math.abs(d2.velocity) * 0.27 + d2.run * 1.2) : 0;
      for (let j = 1; j <= 20; j++) {
        const q = j / 20, bow = 2 * q * (1 - q), vib = energy * sin39(q * Math.PI) * sin39(q * 10 - t * 34);
        c2.lineTo(
          x0 + (x1 - x0) * q + drift * bow + nx * vib,
          y0 + (y1 - y0) * q + sag * bow + ny * vib
        );
      }
      c2.strokeStyle = "#073960aa";
      c2.lineWidth = 1.75;
      c2.stroke();
      c2.strokeStyle = d2.phase === "fight" && d2.tension > 0.95 ? "#ffdb96" : colors2[1][d2.gear.line];
      c2.lineWidth = 0.82 + 0.32 * tight;
      c2.stroke();
      if (d2.phase === "fight" && d2.holding) {
        const q = 1 - d2.reel * 0.14 % 1;
        const pt = (v2) => [
          x0 + (x1 - x0) * v2 + drift * 2 * v2 * (1 - v2) + nx * energy * sin39(v2 * Math.PI) * sin39(v2 * 10 - t * 34),
          y0 + (y1 - y0) * v2 + sag * 2 * v2 * (1 - v2) + ny * energy * sin39(v2 * Math.PI) * sin39(v2 * 10 - t * 34)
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
    strand(u, v, a2, b3, sag * 0.52 - shake);
    if (!r.air && d2.phase !== "lost" && d2.phase !== "landed" && (d2.phase !== "fight" || d2.age < 0.4)) {
      for (let i = 0; i < 3; i++) {
        const q = (t * 0.75 + i / 3) % 1;
        c2.strokeStyle = "#e4ffff";
        c2.globalAlpha = (1 - q) * 0.93;
        c2.lineWidth = 1.1;
        c2.beginPath();
        c2.ellipse(u, water4 + 1, 5 + q * 20, 1 + q * 4, 0, 0, Math.PI * 2);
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
      halo(c2, u, water4 - 37, 28, "#ffcf5499");
      const h = water4 - 41 + 3 * sin39(t * 16);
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
    if (r.fish) quarry(c2, r, d2);
    if (d2.phase === "fight" || d2.phase === "landed" || d2.phase === "release" && d2.age < 0.25) {
      c2.restore();
      return;
    }
    c2.translate(a2, b3);
    c2.rotate(sin39(t * 1.85) * 0.16);
    halo(c2, 0, 1, 18, "#ffdc6f70");
    disk(c2, 0, -8, 2, ink);
    disk(c2, 0, -8, 1, "#a1defa");
    line(c2, cream, 1.45, 0, -6, 0, 7, -2, 10, -5, 10, -7, 7, -7, 4);
    if (d2.gear.bait) {
      const color = colors2[2][d2.gear.bait];
      halo(c2, 0, 0, 21, color + "99");
      for (let i = 0; i < 3; i++) {
        disk(c2, (i - 1) * 3, i % 2 ? -3 : 1, 3.5, color);
        disk(c2, (i - 1) * 3 - 1, i % 2 ? -4 : 0, 1, cream);
      }
    } else
      for (let j = 0; j < 8; j++) {
        const x2 = 1 + 3 * sin39(j * 0.84 + t * 1.5), y2 = j * 1.4 - 5;
        disk(c2, x2, y2, 2, "#b83c42");
        disk(c2, x2, y2 - 0.4, 1.4, j % 2 ? "#ff8c50" : brass);
      }
    c2.restore();
  }

  // src/fishing/scene.ts
  var boat = document.createElement("canvas");
  boat.width = 600;
  boat.height = 494;
  var layer2 = boat.getContext("2d");
  function fishingScene(c2, f, fx) {
    const rig2 = f.pose, p = rig2.p, t = f.time;
    c2.save();
    c2.imageSmoothingEnabled = false;
    panorama(c2, t, f.duel.zone);
    c2.translate((screenFit.width - 405) / 2, 0);
    layer2.setTransform(2, 0, 0, 2, 220, 462);
    layer2.clearRect(-110, -231, 300, 247);
    layer2.imageSmoothingEnabled = false;
    skiff(layer2, t);
    angler(layer2, t, p.roll, rig2.rod);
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
    c2.restore();
  }

  // src/interiorReport.ts
  var mint5 = "#8ff4df";
  function board(c2, x, y, w, h) {
    step(c2, x, y, w, h, ink, 6);
    step(c2, x + 2, y + 2, w - 4, h - 4, "#56adc2", 5);
    step(c2, x + 4, y + 4, w - 8, h - 8, "#0b2c4af5", 4);
  }
  function previewScore(c2, g2) {
    const d2 = interiors(g2.save), r = d2.rooms[g2.hall.wing], mid = screenFit.width / 2;
    board(c2, mid - 314, 66, 628, 67);
    label(c2, "\u672C\u5385\u7F8E\u89C2 " + r.score + " / 100", mid - 207, 88, 19, brass);
    label(c2, "\u5168\u9986\u88C5\u4FEE\u4EBA\u6C14 +" + d2.popularity, mid, 88, 18, mint5);
    label(c2, "\u5168\u9986\u7968\u4EF7 +" + d2.fee + " \u91D1", mid + 207, 88, 18, cream);
    label(
      c2,
      "\u5730\u677F " + r.flooring + "    \u7EFF\u690D " + r.greenery + "    \u5EA7\u6905 " + r.comfort + "    \u706F\u5149 " + r.lighting + "    \u642D\u914D " + r.harmony + "    \xB7    \u690D\u7269\u65C1\u653E\u706F\u53EF\u52A0\u5206",
      mid,
      115,
      15,
      cream
    );
  }
  function interiorReport(c2, g2) {
    const h = g2.hall, rep = h.rep, s = g2.save, mid = screenFit.width / 2, r = rep.decor.rooms[h.wing];
    const x = mid - 562, b3 = mid + 224;
    board(c2, x, 102, 338, 514);
    board(c2, b3, 102, 338, 514);
    label(c2, wings[h.wing].name + " \xB7 \u88C5\u4FEE", x + 169, 145, 24, cream);
    label(c2, "\u7F8E\u89C2  " + r.score + " / 100", x + 169, 197, 25, brass);
    const values = [r.flooring, r.greenery, r.comfort, r.lighting, r.harmony];
    ["\u5730\u677F", "\u7EFF\u690D", "\u5EA7\u6905", "\u706F\u5149", "\u642D\u914D"].forEach((name, i) => {
      const y = 253 + 46 * i, cap = [16, 18, 18, 18, 30][i];
      label(c2, name, x + 51, y, 18, cream);
      step(c2, x + 84, y - 7, 147, 14, ink);
      box(c2, x + 86, y - 5, 143 * values[i] / cap, 10, i === 4 ? brass : mint5);
      label(c2, values[i] + " / " + cap, x + 278, y, 16, mint5);
    });
    label(
      c2,
      "\u5168\u9986\u7F8E\u89C2 " + rep.decor.points + " \xB7 80 \u5206\u8D77\u52A0\u4EF7",
      x + 169,
      498,
      18,
      brass
    );
    label(c2, "80 / 200 / 400 / 600 \u5206\u5404\u52A0 1 \u91D1", x + 169, 544, 16, cream);
    label(c2, "\u642D\u914D\u591A\u79CD\u6B3E\u5F0F\uFF0C\u7559\u51FA\u5EA7\u6905\u524D\u65B9\u901A\u9053", x + 169, 578, 16, cream);
    label(c2, "\u5168\u9986 \xB7 \u88C5\u4FEE\u6536\u76CA", b3 + 169, 145, 24, cream);
    const counts = g2.halls.reduce(
      (sum2, a2) => sum2 + a2.guests.filter((v) => v.phase === "rest").length,
      0
    );
    [
      ["\u4F11\u606F\u4E2D", counts + " \u4EBA"],
      ["\u7D2F\u8BA1\u4F11\u606F", s.rests + " \u4EBA\u6B21"],
      ["\u9020\u666F\u7167\u7247", s.scenePhotos + " \u5F20"],
      ["\u9020\u666F\u70ED\u5EA6", rep.decorHeat + " / " + sceneryHeatLimit],
      ["\u88C5\u4FEE\u7968\u4EF7", "+" + rep.decor.fee + " \u91D1"],
      ["\u542B\u4EBA\u6C14\u52A0\u6210", "+" + rep.decorExtra + " \u91D1 / \u7968"]
    ].forEach(([name, value], i) => {
      const y = 202 + i * 44;
      label(c2, name, b3 + 81, y, 18, cream);
      label(c2, value, b3 + 244, y, 18, mint5);
    });
    step(c2, b3 + 22, 458, 294, 87, ink, 5);
    label(c2, "\u88C5\u4FEE\u7D2F\u8BA1\u589E\u6536", b3 + 169, 481, 17, cream);
    label(c2, s.decorIncome + " \u91D1", b3 + 169, 516, 24, brass);
    label(c2, "\u9020\u666F\u7167\u70ED\u5EA6 +1\uFF0C\u6BCF 10 \u79D2\u51CF 1", b3 + 169, 578, 16, cream);
  }

  // src/expansionArt.ts
  function bayMarkers(c2, g2) {
    const h = g2.hall;
    if (h.extra && !g2.designer.open && !h.preview && h.local.length < h.limit)
      for (let j = 0; j < h.extra / 130; j++)
        for (let n = 2; n < 29; n += 4) {
          const row = 13 + j * 5;
          if (h.local.some(
            (v) => Math.abs(v.row - row) < 4 && Math.abs(v.col - n) < 4
          ) || h.items.some(
            (v) => Math.abs(v.row - row) < 5 && Math.abs(v.col - n) < 3
          ))
            continue;
          const x = X2(n), y = Y2(row) - 47;
          step(c2, x - 16, y - 16, 32, 32, "#03223d99", 4);
          label(c2, "+", x, y, 25, "#a8e2ed");
        }
  }

  // src/visitors.ts
  var { sin: sin36, cos: cos35, abs: abs15 } = Math;
  var navy8 = "#101735";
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
  function smooth2(u) {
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
    const id = v.id, t = v.age + id * 1.71, face2 = abs15(v.facing), back = v.front < 0.48 && face2 < 0.55;
    const side = face2 >= 0.55, child = id % 4 === 2;
    const [shade3, shirt, edge, hair2, shine2, hat] = outfits[id % 8];
    const skin4 = ["#ffd3a0", "#fcb77e", "#ffe0b4", "#d78a5d"][Math.floor(id / 2) % 4], blush = "#e37861";
    const mode = id % 8;
    const rest = v.phase === "rest";
    const settle2 = rest ? smooth2((v.elapsed - 0.14) / 0.59) * smooth2((v.timer - 0.14) / 0.59) : 0;
    const bend = rest ? smooth2((v.elapsed - 0.29) / 0.46) * smooth2((v.timer - 0.26) / 0.47) : 0;
    const lean = (settle2 - bend) * 0.19;
    const swing = bend * Math.sin(t * 2.9);
    const photo = v.phase === "photo" ? smooth2(v.elapsed / 0.42) * smooth2(v.timer / 0.38) : 0;
    const pay = v.phase === "pay" ? smooth2(v.elapsed / 0.42) * smooth2(v.timer / 0.36) : 0;
    const aim = v.approach, walking = v.pace, step4 = sin36(v.stride) * walking;
    const breath = sin36(t * 2.6) * 0.37;
    const bob = abs15(sin36(v.stride)) * 1.36 * walking + breath;
    const point2 = v.phase === "watch" ? smooth2(v.elapsed / 0.65) * smooth2(v.timer / 0.5) * (id % 3 === 2 || v.excited && id % 2 === 0 ? 1 : 0) : 0;
    const box4 = (x, y, w, h, color) => {
      c2.fillStyle = color;
      c2.fillRect(x, y, w, h);
    };
    const pill = (x, y, w, h, col, r = 1) => {
      box4(x + r, y, w - r * 2, h, col);
      box4(x, y + r, w, h - 2 * r, col);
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
    c2.translate(v.sx, v.sy - settle2 * (child ? 25 : 24));
    c2.scale((child ? 0.83 : 1) * (v.facing < -0.1 ? -1 : 1), child ? 0.83 : 1);
    c2.lineCap = "round";
    for (let j = 0; j < 2; j++) {
      c2.fillStyle = j ? "#07143687" : "#081e503d";
      c2.beginPath();
      c2.ellipse(1, -0.4, 14 - j * 4, 4.3 - j, 0, 0, Math.PI * 2);
      c2.fill();
    }
    function leg(d2) {
      const reach = d2 * step4, raise = walking * Math.max(0, d2 * cos35(v.stride)) * 3.3;
      const x = d2 * (3.45 - 2.6 * face2) + reach * 5.4 * face2 + d2 * bend * 1.6;
      const y = -2 + bend * 2.2 + swing * d2 * (child ? 1.6 : 0.5) - raise + reach * (1 - face2) * (back ? -2.3 : 2.3);
      const hip = d2 * (3 - face2 * 2.1), knee = (hip + x) * 0.5 + raise * face2 * 0.78 + d2 * bend * 1.9;
      for (let j = 0; j < 2; j++) {
        const color = j ? d2 > 0 ? "#40517a" : "#27375e" : navy8;
        limb(
          hip,
          -12 - bob + bend * 1.8,
          knee,
          -7 - raise * 0.38 - bend * 2.5,
          6 - j * 2.1,
          color
        );
        limb(knee, -7 - raise * 0.38 - bend * 2.5, x, y - 1, 5.7 - j * 2, color);
      }
      pill(x - 3.4, y - 2.5, 7.1 + face2, 4.9, navy8);
      box4(x - 2.4, y - 0.6, 5 + face2, 1.5, cream2);
      box4(x - 0.9, y - 1.9, 3 + face2, 1.3, edge);
    }
    leg(-1);
    leg(1);
    c2.translate(step4 * 0.52, -bob - 0.9 * aim + bend * 1.8);
    c2.rotate(lean + swing * 0.018 + face2 * walking * 0.045 + sin36(t * 2) * 0.012);
    function arm(d2) {
      const lift = d2 === 1 ? Math.max(photo, pay, point2) : photo * 0.78;
      const ax = d2 * (7 - 5 * face2), ay = -21;
      const handX = ax + d2 * (1.6 + 3 * lift - 4 * bend) + face2 * (8 * lift - step4 * d2 * 5.3);
      const handY = -12.7 + bend * 2 - abs15(step4) * 0.96 - (d2 === 1 ? photo * 18 + pay * 7 + point2 * 14 : photo * 12);
      const elbowX = (ax + handX) * 0.5 + d2 * (1.1 + lift * 3.2);
      const elbowY = (ay + handY) * 0.5 + lift * 3.4;
      for (let j = 0; j < 2; j++) {
        limb(elbowX, elbowY, handX, handY, 5.6 - j * 2, j ? skin4 : navy8);
        limb(ax, ay, elbowX, elbowY, 7 - j * 2, j ? shirt : navy8);
      }
      box4(elbowX - 2, elbowY - 1, 4, 1.55, edge);
      box4(handX - 1.35, handY - 1, 2.8, 1.8, skin4);
      if (d2 === 1 && pay > 0.02) {
        c2.save();
        c2.globalAlpha = smooth2(pay * 4);
        c2.translate(handX + 1, handY);
        c2.rotate((1 - pay) * 1.2 - 0.1);
        pill(-1, -4, 11, 8, navy8);
        box4(0, -3, 9, 6, cream2);
        box4(5, -3, 2, 6, "#ed6254");
        box4(1, -2, 3, 1, "#ca8238");
        c2.restore();
      }
    }
    arm(-1);
    pill(-8.6 + face2 * 1.2, -24, 17.2 - face2 * 2.4, 15.5, navy8, 2);
    pill(-7 + face2, -23, 14 - face2 * 2, 12.6, shade3, 1.5);
    box4(-6 + face2, -22, 12 - 2 * face2, 9, shirt);
    box4(-5 + face2, -21, 10 - 2 * face2, 1.5, edge);
    box4(-6 + face2, -12, 12 - 2 * face2, 1.3, edge);
    if (mode % 2) box4(-6, -16, 12, 1.3, cream2);
    if (!back && !side) {
      box4(-3, -23, 6, 3, skin4);
      box4(-2, -20, 4, 2, cream2);
      box4(2, -18, 2.5, 2.4, edge);
    }
    if (back || side) {
      c2.save();
      c2.translate(-face2 * 6, step4 * 0.5);
      pill(-6.9, -21, 13.8 - face2 * 4, 12.5, navy8, 2);
      pill(-5.8, -20, 11.6 - face2 * 4, 10, mode % 2 ? "#995438" : "#236195");
      box4(-5, -19, 10 - face2 * 4, 4, mode % 2 ? "#ffb250" : "#4fcbee");
      box4(-4, -18.5, 8 - face2 * 4, 1, "#fff7c5");
      box4(-2 - face2 * 2, -16, 3, 3, navy8);
      box4(-1.5 - face2 * 2, -16, 2, 2, "#ffdc73");
      box4(-4, -12.6, 8 - face2 * 4, 1.2, mode % 2 ? "#e88842" : "#42b4db");
      c2.restore();
    }
    const look = aim * (v.gaze + 0.17 * sin36(t * 1.93)) * (1 - 0.75 * photo);
    c2.save();
    c2.translate(look * 2.38 + face2 * 0.8, -32 - aim * 1.8);
    c2.rotate(
      0.138 * look - lean * 0.5 + bend * 0.06 + step4 * 0.025 - 0.05 * photo
    );
    if (mode === 2 || mode === 4 || mode === 6) {
      for (const d2 of [-1, 1]) {
        if (side && d2 > 0) continue;
        c2.save();
        c2.translate(8 * d2, 1);
        c2.rotate(-step4 * 0.23 + d2 * 0.2);
        pill(-4, -1, 8, mode === 6 ? 13 : 10, navy8, 2);
        pill(-3, 0, 6, 7, hair2);
        box4(-2, 0, 4, 2, hat);
        c2.restore();
      }
    }
    pill(-11, -9, 22, 19, navy8, 4);
    pill(-12, -6, 24, 13, navy8, 3);
    pill(-10, -8, 20, 16, hair2, 3);
    box4(-7, -9, 13, 3, hair2);
    box4(-6, -7, 8, 1.5, shine2);
    box4(-8, -6, 3, 2, shine2);
    if (back) {
      box4(-9, 2, 18, 4, hair2);
      box4(-7, 5, 14, 2, hair2);
      for (let i = 0; i < 3; i++) box4(-7 + i * 5, 4 + i % 2, 3, 3, shine2);
      box4(-9, -2, 3, 4, shine2);
      box4(7, -1, 2, 3, shine2);
      box4(-7, -3, 6, 1.3, shine2);
      box4(-3, -4, 4, 1.3, shine2);
      box4(-7, -3, 2, 1, "#fff8cc80");
      if (abs15(look) > 0.3) {
        const w = 1 + 3.8 * smooth2((abs15(look) - 0.3) / 0.83);
        const x = look < 0 ? -11 : 11 - w;
        pill(x, -0.5, w, 6, skin4, 0.5);
        box4(x + 0.5, 3, w * 0.54, 1.3, blush);
        if (w > 3.2) box4(look < 0 ? x : x + w - 1, 0, 1, 2, navy8);
      }
    } else {
      const left2 = side ? 1 : -8;
      pill(left2, -3, side ? 10 : 17, 11, skin4, 2);
      box4(left2 + 1, 6, side ? 7 : 14, 1.4, "#eb9563");
      box4(left2, -4, 4, 4, hair2);
      box4(left2 + 4, -4, 3, 2, hair2);
      pill(left2 - 2, 1, 4, 4, skin4);
      const blink = bend > 0.97 && v.elapsed < 2.34 || t * 1.06 % 3.4 < 0.105;
      for (const d2 of [-1, 1]) {
        if (side && d2 < 0) continue;
        const x = side ? 6 : d2 * 4;
        box4(x, blink ? 2 : 0, 2.1, blink ? 1 : 3.8, navy8);
        if (!blink) box4(x + 0.3, 0, 1, 1, "#d0f5ff");
        box4(x - 1, 4, 3, 1.2, blush);
      }
      box4(side ? 9 : 0, 4.8, 2, 1, "#983845");
    }
    if (mode === 0 || mode === 5) {
      pill(-10, -11, 20, 8, navy8, 2);
      pill(-9, -10, 18, 7, hat);
      box4(-7, -10, 11, 1.6, cream2);
      box4(-9, -6, 18, 2, "#c55940");
      pill(-14, -5, 28, 5, navy8);
      box4(-13, -4, 26, 2, "#ffe18a");
      box4(-11, -4, 16, 1, cream2);
    } else if (mode === 1 || mode === 7) {
      pill(-11, -11, 22, 9, navy8, 3);
      pill(-10, -10, 20, 7, hat, 2);
      box4(-6, -10, 9, 1.5, cream2);
      box4(-1, -12, 3, 2, navy8);
      if (back) {
        box4(-5, -5, 10, 3, navy8);
        box4(-4, -4, 8, 2, edge);
      } else {
        box4(side ? 0 : -10, -5, side ? 15 : 21, 3, navy8);
        box4(side ? 0 : -9, -5, side ? 14 : 19, 1.5, edge);
      }
    } else if (mode === 2 || mode === 4) {
      pill(-8, -10, 7, 5, hat);
      pill(0, -10, 7, 5, hat);
      box4(-2, -9, 4, 4, cream2);
    } else if (mode === 3) {
      box4(-10, -5, 20, 2, edge);
      pill(-12, -3, 5, 8, navy8);
      box4(-11, -2, 3, 5, hat);
      box4(9, -2, 3, 5, hat);
    }
    c2.restore();
    arm(1);
    if (bend > 0.8) {
      c2.save();
      c2.globalAlpha = smooth2((bend - 0.8) * 5);
      c2.translate(12, -54 + 1.2 * sin36(t * 3));
      pill(-9, -7, 19, 14, navy8);
      pill(-8, -6, 17, 12, "#b4fff2");
      box4(-5, -2, 3, 2, navy8);
      box4(2, -2, 3, 2, navy8);
      box4(-2, 2, 4, 1, navy8);
      box4(-3, 1, 1, 1, navy8);
      box4(2, 1, 1, 1, navy8);
      box4(-4, 6, 3, 2, "#b4fff2");
      c2.restore();
    }
    if (v.excited && v.phase === "watch" && v.elapsed < 1.35) {
      c2.save();
      c2.globalAlpha = smooth2(v.elapsed / 0.28) * smooth2((1.35 - v.elapsed) / 0.44);
      c2.translate(10, -53 - 4 * Math.sin(v.elapsed * 2));
      pill(-7, -7, 15, 15, navy8);
      pill(-6, -6, 13, 13, "#fbdf84");
      box4(-1, -4, 3, 6, navy8);
      box4(-1, 3, 3, 2, navy8);
      c2.restore();
    }
    if (photo > 0) {
      c2.save();
      c2.globalAlpha = smooth2(photo * 4);
      c2.translate(9.5 + photo * 4, -15 - 17.5 * photo);
      c2.scale(0.85 + 0.27 * photo, 0.85 + 0.27 * photo);
      c2.rotate((1 - photo) * 0.81);
      pill(-6, -5, 13, 10, navy8);
      box4(-4, -6, 5, 2, navy8);
      box4(-5, -4, 11, 2, "#e4edf4");
      box4(-4, -1, 7, 4, "#287ac3");
      box4(-3, -1, 4, 2, "#73f4fa");
      box4(-1, 0, 2, 1, "#fff29c");
      box4(2, -5, 3, 1.5, "#fffdeb");
      box4(4, -1, 1.5, 1.5, "#ff6751");
      c2.restore();
      const flash = 1 - abs15(v.timer - 0.69) / 0.135;
      if (flash > 0) {
        c2.save();
        c2.translate(16, -39);
        c2.globalAlpha = flash;
        const glow2 = c2.createRadialGradient(0, 0, 0, 0, 0, 21);
        glow2.addColorStop(0, "#fffdf6");
        glow2.addColorStop(1, "#ccfaff00");
        c2.fillStyle = glow2;
        c2.fillRect(-21, -21, 42, 42);
        box4(-1, -12, 2, 24, "white");
        box4(-12, -1, 24, 2, "white");
        box4(-4, -4, 8, 8, cream2);
        c2.restore();
      }
      if (v.timer < 0.59) {
        c2.save();
        c2.globalAlpha = smooth2(v.timer / 0.17) * smooth2((0.59 - v.timer) / 0.13);
        c2.translate(0, -60 + v.timer * 12);
        pill(-8, -7, 16, 13, navy8);
        pill(-7, -6, 14, 11, cream2);
        box4(-1, 5, 3, 2, cream2);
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
              box4(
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
  var navy9 = "#081634";
  var gold6 = "#edab42";
  var sun = "#fff3aa";
  var cream3 = "#fff2d3";
  var { sin: sin37, cos: cos36, PI: PI18 } = Math;
  function rect(c2, x, y, w, h, col) {
    c2.fillStyle = col;
    c2.fillRect(x, y, w, h);
  }
  function panel5(c2, x, y, w, h, color, n = 2) {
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
  function glow(c2, x, y, r, col) {
    const g2 = c2.createRadialGradient(x, y, 0, x, y, r);
    g2.addColorStop(0, col);
    g2.addColorStop(1, col.slice(0, 7) + "00");
    c2.fillStyle = g2;
    c2.fillRect(x - r, y - r, r * 2, r * 2);
  }
  function diamond(c2, x, y, r, col) {
    poly2(c2, col, x - r, y, x, y - r, x + r, y, x, y + r);
  }
  function bolt(c2, x, y) {
    rect(c2, x - 1.5, y - 1.5, 3, 3, "#7e4529");
    rect(c2, x - 1.5, y - 1.5, 2.5, 2.5, gold6);
    rect(c2, x - 1.5, y - 1.5, 1.25, 1.25, sun);
  }
  function plaque(c2, x, y, w, h, fill) {
    panel5(c2, x, y + 2, w, h, navy9, 4);
    panel5(c2, x, y, w, h, navy9, 4);
    panel5(c2, x + 1.5, y + 1.5, w - 3, h - 3, "#aa6029", 3);
    panel5(c2, x + 1.5, y + 1.5, w - 3, h - 5, gold6, 3);
    panel5(c2, x + 3, y + 3, w - 6, h - 7, fill);
    rect(c2, x + 5, y + 1.5, w - 10, 1, sun);
  }
  function kiosk(c2, t, selling) {
    c2.save();
    c2.translate(23, 453);
    const b3 = (x, y, w, h, col) => rect(c2, x, y, w, h, col);
    panel5(c2, -4, 82, 107, 16, "#09143677", 5);
    panel5(c2, 0, 7, 97, 86, navy9, 4);
    b3(3, 14, 91, 75, "#9e482a");
    b3(6, 19, 86, 47, "#382037");
    b3(9, 24, 79, 35, "#122144");
    for (let x = 12; x < 88; x += 7) b3(x, 24, 2, 33, "#293055");
    glow(c2, 50, 38, 47, "#ff913d85");
    for (let x of [4, 84]) {
      b3(x, 16, 9, 66, "#673038");
      b3(x + 1, 17, 5, 56, "#bd5e30");
      b3(x + 1, 17, 2, 56, "#ffb957");
      for (let y of [26, 48, 78]) {
        b3(x - 1, y, 11, 5, "#702f28");
        b3(x - 1, y, 11, 3, gold6);
        b3(x, y, 7, 1, sun);
      }
    }
    b3(15, 26, 14, 21, navy9);
    b3(16, 27, 12, 18, "#fff4c5");
    b3(17, 28, 10, 4, "#ef6748");
    for (let j = 0; j < 3; j++) {
      b3(18, 34 + 3 * j, 5, 1.5, "#8c5762");
      b3(24, 34 + j * 3, 2, 1.5, "#b75f50");
    }
    b3(66, 32, 16, 14, "#43263c");
    b3(66, 32, 16, 2, gold6);
    for (let i = 0; i < 4; i++) {
      b3(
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
    b3(1, 57, 95, 34, navy9);
    b3(4, 58, 89, 30, "#83402e");
    for (let j = 0; j < 11; j++) {
      b3(5 + 8 * j, 63, 7, 23, j % 2 ? "#ae5331" : "#ca6c3c");
      b3(5 + 8 * j, 63, 1, 22, "#eda050");
    }
    b3(1, 54, 95, 9, navy9);
    b3(2, 54, 93, 6, "#d48542");
    b3(3, 54, 91, 3, "#ffe78e");
    b3(4, 54, 88, 1, "#fff9c4");
    b3(1, 85, 95, 4, "#4c2833");
    b3(3, 85, 91, 1.5, gold6);
    plaque(c2, 17, 61, 63, 23, "#183852");
    label3(c2, "\u5165  \u573A", 47, 72, 11, cream3);
    line4(c2, gold6, 1.5, 69, 69, 72, 72, 69, 75);
    for (let x of [10, 86]) {
      diamond(c2, x, 72, 4, "#853730");
      diamond(c2, x, 72, 2.6, sun);
    }
    b3(64, 45, 15, 9, navy9);
    b3(66, 46, 11, 4, "#45cec7");
    b3(67, 47, 6, 1, sun);
    b3(62, 51, 19, 3, "#3f6178");
    for (let i = 0; i < 3; i++) {
      b3(15 + i, 52 - i * 2, 14, 2, i % 2 ? "#fa6e49" : cream3);
    }
    b3(79 + selling * 5, 53 - selling * 3, 11, 3, cream3);
    b3(84 + selling * 5, 53 - selling * 3, 2, 3, "#ff6b5b");
    poly2(c2, navy9, -5, 16, 3, 0, 93, 0, 102, 16, 102, 22, -5, 22);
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
      panel5(c2, x, 14, 11.6, 9, "#42243a");
      panel5(c2, x + 0.4, 14, 10.7, 7, i % 2 ? "#edba75" : "#ae3036");
      b3(x + 0.6, 14, 10.4, 2, i % 2 ? cream3 : "#ff8b4c");
      if (i % 2 === 0) {
        glow(c2, x + 5, 21, 10, "#ffc4508a");
        b3(x + 4, 20, 3, 3, sun);
      }
    }
    plaque(c2, 10, -15, 77, 25, "#a1352e");
    label3(c2, "\u552E\u7968\u5904", 48, -2, 13, cream3);
    for (let x of [18, 78]) {
      diamond(c2, x, -3, 3, gold6);
      b3(x - 1, -4, 2, 2, sun);
    }
    c2.restore();
  }
  function frame4(c2, l, i, t, draw3) {
    const b3 = (x, y, w, h, col) => rect(c2, x, y, w, h, col);
    const trim = ["", "#8ec8d7", "#f9bd55", "#dfafff"][l], lit = ["#62faff", "#c7b1ff", "#70ffbf"][i % 3];
    glow(c2, 0, -16, 77, lit + "42");
    panel5(c2, -48, -5, 100, 15, "#04153585", 5);
    for (let d2 of [-1, 1]) {
      panel5(c2, d2 * 34 - 9, -5, 18, 11, navy9);
      b3(d2 * 34 - 7, 0, 14, 3, "#548095");
      b3(d2 * 34 - 6, 1, 11, 1, trim);
    }
    panel5(c2, -49, -88, 98, 90, navy9, 6);
    panel5(c2, -46, -85, 92, 83, "#264468", 4);
    b3(-45, -81, 90, 64, trim);
    b3(-42, -80, 84, 66, navy9);
    draw3();
    b3(-40, -78, 80, 1.5, "#f3ffffbb");
    b3(-40, -76, 1.6, 58, "#f1ffff9e");
    b3(37, -77, 2, 58, "#7ae8ff94");
    poly2(c2, "#c5f9ff31", -37, -75, -25, -75, -38, -46, -38, -66);
    poly2(c2, "#ffffff23", -21, -76, -17, -76, -36, -35, -38, -39);
    b3(-40, -20, 80, 4, "#083c647c");
    b3(-39, -17, 78, 1, lit);
    for (let d2 of [-1, 1]) {
      const x = d2 * 44;
      b3(x - 2, -77, 4, 59, "#183557");
      b3(x - 1.5, -75, 2, 54, trim);
      for (const y of [-78, -23]) {
        b3(x - 3, y, 6, 6, navy9);
        b3(x - 2.5, y + 1, 5, 4, gold6);
        bolt(c2, x, y + 3);
      }
    }
    panel5(c2, -50, -90, 100, 12, navy9, 4);
    panel5(c2, -48, -88, 96, 8, "#336083");
    b3(-44, -88, 88, 1.5, trim);
    b3(-38, -85, 76, 3, navy9);
    b3(-36, -84, 72, 1.5, lit);
    for (let j = 0; j < 3; j++) {
      b3(-32 + 29 * j, -79, 6, 1, sun);
      glow(c2, -29 + 29 * j, -78, 10, lit + "6a");
    }
    panel5(c2, -49, -17, 98, 18, navy9, 3);
    panel5(c2, -47, -15, 94, 13, "#244569");
    b3(-45, -15, 90, 1.5, trim);
    b3(-43, -4, 86, 1, "#578da9");
    for (let d2 of [-1, 1]) {
      const x = d2 * 29;
      for (let j = -3; j <= 3; j++) {
        b3(x + j * 3, -12, 2, 6, "#0b213f");
        b3(x + j * 3, -6, 2, 0.8, trim);
      }
      bolt(c2, d2 * 43, -9);
    }
    c2.save();
    c2.translate(-25, 0);
    panel5(c2, -17, -16, 34, 15, "#b77932", 3);
    panel5(c2, -16, -15, 32, 13, navy9, 3);
    label3(c2, "\u2605".repeat(l), 0, -8, 9.4, "#ffda63");
    c2.restore();
    for (let d2 of [-1, 1]) {
      diamond(c2, d2 * 4, -9, 2.5, trim);
      diamond(c2, d2 * 4, -9, 1, sun);
    }
    for (let j = 0; j < 4; j++)
      b3(-39 + j * 19 + sin37(t + j) * 3, 6 + j % 2 * 2, 14, 1.2, lit + "51");
  }

  // src/museum.ts
  function tank(c2, g2, t, i) {
    const h = g2.hall, l = t.level, x = X2(t.col), y = Y2(t.row), time = g2.time;
    c2.save();
    c2.translate(x, y);
    frame4(c2, l, i, time, () => {
      c2.save();
      c2.translate(-40, -78);
      if (g2.exhibits.list[i]) scene(c2, g2, i, 80, 62, true);
      else seabed(c2, 80, 62, true);
      c2.restore();
    });
    if (h.wing) crest(c2, h.wing, time);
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
    const W3 = screenFit.width, L = mapLeft(), cam = h.camera, zoom = cam.overview ? cam.zoom : 1;
    const gradient = c2.createLinearGradient(0, 0, 0, 720);
    gradient.addColorStop(0, "#114c68");
    gradient.addColorStop(1, "#041630");
    c2.fillStyle = gradient;
    c2.fillRect(0, 0, W3, 720);
    for (let i = 0; i < W3; i += 24)
      for (let j = 0; j < 720; j += 24) box(c2, i, j, 2, 2, "#6ed9ef33");
    c2.save();
    c2.translate(L, mapTop);
    step(c2, -4, -4, 829, 646, brass, 5);
    box(c2, 0, 0, 821, 638, ink);
    c2.beginPath();
    c2.rect(0, 0, 821, 638);
    c2.clip();
    c2.translate(410.5 * (1 - zoom), cam.overview ? 0 : -cam.offset);
    c2.scale(zoom, zoom);
    interior(c2, g2, bg2);
    ocean(c2, g2, false, 773);
    for (const x of [8, 795]) {
      box(c2, x, 16, 17, 174, ink);
      box(c2, x + 3, 21, 11, 163, "#ae7244");
      box(c2, x + 5, 21, 3, 163, brass);
      for (const y of [18, 93, 174]) step(c2, x - 3, y, 23, 10, brass);
    }
    bayMarkers(c2, g2);
    if (h.preview)
      for (let i = 0; i < 29; i++)
        for (let j = 1; j < h.lastRow; j++)
          box(c2, X2(i) - 12, Y2(j) - 12, 24, 24, "#a6fff83d");
    const layers = [];
    h.tanks.forEach((v, i) => {
      if (!h.camera.overview && (Y2(v.row) < h.camera.offset - 10 || Y2(v.row) > h.camera.offset + 740))
        return;
      if (wingOf(v) === h.wing && (!h.preview || h.selected !== i))
        layers.push({ y: Y2(v.row), draw: () => tank(c2, g2, v, i) });
    });
    h.items.forEach(
      (a2, i) => layers.push({
        y: Y2(a2.row),
        draw: () => {
          objectArt(c2, a2.kind, X2(a2.col), Y2(a2.row), t, h.wing);
          if (g2.designer.open && g2.designer.selected === i)
            label(c2, "\u25BC", X2(a2.col), Y2(a2.row) - 63, 15, brass);
        }
      })
    );
    if (!g2.designer.open)
      h.guests.forEach((v) => layers.push({ y: v.sy, draw: () => person(c2, v) }));
    layers.push({
      y: 493 + h.extra,
      draw: () => {
        c2.save();
        c2.translate(208, h.extra);
        kiosk(
          c2,
          t,
          h.guests.some((v) => v.phase === "pay") ? 0.5 + 0.5 * Math.sin(t * 5) : 0
        );
        c2.restore();
      }
    });
    layers.sort((a2, b3) => a2.y - b3.y).forEach((l) => l.draw());
    if (h.preview) tank(c2, g2, h.preview, h.selected);
    if (!g2.designer.open)
      for (const a2 of h.floats)
        label(c2, a2.text, a2.x, a2.y - 36 + a2.life * 20, 19, cream);
    for (const f of h.flashes)
      if (f.scenic || f.gain) {
        c2.save();
        c2.globalAlpha = Math.min(1, (1.02 - f.age) * 3);
        const y = f.y - f.age * 35;
        step(c2, f.x - 40, y - 13, 80, 26, ink, 4);
        label(
          c2,
          f.scenic ? f.gain ? "\u9020\u666F +1" : "\u9020\u666F\u7167" : "\u2665 +" + f.gain,
          f.x,
          y,
          16,
          f.scenic ? "#85f6db" : brass
        );
        c2.restore();
      }
    c2.restore();
    deck(g2, () => {
    }, c2);
    if (g2.designer.open) previewScore(c2, g2);
    else if (g2.until > t) plate(c2, W3 / 2 - 184, 94, 368, 52, g2.msg);
    if (g2.returns.open) return returnView(c2, g2);
    if (g2.journal.open) return goalView(c2, g2);
    if (g2.growth.open || h.reportOpen) {
      box(c2, 0, 0, W3, 720, "#021129a6");
      if (h.reportOpen) interiorReport(c2, g2);
      c2.save();
      c2.translate((W3 - 405) / 2, 0);
      if (g2.growth.open) growthView(c2, g2);
      else showReport(c2, g2);
      c2.restore();
    }
  }

  // src/view.ts
  var { sin: sin38, cos: cos37, PI: PI19, hypot: hypot6, abs: abs16 } = Math;
  var canvas = document.querySelector("canvas");
  var c = canvas.getContext("2d");
  c.scale(2, 2);
  var reef2 = new Image();
  var hall = new Image();
  reef2.src = "assets/reef.png";
  hall.src = "assets/museum.png";
  var ink5 = "#0a1e47";
  var cream4 = "#fff0bf";
  var gold7 = "#ffbd38";
  function rect2(x, y, w, h, color) {
    c.fillStyle = color;
    c.fillRect(x, y, w, h);
  }
  function ring3(x, y, r, color, w = 1, fill = "transparent") {
    c.beginPath();
    c.arc(x, y, r, 0, 2 * PI19);
    c.fillStyle = fill;
    c.fill();
    c.strokeStyle = color;
    c.lineWidth = w;
    c.stroke();
  }
  function label4(s, x, y, size = 15, color = ink5) {
    c.fillStyle = color;
    c.font = "bold " + size + 'px "Microsoft YaHei",sans-serif';
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText(s, x, y);
  }
  function box3(x, y, w, h, s, fill = cream4) {
    for (let [i, color] of [ink5, "#fffade", "#d89447", fill].entries()) {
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
    c.translate(p.x, p.y + sin38(t * 3) * 2);
    c.scale(p.dir, 1);
    c.rotate(p.vy * 2e-3);
    for (let d2 of [-1, 1]) {
      c.save();
      c.rotate(sin38(t * 7) * d2 * 0.4);
      rect2(-30, 0, 26, 8, ink5);
      rect2(-36, -2, 14, 8, "#eb8021");
      rect2(-36, -2, 14, 4, gold7);
      c.restore();
    }
    rect2(-20, -11, 23, 20, ink5);
    rect2(-22, -15, 20, 10, ink5);
    rect2(-20, -13, 16, 6, "#d3f2ff");
    rect2(-17, -13, 4, 6, "#509cc8");
    rect2(-12, -2, 13, 6, "#2453ab");
    rect2(-9, 2, 17, 5, ink5);
    rect2(5, 3, 8, 6, gold7);
    rect2(-4, -21, 24, 24, ink5);
    rect2(0, -24, 16, 30, ink5);
    rect2(-2, -18, 25, 15, ink5);
    rect2(1, -16, 20, 11, gold7);
    rect2(3, -14, 16, 7, "#18cce4");
    rect2(4, -14, 7, 3, "white");
    rect2(13, -13, 3, 5, ink5);
    rect2(13, -2, 8, 5, "#85adcd");
    c.restore();
    for (let i = 0; i < 5; i++) {
      let v = (t * 0.61 + i * 0.2) % 1;
      ring3(
        p.x + p.dir * 19 + sin38(v * 9) * 5,
        p.y - v * 50,
        1 + v * 2,
        "#ffffff99"
      );
    }
  }
  function mesh(x, y, r) {
    c.save();
    c.translate(x, y);
    c.rotate(0.78);
    ring3(0, 0, r, ink5, 5, "#84edff44");
    c.clip();
    for (let i = -6; i <= 6; i++) {
      rect2(i * r / 6, -r, 1, 2 * r, "#fffee274");
      rect2(-r, i * r / 6, 2 * r, 1, "#fffee274");
    }
    c.restore();
    ring3(x, y, r, gold7, 2.5);
  }
  function render(g2) {
    if (g2.fishing.open) {
      fishingScene(c, g2.fishing, g2.effects);
      fishUI(c, g2);
      return;
    }
    if (g2.nursery.open || g2.atlas.page !== "closed") return folio(c, g2);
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
        i * 137 % 405 + sin38(t + i) * 5,
        (g2.sea ? 600 : 350) - v * (g2.sea ? 490 : 231),
        2,
        i % 3 ? 2 : 4,
        "#ebffff60"
      );
    }
    for (let f of g2.fish)
      if (!f.trapped) paintFish(c, f, f.x, f.y, g2.sea ? 1 : 1.16);
    for (let b3 of g2.particles) {
      c.globalAlpha = Math.min(1, b3.life * 5);
      ring3(
        b3.x,
        b3.y,
        b3.drop ? 1 + b3.life * 2 : 1.5,
        "#eaffffcc",
        1.1,
        b3.drop ? "#cdffffbb" : "transparent"
      );
    }
    for (let q of g2.ripples) {
      c.globalAlpha = 1 - q.age / 0.72;
      c.beginPath();
      c.ellipse(q.x, 105, 6 + q.age * 65, 1 + q.age * 6, 0, 0, PI19 * 2);
      c.strokeStyle = "white";
      c.lineWidth = 2;
      c.stroke();
    }
    c.globalAlpha = 1;
    if (g2.sea) {
      diver(g2);
      const n = g2.net;
      if (n) {
        const { x, y, back, r } = netPose(n, p);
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
          (v, f) => v + f.pulse * sin38(f.beat) * 0.065,
          0
        );
        c.scale(1 + tension, 1 - tension);
        mesh(0, 0, r);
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
      box3(10, 14, 126, 39, seas[g2.zone]);
      box3(143, 14, 111, 39, "\u9C7C\u7BB1  " + g2.bag.length + "/10");
      box3(310, 14, 85, 39, "\u8FD4 \u822A");
      rect2(17, 51, 145, 16, ink5);
      rect2(
        20,
        54,
        139 * Math.max(0, g2.oxygen) / 120,
        10,
        g2.oxygen < 20 ? "#ff756c" : "#39f5cd"
      );
      label4("O\u2082  " + Math.max(0, Math.ceil(g2.oxygen)) + "s", 89, 59, 12, ink5);
      ring3(70, 637, 44, cream4, 2, "#061c4788");
      ring3(70 + g2.move.x * 24, 637 + g2.move.y * 24, 19, "white", 2, "#53bbda");
      ring3(333, 637, 45, ink5, 4, gold7);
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
  var point = (e) => pointer(canvas, e);
  var ownScreen = false;
  function resize() {
    fit(canvas);
    g.ratio = g.watching ? screenFit.width / 405 : 1;
  }
  resize();
  if (typeof ResizeObserver !== "undefined")
    new ResizeObserver(resize).observe(canvas.parentElement);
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
    let f = g.fish.filter((f2) => !f2.air).sort((a2, b3) => d2(a2) - d2(b3))[0];
    return f ? { x: f.x + f.vx * 0.2, y: f.y + f.vy * 0.2 } : { x: p.x + p.dir * 80, y: p.y };
  }
  function drag(e) {
    if (g.fishing.open || g.returns.open || g.journal.open) return;
    let { x, y } = point(e);
    if (g.watching) {
      g.exhibits.move(x, y, screenFit.width, e.pointerId);
      return;
    }
    if (!g.sea) {
      x -= mapLeft();
      y -= mapTop;
      if (g.designer.open) return g.designer.move(x, y, e.pointerId);
      return g.hall.move(x, y, e.pointerId);
    }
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
    const W3 = screenFit.width, h = g.hall;
    if (g.returns.open) return returnTap(g, x, y);
    if (g.journal.open) return goalTap(g, x, y);
    if (g.fishing.open) {
      reset();
      return fishingTap(g, x, y, e.pointerId, (i) => watch(true, i));
    }
    if (g.growth.open) {
      if (Math.abs(x - W3 / 2) > 202.5) g.growth.close();
      else g.growth.down(x - (W3 - 405) / 2, y);
      return;
    }
    if (h.reportOpen) {
      x -= (W3 - 405) / 2;
      if (x < 10 || x > 395 || y < 94 || y > 665) h.reportOpen = false;
      else if (y >= 377 && y < 602 && x > 30 && x < 375) {
        const star3 = stars(g)[Math.floor((y - 377) / 75)];
        if (star3) {
          h.reportOpen = false;
          watch(true, star3.tank);
        }
      }
      return;
    }
    if (g.nursery.open || g.atlas.page !== "closed") {
      if (g.nursery.open) return g.nursery.down(x - W3 / 2 + 550, y);
      if (g.atlas.archive.open) return g.atlas.archive.down(g, x, y);
      const p = bookPoint(g, x, y);
      if (p) {
        if (p.shelf !== void 0) g.atlas.select(p.shelf * 12);
        else g.atlas.down(p.x, p.y);
      }
      return;
    }
    if (g.watching) x = x * 405 / W3;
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
      if (g.controlsUntil > g.time && px < 137 && y < 76) watch(false);
      else g.controlsUntil = g.controlsUntil > g.time ? 0 : g.time + 5;
      return;
    }
    if (!g.sea) {
      if (h.camera.pan || h.grab) return;
      if (deck(g, (i) => watch(true, i), void 0, x, y)) return;
      x -= mapLeft();
      y -= mapTop;
      if (x < 0 || x > 821 || y < 0 || y > 638) return;
      if (g.designer.open) return g.designer.down(x, y, e.pointerId);
      if (h.camera.overview) {
        h.camera.jump(y / h.camera.zoom - 319);
        return;
      }
      if (!h.preview && y + h.camera.offset < 190) {
        watch(true);
        return;
      }
      return h.down(x, y, e.pointerId);
    }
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
    if (g.designer.open) {
      g.designer.finish(e.type === "pointercancel");
      return;
    }
    g.fishing.duel.release(e.pointerId);
    if (g.exhibits.drag?.id === e.pointerId) g.exhibits.release();
    if (e.type === "pointerup" && g.hall.camera.pan?.id === e.pointerId)
      g.hall.quickBuild();
    if (g.hall.camera.pan?.id === e.pointerId || g.hall.camera.edge?.id === e.pointerId)
      g.hall.camera.release();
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
    g.hall.camera.release();
    g.exhibits.release();
    g.hall.grab = null;
    keys.clear();
    joystick = shooter = -1;
    g.move = { x: 0, y: 0 };
    g.aim = null;
    auto = false;
  }
  window.onblur = () => {
    if (g.designer.open) g.designer.finish(true);
    reset();
    g.fishing.duel.owner = null;
  };
  canvas.onwheel = (e) => {
    if (g.fishing.open || g.sea || g.watching || g.nursery.open || g.atlas.page !== "closed" || g.hall.reportOpen || g.growth.open || g.returns.open || g.journal.open || g.hall.grab)
      return;
    e.preventDefault();
    g.hall.camera.jump(g.hall.camera.offset + e.deltaY);
  };
  window.onkeydown = (e) => {
    if (e.repeat) return;
    if (g.returns.open) {
      if (e.code === "Escape") g.returns.open = false;
      return;
    }
    if (g.journal.open) {
      if (e.code === "Escape") g.journal.open = false;
      return;
    }
    if (g.designer.open) {
      if (e.code === "Escape") g.designer.close();
      return;
    }
    if (g.growth.open) {
      if (e.code === "Escape") g.growth.close();
      return;
    }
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
    if (document.hidden) {
      g.fishing.duel.owner = null;
      g.sleep();
    } else g.wake();
  });
  window.addEventListener("pagehide", () => g.sleep());
  window.addEventListener("pageshow", () => {
    if (!document.hidden) g.wake();
  });
  if (document.hidden) g.sleep();
  var acc = 0;
  function advance(ms) {
    g.sound.sync(ms / 1e3);
    acc += ms / 1e3;
    while (acc >= 1 / 120) {
      if (joystick < 0) {
        let down = (a2, b3) => Number(keys.has("Arrow" + a2) || keys.has("Key" + b3));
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
      viewport: screenFit,
      designer: g.designer.report,
      growth: g.growth.report,
      journal: g.journal.report,
      returns: g.returns.report,
      coordinates: screenFit.width + "x720 landscape. hall origin " + mapLeft() + ",54, +x right +y down",
      feeding: g.watching ? g.water.report(g.exhibits.groups[g.exhibits.index] ?? []) : null,
      exhibit: g.exhibits.index,
      tab: g.exhibits.tab,
      reserve: g.save.stock.map((_, k) => g.exhibits.reserve(k)),
      zone: g.zone,
      atlas: {
        card: g.atlas.card,
        page: g.atlas.page,
        index: g.atlas.index,
        rare: g.atlas.rare,
        morph: g.atlas.morph,
        archive: g.atlas.archive.open ? {
          item: g.atlas.archive.selected,
          filter: g.atlas.archive.filter,
          count: g.atlas.archive.items.length,
          page: g.atlas.archive.page
        } : null
      },
      breeding: g.nursery.report,
      fishing: g.fishing.report,
      outfit: g.outfit.report,
      landing: g.landing.report,
      sound: {
        muted: !!g.save.quiet,
        state: g.audio?.state ?? "idle",
        sprays: g.effects.sprays.length,
        wake: g.effects.wake.length
      },
      mode: g.returns.open ? "returns" : g.journal.open ? "journal" : g.designer.open ? "design" : g.growth.open ? g.growth.celebrate >= 0 ? "promotion" : "growth" : g.fishing.open ? "fishing" : g.nursery.open ? "nursery" : g.atlas.page !== "closed" ? g.atlas.page : g.watching ? g.exhibits.index >= 0 ? "tank" : "ocean" : g.sea ? "reef" : "hall",
      oxygen: g.oxygen,
      player: g.player,
      aim: g.aim,
      net: g.net,
      bag: g.bag,
      save: g.save,
      hall: g.sea || g.fishing.open ? null : {
        size: g.hall.size,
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
  function frame5(now) {
    if (!document.hidden) advance(Math.min(60, now - last));
    last = now;
    requestAnimationFrame(frame5);
  }
  Promise.all(
    Array.from(["reef", "museum", "ocean", "panorama", "sand"], (s) => {
      let i = new Image();
      i.src = "assets/" + s + ".png";
      return i.decode();
    })
  ).then(() => requestAnimationFrame(frame5));
})();
