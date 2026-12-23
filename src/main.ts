import { stars } from "./spotlight";
import { Game } from "./game";
import { canvas, render } from "./view";
const g = new Game(),
  keys = new Set<string>();
let joystick = -1,
  shooter = -1,
  auto = false;
const point = (e: PointerEvent) => {
  const r = canvas.getBoundingClientRect();
  return {
    x: ((e.clientX - r.left) * 405) / r.width,
    y: ((e.clientY - r.top) * 720) / r.height,
  };
};
let ownScreen = false;
function resize() {
  const width = g.watching
    ? Math.round((1440 * innerWidth) / innerHeight)
    : 810;
  g.ratio = width / 810;
  if (canvas.width !== width) {
    canvas.width = width;
    canvas.getContext("2d")!.scale(2, 2);
  }
  canvas.style.width = g.watching ? "100vw" : "";
  canvas.style.height = g.watching ? "100dvh" : "";
}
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
  if (g.fishing.open) return;
  let { x, y } = point(e);
  if (g.watching) {
    g.exhibits.move((x * canvas.width) / 810, y, canvas.width / 2, e.pointerId);
    return;
  }
  if (!g.sea) return g.hall.move(x, y, e.pointerId);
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
  if (g.fishing.open) {
    reset();
    if (g.landing.prize) return g.landing.down(x, y, (i) => watch(true, i));
    if (!g.fishing.hud) g.fishing.hud = true;
    else if (!g.outfit.screen && x >= 287 && x <= 343 && y < 61) {
      g.sound.toggle();
      return;
    } else if (g.outfit.down(x, y)) return;
    else if (y < 62 && x < 100) g.returnFromFishing();
    else if (y < 62 && x > 340) g.fishing.hud = false;
    else if (y > 570 || ["fight", "bite"].includes(g.fishing.duel.phase))
      g.fishing.duel.press(e.pointerId);
    return;
  }
  if (g.hall.reportOpen) {
    if (y < 94 || y > 665) g.hall.reportOpen = false;
    else if (y >= 377 && y < 602 && x > 30 && x < 375) {
      const star = stars(g)[Math.floor((y - 377) / 75)];
      if (star) {
        g.hall.reportOpen = false;
        watch(true, star.tank);
      }
    }
    return;
  }
  if (
    !g.sea &&
    !g.watching &&
    !g.nursery.open &&
    g.atlas.page === "closed" &&
    !g.hall.preview &&
    !g.hall.grab &&
    y < 48 &&
    x < 256
  ) {
    g.hall.reportOpen = true;
    return;
  }
  if (g.nursery.open) return g.nursery.down(x, y);
  if (
    !g.sea &&
    !g.watching &&
    g.atlas.page === "closed" &&
    !g.hall.preview &&
    !g.hall.active &&
    !g.hall.grab &&
    x >= 10 &&
    x <= 137 &&
    y >= 586 &&
    y <= 639
  ) {
    reset();
    g.until = 0;
    g.nursery.open = true;
    g.nursery.advance(0);
    return;
  }
  if (g.atlas.page !== "closed") return g.atlas.down(x, y);
  if (
    !g.sea &&
    !g.watching &&
    !g.hall.active &&
    !g.hall.preview &&
    !g.hall.grab &&
    x >= 290 &&
    y >= 588 &&
    y <= 640
  ) {
    reset();
    g.atlas.page = "book";
    return;
  }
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
    if (g.controlsUntil > g.time && e.clientX < innerHeight * 0.19 && y < 76)
      watch(false);
    else g.controlsUntil = g.controlsUntil > g.time ? 0 : g.time + 5;
    return;
  }
  if (
    !g.sea &&
    !g.hall.preview &&
    !g.hall.grab &&
    x > 22 &&
    x < 383 &&
    y > 46 &&
    y < 190
  ) {
    watch(true);
    return;
  }
  if (
    !g.sea &&
    !g.hall.active &&
    !g.hall.preview &&
    x >= 168 &&
    x <= 286 &&
    y >= 551 &&
    y <= 585 &&
    g.save.stock.some((_, k) => g.exhibits.reserve(k) > 0)
  ) {
    const i = g.exhibits.list.findIndex(
      (v, i) => v.residents.length < g.hall.tanks[i].level + 2,
    );
    watch(true, Math.max(i, 0));
    g.exhibits.tab = "fish";
    return;
  }
  if (!g.sea && g.hall.grab) return;
  if (!g.sea) return g.hall.down(x, y, e.pointerId);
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
  g.fishing.duel.release(e.pointerId);
  if (g.exhibits.drag?.id === e.pointerId) g.exhibits.release();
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
  g.exhibits.release();
  g.hall.grab = null;
  keys.clear();
  joystick = shooter = -1;
  g.move = { x: 0, y: 0 };
  g.aim = null;
  auto = false;
}
window.onblur = () => {
  reset();
  g.fishing.duel.owner = null;
};
window.onkeydown = (e) => {
  if (e.repeat) return;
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
  if (document.hidden) g.fishing.duel.owner = null;
});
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
      coordinates: "405x720 from top left, +x right +y down",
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
      },
      breeding: {
        species: g.nursery.species,
        pair: g.nursery.pair,
        valid: g.nursery.valid,
        time: g.nursery.time,
        replay: g.nursery.replay,
      },
      fishing: g.fishing.report,
      outfit: g.outfit.report,
      landing: g.landing.report,
      sound: {
        muted: !!g.save.quiet,
        state: g.audio?.state ?? "idle",
        sprays: g.effects.sprays.length,
        wake: g.effects.wake.length,
      },
      mode: g.fishing.open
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
  advance(Math.min(60, now - last));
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
