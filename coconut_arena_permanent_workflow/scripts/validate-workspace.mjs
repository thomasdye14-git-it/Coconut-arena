import fs from 'node:fs';
import crypto from 'node:crypto';
import path from 'node:path';

const root = process.cwd();
const required = [
  'arena-current.html',
  'decks/Ursula_Deceiver_Coconut_Deck.txt',
  'reports/Ursula_94_Ability_Runtime_Test_Ledger.json',
  'reports/Ursula_Deceiver_Coconut_Deck_Validation.json',
  'COCONUT_ARENA_WORKFLOW.md'
];
const missing = required.filter(f => !fs.existsSync(path.join(root, f)));
if (missing.length) throw new Error(`Missing required workspace files: ${missing.join(', ')}`);
const html = fs.readFileSync(path.join(root, 'arena-current.html'));
const title = html.toString('utf8').match(/<title>([^<]*)<\/title>/i)?.[1] ?? 'unknown';
const ledger = JSON.parse(fs.readFileSync(path.join(root, 'reports/Ursula_94_Ability_Runtime_Test_Ledger.json'), 'utf8'));
const rows = Array.isArray(ledger.rows) ? ledger.rows : [];
if (rows.length !== 94) throw new Error(`Expected 94 ledger rows, found ${rows.length}`);
const allowed = new Set(['PASS','FAIL','BLOCKED','NOT_RUN']);
for (const row of rows) if (!allowed.has(row.runtimeStatus)) throw new Error(`Invalid runtime status for ${row.testId}: ${row.runtimeStatus}`);
const counts = Object.fromEntries([...allowed].map(k => [k, rows.filter(r => r.runtimeStatus === k).length]));
const result = {
  checkedAt: new Date().toISOString(),
  buildTitle: title,
  buildBytes: html.length,
  buildSha256: crypto.createHash('sha256').update(html).digest('hex'),
  ledgerRows: rows.length,
  ledgerStatusCounts: counts,
  structuralValidation: ledger.structuralValidation,
  runtimeCertification: ledger.runtimeCertification,
  note: 'Workspace integrity check only; it does not execute gameplay or certify abilities.'
};
fs.mkdirSync(path.join(root, 'reports'), { recursive: true });
fs.writeFileSync(path.join(root, 'reports/workspace-validation.json'), JSON.stringify(result, null, 2));
console.log(JSON.stringify({ buildTitle: title, buildBytes: html.length, ledgerRows: rows.length, statusCounts: counts, result: 'workspace-valid' }, null, 2));
