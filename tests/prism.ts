import assert from "node:assert/strict";
import { total, morphOf, speciesCount } from "../src/catalog";
import { upgradeCatalog } from "../src/life/migration";
import { locations, register } from "../src/life/individuals";
import { Exhibits } from "../src/exhibits";
import { draw, discovered } from "../src/fishing/prize";
import { hatch } from "../src/hatchery/genetics";
const tally = [0, 0, 0, 0];
for (let i = 0; i < 10000; i++) {
  const values = [0, (i + 0.5) / 10000, 0.999];
  const p = draw({ zone: 0, penalty: 0 } as any, () => values.shift()!);
  tally[morphOf(p.id)]++;
  assert(
    p.score <= 1000 && p.score === p.colour + p.form + p.skill + p.species,
  );
}
assert.deepEqual(tally, [8800, 900, 240, 60]);
const save: any = {
  catalogSize: 48,
  stock: Array(96).fill(0),
  best: Array(96).fill(null),
  tanks: [{}, {}],
  exhibits: [
    { residents: [49], scores: [720], decor: [] },
    { residents: [], decor: [] },
  ],
  heldScores: { 49: [720] },
};
save.stock[49] = 2;
upgradeCatalog(save);
assert.equal(save.best.length, 192);
function open(s: any) {
  return new Exhibits({
    save: s,
    hall: { tanks: s.tanks, rep: { refresh() {} }, capacity: () => 6 },
    persist() {},
    ping() {},
    note() {
      throw Error("unexpected transfer failure");
    },
  } as any);
}
const ex = open(save);
assert.equal(save.individuals.length, 8);
const old = save.exhibits[0].uids[0];
ex.index = 1;
ex.transfer(49, true);
const same = ex.current.uids![0];
assert.notEqual(same, old);
assert(ex.receive(0, 177, 0, 975));
save.stock[177]++;
assert(!locations(save).has(old));
assert.equal(locations(save).get(same), 1);
const uid = save.exhibits[0].uids[0];
ex.index = 0;
ex.transfer(177, false);
ex.index = 1;
ex.transfer(177, true);
assert.equal(locations(save).get(uid), 1);
assert(!ex.receive(0, 177, 4, 975));
const loaded = JSON.parse(JSON.stringify(save));
upgradeCatalog(loaded);
open(loaded);
assert.deepEqual(loaded, JSON.parse(JSON.stringify(save)));
assert.equal(loaded.individuals.length, 9);
assert.equal(loaded.individuals[uid - 1].score, 975);
loaded.best[33 + total * 2] = { id: 129, score: 845 };
assert.equal(speciesCount(discovered(loaded)), 2);
for (const [roll, m] of [
  [0.1, 0],
  [0.9, 1],
  [0.98, 2],
  [0.999, 3],
]) {
  const rng = [0, roll];
  assert.equal(hatch([0, 1], () => rng.shift()!).id, m * total);
}
const child = register(loaded, 144, "繁育", { parents: [0, 96] });
assert.deepEqual(loaded.individuals[child - 1].parents, [0, 96]);
console.log(
  "Morph distribution, 96 migration, archive transfers, swaps, reload and offspring passed",
);
