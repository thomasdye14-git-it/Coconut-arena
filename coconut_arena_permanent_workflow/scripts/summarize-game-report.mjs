import fs from 'node:fs';
const file = process.argv[2];
if (!file || !fs.existsSync(file)) throw new Error('Usage: npm run report -- <path-to-game-report.json>');
const r = JSON.parse(fs.readFileSync(file, 'utf8'));
const summary = {
  arenaVersion: r.arenaVersion,
  rulesEngineVersion: r.rulesEngineVersion,
  exportedAt: r.exportedAt,
  match: { turns: r.game?.turnCount, rounds: r.game?.round, winner: r.game?.winner },
  totals: {
    unsupportedAbilities: r.summary?.uniqueUnsupportedAbilities,
    unsupportedOccurrences: r.summary?.unsupportedOccurrences,
    runtimeErrors: r.summary?.runtimeErrors,
    playerReportedIssues: r.summary?.playerReportedIssues,
    logEntries: r.summary?.totalLogEntries
  },
  playerReportedIssues: (r.playerReportedIssues ?? []).map(x => ({ turn: x.turn, round: x.round, card: x.cardName, description: x.description }))
};
console.log(JSON.stringify(summary, null, 2));
