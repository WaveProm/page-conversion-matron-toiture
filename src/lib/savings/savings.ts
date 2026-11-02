import { type Household, taxSavingOn, yearlyTaxOn } from "./tax_saving.ts";
import {
  type Canton,
  roofInsulation,
  roofTransformationWithVolume,
} from "./works.ts";

export const peopleChoices = ["1", "2", "3", "4", "5+"] as const;

export type People = (typeof peopleChoices)[number];

export const householdOfPeople: Record<People, Household> = {
  "1": "seul",
  "2": "couple0",
  "3": "couple1",
  "4": "couple2",
  "5+": "couple3",
};

export const roundDown = (amount: number): number =>
  Math.floor(amount / 100) * 100;

export const enteredAmountOf = (
  typed: string,
  minimum: number,
): number | null => {
  const amount = Number(typed);
  return amount >= minimum && amount <= Number.MAX_SAFE_INTEGER ? amount : null;
};

export type Savings = {
  beforeDeadline: number;
  afterDeadline: number;
  deductibleCost: number;
  invoiceYearsTax: number;
};

export const taxSavingOnInvoices = ({
  canton,
  people,
  income,
  deductibleCost,
  invoiceCount,
}: {
  canton: Canton;
  people: People;
  income: number;
  deductibleCost: number;
  invoiceCount: number;
}): number =>
  invoiceCount *
  taxSavingOn({
    canton,
    household: householdOfPeople[people],
    income,
    deductibleCost: deductibleCost / invoiceCount,
  });

export const savingsOf = ({
  budget,
  deductibleShare,
  subsidisedSurface,
  invoiceYears,
  canton,
  income,
  people,
}: {
  budget: number;
  deductibleShare: number;
  subsidisedSurface: number;
  invoiceYears: readonly number[];
  canton: Canton;
  income: number;
  people: People;
}): Savings => {
  const transformation = roofTransformationWithVolume({
    cost: budget,
    deductibleShare,
  });
  const insulation = roofInsulation({
    canton,
    cost: transformation.deductibleCost,
    surface: subsidisedSurface,
  });
  const taxSavingOn = (invoiceCount: number) =>
    taxSavingOnInvoices({
      canton,
      people,
      income,
      deductibleCost: insulation.deductibleCost,
      invoiceCount,
    });
  const taxSaving = Math.max(
    taxSavingOn(1),
    taxSavingOn(Math.max(1, invoiceYears.length)),
  );
  return {
    beforeDeadline: roundDown(insulation.subsidy + taxSaving),
    afterDeadline: roundDown(insulation.subsidy),
    deductibleCost: roundDown(insulation.deductibleCost),
    invoiceYearsTax: roundDown(
      invoiceYears.length *
        yearlyTaxOn({ canton, household: householdOfPeople[people], income }),
    ),
  };
};
