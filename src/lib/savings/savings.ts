import { type Household, taxSavingOn } from "./tax_saving.ts";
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

export const positiveAmountOf = (typed: string): number | null => {
  const amount = Number(typed);
  return Number.isFinite(amount) && amount > 0 ? amount : null;
};

export type InvoiceSplit = "oneInvoice" | "perYear";

export type Savings = {
  beforeDeadline: number;
  afterDeadline: number;
  invoiceSplit: InvoiceSplit;
  cashBeforeDeadline: number;
  cashAfterDeadline: number;
  installment: number;
  taxSaved: number;
  subsidy: number;
  deductibleCost: number;
  plusValue: number;
  remaining: number;
};

const bestInvoiceSplit = ({
  canton,
  household,
  income,
  deductibleCost,
  invoiceYears,
}: {
  canton: Canton;
  household: Household;
  income: number;
  deductibleCost: number;
  invoiceYears: readonly number[];
}): { invoiceSplit: InvoiceSplit; taxSaving: number } => {
  const oneInvoice = taxSavingOn({ canton, household, income, deductibleCost });
  if (invoiceYears.length < 2) {
    return { invoiceSplit: "oneInvoice", taxSaving: oneInvoice };
  }
  const perYear =
    invoiceYears.length *
    taxSavingOn({
      canton,
      household,
      income,
      deductibleCost: deductibleCost / invoiceYears.length,
    });
  return perYear > oneInvoice
    ? { invoiceSplit: "perYear", taxSaving: perYear }
    : { invoiceSplit: "oneInvoice", taxSaving: oneInvoice };
};

export const savingsOf = ({
  budget,
  deductibleShare,
  subsidisedSurface,
  invoiceYears,
  bonusAmount,
  installmentCount,
  canton,
  income,
  people,
}: {
  budget: number;
  deductibleShare: number;
  subsidisedSurface: number;
  invoiceYears: readonly number[];
  bonusAmount: number;
  installmentCount: number;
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
  const { invoiceSplit, taxSaving } = bestInvoiceSplit({
    canton,
    household: householdOfPeople[people],
    income,
    deductibleCost: insulation.deductibleCost,
    invoiceYears,
  });
  const beforeDeadline = roundDown(insulation.subsidy + taxSaving);
  const afterDeadline = roundDown(insulation.subsidy);
  return {
    beforeDeadline,
    afterDeadline,
    invoiceSplit,
    cashBeforeDeadline: beforeDeadline + bonusAmount,
    cashAfterDeadline: afterDeadline + bonusAmount,
    installment: budget / installmentCount,
    taxSaved: beforeDeadline - afterDeadline,
    subsidy: afterDeadline,
    deductibleCost: roundDown(insulation.deductibleCost),
    plusValue: roundDown(transformation.plusValue),
    remaining: roundDown(budget - beforeDeadline),
  };
};
