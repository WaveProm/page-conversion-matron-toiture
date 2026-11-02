import { fillText, formatGrouped } from "@/lib/savings/format";
import { householdOfPeople, type People } from "@/lib/savings/savings";
import { taxTablesOf } from "@/lib/savings/tax_saving";
import type { Canton } from "@/lib/savings/works";

export type TaxTablesText = {
  summary: string;
  householdLabels: Readonly<Record<People, string>>;
  interpolation: string;
  taxableIncomeTitle: string;
  taxableIncomeHeaders: readonly [string, string, string];
  taxTitle: string;
  taxHeaders: readonly [string, string, string];
};

const FoldedTable = ({
  summary,
  headers,
  rows,
}: {
  summary: string;
  headers: readonly [string, string, string];
  rows: readonly (readonly [number, number, number])[];
}) => (
  <details>
    <summary className="cursor-pointer text-(--calculator-ink)">
      {summary}
    </summary>
    <table className="mt-2 w-full border-collapse text-xs tabular-nums">
      <thead>
        <tr>
          {headers.map((header) => (
            <th
              key={header}
              className="border-b border-(--calculator-line) px-1 py-0.5 text-right font-normal first:text-left"
            >
              {header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(([first, second, third]) => (
          <tr key={first}>
            <td className="px-1 py-0.5 text-left">{formatGrouped(first)}</td>
            <td className="px-1 py-0.5 text-right">{formatGrouped(second)}</td>
            <td className="px-1 py-0.5 text-right">{formatGrouped(third)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </details>
);

export const TaxTables = ({
  canton,
  cantonLabel,
  people,
  text,
}: {
  canton: Canton;
  cantonLabel: string;
  people: People;
  text: TaxTablesText;
}) => {
  const tables = taxTablesOf(canton, householdOfPeople[people]);
  const summary = fillText(text.summary, {
    canton: cantonLabel,
    household: text.householdLabels[people],
  });
  return (
    <>
      <h3>{text.taxableIncomeTitle}</h3>
      <p>{text.interpolation}</p>
      <FoldedTable
        summary={summary}
        headers={text.taxableIncomeHeaders}
        rows={tables.taxableIncome.map(
          ({ gross, federal, cantonal }) => [gross, federal, cantonal] as const,
        )}
      />
      <h3>{text.taxTitle}</h3>
      <p>{text.interpolation}</p>
      <FoldedTable
        summary={summary}
        headers={text.taxHeaders}
        rows={tables.tax.map(
          ({ income, federal, local }) => [income, federal, local] as const,
        )}
      />
    </>
  );
};
