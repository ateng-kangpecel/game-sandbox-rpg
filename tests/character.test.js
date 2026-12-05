/**
 * ============================================================================
 * PENGUJIAN UNIT SISTEM KARAKTER & KUSTOMISASI LENGKAP (CHARACTER SYSTEM TESTS)
 * ============================================================================
 * Menguji seluruh integrasi kustomisasi baru:
 * - Pembuatan karakter dengan Ras, Job, Latar Belakang Garis Keturunan, dan Kesulitan
 * - Opsi "Tanpa Job / Jobless" dengan 15 Poin Alokasi Bebas
 * - Sistem Trait Berdasarkan Tingkat Kesulitan (Easy, Normal, Hard, Nightmare)
 * - Perhitungan Atribut Dasar dan Atribut Lanjutan (Crit, Dodge, Reduksi Kerusakan)
 * - Sistem Kenaikan Level, Progresi Skill, dan Pemulihan/Kerusakan HP
 */

import { describe, it, expect } from 'vitest';
import { Character } from '../src/logic/character.js';
import { generateTraitsByDifficulty, ALL_TRAITS_MAP, getTraitById } from '../src/data/traits.js';
import { getRaceById } from '../src/data/races.js';
import { getJobById } from '../src/data/jobs.js';
import { getBackgroundById } from '../src/data/backgrounds.js';

