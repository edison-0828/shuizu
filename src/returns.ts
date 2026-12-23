import type { Ledger } from "./hall";
import type { Reputation } from "./appeal";
import type { Journal } from "./goals";
import { extensions } from "./expansion";
import { wingOf, wingCount, wings } from "./ranks";
import {
  arrivalInterval,
  traffic,
  ticketPremium,
  offlineLimit,
  offlineSlowdown,
  stampCoins,
  stampBonus,
  dailyScale,
} from "./economy";

// Local civil days remain adjacent over month boundaries and daylight saving changes.
export function civilDay(ms: number) {
  const d = new Date(ms);
  return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000;
}

export type Statement = {
  at: number;
  seconds: number;
  worked: number;
  halls: number;
  price: number;
  tickets: number;
  today: number;
  income: number;
};
type Stamp = {
  day: number;
  streak: number;
  amount: number;
  bonus: number;
  badge?: number;
};
export type ReturnData = {
  seen: number;
  carry: number;
  latest?: Statement;
  stamp?: Stamp;
  badges: number[];
};

export function estimate(s: Ledger, rep: Reputation) {
  // Only durable popularity survives the trip away. No synthetic guests or photos.
  const popularity = Math.min(100, rep.display.appeal + rep.decor.popularity);
  const premium = ticketPremium(popularity);
  const price = rep.base + premium + rep.decor.fee;
  const decor = rep.decor.fee + premium - ticketPremium(rep.display.appeal);
  const halls = wingCount(s.rank ?? 1);
  const stocked = new Set(
    s.tanks.filter((_, i) => s.exhibits[i]?.residents.length).map(wingOf),
  );
  let arrivals = 0;
  for (let i = 0; i < halls; i++)
    arrivals += 1 / arrivalInterval(i, stocked.has(i));
  const rate =
    (arrivals * traffic(popularity, extensions(s.rank))) / offlineSlowdown;
  return { halls, price, decor, premium, rate };
}
export class Returns {
  readonly data: ReturnData;
  open = false;
  pending = false;
  flash = 0;
  private poll = 0;
  private current: number;
  constructor(
    private s: Ledger,
    private rep: Reputation,
    private journal: Journal,
    private persist: () => void,
    private now = () => Date.now(),
  ) {
    const ms = now();
    this.current = civilDay(ms);
    this.data = s.returns ??= { seen: ms, carry: 0, badges: [] };
  }
  mark(ms = this.now()) {
    this.data.seen = Math.max(this.data.seen, ms);
  }
  resume() {
    const now = this.now(),
      d = this.data,
      start = d.seen;
    this.current = civilDay(now);
    this.flash = 0;
    if (now <= start) return;
    const seconds = (now - start) / 1000;
    this.mark(now);
    const worked = Math.min(seconds, offlineLimit);
    const { halls, rate, price, premium, decor } = estimate(this.s, this.rep);
    const sold = (span: number) => Math.floor(d.carry + rate * span + 1e-10);
    const tickets = sold(worked);
    const midnight = new Date(now).setHours(0, 0, 0, 0);
    const today =
      tickets - sold(Math.max(0, Math.min(worked, (midnight - start) / 1000)));
    d.carry = Math.max(0, d.carry + worked * rate - tickets);
    const income = price * tickets;
    this.s.tickets += tickets;
    this.s.coins += income;
    this.s.premium = (this.s.premium ?? 0) + tickets * premium;
    this.s.decorIncome = (this.s.decorIncome ?? 0) + tickets * decor;
    this.s.press = Math.max(0, (this.s.press ?? 0) - Math.floor(seconds / 8));
    this.s.decorBuzz = Math.max(
      0,
      (this.s.decorBuzz ?? 0) - Math.floor(seconds / 10),
    );
    this.journal.offlineSales(today);
    if (seconds >= 60 || tickets) {
      d.latest = {
        at: now,
        seconds: Math.floor(seconds),
        worked: Math.floor(worked),
        halls,
        price,
        tickets,
        today,
        income,
      };
      this.pending = true;
    }
    this.persist();
  }
  tick(dt: number) {
    this.flash = Math.max(0, this.flash - dt);
    if ((this.poll -= dt) <= 0) {
      this.current = civilDay(this.now());
      this.poll = 1;
    }
  }
  get signed() {
    return (this.data.stamp?.day ?? -Infinity) >= this.current;
  }
  get streak() {
    const last = this.data.stamp;
    return last && last.day >= this.current - 1 ? last.streak : 0;
  }
  get index() {
    return (this.streak - Number(this.signed)) % 7;
  }
  get scale() {
    return dailyScale(this.s.rank ?? 1);
  }
  get report() {
    return {
      open: this.open,
      pending: this.pending,
      signed: this.signed,
      streak: this.streak,
      day: this.index + 1,
      scale: this.scale,
      ...this.data,
    };
  }
  show() {
    this.pending = false;
    this.open = true;
    this.current = civilDay(this.now());
  }
  sign(rng = Math.random) {
    this.current = civilDay(this.now());
    if (this.signed || this.current < civilDay(this.data.seen)) return;
    const day = this.index,
      streak = this.streak + 1;
    const bonus = stampBonus(day, rng) * this.scale;
    const amount = stampCoins[day] * this.scale + bonus;
    const stamp: Stamp = { day: this.current, streak, amount, bonus };
    if (day === 6) {
      const pool = wings
        .map((_, i) => i)
        .filter((i) => !this.data.badges.includes(i));
      if (pool.length) {
        stamp.badge = pool[Math.floor(rng() * pool.length)];
        this.data.badges.push(stamp.badge);
      }
    }
    this.s.coins += amount;
    this.data.stamp = stamp;
    this.flash = 2;
    this.persist();
    return stamp;
  }
}
