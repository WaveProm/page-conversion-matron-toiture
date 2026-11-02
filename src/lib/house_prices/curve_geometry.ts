import yearlyPrices from "./yearly_prices.json" with { type: "json" };

type PriceColumn = "geneve_chf_m2" | "vaud_chf_m2";

const AXIS_PERCENT = 90;
const PEAK_PERCENT = 14;

const years = yearlyPrices.map((row) => row.year);
const firstYear = Math.min(...years);
const lastYear = Math.max(...years);
const highestPrice = Math.max(
  ...yearlyPrices.flatMap((row) => [row.geneve_chf_m2, row.vaud_chf_m2]),
);

const xOf = (year: number) =>
  ((year - firstYear) / (lastYear - firstYear)) * 100;

const yOf = (price: number) =>
  AXIS_PERCENT - (price / highestPrice) * (AXIS_PERCENT - PEAK_PERCENT);

export const CURVE_VIEW_BOX = "0 0 100 100";
export const AXIS_Y = `${AXIS_PERCENT}%`;

export const priceLine = (column: PriceColumn) => ({
  points: yearlyPrices
    .map((row) => `${xOf(row.year).toFixed(2)},${yOf(row[column]).toFixed(2)}`)
    .join(" "),
  endY: `${yOf(yearlyPrices.at(-1)?.[column] ?? 0).toFixed(2)}%`,
});
