// Coin prices are fixed by what is bought, never by the player's wallet.
export const startingCoins = 36;
export const gearCost = (level: number) =>
  [240, 30, 135, 680, 3200][level] ?? 0;
export const upgradeCost = (level: number) => [0, 60, 320][level] ?? 0;
export function buildCost(count: number, wing: number) {
  const n = Math.max(0, count - (wing ? 1 : 2));
  return 90 + 45 * n + 10 * n * n + wing * 150;
}
const projects: Record<number, number> = {
  3: 90,
  5: 320,
  10: 2400,
  15: 7000,
  20: 15000,
  25: 26000,
  30: 42000,
};
export const expansionCost = (rank: number) => projects[rank] ?? 0;
export const reward = (rank: number) =>
  expansionCost(rank) ? 0 : 10 + 5 * rank;
export const arrivalInterval = (wing: number, stocked: boolean) =>
  wing ? (stocked ? 10 : 35) : 2.5;
export const legacyCredit = (rank: number) =>
  Math.floor(Math.max(0, rank - 4) ** 3 * 0.85);
export const xpGoal = (rank: number) => {
  const n = rank - 1;
  return 12 * n + 6 * n * n + legacyCredit(rank);
};
export const levelIncome = (rank = 1) => Math.floor(rank / 5);
export const schoolIncome = (count: number) =>
  Math.floor(Math.sqrt(Math.max(0, count - 6) / 4));
export const varietyIncome = (types: number) =>
  Math.max(0, Math.floor((types - 2) / 2));
export const exhibitIncome = (occupiedLevels: number) =>
  Math.round(Math.sqrt(4 + 4 * Math.max(0, occupiedLevels - 2)) - 2);
export const ticketPremium = (popularity: number) =>
  Math.floor(Math.min(100, popularity) / 20);
export const traffic = (popularity: number, expansions: number) =>
  1 + 0.006 * popularity + 0.025 * expansions;
export const sceneryHeatLimit = 3;
export function decorBenefits(points: number) {
  return {
    fee: [80, 200, 400, 600].filter((n) => points >= n).length,
    popularity: Math.min(18, Math.floor(Math.sqrt(points) * 0.8)),
  };
}
export const floorPrices = [0, 30, 50, 75, 120, 180];
export const furniturePrices = [12, 32, 65, 20, 55, 105, 16, 45, 90];

// Daily purse: 45 gold at opening, capped below one minute of developed-hall sales.
export const dailyScale = (rank: number) =>
  [1, 2, 4, 7, 10, 14][Math.min(5, Math.floor(rank / 5))];
export const medalRewards = [8, 25, 85, 300];

// Eight hours at the unattended rate equals two minutes of normal arrivals.
export const offlineLimit = 8 * 3600,
  offlineSlowdown = 240;
export const stampCoins = [5, 7, 8, 9, 10, 12, 16];
export const stampBonus = (index: number, rng: () => number) =>
  index === 2
    ? 4 + Math.floor(5 * rng())
    : index === 6
      ? 8 + Math.floor(9 * rng())
      : 0;
