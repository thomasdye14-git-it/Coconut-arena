# Engine adapter status — callable production APIs identified; execution pending

The Firefox runner has been smoke-tested against a standalone fixture. The Arena source has not yet been executed in the Firefox harness, and no full browser rules-engine adapter has been certified.

## Production functions identified in v1.9.373

The following functions are defined in `arena-current.html` and are used by live gameplay:

- `activateBoardAbility(card, player, index, ...)` — activated ability entry point, including cost validation/payment and effect resolution.
- `queueTriggersForEvent(type, eventPlayer, eventCard, ...)` — queues triggered abilities from gameplay events.
- `processTriggerQueue(onComplete)` — resolves queued triggers and player choices.
- `applyEffectStepWithContext(step, player, target, state)` — shared effect-step application path.
- `applyActionStep(step, player, target, ...)` — lower-level shared action/effect operation.
- `playCard(card, player, ...)`, `questCard(card, player)`, and the challenge pipeline — live card/turn action paths.
- `createPlayer(...)` and `startGame()` — player/game setup entry points.

These names are an API inventory, not proof that a test adapter can safely invoke every function in isolation. The functions close over the Arena's global game state and UI, so the adapter must initialize the same state shape and stub only presentation boundaries, never rule outcomes.

## Adapter acceptance criteria

1. Load the exact active `arena-current.html` source in a controlled browser context using Playwright + Firefox. Chromium remains excluded.
2. Build realistic game state with the production player/card constructors and the same global state shape used by live play.
3. Invoke production entry points, including `activateBoardAbility`, `queueTriggersForEvent`, and `processTriggerQueue`; do not reimplement costs, targets, triggers, or effects in test code.
4. Assert resulting board/hand/discard/ink/lore/turn state and trigger ordering, not merely parser output or log messages.
5. Capture page errors, console errors, unresolved modals, and timeouts.
6. Keep every unexecuted ledger record **NOT_RUN**. A static parse, source syntax check, or standalone fixture does not qualify as gameplay certification.

## Current status

- API inventory: **identified**.
- Production-source Firefox adapter: **NOT_IMPLEMENTED**.
- Arena startup in Firefox: **NOT_RUN**.
- Live activated/triggered ability certification: **NOT_RUN**.
- Full four-player match certification: **NOT_RUN**.

The next implementation step is a thin Playwright adapter that loads the production page and exposes a controlled test-only bridge to the existing functions after the game initializes. The bridge must not create a parallel rules implementation.
