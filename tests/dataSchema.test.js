/**
 * ============================================================================
 * PENGUJIAN STANDARDISASI DATA & SKEMA FASE 1 (DATA SCHEMA TESTS)
 * ============================================================================
 * Memverifikasi keseragaman skema seluruh modul data dan fitur stok toko NPC:
 * - Keseragaman properti `stats` dan `advancedStats` pada races, backgrounds, jobs, dan traits
 * - Generator trait tingkat kesulitan `nightmare` (4-5 trait buruk)
 * - Properti `subtitle`, `timeCost`, `enemyId`, `requiredItemId`, dan penghapusan `npcs` di locations
 * - Fungsi pelacakan stok toko NPC (`createInitialNpcShopStock`, `getNpcItemStock`, `decrementNpcItemStock`)
 */

import { describe, it, expect } from 'vitest';
import { getAllRaces } from '../src/data/races.js';
import { getAllBackgrounds } from '../src/data/backgrounds.js';
import { getAllJobs } from '../src/data/jobs.js';
import {
  POSITIVE_TRAITS,
  NEGATIVE_TRAITS,
  generateTraitsByDifficulty,
  calculateTraitModifiers
} from '../src/data/traits.js';
import { getAllLocations, getLocationById } from '../src/data/locations.js';
import {
  createInitialNpcShopStock,
  normalizeNpcShopStock,
  getNpcItemStock,
  decrementNpcItemStock,
  getNpcsByLocation
} from '../src/data/npcs.js';

describe('Fase 1: Standardisasi Data & Skema', () => {
  it('menyeragamkan struktur stats dan advancedStats pada races, backgrounds, dan jobs', () => {
    for (const race of getAllRaces()) {
      expect(race.stats).toBeDefined();
      expect(race.advancedStats).toBeDefined();
    }

    for (const bg of getAllBackgrounds()) {
      expect(bg.stats).toBeDefined();
      expect(bg.advancedStats).toBeDefined();
    }

    for (const job of getAllJobs()) {
      expect(job.stats).toBeDefined();
      expect(job.advancedStats).toBeDefined();
      expect(job.bonusStats).toBeUndefined();
    }
  });

  it('memisahkan stat dasar (stats) dan stat lanjutan (advancedStats) pada seluruh traits', () => {
    const basicKeys = new Set(['strength', 'defense', 'agility', 'intelligence', 'maxHp', 'maxMp']);
    const advKeys = new Set(['critRate', 'dodgeRate', 'damageReduction', 'tradingBonus']);

    for (const trait of [...POSITIVE_TRAITS, ...NEGATIVE_TRAITS]) {
      expect(trait.stats).toBeDefined();
      expect(trait.advancedStats).toBeDefined();

      for (const k of Object.keys(trait.stats)) {
        expect(basicKeys.has(k)).toBe(true);
      }
      for (const k of Object.keys(trait.advancedStats)) {
        expect(advKeys.has(k)).toBe(true);
      }
    }

    // Uji kalkulasi gabungan stat dasar, stat lanjutan, dan kompatibilitas save lama
    const mods = calculateTraitModifiers([
      { stats: { strength: 2 }, advancedStats: { critRate: 5 } },
      { stats: { dodgeRate: 4 } } // simulasi format save lama
    ]);
    expect(mods.strength).toBe(2);
    expect(mods.critRate).toBe(5);
    expect(mods.dodgeRate).toBe(4);
  });

  it('menghasilkan 4-5 trait buruk pada kesulitan nightmare', () => {
    for (let i = 0; i < 20; i++) {
      const traits = generateTraitsByDifficulty('nightmare');
      const negCount = traits.filter(t => t.type === 'negative').length;
      expect(negCount).toBeGreaterThanOrEqual(4);
      expect(negCount).toBeLessThanOrEqual(5);
    }
  });

  it('memperbarui metadata lokasi, gating boss, dan menghapus npcs redundan', () => {
    for (const loc of getAllLocations()) {
      expect(typeof loc.subtitle).toBe('string');
      expect(loc.subtitle.length).toBeGreaterThan(0);
      expect(loc.npcs).toBeUndefined();
    }

    const oakhaven = getLocationById('town_oakhaven');
    const restAct = oakhaven.availableActivities.find(a => a.id === 'rest_at_inn');
    expect(restAct.timeCost).toBe(2);
    expect(getNpcsByLocation('town_oakhaven').length).toBe(4);

    const crypt = getLocationById('forgotten_crypt');
    const bossAct = crypt.availableActivities.find(a => a.id === 'challenge_warden');
    expect(bossAct.enemyId).toBe('crypt_warden');
    expect(bossAct.requiredItemId).toBe('crypt_key');
  });

  it('melacak dan mengurangi stok toko NPC secara akurat termasuk item stok terbatas', () => {
    const stockState = createInitialNpcShopStock();
    expect(getNpcItemStock(stockState, 'smith_barris', 'chainmail_vest')).toBe(1);

    const firstBuy = decrementNpcItemStock(stockState, 'smith_barris', 'chainmail_vest', 1);
    expect(firstBuy.success).toBe(true);
    expect(firstBuy.remainingStock).toBe(0);
    expect(getNpcItemStock(stockState, 'smith_barris', 'chainmail_vest')).toBe(0);

    // Pembelian kedua saat stok habis harus ditolak
    const secondBuy = decrementNpcItemStock(stockState, 'smith_barris', 'chainmail_vest', 1);
    expect(secondBuy.success).toBe(false);
    expect(secondBuy.remainingStock).toBe(0);

    // Normalisasi tetap menjaga angka 0 (sold out)
    const normalized = normalizeNpcShopStock(stockState);
    expect(normalized.smith_barris.chainmail_vest).toBe(0);
  });
});
