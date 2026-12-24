# Coconut Arena workflow package

Start with `COCONUT_ARENA_WORKFLOW.md`. The current source baseline is **Coconut Arena v1.9.373 / Rules Engine 1.9.189**. The package includes the Arena source, Ursula deck and 94-record ledger, Coconut catalog and 30-record passive ledger, game-report tooling, and a Playwright/Firefox test harness.

## Certification status

- The 30 Coconut catalog entries have been inventoried from the active source.
- The 30 Coconut passive records are individually tracked; all remain **NOT_RUN** until exercised against the production engine.
- The existing Node VM regression suite exercises production engine functions, but is not a substitute for live browser gameplay.
- Firefox environment smoke tests have been verified against a standalone fixture. Arena UI startup and full-match tests still need to run against the active Arena source.

**No Coconut passive or deck ability is marked gameplay-certified until its assertions execute against the production Arena rules engine.**
