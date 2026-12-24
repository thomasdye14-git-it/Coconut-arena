# Coconut Arena — Permanent Development & Certification Workflow

## Project baseline
- Latest saved Arena source at workflow setup: **v1.9.368 — Pre-Game Banner Suppression** (`arena-current.html`).
- Browser policy: **Do not use Chromium** for project testing. It has returned `ERR_BLOCKED_BY_ADMINISTRATOR` in the prior environment. Do not attempt to bypass administrator policy.
- Primary browser runner: **Playwright + Firefox**, headless, in the persistent Vercel sandbox `ursula-playwright-firefox` under Vercel project `coconut_arena`.
- Firefox launch smoke check: PASS in the separate Vercel sandbox on 2026-12-11. It loaded a simple `data:` fixture and read its title and DOM text. This is an environment smoke test only; it is not yet a Coconut Arena UI test.
- Secondary browser: Playwright WebKit may be evaluated only if Firefox later becomes unavailable and policy permits it. Chromium is excluded.

## Single source of truth
The current Arena HTML, deck lists, test ledgers, bug records, and reports are versioned in this workspace and mirrored to the ChatGPT Library. Keep the active source filename stable as `arena-current.html`; when a new build is accepted, archive the prior one under `artifacts/` and update the active file. Never replace the baseline without preserving the previous build and recording its version and hash.

## Mandatory execution rules
1. Run code and tests in the persistent Vercel sandbox, not inside chat messages.
2. Keep HTML, card catalog JSON, game logs, and full test output out of chat. Return compact summaries only.
3. Use Playwright Firefox. Do not invoke Chromium. Do not disable or work around administrator restrictions.
4. If browser launch is blocked, switch to direct Node.js rules-engine tests only when the actual Arena engine can be loaded and called. Do not count static parsing or compiler checks as gameplay tests.
5. Every ability test must name its printed ability/effect record, state setup, triggering action, expected result, negative/boundary condition, actual assertion, and evidence pointer.
6. A record is `PASS` only when the real Arena rules engine executes the scenario and every assertion passes. Keep `FAIL`, `BLOCKED`, `NOT_RUN`, and `PASS` separate. Fixes require a rerun of the failed case and relevant regressions.
7. Do not report a complete match unless one human seat and three bot seats progress through a real match conclusion with a confirmed winner, final lore, turn count, empty/settled resolution queues, and no unresolved actions.

## Checkpoint protocol
- Save a checkpoint after every **10 individual ability records** and at each major stage (setup, regression, end-to-end match).
- Each checkpoint writes: `reports/progress.json`, a dated results JSON, and a brief Markdown summary.
- Keep full raw browser traces, console logs, and game logs as separate files under `reports/raw/`; never paste them into chat.
- At the end of a run, save the exact Arena build version, SHA-256, test runner version, browser version, date/time, counts by status, and failure IDs.
- Chat summaries should normally be limited to: build, tests attempted/passed/failed/blocked/not-run, match status, top blockers, and links to saved artifacts.

## Required test sequence for each deck
1. Structural/catalog validation (separate from runtime certification).
2. Map every printed ability/effect record to a card-specific scenario and assertions.
3. Run the individual cases in batches of 10. Save every batch checkpoint.
4. Fix defects exposed by tests; rerun affected cases and regression cases.
5. Run the deck-specific human-versus-three-bots match through a genuine victory.
6. Export a final report and ledger. Never infer PASS from resolver coverage, static compiler output, catalog matching, or smoke-test success.

## Active Ursula certification baseline
- Deck: Ursula — Deceiver of All Coconut.
- Inks: Emerald / Ruby / Amethyst (the original first ink was typed `ember`; prior structural validation interpreted it as Emerald because Ursula Coconut is Emerald and the deck has no Amber cards).
- Deck size: 60; 57 unique cards; 94 printed ability/effect records.
- Existing structural validation: PASS (60-card size, 57/57 catalog resolution, ink/copy rules, linked Coconut, and prohibited-card checks).
- Existing runtime certification: **0/94**; four-player match: **NOT RUN**.
- The existing 94 rows are a test plan/ledger, not evidence of runtime passes. Revalidate the ledger against v1.9.368 before execution because the previous inventory was created from a v1.9.366 build.

## Known issues from the v1.9.367 game report
1. **Location movement payment:** move to Hundred Acre Island was logged as costing 0 ink. The player reports the normal movement cost was not paid and no ability should have waived it. Reproduce with a location whose move cost is nonzero; verify payment, cost modifiers, free-move effects, and insufficient-ink rejection.
2. **Donald Duck — Fred Honeywell discount eligibility:** player reports the card was played at a discount despite not having Boost. The Coconut text in the log says the reduction applies to Boost abilities and to characters/locations with Boost. Reproduce with Fred Honeywell and a Boost card; assert non-Boost cards get no reduction and valid Boost cards receive only the defined reduction.
3. **Scrooge McDuck — Ghostly Ebenezer under-card state:** player reports the count of cards under Scrooge persisted after the character left play and was replayed. Reproduce: place cards under Scrooge, move Scrooge out of play, then replay the same physical card; verify lifecycle cleanup/reset against the printed ability and rules.

These are player-reported rule defects, not runtime crashes. The report recorded 0 runtime errors and 0 unsupported abilities. Preserve the report's exact observations; do not silently assume the intended rules outcome without checking the relevant card text and rules.

## How to run
```bash
npm install
npx playwright install firefox
npm run validate
npm run test:firefox
npm run report -- reports/Game_Report_v1.9.367_2026-12-11.json
```

`npm run test:firefox` runs only the Firefox Playwright project. The startup UI checks are UI regression checks; they do not certify card abilities. The 94-card ledger runner must not be marked complete until the Arena's real engine adapter and the individual record assertions are implemented and executed.

## Continuity rule for future chats
Before changing anything, read this workflow file, `reports/progress.json`, and `bugs/KNOWN_ISSUES.md`. Continue from saved checkpoints; do not ask the user to re-enter known decks or repeat structural validation without a reason. Do not send large source files or raw logs into the conversation.

## Persistent Firefox runner environment
- Named sandbox: `ursula-playwright-firefox`
- Project: `coconut_arena` (Vercel)
- Workspace path: `/vercel/ursula-playwright/project`
- `@playwright/test` is installed; Firefox is installed and launched successfully against a standalone fixture.
- `npx playwright test --list` successfully discovers the two Firefox test cases.
- The latest five sandbox snapshots are retained (each follows the Vercel seven-day snapshot expiry). Reopen/resume the named sandbox by name rather than creating a new browser environment.
- The current Arena HTML and Ursula ledger are preserved in the Library package but have not yet been copied into this remote sandbox. Therefore Arena UI tests and the 94 runtime tests remain NOT_RUN.
