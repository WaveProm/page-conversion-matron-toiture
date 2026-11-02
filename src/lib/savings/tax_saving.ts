import readings from "./tax_tables.json" with { type: "json" };
import type { Canton } from "./works.ts";

export type Household = keyof (typeof readings.savings)[Canton];

export const taxReadings = {
  readOn: readings.readOn,
  taxYear: readings.taxYear,
};

type Position = { index: number; share: number };

const positionOf = (grid: readonly number[], at: number): Position => {
  const upper = grid.findIndex((knot) => at <= knot);
  const from = upper < 0 ? grid.length - 2 : Math.max(0, upper - 1);
  const [lower = 0, higher = 0] = grid.slice(from, from + 2);
  return { index: from, share: (at - lower) / (higher - lower) };
};

const heldWithinGrid = ({ index, share }: Position): Position => ({
  index,
  share: Math.min(1, Math.max(0, share)),
});

const between = (first: number, second: number, share: number) =>
  first + share * (second - first);

const lineAt = (values: readonly number[], { index, share }: Position) =>
  between(values[index] ?? 0, values[index + 1] ?? 0, share);

const cellOf = (
  table: readonly (readonly number[])[],
  row: number,
  column: number,
) => table[row]?.[column] ?? 0;

const topDeductible =
  readings.deductibleGrid[readings.deductibleGrid.length - 1] ?? 0;

type Owner = { canton: Canton; household: Household; income: number };

const incomePositionOf = (income: number) =>
  positionOf(readings.incomeGrid, income);

export const yearlyTaxOn = ({ canton, household, income }: Owner): number =>
  Math.max(
    0,
    lineAt(readings.taxes[canton][household], incomePositionOf(income)),
  );

const taxableIncomesOf = ({ canton, household, income }: Owner) => {
  const rows = readings.taxableIncomes[canton][household];
  const position = incomePositionOf(income);
  return {
    federal: lineAt(
      rows.map(([federal = 0]) => federal),
      position,
    ),
    cantonal: lineAt(
      rows.map(([, cantonal = 0]) => cantonal),
      position,
    ),
  };
};

const savingWithinGrid = (
  { canton, household, income }: Owner,
  deductibleCost: number,
): number => {
  const table = readings.savings[canton][household];
  const row = heldWithinGrid(incomePositionOf(income));
  const column = heldWithinGrid(
    positionOf(readings.deductibleGrid, deductibleCost),
  );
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

const remainingTaxBeyondGrid = (owner: Owner, deductibleCost: number) => {
  const [federalReference = [], localReference = []] =
    readings.remaining[owner.canton][owner.household];
  const reference = taxableIncomesOf({
    ...owner,
    income: readings.referenceIncome,
  });
  const taxable = taxableIncomesOf(owner);
  const remainingOf = (values: readonly number[], shift: number) => {
    const at = deductibleCost + shift;
    const grid = readings.referenceDeductibles;
    if (at < topDeductible) {
      const [first = 0, second = 0] = grid;
      const step = second - first;
      const atTop = lineAt(values, positionOf(grid, topDeductible));
      const pastTop = lineAt(values, positionOf(grid, topDeductible + step));
      return atTop + ((atTop - pastTop) / step) * (topDeductible - at);
    }
    const position = positionOf(grid, at);
    return Math.max(0, lineAt(values, heldWithinGrid(position)));
  };
  return (
    remainingOf(federalReference, reference.federal - taxable.federal) +
    remainingOf(localReference, reference.cantonal - taxable.cantonal)
  );
};

export const taxSavingOn = ({
  canton,
  household,
  income,
  deductibleCost,
}: Owner & { deductibleCost: number }): number => {
  const owner = { canton, household, income };
  const withinGrid = savingWithinGrid(owner, deductibleCost);
  if (deductibleCost <= topDeductible) return withinGrid;
  const beyond =
    withinGrid +
    remainingTaxBeyondGrid(owner, topDeductible) -
    remainingTaxBeyondGrid(owner, deductibleCost);
  return Math.min(yearlyTaxOn(owner), Math.max(withinGrid, beyond));
};
