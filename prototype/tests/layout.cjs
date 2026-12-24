const assert = require("node:assert/strict");
module.exports = (load) => {
  const { Project, copy, candidate, estimate, rotate } = load(
    "src/building/project.ts",
  );
  const { layout } = load("src/simulation/map.ts");
  const { Store, decode } = load("src/bridge/storage.ts");
  const { Business } = load("src/simulation/business.ts");
  const { bounds, visits, shape } = load("src/tanks/geometry.ts");
  const { anchor, drop } = load("src/building/reef.ts");
  const { cells } = load("src/building/grid.ts");
  const data = new Map();
  global.localStorage = {
    getItem: (k) => data.get(k) ?? null,
    setItem: (k, v) => data.set(k, v),
  };
  const store = new Store(),
    base = store.record;
  const sim = new Business(base.save, base.shift, true);
  sim.advance(24, "x");
  const { tour } = load("src/building/presets.ts");
  for (const corridor of [true, false]) {
    const p = new Project(base);
    p.edit((plan) => tour(plan, corridor));
    const m = candidate(base, p.current);
    assert(estimate(base, p.current).cost <= 520);
    assert(m.floor.seats.every((a) => m.floor.route(m.floor.entrance, a.cell)));
  }
  const wallet = base.save.coins,
    stats = structuredClone(base.shift.daily);
  const original = JSON.stringify(base);
  const project = new Project(base);
  assert(!project.changed);
  for (let i = 0; i < 4; i++) {
    project.edit((d) => rotate(d.poses[0], base));
    const b = candidate(base, project.current),
      a = b.save.fleet.active[0],
      t = b.save.tanks[0];
    const r = bounds(t, a);
    assert.equal((r.right - r.left + 1) * (r.bottom - r.top + 1), 21);
    assert.equal(visits(t, a).length, 3);
    for (const stop of b.floor.stops)
      assert(b.floor.route(b.floor.entrance, stop.cell));
  }
  assert.equal(project.current.poses[0].row, 6);
  project.edit((d) => rotate(d.poses[0], base));
  assert.throws(() => project.edit((d) => (d.poses[1].col = 5)), /重叠/);
  assert.throws(
    () => project.edit((d) => d.room.items.push({ col: 12, row: 10, kind: 1 })),
    /入口/,
  );
  assert.throws(
    () =>
      project.edit((d) =>
        d.room.items.push({ col: 1, row: 0, kind: 3, turn: 1 }),
      ),
    /越界/,
  );
  project.edit((d) => {
    d.room.base = 1;
    d.room.items.push(
      { col: 13, row: 5, kind: 4, turn: 1 },
      { col: 10, row: 3, kind: 6 },
    );
    d.poses[0].decor.push({ kind: 4, x: 0.23, y: 0.63, size: 1.25 });
  });
  assert.deepEqual(
    cells(project.current.room.items[0]).map((c) => c.row),
    [6, 5, 4],
  );
  assert.throws(
    () => project.edit((d) => d.room.items.push({ col: 14, row: 5, kind: 1 })),
    /通道/,
  );
  assert.throws(
    () => project.edit((d) => d.room.items.push({ col: 13, row: 4, kind: 1 })),
    /重叠/,
  );
  const paste = copy(
    project.current.room,
    { col: 10, row: 3 },
    { col: 14, row: 6 },
  );
  project.edit((d) => paste(d.room, { col: 15, row: 3 }, project.last));
  assert.equal(project.current.room.items.length, 4);
  assert.equal(estimate(base, project.current).cost, 172);
  assert.equal(JSON.stringify(base), original);
  project.undo();
  assert.equal(estimate(base, project.current).cost, 101);
  project.redo();
  project.undo();
  project.edit((d) => (d.room.tiles[200] = 3));
  assert.equal(project.future.length, 0);
  assert.equal(estimate(base, project.current).cost, 176);
  const before = base.save.coins;
  project.saveSlot(store, 0);
  assert.equal(base.save.coins, before);
  assert(!base.save.rooms?.[0]?.items.length);
  project.commit(store);
  assert.throws(() => project.commit(store), /改变/);
  assert.equal(base.save.coins, wallet - 176);
  assert.deepEqual(base.shift.daily, stats);
  const reload = decode(data.get("seabreeze-3d-v1"));
  assert.deepEqual(reload.save.individuals, base.save.individuals);
  assert.equal(reload.save.fleet.active[0].turn, 1);
  const f = layout(reload.save, true);
  assert(
    f.seats.some((s) => s.cell === 14 + 29 * 5 && s.angle === Math.PI / 2),
  );
  assert(
    reload.shift.people.every((v) => !v.path.some((p) => f.blocked.has(p))),
  );
  sim.rebuild();
  assert(sim.rep.decor.points > 0);
  const reuse = new Project(base);
  reuse.edit((d) => (d.room.items = []));
  reuse.commit(store);
  const again = new Project(base);
  again.load(0);
  assert.equal(estimate(base, again.current).cost, 0);
  again.commit(store);
  assert.equal(base.save.coins, wallet - 176);
  const low = new Project(base);
  low.edit((d) => (d.room.base = 5));
  base.save.coins = 0;
  assert.throws(() => low.commit(store), /还差/);
  assert.equal(base.save.rooms[0].base, 1);
  base.save.coins = wallet;
  data.set("seabreeze-3d-v1", "other tab");
  assert.throws(() => low.commit(store), /其他页面/);
  assert.equal(base.save.coins, wallet);
  assert.equal(base.save.rooms[0].base, 1);
  const t = { col: 13, row: 14, level: 3 };
  for (const spec of ["standard", "long", "cylinder", "panorama"]) {
    for (let turn = 0; turn < 4; turn++) {
      const a = { spec, turn, level: 3 },
        b = shape(t, a, 0),
        bounds0 = bounds(t, a);
      for (const p of visits(t, a)) {
        assert(Number.isInteger(p.row) && Number.isInteger(p.col));
        assert(
          p.row < bounds0.top ||
            p.row > bounds0.bottom ||
            p.col < bounds0.left ||
            p.col > bounds0.right,
        );
      }
      const d = { size: 1.4, x: 0.5, y: 0.71 };
      drop(b, d, b.x + b.w, b.z + 2 * b.d);
      const point = anchor(b, d);
      if (spec === "cylinder")
        assert(Math.hypot(point.x - b.x, point.z - b.z) < b.w / 2);
      assert(
        Math.abs(point.x - b.x) < b.w / 2 && Math.abs(point.z - b.z) < b.d / 2,
      );
    }
  }
  console.log(
    "0.5: geometry, undo branch, regional copy, saved layouts, seating, route changes, fees, quota and reload passed",
  );
};
