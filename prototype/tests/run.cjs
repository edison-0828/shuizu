const assert = require("node:assert/strict"),
  esbuild = require("esbuild");
function load(entry) {
  const code = esbuild.buildSync({
    entryPoints: [entry],
    bundle: true,
    write: false,
    platform: "node",
  }).outputFiles[0].text;
  const mod = { exports: {} };
  new Function("module", "require", code)(mod, require);
  return mod.exports;
}
const { convert } = load("src/bridge/convert.ts");
const raw = {
  rank: 5,
  wide: true,
  catalogSize: 48,
  coins: 70,
  stock: Array(192).fill(0),
  tanks: [
    { col: 7, row: 5, level: 1 },
    { col: 7, row: 5, level: 1, wing: 1 },
  ],
  exhibits: [
    {
      residents: [0, 48, 96, 144, 144],
      scores: [0, 0, 0, 800, 990],
      decor: [],
    },
    { residents: [], decor: [] },
  ],
  brood: { parents: [0, 1] },
  pending: { id: 99 },
};
const read = (o = {}) => convert(JSON.stringify({ ...raw, ...o }));
for (const s of ["", "null", "{", "{}"]) assert.throws(() => convert(s));
for (const o of [
  { version: 9 },
  { catalogSize: 50 },
  { tanks: [raw.tanks[0], raw.tanks[0]] },
  { exhibits: [{ residents: [1, 1], uids: [1, 1] }, raw.exhibits[1]] },
])
  assert.throws(() => read(o));
const a = read(),
  b = convert(JSON.stringify(a.save));
assert.deepEqual(a.save, b.save);
assert.deepEqual(b.save.brood, raw.brood);
assert.deepEqual(b.save.pending, raw.pending);
assert.deepEqual(b.save.exhibits[0].residents, raw.exhibits[0].residents);
assert.equal(new Set(a.save.exhibits[0].uids).size, 5);
assert.deepEqual(b.save.exhibits[0].scores, [0, 0, 0, 800, 990]);
assert.equal(b.save.exhibits[1].residents.length, 0);
assert(
  read({
    exhibits: [{ residents: [0, 0, 0, 0, 0, 0] }, raw.exhibits[1]],
  }).notes.some((n) => n.includes("超容")),
);
assert.throws(() =>
  read({ exhibits: [{ residents: [1], scores: [2, 3] }, raw.exhibits[1]] }),
);
console.log("A1 OK");

const { Business, opening, waiting } = load("src/simulation/business.ts");
const { layout } = load("src/simulation/map.ts");
const go = (hz) => {
  const s = read().save,
    sim = new Business(s, opening());
  let phases = new Set();
  for (let i = 0; i < hz * 120; i++) {
    sim.advance(1 / hz, "2026-12-23");
    const slots = new Set();
    for (const p of sim.state.people) {
      phases.add(p.phase);
      if (p.target) {
        assert(!slots.has(p.target.cell));
        slots.add(p.target.cell);
      }
      assert(!sim.floor.blocked.has(p.cell));
    }
  }
  console.log(hz, sim.state.daily, phases);
  assert.deepEqual(
    phases,
    new Set([
      "pay",
      "queue",
      "enter",
      "walk",
      "watch",
      "photo",
      "rest",
      "leave",
      "out",
    ]),
  );
  const d = sim.state.daily;
  assert.equal(s.coins, raw.coins + d.revenue);
  assert.equal(d.revenue, d.base + d.premium + d.decor);
  assert(d.departed > 0 && d.rests > 0 && d.photos > 0);
  return sim.state.daily;
};
assert.deepEqual(go(30), go(60));
const wall = Array.from({ length: 29 }, (_, col) => ({ col, row: 2, kind: 0 }));
assert.throws(
  () => layout({ ...a.save, rooms: { 0: { items: wall } } }, false),
  /通道/,
);

const { Store, decode, preview } = load("src/bridge/storage.ts");
const memory = new Map([["seabreeze-v1", JSON.stringify(raw)]]);
let full = false;
global.localStorage = {
  getItem(k) {
    return memory.get(k) ?? null;
  },
  setItem(k, v) {
    assert.notEqual(k, "seabreeze-v1");
    if (full) throw Error("Quota exceeded");
    memory.set(k, v);
  },
};
const db = new Store();
assert(db.write());
const imported = preview(memory.get("seabreeze-v1")).record;
assert(db.write(imported));
assert(db.backup().sample);
const game = new Business(imported.save, imported.shift);
game.advance(1, "today");
assert(db.write());
assert.equal(new Store().record.shift.daily.sold, 0);
game.advance(1, "today");
assert(db.write());
const loaded = new Store();
const resumed = new Business(loaded.record.save, loaded.record.shift);
resumed.advance(0.3, "today");
assert.deepEqual(resumed.state.daily, game.state.daily);
assert.equal(resumed.save.coins, game.save.coins);
assert(loaded.switchWing(1));
assert.equal(new Store().record.save.wing, 1);
assert(!db.write());
assert(loaded.switchWing(0));
const current = memory.get("seabreeze-3d-v1");
full = true;
assert(!loaded.write(imported));
assert.equal(memory.get("seabreeze-3d-v1"), current);
assert.equal(memory.get("seabreeze-v1"), JSON.stringify(raw));
assert.throws(() => decode("{}"));
console.log(
  "Storage, save protection, stale tabs, switch wing, duplicate sale and quota recovery OK",
);

assert.deepEqual(b.save.fleet.stock, []);
assert.equal(b.save.fleet.revision, 0);
assert.equal(b.save.coins, 70);
assert.throws(() => read({ fleet: { version: 2 } }));

require("./growth.cjs")(load);

require("./layout.cjs")(load);

require("./collection.cjs")(load);
