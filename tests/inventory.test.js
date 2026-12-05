import { describe, it, expect } from 'vitest';
import { Inventory } from '../src/logic/inventory.js';
import { Character } from '../src/logic/character.js';

describe('Inventory System', () => {
  it('dapat menambah dan menumpuk (stack) item', () => {
    const inv = new Inventory();
    inv.addItem('potion_health', 2);
    inv.addItem('potion_health', 3);
    expect(inv.getItemCount('potion_health')).toBe(5);
  });

  it('dapat mengurangi item dan menghapus slot jika habis', () => {
    const inv = new Inventory([{ itemId: 'dried_meat', quantity: 2 }]);
    expect(inv.hasItem('dried_meat', 2)).toBe(true);
    inv.removeItem('dried_meat', 1);
    expect(inv.getItemCount('dried_meat')).toBe(1);
    inv.removeItem('dried_meat', 1);
    expect(inv.hasItem('dried_meat', 1)).toBe(false);
  });

  it('dapat mengonsumsi item pemulih darah', () => {
    const hero = new Character('Kael', 'commoner');
    hero.takeDamage(40);
    const inv = new Inventory([{ itemId: 'potion_health', quantity: 1 }]);

    const result = inv.useConsumable('potion_health', hero);
    expect(result.success).toBe(true);
    expect(inv.getItemCount('potion_health')).toBe(0);
    expect(hero.currentHp).toBe(hero.getEffectiveStats().maxHp);
  });

  it('dapat memasang dan melepas peralatan tubuh', () => {
    const hero = new Character('Kael', 'commoner');
    // Commoner starts with bronze_dagger
    const inv = new Inventory([{ itemId: 'iron_sword', quantity: 1 }]);

    const equipResult = inv.equipItem('iron_sword', hero);
    expect(equipResult.success).toBe(true);
    expect(hero.equipment.weaponId).toBe('iron_sword');
    // Belati lama harus kembali ke tas
    expect(inv.hasItem('bronze_dagger', 1)).toBe(true);

    const unequipResult = inv.unequipItem('weapon', hero);
    expect(unequipResult.success).toBe(true);
    expect(hero.equipment.weaponId).toBeNull();
    expect(inv.hasItem('iron_sword', 1)).toBe(true);
  });
});
