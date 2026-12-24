import { convert, type Collection } from "./convert";
import { layout } from "../simulation/map";
import { opening, type Shift, waiting } from "../simulation/business";
import { wingCount } from "../../../src/ranks";

export type Record3D = {
  format: "sea3d-1";
  save: Collection;
  shift: Shift;
  sample: boolean;
};
function example() {
  const { save } = convert(
    JSON.stringify({
      rank: 1,
      wide: true,
      catalogSize: 48,
      coins: 520,
      stock: Array(192).fill(0),
      tanks: [
        { col: 5, row: 6, level: 1 },
        { col: 23, row: 6, level: 3 },
      ],
      exhibits: [
        { residents: [0, 1, 0, 1, 0], scores: [870, 630, 0, 0, 0] },
        { residents: [33, 33, 33, 33, 33], scores: [940, 0, 0, 0, 0] },
      ],
    }),
    true,
  );
  save.individuals = save.individuals?.slice(0, 10);
  return { format: "sea3d-1" as const, save, sample: true, shift: opening() };
}
export function preview(raw: string | null) {
  const info = convert(raw);
  for (let wing = 0; wing < wingCount(info.save.rank!); wing++)
    layout({ ...info.save, wing }, false);
  return {
    ...info,
    record: {
      format: "sea3d-1" as const,
      save: info.save,
      shift: opening(),
      sample: false,
    },
  };
}
export function decode(raw: string): Record3D {
  const data = JSON.parse(raw);
  if (data?.format !== "sea3d-1" || typeof data.sample !== "boolean")
    throw Error("3D 存档版本不兼容");
  const { save } = convert(JSON.stringify(data.save), data.sample);
  const shift: Shift = data.shift;
  if (
    !shift ||
    !Array.isArray(shift.people) ||
    !shift.rooms ||
    !shift.daily ||
    !Number.isSafeInteger(shift.serial) ||
    !Number.isSafeInteger(shift.lastSale) ||
    !Number.isFinite(shift.time) ||
    shift.lastSale > shift.serial
  )
    throw Error("营业数据损坏");
  if (
    ![shift.time, shift.arrival, shift.amount, shift.flash].every(
      Number.isFinite,
    ) ||
    !Object.keys(opening().daily).every((k) =>
      Number.isSafeInteger(shift.daily[k as keyof Shift["daily"]]),
    ) ||
    !Object.values(shift.rooms).every(Array.isArray)
  )
    throw Error("营业统计异常");
  if (data.sample && (save.tanks.length !== 2 || save.rank !== 1))
    throw Error("示例馆布局异常");
  for (let wing = 0; wing < wingCount(save.rank!); wing++)
    layout({ ...save, wing }, data.sample);
  for (const p of [...shift.people, ...Object.values(shift.rooms).flat()]) {
    p.sideX ??= 0;
    p.sideZ ??= 0;
    if (
      ![p.sideX, p.sideZ, p.x, p.z, p.id, p.age, p.angle, p.distance].every(
        Number.isFinite,
      ) ||
      !Array.isArray(p.path) ||
      !Array.isArray(p.visited) ||
      ![
        "queue",
        "pay",
        "watch",
        "photo",
        "rest",
        "walk",
        "leave",
        "out",
        "enter",
      ].includes(p.phase) ||
      (["watch", "photo", "rest"].includes(p.phase) && !p.target)
    )
      throw Error("游客记录无效");
  }
  return { ...data, save };
}
const key = "seabreeze-3d-v1";
export const original = () => localStorage.getItem("seabreeze-v1");
export class Store {
  record = example();
  error = "";
  private previous: string | null = null;
  private invalid = false;
  get readOnly() {
    return this.invalid;
  }
  constructor() {
    try {
      this.previous = localStorage.getItem(key);
      if (this.previous) this.record = decode(this.previous);
    } catch {
      this.invalid = true;
      this.error = "无法读取 3D 进度，当前为示例预览。可尝试恢复备份。";
    }
  }
  backup() {
    const raw = localStorage.getItem(key + ".bak");
    if (!raw) throw Error("还没有可恢复的备份");
    return decode(raw);
  }
  alternate() {
    const raw = localStorage.getItem(
      key + (this.record.sample ? ".mine" : ".demo"),
    );
    if (raw) return decode(raw);
    if (!this.record.sample) return example();
    throw Error("请先导入你的馆藏");
  }
  write(data = this.record) {
    try {
      if (this.invalid && data === this.record) return false;
      if (localStorage.getItem(key) !== this.previous)
        throw Error("其他页面已更新，请刷新后继续");
      const raw = JSON.stringify(data);
      if (raw !== this.previous) {
        if (this.previous && !this.invalid) {
          if (data !== this.record && this.record.sample !== data.sample)
            localStorage.setItem(
              key + (this.record.sample ? ".demo" : ".mine"),
              JSON.stringify(this.record),
            );
          if (data !== this.record || !localStorage.getItem(key + ".bak"))
            localStorage.setItem(
              key + ".bak",
              data === this.record
                ? this.previous
                : JSON.stringify(this.record),
            );
        }
        localStorage.setItem(key, raw);
        this.previous = raw;
      }
      this.invalid = false;
      this.error = "";
      this.record = data;
      return true;
    } catch (e) {
      this.error = "保存失败，可重试或导出。" + String(e);
      return false;
    }
  }
  switchWing(wing: number) {
    const next = structuredClone(this.record),
      s = next.shift;
    s.rooms[next.save.wing!] = s.people.filter((p) => !waiting(p));
    next.save.wing = wing;
    s.people = s.rooms[wing] ?? [];
    delete s.rooms[wing];
    s.arrival = 0;
    return this.write(next);
  }
}
export function download(value: Record3D) {
  const a = document.createElement("a"),
    url = URL.createObjectURL(
      new Blob([JSON.stringify(value)], { type: "application/json" }),
    );
  a.href = url;
  a.download = "我的水族世界-3D.json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}
