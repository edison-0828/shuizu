import { total, kinds } from "../catalog";
import type { Ledger } from "../hall";
// Previous builds stored a rare morph at species + 12, including pending rewards.
export function upgradeCatalog(s: Ledger) {
  const old = s.catalogSize ?? (s.stock.length <= 24 ? 12 : total);
  const move = (id: number) => (id >= old ? id - old + total : id);
  if (old < total) {
    const inventory = Array(kinds.length).fill(0);
    s.stock.forEach((v, k) => (inventory[move(k)] = v));
    s.stock = inventory;
    for (const e of s.exhibits ?? []) e.residents = e.residents.map(move);
    if (s.best) {
      const best = Array(kinds.length).fill(null);
      s.best.forEach((p, i) => {
        if (p) best[move(i)] = { ...p, id: move(p.id) };
      });
      s.best = best;
    }
    if (s.heldScores)
      s.heldScores = Object.fromEntries(
        Object.entries(s.heldScores).map(([id, list]) => [move(+id), list]),
      );
    if (s.pending) s.pending = { ...s.pending, id: move(s.pending.id) };
    if (s.brood) {
      s.brood.parents = s.brood.parents.map(move);
      for (const child of s.brood.children) child.id = move(child.id);
    }
  }
  s.catalogSize = total;
  s.stock = kinds.map((_, i) => s.stock[i] ?? 0);
  if (s.best) s.best = kinds.map((_, i) => s.best![i] ?? null);
  return s;
}
