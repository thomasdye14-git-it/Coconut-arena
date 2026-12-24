# Production engine adapter — initial Firefox execution passed

The production-source Playwright adapter is implemented in `tests/production-engine-adapter.spec.mjs`. It loads the exact repository `arena-current.html` page in Firefox and installs a thin test bridge over the page's existing lexical production functions. The bridge does not implement game rules.

## Verified execution

Executed with Playwright + Firefox against the cloned repository's active source:

- Production Arena page startup: **PASS** — page title and start control present; no uncaught page errors or console errors.
- Production activated ability: **PASS** — the test called `activateBoardAbility` on a fixture board item with a structured 1-ink cost and “Gain 1 lore” effect; asserted ink decreased from 5 to 4 and player lore increased from 0 to 1.
- Production Coconut setup/compiler: **PASS** — created a player through `createPlayer`, initialized global game state, called `resetCoconutTurnState` and `compileCoconutDefinition` for Mufasa, and asserted the expected Coconut ID/state.

**Result: 3 passed, 0 failed** (Playwright Firefox; 49.9 seconds).

## Adapter contract

The adapter calls production functions:
- `createPlayer`
- `activateBoardAbility`
- `parseActivatedAbilityBlocks`
- `compileCoconutDefinition`
- `resetCoconutTurnState`
- `coconutState`

The bridge is installed only by the test, after the real Arena page loads. Test fixtures provide state and card inputs; assertions inspect production state changes.

## Remaining scope

This is the first working production-source Firefox adapter milestone, not complete gameplay certification. It does not yet prove all Coconut passives, all 94 Ursula records, every deck's card effects, trigger-choice UI, bot turns, or a complete four-player match. Those records remain NOT_RUN until their own production-engine scenarios are executed.
