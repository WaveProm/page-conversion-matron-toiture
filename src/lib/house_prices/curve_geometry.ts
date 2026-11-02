import yearlyPrices from "./yearly_prices.json" with { type: "json" };

const INDEX_INTERVALS = 5;
const YEAR_INTERVALS = 5;
const ROUND_MULTIPLIERS = [1, 2, 2.5, 5, 10];

const years = yearlyPrices.map((row) => row.year);
const firstYear = Math.min(...years);
const lastYear = Math.max(...years);
const indexValues = yearlyPrices.map(
  (row) => row.region_lemanique_index_q1_2000_100,
);
const lowestValue = Math.min(...indexValues);
const highestValue = Math.max(...indexValues);

const roundStepAbove = (step: number) => {
  const magnitude = 10 ** Math.floor(Math.log10(step));
  const multiplier = Math.min(
    ...ROUND_MULTIPLIERS.filter((round) => round * magnitude >= step),
  );
  return multiplier * magnitude;
};

const indexStep = roundStepAbove(
  (highestValue - lowestValue) / INDEX_INTERVALS,
);
const lowestTick = Math.floor(lowestValue / indexStep) * indexStep;
const highestTick = Math.ceil(highestValue / indexStep) * indexStep;
const yearStep = Math.round((lastYear - firstYear) / YEAR_INTERVALS);

const xOf = (year: number) =>
  ((year - firstYear) / (lastYear - firstYear)) * 100;

const yOf = (value: number) =>
  ((highestTick - value) / (highestTick - lowestTick)) * 100;

const hasDateOnAxis = (year: number) =>
  year === lastYear ||
  ((year - firstYear) % yearStep === 0 && lastYear - year >= yearStep / 2);

const dateAnchorOf = (year: number): "start" | "middle" | "end" => {
  if (year === firstYear) return "start";
  if (year === lastYear) return "end";
  return "middle";
};

export const CURVE_VIEW_BOX = "0 0 100 100";

export const indexTicks = Array.from(
  { length: Math.round((highestTick - lowestTick) / indexStep) + 1 },
  (_, position) => lowestTick + position * indexStep,
).map((value) => ({ value, y: `${yOf(value).toFixed(2)}%` }));

export const yearTicks = years.filter(hasDateOnAxis).map((year, position) => ({
  year,
  x: `${xOf(year).toFixed(2)}%`,
  anchor: dateAnchorOf(year),
  isKeptWhenNarrow: position % 2 === 0 || year === lastYear,
}));

export const indexLinePoints = yearlyPrices
  .map(
    (row) =>
      `${xOf(row.year).toFixed(2)},${yOf(row.region_lemanique_index_q1_2000_100).toFixed(2)}`,
  )
  .join(" ");
