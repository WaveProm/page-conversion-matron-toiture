import readings from "./tax_tables.json" with { type: "json" };
import type { Canton } from "./works.ts";

export type Household = keyof typeof readings.federalTax;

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

const rentalValues: Record<Canton, RentalValue> = {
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

const interpolateAt = (
  knots: readonly number[],
  amounts: readonly number[],
  at: number,
): number => {
  const [firstKnot = 0] = knots;
  const [firstAmount = 0] = amounts;
  if (at <= firstKnot) return firstAmount;
  const upper = knots.findIndex((knot) => at <= knot);
  const from = upper < 0 ? knots.length - 2 : upper - 1;
  const [lowerKnot = 0, upperKnot = 0] = knots.slice(from, from + 2);
  const [lowerAmount = 0, upperAmount = 0] = amounts.slice(from, from + 2);
  const share = (at - lowerKnot) / (upperKnot - lowerKnot);
  return lowerAmount + share * (upperAmount - lowerAmount);
};

const taxOn = (
  canton: Canton,
  household: Household,
  federalIncome: number,
  cantonalIncome: number,
): number =>
  interpolateAt(
    readings.taxGrid,
    readings.federalTax[household],
    federalIncome,
  ) +
  interpolateAt(
    readings.taxGrid,
    readings.localTax[canton][household],
    cantonalIncome,
  );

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
  const { federal, cantonal } = readings.taxableIncome[canton][household];
  const deduction = flatRateDeduction(canton);
  const federalIncome = interpolateAt(readings.grossGrid, federal, income);
  const cantonalIncome = interpolateAt(readings.grossGrid, cantonal, income);
  return (
    taxOn(canton, household, federalIncome, cantonalIncome) -
    taxOn(
      canton,
      household,
      federalIncome - Math.max(0, deductibleCost - deduction.federal),
      cantonalIncome - Math.max(0, deductibleCost - deduction.cantonal),
    )
  );
};

export const taxTablesOf = (canton: Canton, household: Household) => {
  const { federal, cantonal } = readings.taxableIncome[canton][household];
  const federalTax = readings.federalTax[household];
  const localTax = readings.localTax[canton][household];
  return {
    taxableIncome: readings.grossGrid.map((gross, index) => ({
      gross,
      federal: federal[index] ?? 0,
      cantonal: cantonal[index] ?? 0,
    })),
    tax: readings.taxGrid.map((income, index) => ({
      income,
      federal: federalTax[index] ?? 0,
      local: localTax[index] ?? 0,
    })),
  };
};

export const taxReadings = {
  readOn: readings.readOn,
  taxYear: readings.taxYear,
  ownerAge: readings.ownerAge,
  childAge: readings.childAge,
  communes: readings.communes,
  maintenanceAllowances: readings.maintenanceAllowances,
};
