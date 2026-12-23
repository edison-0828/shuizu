import { type C, label, ink, brass, cream, box, step } from "./pixels";
import { type Duel, sat } from "./duel";
export function controls(c: C, d: Duel) {
  const s = d.phase,
    fight = s === "fight",
    rest = fight && !d.holding && d.tension > 0.46,
    danger = d.tension > 0.76 && fight && d.holding;
  const hints = {
    release: "鱼儿回到海里了",
    ready: "看准浮漂沉下去的瞬间",
    cast: "鱼饵入水后，留意浮漂",
    wait: "等浮漂沉下去再提竿",
    nibble: "鱼儿在试探 · 再等等",
    bite: "浮漂沉了！按住提竿",
    fight: rest
      ? "保持松手，等张力下降"
      : danger
        ? "鱼在冲刺！松手卸力"
        : d.slack > 1.5
          ? "鱼线松了！快收线"
          : "按住收线 · 红区松手",
    landed: "成功钓起！",
    lost: d.reason,
  };
  const title = {
    release: "放生中",
    ready: "抛  竿",
    cast: "抛竿中",
    wait: "等  待",
    nibble: "试饵中",
    bite: "提  竿",
    fight: rest
      ? "卸力中"
      : danger
        ? "松  手"
        : d.holding
          ? "收线中"
          : "按住收线",
    landed: "揭晓中",
    lost: "再抛一竿",
  };
  const active = !rest && !["release", "cast", "wait", "nibble"].includes(s);
  const color = danger
    ? "#ff785a"
    : s === "bite"
      ? "#fff496"
      : active
        ? brass
        : "#305273";
  if (fight) {
    step(c, 80, 535, 245, 56, ink, 5);
    step(c, 82, 537, 241, 52, "#104268", 4);
    for (let i = 0; i < 2; i++) {
      const y = 553 + i * 22;
      label(c, i ? "张力" : "收线", 111, y, 12, cream);
      step(c, 136, y - 6, 176, 12, ink);
      if (i) {
        box(c, 138, y - 4, 116, 8, "#306583");
        box(c, 254, y - 4, 54, 8, "#963c44");
      }
      const w = 172 * (i ? sat(d.tension / 1.14) : d.progress);
      box(c, 138, y - 4, w, 8, i ? (danger ? "#ff5639" : brass) : "#31e4bc");
      box(c, 138, y - 4, w, 2, "#ffffff70");
      box(c, 137 + w, y - 6, 3, 12, cream);
    }
  }
  step(c, 87, 598, 231, 29, "#0b2146eb", 4);
  label(c, hints[s], 202, 613, 14, danger ? "#ffae82" : cream);
  const y = 636 + (fight && d.holding ? 3 : 0);
  step(c, 118, 636, 169, 57, ink, 6);
  step(c, 121, y, 163, 52, "#9b4a31", 5);
  step(c, 121, y, 163, 47, color, 5);
  box(c, 126, y + 2, 153, 3, active ? "#fff3bb" : "#6597ad");
  label(c, title[s], 202, y + 25, 20, active ? ink : cream);
}
