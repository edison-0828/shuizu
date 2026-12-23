import assert from "node:assert/strict";
import { Returns, estimate, civilDay } from "../src/returns";
import { Journal } from "../src/goals";
import { Reputation } from "../src/appeal";
import { experience } from "../src/ranks";
import { offlineLimit } from "../src/economy";
const hour = 3600000;
let now = new Date(2026, 11, 31, 23, 0).getTime();
const clock = () => now;
const fresh = () =>
  ({
    rank: 1,
    hatched: 0,
    photos: 0,
    tickets: 0,
    coins: 36,
    stock: Array(24).fill(0),
    tanks: [{ level: 1 }, { level: 1 }],
    exhibits: [{ residents: [0, 1, 2] }, { residents: [0, 1, 2] }],
  }) as any;
function start(s = fresh()) {
  const rep = new Reputation(s);
  const journal = new Journal(
    s,
    () => {},
    rep.decor.points,
    () => new Date(now),
  );
  const a = new Returns(s, rep, journal, () => {}, clock);
  a.resume();
  return { s, rep, a, journal };
}
const { s, a, journal } = start();
assert.equal(a.data.latest, undefined);
assert.equal(a.sign()?.amount, 5);
assert.equal(a.sign(), undefined);
now += 2 * hour;
a.resume();
assert.equal(s.coins, 77);
assert.equal(s.tickets, 12);
assert.equal(experience(s), 24);
assert.equal(journal.data.daily.progress.sales, 6);
assert.equal(a.data.latest?.income, 36);
assert.equal(a.sign()?.streak, 2);
const copy = start(JSON.parse(JSON.stringify(s)));
assert.equal(copy.s.coins, 84);
assert(!copy.a.pending);
assert(!copy.a.sign());
const old = now;
now -= hour * 26;
copy.a.resume();
assert(!copy.a.sign());
assert.equal(copy.s.coins, 84);
now = old;
for (let day = 3; day <= 43; day++) {
  now += 24 * hour;
  copy.a.resume();
  assert.equal(copy.a.data.latest?.worked, offlineLimit);
  assert.equal(copy.a.data.latest?.tickets, 48);
  assert.equal(copy.journal.data.daily.progress.sales, 0);
  const p = copy.a.sign(() => 0.999)!;
  assert.equal(p.streak, day);
  assert.equal(p.bonus, day % 7 === 3 ? 8 : day % 7 === 0 ? 16 : 0);
  assert(!copy.a.sign());
}
assert.equal(new Set(copy.a.data.badges).size, 6);
now += 48 * hour;
copy.a.tick(1);
assert.equal(copy.a.streak, 0);
assert.equal(copy.a.sign()?.streak, 1);
const tiny = start();
for (let n = 0; n < 10; n++) {
  now += 60000;
  tiny.a.resume();
}
assert.equal(tiny.s.tickets, 1);
const late = fresh();
late.rank = 25;
late.tanks.push({ level: 3, wing: 1 });
late.exhibits.push({ residents: [12] });
late.press = 15;
late.decorBuzz = 3;
const big = start(late);
const rate = estimate(late, big.rep);
assert.equal(rate.halls, 5);
now += hour * 8;
big.a.resume();
assert.equal(late.press + late.decorBuzz, 0);
assert.equal(late.coins - 36, late.tickets * rate.price);
assert(late.tickets > 48);
assert.equal(big.a.sign()?.amount, 70);
assert.equal(
  civilDay(new Date(2028, 2, 1).getTime()) -
    civilDay(new Date(2028, 1, 28).getTime()),
  2,
);
console.log(
  "Offline revenue, carry, midnight split, reload, rollback, 43 check-ins and multi-wing payout passed",
);
