import { SavingsCalculator } from "@/components/savings_calculator";

const defaultBudget = 344000;
const deductibleAtDefaultBudget = 100000;
const subsidisedSurface = 0;
const bonusAmount = 2500;
const deadline = "2029-01-01";

export const MatronConstructionCalculator = () => (
  <SavingsCalculator
    defaultBudget={defaultBudget}
    deductibleShare={deductibleAtDefaultBudget / defaultBudget}
    subsidisedSurface={subsidisedSurface}
    invoiceYears={[2027, 2028]}
    bonusAmount={bonusAmount}
    installmentCount={5}
    deadline={deadline}
    cantons={[
      { code: "VD", label: "Vaud" },
      { code: "GE", label: "Genève" },
    ]}
    defaultIncome={118700}
    defaultPeople="3"
    text={{
      incomeLabel: "Revenu annuel de votre foyer",
      budgetLabel: "Votre budget",
      amountUnit: "CHF",
      peopleLabel: "Personnes dans votre foyer",
      cantonGroupLabel: "Canton",
      resultHeading: "Plus vous commencez tôt, plus vous économisez.",
      resultColumns: {
        deductible: "Déductibles de vos revenus",
        cash: "Vos économies cash",
      },
      resultRows: [
        {
          label: "Vos travaux en 2027 et 2028",
          deductible: { prefix: "jusqu'à", amount: "{deductibleCost}" },
          cash: { prefix: "jusqu'à", amount: "{beforeDeadline}" },
        },
        {
          label: "Vos travaux en 2028",
          deductible: { prefix: "jusqu'à", amount: "{deductibleCost}" },
          cash: { prefix: "jusqu'à", amount: "{oneInvoiceBeforeDeadline}" },
        },
        {
          label: "Vos travaux dès 2029",
          deductible: { amount: "CHF 0" },
          cash: { amount: "{afterDeadline}" },
        },
      ],
      missingAmounts:
        "Indiquez votre revenu et votre budget pour obtenir votre résultat.",
    }}
  />
);
