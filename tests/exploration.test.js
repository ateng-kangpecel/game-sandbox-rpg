import { describe, it, expect, vi } from 'vitest';
import { ExplorationEngine } from '../src/logic/exploration.js';
import { Character } from '../src/logic/character.js';
import { Inventory } from '../src/logic/inventory.js';
import { TimeSystem } from '../src/logic/timeSystem.js';

describe('Exploration Engine', () => {
  it('dapat melakukan pemanenan herba dengan format standar dan menambah skill gathering', () => {
    const hero = new Character('Aria', 'hunter');
    const inv = new Inventory();
    const time = new TimeSystem(1, 0);

    const result = ExplorationEngine.performGathering(hero, inv, time);
    expect(result.outcomeType).toBe('resource');
    expect(result.enemyInstance).toBeNull();
    expect(result.rewards.items.length).toBeGreaterThan(0);
    expect(result.rewards.exp).toBe(15);
    expect(result.rewards.skillExp.skill).toBe('gathering');
    expect(result.rewards.skillExp.amount).toBeGreaterThan(0);
    // Waktu maju 1 periode
    expect(time.periodIndex).toBe(1);
    expect(inv.getItemCount('herb_green')).toBeGreaterThan(0);
  });

  it('dapat melakukan eksplorasi di Whispering Woods dengan skema hasil seragam', () => {
    const hero = new Character('Aria', 'hunter');
    const inv = new Inventory();
    const time = new TimeSystem(1, 0);

    const result = ExplorationEngine.performExplore('whispering_woods', hero, inv, time);
    expect(result).not.toBeNull();
    expect(['combat', 'resource', 'story', 'peaceful']).toContain(result.outcomeType);
    expect(result.rewards).toHaveProperty('items');
    expect(result.rewards).toHaveProperty('gold');
    expect(result.rewards).toHaveProperty('exp');
    expect(result.rewards).toHaveProperty('skillExp');
    expect(time.periodIndex).toBe(1);
  });

  it('dapat melakukan perburuan dengan skema seragam dan menambah skill survival', () => {
    const hero = new Character('Aria', 'hunter');
    const inv = new Inventory();
    const time = new TimeSystem(1, 0);

    const randomSpy = vi.spyOn(Math, 'random').mockReturnValue(0.9);
    try {
      const result = ExplorationEngine.performHunting(hero, inv, time);
      expect(result.outcomeType).toBe('resource');
      expect(result.enemyInstance).toBeNull();
      expect(result.rewards.items.length).toBeGreaterThan(0);
      expect(result.rewards.skillExp.skill).toBe('survival');
      expect(result.rewards.skillExp.amount).toBeGreaterThan(0);
    } finally {
      randomSpy.mockRestore();
    }
  });
});
