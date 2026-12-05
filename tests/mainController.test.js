import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { GameController } from '../src/main.js';
import { ModalView } from '../src/ui/modalView.js';
import { CombatView } from '../src/ui/combatView.js';
import { SaveSystem } from '../src/storage/saveSystem.js';
import { Character } from '../src/logic/character.js';
import { Inventory } from '../src/logic/inventory.js';
import { TimeSystem } from '../src/logic/timeSystem.js';
import { QuestManager } from '../src/logic/questManager.js';
import { ExplorationEngine } from '../src/logic/exploration.js';
import { NPCS, createInitialNpcShopStock, getNpcItemStock } from '../src/data/npcs.js';
import { getLocationById } from '../src/data/locations.js';
import { getItemById } from '../src/data/items.js';
import { GAME_CONFIG } from '../src/config.js';

function createMockElement(id = '') {
  const listeners = {};
  return {
    id,
    innerHTML: '',
    textContent: '',
    value: '',
    style: {},
    classList: {
      add: vi.fn(),
      remove: vi.fn(),
      contains: vi.fn(() => false)
    },
    addEventListener: vi.fn((evt, cb) => {
      listeners[evt] = listeners[evt] || [];
      listeners[evt].push(cb);
    }),
    dispatch: (evt, eventObj = {}) => {
      (listeners[evt] || []).forEach(cb => cb({ currentTarget: eventObj.currentTarget || null, ...eventObj }));
    },
    select: vi.fn(),
    appendChild: vi.fn(),
    remove: vi.fn(),
    querySelector: vi.fn(() => null),
    querySelectorAll: vi.fn(() => []),
    getAttribute: vi.fn(() => null)
  };
}

