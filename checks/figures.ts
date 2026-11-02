import { isDeepStrictEqual } from "node:util";
import {
  householdOfPeople,
  type People,
  peopleChoices,
  roundDown,
  savingsOf,
} from "../src/lib/savings/savings.ts";
import {
  flatRateDeduction,
  type Household,
  taxReadings,
  taxSavingOn,
} from "../src/lib/savings/tax_saving.ts";
import {
  type Canton,
  roofInsulation,
  roofTransformationWithVolume,
} from "../src/lib/savings/works.ts";
import genevaStore from "./geneve_cases.json" with { type: "json" };
import vaudStore from "./vaud_cases.json" with { type: "json" };

const tolerance = 300;
const deductibleShareOfStoredCases = 0.3;
const defaultBudget = 344000;
const defaultDeductibleShare = 100000 / 344000;
const defaultSubsidisedSurface = 150;
const defaultInvoiceYears = [2027, 2028];
const defaultBonusAmount = 2500;
const defaultInstallmentCount = 5;
const defaultIncome = 118700;
const defaultPeople: People = "3";
const expectedDefaults: Record<
  Canton,
  {
    cashBefore: number;
    deductible: number;
    cashAfter: number;
    tax: number;
    subsidy: number;
    cecb: number;
    installment: number;
  }
> = {
  VD: {
    cashBefore: 22900,
    deductible: 94000,
    cashAfter: 8500,
    tax: 14400,
    subsidy: 6000,
    cecb: 2500,
    installment: 68800,
  },
  GE: {
    cashBefore: 34500,
    deductible: 79000,
    cashAfter: 23500,
    tax: 11000,
    subsidy: 21000,
    cecb: 2500,
    installment: 68800,
  },
};

type StoredCase = {
  household: string;
  income: number;
  budget: number;
  federal: number;
};

type FiguresCase = Omit<StoredCase, "household"> & {
  canton: Canton;
  household: Household;
};

const households: readonly Household[] = [
  "seul",
  "seul1",
  "couple0",
  "couple1",
  "couple2",
  "couple3",
];

const failures: string[] = [];

const check = (isHolding: boolean, failure: string) => {
  if (!isHolding) failures.push(failure);
};

const say = (line: string) => {
  process.stdout.write(`${line}\n`);
};

const casesOf = (
  canton: Canton,
  stored: readonly StoredCase[],
): FiguresCase[] =>
  stored.flatMap(({ household, ...rest }) => {
    const known = households.find((name) => name === household);
    check(known !== undefined, `${canton}: unknown household ${household}`);
    return known ? [{ ...rest, canton, household: known }] : [];
  });

const peopleOf = (household: Household): People | undefined =>
  peopleChoices.find((people) => householdOfPeople[people] === household);

const exactSavingOf = ({ canton, household, income, budget }: FiguresCase) =>
  taxSavingOn({
    canton,
    household,
    income,
    deductibleCost: roofTransformationWithVolume({
      cost: budget,
      deductibleShare: deductibleShareOfStoredCases,
    }).deductibleCost,
  });

const gapOf = (figuresCase: FiguresCase) =>
  exactSavingOf(figuresCase) - figuresCase.federal;

const holdsThroughSavings = (figuresCase: FiguresCase, people: People) => {
  const { canton, income, budget } = figuresCase;
  const savings = savingsOf({
    budget,
    deductibleShare: deductibleShareOfStoredCases,
    subsidisedSurface: 0,
    invoiceYears: [],
    bonusAmount: 0,
    installmentCount: 1,
    canton,
    income,
    people,
  });
  return (
    savings.beforeDeadline === roundDown(exactSavingOf(figuresCase)) &&
    savings.afterDeadline === 0
  );
};

const runCanton = (canton: Canton, cases: readonly FiguresCase[]) => {
  say("");
  say(
    `${canton} | household | people | cases | largest gap | beyond ${tolerance}`,
  );
  for (const household of households) {
    const ofHousehold = cases.filter((item) => item.household === household);
    if (ofHousehold.length === 0) continue;
    const gaps = ofHousehold.map((item) => Math.abs(gapOf(item)));
    const beyond = ofHousehold.filter(
      (item) => Math.abs(gapOf(item)) > tolerance,
    );
    const people = peopleOf(household);
    say(
      `${canton} | ${household} | ${people ?? "not offered"} | ${ofHousehold.length} | ${Math.round(Math.max(...gaps))} | ${beyond.length}`,
    );
    for (const item of beyond) {
      say(
        `  beyond: ${item.household} income ${item.income} budget ${item.budget} federal ${item.federal} gap ${Math.round(gapOf(item))}`,
      );
    }
    check(
      beyond.length === 0,
      `${canton} ${household}: ${beyond.length} case(s) beyond ${tolerance}`,
    );
    if (people) {
      const drifted = ofHousehold.filter(
        (item) => !holdsThroughSavings(item, people),
      );
      check(
        drifted.length === 0,
        `${canton} ${household}: savingsOf differs from taxSavingOn on ${drifted.length} case(s)`,
      );
    }
  }
};

