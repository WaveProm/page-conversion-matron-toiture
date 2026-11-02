import yearlyPrices from "./yearly_prices.json" with { type: "json" };

type PriceColumn = "geneve_chf_m2" | "vaud_chf_m2";

const PRICE_INTERVALS = 4;
const YEAR_INTERVALS = 5;
const ROUND_MULTIPLIERS = [1, 2, 2.5, 5, 10];

const years = yearlyPrices.map((row) => row.year);
const firstYear = Math.min(...years);
const lastYear = Math.max(...years);
const prices = yearlyPrices.flatMap((row) => [
  row.geneve_chf_m2,
  row.vaud_chf_m2,
]);
const lowestPrice = Math.min(...prices);
const highestPrice = Math.max(...prices);
const latestPrices = yearlyPrices.reduce((latest, row) =>
  row.year > latest.year ? row : latest,
);

const roundStepAbove = (step: number) => {
  const magnitude = 10 ** Math.floor(Math.log10(step));
  const multiplier = Math.min(
    ...ROUND_MULTIPLIERS.filter((round) => round * magnitude >= step),
  );
  return multiplier * magnitude;
};

const priceStep = roundStepAbove(
  (highestPrice - lowestPrice) / PRICE_INTERVALS,
);
const lowestTick = Math.floor(lowestPrice / priceStep) * priceStep;
const highestTick = Math.ceil(highestPrice / priceStep) * priceStep;
const yearStep = Math.round((lastYear - firstYear) / YEAR_INTERVALS);

const xOf = (year: number) =>
  ((year - firstYear) / (lastYear - firstYear)) * 100;

const yOf = (price: number) =>
  ((highestTick - price) / (highestTick - lowestTick)) * 100;

const hasDateOnAxis = (year: number) =>
  year === lastYear ||
  ((year - firstYear) % yearStep === 0 && lastYear - year >= yearStep / 2);

const dateAnchorOf = (year: number): "start" | "middle" | "end" => {
  if (year === firstYear) return "start";
  if (year === lastYear) return "end";
  return "middle";
};

export const CURVE_VIEW_BOX = "0 0 100 100";

export const priceTicks = Array.from(
  { length: Math.round((highestTick - lowestTick) / priceStep) + 1 },
  (_, index) => lowestTick + index * priceStep,
).map((price) => ({ price, y: `${yOf(price).toFixed(2)}%` }));

export const yearTicks = years.filter(hasDateOnAxis).map((year) => ({
  year,
  x: `${xOf(year).toFixed(2)}%`,
  anchor: dateAnchorOf(year),
}));

export const priceLine = (column: PriceColumn) => ({
  points: yearlyPrices
    .map((row) => `${xOf(row.year).toFixed(2)},${yOf(row[column]).toFixed(2)}`)
    .join(" "),
  endY: `${yOf(latestPrices[column]).toFixed(2)}%`,
});
