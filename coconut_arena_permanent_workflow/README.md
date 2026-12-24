# Coconut Arena workflow package

Start with `COCONUT_ARENA_WORKFLOW.md`. The current source baseline is **Coconut Arena v1.9.373 / Rules Engine 1.9.189**. The package includes the Arena source, Ursula deck and 94-record ledger, Coconut catalog and 30-record passive ledger, game-report tooling, and a Playwright/Firefox test harness.

## Certification status

- The 30 Coconut catalog entries have been inventoried from the active source.
- The production-source Playwright + Firefox adapter is implemented.
- Initial adapter execution: **3 passed, 0 failed**. This includes real page startup, a production activated-ability payment/effect state assertion, and production Coconut compiler/state initialization.
- The 30 Coconut passive records remain **NOT_RUN** until each passive is exercised in a dedicated production-engine scenario.
- The existing Node VM regression suite is useful supporting coverage, but does not replace live browser gameplay or full-match certification.

**No Coconut passive or deck ability is marked gameplay-certified until its own production Arena scenario and assertions pass.**
