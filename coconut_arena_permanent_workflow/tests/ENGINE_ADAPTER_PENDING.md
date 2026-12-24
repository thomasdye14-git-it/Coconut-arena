# Engine adapter status — pending

The Firefox runner is verified against a small standalone fixture. The Arena source has not yet been executed in this test harness, and no rules-engine callable interface has been certified.

Before any of the 94 Ursula records can be run, identify the Arena's actual resolver/state APIs and create a test-only adapter in this folder. It must call the same functions used by live gameplay and set up realistic player/card state. Do not write a second implementation of the rules and call it an Arena runtime test. A record remains NOT_RUN until its assertions run against the actual Arena rules engine.
