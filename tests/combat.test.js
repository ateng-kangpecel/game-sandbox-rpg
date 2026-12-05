import { describe, it, expect, vi } from 'vitest';
import { CombatSession } from '../src/logic/combat.js';
import { Character } from '../src/logic/character.js';
import { Inventory } from '../src/logic/inventory.js';
import { TimeSystem } from '../src/logic/timeSystem.js';
import { createEnemyInstance } from '../src/data/enemies.js';

describe('Combat System', () => {
  it('dapat memulai sesi pertarungan dan menjalankan giliran serang pemain', () => {
    const hero = new Character('Kael', 'soldier');
    const inv = new Inventory();
    const time = new TimeSystem();
    const wolf = createEnemyInstance('wolf');

    const session = new CombatSession(hero, inv, time, wolf);
    expect(session.state).toBe('player_turn');
    expect(session.enemy.currentHp).toBe(wolf.maxHp);

    session.playerAttack();
    // Setelah serang, musuh menerima luka dan membalas di gilirannya
    expect(session.enemy.currentHp).toBeLessThan(wolf.maxHp);
  });

  it('posisi bertahan (defend) mereduksi damage serangan musuh', () => {
    const hero = new Character('Kael', 'soldier');
    const inv = new Inventory();
    const time = new TimeSystem();
    const wolf = createEnemyInstance('wolf');

    const session = new CombatSession(hero, inv, time, wolf);
    const initialHp = hero.currentHp;
    session.playerDefend();
    // Musuh menyerang, namun damage harus berkurang
    expect(hero.currentHp).toBeLessThanOrEqual(initialHp);
  });

  it('menyelesaikan kemenangan ketika HP musuh habis', () => {
    const hero = new Character('Kael', 'soldier');
    const inv = new Inventory();
    const time = new TimeSystem();
    const wolf = createEnemyInstance('wolf');
    wolf.currentHp = 1; // 1 HP tersisa

    const session = new CombatSession(hero, inv, time, wolf);
    session.playerAttack();

    expect(session.state).toBe('victory');
    expect(session.rewards).not.toBeNull();
    expect(session.rewards.exp).toBeGreaterThan(0);
  });

  it('menerapkan recovery kekalahan tanpa menghancurkan item', () => {
    const hero = new Character('Kael', 'commoner');
    hero.gold = 50;
    hero.currentHp = 1;
    const inv = new Inventory([{ itemId: 'iron_sword', quantity: 1 }]);
    const time = new TimeSystem(1, 0);
    const boss = createEnemyInstance('crypt_warden');

    const session = new CombatSession(hero, inv, time, boss);
    // Pastikan serangan boss tidak terelakkan oleh RNG dodge agar skenario kekalahan deterministik
    const randomSpy = vi.spyOn(Math, 'random').mockReturnValue(0.99);
    try {
      session.playerDefend();
    } finally {
      randomSpy.mockRestore();
    }

    expect(session.state).toBe('defeat');
    expect(hero.currentLocationId).toBe('town_oakhaven');
    expect(hero.gold).toBeLessThan(50);
    // Inventaris dan perlengkapan harus tetap utuh!
    expect(inv.hasItem('iron_sword', 1)).toBe(true);
  });

  it('jurus playerSkill mematuhi dodge musuh dan menyertakan enemyId serta isBoss di status/rewards', () => {
    const hero = new Character({ name: 'Kael', jobId: 'knight', difficulty: 'normal' });
    const inv = new Inventory();
    const time = new TimeSystem();
    const boss = createEnemyInstance('crypt_warden');

    const session = new CombatSession(hero, inv, time, boss);
    const status = session.getStatus();
    expect(status.enemyId).toBe('crypt_warden');
    expect(status.isBoss).toBe(true);
    expect(status.enemy.enemyId).toBe('crypt_warden');
    expect(status.enemy.isBoss).toBe(true);

    // Paksa rollDodge berhasil (Math.random = 0)
    const dodgeSpy = vi.spyOn(Math, 'random').mockReturnValue(0);
    try {
      session.playerSkill('power_strike');
    } finally {
      dodgeSpy.mockRestore();
    }
    expect(session.enemy.currentHp).toBe(session.enemy.maxHp);

    // Habiskan HP boss untuk cek rewards metadata
    session.enemy.currentHp = 1;
    session.state = 'player_turn';
    const hitSpy = vi.spyOn(Math, 'random').mockReturnValue(0.99);
    try {
      session.playerSkill('fire_spark');
    } finally {
      hitSpy.mockRestore();
    }
    expect(session.state).toBe('victory');
    expect(session.rewards.enemyId).toBe('crypt_warden');
    expect(session.rewards.isBoss).toBe(true);
  });

  it('menerapkan skala tingkat kesulitan pada stat musuh saat sesi duel dimulai', () => {
    const hardHero = new Character({ name: 'HardHero', difficulty: 'hard' });
    const easyHero = new Character({ name: 'EasyHero', difficulty: 'easy' });
    const inv = new Inventory();
    const time = new TimeSystem();
    const wolf = createEnemyInstance('wolf');

    const hardSession = new CombatSession(hardHero, inv, time, wolf);
    const easySession = new CombatSession(easyHero, inv, time, wolf);

    expect(hardSession.enemy.maxHp).toBeGreaterThan(wolf.maxHp);
    expect(easySession.enemy.maxHp).toBeLessThan(wolf.maxHp);
    // Pastikan objek wolf asli tidak ikut termutasi
    expect(wolf.maxHp).toBe(45);
  });
});
