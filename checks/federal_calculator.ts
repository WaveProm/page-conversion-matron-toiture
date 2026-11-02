import type { Household } from "../src/lib/savings/tax_saving.ts";
import type { Canton } from "../src/lib/savings/works.ts";

const federalRoute =
  "https://swisstaxcalculator.estv.admin.ch/delegate/ost-integration/v1/lg-proxy/operation/c3b67379_ESTV";
const attempts = 10;
const pauseBetweenAttempts = 2000;
const concurrency = 8;

type RentalValue = {
  base: number;
  ageCoefficient: number;
  communeCoefficient: number;
  index: number;
  federalShare: number;
  cantonalShare: number;
  federalRate: number;
  cantonalRate: number;
};

export const rentalValues: Record<Canton, RentalValue> = {
  VD: {
    base: 29170,
    ageCoefficient: 0.91,
    communeCoefficient: 1.02,
    index: 1.3,
    federalShare: 0.9,
    cantonalShare: 0.65,
    federalRate: 0.2,
    cantonalRate: 0.3,
  },
  GE: {
    base: 36343,
    ageCoefficient: 1,
    communeCoefficient: 1,
    index: 1.253,
    federalShare: 1,
    cantonalShare: 1,
    federalRate: 0.2,
    cantonalRate: 0.25,
  },
};

export const flatRateDeduction = (canton: Canton) => {
  const {
    base,
    ageCoefficient,
    communeCoefficient,
    index,
    federalShare,
    cantonalShare,
    federalRate,
    cantonalRate,
  } = rentalValues[canton];
  const indexed = base * ageCoefficient * communeCoefficient * index;
  return {
    rentalValueFederal: Math.round(indexed * federalShare),
    rentalValueCantonal: Math.round(indexed * cantonalShare),
    federal: Math.round(indexed * federalShare * federalRate),
    cantonal: Math.round(indexed * cantonalShare * cantonalRate),
  };
};

export const owner = {
  taxYear: 2026,
  age: 55,
  childAge: 12,
  firstSalaryShare: 0.6,
  mortgageInterest: 6000,
  rentCharges: 0,
  communes: {
    VD: { name: "Penthaz", taxLocationId: 130300000 },
    GE: { name: "Jussy", taxLocationId: 125400000 },
  },
  households: {
    seul: { relationship: 1, children: 0 },
    couple0: { relationship: 2, children: 0 },
    couple1: { relationship: 2, children: 1 },
    couple2: { relationship: 2, children: 2 },
    couple3: { relationship: 2, children: 3 },
  } satisfies Record<Household, { relationship: number; children: number }>,
};

type Tax = {
  federal: number;
  local: number;
  taxableFederal: number;
  taxableCantonal: number;
};

type BudgetEntry = Record<string, unknown> & { Ident: string };

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

const finiteNumberOf = (value: unknown): number | null =>
  typeof value === "number" && Number.isFinite(value) ? value : null;

const responseOf = (json: unknown): unknown =>
  isRecord(json) ? json.response : null;

const taxOf = (json: unknown): Tax | null => {
  const response = responseOf(json);
  if (!isRecord(response)) return null;
  const federal = finiteNumberOf(response.IncomeTaxFed);
  const canton = finiteNumberOf(response.IncomeTaxCanton);
  const city = finiteNumberOf(response.IncomeTaxCity);
  const taxableFederal = finiteNumberOf(response.TaxableIncomeFed);
  const taxableCantonal = finiteNumberOf(response.TaxableIncomeCanton);
  return federal === null ||
    canton === null ||
    city === null ||
    taxableFederal === null ||
    taxableCantonal === null
    ? null
    : { federal, local: canton + city, taxableFederal, taxableCantonal };
};

const housingIdents = [
  "MIETERTRAG",
  "IMMOUNTERHALT",
  "SCHULDZINSEN",
  "MIETAUSGABEN",
] as const;

const budgetListOf = (json: unknown): BudgetEntry[] | null => {
  const response = responseOf(json);
  if (!Array.isArray(response)) return null;
  const entries = response.flatMap((entry: unknown) =>
    isRecord(entry) && typeof entry.Ident === "string"
      ? [{ ...entry, Ident: entry.Ident }]
      : [],
  );
  const complete =
    entries.length === response.length &&
    housingIdents.every((ident) =>
      entries.some((entry) => entry.Ident === ident),
    );
  return complete ? entries : null;
};

const readFields = [
  "IncomeTaxFed",
  "IncomeTaxCanton",
  "IncomeTaxCity",
  "TaxableIncomeFed",
  "TaxableIncomeCanton",
] as const;

const numberAfter = (text: string, name: string): number | null => {
  const match = new RegExp(`"${name}":(-?\\d+(?:\\.\\d+)?)`).exec(text);
  return match ? Number(match[1]) : null;
};

