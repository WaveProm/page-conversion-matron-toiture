import { displayedPercentOf } from "../src/components/savings_share.ts";
import {
  householdOfPeople,
  type People,
  peopleChoices,
  savingsOf,
  taxSavingOnInvoices,
} from "../src/lib/savings/savings.ts";
import { taxReadings, yearlyTaxOn } from "../src/lib/savings/tax_saving.ts";
import type { Canton } from "../src/lib/savings/works.ts";
import store from "./cases.json" with { type: "json" };

const tolerance = 300;
const cantons: readonly Canton[] = ["VD", "GE"];
const defaultPeople: People = "3";
const defaults = {
  budget: 344000,
  deductibleShare: 100000 / 344000,
  subsidisedSurface: 0,
  invoiceYears: [2027, 2028],
  income: 118700,
  people: defaultPeople,
};

type StoredCase = {
  canton: string;
  people: string;
  income: number;
  federal: { tax: number; one: number; two: number };
};

type Gap = { name: string; engine: number; reading: number; gap: number };

const failures: string[] = [];

const check = (isHolding: boolean, failure: string) => {
  if (!isHolding) failures.push(failure);
};

const say = (line: string) => {
  process.stdout.write(`${line}\n`);
};

const peopleOf = (stored: string): People =>
  peopleChoices.find((people) => people === stored) ?? defaults.people;

const cantonOf = (stored: string): Canton =>
  cantons.find((canton) => canton === stored) ?? "VD";

const gapOf = (name: string, engine: number, reading: number): Gap => ({
  name,
  engine,
  reading,
  gap: Math.round(engine - reading),
});

const gapsOf = (stored: StoredCase, deductibleCost: number): Gap[] => {
  const canton = cantonOf(stored.canton);
  const people = peopleOf(stored.people);
  const { income, federal } = stored;
  const onInvoices = (invoiceCount: number) =>
    taxSavingOnInvoices({
      canton,
      people,
      income,
      deductibleCost,
      invoiceCount,
    });
  return [
    gapOf("one invoice", onInvoices(1), federal.one),
    gapOf("two invoices", onInvoices(2), federal.two),
    gapOf(
      "yearly tax",
      yearlyTaxOn({ canton, household: householdOfPeople[people], income }),
      federal.tax,
    ),
  ];
};

const checkGaps = (label: string, gaps: readonly Gap[]) => {
  for (const { name, gap } of gaps) {
    check(Math.abs(gap) <= tolerance, `${label}: ${name} gap ${gap}`);
  }
};

const shown = ({ engine, reading, gap }: Gap) =>
  `${Math.round(engine)} / ${reading} / ${gap}`;

say(
  `Federal calculator, tax year ${taxReadings.taxYear}, tables read on ${taxReadings.readOn}.`,
);
say(
  `Cases read on ${store.readOn}, seed ${store.seed}: ${store.cases.length} drawn, ${store.table.length} table lines.`,
);
say("");
say(
  "canton | people | income | budget | one invoice: engine / federal / gap | two invoices | yearly tax",
);
for (const stored of store.cases) {
  const gaps = gapsOf(stored, stored.budget * store.deductibleShare);
  say(
    `${stored.canton} | ${stored.people} | ${stored.income} | ${stored.budget} | ${gaps.map(shown).join(" | ")}`,
  );
  checkGaps(
    `${stored.canton} ${stored.people} ${stored.income} ${stored.budget}`,
    gaps,
  );
}

for (const stored of store.table) {
  checkGaps(
    `table ${stored.canton} ${stored.people} ${stored.income}`,
    gapsOf(stored, store.tableDeductible),
  );
}

say("");
for (const canton of cantons) {
  const savings = savingsOf({ ...defaults, canton });
  const guard = store.table.find(
    (line) =>
      line.canton === canton &&
      line.people === defaults.people &&
      line.income === defaults.income,
  );
  const read = guard ? Math.max(guard.federal.one, guard.federal.two) : 0;
  const percent = displayedPercentOf(
    savings.beforeDeadline,
    savings.invoiceYearsTax,
  );
  say(
    `Default inputs, ${canton}: before ${savings.beforeDeadline}, after ${savings.afterDeadline}, deductible ${savings.deductibleCost}, taxes of the invoice years ${savings.invoiceYearsTax}, -${percent}%, federal best of one or two invoices ${read}.`,
  );
  check(
    guard !== undefined && Math.abs(savings.beforeDeadline - read) <= tolerance,
    `${canton}: default ${savings.beforeDeadline} is beyond ${tolerance} of the federal ${read}`,
  );
}

const largestGap = (canton: Canton) =>
  Math.max(
    ...store.cases
      .filter((stored) => stored.canton === canton)
      .flatMap((stored) =>
        gapsOf(stored, stored.budget * store.deductibleShare).map(({ gap }) =>
          Math.abs(gap),
        ),
      ),
  );

say("");
if (failures.length > 0) {
  say(`FAILED: ${failures.length} point(s).`);
  for (const failure of failures) say(failure);
  process.exit(1);
}
say(
  `PASSED: 0 case beyond CHF ${tolerance}; largest gap VD ${largestGap("VD")}, GE ${largestGap("GE")}.`,
);
