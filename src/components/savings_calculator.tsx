"use client";

import { type ReactNode, useEffect, useId, useState } from "react";
import { TaxTables, type TaxTablesText } from "@/components/tax_tables";
import { fillText, textValuesOf } from "@/lib/savings/format";
import {
  type InvoiceSplit,
  type People,
  peopleChoices,
  positiveAmountOf,
  savingsOf,
} from "@/lib/savings/savings";
import { askVisitorCanton } from "@/lib/savings/visitor_canton";
import type { Canton } from "@/lib/savings/works";
import styles from "./savings_calculator.module.css";

type CantonChoice = { code: Canton; label: string };

type LabelledAmount = { label: string; amount: string };

type ResultGroup = {
  heading: string;
  cash: LabelledAmount;
  deductible: LabelledAmount;
};

export type SavingsCalculatorText = {
  incomeLabel: string;
  budgetLabel: string;
  amountUnit: string;
  peopleLabel: string;
  cantonGroupLabel: string;
  resultGroups: readonly ResultGroup[];
  sum: { rows: readonly LabelledAmount[]; total: LabelledAmount };
  offer: readonly string[];
  missingAmounts: string;
  invoiceSplits: Readonly<Record<InvoiceSplit, string>>;
  detail: readonly string[];
  estimate: string;
  proofsTitle: string;
  taxTables: TaxTablesText;
};

export type SavingsCalculatorProps = {
  defaultBudget: number;
  deductibleShare: number;
  subsidisedSurface: number;
  invoiceYears: readonly number[];
  bonusAmount: number;
  installmentCount: number;
  deadline: string;
  cantons: readonly [CantonChoice, ...CantonChoice[]];
  defaultIncome: number;
  defaultPeople: People;
  text: SavingsCalculatorText;
  proofs: ReactNode;
};

const ChoiceButton = ({
  isSelected,
  onSelect,
  children,
}: {
  isSelected: boolean;
  onSelect: () => void;
  children: ReactNode;
}) => (
  <button
    type="button"
    aria-pressed={isSelected}
    onClick={onSelect}
    className="min-h-12 cursor-pointer rounded-(--calculator-radius) border border-(--calculator-line) px-2 tabular-nums hover:bg-(--calculator-wash) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--calculator-ink) aria-pressed:border-(--calculator-selected) aria-pressed:bg-(--calculator-selected) aria-pressed:text-(--calculator-on-selected)"
  >
    {children}
  </button>
);

const AmountField = ({
  label,
  unit,
  step,
  value,
  onChange,
}: {
  label: string;
  unit: string;
  step: number;
  value: string;
  onChange: (value: string) => void;
}) => {
  const fieldId = useId();
  return (
    <div>
      <label htmlFor={fieldId} className="block text-sm">
        {label}
      </label>
      <div className="mt-2 flex min-h-12 items-center gap-2 rounded-(--calculator-radius) border border-(--calculator-line) px-3 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-(--calculator-ink)">
        <span aria-hidden="true" className="text-(--calculator-muted)">
          {unit}
        </span>
        <input
          id={fieldId}
          type="number"
          min={0}
          step={step}
          inputMode="numeric"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="w-full min-w-0 bg-transparent tabular-nums outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
        />
      </div>
    </div>
  );
};

