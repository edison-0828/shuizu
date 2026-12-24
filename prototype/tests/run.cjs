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
