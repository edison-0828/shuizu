const assert = require("node:assert/strict");
module.exports = (load) => {
  const { School } = load("src/life/school.ts");
  const { validCard, validBrood, holdings, LedgerSession, keep, collect } =
    load("src/life/ledger.ts");
  const { duration } = load("../src/hatchery/timeline.ts");
  const tank = { x: 0, z: 0, w: 4.86, d: 1.97, h: 1.92, index: 0, focus: 2 };
  const empty = new School(tank, []);
  assert(!empty.sprinkle(0.5));
  assert.equal(empty.report().pellets, 0);
  for (let i = 0; i < 192; i++) {
    const s = new School(tank, [i]),
      start = s.fish[0].x;
    assert(s.sprinkle(0.5));
    assert(!s.sprinkle(0.5));
    for (let k = 0; k < 20; k++) {
      s.step(0.85);
      const p = s.position(0);
      assert(
        Math.abs(p.x) < 2.43 &&
          p.y >= 0.72 &&
          p.y <= 2.64 &&
          Math.abs(p.z) < 0.99,
      );
      assert(Number.isFinite(s.heading[0] + s.fish[0].beat));
      if ([43, 44].includes(i % 48)) assert.equal(start, s.fish[0].x);
    }
  }
  const { Store } = load("src/bridge/storage.ts");
  const items = new Map([["seabreeze-v1", "immutable"]]);
  global.localStorage = {
    getItem: (k) => items.get(k) ?? null,
    setItem: (k, v) => items.set(k, v),
  };
  try {
    const store = new Store(),
      s = store.record.save;
    assert.equal(holdings(s)[0], 3);
    const p = {
      id: 144,
      score: 1000,
      species: 400,
      form: 200,
      skill: 150,
      colour: 250,
      zone: 0,
    };
    assert(!validCard({ ...p, score: 1001 }));
    assert(!validCard({ ...p, id: 192 }));
    s.pending = p;
    const a = new LedgerSession(store);
    assert.equal(keep(a.save, 0), 11);
    assert.throws(() => keep(a.save, 0));
    assert.equal(s.individuals.length, 10);
    a.commit();
    assert.equal(s.pending, undefined);
    assert.equal(s.exhibits[0].scores.at(-1), 1000);
    s.pending = p;
    assert.throws(() => keep(s, 0, 99));
    assert.equal(keep(s, 0, 1), 12);
    assert.equal(s.individuals[0].uid, 1);
    assert(!s.exhibits[0].uids.includes(1));
    s.brood = {
      started: Date.now(),
      parents: [0, 144],
      parentUids: [1, 11],
      children: [0, 73, 191].map((id) => ({ id, origin: "变异" })),
      elapsed: duration,
      shown: 0,
    };
    assert(validBrood(s.brood));
    assert.throws(() => collect(s));
    s.brood.shown = duration;
    assert.deepEqual(collect(s), [13, 14, 15]);
    assert.throws(() => collect(s));
    assert.deepEqual(s.individuals.at(-1).parentUids, [1, 11]);
    const reserve = structuredClone(s);
    reserve.pending = p;
    const tanks = structuredClone(reserve.exhibits);
    assert.equal(keep(reserve, -1), 16);
    assert.deepEqual(tanks, reserve.exhibits);
    const c = new LedgerSession(store);
    c.save.brood = {
      started: Date.now(),
      parents: [0, 144],
      parentUids: [1, 11],
      children: [1, 8, 81].map((id) => ({ id, origin: "遗传" })),
      elapsed: duration,
      shown: duration,
    };
    collect(c.save);
    items.set("seabreeze-3d-v1", "newer");
    c.save.coins = 0;
    assert.throws(() => c.commit());
    assert.equal(s.coins, 520);
    assert.equal(s.individuals.length, 15);
    assert.equal(items.get("seabreeze-3d-v1"), "newer");
    assert.equal(items.get("seabreeze-v1"), "immutable");
    console.log(
      "192 variants, feeding, swap, hatch, stale page and original save OK",
    );
  } finally {
    delete global.localStorage;
  }
};
