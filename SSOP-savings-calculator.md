# SSOP savings calculator

## Shapes

| Data | Origin | Destination | Boundary | Shape | Illegal state it forbids |
| --- | --- | --- | --- | --- | --- |
| Tax readings | `lectures.json` without `testCases` | `tax_saving` | JSON import, keys inferred by the type checker | `localTax[Canton][Household]`, `federalTax[Household]`, `taxableIncome[Canton][Household]` | A canton or household without a reading is not indexable |
| Stored cases | `checks/vaud_cases.json`, `checks/geneve_cases.json` | `checks/figures` | `casesOf` in `checks/figures` | `{ canton, household, income, budget, federal }` | A case on an unknown household runs |
| Federal replies | Federal calculator route | `checks/read_geneve_cases` | `reply?.response` in `postFederal`, exit 2 without an answer | `{ TotalNetTax, TaxableIncomeFed, TaxableIncomeCanton }` | A case stored without a federal reading |
| Visitor region | Header `x-vercel-ip-country-region` | `/api/canton` | `request.headers.get` compared to `GE` | Text body `VD` or `GE` | Any third answer |
| Canton answer | `fetch("/api/canton")` | `SavingsCalculator` | `askVisitorCanton` | `Canton` or `null` | An unknown canton in state |
| Typed income | Number field | `savingsOf` | `incomeOf` | Positive `number` or `null` | Zero, empty or negative income calculated |
| People | Buttons, prop `defaultPeople` | `savingsOf` | Type `People` | `"1" "2" "3" "4" "5+"` mapped by `householdOfPeople` | `seul1` offered |
| Page configuration | `matron_construction_calculator` | `SavingsCalculator` | Type `SavingsCalculatorProps` | `cantons` is a non-empty tuple, `deadline` an ISO date, texts carry named placeholders | No canton offered |

## Order

| Produces | Needs | Parameters | Returns | File |
| --- | --- | --- | --- | --- |
| Readings | Nothing | None | JSON | `src/lib/savings/tax_tables.json` |
| Works | Nothing | `{ cost }`, plus `{ canton, surface }` or `{ deductibleShare }` | `Work` | `src/lib/savings/works.ts` |
| Tax saving | Readings | `{ canton, household, income, deductibleCost }` | `number` | `src/lib/savings/tax_saving.ts` |
| Savings | Works, tax saving | `{ budget, deductibleShare, subsidisedSurface, canton, income, people }` | `Savings` | `src/lib/savings/savings.ts` |
| Format | Nothing | Amount, share, ISO date, template and values | `string` | `src/lib/savings/format.ts` |
| Visitor canton | Boundary: `/api/canton` | None | `Canton` or `null` | `src/lib/savings/visitor_canton.ts` |
| Canton route | Boundary: request header | `Request` | `Response` | `src/app/api/canton/route.ts` |
| Tax tables view | Tax saving, savings, format | `{ canton, people, text }` | JSX | `src/components/tax_tables.tsx` |
| Calculator | Savings, format, visitor canton, tax tables view | `SavingsCalculatorProps` | JSX | `src/components/savings_calculator.tsx` |
| Matron Construction configuration | Calculator, tax saving, format | None | JSX | `src/components/matron_construction_calculator.tsx` |
| Page | Matron Construction configuration | None | JSX | `src/app/page.tsx` |
| Geneve cases | Tax saving, boundary: federal route | None | `checks/geneve_cases.json` | `checks/read_geneve_cases.ts` |
| Figures check | Works, tax saving, savings, stored cases | None | Exit code | `checks/figures.ts` |

Edges: tax saving needs readings. Savings needs works and tax saving. Tax tables view needs tax saving, savings and format. Calculator needs savings, format, visitor canton and tax tables view. Configuration needs calculator, tax saving and format. Page needs configuration. Geneve cases needs tax saving. Figures check needs works, tax saving, savings and stored cases.

Sort:

1. Readings, works, format, visitor canton, canton route
2. Tax saving
3. Savings, Geneve cases
4. Figures check, tax tables view
5. Calculator
6. Matron Construction configuration
7. Page

## Checks

| Module | Change it confines | What a caller must know |
| --- | --- | --- |
| `works` | What a given work deducts, subsidises or adds as value | Each function takes the cost of the work, the insulation also its canton and subsidised surface, the transformation also its deductible share |
| `tax_saving` | The readings, the interpolation, the flat-rate deduction of a canton | A canton, a household, a gross income, a deductible cost; the saving is exact, before rounding |
| `savings` | What the two amounts mean and how they round | The six inputs of an offer; every amount returned is rounded down to the hundred |
| `format` | How an amount, a share, a date and a template are written | The placeholder names are the keys given to `fillText`; an unknown one stays as written |
| `visitor_canton` | Where the visitor's canton comes from | Resolves to `null` on any failure, never rejects |
| `/api/canton` | Which header decides and which answer it gives | A text body, `VD` or `GE` |
| `SavingsCalculator` | How the inputs and results are shown | Its props; the placeholders of its texts; `--savings-*` variables override the look from any ancestor; `/api/canton` exists |
| `tax_tables` view | How the readings of the current household are shown as proof | Canton, people and the table texts |
| `matron_construction_calculator` | Everything specific to this page: amounts, wording, sources | Nothing, it takes no prop |
| `checks/read_geneve_cases` | How Genève cases are read from the federal route | Run once, writes `checks/geneve_cases.json` |
| `checks/figures` | What proves the figures | `npm run check:figures`, exit 0 or 1 |

## Ownership

| Fact | Owner | Readers | Writer |
| --- | --- | --- | --- |
| Income as typed | `SavingsCalculator` | Number field, `incomeOf` | Number field |
| People | `SavingsCalculator` | People buttons, `savingsOf`, tax tables view | People buttons |
| Canton clicked by the visitor | `SavingsCalculator` | Displayed canton | Canton buttons |
| Canton answered for the visitor | Server, copied in `SavingsCalculator` | Displayed canton | Effect on mount |
| Displayed canton | Computed: clicked, then answered if offered, then the first offered | Canton buttons, `savingsOf`, tax tables view | None |
| Amounts | Computed by `savingsOf` at render | Results, detail | None |

## Amendments

- `incomeOf` lives in `savings`, `textValuesOf` and `formatIsoDate` in `format`, because a JSX file calls functions and never hosts them.
- `taxTablesOf` and `taxReadings` join the interface of `tax_saving`, for the tables view and the configuration.
- The button groups are `fieldset` elements, as the lint rule on semantic elements requires.
- The proofs reach `SavingsCalculator` through the prop `proofs`, so their markup stays on the server.
