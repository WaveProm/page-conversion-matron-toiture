import yearlyPrices from "./yearly_prices.json" with { type: "json" };

export type PriceColumn = "geneve_chf_m2" | "vaud_chf_m2";

const YEAR_INTERVALS = 5;
const MILESTONE_STEPS = [2500, 5000, 7500, 10000];

const years = yearlyPrices.map((row) => row.year);
const firstYear = Math.min(...years);
const lastYear = Math.max(...years);
const yearStep = Math.round((lastYear - firstYear) / YEAR_INTERVALS);
const latestPrices = yearlyPrices.reduce((latest, row) =>
  row.year > latest.year ? row : latest,
);

const xOf = (year: number) =>
  ((year - firstYear) / (lastYear - firstYear)) * 100;

const milestoneStepOf = (highestPrice: number) =>
  MILESTONE_STEPS.find((step) => step * 2 >= highestPrice) ??
  Math.ceil(highestPrice / 20000) * 10000;

const hasDateOnAxis = (year: number) =>
  year === lastYear ||
  ((year - firstYear) % yearStep === 0 && lastYear - year >= yearStep / 2);

const dateAnchorOf = (year: number): "start" | "middle" | "end" => {
  if (year === firstYear) return "start";
  if (year === lastYear) return "end";
  return "middle";
};

export const CURVE_VIEW_BOX = "0 0 100 100";

export const yearTicks = years.filter(hasDateOnAxis).map((year, position) => ({
  year,
  x: `${xOf(year).toFixed(2)}%`,
  anchor: dateAnchorOf(year),
  isKeptWhenNarrow: position % 2 === 0 || year === lastYear,
}));

export const latestPriceOf = (column: PriceColumn) => latestPrices[column];

export const priceCurve = (column: PriceColumn) => {
  const step = milestoneStepOf(
    Math.max(...yearlyPrices.map((row) => row[column])),
  );
  const yOf = (price: number) => (1 - price / (2 * step)) * 100;

  const points = yearlyPrices
    .map((row) => `${xOf(row.year).toFixed(2)},${yOf(row[column]).toFixed(2)}`)
    .join(" ");

  return {
    points,
    area: `${points} ${xOf(lastYear).toFixed(2)},100 ${xOf(firstYear).toFixed(2)},100`,
    milestones: [0, step, 2 * step].map((price) => ({
      price,
      y: `${yOf(price).toFixed(2)}%`,
    })),
  };
};
