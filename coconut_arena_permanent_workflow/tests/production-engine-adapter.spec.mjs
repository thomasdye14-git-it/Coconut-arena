import { test, expect } from '@playwright/test';

/**
 * Thin adapter over the production Arena page.
 * It deliberately calls the same lexical functions as live gameplay; it contains
 * no replacement rules logic. Test fixtures only construct the input game state.
 */
async function installProductionBridge(page) {
  await page.addScriptTag({ content: `
    window.__coconutArenaProduction = {
      versions: () => ({
        arena: document.querySelector('[data-arena-version]')?.getAttribute('data-arena-version') || document.body.innerText.match(/v1\\.9\\.\\d+/)?.[0] || null,
        rules: document.body.innerText.match(/Rules Engine [0-9.]+/)?.[0] || null
      }),
      setup: (players, turn = 0, turnCount = 100) => {
        G = {
          players, turn, turnCount, started: true, winner: null,
          triggerQueue: [], triggerContinuations: [], triggerModalOpen: false,
          actionResolution: null, oncePerTurnTriggers: {}
        };
        return { playerCount: G.players.length, currentPlayer: current()?.name };
      },
      createPlayer: (name, human = false, coconutId = null) => {
        const coconut = coconutId ? coconutById(coconutId) : null;
        return createPlayer(name, 'balanced', [], human, coconut, 'amber, amethyst, emerald, ruby, sapphire, steel');
      },
      activate: (playerName, cardId, index = 0) => {
        const p = G.players.find(x => x.name === playerName);
        const c = p?.board.find(x => x.id === cardId);
        if (!p || !c) throw new Error('Fixture source card was not found on the requested board.');
        return activateBoardAbility(c, p, index);
      },
      quest: (playerName, cardId) => {
        const p = G.players.find(x => x.name === playerName);
        const c = p?.board.find(x => x.id === cardId);
        if (!p || !c) throw new Error('Fixture character was not found on the requested board.');
        return questCard(c, p);
      },
      snapshot: () => ({
        turn: G.turn, turnCount: G.turnCount, winner: G.winner || null,
        players: G.players.map(p => ({
          name: p.name, lore: p.lore, ink: p.ink, inkDrops: p.inkDrops,
          hand: p.hand.map(c => c.id), discard: p.discard.map(c => c.id),
          board: p.board.map(c => ({ id: c.id, name: c.name, exerted: !!c.exerted, damage: Number(c.damage) || 0, lore: effectiveLore(c) }))
        })),
        queuedTriggers: G.triggerQueue.length,
        actionResolution: !!G.actionResolution
      }),
      parseActivated: (card) => parseActivatedAbilityBlocks(card).map(a => ({
        cost: a.cost, effect: a.effect, structured: !!a.structured, unsupportedCosts: !!a.unsupportedCosts
      })),
      compileEffect: (text, type = 'Character') => compileEffectProgram(text, { type })
    };
  ` });
}

test('production Arena page starts without uncaught browser errors', async ({ page }) => {
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('/arena-current.html', { waitUntil: 'domcontentloaded' });
  await expect(page).toHaveTitle(/Coconut Arena/i);
  await expect(page.locator('#startBtn')).toBeVisible();
  expect(errors).toEqual([]);
});

test('adapter invokes the production activated-ability resolver and asserts resulting game state', async ({ page }) => {
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto('/arena-current.html', { waitUntil: 'domcontentloaded' });
  await installProductionBridge(page);

  const result = await page.evaluate(() => {
    const api = window.__coconutArenaProduction;
    const p = api.createPlayer('Adapter Human', true);
    p.ink = 5;
    p.maxInk = 5;
    const source = {
      id: 'adapter-lore-source', name: 'Adapter Lore Source', type: 'Item',
      text: '', ink: 'Amber', cost: 2, exerted: false,
      sourceAbilityRecords: [{
        type: 'activated', name: 'TEST ACTIVATE', costs: ['1 ink'],
        costsText: '1 ink', effect: 'Gain 1 lore.',
        fullText: 'TEST ACTIVATE — Pay 1 ink: Gain 1 lore.'
      }]
    };
    p.board = [source];
    api.setup([p], 0, 100);
    const parsed = api.parseActivated(source);
    const activated = api.activate(p.name, source.id, 0);
    return { parsed, activated, state: api.snapshot() };
  });

  expect(result.parsed).toHaveLength(1);
  expect(result.parsed[0].unsupportedCosts).toBe(false);
  expect(result.activated).toBeTruthy();
  expect(result.state.players[0].lore).toBe(1);
  expect(result.state.players[0].ink).toBe(4);
  expect(errors).toEqual([]);
});

test('adapter calls the production Coconut compiler and turn-state initializer', async ({ page }) => {
  await page.goto('/arena-current.html', { waitUntil: 'domcontentloaded' });
  await installProductionBridge(page);
  const result = await page.evaluate(() => {
    const api = window.__coconutArenaProduction;
    const p = api.createPlayer('Coconut Adapter', true, 'mufasa');
    api.setup([p]);
    resetCoconutTurnState(p);
    return {
      coconutId: p.coconutId,
      compiled: compileCoconutDefinition(p.coconut),
      state: coconutState(p)
    };
  });
  expect(result.coconutId).toBe('mufasa');
  expect(result.compiled.status).not.toBe('none');
  expect(result.state.used).toEqual({});
});
