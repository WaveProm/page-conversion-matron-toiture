# Past decisions

Append only. One row per decision. A row is never edited or deleted, a reversal is a new row.

A row exists when a problem was raised and a decision closed it. Nothing else gets a row.
Problem and decision are one line each. An error code, a trace id or a ticket number goes in Ref, never the error itself.

| Date | Problem | Decision | Ref |
| ---- | ------- | -------- | --- |
| 2026-11-02 | The figures check must run the same TypeScript as the browser, without a new dependency | Node strips the types, so the modules import with `.ts` extensions, JSON with an import attribute, and tsconfig allows `allowImportingTsExtensions` | |
| 2026-11-02 | Node warns on every module of a package without a module type | `"type": "module"` in package.json | MODULE_TYPELESS_PACKAGE_JSON |
| 2026-11-02 | `next dev` writes AGENTS.md and CLAUDE.md at the root of the repository | `agentRules: false` in next.config.ts | |
| 2026-11-02 | next 16.3.5 has open critical advisories, fixed in 16.4.4, and the version is fixed to match the house scaffold | Version kept, nothing deployed, dev server bound to localhost | GHSA-vcvr-r3jv-pc5j |
| 2026-11-02 | The subsidy of a mixed work has no base in the rules: the whole budget or its deductible part | `roofInsulation` receives the deductible part, the lower cap | rules.md section 6 |
| 2026-11-02 | Stored Vaud cases hold `seul1`, which the page does not offer | The readings and the check keep it, the type `People` cannot reach it | |
| 2026-11-02 | React writes an apostrophe in text as `&#x27;`, so the HTML of `/` holds `CHF 6&#x27;000` | Escaping kept: the browser shows CHF 6'000, and a check on the raw HTML decodes the entity first | |
| 2026-11-02 | A deductible part set as 30 % of the budget gave too low an amount | The prop `deductibleShare` becomes `deductibleAmount`: CHF 100'000 on a budget of CHF 250'000, the same roof without raising it | rules.md section 9, 9C_442/2025 consid. 3.4 and 3.6 |
| 2026-11-02 | One invoice loses the flat-rate deduction once, and the tax of a single year caps the saving | The prop `invoiceYears` adds the best of one invoice and one invoice per year, n x taxSaving(deductibleCost / n) | rules.md section 6 |
| 2026-11-02 | The stored cases were read with a deductible part of 30 % of their budget | That share stays in `checks/figures.ts` alone, as what defines those cases | |
| 2026-11-02 | The budget is the visitor's to type, with a median cost as its prefill | A fourth field, the prop `defaultBudget` at CHF 344'000, and `deductibleShare` back in place of `deductibleAmount`, at 100000/344000 | matron-construction/cout-median |
| 2026-11-02 | The offer computes four services without naming them | No visible text lists them, in the detail and in the proofs; the subsidy counts at 150 m², under the words « jusqu'à » and a line on its conditions | |
| 2026-11-02 | The installment of a typed budget is rarely a round hundred | It is a price, not an estimate: shown to the franc, while the savings stay rounded down to the hundred | |
| 2026-11-02 | One saving per deadline does not tell what is deducted from the income from what is really saved | Two groups per deadline, Défiscalisable and Économies réelles, from amounts the calculation already holds; each line is one text, so the amounts leave the large format | |
| 2026-11-02 | The amounts of the two groups left their large format, which was to stay | Each of the four results is a small label above its amount in that large format, so a result holds a label and an amount | |
| 2026-11-02 | The result block held too much text above the fields, with a subsidy standing alone and the CECB outside the saving | Fields first, then Économies cash with the CECB in it, one short sum of what it is made of, and the detail lines stay as the lightest text on the page, their links in Preuves et sources | |
| 2026-11-02 | The cash amount rests on a CECB with no source, and Reste à payer did not say what it deducts | Preuves et sources cites the threshold and gives CHF 2'500 as an order of magnitude with no official price; the grey line names the tax saved and the subsidy | economie.md section 4 |
| 2026-11-02 | The offer raises the roof and the official texts give no subsidy there | subsidisedSurface is 0 and the prop stays; the 150 m² of the company figure moves to its own constant, so Preuves et sources keeps its wording | |
| 2026-11-02 | The detail hid the message, with no hierarchy, and the page did not speak to the visitor | Under the fields, only two groups at one size, in green and red, and two small lines, written with votre, never nous and never the passive | |
| 2026-11-02 | The deductible amount and the cash saving must stay together, and the page must say that starting later costs money | One table of three rows by year of the works, with a row for one invoice in 2028; the CECB and the payment leave the calculator for a later section | economie.md section 6 |
| 2026-11-02 | Preuves et sources belongs with the project's sources, not on the page | The whole section leaves the page for matron-construction/calculateur-sources.md, and the tax tables stay in tax_tables.json, which the calculation reads | |
| 2026-11-02 | The engine subtracted the part from a taxable income read once, missing the Vaud deduction for modest incomes and carrying a prefilled rent deduction: VD 15'419 against 20'038 at the default | tax_tables.json holds savings read at the federal calculator through its maintenance field, per canton, household, income and deductible amount, interpolated linearly, edge value held outside the grid | calculateur-audit.md I09 |
| 2026-11-02 | The detailed federal route ignores a partial `Budget` list | `API_calculateTaxBudget` is read first and sent back whole with the four housing entries replaced | |
| 2026-11-02 | The stored 1'700 cases measured interpolation on the flawed income read | Replaced by 30 drawn cases and 18 table lines read through the maintenance field, at one and two invoices | |
| 2026-11-02 | Five drawn cases sat beyond CHF 300 on a deductible grid of 10'000 and 20'000 steps: the saving saturates sharply where the part erases the whole tax, and two invoices double the interpolation error | Steps of 5'000 between 35'000 and 160'000, 10'000 to 200'000, then 220'000, 240'000, 280'000, 320'000 and 400'000 | |
| 2026-11-02 | Above income 2'000'000 the tax stayed at the top row, and above 400'000 per invoice the saving stayed at the top column: D04 and D05 | No input has a maximum: the yearly tax and the taxable incomes extrapolate linearly on the last income segment, and beyond 400'000 the saving grows by the remaining tax of a reference row read at 2'000'000 every 5'000, shifted by the taxable income difference, capped at the yearly tax | calculateur-adversaire.md D04, D05 |
| 2026-11-02 | A budget of 1e22 displayed an amount with an exponent: D06 | An amount above Number.MAX_SAFE_INTEGER counts as not entered, the limit of the number type, no commercial maximum | calculateur-adversaire.md D06 |
| 2026-11-02 | The plan section read as cards on a timeline, not as a document | One vertical glass compartment with the logo at its top right, one dotted line, and a symbol per step in place of each dot, the symbols as square files of `public/` | |
| 2026-11-02 | NSImage draws an SF Symbol into a PDF as a raster mask, so no outline comes out of it | The outlines come from `SFSymbolsFallback.otf` of the SF Symbols app, read with CoreText and no window, each glyph identified against the rendered symbol | |
| 2026-11-02 | The top video stayed fixed while the page scrolled, for a page meant to be simple and predictable | The video and its veil sit in the first block and scroll away with it, and nothing on the page is fixed or sticky | |