describe('Phase 3: Main Controller & Modal Templates', () => {
  let mockStorage;
  let mockElements;
  let origDocument;
  let origWindow;
  let origLocalStorage;

  beforeEach(() => {
    mockStorage = {};
    origLocalStorage = global.localStorage;
    global.localStorage = {
      getItem: (key) => (key in mockStorage ? mockStorage[key] : null),
      setItem: (key, val) => { mockStorage[key] = String(val); },
      removeItem: (key) => { delete mockStorage[key]; },
      clear: () => { mockStorage = {}; }
    };

    mockElements = {
      'header-time': createMockElement('header-time'),
      'header-location': createMockElement('header-location'),
      'header-gold': createMockElement('header-gold'),
      'sidebar-character': createMockElement('sidebar-character'),
      'main-stage': createMockElement('main-stage'),
      'toast-container': createMockElement('toast-container'),
      'mobile-nav-tabs': createMockElement('mobile-nav-tabs'),
      'btn-sound-toggle': createMockElement('btn-sound-toggle'),
      'nav-btn-location': createMockElement('nav-btn-location'),
      'nav-btn-inventory': createMockElement('nav-btn-inventory'),
      'nav-btn-quests': createMockElement('nav-btn-quests'),
      'btn-quick-save': createMockElement('btn-quick-save'),
      'btn-game-options': createMockElement('btn-game-options'),
      'tab-btn-stage': createMockElement('tab-btn-stage'),
      'tab-btn-character': createMockElement('tab-btn-character'),
      'save-data-textarea': createMockElement('save-data-textarea'),
      'btn-copy-save': createMockElement('btn-copy-save'),
      'btn-import-save': createMockElement('btn-import-save'),
      'btn-reset-new-game': createMockElement('btn-reset-new-game')
    };

    origDocument = global.document;
    origWindow = global.window;

    global.document = {
      getElementById: vi.fn((id) => mockElements[id] || null),
      querySelectorAll: vi.fn(() => []),
      createElement: vi.fn(() => createMockElement())
    };
    global.window = {
      addEventListener: vi.fn(),
      scrollTo: vi.fn()
    };
  });

  afterEach(() => {
    vi.restoreAllMocks();
    global.document = origDocument;
    global.window = origWindow;
    global.localStorage = origLocalStorage;
  });

  function createStartedController() {
    const game = new GameController();
    game.ui.setView = vi.fn();
    game.ui.render = vi.fn();
    game.ui.showToast = vi.fn();
    game.ui.showSoulsBanner = vi.fn();
    game.ui.showFloatingCombatNumber = vi.fn();
    game.handleStartGame({ name: 'Artorias', backgroundId: 'former_soldier' });
    return game;
  }

  it('mengintegrasikan npcShopStock pada game baru, getState, restore, dan handleBuyItem', () => {
    const game = createStartedController();
    expect(game.getState().npcShopStock).toBeDefined();
    expect(getNpcItemStock(game.npcShopStock, 'smith_barris', 'chainmail_vest')).toBe(1);

    game.ui.activeNpcId = 'smith_barris';
    game.character.gold = 500;

    // Pembelian pertama berhasil dan mengurangi stok menjadi 0
    game.handleBuyItem('chainmail_vest', 85, 1);
    expect(getNpcItemStock(game.npcShopStock, 'smith_barris', 'chainmail_vest')).toBe(0);
    expect(game.inventory.hasItem('chainmail_vest', 1)).toBe(true);
    expect(game.character.gold).toBe(415);

    // Pembelian kedua ditolak karena stok habis dan tidak memotong emas
    game.handleBuyItem('chainmail_vest', 85, 1);
    expect(game.character.gold).toBe(415);
    expect(game.ui.showToast).toHaveBeenCalledWith(expect.stringContaining('Stok barang'), 'danger');

    // Pulihkan dari save memastikan stok tetap 0
    const saved = SaveSystem.loadGame();
    const restoredGame = new GameController();
    restoredGame.restoreFromSaveData(saved);
    expect(getNpcItemStock(restoredGame.npcShopStock, 'smith_barris', 'chainmail_vest')).toBe(0);
  });

  it('showOptionsMenu mengisi textarea lewat DOM property tanpa injeksi HTML dan impor save tidak memanggil init()', () => {
    const game = createStartedController();
    const initSpy = vi.spyOn(game, 'init');
    const modalShowSpy = vi.spyOn(ModalView, 'show').mockImplementation(() => {});
    const modalHideSpy = vi.spyOn(ModalView, 'hide').mockImplementation(() => {});

    // Siapkan save JSON dengan karakter berbahaya untuk HTML jika disisipkan mentah
    const altHero = new Character({ name: 'Solaire</textarea><script>alert(1)</script>' });
    const altPayload = JSON.stringify({
      version: GAME_CONFIG.SAVE_VERSION,
      character: altHero.toJSON(),
      inventory: new Inventory().toJSON(),
      timeSystem: new TimeSystem(2, 1).toJSON(),
      questManager: new QuestManager().toJSON(),
      npcShopStock: createInitialNpcShopStock()
    });
    vi.spyOn(SaveSystem, 'exportSaveString').mockReturnValue(altPayload);

    game.showOptionsMenu();

    // Template HTML textarea harus kosong
    const callArgs = modalShowSpy.mock.calls[0][0];
    expect(callArgs.bodyHtml).toContain('<textarea id="save-data-textarea"');
    expect(callArgs.bodyHtml).not.toContain('Solaire');
    // Nilai textarea diisi via properti DOM .value
    expect(mockElements['save-data-textarea'].value).toBe(altPayload);

    // Simulasikan klik #btn-import-save
    mockElements['btn-import-save'].dispatch('click');
    expect(initSpy).not.toHaveBeenCalled();
    expect(modalHideSpy).toHaveBeenCalled();
    expect(game.character.name).toBe('Solaire</textarea><script>alert(1)</script>');
    expect(game.ui.setView).toHaveBeenCalledWith('location', expect.any(Object), game.handlers);
  });

  it('handleCombatAction menjalankan aksi tempur dahulu lalu membaca log untuk floating numbers', () => {
    const game = createStartedController();
    game.startCombat({
      id: 'wolf',
      name: 'Serigala Hutan',
      level: 1,
      maxHp: 200,
      currentHp: 200,
      attack: 12,
      defense: 2,
      agility: 5,
      expReward: 20
    });

    const callOrder = [];
    const origAttack = game.activeCombat.playerAttack.bind(game.activeCombat);
    vi.spyOn(game.activeCombat, 'playerAttack').mockImplementation(() => {
      callOrder.push('playerAttack');
      const res = origAttack();
      return res;
    });
    game.ui.showFloatingCombatNumber = vi.fn(() => {
      callOrder.push('floatingNumber');
    });

    // Paksa Math.random agar tidak dodge dan tidak crit (nilai 0.5 -> rollDodge/rollCrit false)
    const randSpy = vi.spyOn(Math, 'random').mockReturnValue(0.5);
    game.handleCombatAction('attack');
    randSpy.mockRestore();

    expect(callOrder[0]).toBe('playerAttack');
    expect(callOrder[1]).toBe('floatingNumber');
    expect(game.ui.showFloatingCombatNumber).toHaveBeenCalledWith(expect.stringMatching(/^-\d+/), 'damage');

    // Uji kasus musuh dodge serangan pemain (Math.random() = 0.0 -> rollDodge true)
    game.ui.showFloatingCombatNumber.mockClear();
    const dodgeSpy = vi.spyOn(Math, 'random').mockReturnValue(0.0);
    game.handleCombatAction('attack');
    dodgeSpy.mockRestore();
    expect(game.ui.showFloatingCombatNumber).toHaveBeenCalledWith('DODGE!', 'block');
  });

  it('handleActivity menghapus hardcode pada rest, boss_encounter, dan membaca format standar Fase 2', () => {
    const game = createStartedController();
    const modalShowSpy = vi.spyOn(ModalView, 'show').mockImplementation(() => {});

    // 1. Rest memakai nama lokasi aktual & act.timeCost
    game.character.currentLocationId = 'town_oakhaven';
    game.character.gold = 50;
    const startPeriod = game.timeSystem.periodIndex;
    game.handleActivity('rest_at_inn', 'rest');
    const townLoc = getLocationById('town_oakhaven');
    expect(game.ui.showSoulsBanner).toHaveBeenCalledWith(
      expect.objectContaining({
        subtitle: expect.stringContaining(townLoc.name)
      })
    );
    expect(game.timeSystem.periodIndex).toBe(startPeriod + 2);

    // 2. Boss encounter tanpa crypt_key dibatalkan tanpa memajukan waktu
    game.character.currentLocationId = 'forgotten_crypt';
    const timeBeforeBoss = game.timeSystem.periodIndex;
    game.handleActivity('challenge_warden', 'boss_encounter');
    const keyName = getItemById('crypt_key').name;
    expect(game.activeCombat).toBeNull();
    expect(game.timeSystem.periodIndex).toBe(timeBeforeBoss);
    expect(game.ui.showToast).toHaveBeenCalledWith(expect.stringContaining(keyName), 'danger', 4500);

    // 3. Boss encounter dengan crypt_key memulai duel crypt_warden
    game.inventory.addItem('crypt_key', 1);
    game.handleActivity('challenge_warden', 'boss_encounter');
    expect(game.activeCombat).not.toBeNull();
    expect(game.activeCombat.enemy.id).toBe('crypt_warden');
    game.activeCombat = null;

    // 4. Explore dengan outcomeType 'combat' memulai duel
    vi.spyOn(ExplorationEngine, 'performExplore').mockReturnValueOnce({
      outcomeType: 'combat',
      title: 'Ambush',
      narrative: 'Diserang!',
      enemyInstance: { id: 'wolf', name: 'Serigala', level: 1, maxHp: 30, attack: 5, defense: 1 },
      rewards: { items: [], gold: 0, exp: 0, skillExp: null }
    });
    game.handleActivity('explore_woods', 'explore');
    expect(game.activeCombat).not.toBeNull();
    game.activeCombat = null;

    // 5. Gather menampilkan modal dengan skillExp & item dari rewards
    modalShowSpy.mockClear();
    const gatherRes = ExplorationEngine.performGathering(game.character, game.inventory, game.timeSystem);
    vi.spyOn(ExplorationEngine, 'performGathering').mockReturnValueOnce(gatherRes);
    game.handleActivity('gather_herbs', 'gather');
    expect(modalShowSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        bodyHtml: expect.stringContaining('gathering')
      })
    );
  });

  it('handleSelectDialogueOption check_quest mengiterasi seluruh npc.questIds sesuai prioritas', () => {
    const game = createStartedController();
    const modalShowSpy = vi.spyOn(ModalView, 'show').mockImplementation(() => {});

    // Tambahkan quest kedua sementara ke smith_barris untuk menguji iterasi multi-quest
    const originalQuestIds = [...NPCS.smith_barris.questIds];
    NPCS.smith_barris.questIds = ['quest_blacksmith_ore', 'quest_herbalist_herbs'];

    try {
      // Selesaikan quest pertama lebih dulu -> harus memilih quest kedua yang 'available'
      game.questManager.questStates.quest_blacksmith_ore.status = 'completed';
      game.handleSelectDialogueOption('smith_barris', '', 'check_quest');
      expect(modalShowSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          title: expect.stringContaining('Pesanan Herba Segar Herbalis Elena')
        })
      );

      // Jadikan quest kedua 'active' tapi belum cukup item -> tampilkan toast inProgress dengan progres
      game.questManager.acceptQuest('quest_herbalist_herbs');
      game.inventory.removeItem('sunbloom_flower', 99);
      game.handleSelectDialogueOption('smith_barris', '', 'check_quest');
      expect(game.ui.showToast).toHaveBeenCalledWith(expect.stringContaining('(0/2)'), 'info', 4500);

      // Jadikan quest kedua siap selesai -> selesaikan quest
      modalShowSpy.mockClear();
      game.inventory.addItem('sunbloom_flower', 2);
      game.handleSelectDialogueOption('smith_barris', '', 'check_quest');
      expect(game.questManager.getQuestState('quest_herbalist_herbs').status).toBe('completed');
      expect(modalShowSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          title: expect.stringContaining('Tugas Tuntas')
        })
      );

      // Jika seluruh quest NPC sudah completed -> tampilkan pesan semua amanat tuntas
      game.ui.showToast.mockClear();
      game.handleSelectDialogueOption('smith_barris', '', 'check_quest');
      expect(game.ui.showToast).toHaveBeenCalledWith(
        expect.stringContaining('Seluruh amanat tugas'),
        'info'
      );
    } finally {
      NPCS.smith_barris.questIds = originalQuestIds;
    }
  });

  it('helper template ModalView & CombatView menghasilkan HTML yang valid dan akurat', () => {
    const exploreHtml = ModalView.buildExplorationResultHTML({
      outcomeType: 'resource',
      title: 'Penemuan',
      narrative: 'Menemukan peti kayu.',
      rewards: {
        items: [{ itemId: 'herb_green', quantity: 2 }],
        gold: 15,
        exp: 20,
        skillExp: { skill: 'gathering', amount: 12, leveledUp: true, newLevel: 2 }
      }
    });
    expect(exploreHtml).toContain('Menemukan peti kayu.');
    expect(exploreHtml).toContain('+2x');
    expect(exploreHtml).toContain('+15 Koin Emas');
    expect(exploreHtml).toContain('+20 EXP Jiwa');
    expect(exploreHtml).toContain('+12 EXP Kemahiran gathering (Naik ke Level 2!)');

    const lowMpChar = new Character({ name: 'Mage' });
    lowMpChar.currentMp = 9; // Cukup untuk 8 MP, kurang untuk Fire Spark (10 MP)
    const skillHtml = CombatView.buildCombatSkillModalHTML(lowMpChar);
    expect(skillHtml).toContain('data-skill-id="power_strike"');
    expect(skillHtml).toMatch(/data-skill-id="fire_spark"\s+disabled/);

    const inv = new Inventory([{ itemId: 'potion_health', quantity: 2 }]);
    const itemHtml = CombatView.buildCombatItemModalHTML(inv);
    expect(itemHtml).toContain('data-item-id="potion_health"');
    expect(itemHtml).toContain('(2x)');
  });
});
