# Coconut Arena continuous integration setup

This repository now includes `.github/workflows/arena-ci.yml`.

## What it does

- Runs the existing workspace validator on pushes to `main`/`master`, pull requests, and manual dispatches.
- Records the Arena source hash.
- Installs Playwright and Firefox in GitHub Actions.
- Runs the current Firefox startup and ledger-inventory smoke tests.
- Uploads validation JSON, the Ursula ledger, Playwright results, traces, and screenshots as workflow artifacts when available.

## Important certification boundary

A green workflow is **not** a 94-ability certification. The current Playwright suite checks that the 94-row ledger is structurally intact and that the Arena starts without the currently monitored startup errors. `tests/ENGINE_ADAPTER_PENDING.md` documents that the Arena's live rules-engine APIs still need to be connected to a test adapter. Do not change any ledger row from `NOT_RUN` until an assertion executes against the same resolver/state functions used by live gameplay.

## Enable it

1. Add the contents of this package to the root of `https://github.com/thomasdye14-git-it/Coconut-arena` and commit them to `main`. The repository is currently public; review the source and reports for anything you do not want public before committing.
2. Ensure the default branch is named `main` or `master`, or edit the branch list above.
3. Open the repository's **Actions** tab. If Actions are disabled, enable them for the repository.
4. Run **Coconut Arena CI** once with **Run workflow**.
5. Confirm both jobs complete and download the artifacts. Keep the resulting run URL with the certification record.
6. The repository is already linked to the Vercel project `coconut-arena` (`prj_M9ORHwYW1xUFcQeH0zKR4RYAT8z4`) on production branch `main`. Vercel created a READY deployment from the repository’s initial commit. After committing the Arena source and CI files, verify the new deployment before relying on it.

## Next engineering gate

Implement a test-only adapter that imports/calls the actual Arena resolver and state-transition functions. Then replace the inventory-only test with ability-level tests that create real game states, execute the effect through the live engine path, and assert resulting state. Keep setup/teardown deterministic and record card ID, expected state, observed state, and trace for every test.
