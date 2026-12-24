const assert = require("node:assert/strict"),
  { chromium } = require(process.env.PLAYWRIGHT_PATH || "playwright");
const path = require("node:path"),
  { pathToFileURL } = require("node:url");
(async () => {
  const browser = await chromium.launch({
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const p = await browser.newPage({
      viewport: { width: 1280, height: 720 },
      hasTouch: true,
    });
    const errors = [];
    p.on("pageerror", (e) => {
      console.error(e.message);
      errors.push(e.message);
    });
    p.on("console", (m) => {
      if (m.type() === "error") {
        errors.push(m.text());
        console.log(m.text());
      }
    });
    await p.addInitScript(() => (window.requestAnimationFrame = () => 0));
    await p.goto(pathToFileURL(path.resolve(__dirname, "../index.html")).href);
    const step = (ms = 0) =>
      p.evaluate((ms) => {
        advanceTime(ms);
        return JSON.parse(render_game_to_text());
      }, ms);
    const snap = async (name) => {
      await p.waitForTimeout(150);
      if (process.env.SHOTS)
        await p.screenshot({
          path: path.join(process.env.SHOTS, name + ".png"),
        });
    };
    const click = async (text) =>
      p.evaluate((text) => {
        const el = [...document.querySelectorAll("button")].find(
          (e) =>
            e.innerText.replaceAll("\n", "").trim().startsWith(text) &&
            !e.disabled &&
            e.offsetWidth,
        );
        if (!el)
          throw Error(text + " " + document.querySelector("main").innerText);
        el.click();
      }, text);
    await step(7100);
    await p.reload();
    await p.evaluate(() => {
      const k = "seabreeze-3d-v1",
        d = JSON.parse(localStorage.getItem(k));
      d.save.coins = 30000;
      localStorage.setItem(k, JSON.stringify(d));
    });
    await p.reload();
    const a = await step();
    assert(a.sample);
    assert.equal(a.coins, 30000);
    await p.touchscreen.tap(
      (a.tanks[1][0] + 1) * 640,
      (1 - a.tanks[1][1]) * 360,
    );
    await step(1200);
    await snap("tier1");
    await click("五级预览");
    await click("Lv.5");
    await step(900);
    await snap("showcase04");
    assert.equal((await step()).fleet.active[0].level, 1);
    await click("返回展缸");
    await step(800);
    for (let lv = 2; lv <= 5; lv++) {
      await click("升级 ·");
      await step(800);
      if (lv === 2) await snap("preview04");
      await click("确认升级");
      const b = await step(950);
      assert.equal(b.fleet.active[0].level, lv);
      if (lv === 5) await snap("shine04");
      await click("完成");
      await step(1350);
      await snap("tier" + lv);
    }
    await click("替换展缸");
    await step(700);
    await snap("catalog04");
    await click("L1标准");
    await step(1000);
    await click("选择位置");
    await step(1000);
    await snap("green04");
    const prior = await step();
    await p.mouse.move(220, 321);
    await p.mouse.down();
    await p.mouse.move(32, 68, { steps: 3 });
    await p.mouse.up();
    let bad = await step();
    assert(!bad.workshop.valid);
    await snap("blocked04");
    await p.mouse.click(338, 358);
    const good = await step();
    assert(good.workshop.valid);
    await click("选择暂养");
    await step(900);
    await snap("reserve04");
    await p.evaluate(() => {
      const els = document.querySelectorAll(".pick");
      els[1].click();
      els[3].click();
    });
    await click("核对名单");
    await step(1000);
    await snap("confirm04");
    await click("确认变更");
    let b = await step(1000);
    assert.equal(b.fleet.stock[0].level, 5);
    assert.equal(b.coins, prior.coins - 90);
    await click("完成");
    await click("替换展缸");
    await step(800);
    await snap("stock04");
    await click("L5T1");
    await click("选择位置");
    await step(900);
    await click("下一步");
    await click("确认变更");
    const c = await step(850);
    assert.equal(c.coins, b.coins);
    assert.equal(c.fleet.active[0].id, "T1");
    await click("完成");
    await click("调整居民");
    await p.evaluate(() => {
      const els = document.querySelectorAll(".pick");
      els[3].click();
      els[4].click();
    });
    await click("核对名单");
    await click("确认变更");
    await step();
    await p.reload();
    assert.equal((await step()).fleet.active[0].level, 5);
    await p.setViewportSize({ width: 844, height: 390 });
    await p.waitForTimeout(200);
    const d = await step(1200);
    await snap("full04");
    await p.touchscreen.tap(
      (1 + d.tanks[2][0]) * 422,
      (1 - d.tanks[2][1]) * 195,
    );
    await step(950);
    await click("升级 ·");
    await step(990);
    await snap("small04");
    await click("取消");
    await click("替换展缸");
    await click("L1巨型");
    await step(1000);
    await snap("pano04");
    await click("选择位置");
    await step(950);
    await snap("wide04");
    await click("取消");
    assert.equal((await step()).fleet.revision, c.fleet.revision + 1);
    assert.deepEqual(errors, []);
    console.log("Upgrade, drag, reserve, reuse, restore, reload, mobile OK");
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
