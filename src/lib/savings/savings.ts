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

export const incomeOf = (typed: string): number | null => {
  const income = Number(typed);
  return Number.isFinite(income) && income > 0 ? income : null;
};

export type Savings = {
  beforeDeadline: number;
  afterDeadline: number;
  lost: number;
  subsidy: number;
  deductibleCost: number;
  plusValue: number;
  remaining: number;
};

export const savingsOf = ({
  budget,
  deductibleShare,
  subsidisedSurface,
  canton,
  income,
  people,
}: {
  budget: number;
  deductibleShare: number;
  subsidisedSurface: number;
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
  const taxSaving = taxSavingOn({
    canton,
    household: householdOfPeople[people],
    income,
    deductibleCost: insulation.deductibleCost,
  });
  const beforeDeadline = roundDown(insulation.subsidy + taxSaving);
  const afterDeadline = roundDown(insulation.subsidy);
  return {
    beforeDeadline,
    afterDeadline,
    lost: beforeDeadline - afterDeadline,
    subsidy: afterDeadline,
    deductibleCost: roundDown(insulation.deductibleCost),
    plusValue: roundDown(transformation.plusValue),
    remaining: roundDown(budget - beforeDeadline),
  };
};
