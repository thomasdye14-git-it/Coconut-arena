# Coconut Arena — Recovery execution checkpoint

Date: 2026-12-23
Baseline: Coconut Arena v1.9.373 — Rules Engine 1.9.189
Source: `arena-current.html`
SHA-256: `6d5d1ec8bb49dea8c7712d0192721aac8ec2a8eb87429ea26bbdba738de8a3b7`

## Completed in this session
- Recovered the permanent workflow ZIP and extracted its project files.
- Confirmed the active HTML is 11,808,059 bytes and its SHA-256 matches the saved v1.9.373 validation record.
- Ran `node scripts/validate-workspace.mjs`: workspace-valid; 94 ledger rows; 0 PASS, 0 FAIL, 0 BLOCKED, 94 NOT_RUN.
- Ran `node scripts/hash-build.mjs`: hash matches the saved baseline.

## Execution blockers
- The named Firefox sandbox's most recent session is stopped. Attempting to create a replacement sandbox from its retained snapshot was denied by Vercel with HTTP 403 (not authorized). No CLI fallback was available in this environment.
- Local `npm install` did not complete before timeout; `node_modules` is absent, so Playwright tests could not be run locally.
- `tests/ENGINE_ADAPTER_PENDING.md` explicitly confirms that the Arena has not yet been connected to the certification harness and that the 94-record ledger must not be executed until an adapter calls the live Arena resolver/state APIs.

## Status (do not infer PASS)
- Structural workspace validation: PASS.
- Firefox startup/UI tests: NOT_RUN.
- Live Arena match: NOT_RUN.
- Ursula ability records: 0/94 PASS; 94/94 NOT_RUN.
- Known gameplay issues ARENA-BUG-001 through ARENA-BUG-003: remain OPEN / NOT RETESTED.

## Next actions once Vercel access is restored
1. Resume or recreate the named Firefox sandbox with authorized project/team access; stage this exact source and deck ledger.
2. Run the Firefox startup/UI suite.
3. Implement and verify the real-engine test adapter before executing the 94 ability records in batches of 10.
4. Reproduce and fix location movement cost, Fred Honeywell Boost discount eligibility, and Scrooge Ghostly Ebenezer lifecycle state; rerun targeted regressions.
5. Complete a genuine human-versus-three-bots match and record winner, lore, turns, queue state, and logs.
