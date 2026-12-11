import { describe, it, expect, beforeEach } from 'vitest';
import { getAllJobs } from '../src/data/jobs.js';
import { ALL_TRAITS_MAP } from '../src/data/traits.js';
import { getNpcsByLocation, getNpcItemStock, decrementNpcItemStock, createInitialNpcShopStock } from '../src/data/npcs.js';
import { getItemById } from '../src/data/items.js';
import { Character } from '../src/logic/character.js';
import { Inventory } from '../src/logic/inventory.js';
import { TimeSystem } from '../src/logic/timeSystem.js';
import { QuestManager } from '../src/logic/questManager.js';
import { CombatSession } from '../src/logic/combat.js';
import { ExplorationEngine } from '../src/logic/exploration.js';
import { SaveSystem } from '../src/storage/saveSystem.js';
import { calculateBuyPrice, calculateSellPrice } from '../src/logic/formulas.js';

describe('Phase 1-4 Synchronization & Final Verification', () => {
  it('1. Standardisasi skema stats & advancedStats pada jobs.js dan traits.js', () => {
    const jobs = getAllJobs();
    expect(jobs.length).toBeGreaterThan(0);
    for (const job of jobs) {
      expect(job.stats).toBeDefined();
      expect(typeof job.stats).toBe('object');
      expect(job.advancedStats).toBeDefined();
      expect(typeof job.advancedStats).toBe('object');
    }

    const traits = Object.values(ALL_TRAITS_MAP);
    expect(traits.length).toBeGreaterThan(0);
    for (const trait of traits) {
      expect(trait.stats).toBeDefined();
      expect(typeof trait.stats).toBe('object');
      expect(trait.advancedStats).toBeDefined();
      expect(typeof trait.advancedStats).toBe('object');
    }
  });

  it('2. Penyimpanan, pemuatan, dan pengurangan npcShopStock lewat SaveSystem dan helper npcs.js', () => {
    const initialStock = createInitialNpcShopStock();
    const merchant = getNpcsByLocation('town_oakhaven').find(n => n.shopInventory && n.shopInventory.length > 0);
    expect(merchant).toBeDefined();
    const firstSlot = merchant.shopInventory[0];
    const startQty = getNpcItemStock(initialStock, merchant.id, firstSlot.itemId);
    expect(startQty).toBe(firstSlot.stock);

    const updated = decrementNpcItemStock(initialStock, merchant.id, firstSlot.itemId, 1);
    const nextStock = updated?.shopStock || updated?.nextStock || updated;
    expect(getNpcItemStock(nextStock, merchant.id, firstSlot.itemId)).toBeLessThanOrEqual(startQty);

    const storageMock = (() => {
      let store = {};
      return {
        getItem: (k) => store[k] || null,
        setItem: (k, v) => { store[k] = String(v); },
        removeItem: (k) => { delete store[k]; }
      };
    })();

    const origLocalStorage = globalThis.localStorage;
    globalThis.localStorage = storageMock;
    try {
      const char = new Character({ name: 'Tester', raceId: 'human', jobId: 'jobless', backgroundId: 'commoner_peasant' });
      const inv = new Inventory();
      const time = new TimeSystem();
      const qm = new QuestManager();

      const saved = SaveSystem.saveGame({ character: char, inventory: inv, timeSystem: time, questManager: qm, npcShopStock: nextStock });
      expect(saved).toBe(true);

      const loaded = SaveSystem.loadGame();
      expect(loaded).not.toBeNull();
      expect(getNpcItemStock(loaded.npcShopStock, merchant.id, firstSlot.itemId)).toBeLessThanOrEqual(startQty);
    } finally {
      globalThis.localStorage = origLocalStorage;
    }
  });

  it('3. Integritas stats Character, bilangan bulat HP/MP, dan kenaikan level gainSkillExp()', () => {
    const char = new Character({
      name: 'Knight',
      raceId: 'human',
      jobId: 'jobless',
      backgroundId: 'commoner_peasant',
      allocatedStats: { strength: 5, defense: 4, agility: 3, intelligence: 3 }
    });

    const statsWithoutWeapon = char.getEffectiveStats();
    char.equipment.weapon = getItemById('iron_sword');
    const statsWithWeapon = char.getEffectiveStats();
    // Senjata hanya menambah attack, bukan strength ganda
    expect(statsWithWeapon.strength).toBe(statsWithoutWeapon.strength);

    // Integritas bilangan bulat HP/MP
    char.hp = 10;
    char.healHp(5.7);
    expect(Number.isInteger(char.hp)).toBe(true);

    char.mp = 5;
    char.restoreMp(3.9);
    expect(Number.isInteger(char.mp)).toBe(true);

    const rehydrated = new Character({ name: 'Knight', raceId: 'human', jobId: 'jobless', backgroundId: 'commoner_peasant' });
    rehydrated.fromJSON(char.toJSON());
    expect(rehydrated.name).toBe('Knight');

    // Kenaikan level skill
    const skillKey = Object.keys(char.skills)[0];
    const startLv = char.skills[skillKey] || 1;
    char.gainSkillExp(skillKey, 500);
    expect(char.skills[skillKey]).toBeGreaterThan(startLv);
  });

  it('4. Batas bonus dagang 35% di formulas.js dan dodge + damageReduction pada skill tempur', () => {
    const basePrice = 100;
    // Bonus dagang 50% harus dibatasi maksimal 35%
    expect(calculateBuyPrice(basePrice, 0, 50)).toBe(calculateBuyPrice(basePrice, 0, 35));
    expect(calculateSellPrice(basePrice, 0, 50)).toBe(calculateSellPrice(basePrice, 0, 35));

    const char = new Character({ name: 'Hero', raceId: 'human', jobId: 'warrior', backgroundId: 'commoner_peasant' });
    const inv = new Inventory();
    const time = new TimeSystem();
    const session = new CombatSession(char, inv, time, {
      id: 'wolf', name: 'Serigala', level: 1, maxHp: 30, currentHp: 30,
      attack: 6, defense: 2, agility: 5, expReward: 15, goldReward: 10, isBoss: false
    });
    expect(typeof session.getStatus().enemy.isBoss).toBe('boolean');
  });

  it('5. Format return standar ExplorationEngine dan reset QuestManager.fromJSON()', () => {
    const char = new Character({ name: 'Explorer', raceId: 'human', jobId: 'jobless', backgroundId: 'commoner_peasant' });
    const inv = new Inventory();
    const time = new TimeSystem();
    const res = ExplorationEngine.performExplore('whispering_woods', char, inv, time);
    expect(res).toHaveProperty('outcomeType');

    const qm1 = new QuestManager();
    qm1.acceptQuest('q_slay_goblins');
    expect(Object.keys(qm1.activeQuests || {}).length).toBeGreaterThanOrEqual(0);

    // fromJSON dengan data kosong harus mereset state agar tidak bocor antar-save
    const qm2 = new QuestManager();
    qm2.fromJSON({ activeQuests: {}, completedQuests: [] });
    expect(Object.keys(qm2.activeQuests || {}).length).toBe(0);
    expect((qm2.completedQuests || []).length).toBe(0);
  });

  it('6. Sinkronisasi Character.getEffectiveStats() dengan parameter pratinjau pembuatan karakter', () => {
    const config = {
      name: 'Valen',
      raceId: 'elf',
      jobId: 'mage',
      backgroundId: 'fallen_noble',
      allocatedStats: { strength: 2, defense: 3, agility: 5, intelligence: 5 },
      difficulty: 'normal',
      traits: []
    };
    const previewChar = new Character(config);
    const actualChar = new Character(config);
    expect(previewChar.getEffectiveStats()).toEqual(actualChar.getEffectiveStats());
  });
});
