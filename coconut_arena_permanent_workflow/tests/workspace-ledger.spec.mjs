import { test, expect } from '@playwright/test';
import fs from 'node:fs';

test('Ursula ledger contains 94 individually addressable records (inventory check only)', async () => {
  const ledger = JSON.parse(fs.readFileSync('reports/Ursula_94_Ability_Runtime_Test_Ledger.json', 'utf8'));
  expect(ledger.rows).toHaveLength(94);
  expect(new Set(ledger.rows.map(row => row.testId)).size).toBe(94);
  // This checks inventory integrity only. It intentionally does not mark any ability as runtime-tested.
});
