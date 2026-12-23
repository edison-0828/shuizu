import type { Ledger } from "../hall";
import type { Prize } from "../fishing/prize";

export type Individual = {
  uid: number;
  kind: number;
  score: number;
  source: "开馆赠送" | "旧档迁入" | "钓获" | "繁育";
  at?: number;
  prize?: Prize;
  parents?: number[];
  parentUids?: number[];
  origin?: string;
};
export function register(
  s: Ledger,
  kind: number,
  source: Individual["source"],
  data: Partial<
    Pick<Individual, "prize" | "score" | "parents" | "origin" | "parentUids">
  > = {},
) {
  const items = (s.individuals ??= []);
  const uid = items.length + 1;
  items.push({
    uid,
    kind,
    source,
    score: data.prize?.score ?? 0,
    at: source === "旧档迁入" || source === "开馆赠送" ? undefined : Date.now(),
    ...data,
  });
  return uid;
}
// Existing saves have per-slot scores but no identity or capture dates.
export function restoreIndividuals(s: Ledger, starters: number[]) {
  if (s.individuals) return;
  s.individuals = [];
  const remaining = s.stock.slice();
  for (const k of starters) remaining[k]++;
  const fresh = !s.stock.some(Boolean);
  function restore(k: number, score: number) {
    remaining[k]--;
    return register(s, k, fresh ? "开馆赠送" : "旧档迁入", { score });
  }
  for (const e of s.exhibits)
    e.uids = e.residents.map((k, i) => restore(k, e.scores?.[i] ?? 0));
  remaining.forEach((n, k) => {
    for (let j = 0; j < n; j++) restore(k, s.heldScores?.[k]?.[j] ?? 0);
  });
}
export function locations(s: Ledger) {
  const slots = new Map<number, number>();
  s.exhibits.forEach((e, i) => e.uids?.forEach((uid) => slots.set(uid, i)));
  return slots;
}
export function reservedId(s: Ledger, k: number, score: number) {
  const slots = locations(s);
  return s.individuals?.find(
    (a) => a.kind === k && a.score === score && !slots.has(a.uid),
  )?.uid;
}
