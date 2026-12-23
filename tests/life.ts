import assert from "node:assert/strict";
import { entries, total, baseId, kinds, speciesCount } from "../src/catalog";
import { Fish, spawn } from "../src/shoal";
import { gaitFor } from "../src/swim";
import { upgradeCatalog } from "../src/life/migration";
import { grounds, pick } from "../src/fishing/grounds";
import { Feeding } from "../src/feeding";
import { additions, fixedShell, bottomDweller } from "../src/life/registry";
assert.equal(total, 48);
assert.equal(kinds.length, 192);
assert.equal(new Set(kinds).size, 192);
assert.equal(speciesCount(Array(192).fill(1)), 48);
assert.equal(new Set(additions.map((e) => e.rate)).size, 36);
for (const [z, pool] of grounds.entries()) {
  let sum = 0;
  for (const [i, w, p] of pool) {
    assert(w > 0 && p <= 400 && p > 0 && entries[i].zones.includes(z));
    const n = pool.reduce((v, a) => v + a[1], 0);
    assert.equal(pick(z, 1, () => (sum + w / 2) / n)[0], i);
    sum += w;
  }
}
for (let id = 0; id < 192; id++) {
  const k = baseId(id);
  assert(grounds.some((pool) => pool.some((row) => row[0] === k)));
  assert(gaitFor(id).rate > 0);
  const f = new Fish(id, 202, 231, 1);
  const start = f.beat;
  for (let i = 0; i < 1200; i++) f.update(1 / 120, [f], false, () => {});
  assert(
    f.beat > start &&
      isFinite(f.pitch) &&
      isFinite(f.finBeat) &&
      isFinite(f.trunk),
  );
  assert(f.x >= 26 && f.x <= 379 && f.y >= 135 && f.y <= 330);
  if (fixedShell(k)) assert.equal(f.x, 202);
  if (bottomDweller(k)) assert(f.y >= 290);
}
const shells = spawn([43, 44, 43, 44], false);
assert.equal(new Set(shells.map((f) => f.x)).size, 4);
const target = shells[0],
  feed = new Feeding();
feed.food.push({
  x: 28.35 + target.x * 0.86,
  y: 443,
  age: 9,
  speed: 25,
  vx: 0,
  seed: 0,
});
feed.step(1 / 120, 0, [target], 3);
assert.equal(feed.eaten, 1);
const save: any = {
  stock: Array(24).fill(0),
  best: Array(24).fill(null),
  heldScores: { 12: [690], 1: [550] },
  pending: { id: 19 },
  exhibits: [{ residents: [0, 12, 23], scores: [0, 660, 710] }],
  brood: { parents: [1, 13], children: [{ id: 13 }, { id: 1 }] },
};
save.stock[12] = 2;
save.stock[23] = 1;
save.best[23] = { id: 23, score: 710 };
upgradeCatalog(save);
assert.equal(save.stock[48], 2);
assert.equal(save.stock[12], 0);
assert.equal(save.stock[59], 1);
assert.equal(save.best[59].id, 59);
assert.deepEqual(save.heldScores[48], [690]);
assert.equal(save.pending.id, 55);
assert.deepEqual(save.exhibits[0].residents, [0, 48, 59]);
assert.deepEqual(save.brood.parents, [1, 49]);
assert.equal(save.brood.children[0].id, 49);
const before = JSON.stringify(save);
upgradeCatalog(save);
assert.equal(JSON.stringify(save), before);
console.log(
  "48 species, 192 variants, 3 catch pools, benthic feeding, save migration passed",
);
