"use client";

import { type ReactNode, useId, useState } from "react";
import { ChoiceButton } from "@/components/choice_button";
import { DeadlineAmount, DeadlineCard } from "@/components/deadline_card";
import { displayedPercentOf } from "@/components/savings_share";
import { useVisitorCanton } from "@/components/use_visitor_canton";
import { formatChf } from "@/lib/savings/format";
import type { SavingsOffer } from "@/lib/savings/matron_construction_offer";
import {
  enteredAmountOf,
  type People,
  peopleChoices,
  savingsOf,
} from "@/lib/savings/savings";
import { defaultCanton } from "@/lib/savings/visitor_canton";
import type { Canton } from "@/lib/savings/works";
import styles from "./savings_calculator.module.css";

export type SavingsCalculatorProps = SavingsOffer;

type SavingsEntries = {
  typedIncome: string;
  typedBudget: string;
  people: People;
  canton: Canton;
};

type SavingsIntents = {
  typeIncome: (typed: string) => void;
  typeBudget: (typed: string) => void;
  choosePeople: (people: People) => void;
  chooseCanton: (canton: Canton) => void;
};

const ignoredIntents: SavingsIntents = {
  typeIncome: () => {},
  typeBudget: () => {},
  choosePeople: () => {},
  chooseCanton: () => {},
};

const PercentCard = ({
  percent,
  children,
}: {
  percent: string | null;
  children: ReactNode;
}) =>
  percent === null ? null : (
    <div
      className={`${styles.card} @container flex min-w-0 flex-col justify-between p-4 @lg/calculator:only:col-span-2`}
    >
      <p className="text-xs text-balance">{children}</p>
      <p className="mt-1 text-[length:clamp(2.5rem,10cqw,3.5rem)] leading-none font-extralight tracking-tight text-(--calculator-gain-bright) tabular-nums @lg/calculator:text-[3.5rem]">
        {percent}%
      </p>
    </div>
  );

const minimumIncome = 20000;
const minimumBudget = 70000;

const AmountField = ({
  minimum,
  step,
  value,
  error,
  onChange,
  children,
}: {
  minimum: number;
  step: number;
  value: string;
  error: string | null;
  onChange: (value: string) => void;
  children: ReactNode;
}) => {
  const fieldId = useId();
  const errorId = `${fieldId}-error`;
  return (
    <div className="min-w-0">
      <label htmlFor={fieldId} className="block text-xs">
        {children}
      </label>
      <div className="mt-1.5 flex min-h-11 items-center gap-2 rounded-xl border border-(--calculator-line-low) bg-(--calculator-wash) px-3 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-(--calculator-ink)">
        <span
          aria-hidden="true"
          className="text-[13px] text-(--calculator-muted)"
        >
          CHF
        </span>
        <input
          id={fieldId}
          type="number"
          min={minimum}
          step={step}
          inputMode="numeric"
          value={value}
          aria-invalid={error !== null}
          aria-describedby={error === null ? undefined : errorId}
          onChange={(event) => onChange(event.target.value)}
          className="w-full min-w-0 bg-transparent text-base font-light tabular-nums outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
        />
      </div>
      {error !== null && (
        <p
          id={errorId}
          role="alert"
          className="mt-1.5 text-xs text-(--calculator-loss)"
        >
          {error}
        </p>
      )}
    </div>
  );
};

