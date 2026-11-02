import { writeFileSync } from "node:fs";
import type { Household } from "../src/lib/savings/tax_saving.ts";
import type { Canton } from "../src/lib/savings/works.ts";
import {
  federalReadingOf,
  flatRateDeduction,
  inParallel,
  owner,
  today,
} from "./federal_calculator.ts";

const cantons: readonly Canton[] = ["VD", "GE"];
const households: readonly Household[] = [
  "seul",
  "couple0",
  "couple1",
  "couple2",
  "couple3",
];

const stepped = (from: number, to: number, step: number): number[] =>
  Array.from({ length: (to - from) / step + 1 }, (_, i) => from + i * step);

const incomeGrid = [
  ...stepped(0, 200000, 10000),
  ...stepped(220000, 400000, 20000),
  450000,
  500000,
  600000,
  700000,
  800000,
  1000000,
  1500000,
  2000000,
];
const deductibleGrid = [
  ...stepped(0, 30000, 10000),
  ...stepped(35000, 160000, 5000),
  ...stepped(170000, 200000, 10000),
  220000,
  240000,
  280000,
  320000,
  400000,
];

const referenceIncome = incomeGrid[incomeGrid.length - 1] ?? 0;
const referenceDeductibles = stepped(0, referenceIncome, 5000);

const plan = cantons.flatMap((canton) =>
  households.flatMap((household) =>
    incomeGrid.map((income) => ({ canton, household, income })),
  ),
);

const rows = await inParallel(plan, async (point) => ({
  ...point,
  ...(await federalReadingOf({ ...point, deductibleCosts: deductibleGrid })),
}));

const references = await inParallel(
  cantons.flatMap((canton) =>
    households.map((household) => ({ canton, household })),
  ),
  async (point) => ({
    ...point,
    ...(await federalReadingOf({
      ...point,
      income: referenceIncome,
      deductibleCosts: referenceDeductibles,
    })),
  }),
);

const tableOf = (canton: Canton, household: Household) =>
  rows
    .filter((row) => row.canton === canton && row.household === household)
    .map((row) => `      [${row.savings.join(",")}]`)
    .join(",\n");

const taxesOf = (canton: Canton, household: Household) =>
  rows
    .filter((row) => row.canton === canton && row.household === household)
    .map((row) => row.tax)
    .join(",");

const taxableIncomesOf = (canton: Canton, household: Household) =>
  rows
    .filter((row) => row.canton === canton && row.household === household)
    .map(
      (row) => `[${row.taxableIncome.federal},${row.taxableIncome.cantonal}]`,
    )
    .join(",");

const remainingOf = (canton: Canton, household: Household) => {
  const reference = references.find(
    (point) => point.canton === canton && point.household === household,
  );
  return reference
    ? `      [${reference.remaining.federal.join(",")}],\n      [${reference.remaining.local.join(",")}]`
    : "";
};

const cantonBlock = (
  canton: Canton,
  entry: (canton: Canton, household: Household) => string,
) =>
  `    "${canton}": {\n${households
    .map(
      (household) =>
        `      "${household}": [\n${entry(canton, household)}\n      ]`,
    )
    .join(",\n")}\n    }`;

const header = {
  readOn: today(),
  taxYear: owner.taxYear,
  ownerAge: owner.age,
  childAge: owner.childAge,
  firstSalaryShare: owner.firstSalaryShare,
  mortgageInterest: owner.mortgageInterest,
  rentCharges: owner.rentCharges,
  communes: owner.communes,
  housing: { VD: flatRateDeduction("VD"), GE: flatRateDeduction("GE") },
  incomeGrid,
  deductibleGrid,
  referenceIncome,
  referenceDeductibles,
};

writeFileSync(
  new URL("../src/lib/savings/tax_tables.json", import.meta.url),
  `${JSON.stringify(header, null, 2).slice(0, -2)},\n  "taxes": {\n${cantons
    .map((canton) => cantonBlock(canton, taxesOf))
    .join(",\n")}\n  },\n  "taxableIncomes": {\n${cantons
    .map((canton) => cantonBlock(canton, taxableIncomesOf))
    .join(",\n")}\n  },\n  "savings": {\n${cantons
    .map((canton) => cantonBlock(canton, tableOf))
    .join(",\n")}\n  },\n  "remaining": {\n${cantons
    .map((canton) => cantonBlock(canton, remainingOf))
    .join(",\n")}\n  }\n}\n`,
);
process.stdout.write(
  `${rows.length} income rows stored, ${deductibleGrid.length} deductible amounts each\n`,
);
