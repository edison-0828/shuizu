import { frame, action, chest } from "./pixelPanels";
import type { Game } from "./game";
import { type C, box, label, step, brass, cream, ink } from "./fishing/pixels";
import { tracks, ready } from "./goals";
import { glyph } from "./hallIcons";
import { screenFit } from "./viewport";

const aqua = "#80f1dc",
  slate = "#99bfd0",
  navy = "#082640";
const tints = ["#64d3ff", "#8ff4d7", "#ffacb8", "#c1db83", "#ffc164"];
function badge(c: C, x: number, y: number, i: number, done: boolean) {
  const metal = done
    ? ["#f39357", "#d1ebfa", "#ffd45c", "#86ffe6"][i]
    : "#527995";
  box(c, x - 10, y + 4, 7, 14, done ? "#f45853" : "#255477");
  box(c, x + 3, y + 4, 7, 14, done ? "#f45853" : "#255477");
  step(c, x - 13, y - 15, 26, 26, ink, 6);
  step(c, x - 11, y - 13, 22, 22, metal, 6);
  step(c, x - 8, y - 10, 16, 16, done ? "#905535" : navy, 5);
  label(c, ["I", "II", "III", "IV"][i], x, y - 1, 12, metal);
}
const left = () => screenFit.width / 2 - 540;
const rowY = (i: number) => 144 + i * 86;
export function goalView(c: C, g: Game) {
  const j = g.journal,
    r = j.report,
    m = j.medals;
  const pool = m ? r.medals : r.daily;
  const sum = pool.filter(ready).reduce((n, a) => n + a.amount, 0);
  const count = (n: number) => (n ? " · " + n : "");
  box(c, 0, 0, screenFit.width, 720, "#001023c9");
  c.save();
  c.translate(left(), 0);
  frame(c, 0, 28, 1080, 662, navy, "#55a6b9");
  box(c, 15, 37, 1050, 3, brass);
  glyph(c, "whale", 58, 82, 4);
  label(c, "馆长日志", 160, 81, 28, cream);
  action(
    c,
    276,
    54,
    199,
    54,
    "每日任务" + count(r.daily.filter(ready).length),
    !m,
  );
  action(
    c,
    487,
    54,
    199,
    54,
    "长期成就" + count(r.medals.filter(ready).length),
    m,
  );
  glyph(c, "coin", 779, 81, 2.4);
  label(c, String(g.save.coins), 877, 82, 23, brass);
  action(c, 991, 54, 65, 54, "关闭", false, true);
  box(c, 26, 125, 1028, 2, "#2a5875");
  tracks.forEach((t, i) => {
    const row = r.rows[i],
      y = rowY(i),
      d = row.daily;
    step(c, 25, y, 1030, 77, i % 2 ? "#103652" : "#123b59", 5);
    box(c, 26, y + 6, 4, 65, tints[i]);
    step(c, 44, y + 10, 58, 57, "#082944", 5);
    glyph(c, t.icon, 73, y + 38, 3);
    label(c, t.title, 174, y + 39, 21, tints[i]);
    if (m) {
      label(c, t.metric + "  " + row.value, 324, y + 39, 17, cream);
      row.medals.forEach((a, k) => {
        const x = 424 + k * 155,
          hot = ready(a);
        frame(
          c,
          x,
          y + 7,
          146,
          61,
          hot ? "#613f26" : a.claimed ? "#134e55" : navy,
          hot ? brass : a.claimed ? "#3a9c9b" : "#28546e",
        );
        badge(c, x + 25, y + 30, k, a.earned);
        label(
          c,
          "达到 " + t.steps[k],
          x + 91,
          y + 24,
          17,
          a.earned ? cream : slate,
        );
        label(
          c,
          a.claimed ? "已领取" : (hot ? "领 " : "+") + a.amount + " 金",
          x + 91,
          y + 47,
          17,
          a.claimed ? aqua : hot ? brass : slate,
        );
      });
    } else {
      const ratio = Math.min(1, row.count / t.goal);
      label(c, t.daily, 396, y + 39, 18, cream);
      step(c, 575, y + 33, 154, 12, ink, 2);
      box(c, 577, y + 35, Math.floor(150 * ratio), 8, tints[i]);
      label(
        c,
        Math.min(t.goal, row.count) + " / " + t.goal,
        778,
        y + 39,
        17,
        d.earned ? aqua : cream,
      );
      glyph(c, "coin", 839, y + 39, 1.8);
      label(c, "+" + d.amount, 884, y + 39, 17, brass);
      action(
        c,
        928,
        y + 11,
        113,
        54,
        d.claimed
          ? "已领取"
          : d.earned
            ? "领取"
            : ["去钓鱼", "去收集", "去繁育", "去装修", "回展厅"][i],
        ready(d),
        !d.claimed,
      );
    }
  });
  box(c, 26, 580, 1028, 2, "#2a5875");
  if (m) {
    badge(c, 65, 631, 3, true);
    label(
      c,
      "已达成 " +
        r.medals.filter((a) => a.earned).length +
        " / " +
        r.medals.length,
      192,
      631,
      21,
      cream,
    );
    label(c, "每枚勋章仅奖励一次，点亮后可领取", 515, 631, 17, slate);
  } else {
    chest(c, 67, 631, r.chest.earned, g.time);
    label(c, "全勤宝箱  " + r.done + " / 5", 191, 619, 19, cream);
    label(
      c,
      r.chest.claimed ? "奖励已领取" : "完成五项  +" + r.chest.amount + " 金",
      191,
      647,
      16,
      brass,
    );
    label(c, "本地时间 00:00 刷新，请及时领奖", 491, 632, 17, slate);
    if (ready(r.chest)) action(c, 652, 605, 125, 54, "开宝箱", true);
  }
  action(
    c,
    800,
    602,
    250,
    58,
    sum ? "一键领取  +" + sum + " 金" : "暂无可领",
    !!sum,
  );
  if (j.flash > 0) {
    c.save();
    c.globalAlpha = Math.min(1, j.flash * 3);
    const y = 80 - Math.round(Math.sin(j.flash * 4) * 3);
    step(c, 714, y - 26, 259, 52, "#083149", 5);
    glyph(c, "coin", 757, y, 2.4);
    label(c, "入账  +" + j.lastGain + " 金", 871, y + 1, 22, brass);
    c.restore();
  }
  c.restore();
}
export function goalTap(g: Game, px: number, y: number) {
  const x = px - left(),
    j = g.journal;
  if (x < 0 || x > 1080 || y < 28 || y > 690 || (x >= 981 && y < 118)) {
    j.open = false;
    return;
  }
  if (y >= 48 && y <= 115 && x >= 276 && x < 688) {
    j.medals = x >= 481;
    return;
  }
  const collect = (id?: string) => {
    if (j.claim(id)) g.ping(880);
  };
  if (y >= 596 && y <= 667) {
    if (x >= 800 && x <= 1050) collect();
    else if (!j.medals && x >= 645 && x <= 780) collect("chest");
    return;
  }
  const i = Math.floor((y - rowY(0)) / 86);
  if (i < 0 || i >= tracks.length || y - rowY(i) > 77) return;
  const row = j.report.rows[i];
  if (j.medals) {
    const k = Math.floor((x - 424) / 155);
    if (row.medals[k] && (x - 424) % 155 < 146) collect(row.medals[k].id);
  } else if (x >= 920 && x <= 1050) {
    if (row.daily.earned) return collect(row.daily.id);
    j.open = false;
    if (i === 0 || i === 1) g.goFishing();
    if (i === 2) {
      g.nursery.open = true;
      g.nursery.advance(0);
    }
    if (i === 3) g.designer.enter();
  }
}
