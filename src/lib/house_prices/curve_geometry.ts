import yearlyPrices from "./yearly_prices.json" with { type: "json" };

type PriceColumn = "geneve_chf_m2" | "vaud_chf_m2";

const PRICE_STEP = 1000;
const YEAR_STEP = 5;
const CLOSEST_YEARS_APART = 2;

const years = yearlyPrices.map((row) => row.year);
const firstYear = Math.min(...years);
const lastYear = Math.max(...years);
const prices = yearlyPrices.flatMap((row) => [
  row.geneve_chf_m2,
  row.vaud_chf_m2,
]);
const lowestTick = Math.floor(Math.min(...prices) / PRICE_STEP) * PRICE_STEP;
const highestTick = Math.ceil(Math.max(...prices) / PRICE_STEP) * PRICE_STEP;
const latestPrices = yearlyPrices.reduce((latest, row) =>
  row.year > latest.year ? row : latest,
);

const xOf = (year: number) =>
  ((year - firstYear) / (lastYear - firstYear)) * 100;

const yOf = (price: number) =>
  ((highestTick - price) / (highestTick - lowestTick)) * 100;

const hasDateOnAxis = (year: number) =>
  year === firstYear ||
  year === lastYear ||
  (year % YEAR_STEP === 0 &&
    Math.min(year - firstYear, lastYear - year) >= CLOSEST_YEARS_APART);

export const CURVE_VIEW_BOX = "0 0 100 100";

export const priceTicks = Array.from(
  { length: (highestTick - lowestTick) / PRICE_STEP + 1 },
  (_, index) => lowestTick + index * PRICE_STEP,
).map((price) => ({ price, y: `${yOf(price).toFixed(2)}%` }));

export const yearTicks = years
  .filter(hasDateOnAxis)
  .map((year) => ({ year, x: `${xOf(year).toFixed(2)}%` }));

export const priceLine = (column: PriceColumn) => ({
  points: yearlyPrices
    .map((row) => `${xOf(row.year).toFixed(2)},${yOf(row[column]).toFixed(2)}`)
    .join(" "),
  endY: `${yOf(latestPrices[column]).toFixed(2)}%`,
});
