import readings from "./tax_tables.json" with { type: "json" };
import type { Canton } from "./works.ts";

export type Household = keyof (typeof readings.savings)[Canton];

export const taxReadings = {
  readOn: readings.readOn,
  taxYear: readings.taxYear,
};

const positionOf = (
  grid: readonly number[],
  at: number,
): { index: number; share: number } => {
  const last = grid.length - 1;
  const upper = grid.findIndex((knot) => at <= knot);
  if (upper <= 0) return { index: upper < 0 ? last : 0, share: 0 };
  const [lower = 0, higher = 0] = grid.slice(upper - 1, upper + 1);
  return { index: upper - 1, share: (at - lower) / (higher - lower) };
};

const cellOf = (
  table: readonly (readonly number[])[],
  row: number,
  column: number,
) => table[row]?.[column] ?? 0;

export const yearlyTaxOn = ({
  canton,
  household,
  income,
}: {
  canton: Canton;
  household: Household;
  income: number;
}): number => {
  const taxes = readings.taxes[canton][household];
  const row = positionOf(readings.incomeGrid, income);
  const lower = taxes[row.index] ?? 0;
  const higher = taxes[row.index + 1] ?? lower;
  return lower + row.share * (higher - lower);
};

export const taxSavingOn = ({
  canton,
  household,
  income,
  deductibleCost,
}: {
  canton: Canton;
  household: Household;
  income: number;
  deductibleCost: number;
}): number => {
  const table = readings.savings[canton][household];
  const row = positionOf(readings.incomeGrid, income);
  const column = positionOf(readings.deductibleGrid, deductibleCost);
  const between = (first: number, second: number, share: number) =>
    first + share * (second - first);
  const atLowerIncome = between(
    cellOf(table, row.index, column.index),
    cellOf(table, row.index, column.index + 1),
    column.share,
  );
  const atHigherIncome = between(
    cellOf(table, row.index + 1, column.index),
    cellOf(table, row.index + 1, column.index + 1),
    column.share,
  );
  return between(atLowerIncome, atHigherIncome, row.share);
};
