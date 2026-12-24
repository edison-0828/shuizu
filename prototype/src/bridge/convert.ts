import { limit } from "../tanks/catalog";
import { checkFloor } from "../tanks/geometry";
import { type Installed, install } from "../tanks/catalog";
import { upgradeCatalog } from "../../../src/life/migration";
import { extensions } from "../../../src/expansion";
import { wingCount } from "../../../src/ranks";
import { validateItems } from "../building/grid";

export type Collection = Installed;
function check(ok: unknown, message: string): asserts ok {
  if (!ok) throw Error(message);
}
const int = (v: number, max = Number.MAX_SAFE_INTEGER, min = 0) =>
  Number.isSafeInteger(v) && v >= min && v <= max;
// JSON is the ownership boundary. All migrations act exclusively on this copy.
export function convert(raw: string | null, sample = false) {
  check(raw, "未发现同源存档，请导入 JSON 或体验示例馆");
  let s: Collection;
  try {
    s = JSON.parse(raw);
  } catch {
    throw Error("JSON 损坏，请重新导出");
  }
  check(s && typeof s === "object", "没有可读取的馆藏");
  const version = (s as Collection & { version?: number }).version;
  check(
    (version === undefined || version === 1) &&
      [undefined, 12, 48].includes(s.catalogSize),
    "不支持的存档版本",
  );
  check(
    int(s.coins) &&
      Array.isArray(s.stock) &&
      s.stock.length <= 192 &&
      s.stock.every((n) => int(n, 1000000)),
    "金币或库存异常",
  );
  check(
    Array.isArray(s.tanks) &&
      s.tanks.length <= 500 &&
      Array.isArray(s.exhibits) &&
      s.exhibits.length === s.tanks.length,
    "展缸与居民列表不匹配，请从原版重新导出",
  );
  const notes: string[] = [];
  const old = s.catalogSize ?? (s.stock.length <= 24 ? 12 : 48);
  if (old === 12) {
    check(
      !s.individuals?.length && s.stock.length <= 24,
      "旧版物种表与个体档案不匹配",
    );
    notes.push("已按旧表转换异色编号");
  }
  upgradeCatalog(s);
  s.rank ??= 1;
  s.wing ??= 0;
  s.tickets ??= 0;
  s.photos ??= 0;
  check(
    int(s.rank, 30, 1) && int(s.wing, wingCount(s.rank!) - 1),
    "展厅等级异常",
  );
  for (const n of [
    s.tickets,
    s.photos,
    s.press ?? 0,
    s.decorBuzz ?? 0,
    s.rests ?? 0,
    s.premium ?? 0,
    s.starPhotos ?? 0,
    s.decorIncome ?? 0,
  ])
    check(int(n), "经营统计异常");
  const last = 10 + 5 * extensions(s.rank);
  s.tankIds ??= s.tanks.map((_, i) => "T" + (i + 1));
  check(
    Array.isArray(s.tankIds) &&
      s.tankIds.length === s.tanks.length &&
      s.tankIds.every((id) => typeof id === "string" && /^T[0-9]+$/.test(id)) &&
      new Set(s.tankIds).size === s.tanks.length,
    "展缸编号异常",
  );
  install(s, sample);
  const legacy = !s.individuals;
  s.individuals ??= [];
  check(Array.isArray(s.individuals), "个体列表损坏");
  const records = new Map(s.individuals.map((f) => [f.uid, f]));
  let next = 1;
  for (const f of s.individuals) {
    check(
      int(f.uid, 1e9, 1) &&
        int(f.kind, 191) &&
        int(f.score, 1000) &&
        records.get(f.uid) === f,
      "重复或损坏的个体编号 " + f.uid,
    );
    next = Math.max(next, f.uid + 1);
  }
  const used = new Set<number>(),
    occupied = new Set<number>();
  const reserved = new Set(s.exhibits.flatMap((e) => e.uids ?? []));
  s.tanks.forEach((t, i) => {
    const wing = t.wing ?? 0,
      id = s.tankIds[i],
      e = s.exhibits[i];
    if (!s.wide) t.col += 8;
    check(
      int(wing, wingCount(s.rank!) - 1) &&
        int(t.col, 27, 1) &&
        int(t.row, last - 2, 3) &&
        int(t.level, 5, 1),
      id + " 越界或等级无效",
    );
    checkFloor(t, s.fleet.active[i], last, wing, occupied, new Set());
    if (sample && i === 0 && !e.decor) {
      e.decor = Array.from({ length: 18 }, (_, j) => ({
        kind: [2, 1, 0, 4, 5, 3][j % 6],
        size: 1.04 + 0.44 * Math.cos(j * 2.5),
        x: (j + 0.5) / 18,
        y: 0.64 + 0.047 * Math.sin(j * 2.5),
      }));
    }
    e.decor ??= [];
    e.scores ??= [];
    e.uids ??= [];
    check(
      Array.isArray(e.decor) &&
        e.decor.length <= 500 &&
        e.decor.every(
          (d) =>
            int(d.kind, 5) &&
            [d.x, d.y, d.size].every(Number.isFinite) &&
            d.x >= 0 &&
            d.x <= 1 &&
            d.y >= 0 &&
            d.y <= 1 &&
            d.size > 0 &&
            d.size <= 3,
        ),
      id + " 造景异常",
    );
    check(
      Array.isArray(e.residents) &&
        Array.isArray(e.scores) &&
        Array.isArray(e.uids) &&
        e.scores.length <= e.residents.length &&
        e.uids.length <= e.residents.length,
      id + " 个体条目数量异常",
    );
    if (e.residents.length > limit(s.fleet.active[i], s.rank))
      notes.push(id + " 超容，已完整保留");
    e.residents.forEach((kind, j) => {
      const uid = e.uids![j],
        score = e.scores![j] ?? records.get(uid)?.score ?? 0;
      check(int(kind, 191) && int(score, 1000), id + " 物种或评分异常");
      let fish = records.get(uid);
      if (uid == null) {
        const candidates = s.individuals!.filter(
          (f) =>
            !reserved.has(f.uid) &&
            !used.has(f.uid) &&
            f.kind === kind &&
            f.score === score,
        );
        check(candidates.length <= 1, id + " 缺失 UID，存在多个相同个体");
        while (reserved.has(next)) next++;
        fish = candidates[0] ?? {
          uid: next++,
          kind,
          score,
          source: "旧档迁入",
        };
        notes.push(id + " 第 " + (j + 1) + " 位映射至 #" + fish.uid);
      } else
        check(
          int(uid, 1e9, 1) && !used.has(uid),
          id + " 重复或无效 UID " + uid,
        );
      if (!fish) {
        check(legacy, id + " 找不到个体 #" + uid);
        fish = { uid, kind, score, source: "旧档迁入" };
      }
      check(
        fish.kind === kind && fish.score === score,
        id + " 个体与档案不符 #" + fish.uid,
      );
      if (!records.has(fish.uid)) {
        s.individuals!.push(fish);
        records.set(fish.uid, fish);
      }
      used.add(fish.uid);
      e.uids![j] = fish.uid;
      e.scores![j] = score;
    });
  });
  if (legacy) {
    const remaining = s.stock.slice();
    for (const k of [0, 2, 1, 0, 1, 2]) remaining[k]++;
    for (const f of s.individuals) remaining[f.kind]--;
    check(
      remaining.reduce((sum, n) => sum + Math.max(n, 0), 0) < 100000,
      "库存异常",
    );
    remaining.forEach((n, kind) => {
      for (let j = 0; j < n; j++) {
        while (records.has(next)) next++;
        s.individuals!.push({
          uid: next++,
          kind,
          score: s.heldScores?.[kind]?.[j] ?? 0,
          source: "旧档迁入",
        });
      }
    });
  }
  s.wide = true;
  for (const [w, room] of Object.entries(s.rooms ?? {})) {
    check(
      int(+w, wingCount(s.rank!) - 1) &&
        room &&
        Array.isArray(room.items) &&
        room.tiles,
      "装修记录异常",
    );
    check(
      int(room.base, 5) &&
        Object.entries(room.tiles).every(
          ([p, k]) => int(+p, 29 * (last + 1) - 1) && int(k, 5),
        ),
      "地板记录异常",
    );
    if (room.owned)
      check(
        Array.isArray(room.owned.floors) &&
          room.owned.floors.every((k) => int(k, 5)) &&
          Array.isArray(room.owned.counts) &&
          room.owned.counts.every((n) => int(n)),
        "本厅家具库存异常",
      );
    for (const item of room.items) {
      check(
        int(item.kind, 8) && int(item.col, 28) && int(item.row, last),
        "家具越界",
      );
    }
    for (const p of validateItems(room.items, last)) {
      const key = +w * 2000 + p;
      check(!occupied.has(key), "家具重叠或越界");
      occupied.add(key);
    }
  }
  return {
    save: s,
    notes,
    count: used.size,
    reserve: s.individuals.length - used.size,
  };
}
