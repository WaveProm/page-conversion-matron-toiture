import { SavingsCalculator } from "@/components/savings_calculator";

const defaultBudget = 344000;
const deductibleAtDefaultBudget = 100000;
const subsidisedSurface = 0;

export const MatronConstructionCalculator = () => (
  <SavingsCalculator
    defaultBudget={defaultBudget}
    deductibleShare={deductibleAtDefaultBudget / defaultBudget}
    subsidisedSurface={subsidisedSurface}
    invoiceYears={[2027, 2028]}
    defaultIncome={118700}
    defaultPeople="3"
  />
);
