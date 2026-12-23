import assert from "node:assert/strict";
import { Nursery, duration } from "../src/breeding";
import { colourChances, hatch } from "../src/hatchery/genetics";
import { baseId, morphOf, total, kinds } from "../src/catalog";
import { register } from "../src/life/individuals";

const results = new Set<number>();
for (let i = 0; i < 2000; i++)
  for (const roll of [0.1, 0.89, 0.98, 0.999]) {
    const r = [i / 2000, roll];
    results.add(hatch([0, 0], () => r.shift()!).id);
  }
assert.equal(results.size, kinds.length);
for (let a = 0; a < 4; a++)
  for (let b = 0; b < 4; b++) {
    const chances = colourChances([a * total, b * total + 1]);
    assert.equal(
      chances.reduce((s, n) => s + n),
      1000,
    );
    assert(chances.every((n) => n > 0));
  }
let grants = 0;
const g: any = {
  save: { stock: kinds.map(() => 0) },
  until: 0,
  ping() {},
  note() {},
  persist() {},
  exhibits: {},
  journal: {
    record(event: string, ids: number[]) {
      assert.equal(event, "breed");
      grants += ids.length;
    },
  },
};
for (const k of [0, 0, 177, 37, 43, 1, 2, 3]) register(g.save, k, "钓获");
const n = new Nursery(g);
n.ids = [1, 1];
n.start();
assert(!n.brood);
n.ids = [1, 2];
assert(n.valid);
n.pick(3);
n.pick(4);
assert.deepEqual(n.pair, [177, 37]);
n.start();
const initial = JSON.stringify(n.brood!.children);
n.start();
n.pick(2);
assert.deepEqual(n.brood!.parentUids, [3, 4]);
n.advance(duration);
assert.equal(n.time, 20);
assert.deepEqual(n.report.children, [null, null, null]);
n.collect();
assert.equal(grants, 0);
n.open = true;
n.advance(2);
assert.equal(n.report.children?.filter((k) => k !== null).length, 1);
n.close();
g.save = JSON.parse(JSON.stringify(g.save));
const reloaded = new Nursery(g);
assert.equal(reloaded.time, 22);
assert.equal(JSON.stringify(reloaded.brood!.children), initial);
reloaded.open = true;
reloaded.advance(11);
assert(reloaded.ready);
reloaded.down(520, 642);
reloaded.collect();
assert.equal(grants, 0);
reloaded.advance(45);
assert(reloaded.ready);
reloaded.collect();
reloaded.collect();
assert.equal(grants, 3);
assert.equal(g.save.hatched, 3);
assert.equal(g.save.individuals.length, 11);
for (const item of g.save.individuals.slice(8)) {
  assert.deepEqual(item.parentUids, [3, 4]);
  assert.deepEqual(item.parents, [177, 37]);
  assert(baseId(item.kind) < total && morphOf(item.kind) < 4);
}
const old = JSON.parse(initial);
g.save.brood = {
  children: old,
  parents: [1, 1],
  elapsed: duration,
  started: Date.now() - 100000,
};
const legacy = new Nursery(g);
legacy.open = true;
legacy.down(850, 630);
assert(legacy.ready);
legacy.collect();
assert.equal(grants, 6);
assert.deepEqual(
  g.save.individuals.slice(-3).map((a: any) => a.kind),
  old.map((a: any) => a.id),
);
console.log(
  "Hatchery: 192 outcomes, mixed and duplicate species, offline pause, replay, legacy and one-time award passed",
);
