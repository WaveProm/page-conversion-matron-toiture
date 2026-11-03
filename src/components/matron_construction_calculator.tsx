import { SavingsCalculator } from "@/components/savings_calculator";
import { matronConstructionOffer } from "@/lib/savings/matron_construction_offer";

export const MatronConstructionCalculator = () => (
  <SavingsCalculator {...matronConstructionOffer} />
);
