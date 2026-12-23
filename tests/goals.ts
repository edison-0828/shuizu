import assert from "node:assert/strict";
import { Journal } from "../src/goals";
import { Landing } from "../src/fishing/landing";
import { Nursery, duration } from "../src/breeding";
import { total } from "../src/catalog";
import { startingCoins, upgradeCost } from "../src/economy";
let now = new Date(2026, 11, 31, 23, 59, 59);
let saved = "";
const g: any = {
  save: {
    rank: 1,
    coins: startingCoins,
    individuals: [
      { uid: 1, kind: 0 },
      { uid: 2, kind: 1 },
    ],
    stock: Array(4 * total).fill(0),
    hatched: 0,
    tickets: 0,
    exhibits: [{ residents: [0, 0] }],
  },
  exhibits: { reserve: () => 0 },
  ping() {},
  note() {},
  persist() {
    saved = JSON.stringify(g.save);
  },
  goFishing() {},
  fishing: { duel: { change() {} } },
};
const init = () =>
  (g.journal = new Journal(
    g.save,
    () => g.persist(),
    0,
    () => now,
  ));
const j = init();
const landing = new Landing(g);
function land(id: number) {
  landing.start({
    id,
    score: 555,
    colour: 65,
    form: 140,
    skill: 150,
    species: 200,
  });
}
function release() {
  landing.age = 5;
  landing.down(66, 635, () => {});
  landing.down(290, 622, () => {});
  assert.equal(g.save.pending, undefined);
}
land(1);
landing.resume();
assert.equal(j.data.caught, 1);
release();
land(1 + total);
release();
assert.equal(j.report.rows[1].count, 1);
land(2);
release();
const nursery = new Nursery(g);
nursery.open = true;
nursery.start();
for (let i = 0; i < duration; i++) nursery.advance(1);
nursery.collect();
nursery.collect();
assert.equal(j.report.rows[2].count, 3);
for (let i = 0; i < 25; i++) {
  g.save.tickets++;
  j.record("sales");
}
assert(!j.report.chest.earned);
assert.equal(j.claim("chest"), 0);
for (let i = 0; i < 3; i++) j.record("decor");
j.beauty(36);
j.beauty(2);
assert.equal(j.report.done, 5);
assert.equal(j.available, 6 + 4);
g.save.rank = 10;
assert.equal(j.claim("book"), 7);
assert.equal(j.claim("book"), 0);
assert.equal(j.claim(), 38);
assert.equal(j.claim(), 0);
assert.equal(g.save.coins, startingCoins + 45);
assert(45 < upgradeCost(1));
j.medals = true;
assert.equal(j.claim("decor-35"), 8);
assert.equal(j.claim(), 24);
g.save = JSON.parse(saved);
const copy = init();
assert.equal(copy.available, 0);
now = new Date(2027, 0, 1, 0, 0, 0);
copy.tick(1);
assert.equal(copy.report.day, 20270101);
assert.equal(copy.report.done, 0);
assert.equal(
  copy.report.daily.reduce((n, a) => n + a.amount, 0),
  180,
);
assert.equal(copy.report.medals.filter((a) => a.claimed).length, 4);
assert.equal(copy.claim(), 0);
for (let i = 0; i < 3; i++) copy.record("decor");
assert.equal(copy.claim(), 24);
now = new Date(2026, 11, 31);
copy.tick(2);
assert.equal(copy.report.day, 20270101);
assert.equal(copy.claim(), 0);
delete g.save.journal;
g.save.tickets = 6500;
const legacy = init();
assert.equal(legacy.data.caught, 3);
assert.equal(legacy.report.rows[4].medals.filter((a) => a.earned).length, 4);
assert.equal(legacy.report.done, 0);
console.log(
  "Journal: catch/resume/release, variety, nursery, daily chest, achievements, rewards, midnight, reload and migration passed",
);
