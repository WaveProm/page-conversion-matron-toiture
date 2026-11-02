import type { InvoiceSplit, Savings } from "./savings.ts";

export const formatGrouped = (amount: number): string =>
  String(Math.abs(Math.round(amount))).replace(/\B(?=(\d{3})+(?!\d))/g, "'");

export const formatChf = (amount: number): string =>
  `CHF ${formatGrouped(amount)}`;

const yearList = new Intl.ListFormat("fr-CH", {
  style: "long",
  type: "conjunction",
});

export const formatYears = (years: readonly number[]): string =>
  yearList.format(years.map(String));

const monthAndYear = new Intl.DateTimeFormat("fr-CH", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export const formatDeadline = (isoDate: string): string => {
  const date = new Date(`${isoDate}T00:00:00Z`);
  const day = date.getUTCDate();
  return `${day === 1 ? "1er" : day} ${monthAndYear.format(date)}`;
};

export const formatIsoDate = (isoDate: string): string =>
  isoDate.split("-").reverse().join(".");

export const fillText = (
  template: string,
  values: Readonly<Record<string, string>>,
): string =>
  template.replace(
    /\{(\w+)\}/g,
    (placeholder, name: string) => values[name] ?? placeholder,
  );

export const textValuesOf = ({
  savings,
  budget,
  invoiceYears,
  invoiceSplits,
  deadline,
}: {
  savings: Savings;
  budget: number;
  invoiceYears: readonly number[];
  invoiceSplits: Readonly<Record<InvoiceSplit, string>>;
  deadline: string;
}): Record<string, string> => ({
  budget: formatChf(budget),
  deadline: formatDeadline(deadline),
  invoiceSplit: fillText(invoiceSplits[savings.invoiceSplit], {
    invoiceYears: formatYears(invoiceYears),
  }),
  deductibleCost: formatChf(savings.deductibleCost),
  plusValue: formatChf(savings.plusValue),
  remaining: formatChf(savings.remaining),
  subsidy: formatChf(savings.subsidy),
  lost: formatChf(savings.lost),
});