const parsedOrSalvaged = (text: string): unknown => {
  try {
    return JSON.parse(text);
  } catch {
    return {
      response: Object.fromEntries(
        readFields.map((name) => [name, numberAfter(text, name)]),
      ),
    };
  }
};

const labelLanguages = ["FR", "DE", "IT", "EN"];

const pause = (milliseconds: number) =>
  new Promise((resolve) => setTimeout(resolve, milliseconds));

const postFederal = async <Reply>(
  operation: string,
  body: object,
  replyOf: (json: unknown) => Reply | null,
): Promise<Reply> => {
  for (let attempt = 0; attempt < attempts; attempt += 1) {
    const reply = await fetch(`${federalRoute}/${operation}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...body,
        Language: labelLanguages[attempt % labelLanguages.length],
      }),
    })
      .then((response) => response.text())
      .then(parsedOrSalvaged)
      .then(replyOf)
      .catch(() => null);
    if (reply !== null) return reply;
    await pause(pauseBetweenAttempts);
  }
  process.stderr.write(
    `blocked: the federal calculator did not answer ${operation}\n`,
  );
  process.exit(2);
};

const taxpayerOf = (canton: Canton, household: Household, income: number) => {
  const { relationship, children } = owner.households[household];
  const isCouple = relationship === 2;
  const firstSalary = isCouple
    ? Math.round(income * owner.firstSalaryShare)
    : income;
  return {
    SimKey: null,
    TaxYear: owner.taxYear,
    TaxLocationID: owner.communes[canton].taxLocationId,
    Relationship: relationship,
    Confession1: 5,
    Confession2: isCouple ? 5 : 0,
    Children: Array.from({ length: children }, () => ({ Age: owner.childAge })),
    Age1: owner.age,
    Age2: isCouple ? owner.age : 0,
    RevenueType1: 1,
    Revenue1: firstSalary,
    RevenueType2: isCouple ? 1 : 0,
    Revenue2: isCouple ? income - firstSalary : 0,
    Fortune: 0,
  };
};

export type FederalReading = {
  tax: number;
  taxableIncome: { federal: number; cantonal: number };
  savings: number[];
  remaining: { federal: number[]; local: number[] };
};

export const federalReadingOf = async ({
  canton,
  household,
  income,
  deductibleCosts,
}: {
  canton: Canton;
  household: Household;
  income: number;
  deductibleCosts: readonly number[];
}): Promise<FederalReading> => {
  const taxpayer = taxpayerOf(canton, household, income);
  const budgetList = await postFederal(
    "API_calculateTaxBudget",
    taxpayer,
    budgetListOf,
  );
  const deduction = flatRateDeduction(canton);
  const taxAt = (rentalValue: number, maintenance: number) => {
    const housing: Record<string, number> = {
      MIETERTRAG: rentalValue,
      IMMOUNTERHALT: Math.round(maintenance),
      SCHULDZINSEN: owner.mortgageInterest,
      MIETAUSGABEN: owner.rentCharges,
    };
    const Budget = budgetList.map((entry) => ({
      ...entry,
      Value: housing[entry.Ident] ?? entry.Value,
    }));
    return postFederal(
      "API_calculateDetailedTaxes",
      { ...taxpayer, Budget },
      taxOf,
    );
  };
  const taxesAt = async (
    federalMaintenance: number,
    cantonalMaintenance: number,
  ): Promise<Tax> => {
    const federal = await taxAt(
      deduction.rentalValueFederal,
      federalMaintenance,
    );
    const sameReading =
      deduction.rentalValueCantonal === deduction.rentalValueFederal &&
      cantonalMaintenance === federalMaintenance;
    const cantonal = sameReading
      ? federal
      : await taxAt(deduction.rentalValueCantonal, cantonalMaintenance);
    return {
      federal: federal.federal,
      local: cantonal.local,
      taxableFederal: federal.taxableFederal,
      taxableCantonal: cantonal.taxableCantonal,
    };
  };
  const atFlatRate = await taxesAt(deduction.federal, deduction.cantonal);
  const savings: number[] = [];
  const remainingFederal: number[] = [];
  const remainingLocal: number[] = [];
  for (const deductibleCost of deductibleCosts) {
    const atCost = await taxesAt(deductibleCost, deductibleCost);
    savings.push(
      Math.max(0, atFlatRate.federal - atCost.federal) +
        Math.max(0, atFlatRate.local - atCost.local),
    );
    remainingFederal.push(atCost.federal);
    remainingLocal.push(atCost.local);
  }
  return {
    tax: atFlatRate.federal + atFlatRate.local,
    taxableIncome: {
      federal: atFlatRate.taxableFederal,
      cantonal: atFlatRate.taxableCantonal,
    },
    savings,
    remaining: { federal: remainingFederal, local: remainingLocal },
  };
};

export const inParallel = async <Item, Result>(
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

export const today = () => new Date().toISOString().slice(0, 10);
