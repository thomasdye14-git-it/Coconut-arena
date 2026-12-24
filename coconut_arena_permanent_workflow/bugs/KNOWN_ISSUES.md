# Known gameplay issues

Source: user-exported Coconut Arena game report, Arena v1.9.367, rules engine v1.9.189, exported 2026-12-11T06:01:04Z.

## ARENA-BUG-001 — Location movement cost paid as zero
- Reported at turn 9, round 3.
- Log: Prince John - Greediest of All moved to Hundred Acre Island - Pooh's Home for 0 ink; log says its location gained Resist 0 from John Silver Coconut.
- Player observation: moving to a location must pay the required ink unless an ability permits free movement.
- Reproduction: use a location with a nonzero printed move cost; move a character with no move discount; inspect ink spent and location modifiers.
- Assertions: normal move pays printed cost; insufficient ink blocks movement; only explicit effect/modifier can reduce cost; Resist must not be mistaken for move-cost reduction.
- Status: OPEN / NOT RETESTED.

## ARENA-BUG-002 — Fred Honeywell Boost discount eligibility
- Reported at turn 13, round 4.
- Log: Donald Duck - Fred Honeywell played ready for 3 ink.
- Player observation: card appeared to receive a discount despite not having Boost.
- Coconut text recorded in the match: pay 1 less to use Boost abilities and to play characters or locations with Boost.
- Reproduction: compare Fred Honeywell or other non-Boost cards against cards/locations that do have Boost; verify actual printed card text and coconut rule scope.
- Assertions: discount applies only to the explicit Boost-eligible object/action; no discount to non-Boost card; no duplicate stacking.
- Status: OPEN / NEEDS CARD-TEXT CONFIRMATION / NOT RETESTED.

## ARENA-BUG-003 — Scrooge Ghostly Ebenezer under-card count persists across leaving play
- Reported at turn 21, round 6.
- Relevant history: Scrooge was returned to hand by Wake Up, Alice! at turn 15; replayed later and then received facedown cards underneath via Boost.
- Player observation: the Scrooge card appeared to count cards previously underneath it even after it had left play.
- Reproduction: put one or more cards under Scrooge, move Scrooge out of play, then replay the card and compare the new instance's count.
- Assertions: on-leave-play lifecycle follows the printed ability/rules; under-card references and derived counters do not leak to a new incarnation unless card text explicitly requires it.
- Status: OPEN / NOT RETESTED.

Report totals: 0 unsupported abilities, 0 unsupported occurrences, 0 runtime errors, 3 player-reported issues.
