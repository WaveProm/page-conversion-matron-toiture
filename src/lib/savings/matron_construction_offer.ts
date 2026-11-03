import { type People, type Savings, savingsOf } from "./savings.ts";
import { defaultCanton } from "./visitor_canton.ts";

export type SavingsOffer = {
  defaultBudget: number;
  deductibleShare: number;
  subsidisedSurface: number;
  invoiceYears: readonly number[];
  defaultIncome: number;
  defaultPeople: People;
};

const defaultBudget = 344000;
const deductibleAtDefaultBudget = 100000;

export const matronConstructionOffer: SavingsOffer = {
  defaultBudget,
  deductibleShare: deductibleAtDefaultBudget / defaultBudget,
  subsidisedSurface: 0,
  invoiceYears: [2027, 2028],
  defaultIncome: 118700,
  defaultPeople: "3",
};

export const defaultSavingsOf = (offer: SavingsOffer): Savings =>
  savingsOf({
    budget: offer.defaultBudget,
    deductibleShare: offer.deductibleShare,
    subsidisedSurface: offer.subsidisedSurface,
    invoiceYears: offer.invoiceYears,
    canton: defaultCanton,
    income: offer.defaultIncome,
    people: offer.defaultPeople,
  });
