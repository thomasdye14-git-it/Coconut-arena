# Coconut Format — Master Certification Program

**Active Arena baseline:** v1.9.373 — Rules Engine 1.9.189  
**Source:** `arena-current.html`  
**Program scope:** every Coconut passive ability and every printed ability/effect in every associated Coconut deck. This is not an Ursula-only project.

## Certification rules

A record is **PASS** only after a scenario executes against the same Arena resolver/state functions used by live gameplay and all positive, negative, cost, timing, and relevant multiplayer assertions pass.

Statuses remain separate:
- `PASS`: real Arena runtime assertions passed.
- `FAIL`: real Arena runtime assertion failed.
- `BLOCKED`: execution could not proceed because a dependency/environment/API is unavailable.
- `NOT_RUN`: no qualifying runtime test has executed.

Catalog lookup, text parsing, compiler recognition, syntax checks, static regression tests, and standalone browser smoke tests are not gameplay certification.

## Program workstreams

1. **Coconut catalog inventory:** extract all 30 catalogued Coconut entries from the active build; record exact IDs, names, printed text, colors, and linked recommended deck.
2. **Deck inventory:** register every supplied/recommended Coconut deck, exact decklist, ink colors, deck size, unique-card count, and card-catalog resolution.
3. **Ability inventory:** enumerate every printed ability/effect record for every deck card, plus each Coconut passive. Do not collapse separate abilities on one card into a single test.
4. **Real-engine adapter:** expose the Arena's live state constructors, payment/legality functions, trigger queue, action resolver, and end-of-action hooks to deterministic tests. The adapter must call production functions, not reimplement rules.
5. **Individual runtime tests:** define setup, trigger/action, expected result, negative/boundary case, actual assertion, and evidence for every record. Run in batches of 10 with durable checkpoints.
6. **Regression:** rerun affected records and relevant shared-engine tests after every fix.
7. **Deck match:** for each deck, run a human seat plus three bots to a genuine victory; verify winner, final lore, turn count, and settled queues/no pending choices.
8. **Cross-Coconut coverage:** test passive abilities interacting with shared timing, payment, challenge, quest, card-play, banish, ready/exert, and multiplayer trigger systems.

## Current inventory baseline

The repository currently contains one detailed deck ledger:
- **Ursula — Deceiver of All:** 60 deck instances, 57 unique cards, 94 printed card ability/effect records. Existing ledger status: 0 PASS / 0 FAIL / 0 BLOCKED / 94 NOT_RUN. Four-player match: NOT_RUN.

The following additional Coconut/deck names have been supplied in the project conversation and are included in the intake queue. Their exact decklists and ability totals must be imported and revalidated against the active build before tests are generated:
- Mickey Mouse Musketeers
- Nick Wilde
- Madrigal Family
- Snow White
- Darkwing Duck
- Rock Star Stitch
- Robin Hood
- Pocahontas
- Dumbo
- Winnie the Pooh
- Donald Duck — Fred Honeywell
- John Silver
- Tinker Bell

These are intake records, not claims that all 30 catalog entries or all associated decks have been inventoried. The full 30-entry catalog must be extracted from v1.9.373 and reconciled with user-supplied decks before the program denominator is declared complete.

## Current blockers and verified boundaries

- `tests/ENGINE_ADAPTER_PENDING.md` states that the existing harness has not yet been connected to the Arena's actual runtime resolver/state APIs. This is the critical blocker to genuine ability certification.
- Historical workspace validation: 111/111 inline script syntax checks, 489/489 existing Node VM regression assertions, and 16 targeted v1.9.373 assertions. These are regression/static harness results, not per-card gameplay certification.
- Firefox was previously smoke-tested on a standalone fixture only. A real Arena UI match against v1.9.373 was not certified in that checkpoint.
- The December 24, 2026 four-player game report reached a winner but recorded severe bot resolution wait overhead and a player-reported opponent-activated-ability ink-payment issue. Track these as runtime investigation items; do not assume the exported match proves a permanent freeze.
- Chromium remains excluded due to the prior administrator policy error. Use the established Firefox runner when the actual Arena can be staged there.

## Checkpoint requirements

After every 10 individual runtime records and at each major milestone, save:
- a dated JSON batch result;
- the updated per-deck ledger(s);
- `reports/progress.json`;
- a short Markdown checkpoint with build/hash, runner/browser versions, counts by status, failures/blockers, and evidence paths.

Never mark an entire deck or Coconut certified from a partial batch. Never count one card's successful ability as proof for another ability on the same card.

## Immediate execution order

1. Extract and reconcile all 30 Coconut catalog entries from the active v1.9.373 source.
2. Import all known decklists and create a global per-record index; preserve Ursula's 94 rows as one deck-specific ledger.
3. Resolve the real-engine adapter blocker and prove it with one known, deterministic ability scenario.
4. Begin the first 10-record runtime batch only after that adapter proof passes.
5. Continue across all decks in checkpointed batches; publish aggregate status by Coconut, deck, and ability family.
