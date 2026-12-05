import { describe, it, expect } from 'vitest';
import { QuestManager } from '../src/logic/questManager.js';
import { Character } from '../src/logic/character.js';
import { Inventory } from '../src/logic/inventory.js';

describe('Quest Manager', () => {
  it('dapat menerima quest baru', () => {
    const qm = new QuestManager();
    expect(qm.getQuestState('quest_herbalist_herbs').status).toBe('available');

    const accepted = qm.acceptQuest('quest_herbalist_herbs');
    expect(accepted).toBe(true);
    expect(qm.getQuestState('quest_herbalist_herbs').status).toBe('active');
  });

  it('memvalidasi penyelesaian quest berbasis pengumpulan item', () => {
    const qm = new QuestManager();
    qm.acceptQuest('quest_herbalist_herbs');

    const hero = new Character('Kael', 'commoner');
    const inv = new Inventory();

    // Belum punya sunbloom flower
    expect(qm.canCompleteQuest('quest_herbalist_herbs', inv)).toBe(false);

    // Tambah 1 bunga
    inv.addItem('sunbloom_flower', 1);
    expect(qm.canCompleteQuest('quest_herbalist_herbs', inv)).toBe(false);

    // Tambah bunga kedua (cukup 2x)
    inv.addItem('sunbloom_flower', 1);
    expect(qm.canCompleteQuest('quest_herbalist_herbs', inv)).toBe(true);

    // Selesaikan quest
    const initialGold = hero.gold;
    const res = qm.completeQuest('quest_herbalist_herbs', hero, inv);
    expect(res.success).toBe(true);
    expect(qm.getQuestState('quest_herbalist_herbs').status).toBe('completed');
    expect(hero.gold).toBeGreaterThan(initialGold);
    // Bunga harus terpotong dari tas
    expect(inv.getItemCount('sunbloom_flower')).toBe(0);
  });

  it('memperbarui progres quest kalahkan musuh (defeat_enemy)', () => {
    const qm = new QuestManager();
    qm.acceptQuest('quest_bounty_bandit');

    expect(qm.getQuestState('quest_bounty_bandit').progress).toBe(0);
    qm.onEnemyDefeated('bandit_scout');
    expect(qm.getQuestState('quest_bounty_bandit').progress).toBe(1);

    const hero = new Character('Kael', 'soldier');
    const inv = new Inventory();
    expect(qm.canCompleteQuest('quest_bounty_bandit', inv)).toBe(true);
  });

  it('mereset questStates saat fromJSON dipanggil agar state sesi sebelumnya tidak bocor', () => {
    const qm = new QuestManager();
    qm.acceptQuest('quest_herbalist_herbs');
    qm.acceptQuest('quest_bounty_bandit');
    qm.onEnemyDefeated('bandit_scout');

    // Muat save lama yang hanya memiliki satu quest aktif atau kosong
    qm.fromJSON({
      quest_herbalist_herbs: { status: 'completed', progress: 0 }
    });

    expect(qm.getQuestState('quest_herbalist_herbs').status).toBe('completed');
    expect(qm.getQuestState('quest_bounty_bandit').status).toBe('available');
    expect(qm.getQuestState('quest_bounty_bandit').progress).toBe(0);
  });
});
