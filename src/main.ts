import { returnTap } from "./returnView";
import { goalTap } from "./goalView";
import { screenFit, mapLeft, mapTop, fit, pointer } from "./viewport";
import { deck } from "./deck";
import { bookPoint } from "./folio";
import { fishingTap } from "./fishing/wide";
import { stars } from "./spotlight";
import { Game } from "./game";
import { canvas, render } from "./view";
const g = new Game(),
  keys = new Set<string>();
let joystick = -1,
  shooter = -1,
  auto = false;
const point = (e: PointerEvent) => pointer(canvas, e);
let ownScreen = false;
function resize() {
  fit(canvas);
  g.ratio = g.watching ? screenFit.width / 405 : 1;
}
resize();
if (typeof ResizeObserver !== "undefined")
  new ResizeObserver(resize).observe(canvas.parentElement!);
function watch(on: boolean, index = -1) {
  if (!on) {
    g.exhibits.done();
    g.exhibits.index = -1;
    g.hall.cancel();
  } else if (index >= 0) g.exhibits.switchTo(index);
  reset();
  g.watching = on;
  g.controlsUntil = g.time + 5;
  resize();
  if (
    on &&
    !document.fullscreenElement &&
    document.fullscreenEnabled &&
    typeof document.documentElement.requestFullscreen === "function"
  ) {
    ownScreen = true;
    document.documentElement.requestFullscreen().catch(() => {
      ownScreen = false;
    });
  } else if (!on && ownScreen) {
    ownScreen = false;
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  }
}
window.addEventListener("resize", resize);
document.addEventListener("fullscreenchange", () => {
  if (ownScreen && !document.fullscreenElement) watch(false);
  resize();
});
function lock() {
  let p = g.player,
    d = (f: { x: number; y: number }) => Math.hypot(f.x - p.x, f.y - p.y);
  let f = g.fish.filter((f) => !f.air).sort((a, b) => d(a) - d(b))[0];
  return f
    ? { x: f.x + f.vx * 0.2, y: f.y + f.vy * 0.2 }
    : { x: p.x + p.dir * 80, y: p.y };
}
function drag(e: PointerEvent) {
  if (g.fishing.open || g.returns.open || g.journal.open) return;
  let { x, y } = point(e);
  if (g.watching) {
    g.exhibits.move(x, y, screenFit.width, e.pointerId);
    return;
  }
  if (!g.sea) {
    x -= mapLeft();
    y -= mapTop;
    if (g.designer.open) return g.designer.move(x, y, e.pointerId);
    return g.hall.move(x, y, e.pointerId);
  }
  if (e.pointerId === joystick) {
    let l = Math.max(28, Math.hypot(x - 70, y - 637));
    g.move = { x: (x - 70) / l, y: (y - 637) / l };
  }
  if (e.pointerId === shooter && !auto && g.sea) g.aim = { x, y };
}
canvas.onpointerdown = (e) => {
  let { x, y } = point(e);
  g.sound.unlock();
  canvas.setPointerCapture(e.pointerId);

  const W = screenFit.width,
    h = g.hall;
  if (g.returns.open) return returnTap(g, x, y);
  if (g.journal.open) return goalTap(g, x, y);
  if (g.fishing.open) {
    reset();
    return fishingTap(g, x, y, e.pointerId, (i) => watch(true, i));
  }
  if (g.growth.open) {
    if (Math.abs(x - W / 2) > 202.5) g.growth.close();
    else g.growth.down(x - (W - 405) / 2, y);
    return;
  }
  if (h.reportOpen) {
    x -= (W - 405) / 2;
    if (x < 10 || x > 395 || y < 94 || y > 665) h.reportOpen = false;
    else if (y >= 377 && y < 602 && x > 30 && x < 375) {
      const star = stars(g)[Math.floor((y - 377) / 75)];
      if (star) {
        h.reportOpen = false;
        watch(true, star.tank);
      }
    }
    return;
  }
  if (g.nursery.open || g.atlas.page !== "closed") {
    if (g.nursery.open) return g.nursery.down(x - W / 2 + 550, y);
    if (g.atlas.archive.open) return g.atlas.archive.down(g, x, y);
    const p = bookPoint(g, x, y);
    if (p) {
      if (p.shelf !== undefined) g.atlas.select(p.shelf * 12);
      else g.atlas.down(p.x, p.y);
    }
    return;
  }
  if (g.watching) x = (x * 405) / W;
  if (g.watching) {
    const w = canvas.width / 2,
      px = (x * w) / 405,
      unit = Math.min(1, w / 395);
    const button =
      y < 75 &&
      g.controlsUntil > g.time &&
      (g.exhibits.index < 0 ? px < 137 : px < 96 * unit || px > w - 115 * unit);
    const surface = y < 210 && !button;
    if (surface && (g.exhibits.index < 0 || g.exhibits.tab === "view")) {
      const group = g.exhibits.groups[g.exhibits.index] ?? [];
      if (g.water.sprinkle(x, g.time, group)) g.ping(280 + Math.random() * 65);
      if (g.water.message) g.controlsUntil = g.time + 2;
      return;
    }
    if (g.exhibits.index >= 0)
      return g.exhibits.down(
        (x * canvas.width) / 810,
        y,
        canvas.width / 2,
        e.pointerId,
        () => watch(false),
      );
    if (g.controlsUntil > g.time && px < 137 && y < 76) watch(false);
    else g.controlsUntil = g.controlsUntil > g.time ? 0 : g.time + 5;
    return;
  }

  if (!g.sea) {
    if (h.camera.pan || h.grab) return;
    if (deck(g, (i) => watch(true, i), undefined, x, y)) return;
    x -= mapLeft();
    y -= mapTop;
    if (x < 0 || x > 821 || y < 0 || y > 638) return;
    if (g.designer.open) return g.designer.down(x, y, e.pointerId);
    if (h.camera.overview) {
      h.camera.jump(y / h.camera.zoom - 319);
      return;
    }
    if (!h.preview && y + h.camera.offset < 190) {
      watch(true);
      return;
    }
    return h.down(x, y, e.pointerId);
  }
  if (y < 62 && x > 300) {
    reset();
    g.dock();
    return;
  }
  if (y > 584 && x < 124 && joystick === -1) joystick = e.pointerId;
  else if (!g.net && shooter === -1 && y > 66) {
    shooter = e.pointerId;
    auto = y > 585 && x > 274;
    g.charge = 0;
    g.aim = auto ? lock() : { x, y };
  }
  drag(e);
};
canvas.onpointermove = drag;
canvas.onpointerup = canvas.onpointercancel = (e) => {
  if (g.designer.open) {
    g.designer.finish(e.type === "pointercancel");
    return;
  }
  g.fishing.duel.release(e.pointerId);
  if (g.exhibits.drag?.id === e.pointerId) g.exhibits.release();
  if (e.type === "pointerup" && g.hall.camera.pan?.id === e.pointerId)
    g.hall.quickBuild();
  if (
    g.hall.camera.pan?.id === e.pointerId ||
    g.hall.camera.edge?.id === e.pointerId
  )
    g.hall.camera.release();
  if (g.hall.grab?.id === e.pointerId) {
    g.hall.grab = null;
    if (!g.hall.preview && g.hall.active && e.type === "pointerup")
      watch(true, g.hall.selected);
  }
  if (e.pointerId === joystick) {
    joystick = -1;
    g.move = { x: 0, y: 0 };
  }
  if (e.pointerId === shooter) {
    if (g.aim && e.type === "pointerup") g.cast(g.aim);
    shooter = -1;
    g.aim = null;
    auto = false;
  }
};
function reset() {
  g.hall.camera.release();
  g.exhibits.release();
  g.hall.grab = null;
  keys.clear();
  joystick = shooter = -1;
  g.move = { x: 0, y: 0 };
  g.aim = null;
  auto = false;
}
window.onblur = () => {
  if (g.designer.open) g.designer.finish(true);
  reset();
  g.fishing.duel.owner = null;
};
canvas.onwheel = (e) => {
  if (
    g.fishing.open ||
    g.sea ||
    g.watching ||
    g.nursery.open ||
    g.atlas.page !== "closed" ||
    g.hall.reportOpen ||
    g.growth.open ||
    g.returns.open ||
    g.journal.open ||
    g.hall.grab
  )
    return;
  e.preventDefault();
  g.hall.camera.jump(g.hall.camera.offset + e.deltaY);
};
window.onkeydown = (e) => {
  if (e.repeat) return;
  if (g.returns.open) {
    if (e.code === "Escape") g.returns.open = false;
    return;
  }
  if (g.journal.open) {
    if (e.code === "Escape") g.journal.open = false;
    return;
  }
  if (g.designer.open) {
    if (e.code === "Escape") g.designer.close();
    return;
  }
  if (g.growth.open) {
    if (e.code === "Escape") g.growth.close();
    return;
  }
  g.sound.unlock();
  if (e.code === "KeyM" && g.fishing.open) {
    g.sound.toggle();
    return;
  }
  if (g.fishing.open) {
    if (g.landing.prize) {
      if (e.code === "Escape") g.landing.back();
      if (e.code === "Space" && !g.landing.ready)
        g.landing.down(0, 0, () => {});
      return;
    }
    if (g.outfit.screen) {
      if (e.code === "Escape" || e.code === "Enter") g.outfit.screen = null;
      return;
    }
    if (e.code === "Escape" || e.code === "Enter") g.returnFromFishing();
    else if (e.code === "Space") {
      e.preventDefault();
      g.fishing.duel.press(-1);
    } else if (e.code === "KeyH") g.fishing.hud = !g.fishing.hud;
    return;
  }
  if (g.nursery.open) {
    if (e.code === "Escape") g.nursery.close();
    return;
  }
  if (g.atlas.page !== "closed") {
    if (e.code === "Escape") g.atlas.close();
    return;
  }
  if (g.watching) {
    if (["Escape", "Enter", "KeyF"].includes(e.code)) watch(false);
    return;
  }
  if (g.hall.reportOpen) {
    if (e.code === "Escape" || e.code === "Enter") g.hall.reportOpen = false;
    return;
  }
  keys.add(e.code);
  if (e.code === "Escape") g.hall.cancel();
  if (e.code === "KeyF") {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen();
  }
  if (e.code === "Space" && g.sea && !g.net) {
    g.charge = 0;
    auto = true;
    g.aim = lock();
  }
  if (e.code === "Enter") {
    reset();
    if (g.sea) g.dock();
    else g.goFishing();
  }
};
window.onkeyup = (e) => {
  if (e.code === "Space") g.fishing.duel.release(-1);
  keys.delete(e.code);
  if (e.code === "Space" && g.aim) {
    g.cast(g.aim);
    g.aim = null;
    auto = false;
  }
};
document.addEventListener("visibilitychange", () => {
  g.sound.sync(0);
  if (document.hidden) {
    g.fishing.duel.owner = null;
    g.sleep();
  } else g.wake();
});
window.addEventListener("pagehide", () => g.sleep());
window.addEventListener("pageshow", () => {
  if (!document.hidden) g.wake();
});
if (document.hidden) g.sleep();
let acc = 0;
function advance(ms: number) {
  g.sound.sync(ms / 1000);
  acc += ms / 1000;
  while (acc >= 1 / 120) {
    if (joystick < 0) {
      let down = (a: string, b: string) =>
        Number(keys.has("Arrow" + a) || keys.has("Key" + b));
      let x = down("Right", "D") - down("Left", "A"),
        y = down("Down", "S") - down("Up", "W"),
        m = Math.max(1, Math.hypot(x, y));
      g.move = { x: x / m, y: y / m };
    }
    if (auto && g.aim) g.aim = lock();
    g.step(1 / 120);
    acc -= 1 / 120;
  }
  render(g);
}
Object.assign(window, {
  advanceTime: advance,
  render_game_to_text: () =>
    JSON.stringify({
      viewport: screenFit,
      designer: g.designer.report,
      growth: g.growth.report,
      journal: g.journal.report,
      returns: g.returns.report,
      coordinates:
        screenFit.width +
        "x720 landscape. hall origin " +
        mapLeft() +
        ",54, +x right +y down",
      feeding: g.watching
        ? g.water.report(g.exhibits.groups[g.exhibits.index] ?? [])
        : null,
      exhibit: g.exhibits.index,
      tab: g.exhibits.tab,
      reserve: g.save.stock.map((_, k) => g.exhibits.reserve(k)),
      zone: g.zone,
      atlas: {
        card: g.atlas.card,
        page: g.atlas.page,
        index: g.atlas.index,
        rare: g.atlas.rare,
        morph: g.atlas.morph,
        archive: g.atlas.archive.open
          ? {
              item: g.atlas.archive.selected,
              filter: g.atlas.archive.filter,
              count: g.atlas.archive.items.length,
              page: g.atlas.archive.page,
            }
          : null,
      },
      breeding: g.nursery.report,
      fishing: g.fishing.report,
      outfit: g.outfit.report,
      landing: g.landing.report,
      sound: {
        muted: !!g.save.quiet,
        state: g.audio?.state ?? "idle",
        sprays: g.effects.sprays.length,
        wake: g.effects.wake.length,
      },
      mode: g.returns.open
        ? "returns"
        : g.journal.open
          ? "journal"
          : g.designer.open
            ? "design"
            : g.growth.open
              ? g.growth.celebrate >= 0
                ? "promotion"
                : "growth"
              : g.fishing.open
                ? "fishing"
                : g.nursery.open
                  ? "nursery"
                  : g.atlas.page !== "closed"
                    ? g.atlas.page
                    : g.watching
                      ? g.exhibits.index >= 0
                        ? "tank"
                        : "ocean"
                      : g.sea
                        ? "reef"
                        : "hall",
      oxygen: g.oxygen,
      player: g.player,
      aim: g.aim,
      net: g.net,
      bag: g.bag,
      save: g.save,
      hall:
        g.sea || g.fishing.open
          ? null
          : {
              size: g.hall.size,
              guests: g.hall.guests,
              selected: g.hall.selected,
              preview: g.hall.preview,
              valid: g.hall.valid,
              price: g.hall.price,
              reportOpen: g.hall.reportOpen,
              reputation: g.hall.rep.report,
            },
      fish: g.fish.map(
        ({
          x,
          y,
          k,
          vx,
          vy,
          air,
          trapped,
          face,
          tailFace,
          pitch,
          pulse,
          launch,
        }) => ({
          x,
          y,
          k,
          vx,
          vy,
          air,
          trapped,
          face,
          tailFace,
          pitch,
          pulse,
          launch,
        }),
      ),
    }),
});
let last = performance.now();
function frame(now: number) {
  if (!document.hidden) advance(Math.min(60, now - last));
  last = now;
  requestAnimationFrame(frame);
}
Promise.all(
  Array.from(["reef", "museum", "ocean", "panorama", "sand"], (s) => {
    let i = new Image();
    i.src = "assets/" + s + ".png";
    return i.decode();
  }),
).then(() => requestAnimationFrame(frame));
