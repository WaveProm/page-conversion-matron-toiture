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

const plan = cantons.flatMap((canton) =>
  households.flatMap((household) =>
    incomeGrid.map((income) => ({ canton, household, income })),
  ),
);

const rows = await inParallel(plan, async (point) => ({
  ...point,
  ...(await federalReadingOf({ ...point, deductibleCosts: deductibleGrid })),
}));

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

const cantonBlock = (canton: Canton, entry: typeof tableOf | typeof taxesOf) =>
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
};

writeFileSync(
  new URL("../src/lib/savings/tax_tables.json", import.meta.url),
  `${JSON.stringify(header, null, 2).slice(0, -2)},\n  "taxes": {\n${cantons
    .map((canton) => cantonBlock(canton, taxesOf))
    .join(",\n")}\n  },\n  "savings": {\n${cantons
    .map((canton) => cantonBlock(canton, tableOf))
    .join(",\n")}\n  }\n}\n`,
);
process.stdout.write(
  `${rows.length} income rows stored, ${deductibleGrid.length} deductible amounts each\n`,
);
