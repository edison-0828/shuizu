import type { Store, Record3D } from "../bridge/storage";
import type { Collection } from "../bridge/convert";
import { limit } from "../tanks/catalog";
import type { Prize } from "../../../src/fishing/prize";
import type { Brood } from "../../../src/breeding";
import type { Individual } from "../../../src/life/individuals";
import { duration } from "../../../src/hatchery/timeline";
const valid = (n: number, max = 191) =>
  Number.isInteger(n) && n >= 0 && n <= max;
export function validCard(p?: Prize): p is Prize {
  return (
    !!p &&
    valid(p.id) &&
    valid(p.zone ?? 0, 2) &&
    valid(p.score, 1000) &&
    [p.skill, p.colour, p.species, p.form].every((n) => valid(n, 1000))
  );
}
export function validBrood(b?: Brood): b is Brood {
  return (
    !!b &&
    Array.isArray(b.parents) &&
    b.parents.length === 2 &&
    b.parents.every((i) => valid(i)) &&
    Array.isArray(b.children) &&
    b.children.length === 3 &&
    b.children.every((c) => c && valid(c.id) && typeof c.origin === "string") &&
    Number.isFinite(b.started) &&
    b.started > 0 &&
    Number.isFinite(b.elapsed) &&
    b.elapsed >= 0 &&
    b.elapsed <= duration &&
    Number.isFinite(b.shown ?? 0) &&
    (b.shown ?? 0) >= 0 &&
    (b.shown ?? 0) <= duration
  );
}
export function addIndividual(
  s: Collection,
  data: Omit<Individual, "uid" | "at">,
) {
  const uid = s.individuals!.reduce((n, f) => Math.max(n, f.uid), 0) + 1;
  if (s.stock[data.kind] >= 1_000_000) throw Error("该花色库存已满");
  if (uid > 1e9) throw Error("个体编号已用尽");
  s.individuals!.push({ ...data, uid, at: Date.now() });
  s.stock[data.kind]++;
  return uid;
}
// A card is consumed exactly once. Swap by UID, never by species, score or page.
export function keep(s: Collection, index: number, swap?: number) {
  const p = s.pending;
  if (!validCard(p)) throw Error("没有可安置的钓获");
  const e = s.exhibits[index],
    a = s.fleet.active[index];
  let slot = -1;
  if (index !== -1) {
    if (!a || !e) throw Error("展缸不存在");
    if (e.residents.length >= limit(a, s.rank)) {
      slot = e.uids!.indexOf(swap ?? -1);
      if (slot < 0) throw Error("请选择一只原住居民移入暂养箱");
    } else if (swap !== undefined) throw Error("展缸已改变");
    else slot = e.residents.length;
  }
  const uid = addIndividual(s, {
    kind: p.id,
    score: p.score,
    source: "钓获",
    prize: { ...p },
  });
  if (e) {
    e.uids![slot] = uid;
    e.residents[slot] = p.id;
    e.scores![slot] = p.score;
    s.fleet.revision++;
  }
  delete s.pending;
  return uid;
}
export function collect(s: Collection) {
  const b = s.brood;
  if (!validBrood(b) || b.elapsed !== duration || b.shown !== duration)
    throw Error("尚未完成孵化");
  const ids = b.children.map((c) =>
    addIndividual(s, {
      kind: c.id,
      score: 0,
      source: "繁育",
      parents: b.parents.slice(),
      parentUids: b.parentUids?.slice(),
      origin: c.origin,
    }),
  );
  s.hatched = (s.hatched ?? 0) + ids.length;
  delete s.brood;
  return ids;
}
export function holdings(s: Collection) {
  const counts = Array<number>(192).fill(0);
  for (const f of s.individuals!) counts[f.kind]++;
  return counts.map((n, i) => Math.max(n, s.stock[i]));
}
// Work on a detached snapshot while the hall is suspended. Omitted keys such as
// pending and brood must also disappear from the live save on successful commit.
export class LedgerSession {
  readonly base: Record3D;
  readonly save: Collection;
  private revision: number;
  constructor(readonly store: Store) {
    if (store.readOnly || store.error)
      throw Error(store.error || "请先恢复存档");
    this.base = store.record;
    this.save = structuredClone(this.base.save);
    this.revision = this.save.fleet.revision;
  }
  commit() {
    const old = this.base;
    if (old !== this.store.record || this.revision !== old.save.fleet.revision)
      throw Error("馆藏已改变，请返回展厅");
    const next = { ...old, save: structuredClone(this.save) };
    if (!this.store.write(next)) throw Error(this.store.error || "保存失败");
    delete old.save.brood;
    delete old.save.pending;
    Object.assign(old.save, next.save);
    this.revision = old.save.fleet.revision;
    this.store.record = old;
  }
}
