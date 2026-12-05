import { describe, it, expect } from 'vitest';
import {
  calculateExpRequiredForLevel,
  calculateSkillExpRequired,
  calculateDamage,
  calculateFleeSuccess,
  calculateSellPrice,
  calculateBuyPrice,
  calculateDefeatGoldPenalty,
  getDifficultyMultipliers
} from '../src/logic/formulas.js';

describe('Gameplay Formulas', () => {
  it('menghitung kebutuhan EXP level dengan benar', () => {
    expect(calculateExpRequiredForLevel(1)).toBe(100);
    expect(calculateExpRequiredForLevel(2)).toBe(150);
    expect(calculateExpRequiredForLevel(3)).toBe(225);
    expect(calculateExpRequiredForLevel(0)).toBe(100);
  });

  it('menghitung kebutuhan EXP skill dengan benar', () => {
    expect(calculateSkillExpRequired(0)).toBe(25);
    expect(calculateSkillExpRequired(5)).toBeGreaterThan(calculateSkillExpRequired(1));
  });

  it('menghitung damage serangan dan memotong 50% jika target bertahan', () => {
    const normalDmg = calculateDamage(20, 5, false, 1.0);
    expect(normalDmg).toBeGreaterThanOrEqual(1);

    const defendedDmg = calculateDamage(20, 5, true, 1.0);
    expect(defendedDmg).toBeLessThanOrEqual(normalDmg);
  });

  it('memastikan damage minimal selalu 1 meskipun defense sangat tinggi', () => {
    const minDmg = calculateDamage(2, 100, true, 1.0);
    expect(minDmg).toBe(1);
  });

  it('menghitung harga beli dan jual dengan pengaruh skill perdagangan', () => {
    const basePrice = 100;
    const sellLowSkill = calculateSellPrice(basePrice, 0);
    const sellHighSkill = calculateSellPrice(basePrice, 20);
    expect(sellHighSkill).toBeGreaterThan(sellLowSkill);

    const buyLowSkill = calculateBuyPrice(basePrice, 0);
    const buyHighSkill = calculateBuyPrice(basePrice, 20);
    expect(buyHighSkill).toBeLessThan(buyLowSkill);
  });

  it('menghitung penalti kekalahan koin emas secara adil', () => {
    expect(calculateDefeatGoldPenalty(100, 0.15, 10)).toBe(15);
    expect(calculateDefeatGoldPenalty(20, 0.15, 10)).toBe(10);
    expect(calculateDefeatGoldPenalty(5, 0.15, 10)).toBe(5);
    expect(calculateDefeatGoldPenalty(0, 0.15, 10)).toBe(0);
  });

  it('memperluas batas kontribusi tradingBonus hingga 35% pada harga beli dan jual', () => {
    const basePrice = 100;
    // tradingBonus 35% -> sellRatio = 0.50 + 0.35 = 0.85
    expect(calculateSellPrice(basePrice, 0, 35)).toBe(85);
    // tradingBonus 35% + skill 10 (0.02) -> totalDiscount = 0.37 (di bawah cap 0.40) -> buy = 63
    expect(calculateBuyPrice(basePrice, 10, 35)).toBe(63);
    // Cap maksimum diskon beli 0.40 -> minimal 60
    expect(calculateBuyPrice(basePrice, 100, 50)).toBe(60);
  });

  it('mengembalikan pengali tingkat kesulitan untuk easy, normal, hard, dan nightmare', () => {
    const easy = getDifficultyMultipliers('easy');
    const normal = getDifficultyMultipliers('normal');
    const hard = getDifficultyMultipliers('hard');
    const nightmare = getDifficultyMultipliers('nightmare');

    expect(normal).toEqual({ enemyHp: 1, enemyAttack: 1, enemyDefense: 1, expReward: 1, goldReward: 1 });
    expect(easy.enemyHp).toBeLessThan(normal.enemyHp);
    expect(hard.enemyHp).toBeGreaterThan(normal.enemyHp);
    expect(nightmare.enemyHp).toBeGreaterThan(hard.enemyHp);
    expect(nightmare.expReward).toBeGreaterThan(normal.expReward);
    expect(getDifficultyMultipliers('unknown')).toEqual(normal);
  });
});
