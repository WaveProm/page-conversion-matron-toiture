# matron-calculateur

Savings calculator of the Matron Construction page, moved into the page repository once it exists.

## Run

`npm run dev` serves it on http://localhost:3100.
`npm run check:figures` proves the figures against the stored federal readings.
`npm run lint`, `npm run typecheck` and `npm run build` complete the checks.

## Move it

Copy `src/components/savings_calculator.tsx`, `savings_calculator.module.css`, `tax_tables.tsx`, `src/lib/savings/` and `src/app/api/canton/` into a project on the house scaffold.
`src/components/matron_construction_calculator.tsx` is the configuration of this page and shows every prop.
The project also needs `allowImportingTsExtensions` in its tsconfig, and `checks/` if the figures check moves with it.

Colors, radius and font are overridden from any ancestor through `--savings-ink`, `--savings-muted`, `--savings-line`, `--savings-surface`, `--savings-wash`, `--savings-selected`, `--savings-on-selected`, `--savings-radius` and `--savings-font`.

## Texts

Every text is a prop.
A text can hold `{deadline}`, `{invoiceSplit}`, `{bonus}`, `{totalAdvantage}`, `{installmentCount}`, `{installment}`, `{deductibleCost}`, `{plusValue}`, `{remaining}`, `{subsidy}` and `{lost}`.
The texts of `invoiceSplits` say which split gave the amount, and the one per year can hold `{invoiceYears}`.

## Readings

`src/lib/savings/tax_tables.json` holds the tax tables read from the federal calculator, and it is the only reading sent to the browser.
`checks/vaud_cases.json` holds 900 cases read on 2026-10-30.
`checks/geneve_cases.json` holds 800 cases read once on 2026-11-02 by `checks/read_geneve_cases.ts`.
