# Known Gameplay Issues — checkpoint v1.9.373

## Source game report
- `coconut-arena-game-report-2026-12-11T15-22-03-724Z.json`
- Arena 1.9.367 / Rules Engine 1.9.189; 49 turns, 13 rounds, 506 log entries.

## Latest report findings

### ARENA-BUG-004 — Bot activated abilities present choices to the human player
- Affected cards: Rivera Family Photo and Ursula's Cauldron.
- Cause identified: the live-match announcement guard bypassed the bot-aware activated-ability resolver, falling back to the human modal path.
- v1.9.373: implemented; bot and human paths both pass targeted tests with live announcements forced on.
- Status: IMPLEMENTED / TARGETED PASS / LIVE MATCH RETEST PENDING.

### ARENA-BUG-005 — Tinker Bell — Giant Fairy cannot Shift onto Morph — Little Imitator
- Cause identified: Morph's Advanced Mimicry rules text contains line breaks; the exact phrase matcher did not normalize whitespace.
- v1.9.373: implemented; legal target, non-Shift rejection, actual Shift, 4-ink payment, and Morph-under-Tinker stack all pass targeted tests. Duo Shift is also tested through actual execution using Morph as its single base; Universal Shift legality is covered.
- Status: IMPLEMENTED / TARGETED PASS / LIVE MATCH RETEST PENDING.

### ARENA-BUG-006 — Mulan — Elite Archer Shift bonus support warning
- v1.9.373 preserves the engine's existing `dwMulanEliteShift` event-aware resolver rather than replacing it with an unconditional Strength buff.
- Targeted tests pass: normal play grants no bonus; Shift play grants exactly +3 Strength.
- Status: TARGETED PASS / LIVE MATCH RETEST PENDING.

### ARENA-BUG-007 — Diablo — Maleficent's Spy hand inspection reported unsupported
- v1.9.373 classifies the private opponent-hand inspection operation as verified.
- Targeted test confirms inspected hands are stored only for the controlling player.
- Status: TARGETED PASS / LIVE MATCH RETEST PENDING.

### ARENA-BUG-008 — Long pauses during four-player play
- v1.9.373 adds bounded timing instrumentation for rendering, trigger queueing, action resolution, bot turns, and choice/trigger modal wait time. Metrics are attached to exported support reports.
- No live v1.9.373 match has been run; no performance improvement is claimed yet.
- Status: INSTRUMENTED / AWAITING LIVE MATCH TIMING DATA.

## Older unresolved findings from the earlier report

### ARENA-BUG-001 — Location movement cost paid as zero
- Status: OPEN / NOT RETESTED.

### ARENA-BUG-002 — Fred Honeywell Boost discount eligibility
- Status: OPEN / NEEDS CARD-TEXT CONFIRMATION / NOT RETESTED.

### ARENA-BUG-003 — Scrooge McDuck — Ghostly Ebenezer under-card count after leaving play
- Status: OPEN / NOT RETESTED.

## Certification boundary
- 489 existing engine regression assertions passed across 13 suites.
- 16 targeted v1.9.373 assertions passed.
- 111 inline JavaScript blocks passed syntax checks.
- No live Firefox match has been run against v1.9.373.
- Ursula's separate 94-record ability ledger remains 0 passed / 94 not run.