describe('Sistem Kustomisasi Karakter Lengkap', () => {
  it('berhasil membuat karakter dengan konfigurasi kustom ras, job, latar belakang, dan 15 poin alokasi', () => {
    const config = {
      name: 'Alden the Resolute',
      raceId: 'human',
      jobId: 'knight',
      backgroundId: 'knight_lineage',
      difficulty: 'normal',
      allocatedStats: {
        strength: 6,
        defense: 5,
        agility: 2,
        intelligence: 2 // Total 15 poin
      },
      traits: [
        ALL_TRAITS_MAP['pos_muscle'],
        ALL_TRAITS_MAP['neg_slow_reflex']
      ]
    };

    const hero = new Character(config);

    expect(hero.name).toBe('Alden the Resolute');
    expect(hero.raceId).toBe('human');
    expect(hero.jobId).toBe('knight');
    expect(hero.backgroundId).toBe('knight_lineage');
    expect(hero.difficulty).toBe('normal');
    expect(hero.level).toBe(1);
    expect(hero.traits.length).toBe(2);

    const stats = hero.getEffectiveStats();
    // Human base str (10) + Knight job bonus (5) + Allocated str (6) + Knight lineage bg (3) + weapon bonus + trait
    expect(stats.strength).toBeGreaterThanOrEqual(24);
    expect(stats.defense).toBeGreaterThanOrEqual(18);
    expect(stats.critRate).toBeGreaterThan(0);
    expect(stats.dodgeRate).toBeGreaterThanOrEqual(0);
  });

  it('dapat membuat karakter Tanpa Job (Jobless / Pengelana Bebas) dengan alokasi stat bebas', () => {
    const customPoints = {
      strength: 7,
      defense: 3,
      agility: 4,
      intelligence: 1 // Total = 15 poin
    };

    const hero = new Character({
      name: 'Unbound Wanderer',
      raceId: 'beastkin',
      jobId: 'jobless',
      backgroundId: 'street_orphan',
      allocatedStats: customPoints
    });

    expect(hero.jobId).toBe('jobless');
    expect(hero.allocatedStats.strength).toBe(7);

    const stats = hero.getEffectiveStats();
    // Beastkin base agility + Orphan agility bonus + allocated agility
    expect(stats.agility).toBeGreaterThanOrEqual(16);
    expect(hero.equipment.weaponId).toBe('bronze_dagger'); // senjata pemula jobless
  });

  it('menghitung statistik efektif termasuk pengaruh trait positif dan negatif', () => {
    const heroTanpaTrait = new Character({
      name: 'Hero Polos',
      raceId: 'human',
      jobId: 'jobless',
      backgroundId: 'commoner_peasant',
      traits: []
    });

    const heroDenganTrait = new Character({
      name: 'Hero Bertrait',
      raceId: 'human',
      jobId: 'jobless',
      backgroundId: 'commoner_peasant',
      traits: [
        ALL_TRAITS_MAP['pos_eagle_sight'],   // critRate +3%
        ALL_TRAITS_MAP['neg_thin_skin']      // defense -1
      ]
    });

    const statsPolos = heroTanpaTrait.getEffectiveStats();
    const statsTrait = heroDenganTrait.getEffectiveStats();

    expect(statsTrait.critRate).toBe(statsPolos.critRate + 3);
    expect(statsTrait.defense).toBe(statsPolos.defense - 1);
  });

  it('menghasilkan jumlah dan tier trait yang sesuai dengan tingkat kesulitan game', () => {
    const traitsMudah = generateTraitsByDifficulty('easy');
    const traitsNormal = generateTraitsByDifficulty('normal');
    const traitsSulit = generateTraitsByDifficulty('hard');
    const traitsMimpiBuruk = generateTraitsByDifficulty('nightmare');

    // Easy harus menghasilkan minimal 3 trait baik
    const easyGood = traitsMudah.filter(t => t.type === 'positive');
    expect(easyGood.length).toBeGreaterThanOrEqual(3);

    // Normal menghasilkan seimbang (2 baik, 2 buruk)
    expect(traitsNormal.length).toBe(4);

    // Hard menghasilkan lebih banyak trait buruk
    const hardBad = traitsSulit.filter(t => t.type === 'negative');
    expect(hardBad.length).toBeGreaterThanOrEqual(3);

    // Nightmare menghasilkan mayoritas trait buruk yang kejam
    const nightmareBad = traitsMimpiBuruk.filter(t => t.type === 'negative');
    expect(nightmareBad.length).toBeGreaterThanOrEqual(4);
  });

  it('mengalami kenaikan level saat EXP mencukupi dan menaikkan stat pertumbuhan', () => {
    const hero = new Character({
      name: 'Rico',
      raceId: 'human',
      jobId: 'jobless',
      backgroundId: 'commoner_peasant'
    });

    const hpAwal = hero.getEffectiveStats().maxHp;
    const result = hero.gainExp(120);

    expect(result.leveledUp).toBe(true);
    expect(hero.level).toBe(2);
    expect(hero.exp).toBe(20); // 120 - 100
    expect(hero.getEffectiveStats().maxHp).toBe(hpAwal + 12);
  });

  it('menginisialisasi kemahiran (skills) dari job dan mendukung progresi gainSkillExp serta serialisasi', () => {
    const ranger = new Character({
      name: 'Aria',
      raceId: 'elf',
      jobId: 'ranger',
      backgroundId: 'hunter_kin'
    });

    const rangerJob = getJobById('ranger');
    expect(ranger.skills).toEqual(rangerJob.skills);
    expect(ranger.skillExp.archery).toBe(0);

    // Tambah skill EXP hingga naik level beruntun
    const initialArchery = ranger.skills.archery;
    const result = ranger.gainSkillExp('archery', 500);
    expect(result.leveledUp).toBe(true);
    expect(result.newLevel).toBeGreaterThan(initialArchery);
    expect(ranger.skills.archery).toBe(result.newLevel);

    // Serialisasi dan deserialisasi mempertahankan skills dan skillExp
    const saved = ranger.toJSON();
    const restored = new Character();
    restored.fromJSON(saved);
    expect(restored.skills).toEqual(ranger.skills);
    expect(restored.skillExp).toEqual(ranger.skillExp);

    // Kompatibilitas save lama tanpa properti skills/skillExp
    delete saved.skills;
    delete saved.skillExp;
    const legacyRestored = new Character();
    legacyRestored.fromJSON(saved);
    expect(legacyRestored.skills).toEqual(rangerJob.skills);
    expect(legacyRestored.skillExp.archery).toBe(0);
  });

  it('tidak menggandakan attack senjata ke strength dan membaca job.stats dengan benar', () => {
    const knight = new Character({
      name: 'Bram',
      raceId: 'human',
      jobId: 'knight',
      backgroundId: 'commoner_peasant',
      allocatedStats: { strength: 4, defense: 4, agility: 4, intelligence: 3 }
    });

    const stats = knight.getEffectiveStats();
    // Human (10) + Knight job.stats (4) + Allocated (4) + Commoner (2) + iron_sword strength (1) = 21
    // iron_sword attack (8) tidak boleh digandakan ke strength (jika digandakan akan menjadi 25)
    expect(stats.strength).toBe(21);
    expect(stats.attack).toBe(Math.floor(21 * 0.8) + 2 + 8);
  });

  it('menjaga currentHp dan currentMp tetap integer saat healHp dan restoreMp menerima pecahan', () => {
    const hero = new Character({
      name: 'Mina',
      raceId: 'human',
      jobId: 'jobless',
      backgroundId: 'commoner_peasant'
    });

    hero.takeDamage(20);
    hero.spendMp(10);
    hero.healHp(7.9);
    hero.restoreMp(4.8);

    expect(Number.isInteger(hero.currentHp)).toBe(true);
    expect(Number.isInteger(hero.currentMp)).toBe(true);
  });

  it('menerima damage dan memulihkan HP dengan batasan yang aman dan akurat', () => {
    const hero = new Character({
      name: 'Kael',
      raceId: 'dwarf',
      jobId: 'knight',
      backgroundId: 'blacksmith_kin'
    });

    const maxHp = hero.getEffectiveStats().maxHp;
    expect(hero.currentHp).toBe(maxHp);

    hero.takeDamage(35);
    expect(hero.currentHp).toBe(maxHp - 35);

    hero.healHp(20);
    expect(hero.currentHp).toBe(maxHp - 15);

    // Tidak boleh melebihi maxHp
    hero.healHp(100);
    expect(hero.currentHp).toBe(maxHp);
  });
});
