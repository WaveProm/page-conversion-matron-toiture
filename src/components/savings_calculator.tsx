"use client";

import { type ReactNode, useEffect, useId, useState } from "react";
import { TaxTables, type TaxTablesText } from "@/components/tax_tables";
import { fillText, formatChf, textValuesOf } from "@/lib/savings/format";
import {
  type InvoiceSplit,
  incomeOf,
  type People,
  peopleChoices,
  savingsOf,
} from "@/lib/savings/savings";
import { askVisitorCanton } from "@/lib/savings/visitor_canton";
import type { Canton } from "@/lib/savings/works";
import styles from "./savings_calculator.module.css";

type CantonChoice = { code: Canton; label: string };

type DetailLine = { line: string; source?: ReactNode };

export type SavingsCalculatorText = {
  incomeLabel: string;
  incomeUnit: string;
  peopleLabel: string;
  cantonGroupLabel: string;
  beforeDeadlineLabel: string;
  afterDeadlineLabel: string;
  missingIncome: string;
  invoiceSplits: Readonly<Record<InvoiceSplit, string>>;
  detail: readonly DetailLine[];
  estimate: string;
  proofsTitle: string;
  taxTables: TaxTablesText;
};

export type SavingsCalculatorProps = {
  budget: number;
  deductibleAmount: number;
  subsidisedSurface: number;
  invoiceYears: readonly number[];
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

export const SavingsCalculator = ({
  budget,
  deductibleAmount,
  subsidisedSurface,
  invoiceYears,
  deadline,
  cantons,
  defaultIncome,
  defaultPeople,
  text,
  proofs,
}: SavingsCalculatorProps) => {
  const [typedIncome, setTypedIncome] = useState(String(defaultIncome));
  const [people, setPeople] = useState(defaultPeople);
  const [clickedCanton, setClickedCanton] = useState<Canton | null>(null);
  const [answeredCanton, setAnsweredCanton] = useState<Canton | null>(null);
  const incomeFieldId = useId();

  useEffect(() => {
    void askVisitorCanton().then(setAnsweredCanton);
  }, []);

  const canton =
    cantons.find(({ code }) => code === (clickedCanton ?? answeredCanton)) ??
    cantons[0];
  const income = incomeOf(typedIncome);
  const savings =
    income === null
      ? null
      : savingsOf({
          budget,
          deductibleAmount,
          subsidisedSurface,
          invoiceYears,
          canton: canton.code,
          income,
          people,
        });
  const values = savings
    ? textValuesOf({
        savings,
        budget,
        invoiceYears,
        invoiceSplits: text.invoiceSplits,
        deadline,
      })
    : {};

  return (
    <section
      className={`${styles.root} @container flex flex-col gap-10 leading-normal`}
    >
      <div aria-live="polite">
        {savings ? (
          <dl className="grid gap-6 @xl:grid-cols-2 @xl:gap-8">
            <div>
              <dt className="text-sm">
                {fillText(text.beforeDeadlineLabel, values)}
              </dt>
              <dd className="mt-2 text-[length:clamp(2.25rem,15cqw,3rem)] leading-none font-medium tracking-tight whitespace-nowrap tabular-nums">
                {formatChf(savings.beforeDeadline)}
              </dd>
            </div>
            <div>
              <dt className="text-sm text-(--calculator-muted)">
                {fillText(text.afterDeadlineLabel, values)}
              </dt>
              <dd className="mt-2 text-[length:clamp(2.25rem,15cqw,3rem)] leading-none font-medium tracking-tight whitespace-nowrap text-(--calculator-muted) tabular-nums">
                {formatChf(savings.afterDeadline)}
              </dd>
            </div>
          </dl>
        ) : (
          <p className="text-lg">{text.missingIncome}</p>
        )}
      </div>

      <div className="flex flex-col gap-5">
        <div>
          <label htmlFor={incomeFieldId} className="block text-sm">
            {text.incomeLabel}
          </label>
          <div className="mt-2 flex min-h-12 items-center gap-2 rounded-(--calculator-radius) border border-(--calculator-line) px-3 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-(--calculator-ink)">
            <span aria-hidden="true" className="text-(--calculator-muted)">
              {text.incomeUnit}
            </span>
            <input
              id={incomeFieldId}
              type="number"
              min={0}
              step={100}
              inputMode="numeric"
              value={typedIncome}
              onChange={(event) => setTypedIncome(event.target.value)}
              className="w-full min-w-0 bg-transparent tabular-nums outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
            />
          </div>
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

      <div className="flex flex-col gap-2 [&_a]:underline [&_a]:underline-offset-2">
        {savings
          ? text.detail.map(({ line, source }) => (
              <p key={line}>
                {fillText(line, values)} {source}
              </p>
            ))
          : null}
        <p className="mt-2 text-sm text-(--calculator-muted)">
          {text.estimate}
        </p>
      </div>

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
