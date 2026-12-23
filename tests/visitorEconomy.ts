import { Hall } from "../src/hall";
import assert from "node:assert/strict";
function run(furnished: boolean, remove = false) {
  const room = {
    base: +furnished,
    tiles: {},
    items: furnished
      ? [
          { col: 14, row: 7, kind: 3 },
          { col: 5, row: 5, kind: 0 },
          { col: 7, row: 6, kind: 6 },
          { col: 23, row: 5, kind: 1 },
          { col: 21, row: 6, kind: 7 },
        ]
      : [],
  };
  const g: any = {
    time: 0,
    save: {
      coins: 0,
      rank: 1,
      stock: Array(24).fill(0),
      exhibits: [0, 1].map(() => ({ residents: [0] })),
      rooms: { 0: room },
    },
    exhibits: { groups: [[], []] },
    persist() {},
    note() {},
  };
  const h = new Hall(g),
    s = g.save,
    rests = new Set(),
    photos = new Set();
  assert(h.fits(h.local, room.items));
  if (furnished)
    assert(!h.fits(h.local, [...room.items, { col: 14, row: 8, kind: 0 }]));
  for (let i = 0; i < 120 * 120; i++) {
    g.time += 1 / 120;
    h.step(1 / 120);
    assert(h.guests.filter((v) => v.pause?.kind === "seat").length <= 1);
    for (const v of h.guests) {
      if (v.rested) rests.add(v.id);
      if (v.scenicPhoto) photos.add(v.id);
      if (remove && v.phase === "rest" && v.rested) {
        room.items = [];
        room.base = 0;
        h.rep.refreshDecor();
        h.repath();
        assert(h.guests.every((o) => !o.pause));
      }
    }
    assert.equal(rests.size, s.rests);
    assert.equal(photos.size, s.scenePhotos);
  }
  assert(!h.guests.some((v) => v.id === 0));
  assert.equal(s.coins, s.tickets * h.rep.base + s.decorIncome);
  if (!furnished) assert.equal(s.rests + s.scenePhotos + s.decorIncome, 0);
  else if (remove) {
    assert.equal(s.rests, 1);
    assert.equal(h.rep.decorExtra, 0);
  } else assert(s.rests > 4 && s.scenePhotos > 4);
  console.log({
    furnished,
    remove,
    tickets: s.tickets,
    coins: s.coins,
    extra: s.decorIncome,
    rests: s.rests,
    photos: s.scenePhotos,
  });
  return s.coins;
}
assert(run(false) < run(true));
run(true, true);
