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
        console.log(m.text().slice(0, 400));
        errors.push(m.text());
      }
    });
    await p.goto(
      pathToFileURL(path.resolve(__dirname, "../index.html")).href + "?capture",
    );
    const step = (ms = 0) =>
      p.evaluate((ms) => {
        advanceTime(ms);
        return JSON.parse(render_game_to_text());
      }, ms);
    const snap = async (n) => {
      if (process.env.SHOTS)
        await p.screenshot({
          path: path.join(process.env.SHOTS, n + "06.png"),
        });
    };
    const touch = async ([x, y]) => {
      const { width: w, height: h } = p.viewportSize();
      if (w > h) await p.touchscreen.tap(((x + 1) * w) / 2, ((1 - y) * h) / 2);
      else await p.touchscreen.tap(((y + 1) * w) / 2, ((x + 1) * h) / 2);
    };
    for (const i of [1, 0, 2]) {
      if (i === 0) await p.setViewportSize({ width: 844, height: 390 });
      if (i === 2) await p.setViewportSize({ width: 390, height: 844 });
      const hall = await step(1700);
      await touch(hall.tanks[i]);
      await step(1200);
      await p.getByText("互动投喂", { exact: true }).tap({ timeout: 3000 });
      const s = await step(1500);
      assert.equal(s.feed.index, i - 1);
      await touch(s.feed.water);
      const f = (await step(850)).feed;
      console.log(i, JSON.stringify(f));
      assert(f.pellets > 0);
      await snap(["whale", "feed", "round"][i]);
      const r = (await step(8500)).feed;
      console.log(i, JSON.stringify(r));
      assert(r.eaten > 0);
      await p.getByText("‹ 返回展馆", { exact: true }).tap({ timeout: 3000 });
      assert.equal((await step(1200)).feed, null);
    }
    assert.deepEqual(errors, []);
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