export const SavingsCalculator = ({
  defaultBudget,
  deductibleShare,
  subsidisedSurface,
  invoiceYears,
  bonusAmount,
  installmentCount,
  deadline,
  cantons,
  defaultIncome,
  defaultPeople,
  text,
  proofs,
}: SavingsCalculatorProps) => {
  const [typedIncome, setTypedIncome] = useState(String(defaultIncome));
  const [typedBudget, setTypedBudget] = useState(String(defaultBudget));
  const [people, setPeople] = useState(defaultPeople);
  const [clickedCanton, setClickedCanton] = useState<Canton | null>(null);
  const [answeredCanton, setAnsweredCanton] = useState<Canton | null>(null);

  useEffect(() => {
    void askVisitorCanton().then(setAnsweredCanton);
  }, []);

  const canton =
    cantons.find(({ code }) => code === (clickedCanton ?? answeredCanton)) ??
    cantons[0];
  const income = positiveAmountOf(typedIncome);
  const budget = positiveAmountOf(typedBudget);
  const savings =
    income === null || budget === null
      ? null
      : savingsOf({
          budget,
          deductibleShare,
          subsidisedSurface,
          invoiceYears,
          bonusAmount,
          installmentCount,
          canton: canton.code,
          income,
          people,
        });
  const values = savings
    ? textValuesOf({
        savings,
        invoiceYears,
        invoiceSplits: text.invoiceSplits,
        bonusAmount,
        installmentCount,
        deadline,
      })
    : {};

  return (
    <section
      className={`${styles.root} @container flex flex-col gap-10 leading-normal`}
    >
      <div className="flex flex-col gap-5">
        <div className="grid gap-5 @xl:grid-cols-2">
          <AmountField
            label={text.incomeLabel}
            unit={text.amountUnit}
            step={100}
            value={typedIncome}
            onChange={setTypedIncome}
          />
          <AmountField
            label={text.budgetLabel}
            unit={text.amountUnit}
            step={1000}
            value={typedBudget}
            onChange={setTypedBudget}
          />
        </div>

        <fieldset className="min-w-0">
          <legend className="text-sm">{text.peopleLabel}</legend>
          <div className="mt-2 grid grid-cols-5 gap-2">
            {peopleChoices.map((choice) => (
              <ChoiceButton
                key={choice}
                isSelected={choice === people}
                onSelect={() => setPeople(choice)}
              >
                {choice}
              </ChoiceButton>
            ))}
          </div>
        </fieldset>

        <fieldset aria-label={text.cantonGroupLabel} className="min-w-0">
          <div className="grid grid-cols-2 gap-2">
            {cantons.map(({ code, label }) => (
              <ChoiceButton
                key={code}
                isSelected={code === canton.code}
                onSelect={() => setClickedCanton(code)}
              >
                {label}
              </ChoiceButton>
            ))}
          </div>
        </fieldset>
      </div>

      <div aria-live="polite" className="flex flex-col gap-6">
        {savings ? (
          <>
            <dl className="grid gap-6 @xl:grid-cols-2 @xl:gap-8">
              {text.resultGroups.map(({ heading, cash, deductible }) => (
                <div key={heading} className="last:text-(--calculator-muted)">
                  <dt className="font-medium">{fillText(heading, values)}</dt>
                  <dd className="mt-4 text-[length:clamp(2.25rem,15cqw,3rem)] leading-none font-medium tracking-tight whitespace-nowrap tabular-nums">
                    <span className="mb-1 block text-sm leading-normal font-normal tracking-normal">
                      {cash.label}
                    </span>{" "}
                    {fillText(cash.amount, values)}
                  </dd>
                  <dd className="mt-4 text-2xl leading-none font-medium tracking-tight whitespace-nowrap tabular-nums">
                    <span className="mb-1 block text-sm leading-normal font-normal tracking-normal">
                      {deductible.label}
                    </span>{" "}
                    {fillText(deductible.amount, values)}
                  </dd>
                </div>
              ))}
            </dl>
            <dl className="flex flex-col gap-2 border-t border-(--calculator-line) pt-4 tabular-nums">
              {text.sum.rows.map(({ label, amount }) => (
                <div
                  key={label}
                  className="flex items-baseline justify-between gap-4"
                >
                  <dt>{label}</dt>
                  <dd className="whitespace-nowrap">
                    {fillText(amount, values)}
                  </dd>
                </div>
              ))}
              <div className="flex items-baseline justify-between gap-4 border-t border-(--calculator-line) pt-2 font-medium">
                <dt>{text.sum.total.label}</dt>
                <dd className="whitespace-nowrap">
                  {fillText(text.sum.total.amount, values)}
                </dd>
              </div>
            </dl>
            <p className="text-sm text-(--calculator-muted)">{text.estimate}</p>
            <ul className="flex flex-col gap-1">
              {text.offer.map((line) => (
                <li key={line}>{fillText(line, values)}</li>
              ))}
            </ul>
          </>
        ) : (
          <p className="text-lg">{text.missingAmounts}</p>
        )}
      </div>

      {savings ? (
        <div className="flex flex-col gap-1 text-xs text-(--calculator-muted)">
          {text.detail.map((line) => (
            <p key={line}>{fillText(line, values)}</p>
          ))}
        </div>
      ) : null}

      <details>
        <summary className="cursor-pointer font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--calculator-ink)">
          {text.proofsTitle}
        </summary>
        <div className="mt-4 space-y-3 text-sm leading-relaxed text-(--calculator-muted) [&_a]:text-(--calculator-ink) [&_a]:underline [&_a]:underline-offset-2 [&_h3]:mt-8 [&_h3]:font-medium [&_h3]:text-(--calculator-ink)">
          {proofs}
          <TaxTables
            canton={canton.code}
            cantonLabel={canton.label}
            people={people}
            text={text.taxTables}
          />
        </div>
      </details>
    </section>
  );
};
