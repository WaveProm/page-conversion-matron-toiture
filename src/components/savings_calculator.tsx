"use client";

import { type ReactNode, useEffect, useId, useState } from "react";
import { amountPartsOf } from "@/components/amount_parts";
import { formatChf } from "@/lib/savings/format";
import {
  type People,
  peopleChoices,
  positiveAmountOf,
  savingsOf,
} from "@/lib/savings/savings";
import { askVisitorCanton } from "@/lib/savings/visitor_canton";
import type { Canton } from "@/lib/savings/works";
import styles from "./savings_calculator.module.css";

export type SavingsCalculatorProps = {
  defaultBudget: number;
  deductibleShare: number;
  subsidisedSurface: number;
  invoiceYears: readonly number[];
  bonusAmount: number;
  installmentCount: number;
  defaultIncome: number;
  defaultPeople: People;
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
    className="min-h-12 min-w-0 cursor-pointer rounded-2xl border border-(--calculator-line) bg-(--calculator-wash) px-2 text-sm tabular-nums transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--calculator-ink) aria-pressed:border-(--calculator-selected) aria-pressed:bg-(--calculator-selected) aria-pressed:text-(--calculator-on-selected)"
  >
    {children}
  </button>
);

const AmountField = ({
  step,
  value,
  onChange,
  children,
}: {
  step: number;
  value: string;
  onChange: (value: string) => void;
  children: ReactNode;
}) => {
  const fieldId = useId();
  return (
    <div className="min-w-0">
      <label
        htmlFor={fieldId}
        className="block text-xs text-(--calculator-muted)"
      >
        {children}
      </label>
      <div className="mt-2 flex min-h-13 items-center gap-2 rounded-2xl border border-(--calculator-line) bg-(--calculator-wash) px-4 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-(--calculator-ink)">
        <span aria-hidden="true" className="text-(--calculator-muted)">
          CHF
        </span>
        <input
          id={fieldId}
          type="number"
          min={0}
          step={step}
          inputMode="numeric"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="w-full min-w-0 bg-transparent text-lg font-light tabular-nums outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
        />
      </div>
    </div>
  );
};

const Amount = ({ amount }: { amount: number }) => {
  const { head, tail } = amountPartsOf(formatChf(amount));
  return (
    <>
      {head}
      <span className="opacity-45">{tail}</span>
    </>
  );
};

const amountClassName =
  "mt-1 text-[length:clamp(2rem,11cqw,4.25rem)] leading-none font-extralight tracking-tight tabular-nums [overflow-wrap:anywhere]";

export const SavingsCalculator = ({
  defaultBudget,
  deductibleShare,
  subsidisedSurface,
  invoiceYears,
  bonusAmount,
  installmentCount,
  defaultIncome,
  defaultPeople,
}: SavingsCalculatorProps) => {
  const [typedIncome, setTypedIncome] = useState(String(defaultIncome));
  const [typedBudget, setTypedBudget] = useState(String(defaultBudget));
  const [people, setPeople] = useState(defaultPeople);
  const [clickedCanton, setClickedCanton] = useState<Canton | null>(null);
  const [answeredCanton, setAnsweredCanton] = useState<Canton | null>(null);

  useEffect(() => {
    void askVisitorCanton().then(setAnsweredCanton);
  }, []);

  const canton: Canton = clickedCanton ?? answeredCanton ?? "VD";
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
          canton,
          income,
          people,
        });

  return (
    <section className={`${styles.root} flex flex-col gap-4 sm:gap-6`}>
      <div className={`${styles.glass} flex flex-col gap-6 p-5 sm:p-8`}>
        <div className="grid gap-5 sm:grid-cols-2">
          <AmountField step={100} value={typedIncome} onChange={setTypedIncome}>
            Revenu annuel de votre foyer
          </AmountField>
          <AmountField
            step={1000}
            value={typedBudget}
            onChange={setTypedBudget}
          >
            Votre budget
          </AmountField>
        </div>

        <fieldset className="min-w-0">
          <legend className="text-xs text-(--calculator-muted)">
            Personnes dans votre foyer
          </legend>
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

        <fieldset className="min-w-0">
          <div className="grid grid-cols-2 gap-2">
            <ChoiceButton
              isSelected={canton === "VD"}
              onSelect={() => setClickedCanton("VD")}
            >
              Vaud
            </ChoiceButton>
            <ChoiceButton
              isSelected={canton === "GE"}
              onSelect={() => setClickedCanton("GE")}
            >
              Genève
            </ChoiceButton>
          </div>
        </fieldset>
      </div>

      <div aria-live="polite" className="flex flex-col gap-4 sm:gap-6">
        {savings ? (
          <>
            <div className="grid gap-4 sm:gap-6 md:grid-cols-2">
              <article
                className={`${styles.glass} @container flex min-w-0 flex-col p-5 text-(--calculator-gain) sm:p-8`}
              >
                <h2 className="flex items-center gap-2.5 text-sm">
                  <span
                    aria-hidden="true"
                    className="size-2.5 shrink-0 rounded-full bg-current"
                  />
                  Avant le 1er janvier 2029
                </h2>
                <p className="mt-6 border-t border-(--calculator-line) pt-5 text-xs opacity-70">
                  Économies cash : jusqu'à
                </p>
                <p className={amountClassName}>
                  <Amount amount={savings.beforeDeadline} />
                </p>
                <p className="mt-6 border-t border-(--calculator-line) pt-5 text-xs opacity-70">
                  Défiscalisable : jusqu'à
                </p>
                <p className={amountClassName}>
                  <Amount amount={savings.deductibleCost} />
                </p>
              </article>

              <article
                className={`${styles.glass} @container flex min-w-0 flex-col p-5 text-(--calculator-loss) sm:p-8`}
              >
                <h2 className="flex items-center gap-2.5 text-sm">
                  <span
                    aria-hidden="true"
                    className="h-2.5 w-3 shrink-0 bg-current [clip-path:polygon(50%_0,100%_100%,0_100%)]"
                  />
                  Après le 1er janvier 2029
                </h2>
                <p className="mt-6 border-t border-(--calculator-line) pt-5 text-xs opacity-70">
                  Économies cash :
                </p>
                <p className={amountClassName}>
                  <Amount amount={savings.afterDeadline} />
                </p>
                <p className="mt-6 border-t border-(--calculator-line) pt-5 text-xs opacity-70">
                  Défiscalisable :
                </p>
                <p className={amountClassName}>CHF 0</p>
              </article>
            </div>

            <p
              className={`${styles.glass} p-5 text-sm leading-relaxed text-(--calculator-muted) sm:p-6`}
            >
              2027 est votre dernière année pour étaler votre déduction sur deux
              ans. En 2028, il ne vous reste qu'un an. En 2029, votre déduction
              disparaît.
            </p>
          </>
        ) : (
          <p className={`${styles.glass} p-5 text-base sm:p-8`}>
            Indiquez votre revenu et votre budget pour obtenir votre résultat.
          </p>
        )}
      </div>
    </section>
  );
};
