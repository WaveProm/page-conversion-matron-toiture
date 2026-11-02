import { writeFileSync } from "node:fs";
import { flatRateDeduction } from "../src/lib/savings/tax_saving.ts";

const federalRoute =
  "https://swisstaxcalculator.estv.admin.ch/delegate/ost-integration/v1/lg-proxy/operation/c3b67379_ESTV";
const taxYear = 2026;
const ownerAge = 55;
const childAge = 12;
const firstSalaryShare = 0.6;
const concurrency = 8;
const deductibleShare = 0.3;
const genevaCommune = 125400000;

const households = {
  seul: { relationship: 1, children: 0 },
  couple0: { relationship: 2, children: 0 },
  couple1: { relationship: 2, children: 1 },
  couple2: { relationship: 2, children: 2 },
  couple3: { relationship: 2, children: 3 },
};
type OfferedHousehold = keyof typeof households;
const offeredHouseholds: readonly OfferedHousehold[] = [
  "seul",
  "couple0",
  "couple1",
  "couple2",
  "couple3",
];

const testIncomes = [
  25000, 40000, 60000, 85000, 118700, 155000, 215000, 305000, 390000, 480000,
  565000, 627300, 690000, 754481, 812000, 905000, 990000, 1057300, 1130000,
  1200000,
];
const testBudgets = [100000, 180000, 250000, 400000, 600000];
const sweepSize = 300;
const sweepIncomes = { lowest: 25000, highest: 1200000 };
const sweepBudgets = { lowest: 60000, highest: 800000 };

type FederalReply = {
  TotalNetTax: number;
  TaxableIncomeFed: number;
  TaxableIncomeCanton: number;
};

const federalCalls = new Map<string, Promise<FederalReply>>();

const pause = (milliseconds: number) =>
  new Promise((resolve) => setTimeout(resolve, milliseconds));

const requestFederal = async (
  operation: string,
  body: object,
): Promise<FederalReply> => {
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const reply = await fetch(`${federalRoute}/${operation}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    })
      .then((response) => response.json())
      .catch(() => null);
    if (reply?.response) return reply.response;
    await pause(1000);
  }
  process.stderr.write(
    `blocked: the federal calculator did not answer ${operation}\n`,
  );
  process.exit(2);
};

const postFederal = (operation: string, body: object) => {
  const key = operation + JSON.stringify(body);
  const known = federalCalls.get(key);
  if (known) return known;
  const call = requestFederal(operation, body);
  federalCalls.set(key, call);
  return call;
};

const taxpayer = (household: OfferedHousehold) => ({
  SimKey: null,
  TaxYear: taxYear,
  TaxLocationID: genevaCommune,
  Relationship: households[household].relationship,
  Confession1: 5,
  Children: Array.from({ length: households[household].children }, () => ({
    Age: childAge,
  })),
  Confession2: households[household].relationship === 2 ? 5 : 0,
});

const federalTaxOn = (
  household: OfferedHousehold,
  federalIncome: number,
  cantonalIncome: number,
) =>
  postFederal("API_calculateSimpleTaxes", {
    ...taxpayer(household),
    TaxableIncomeFed: Math.max(0, Math.round(federalIncome)),
    TaxableIncomeCanton: Math.max(0, Math.round(cantonalIncome)),
    TaxableFortune: 0,
  });

const federalTaxableIncome = async (
  household: OfferedHousehold,
  gross: number,
) => {
  const isCouple = households[household].relationship === 2;
  const firstSalary = isCouple ? Math.round(gross * firstSalaryShare) : gross;
  const reply = await postFederal("API_calculateDetailedTaxes", {
    ...taxpayer(household),
    Age1: ownerAge,
    Age2: isCouple ? ownerAge : 0,
    RevenueType1: 1,
    Revenue1: firstSalary,
    RevenueType2: isCouple ? 1 : 0,
    Revenue2: isCouple ? gross - firstSalary : 0,
    Fortune: 0,
  });
  return {
    federal: reply.TaxableIncomeFed,
    cantonal: reply.TaxableIncomeCanton,
  };
};

const federalSaving = async (
  household: OfferedHousehold,
  gross: number,
  deductibleCost: number,
) => {
  const income = await federalTaxableIncome(household, gross);
  const allowance = flatRateDeduction("GE");
  const before = await federalTaxOn(household, income.federal, income.cantonal);
  const after = await federalTaxOn(
    household,
    income.federal - Math.max(0, deductibleCost - allowance.federal),
    income.cantonal - Math.max(0, deductibleCost - allowance.cantonal),
  );
  return before.TotalNetTax - after.TotalNetTax;
};

const seededSweep = () => {
  let state = 20261102;
  const next = () => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  };
  return Array.from({ length: sweepSize }, () => ({
    household:
      offeredHouseholds[Math.floor(next() * offeredHouseholds.length)] ??
      "seul",
    income: Math.round(
      sweepIncomes.lowest *
        (sweepIncomes.highest / sweepIncomes.lowest) ** next(),
    ),
    budget:
      Math.round(
        (sweepBudgets.lowest +
          next() * (sweepBudgets.highest - sweepBudgets.lowest)) /
          1000,
      ) * 1000,
  }));
};

const plan = [
  ...offeredHouseholds.flatMap((household) =>
    testIncomes.flatMap((income) =>
      testBudgets.map((budget) => ({ household, income, budget })),
    ),
  ),
  ...seededSweep(),
];

const inParallel = async <Item, Result>(
  items: readonly Item[],
  work: (item: Item) => Promise<Result>,
): Promise<Result[]> => {
  const results: Result[] = [];
  const pending = items.entries();
  const worker = async () => {
    for (const [index, item] of pending) {
      results[index] = await work(item);
    }
  };
  await Promise.all(Array.from({ length: concurrency }, worker));
  return results;
};

const cases = await inParallel(plan, async (testCase) => ({
  ...testCase,
  federal: await federalSaving(
    testCase.household,
    testCase.income,
    testCase.budget * deductibleShare,
  ),
}));

const lines = cases.map((testCase) => JSON.stringify(testCase)).join(",\n");
writeFileSync(
  new URL("./geneve_cases.json", import.meta.url),
  `{"readOn":"${new Date().toISOString().slice(0, 10)}","canton":"GE","cases":[\n${lines}\n]}\n`,
);
process.stdout.write(
  `${cases.length} cases stored, ${federalCalls.size} federal calls\n`,
);
