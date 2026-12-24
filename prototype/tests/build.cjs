const { chromium } = require(process.env.PLAYWRIGHT_PATH || "playwright"),
  assert = require("node:assert/strict"),
  path = require("path"),
  { pathToFileURL } = require("url");
(async () => {
  const b = await chromium.launch({ args: ["--enable-unsafe-swiftshader"] });
  try {
    const p = await b.newPage({
      viewport: { width: 1280, height: 720 },
      hasTouch: true,
    });
    const errors = [];
    p.on("pageerror", (e) => {
      errors.push(String(e));
      console.error(e);
    });
    p.on("console", (m) => {
      if (m.type() === "error") {
        errors.push(m.text());
        console.log(m.text().slice(0, 300));
      }
    });
    await p.addInitScript(() => (window.requestAnimationFrame = () => 0));
    await p.goto(pathToFileURL(path.resolve(__dirname, "../index.html")).href);
    const step = (n = 850) =>
      p.evaluate((n) => {
        advanceTime(n);
        return JSON.parse(render_game_to_text());
      }, n);
    const snap = async (name) => {
      await step();
      if (process.env.SHOTS) {
        await p.waitForTimeout(190);
        await p.screenshot({
          path: path.join(process.env.SHOTS, name + ".png"),
        });
      }
    };
    const click = async (...labels) => {
      for (const label of labels)
        await p.evaluate((label) => {
          const el = [...document.querySelectorAll("button")].find(
            (e) =>
              e.innerText.trim().startsWith(label) &&
              e.offsetWidth &&
              !e.disabled,
          );
          if (!el)
            throw Error(
              label +
                " unavailable " +
                document.querySelector("main").innerText,
            );
          el.click();
        }, label);
    };
    async function grid() {
      const {
        building: {
          grid: [a, b, c],
        },
      } = await step();
      return (x, y) =>
        a.map((v, i) => Math.round(v + (b[i] - v) * x + (c[i] - v) * y));
    }
    async function drag(a, z) {
      await p.mouse.move(...a);
      await p.mouse.down();
      await p.mouse.move(...z, { steps: 5 });
      await p.mouse.up();
    }
    await snap("before05");
    await click("建造");
    await snap("start05");
    await click("方案", "贝壳广场", "预览");
    await snap("plaza05");
    assert.equal((await step()).building.plan.room.items.length, 12);
    await click("返回编辑", "星光长廊", "预览", "昼夜");
    await step(3300);
    await snap("corridor05");
    assert.equal((await step()).building.plan.poses[0].turn, 1);
    await click("昼夜", "返回编辑", "撤销", "撤销", "选择");
    await step(3200);
    const at = await grid();
    await drag(at(5, 5), at(7, 5));
    assert.equal((await step()).building.plan.poses[0].col, 7);
    await click("旋转");
    assert.equal((await step()).building.plan.poses[0].turn, 1);
    await snap("turn05");
    await click("撤销");
    assert.equal((await step()).building.plan.poses[0].turn, 0);
    await click("重做", "地板", "柚木");
    await drag(at(0, 8), at(28, 8));
    let s = (await step()).building;
    assert.equal(s.cost, 30);
    assert.equal(Object.keys(s.plan.room.tiles).length, 29);
    await click("撤销");
    assert.equal((await step()).building.cost, 0);
    await click("重做", "白贝");
    await drag(at(1, 9), at(27, 9));
    const place = async (cat, name, x, y) => {
      await click(cat, name);
      await p.touchscreen.tap(...at(x, y));
    };
    await place("绿植", "棕榈", 10, 6);
    await place("绿植", "绣球", 17, 6);
    await place("座椅", "软座", 14, 6);
    await place("灯光", "水母灯", 11, 6);
    await place("灯光", "晶灯", 18, 6);
    await snap("hall05");
    s = (await step()).building;
    assert.equal(s.plan.room.items.length, 5);
    await click("灯光", "铜灯");
    await p.mouse.click(...at(14, 6));
    assert.match((await step()).building.error, /重叠/);
    await click("选择", "T1", "缸内造景");
    await snap("water05");
    await click("清空造景");
    const center = (await step()).building.basin;
    for (const [n, x, y] of [
      ["礁石", -90, -15],
      ["红珊瑚", -135, 25],
      ["紫珊瑚", 115, 36],
      ["水草", 166, -10],
      ["海藻", 50, -45],
      ["卵石", 0, 24],
    ]) {
      await click(n);
      await p.mouse.click(center[0] + x, center[1] + y);
    }
    s = (await step()).building;
    assert.equal(s.anchors.length, 6);
    await drag(s.anchors[5], [center[0] - 22, center[1] + 52]);
    await click("放大");
    await click("隐藏鱼群");
    await snap("reef05");
    await click("预览");
    await snap("reefview05");
    await click("返回编辑", "返回展厅", "方案", "存入 A");
    await click("撤销", "载入草稿");
    await click("预览");
    await snap("preview05");
    await click("昼夜");
    await step(2800);
    await snap("night05");
    await click("返回编辑", "结算建造");
    s = (await step()).building;
    await snap("bill05");
    await click("确认建造");
    assert.equal((await step(0)).building, null);
    await p.reload();
    let after = await step(0);
    assert.equal(after.coins, 520 - s.cost);
    assert.equal(after.fleet.active[0].turn, 1);
    assert.equal(after.room.items.length, 5);
    await snap("final05");
    await p.setViewportSize({ width: 844, height: 390 });
    await p.waitForTimeout(200);
    await click("建造", "座椅");
    await snap("mobile05");
    await click("选择", "T1", "缸内造景");
    await snap("tiny05");
    assert.equal((await step()).building.anchors.length, 6);
    await click("清空造景", "取消", "放弃修改");
    await click("建造", "T1", "缸内造景");
    assert.equal((await step()).building.anchors.length, 6);
    assert.deepEqual(errors, []);
    console.log(
      "Build: drag/rotate, floors, items, reef, undo/redo, plan, purchase, reload, mobile cancel OK",
    );
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
