"use client";

import { type ReactNode, useEffect, useId, useState } from "react";
import { displayedPercentOf } from "@/components/savings_share";
import { formatChf } from "@/lib/savings/format";
import {
  enteredAmountOf,
  type People,
  peopleChoices,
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
    className="min-h-10 min-w-0 cursor-pointer rounded-xl border border-(--calculator-line-low) bg-(--calculator-wash) px-2 text-[13px] tabular-nums hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--calculator-ink) aria-pressed:border-(--calculator-selected) aria-pressed:bg-(--calculator-selected) aria-pressed:text-(--calculator-on-selected)"
  >
    {children}
  </button>
);

const PercentCard = ({
  percent,
  children,
}: {
  percent: string | null;
  children: ReactNode;
}) =>
  percent === null ? null : (
    <div
      className={`${styles.card} @container flex min-w-0 flex-col justify-between p-4 md:only:col-span-2`}
    >
      <p className="text-xs text-balance">{children}</p>
      <p className="mt-1 text-[length:clamp(2.5rem,10cqw,3.5rem)] leading-none font-extralight tracking-tight text-(--calculator-gain-bright) tabular-nums md:text-[3.5rem]">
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

const labelClassName =
  "mt-3 border-t border-(--calculator-line-low) pt-2.5 text-xs text-(--calculator-ink)";

const amountClassName =
  "mt-1 text-[length:clamp(1.5rem,9cqw,2rem)] leading-none font-extralight tracking-tight tabular-nums [overflow-wrap:anywhere]";

export const SavingsCalculator = ({
  defaultBudget,
  deductibleShare,
  subsidisedSurface,
  invoiceYears,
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
  const income = enteredAmountOf(typedIncome, minimumIncome);
  const budget = enteredAmountOf(typedBudget, minimumBudget);
  const result =
    income === null || budget === null
      ? null
      : {
          budget,
          savings: savingsOf({
            budget,
            deductibleShare,
            subsidisedSurface,
            invoiceYears,
            canton,
            income,
            people,
          }),
        };

  return (
    <section className={styles.root}>
      <h1 className="mb-3 text-2xl font-medium tracking-tight sm:text-[1.75rem]">
        Encaissez 2 ans de déduction fiscale avant 2029
      </h1>
      <div className={styles.bento}>
        <div className={`${styles.card} flex flex-col gap-3 p-4`}>
          <div className="grid gap-3 sm:grid-cols-2">
            <AmountField
              minimum={minimumIncome}
              step={100}
              value={typedIncome}
              error={
                income === null
                  ? "Indiquez un revenu d'au moins CHF 20'000."
                  : null
              }
              onChange={setTypedIncome}
            >
              Revenu annuel de votre foyer
            </AmountField>
            <AmountField
              minimum={minimumBudget}
              step={1000}
              value={typedBudget}
              error={
                budget === null
                  ? "Indiquez un budget d'au moins CHF 70'000."
                  : null
              }
              onChange={setTypedBudget}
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
                  isSelected={choice === people}
                  onSelect={() => setPeople(choice)}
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

        <div
          aria-live="polite"
          className="grid gap-(--calculator-gutter) empty:absolute"
        >
          {result && (
            <>
              <div className="grid gap-(--calculator-gutter) empty:hidden md:grid-cols-2">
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
              <div className="grid gap-(--calculator-gutter) md:grid-cols-2">
                <article
                  className={`${styles.card} @container flex min-w-0 flex-col p-4 text-(--calculator-gain)`}
                >
                  <h2 className="flex items-center gap-2 text-[13px]">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 2040 2040"
                      className="size-3.5 shrink-0 fill-current"
                    >
                      <path d="M1020 2040Q809 2040 624 1960Q439 1881 299 1740Q159 1600 80 1416Q0 1231 0 1020Q0 809 80 624Q159 439 299 299Q439 159 624 80Q809 0 1020 0Q1231 0 1416 80Q1601 159 1741 299Q1881 439 1960 624Q2040 809 2040 1020Q2040 1231 1960 1416Q1881 1600 1741 1740Q1601 1881 1416 1960Q1231 2040 1020 2040ZM908 1508Q934 1508 955 1496Q976 1484 992 1460L1462 719Q1471 704 1479 687Q1487 670 1487 653Q1487 618 1461 598Q1435 577 1403 577Q1359 577 1331 623L904 1309L701 1047Q682 1022 664 1013Q647 1004 625 1004Q591 1004 568 1028Q545 1053 545 1087Q545 1104 552 1120Q558 1137 569 1152L820 1460Q840 1486 861 1497Q882 1508 908 1508Z" />
                    </svg>
                    Avant le 1er janvier 2029
                  </h2>
                  <p className={labelClassName}>Économies cash : jusqu'à</p>
                  <p
                    className={`${amountClassName} text-(--calculator-gain-bright)`}
                  >
                    {formatChf(result.savings.beforeDeadline)}
                  </p>
                  <p className={labelClassName}>Défiscalisable : jusqu'à</p>
                  <p
                    className={`${amountClassName} text-(--calculator-gain-bright)`}
                  >
                    {formatChf(result.savings.deductibleCost)}
                  </p>
                </article>

                <article
                  className={`${styles.card} @container flex min-w-0 flex-col p-4 text-(--calculator-loss)`}
                >
                  <h2 className="flex items-center gap-2 text-[13px]">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 2096 1900"
                      className="h-3.5 w-[0.96rem] shrink-0 fill-current"
                    >
                      <path d="M273 1900Q188 1900 127 1864Q66 1828 33 1766Q0 1705 0 1629Q0 1556 39 1489L815 137Q853 69 916 34Q979 0 1048 0Q1117 0 1180 34Q1242 69 1281 137L2057 1489Q2076 1522 2086 1558Q2096 1594 2096 1629Q2096 1705 2063 1766Q2030 1828 1969 1864Q1908 1900 1823 1900ZM1049 1231Q1127 1231 1128 1149L1143 605Q1144 566 1116 540Q1089 513 1048 513Q1006 513 980 539Q953 565 954 604L967 1149Q969 1231 1049 1231ZM1049 1566Q1094 1566 1128 1535Q1161 1504 1161 1459Q1161 1414 1128 1382Q1094 1351 1049 1351Q1003 1351 970 1383Q937 1415 937 1459Q937 1504 970 1535Q1004 1566 1049 1566Z" />
                    </svg>
                    Après le 1er janvier 2029
                  </h2>
                  <p className={labelClassName}>Économies cash :</p>
                  <p
                    className={`${amountClassName} text-(--calculator-loss-bright)`}
                  >
                    {formatChf(result.savings.afterDeadline)}
                  </p>
                  <p className={labelClassName}>Défiscalisable :</p>
                  <p
                    className={`${amountClassName} text-(--calculator-loss-bright)`}
                  >
                    CHF 0
                  </p>
                </article>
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
    </section>
  );
};
