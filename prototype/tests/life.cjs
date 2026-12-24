const { chromium } = require(process.env.PLAYWRIGHT_PATH || "playwright"),
  path = require("path"),
  { pathToFileURL } = require("url"),
  assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch({ args: ["--enable-unsafe-swiftshader"] });
  try {
    const p = await b.newPage({
      viewport: { width: 1280, height: 720 },
      hasTouch: true,
    });
    const errors = [];
    p.on("pageerror", (e) => {
      errors.push(e.message);
      console.error(e.message);
    });
    p.on("console", (m) => {
      if (m.type() === "error") {
        console.log(m.text().slice(0, 300));
        errors.push(m.text());
      }
    });
    await p.addInitScript(() => (window.requestAnimationFrame = () => 0));
    await p.goto(pathToFileURL(path.resolve(__dirname, "../index.html")).href);
    await p.evaluate(() =>
      localStorage.setItem("seabreeze-v1", "original-test"),
    );
    const step = (ms = 0) =>
      p.evaluate((ms) => {
        advanceTime(ms);
        return JSON.parse(render_game_to_text());
      }, ms);
    const save = () =>
      p.evaluate(
        () => JSON.parse(localStorage.getItem("seabreeze-3d-v1")).save,
      );
    const snap = async (n) => {
      await p.waitForTimeout(100);
      if (process.env.SHOTS)
        await p.screenshot({
          path: path.join(process.env.SHOTS, n + "06.png"),
        });
    };
    const open = async (id) => {
      await p.evaluate((id) => document.getElementById(id).click(), id);
      await p.waitForFunction(
        () => !document.querySelector("main").classList.contains("boarding"),
        null,
        { polling: 60 },
      );
      const s = await step(100);
      if (!s.life)
        throw Error(
          "Open " + id + " " + (await p.locator("#notice").innerText()),
        );
      return s.life;
    };
    const tap = async (x, y, n = 0) => {
      await p.mouse.click(x, y);
      return (await step(n)).life;
    };
    const esc = async () => {
      await p.keyboard.press("Escape");
      await step(0);
    };
    await step(0);
    await snap("lobby");
    await open("fish");
    await snap("sea0");
    for (const z of [1, 2, 0]) {
      await tap(90, 640);
      await snap("zones");
      const d = await tap(260 + 380 * z, 310, 700);
      assert.equal(d.fishing.phase, "ready");
      await snap("sea" + z);
    }
    await tap(252, 646);
    await snap("gear");
    await tap(1018, 531);
    assert.equal((await save()).coins, 490);
    assert.equal((await save()).kit.levels[0][0], 2);
    await esc();
    async function land() {
      let d = await tap(1030, 655, 510);
      assert.equal(d.fishing.phase, "cast");
      await snap("cast");
      d = (await step(1200)).life;
      assert.equal(d.fishing.phase, "wait");
      for (let i = 0; i < 15 && d.fishing.phase !== "bite"; i++) {
        d = (await step(390)).life;
      }
      assert.equal(d.fishing.phase, "bite");
      await snap("bite");
      await p.mouse.down();
      let held = true;
      for (let i = 0; i < 80; i++) {
        d = (await step(160)).life;
        if (i === 4) await snap("fight");
        if (d.fishing.phase === "landed") break;
        assert.equal(d.fishing.phase, "fight");
        if (held && d.fishing.tension > 0.76) {
          await p.mouse.up();
          held = false;
        } else if (!held && d.fishing.tension < 0.46) {
          await p.mouse.down();
          held = true;
        }
      }
      await p.mouse.up();
      assert.equal(d.fishing.phase, "landed");
      assert.equal(d.card.id, undefined);
      const result = await save();
      console.log("Landed", result.pending);
      assert(result.pending.score <= 1000 && result.pending.score > 0);
      assert.deepEqual(result.pending, result.best[result.pending.id]);
      return result.pending;
    }
    const first = await land();
    await p.reload();
    await open("fish");
    let d = (await step(4000)).life;
    assert.equal(d.card.score, first.score);
    assert.equal(d.card.id, first.id);
    await snap("card");
    await tap(701, 625);
    await snap("transfer");
    await p.evaluate(() =>
      document.querySelector(".destinations button").click(),
    );
    let s = await step(900);
    assert.equal(s.selected, 0);
    assert.equal((await save()).individuals.length, 11);
    assert.equal((await save()).pending, undefined);
    await snap("arrival");
    await esc();
    await open("book");
    await snap("book");
    await tap(708, 148);
    await tap(712, 287);
    await snap("shelf");
    await tap(905, 617);
    await snap("archive");
    await esc();
    await esc();
    await open("breed");
    await snap("pair");
    await tap(314, 620);
    await step(11300);
    await snap("eggs");
    const eggs = (await save()).brood;
    assert.equal(eggs.children.length, 3);
    await p.reload();
    await open("breed");
    assert.deepEqual((await save()).brood.children, eggs.children);
    await step(11800);
    await snap("hatch");
    await step(18500);
    await snap("young");
    d = (await step(68500)).life;
    assert(d.brood.ready);
    await snap("adult");
    await tap(990, 633);
    const r = await save();
    assert.equal(r.individuals.length, 14);
    assert.equal(r.hatched, 3);
    assert.equal(r.brood, undefined);
    assert.deepEqual(
      r.individuals.slice(-3).map((q) => q.kind),
      eggs.children.map((q) => q.id),
    );
    await esc();
    // Restore a perfect pending card into the now-full starter tank, then release a second catch.
    async function restore(id) {
      await p.evaluate((id) => {
        const key = "seabreeze-3d-v1",
          data = JSON.parse(localStorage.getItem(key));
        data.save.pending = {
          id,
          score: 1000,
          species: 400,
          form: 200,
          skill: 150,
          colour: 250,
          zone: 0,
        };
        localStorage.setItem(key, JSON.stringify(data));
      }, id);
      await p.reload();
      await open("fish");
      await step(4100);
    }
    await restore(144);
    await snap("rare");
    await tap(701, 625);
    const pick = () =>
      p.evaluate(() => document.querySelector(".destinations button").click());
    await pick();
    assert.equal((await step()).life.card.screen, "swap");
    await snap("swap");
    await pick();
    await step(1300);
    const swapped = await save();
    assert.equal(swapped.individuals.length, 15);
    assert.equal(swapped.exhibits[0].uids[0], 15);
    assert.equal(swapped.exhibits[0].scores[0], 1000);
    assert.equal(swapped.individuals[0].uid, 1);
    await esc();
    await restore(145);
    assert.equal((await tap(521, 625)).card.screen, "confirm");
    await tap(701, 625);
    assert.equal((await save()).pending, undefined);
    assert.equal((await save()).best[145].score, 1000);
    assert.equal((await save()).individuals.length, 15);
    await esc();
    await p.setViewportSize({ width: 844, height: 390 });
    await step(1000);
    await snap("mobile");
    await open("fish");
    await snap("mobileSea");
    await p.setViewportSize({ width: 390, height: 844 });
    await step(100);
    await p.touchscreen.tap(38, 720);
    assert.equal((await step(230)).life.fishing.phase, "cast");
    await esc();
    await p.setViewportSize({ width: 1600, height: 640 });
    await open("book");
    await snap("ultra");
    await esc();
    assert.equal(
      await p.evaluate(() => localStorage.getItem("seabreeze-v1")),
      "original-test",
    );
    assert.deepEqual(errors, []);
    console.log(
      "Landing, reload, album, breeding, growth, reserve and protection OK",
    );
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
