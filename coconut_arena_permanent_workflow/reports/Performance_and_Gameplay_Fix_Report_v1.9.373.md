# Coconut Arena v1.9.373 — Gameplay Hotfix & Regression Report

**Arena build:** 1.9.373  
**Rules Engine:** 1.9.189  
**Baseline:** v1.9.372 candidate, compared against the December 11, 2026 four-player post-game report (49 turns, 13 rounds, 506 log entries).

## Corrections made

1. **Bot activated-choice ownership — Rivera Family Photo and Ursula's Cauldron**
   - Removed the live-match guard that bypassed the bot-aware activated-ability resolver.
   - Known activated abilities now receive the actual controller's mode: bot owners use deterministic bot selection; human owners retain interactive choice modals.
   - Regression checks cover both cards for bot and human control, with live-match announcements forced on during the tests.

2. **Tinker Bell — Giant Fairy Shift onto Morph — Little Imitator**
   - Morph's Advanced Mimicry text spans multiple lines in the embedded catalog. The matcher now normalizes whitespace before checking the phrase.
   - The test verifies eligibility, rejects a non-Shift card, performs the actual Shift, pays 4 ink, and keeps Morph underneath Tinker Bell.

3. **Mulan — Elite Archer**
   - Removed the hotfix's incomplete parser override and preserved the engine's existing `dwMulanEliteShift` event-aware resolver.
   - Regression checks confirm a normal play does not grant the bonus and a Shift play grants exactly +3 Strength for the turn.

4. **Diablo — Maleficent's Spy**
   - The “look at each opponent's hand” text is classified as a verified private-hand inspection operation.
   - Regression check confirms the inspected hands are stored for Diablo's controller only, not exposed to opponents.

5. **Pause diagnostics**
   - Added bounded timing instrumentation for render, trigger queueing, action resolution, activated abilities, bot-turn execution, explicit pause helpers (`arenaPauseDelay`, `awaitBotResolutionPause`, `waitForBotTurnAdvance`), choice-modal waits, and trigger-modal waits.
   - The performance snapshot is attached to future exported game-support reports.
   - This is measurement instrumentation, not a claim that pauses have already been eliminated. A live four-player Firefox match is still needed to gather real timing data.

## Validation results

- **111 / 111** inline JavaScript blocks passed `node --check`.
- **489 / 489** existing Arena engine regression assertions passed across 13 suites.
- **13 / 13** targeted v1.9.373 regression assertions passed.
- Source checks confirmed the Arena version label is 1.9.373 and the Rules Engine remains 1.9.189.

## Targeted regression coverage

- Tinker Bell Shift legality onto Morph: PASS.
- Morph does not allow shifting a non-Shift card: PASS.
- Actual Tinker Bell Shift execution, ink payment, and Morph stack retention: PASS.
- Mulan normal-play condition: PASS (no +3 Strength).
- Mulan Shift-play condition and +3 Strength resolution: PASS.
- Diablo private-hand inspection and controller-only visibility: PASS.
- Trigger entry retains distinct controller and event actor: PASS.
- Bot Rivera activation does not open a human modal: PASS.
- Human Rivera activation retains its choice modal: PASS.
- Bot Ursula's Cauldron resolves its own deck choice without a human modal: PASS.
- Human Ursula's Cauldron retains its choice modal: PASS.

## Not yet certified

- No full four-player live match has been run against v1.9.373 in Firefox.
- The 489 existing regression assertions and 13 targeted assertions are engine/harness checks, not a substitute for live match certification.
- Performance improvement is not yet measured. The next match export should include the new timing snapshot so compute time can be separated from player choice wait time.
- The complete Ursula 94-ability ledger remains a separate certification task; these targeted fixes do not mark all 94 abilities passed.
