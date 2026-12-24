const assert = require("node:assert/strict");
const { chromium } = require(process.env.PLAYWRIGHT_PATH || "playwright");
const { pathToFileURL } = require("url");
const path = require("path");
(async () => {
  const b = await chromium.launch({ args: ["--enable-unsafe-swiftshader"] });
  try {
    const p = await b.newPage({
      viewport: { width: 844, height: 390 },
      hasTouch: true,
    });
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    await p.goto(
      pathToFileURL(path.resolve(__dirname, "../index.html")).href + "?capture",
    );
    const step = () =>
      p.evaluate(() => {
        advanceTime(900);
        return JSON.parse(render_game_to_text());
      });
    const tap = async (title) => {
      const pos = await p.evaluate((title) => {
        const b = [...document.querySelectorAll("button")].find(
          (a) => a.offsetWidth && !a.disabled && a.innerText.startsWith(title),
        );
        if (!b) throw Error(title + " unavailable");
        b.scrollIntoView({ block: "nearest" });
        const box = b.getBoundingClientRect();
        return [box.x + box.width / 2, box.y + box.height / 2];
      }, title);
      await p.touchscreen.tap(...pos);
    };
    await tap("建造");
    await step();
    await tap("座椅");
    await tap("长椅");
    const pinch = await p.context().newCDPSession(p);
    const event = (type, xs) =>
      pinch.send("Input.dispatchTouchEvent", {
        type,
        touchPoints: xs.map((x, id) => ({ x, y: 180, id })),
      });
    await event("touchStart", [240, 360]);
    await event("touchMove", [210, 390]);
    await event("touchEnd", []);
    let d = await step();
    assert.equal(d.building.undo, 0);
    assert(d.view.zoom > 1);
    const pos = (col, row) => {
      const [a, b, c] = d.building.grid;
      return a.map((v, i) =>
        Math.round(v + col * (b[i] - v) + row * (c[i] - v)),
      );
    };
    await p.touchscreen.tap(...pos(14, 4));
    d = await step();
    assert.equal(d.building.plan.room.items.length, 1);
    await tap("旋转");
    d = await step();
    assert.equal(d.building.plan.room.items[0].turn, 1);
    await tap("全览");
    await p.setViewportSize({ width: 390, height: 844 });
    await p.waitForTimeout(180);
    d = await step();
    await tap("绿植");
    await tap("绣球");
    const [x, y] = pos(10, 6);
    await p.touchscreen.tap(390 - y, x);
    d = await step();
    assert.deepEqual(d.building.plan.room.items[1], {
      kind: 1,
      col: 10,
      row: 6,
    });
    await tap("撤销");
    await tap("重做");
    await tap("结算建造");
    await tap("确认建造");
    d = await step();
    assert.equal(d.room.items.length, 2);
    assert.equal(d.coins, 468);
    assert.deepEqual(errors, []);
    console.log(
      "Mobile touch: pinch, zoom anchor, chair turn, portrait, undo, checkout OK",
    );
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
