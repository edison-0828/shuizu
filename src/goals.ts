import type { Ledger } from "./hall";
import { speciesCount, total, baseId } from "./catalog";
import { discovered } from "./fishing/prize";
import { dailyScale, medalRewards } from "./economy";

// IDs are persisted independently of the display order.
export const tracks = [
  {
    key: "catch",
    title: "出海钓鱼",
    daily: "成功钓起 3 尾鱼，放生也算",
    goal: 3,
    gold: 8,
    metric: "累计钓获",
    steps: [3, 20, 60, 150],
    icon: "boat",
  },
  {
    key: "book",
    title: "图鉴收集",
    daily: "钓到或育成 2 种生物，已收录也算",
    goal: 2,
    gold: 7,
    metric: "图鉴物种",
    steps: [3, 6, 9, total],
    icon: "book",
  },
  {
    key: "breed",
    title: "繁育新生",
    daily: "从繁育室领取 3 只新伙伴",
    goal: 3,
    gold: 10,
    metric: "育成尾数",
    steps: [3, 15, 45, 120],
    icon: "egg",
  },
  {
    key: "decor",
    title: "展厅造景",
    daily: "让游客拍下 3 张造景照",
    goal: 3,
    gold: 6,
    metric: "全馆美观纪录",
    steps: [35, 90, 200, 400],
    icon: "build",
  },
  {
    key: "sales",
    title: "开馆迎客",
    daily: "全馆累计售出 25 张门票",
    goal: 25,
    gold: 6,
    metric: "累计售票",
    steps: [50, 300, 1500, 6000],
    icon: "ticket",
  },
] as const;
export type Track = (typeof tracks)[number]["key"];
export function dateKey(now: Date) {
  return now.getFullYear() * 10000 + (now.getMonth() + 1) * 100 + now.getDate();
}
function today(day: number, rank: number) {
  return {
    day,
    scale: dailyScale(rank),
    species: [] as number[],
    progress: { catch: 0, book: 0, breed: 0, decor: 0, sales: 0 },
    claimed: [] as string[],
  };
}
export type JournalData = {
  daily: ReturnType<typeof today>;
  caught: number;
  beauty: number;
  medals: string[];
};
export type Award = {
  id: string;
  amount: number;
  earned: boolean;
  claimed: boolean;
};
function award(
  id: string,
  amount: number,
  earned: boolean,
  claims: string[],
): Award {
  return { id, amount, earned, claimed: claims.includes(id) };
}
export const ready = (a: Award) => a.earned && !a.claimed;
export class Journal {
  readonly data: JournalData;
  open = false;
  medals = false;
  lastGain = 0;
  flash = 0;
  private check = 0;
  private cached?: ReturnType<Journal["snapshot"]>;
  constructor(
    private save: Ledger,
    private persist: () => void,
    beauty: number,
    private clock = () => new Date(),
  ) {
    const initial = !save.journal;
    this.data = save.journal ??= {
      daily: today(dateKey(clock()), save.rank ?? 1),
      caught: save.best?.filter(Boolean).length ?? 0,
      beauty,
      medals: [],
    };
    const changed = this.roll();
    if (initial || changed || this.data.beauty < beauty) {
      this.beauty(beauty);
      persist();
    }
  }
  private roll() {
    const day = dateKey(this.clock());
    if (day <= this.data.daily.day) return false;
    this.cached = undefined;
    this.data.daily = today(day, this.save.rank ?? 1);
    this.flash = 0;
    return true;
  }
  tick(dt: number) {
    this.flash = Math.max(0, this.flash - dt);
    if ((this.check -= dt) > 0) return;
    this.check = 1;
    if (this.roll()) this.persist();
  }
  offlineSales(count: number) {
    this.roll();
    this.data.daily.progress.sales += count;
    this.cached = undefined;
  }
  beauty(points: number) {
    this.cached = undefined;
    this.data.beauty = Math.max(points, this.data.beauty);
  }
  // Gameplay persists the event and its source transaction together.
  record(key: Exclude<Track, "book">, ids: number[] = []) {
    this.roll();
    this.cached = undefined;
    const d = this.data.daily;
    d.progress[key] += key === "breed" ? ids.length : 1;
    if (key === "catch") this.data.caught++;
    for (const id of ids) {
      const species = baseId(id);
      if (!d.species.includes(species)) d.species.push(species);
    }
    d.progress.book = d.species.length;
  }
  get lifetime() {
    return {
      catch: this.data.caught,
      book: speciesCount(discovered(this.save)),
      breed: this.save.hatched,
      decor: this.data.beauty,
      sales: this.save.tickets,
    };
  }
  private snapshot() {
    const d = this.data.daily,
      life = this.lifetime;
    const rows = tracks.map((t) => {
      const count = d.progress[t.key],
        value = life[t.key];
      return {
        key: t.key,
        count,
        value,
        daily: award(t.key, t.gold * d.scale, count >= t.goal, d.claimed),
        medals: t.steps.map((n, i) =>
          award(t.key + "-" + n, medalRewards[i], value >= n, this.data.medals),
        ),
      };
    });
    const done = rows.filter((r) => r.daily.earned).length;
    const chest = award("chest", 8 * d.scale, done === rows.length, d.claimed);
    const daily = [...rows.map((r) => r.daily), chest],
      medals = rows.flatMap((r) => r.medals);
    return {
      day: d.day,
      rows,
      done,
      chest,
      daily,
      medals,
      available: daily.filter(ready).length + medals.filter(ready).length,
    };
  }
  get summary() {
    return (this.cached ??= this.snapshot());
  }
  get report() {
    return {
      ...this.summary,
      tab: this.medals ? "medals" : "daily",
      open: this.open,
    };
  }
  get available() {
    return this.summary.available;
  }
  show() {
    if (this.roll()) this.persist();
    this.open = true;
    this.flash = 0;
    const r = this.report;
    this.medals = !r.daily.some(ready) && r.medals.some(ready);
  }
  claim(id?: string) {
    if (this.roll()) {
      this.persist();
      return 0;
    }
    const r = this.report;
    const pool = this.medals ? r.medals : r.daily;
    const claims = this.medals ? this.data.medals : this.data.daily.claimed;
    let sum = 0;
    for (const a of pool)
      if (ready(a) && (!id || id === a.id)) {
        claims.push(a.id);
        sum += a.amount;
      }
    if (sum) {
      this.cached = undefined;
      this.lastGain = sum;
      this.flash = 1.5;
      this.save.coins += sum;
      this.persist();
    }
    return sum;
  }
}
