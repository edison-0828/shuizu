import { schoolIncome } from "./economy";
import type { Tank } from "./hall";
export const bayHeight = 130;
export const milestones = [3, 5, 10, 15, 20, 25, 30];
export function extensions(rank = 1) {
  let n = 0;
  while (n < milestones.length && rank >= milestones[n]) n++;
  return n;
}
export const capacity = (tank: Tank, rank = 1) =>
  tank.level + 2 + extensions(rank);
export const slots = (rank = 1) => 14 + 7 * extensions(rank);
export const schoolBonus = schoolIncome;

export class FloorCamera {
  offset = 0;
  overview = false;
  pan?: { id: number; origin: number; y: number; x: number; dragged: boolean };
  edge?: { x: number; y: number; id: number };
  constructor(readonly extent: () => number) {}
  get zoom() {
    return 638 / (638 + this.extent());
  }
  jump(y: number) {
    this.offset = Math.max(0, Math.min(this.extent(), y));
    this.overview = false;
  }
  focus(row: number) {
    this.jump(row * 26 + 222 - 365);
  }
  start(id: number, y: number, x = -100) {
    this.pan = { id, y, x, dragged: false, origin: this.offset };
  }
  drag(id: number, y: number) {
    if (this.pan?.id !== id) return false;
    if (Math.abs(this.pan.y - y) > 5) this.pan.dragged = true;
    this.jump(this.pan.origin + this.pan.y - y);
    return true;
  }
  release() {
    this.pan = undefined;
    this.edge = undefined;
  }
}
