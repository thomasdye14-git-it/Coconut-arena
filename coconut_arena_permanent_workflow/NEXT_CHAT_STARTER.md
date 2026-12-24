# Coconut Arena — Continue from the permanent workflow

Continue the existing Coconut Arena project. Do not restart from scratch and do not ask the user to re-enter known deck lists.

1. Read `COCONUT_ARENA_WORKFLOW.md`, `reports/progress.json`, and `bugs/KNOWN_ISSUES.md` first.
2. Use the Library folder `/Coconut Arena/` as the durable source of truth. The complete starter package is `Coconut_Arena_Permanent_Workflow_v1.zip`; active Arena source is v1.9.368.
3. Reopen the persistent Vercel named sandbox `ursula-playwright-firefox` in project `coconut_arena`; use Playwright + Firefox only. Chromium is excluded due to `ERR_BLOCKED_BY_ADMINISTRATOR`; do not attempt to bypass the restriction.
4. Stage the active Arena HTML and Ursula deck/ledger into the remote workspace before running Arena UI tests. The Firefox standalone smoke and Playwright test discovery passed, but the Arena UI tests have not been run yet.
5. Address the three open gameplay issues from the v1.9.367 report: location movement cost, Fred Honeywell Boost discount eligibility, and Scrooge Ghostly Ebenezer under-card state after leaving play.
6. Revalidate the 94-record Ursula inventory against v1.9.368, then execute actual rules-engine tests in batches of 10 with saved checkpoints. Do not count any record as passed unless the live Arena resolver ran and assertions passed.
7. Complete a genuine human-versus-three-bots match before claiming deck certification.

Keep conversation output compact. Save source, ledgers, raw logs, and checkpoints as files. After each batch, report only the concise status and saved artifact references.
