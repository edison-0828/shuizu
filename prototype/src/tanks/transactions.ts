import {
  limit,
  price,
  types,
  specs,
  lights,
  type Asset,
  type Spec,
} from "./catalog";
import { layout, position } from "../simulation/map";
import type { Record3D, Store } from "../bridge/storage";
import { Reputation } from "../../../src/appeal";

export type Action =
  "upgrade" | "buy" | "reuse" | "move" | "light" | "residents";
export function request(
  { save: s }: Record3D,
  i: number,
  action: Action,
  choice = "",
) {
  const { col, row } = s.tanks[i],
    a = s.fleet.active[i];
  return {
    i,
    id: a.id,
    action,
    revision: s.fleet.revision,
    choice,
    col,
    row,
    light: a.light,
    remove: [] as number[],
    add: [] as number[],
  };
}
export type Order = ReturnType<typeof request>;
export function quote(record: Record3D, r: Order) {
  const s = record.save,
    f = s.fleet,
    before = f.active[r.i];
  if (
    !before ||
    r.revision !== f.revision ||
    before.id !== r.id ||
    (s.tanks[r.i].wing ?? 0) !== s.wing
  )
    throw Error("展位已改变，请重新选择");
  let after = { ...before },
    cost = 0;
  switch (r.action) {
    case "upgrade":
      if (before.level >= 5) throw Error("已达到最高等级");
      cost = price(before);
      after.level++;
      break;
    case "buy": {
      const spec = r.choice as Spec;
      if (!specs.includes(spec)) throw Error("未知规格");
      let n = 1;
      const ids = new Set([...f.active, ...f.stock].map((a) => a.id));
      while (ids.has("T" + n)) n++;
      after = { id: "T" + n, spec, level: 1, light: 0 };
      cost = types[spec].price;
      break;
    }
    case "reuse": {
      const item = f.stock.find((a) => a.id === r.choice);
      if (!item) throw Error("仓库中已没有这口缸");
      after = { ...item };
      break;
    }
    case "light":
      if (
        before.spec !== "cylinder" ||
        !Number.isInteger(r.light) ||
        !lights[r.light]
      )
        throw Error("灯色不可用");
      after.light = r.light;
      break;
    case "move":
    case "residents":
      break;
    default:
      throw Error("操作无效");
  }
  const capacity = limit(after, s.rank),
    swap = after.id !== before.id;
  const needed = Math.max(0, s.exhibits[r.i].residents.length - capacity);
  return { before, after, capacity, cost, needed, swap };
}
export function placement(record: Record3D, r: Order) {
  const s = record.save,
    { after, swap } = quote(record, r),
    i = r.i,
    t = s.tanks[i];
  if (!swap && r.action !== "move" && (r.col !== t.col || r.row !== t.row))
    throw Error("原位升级不能改变地块");
  const tanks = s.tanks.slice(),
    active = s.fleet.active.slice();
  tanks[i] = { ...t, level: after.level, col: r.col, row: r.row };
  active[i] = after;
  return layout({ ...s, tanks, fleet: { ...s.fleet, active } }, record.sample);
}
// Build a disposable candidate. No mutations or inventory reservations during preview.
export function plan(record: Record3D, r: Order) {
  const q = quote(record, r),
    { i, remove, add } = r;
  if (q.cost > record.save.coins)
    throw Error("还差 " + (q.cost - record.save.coins) + " 金");
  const floor = placement(record, r);
  const next = structuredClone(record),
    s = next.save,
    e = s.exhibits[i],
    f = s.fleet;
  if (
    r.action !== "residents" &&
    (add.length || remove.length !== (q.swap ? q.needed : 0))
  )
    throw Error("请选择恰好 " + q.needed + " 只暂养");
  const taken = new Set(s.exhibits.flatMap((a) => a.uids!)),
    out = new Set(remove);
  if (
    out.size !== remove.length ||
    remove.some((uid) => !e.uids!.includes(uid))
  )
    throw Error("暂养名单无效");
  for (let j = e.uids!.length - 1; j >= 0; j--)
    if (out.has(e.uids![j])) {
      e.uids!.splice(j, 1);
      e.scores!.splice(j, 1);
      e.residents.splice(j, 1);
    }
  for (const uid of add) {
    const fish = s.individuals!.find((a) => a.uid === uid);
    if (!fish || taken.has(uid)) throw Error("个体不在暂养箱中");
    taken.add(uid);
    e.uids!.push(uid);
    e.residents.push(fish.kind);
    e.scores!.push(fish.score);
  }
  if ((q.swap || add.length) && e.residents.length > q.capacity)
    throw Error("容量不足");
  if (q.swap) {
    f.stock = f.stock.filter((a) => a.id !== q.after.id);
    f.stock.push({ ...q.before });
  }
  if (r.action === "upgrade") f.upgradeXP += 12;
  s.coins -= q.cost;
  f.revision++;
  f.active[i] = q.after;
  s.tankIds[i] = q.after.id;
  const t = s.tanks[i],
    relocated = t.col !== r.col || t.row !== r.row || q.swap;
  Object.assign(t, { col: r.col, row: r.row, level: q.after.level });
  // Re-plan only affected walks. Never put a paid guest back in the sales queue.
  if (relocated || r.action === "residents") {
    const map = layout(s, next.sample);
    for (const v of next.shift.people) {
      if (v.cell < 0 || v.phase === "out") continue;
      const displaced = !map.route(map.entrance, v.cell);
      if (displaced) {
        v.cell = map.entrance;
        Object.assign(v, position(v.cell));
      }
      const retarget = v.target?.index === i;
      if (retarget) {
        const free = map.stops.filter(
          (stop) =>
            stop.index === i &&
            !next.shift.people.some(
              (other) => other !== v && other.target?.cell === stop.cell,
            ),
        );
        const same = free.find((stop) => stop.cell === v.target?.cell);
        v.target = same ?? free[0] ?? null;
        if (same && !displaced && !v.path.some((p) => floor.blocked.has(p)))
          continue;
      }
      if (displaced || retarget || v.path.some((p) => floor.blocked.has(p))) {
        v.phase = v.target ? "walk" : "leave";
        v.age = 0;
        v.path = map.route(v.cell, v.target?.cell ?? map.exit)!;
        Object.assign(v, position(v.cell));
      }
    }
  }
  const rep = new Reputation(s);
  rep.refresh();
  return { ...q, next, ticket: rep.price };
}
export function commit(store: Store, r: Order) {
  const prior = store.record,
    result = plan(prior, r);
  if (!store.write(result.next)) throw Error(store.error || "保存失败");
  // Keep the live references used by the HUD, visitors and visibility checkpoints.
  Object.assign(prior.save, result.next.save);
  Object.assign(prior.shift, result.next.shift);
  store.record = prior;
  return result;
}
