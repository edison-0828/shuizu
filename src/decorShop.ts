import { floorPrices, furniturePrices } from "./economy";
import type { Interior } from "./interior";
export type Inventory = { floors: number[]; counts: number[] };
const count = (room: Interior, k: number) =>
  room.items.filter((a) => a.kind === k).length;
// The visible items and tiles in a legacy room have already been paid for.
export function inventory(room: Interior): Inventory {
  return (room.owned ??= {
    floors: Array.from(new Set([0, room.base, ...Object.values(room.tiles)])),
    counts: furniturePrices.map((_, k) => count(room, k)),
  });
}
export function quote(room: Interior, category: number, choice: number) {
  const stock = inventory(room);
  if (category === 0)
    return stock.floors.includes(choice) ? 0 : floorPrices[choice];
  return count(room, choice) < stock.counts[choice]
    ? 0
    : furniturePrices[choice];
}
// One edit can place at most one extra object or unlock one floor pattern.
export function purchase(before: Interior, after: Interior) {
  const stock = inventory(after);
  let cost = 0;
  for (const k of new Set([after.base, ...Object.values(after.tiles)])) {
    if (!stock.floors.includes(k)) {
      stock.floors.push(k);
      cost += floorPrices[k];
    }
  }
  if (after.items.length > before.items.length) {
    const k = after.items[after.items.length - 1].kind;
    if (count(after, k) > stock.counts[k]) {
      stock.counts[k]++;
      cost += furniturePrices[k];
    }
  }
  return cost;
}
