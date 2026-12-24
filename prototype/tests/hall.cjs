// Standalone smoke test. Always use a temporary Chromium profile.
const { chromium } = require(process.env.PLAYWRIGHT_PATH || "playwright");
const assert = require("node:assert/strict");
const { pathToFileURL } = require("node:url");
const path = require("node:path");
const fs = require("node:fs");
(async () => {
  const browser = await chromium.launch({
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const page = await browser.newPage({
      viewport: { width: 844, height: 390 },
      hasTouch: true,
    });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    const root = pathToFileURL(
      path.resolve(__dirname, "../../index.html"),
    ).href;
    const hall = pathToFileURL(path.resolve(__dirname, "../index.html")).href;
    const read = () =>
      page.evaluate(() => localStorage.getItem("seabreeze-v1"));
    await page.goto(root);
    await page.waitForFunction(() => !!localStorage.getItem("seabreeze-v1"));
    await page.goto(root + "?readonly#export-3d");
    const raw = await read();
    const [download] = await Promise.all([
      page.waitForEvent("download"),
      page.getByRole("button").click(),
    ]);
    assert.equal(fs.readFileSync(await download.path(), "utf8"), raw);
    await page.addInitScript(() => (window.requestAnimationFrame = () => 0));
    await page.goto(hall);
    const step = (ms = 0) =>
      page.evaluate((ms) => {
        advanceTime(ms);
        return JSON.parse(render_game_to_text());
      }, ms);
    const click = (label) =>
      page.evaluate((label) => {
        const b = [...document.querySelectorAll("button")].find(
          (el) => el.innerText === label,
        );
        if (!b) throw Error(document.body.innerText);
        b.click();
      }, label);
    const change = (label) =>
      Promise.all([page.waitForEvent("load"), click(label)]);
    const snap = async (name) => {
      if (process.env.SHOTS) {
        await page.waitForTimeout(160);
        await page.screenshot({
          path: path.join(process.env.SHOTS, name + ".png"),
        });
      }
    };
    await click("馆藏");
    await click("读取原版副本");
    await change("确认载入");
    const a = await step(25000);
    assert(!a.sample);
    assert.equal(a.coins, JSON.parse(raw).coins + a.daily.revenue);
    await snap("original");
    const [x, y] = a.tanks[1];
    await page.touchscreen.tap(422 * (x + 1), 195 * (1 - y));
    assert.equal((await step(1000)).selected, 0);
    await snap("original-tank");
    await click("返回展厅");
    await step(1000);
    await click("营业日报");
    const c = await step(1000);
    await page.reload();
    assert.equal((await step()).coins, c.coins);
    const sample = {
      catalogSize: 48,
      wide: true,
      rank: 5,
      coins: 555,
      stock: Array(192).fill(0),
      tanks: [
        { col: 8, row: 4, level: 3 },
        { col: 20, row: 8, level: 2 },
        { col: 9, row: 4, level: 1, wing: 1 },
      ],
      exhibits: [
        {
          residents: [144, 100, 34, 43, 89],
          scores: [998, 915, 700, 98, 279],
          decor: [{ kind: 1, x: 0.3, y: 0.73, size: 1.4 }],
        },
        { residents: [1, 33, 24] },
        { residents: [] },
      ],
      rooms: {
        0: {
          base: 3,
          tiles: {},
          items: [
            { col: 9, row: 9, kind: 3 },
            { col: 13, row: 7, kind: 7 },
          ],
        },
      },
    };
    await click("馆藏");
    await page
      .locator("#file")
      .setInputFiles({
        name: "fixture.json",
        mimeType: "application/json",
        buffer: Buffer.from(JSON.stringify(sample)),
      });
    await page.waitForFunction(
      () => document.body.innerText.includes("确认载入"),
      null,
      { polling: 100 },
    );
    await change("确认载入");
    const m = await step(38200);
    assert(m.coins > 555);
    await snap("gallery");
    await click("馆藏");
    await click("T1 · 5 只");
    await step(1200);
    await snap("variants");
    await page.evaluate(() => document.querySelector(".resident").click());
    assert.equal(
      await page.locator(".resident").first().getAttribute("aria-pressed"),
      "true",
    );
    const beforeSwitch = await step();
    assert.equal(beforeSwitch.coins, 555 + beforeSwitch.daily.revenue);
    await click("全部展缸");
    await change("珊瑚花园");
    assert.equal((await step()).coins, beforeSwitch.coins);
    await click("馆藏");
    await click("T3 · 0 只");
    await step(1200);
    assert(
      await page.evaluate(() =>
        document.body.innerText.includes("暂时没有居民"),
      ),
    );
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(150);
    await step(1000);
    await snap("empty");
    assert.equal(await read(), raw);
    assert.deepEqual(errors, []);
    console.log(
      "PASS: read-only export, import, payment, reload, UID panel, mixed morphs, empty wing, portrait, original bytes",
    );
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
