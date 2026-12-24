import type * as T from "three";
import type { Store } from "../bridge/storage";
import type { Studio } from "../tanks/studio";
import { prepareArt } from "./assets";
import { Voyage, type Mode } from "./voyage";
import { choices } from "./transfer";
import { waters } from "./waters";
import { screenFit, pointer } from "../../../src/viewport";
import { validBrood } from "./ledger";
import { duration } from "../../../src/hatchery/timeline";
import type { dashboard } from "../ui/dashboard";
export function journey(
  renderer: T.WebGLRenderer,
  store: Store,
  tanks: Studio,
  hud: ReturnType<typeof dashboard>,
) {
  const root = document.querySelector("main")!,
    surface = document.createElement("canvas"),
    ctx = surface.getContext("2d")!;
  const panel = document.createElement("div"),
    notice = document.createElement("div"),
    menu = document.createElement("div");
  surface.id = "voyage";
  panel.id = "mooring";
  notice.id = "notice";
  menu.id = "journeys";
  panel.hidden = notice.hidden = true;
  root.append(surface, panel, notice, menu);
  let v: Voyage | undefined,
    loading = false,
    modal = "",
    toast = 0,
    render: ReturnType<typeof waters> | undefined;
  function say(text: string) {
    notice.hidden = false;
    notice.textContent = text;
    toast = 4.8;
  }
  function sync() {
    const s = store.record.save;
    const b = s.brood;
    fish.textContent = s.pending ? "揭晓钓获" : "出海钓鱼";
    breed.textContent = validBrood(b)
      ? Math.max((Date.now() - b.started) / 1000, b.elapsed) >= duration
        ? "繁育 · 破壳"
        : "繁育中"
      : "繁育";
  }
  function fit() {
    const width = root.clientWidth,
      height = root.clientHeight;
    const w = (screenFit.width = Math.max(
      1160,
      Math.min(1640, Math.round((width * 720) / height)),
    ));
    const scale = Math.min(width / w, height / 720),
      pixel = Math.min(1.75, Math.max(1, devicePixelRatio * scale));
    screenFit.rotated = innerWidth < innerHeight;
    surface.style.width = w * scale + "px";
    surface.style.height = 720 * scale + "px";
    surface.width = Math.round(w * pixel);
    surface.height = Math.round(720 * pixel);
    ctx.setTransform(surface.width / w, 0, 0, surface.height / 720, 0, 0);
  }
  function finish(error = "") {
    const dest = v?.destination ?? -1,
      children = v?.collected ?? [];
    const text = error || v?.message;
    v = undefined;
    loading = false;
    modal = "";
    panel.hidden = true;
    panel.replaceChildren();
    root.classList.remove("away", "boarding");
    if (!error && dest >= 0) {
      const save = store.record.save,
        wing = save.tanks[dest].wing ?? 0;
      if (wing !== save.wing) {
        if (store.switchWing(wing)) {
          location.reload();
          return;
        }
        say(store.error);
      } else {
        tanks.rebuild(dest, false);
        hud.tank(dest);
      }
    } else if (!error && children.length) hud.library(children);
    if (text) say(text);
    sync();
  }
  function run(fn: (a: Voyage) => void) {
    if (!v) return;
    try {
      fn(v);
      if (v.finished) {
        finish();
        return;
      }
      const next = v.landing.screen;
      if (next !== modal) {
        modal = next;
        panel.hidden = next !== "tanks" && next !== "swap";
        if (!panel.hidden) choices(panel, v, run);
      }
    } catch (e) {
      finish((e as Error).message);
    }
  }
  async function open(mode: Mode) {
    if (
      v ||
      loading ||
      root.classList.contains("design") ||
      root.classList.contains("feeding")
    )
      return;
    hud.close();
    loading = true;
    notice.hidden = true;
    root.classList.add("boarding");
    try {
      await prepareArt();
      render ??= waters(renderer);
      v = new Voyage(store, mode);
      fit();
      root.classList.remove("boarding");
      root.classList.add("away");
      loading = false;
      run((a) => render!(ctx, a));
    } catch (e) {
      finish("无法开启 · " + (e as Error).message);
    }
  }
  function button(label: string, mode: Mode) {
    const b = document.createElement("button");
    b.innerText = label;
    b.onclick = () => open(mode);
    b.id = mode;
    menu.append(b);
    return b;
  }
  const fish = button("出海钓鱼", "fish");
  button("图鉴", "book");
  const breed = button("繁育", "breed");
  sync();
  surface.onpointerdown = (e) => {
    e.preventDefault();
    surface.setPointerCapture(e.pointerId);
    const { x, y } = pointer(surface, e);
    run((a) => a.tap(x, y, e.pointerId));
  };
  surface.onpointerup = surface.onpointercancel = (e) =>
    v?.fishing.duel.release(e.pointerId);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && v) v.fishing.duel.owner = null;
  });
  surface.oncontextmenu = (e) => e.preventDefault();
  window.addEventListener("blur", () => {
    if (v) v.fishing.duel.owner = null;
  });
  window.addEventListener(
    "keydown",
    (e) => {
      if (
        !v ||
        (document.activeElement?.closest("#mooring") && e.code === "Space")
      )
        return;
      e.stopImmediatePropagation();
      if (e.repeat) return;
      if (e.key === "Escape") run((a) => a.back());
      if (
        e.code === "Space" &&
        v.fishing.open &&
        !v.outfit.screen &&
        !v.landing.prize
      ) {
        e.preventDefault();
        v.fishing.duel.press(-1);
      }
    },
    true,
  );
  window.addEventListener("keyup", (e) => {
    if (e.code === "Space") v?.fishing.duel.release(-1);
  });
  let elapsed = 0;
  return {
    fit,
    open,
    say,
    get active() {
      return !!v || loading;
    },
    step(dt: number) {
      if (toast > 0 && (toast -= dt) <= 0) notice.hidden = true;
      if ((elapsed += dt) > 1) {
        elapsed = 0;
        sync();
      }
      if (v)
        run((a) => {
          a.tick(dt);
          render!(ctx, a);
        });
      return !!v || loading;
    },
    report: () => v?.report() ?? (loading ? { mode: "loading" } : null),
  };
}
