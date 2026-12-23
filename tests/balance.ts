import assert from "node:assert/strict";
import { Hall } from "../src/hall";
import { Growth } from "../src/growth";
import { Designer } from "../src/interior";
import { wingCount, threshold, experience } from "../src/ranks";
import {
  expansionCost,
  gearCost,
  upgradeCost,
  buildCost,
  decorBenefits,
} from "../src/economy";
function game(rank = 1) {
  const g: any = {
    time: 0,
    save: {
      wide: true,
      coins: 0,
      rank,
      stock: Array(24).fill(0),
      hatched: 0,
      exhibits: [{ residents: [0, 1, 2] }, { residents: [0, 1, 2] }],
    },
    exhibits: { groups: [[], []], sync() {} },
    persist() {},
    note() {},
    ping() {},
  };
  g.hall = new Hall(g);
  g.halls = [g.hall];
  g.growth = new Growth(g);
  return g;
}
function minute(rank: number, active: boolean) {
  const g = game(rank),
    s = g.save;
  if (active) {
    s.exhibits.forEach((e: any, i: number) => {
      s.tanks[i].level = rank >= 15 ? 3 : 2;
      e.residents = Array.from(
        { length: rank >= 10 ? 6 : 4 },
        (_, j) => (i + j) % 8,
      );
    });
    g.hall.rep.refresh();
  }
  const xp = experience(s);
  for (let i = 0; i < 60 * 30; i++) {
    g.time += 1 / 30;
    for (const h of g.halls) h.step(1 / 30);
  }
  assert.equal(g.halls.length, wingCount(rank));
  const next = [3, 5, 10, 15, 20, 25, 30].find((n) => n > rank)!;
  console.log({
    rank,
    active,
    price: g.hall.price,
    perMin: s.coins,
    tickets: s.tickets,
    minutesToFund: +(expansionCost(next) / s.coins).toFixed(1),
    minutesForXp: +(
      (threshold(next) - threshold(rank)) /
      (experience(s) - xp)
    ).toFixed(1),
  });
  return s.coins;
}
for (const rank of [1, 3, 5, 10, 15, 20, 25])
  assert(minute(rank, false) < minute(rank, true));
const g = game(),
  s = g.save,
  d = new Designer(g);
d.enter();
d.action("fill");
assert.equal(d.room.base, 0);
s.coins = 36;
d.action("fill");
assert.equal(s.coins, 6);
d.action("undo");
assert.equal(s.coins, 36);
d.category = 1;
d.choice = 0;
const plant = () => {
  d.down(176, 352, 1);
  d.finish();
};
plant();
assert.equal(s.coins, 24);
d.action("remove");
plant();
assert.equal(s.coins, 24);
d.close();
s.tickets = 500;
g.growth.promote();
assert.equal(s.rank, 2);
g.growth.close();
g.growth.promote();
assert.equal(s.rank, 2);
s.coins = 90;
g.growth.promote();
assert.equal(s.rank, 3);
assert.equal(s.coins, 0);
assert.equal(decorBenefits(600).fee, 4);
assert.equal(decorBenefits(56).fee, 0);
assert.equal(gearCost(4), 3200);
assert.equal(upgradeCost(1), 60);
assert(buildCost(4, 0) > buildCost(2, 0));
const starter = game();
starter.save.coins = 60;
starter.hall.selected = 0;
assert.equal(starter.hall.price, 3);
starter.hall.upgrade();
assert.equal(starter.hall.price, 4);
assert.equal(starter.save.coins, 0);
starter.hall.upgrade();
assert.equal(starter.hall.active.level, 2);
const late = game(25);
const preserved = late.growth.xp;
late.hall = new Hall(late);
late.halls = [late.hall];
late.growth = new Growth(late);
assert.equal(late.growth.xp, preserved);
late.save.tickets = 50000;
late.save.coins = 42000;
for (let r = 26; r <= 30; r++) {
  late.growth.promote();
  late.growth.close();
  assert.equal(late.save.rank, r);
}
assert.equal(late.halls.length, 6);
assert.equal(late.growth.due, false);
assert.equal(late.save.coins, 590);
