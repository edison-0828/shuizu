const assert = require("node:assert/strict");
module.exports = function (load) {
  const { convert } = load("src/bridge/convert.ts");
  const { price, limit, specs } = load("src/tanks/catalog.ts");
  const { request, plan, commit, placement } = load(
    "src/tanks/transactions.ts",
  );
  const { opening, Business } = load("src/simulation/business.ts");
  const { Store, decode } = load("src/bridge/storage.ts");
  function fixture(rank = 1, n = 3) {
    const raw = {
      rank,
      wide: true,
      catalogSize: 48,
      coins: 50000,
      stock: Array(192).fill(0),
      tanks: [
        { col: 7, row: 6, level: 1 },
        { col: 22, row: 6, level: 1 },
      ],
      exhibits: [
        {
          residents: Array(n).fill(48),
          scores: Array(n).fill(800),
          decor: [{ kind: 3, size: 1, x: 0.93, y: 0.8 }],
        },
        { residents: [] },
      ],
      pending: { id: 91 },
      brood: { parents: [1, 2] },
      returns: { pending: { gold: 8 } },
      journal: { day: 3 },
    };
    return {
      format: "sea3d-1",
      sample: false,
      save: convert(JSON.stringify(raw)).save,
      shift: opening(),
    };
  }
  for (const spec of specs)
    for (const rank of [1, 5, 30]) {
      let last = 0;
      for (let level = 1; level <= 5; level++) {
        const n = limit({ level, spec }, rank);
        assert(n > last);
        last = n;
        if (level === 3 && rank === 30) assert(n >= 12);
      }
    }
  let rec = fixture(),
    r = request(rec, 0, "upgrade");
  rec.save.coins = 59;
  assert.throws(() => plan(rec, r), /还差 1/);
  rec.save.coins = 60;
  assert.equal(plan(rec, r).next.save.coins, 0);
  const state = new Map();
  let full = true;
  global.localStorage = {
    getItem: (k) => state.get(k) ?? null,
    setItem(k, v) {
      if (full) throw Error("quota");
      state.set(k, v);
    },
  };
  const store = new Store();
  store.record = rec;
  const before = JSON.stringify(rec);
  assert.throws(() => commit(store, r), /quota/);
  assert.equal(JSON.stringify(rec), before);
  full = false;
  commit(store, r);
  assert.equal(rec.save.coins, 0);
  assert.throws(() => commit(store, r), /改变/);
  assert.equal(new Store().record.save.fleet.active[0].level, 2);
  rec = fixture(1, 12);
  const evolve = (op, choice, props = {}) => {
    const a = plan(rec, Object.assign(request(rec, 0, op, choice), props));
    rec = a.next;
    return a;
  };
  for (let l = 1; l < 5; l++) evolve("upgrade");
  assert.throws(() => evolve("upgrade"), /最高/);
  const saved = structuredClone(rec),
    uids = saved.save.exhibits[0].uids;
  const buy = request(rec, 0, "buy", "cylinder");
  buy.remove = uids.slice(0, 6);
  assert.throws(() => plan(rec, buy), /7/);
  assert.deepEqual(rec, saved);
  buy.remove = uids.filter((_, i) => i % 2 === 1 || i === 0);
  rec = plan(rec, buy).next;
  assert.deepEqual(rec.save.exhibits[0].uids, [3, 5, 7, 9, 11]);
  assert.equal(rec.save.fleet.stock[0].level, 5);
  evolve("light", "", { light: 2 });
  const coins = rec.save.coins;
  for (let i = 0; i < 4; i++) {
    evolve("reuse", "T1");
    assert.throws(() => evolve("reuse", "T1"), /仓库/);
    evolve("reuse", "T3");
    assert.equal(rec.save.fleet.active[0].light, 2);
  }
  evolve("reuse", "T1");
  evolve("residents", "", { add: buy.remove });
  assert.equal(rec.save.coins, coins);
  assert.equal(rec.save.fleet.upgradeXP, 48);
  assert.deepEqual(rec.save.individuals, saved.save.individuals);
  assert.deepEqual(new Set(rec.save.exhibits[0].uids), new Set(uids));
  assert.deepEqual(rec.save.exhibits[0].decor, saved.save.exhibits[0].decor);
  assert.deepEqual(decode(JSON.stringify(rec)), rec);
  for (const k of ["pending", "journal", "returns", "brood"])
    assert.deepEqual(rec.save[k], saved.save[k]);
  assert.throws(() => evolve("move", "", { col: 22 }), /重叠/);
  assert.throws(() => evolve("buy", "panorama", { col: 2 }), /越界/);
  assert.throws(() => evolve("move", "", { col: 22, row: 8 }), /通道/);
  rec.save.rooms = {
    0: { base: 0, tiles: {}, items: [{ col: 14, row: 3, kind: 4 }] },
  };
  assert.throws(() => evolve("move", "", { col: 14, row: 3 }), /家具/);
  assert.throws(() => evolve("move", "", { col: 14, row: 5 }), /通道/);
  evolve("buy", "panorama");
  assert.deepEqual(decode(JSON.stringify(rec)), rec);
  const live = fixture();
  const hall = new Business(live.save, live.shift);
  let visitor;
  for (let i = 0; i < 160 && !visitor; i++) {
    hall.advance(0.5, "test");
    visitor = live.shift.people.find(
      (v) => v.target?.index === 0 && v.phase === "watch",
    );
  }
  assert(visitor, "A paid guest must be viewing tank T1");
  const move = request(live, 0, "move");
  move.col = 13;
  const relocated = plan(live, move).next;
  const guest = relocated.shift.people.find((v) => v.id === visitor.id);
  assert.equal(guest.phase, "walk");
  assert.equal(guest.target.index, 0);
  assert.notEqual(guest.target.cell, visitor.target.cell);
  assert.equal(guest.path.at(-1), guest.target.cell);
  assert.deepEqual(relocated.shift.daily, live.shift.daily);
  assert.equal(relocated.save.coins, live.save.coins);
  assert.deepEqual(decode(JSON.stringify(relocated)), relocated);
  const empty = fixture(1, 0);
  const ticket = new Business(empty.save, empty.shift).rep.price;
  assert.equal(plan(empty, request(empty, 0, "upgrade")).ticket, ticket);
  for (const [title, rank, n] of [
    ["基础", 1, 3],
    ["精装", 10, 6],
    ["密集", 30, 12],
  ]) {
    const data = fixture(rank, n);
    if (rank === 1)
      (data.save.exhibits[0].residents.fill(0),
        data.save.exhibits[0].scores.fill(0));
    if (rank > 1)
      data.save.rooms = {
        0: {
          base: 1,
          tiles: {},
          items: [
            { col: 11, row: 4, kind: 3 },
            { col: 16, row: 4, kind: 1 },
            { col: 15, row: 6, kind: 6 },
          ],
        },
      };
    if (rank === 30)
      for (let i = 0; i < 15; i++) {
        data.save.tanks.push({
          col: 3 + (i % 5) * 5,
          row: 10 + Math.floor(i / 5) * 5,
          level: 3,
        });
        data.save.exhibits.push({ residents: Array(12).fill(0) });
        data.save.tankIds.push("T" + (i + 3));
        data.save.fleet.active.push({
          id: "T" + (i + 3),
          spec: "standard",
          level: 3,
          light: 0,
        });
      }
    const sim = new Business(data.save, data.shift);
    sim.advance(180, "test");
    const amount = data.shift.daily.revenue;
    console.log(
      title,
      "3min",
      data.shift.daily.sold,
      amount,
      "Lv5 seconds",
      Math.round((1820 * 180) / amount),
    );
    assert(amount > 0);
  }
  console.log("T01-T06 transaction invariants passed");
};
