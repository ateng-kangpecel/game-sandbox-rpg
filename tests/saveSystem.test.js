import { describe, it, expect, beforeEach } from 'vitest';
import { SaveSystem } from '../src/storage/saveSystem.js';
import { Character } from '../src/logic/character.js';
import { Inventory } from '../src/logic/inventory.js';
import { TimeSystem } from '../src/logic/timeSystem.js';
import { QuestManager } from '../src/logic/questManager.js';
import { createInitialNpcShopStock, decrementNpcItemStock } from '../src/data/npcs.js';
import { GAME_CONFIG } from '../src/config.js';

describe('Save and Load System', () => {
  let mockStorage = {};

  beforeEach(() => {
    mockStorage = {};
    // Mocking window.localStorage for Node environment
    global.localStorage = {
      getItem: (key) => mockStorage[key] || null,
      setItem: (key, val) => { mockStorage[key] = String(val); },
      removeItem: (key) => { delete mockStorage[key]; },
      clear: () => { mockStorage = {}; }
    };
  });

  it('dapat menyimpan dan memuat kembali kondisi permainan secara akurat', () => {
    const hero = new Character('Sir Galahad', 'soldier');
    hero.gold = 77;
    hero.gainExp(150);

    const inv = new Inventory([{ itemId: 'iron_ore', quantity: 5 }]);
    const time = new TimeSystem(3, 2);
    const quests = new QuestManager();
    quests.acceptQuest('quest_herbalist_herbs');

    const npcShopStock = createInitialNpcShopStock();
    decrementNpcItemStock(npcShopStock, 'smith_barris', 'chainmail_vest', 1);

    const state = {
      character: hero,
      inventory: inv,
      timeSystem: time,
      questManager: quests,
      npcShopStock
    };

    const saveSuccess = SaveSystem.saveGame(state);
    expect(saveSuccess).toBe(true);
    expect(SaveSystem.hasSaveGame()).toBe(true);

    const loadedData = SaveSystem.loadGame();
    expect(loadedData).not.toBeNull();
    expect(loadedData.version).toBe(GAME_CONFIG.SAVE_VERSION);
    expect(loadedData.npcShopStock.smith_barris.chainmail_vest).toBe(0);
    expect(loadedData.npcShopStock.smith_barris.iron_sword).toBe(3);

    // Pulihkan ke objek baru
    const restoredHero = new Character();
    restoredHero.fromJSON(loadedData.character);
    expect(restoredHero.name).toBe('Sir Galahad');
    expect(restoredHero.gold).toBe(77);
    expect(restoredHero.level).toBe(2);

    const restoredInv = new Inventory();
    restoredInv.fromJSON(loadedData.inventory);
    expect(restoredInv.getItemCount('iron_ore')).toBe(5);

    const restoredTime = new TimeSystem();
    restoredTime.fromJSON(loadedData.timeSystem);
    expect(restoredTime.day).toBe(3);
    expect(restoredTime.periodIndex).toBe(2);

    const restoredQuests = new QuestManager();
    restoredQuests.fromJSON(loadedData.questManager);
    expect(restoredQuests.getQuestState('quest_herbalist_herbs').status).toBe('active');
  });

  it('menangani data korup atau kosong dengan aman tanpa melempar exception', () => {
    mockStorage[GAME_CONFIG.STORAGE_KEY] = 'bukan json valid {{{';
    const result = SaveSystem.loadGame();
    expect(result).toBeNull();
  });

  it('mengisi stok toko NPC default saat memuat save lama yang belum memiliki npcShopStock', () => {
    const hero = new Character({ name: 'Legacy Hero' });
    const inv = new Inventory();
    mockStorage[GAME_CONFIG.STORAGE_KEY] = JSON.stringify({
      version: 1,
      character: hero.toJSON(),
      inventory: inv.toJSON()
    });

    const loaded = SaveSystem.loadGame();
    expect(loaded).not.toBeNull();
    expect(loaded.npcShopStock).toBeDefined();
    expect(loaded.npcShopStock.smith_barris.chainmail_vest).toBe(1);
  });
});
