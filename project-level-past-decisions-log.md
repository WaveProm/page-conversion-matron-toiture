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
