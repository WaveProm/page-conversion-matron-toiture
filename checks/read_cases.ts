import { writeFileSync } from "node:fs";
import {
  householdOfPeople,
  type People,
  peopleChoices,
} from "../src/lib/savings/savings.ts";
import type { Canton } from "../src/lib/savings/works.ts";
import { federalReadingOf, inParallel, today } from "./federal_calculator.ts";

const seed = 20261102;
const casesPerCanton = 15;
const cantons: readonly Canton[] = ["VD", "GE"];
const deductibleShare = 100000 / 344000;
const incomes = { lowest: 60000, highest: 400000, step: 100 };
const budgets = { lowest: 200000, highest: 800000, step: 1000 };
const incomeKnotStep = 10000;

const tablePeople: readonly People[] = ["1", "3", "5+"];
const tableIncomes = [118700, 160000, 200000];
const tableDeductible = 100000;

const drawsOf = (count: number) => {
  let state = seed;
  const next = () => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  };
  const stepped = (
    { lowest, highest, step }: typeof incomes,
    isKept: (value: number) => boolean,
  ): number => {
    const value =
      lowest + Math.round((next() * (highest - lowest)) / step) * step;
    return isKept(value) ? value : stepped({ lowest, highest, step }, isKept);
  };
  return Array.from({ length: count }, () => ({
    people: peopleChoices[Math.floor(next() * peopleChoices.length)] ?? "1",
    income: stepped(incomes, (value) => value % incomeKnotStep !== 0),
    budget: stepped(budgets, () => true),
  }));
};

const drawn = cantons.flatMap((canton) =>
  drawsOf(casesPerCanton).map((draw) => ({ canton, ...draw })),
);

const table = cantons.flatMap((canton) =>
  tablePeople.flatMap((people) =>
    tableIncomes.map((income) => ({ canton, people, income })),
  ),
);

const readingsOf = async (
  {
    canton,
    people,
    income,
  }: { canton: Canton; people: People; income: number },
  deductibleCost: number,
  invoiceCounts: readonly number[],
) => {
  const { tax, savings } = await federalReadingOf({
    canton,
    household: householdOfPeople[people],
    income,
    deductibleCosts: invoiceCounts.map((count) => deductibleCost / count),
  });
  return {
    tax,
    invoices: invoiceCounts.map(
      (count, index) => count * (savings[index] ?? 0),
    ),
  };
};

const cases = await inParallel(drawn, async (draw) => {
  const { tax, invoices } = await readingsOf(
    draw,
    draw.budget * deductibleShare,
    [1, 2],
  );
  const [one = 0, two = 0] = invoices;
  return { ...draw, federal: { tax, one, two } };
});

const tableLines = await inParallel(table, async (line) => {
  const { tax, invoices } = await readingsOf(line, tableDeductible, [1, 2, 3]);
  const [one = 0, two = 0, three = 0] = invoices;
  return { ...line, federal: { tax, one, two, three } };
});

const lines = (items: readonly object[]) =>
  items.map((item) => `    ${JSON.stringify(item)}`).join(",\n");

writeFileSync(
  new URL("./cases.json", import.meta.url),
  `{\n  "readOn": "${today()}",\n  "seed": ${seed},\n  "deductibleShare": ${deductibleShare},\n  "tableDeductible": ${tableDeductible},\n  "cases": [\n${lines(cases)}\n  ],\n  "table": [\n${lines(tableLines)}\n  ]\n}\n`,
);
process.stdout.write(
  `${cases.length} drawn cases and ${tableLines.length} table lines stored\n`,
);