const SavingsBento = ({
  offer,
  entries,
  intents,
}: {
  offer: SavingsOffer;
  entries: SavingsEntries;
  intents: SavingsIntents;
}) => {
  const income = enteredAmountOf(entries.typedIncome, minimumIncome);
  const budget = enteredAmountOf(entries.typedBudget, minimumBudget);
  const result =
    income === null || budget === null
      ? null
      : {
          budget,
          savings: savingsOf({
            budget,
            deductibleShare: offer.deductibleShare,
            subsidisedSurface: offer.subsidisedSurface,
            invoiceYears: offer.invoiceYears,
            canton: entries.canton,
            income,
            people: entries.people,
          }),
        };

  return (
    <div className={styles.bento}>
      <div className={`${styles.card} flex flex-col gap-3 p-4`}>
        <div className="grid gap-3 @md/calculator:grid-cols-2">
          <AmountField
            minimum={minimumIncome}
            step={100}
            value={entries.typedIncome}
            error={
              income === null
                ? "Indiquez un revenu d'au moins CHF 20'000."
                : null
            }
            onChange={intents.typeIncome}
          >
            Revenu annuel de votre foyer
          </AmountField>
          <AmountField
            minimum={minimumBudget}
            step={1000}
            value={entries.typedBudget}
            error={
              budget === null
                ? "Indiquez un budget d'au moins CHF 70'000."
                : null
            }
            onChange={intents.typeBudget}
          >
            Votre budget
          </AmountField>
        </div>

        <fieldset className="min-w-0">
          <legend className="text-xs">Personnes dans votre foyer</legend>
          <div className="mt-1.5 grid grid-cols-5 gap-1.5">
            {peopleChoices.map((choice) => (
              <ChoiceButton
                key={choice}
                isSelected={choice === entries.people}
                onSelect={() => intents.choosePeople(choice)}
              >
                {choice}
              </ChoiceButton>
            ))}
          </div>
        </fieldset>

        <fieldset className="min-w-0">
          <legend className="text-xs">Votre canton de résidence</legend>
          <div className="mt-1.5 grid grid-cols-2 gap-1.5">
            <ChoiceButton
              isSelected={entries.canton === "VD"}
              onSelect={() => intents.chooseCanton("VD")}
            >
              Vaud
            </ChoiceButton>
            <ChoiceButton
              isSelected={entries.canton === "GE"}
              onSelect={() => intents.chooseCanton("GE")}
            >
              Genève
            </ChoiceButton>
          </div>
        </fieldset>
      </div>

      <div
        aria-live="polite"
        className="grid gap-(--calculator-gutter) empty:absolute"
      >
        {result && (
          <>
            <div className="grid gap-(--calculator-gutter) empty:hidden @lg/calculator:grid-cols-2">
              <PercentCard
                percent={displayedPercentOf(
                  result.savings.beforeDeadline,
                  result.savings.invoiceYearsTax,
                )}
              >
                Votre impôt sur le revenu de 2027 et 2028 baisse de
              </PercentCard>
              <PercentCard
                percent={displayedPercentOf(
                  result.savings.beforeDeadline,
                  result.budget,
                )}
              >
                Votre économie cash sur votre budget
              </PercentCard>
            </div>
            <div className="grid gap-(--calculator-gutter) @lg/calculator:grid-cols-2">
              <DeadlineCard tone="gain" title="Avant le 1er janvier 2029">
                <DeadlineAmount label="Économies cash : jusqu'à">
                  {formatChf(result.savings.beforeDeadline)}
                </DeadlineAmount>
                <DeadlineAmount label="Défiscalisable : jusqu'à">
                  {formatChf(result.savings.deductibleCost)}
                </DeadlineAmount>
              </DeadlineCard>

              <DeadlineCard tone="loss" title="Après le 1er janvier 2029">
                <DeadlineAmount label="Économies cash :">
                  {formatChf(result.savings.afterDeadline)}
                </DeadlineAmount>
                <DeadlineAmount label="Défiscalisable :">CHF 0</DeadlineAmount>
              </DeadlineCard>
            </div>

            <p
              className={`${styles.card} p-4 text-[13px] leading-relaxed text-(--calculator-loss)`}
            >
              2027 est votre dernière année pour étaler votre déduction sur
              deux ans. En 2028, il ne vous reste qu'un an. En 2029, votre
              déduction disparaît.
            </p>
          </>
        )}
      </div>
    </div>
  );
};

export const SavingsCalculator = (offer: SavingsCalculatorProps) => {
  const defaultEntries: SavingsEntries = {
    typedIncome: String(offer.defaultIncome),
    typedBudget: String(offer.defaultBudget),
    people: offer.defaultPeople,
    canton: defaultCanton,
  };
  const [typedIncome, setTypedIncome] = useState(defaultEntries.typedIncome);
  const [typedBudget, setTypedBudget] = useState(defaultEntries.typedBudget);
  const [people, setPeople] = useState(defaultEntries.people);
  const { canton, chooseCanton } = useVisitorCanton();

  return (
    <section className={`${styles.root} @container/calculator`}>
      <h2 className="mb-3 text-2xl font-medium tracking-tight sm:text-[1.75rem]">
        Encaissez 2 ans de déduction fiscale avant 2029
      </h2>
      <div className="grid items-start *:col-start-1 *:row-start-1">
        <div className="invisible">
          <SavingsBento
            offer={offer}
            entries={defaultEntries}
            intents={ignoredIntents}
          />
        </div>
        <SavingsBento
          offer={offer}
          entries={{ typedIncome, typedBudget, people, canton }}
          intents={{
            typeIncome: setTypedIncome,
            typeBudget: setTypedBudget,
            choosePeople: setPeople,
            chooseCanton,
          }}
        />
      </div>
    </section>
  );
};