say(
  `Federal calculator, tax year ${taxReadings.taxYear}, tables read on ${taxReadings.readOn}.`,
);
say(`Vaud cases read on ${vaudStore.readOn}: ${vaudStore.cases.length}.`);
say(`Genève cases read on ${genevaStore.readOn}: ${genevaStore.cases.length}.`);

runCanton("VD", casesOf("VD", vaudStore.cases));
runCanton("GE", casesOf("GE", genevaStore.cases));

say("");
for (const canton of ["VD", "GE"] as const) {
  const deduction = flatRateDeduction(canton);
  check(
    isDeepStrictEqual(deduction, taxReadings.maintenanceAllowances[canton]),
    `${canton}: flat-rate deduction differs from the readings`,
  );
  const savings = savingsOf({
    budget: defaultBudget,
    deductibleShare: defaultDeductibleShare,
    subsidisedSurface: defaultSubsidisedSurface,
    invoiceYears: defaultInvoiceYears,
    bonusAmount: defaultBonusAmount,
    installmentCount: defaultInstallmentCount,
    canton,
    income: defaultIncome,
    people: defaultPeople,
  });
  const { subsidy, deductibleCost } = roofInsulation({
    canton,
    cost: roofTransformationWithVolume({
      cost: defaultBudget,
      deductibleShare: defaultDeductibleShare,
    }).deductibleCost,
    surface: defaultSubsidisedSurface,
  });
  const taxSavingOfDefaults = (cost: number) =>
    taxSavingOn({
      canton,
      household: householdOfPeople[defaultPeople],
      income: defaultIncome,
      deductibleCost: cost,
    });
  const oneInvoice = taxSavingOfDefaults(deductibleCost);
  const perYear =
    defaultInvoiceYears.length *
    taxSavingOfDefaults(deductibleCost / defaultInvoiceYears.length);
  const shown = {
    cashBefore: savings.cashBeforeDeadline,
    deductible: savings.deductibleCost,
    cashAfter: savings.cashAfterDeadline,
    tax: savings.taxSaved,
    subsidy: savings.subsidy,
    cecb: defaultBonusAmount,
    installment: savings.installment,
  };
  say(
    `Default inputs, ${canton}: cash before ${shown.cashBefore}, deductible ${shown.deductible}, cash after ${shown.cashAfter}, tax ${shown.tax}, subsidy ${shown.subsidy}, CECB ${shown.cecb}, installment ${shown.installment}, split ${savings.invoiceSplit}, one invoice ${Math.round(oneInvoice)}, one invoice per year ${Math.round(perYear)}.`,
  );
  check(
    shown.tax + shown.subsidy + shown.cecb === shown.cashBefore,
    `${canton}: the rows ${shown.tax}, ${shown.subsidy} and ${shown.cecb} do not add up to ${shown.cashBefore}`,
  );
  check(
    savings.beforeDeadline ===
      roundDown(subsidy + Math.max(oneInvoice, perYear)),
    `${canton}: default before ${savings.beforeDeadline} is not the subsidy plus the best split`,
  );
  check(
    isDeepStrictEqual(shown, expectedDefaults[canton]),
    `${canton}: defaults ${JSON.stringify(shown)}, expected ${JSON.stringify(expectedDefaults[canton])}`,
  );
}

const rulesExamples: readonly (readonly [Canton, number, number])[] = [
  ["VD", 6000, 94000],
  ["GE", 21000, 79000],
];
for (const [canton, subsidy, deductibleCost] of rulesExamples) {
  const insulation = roofInsulation({ canton, cost: 100000, surface: 150 });
  check(
    insulation.subsidy === subsidy &&
      insulation.deductibleCost === deductibleCost,
    `${canton}: rules.md section 8 gives ${subsidy} and ${deductibleCost}, the port ${insulation.subsidy} and ${insulation.deductibleCost}`,
  );
}

say("");
if (failures.length > 0) {
  say(`FAILED: ${failures.length} point(s).`);
  for (const failure of failures) say(failure);
  process.exit(1);
}
say(
  `PASSED: 0 case beyond CHF ${tolerance} in Vaud and in Genève across the five household values.`,
);
