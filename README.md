# matron-construction

Savings calculator of the Matron Construction page, moved into the page repository once it exists.

## Run

`npm run dev` serves it on http://localhost:3100.
`npm run check:figures` proves the figures against the stored federal readings, in seconds.
`node checks/read_tax_tables.ts` reads the savings grid at the federal calculator into `src/lib/savings/tax_tables.json`, and `node checks/read_cases.ts` reads the test cases into `checks/cases.json`.
`npm run lint`, `npm run typecheck` and `npm run build` complete the checks.

## Move it

Copy `src/components/savings_calculator.tsx`, `savings_calculator.module.css`, `amount_parts.ts`, `src/lib/savings/` and `src/app/api/canton/` into a project on the house scaffold.
`src/components/matron_construction_calculator.tsx` is the configuration of this page and shows every prop.
The project also needs `allowImportingTsExtensions` in its tsconfig, and `checks/` if the figures check moves with it.

Colors, radius and font are overridden from any ancestor through `--savings-ink`, `--savings-muted`, `--savings-line`, `--savings-surface`, `--savings-wash`, `--savings-selected`, `--savings-on-selected`, `--savings-radius` and `--savings-font`.

## Texts

Every text the calculator shows is written in its markup.

## Readings

`src/lib/savings/tax_tables.json` holds the savings read at the federal calculator, per canton, household, income and deductible amount, and it is the only reading sent to the browser.
`checks/cases.json` holds the 30 drawn cases and the 18 table lines, read once by `checks/read_cases.ts`.
