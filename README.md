# Grand Sandbox Text RPG

Sebuah prototipe game RPG berbasis teks (*browser-based text sandbox RPG*) yang dibangun menggunakan HTML, CSS, dan JavaScript murni dengan Vite.

> **Filosofi Inti: *The World Does Not Revolve Around The Player.***  
> Pemain bukanlah pahlawan sakti pembawa takdir dunia atau pusat semesta. Pemain adalah individu biasa yang memulai perjalanan hidup, mencari nafkah, dan bertahan hidup di tengah dunia yang memiliki hukum dan aturan konsisten.

---

## 🌟 Fitur Prototipe yang Telah Diimplementasikan

1. **Pembuatan Karakter (Character Creation)**:
   - Pemilihan nama pemain.
   - Pilihan 6 Latar Belakang Awal (*Mechanical Backgrounds*): Mantan Prajurit (*Soldier*), Keluarga Pedagang (*Merchant*), Pemburu Hutan (*Hunter*), Bangsawan Terasing (*Scholar*), Pengrajin Mandiri (*Craftsman*), dan Rakyat Jelata (*Commoner*).
   - Memberikan perbedaan atribut awal, modal koin emas, dan starter gear tanpa mengunci profesi di masa depan.
2. **Progresi Hibrida (Hybrid Progression)**:
   - **Level Karakter & EXP**: Meningkat dari petualangan, menaikkan atribut dasar secara menyeluruh.
   - **Kemahiran Skill Individu**: *Swordsmanship*, *Archery*, *Magic*, *Gathering*, *Trading*, dan *Survival* meningkat melalui tindakan berulang.
3. **Sistem Waktu Berbasis Aktivitas (Activity-Based Time)**:
   - 1 Hari terbagi menjadi 4 periode waktu: Pagi, Siang, Sore, Malam.
   - Aktivitas (bepergian, bertarung, memanen, berburu, tidur di penginapan) memajukan waktu dunia secara realistis.
4. **Eksplorasi Wilayah (Exploration)**:
   - 3 Wilayah terhubung: Kota Oakhaven (*Safe Settlement*), Hutan Whispering Woods (*Wilderness*), dan Makam Purba (*Forgotten Crypt*).
   - Tabel event eksplorasi terstruktur (*authored event tables*): sergapan monster, penemuan bahan alam, reruntuhan, hingga kuil suci.
5. **Pertempuran Bergilir Taktis (Turn-Based Combat)**:
   - Tindakan taktis: Serang (*Attack*), Jurus Khusus (*Skill: Power Strike, Fire Spark, First Aid*), Konsumsi Ramuan (*Item*), Posisi Bertahan (*Defend* - memotong 50% damage), dan Kabur (*Flee*).
   - AI Musuh dengan arketipe perilaku (*Aggressive, Defensive, Boss*).
   - Sistem Penalti Kekalahan (*Defeat Recovery*): Pemain pingsan dievakuasi ke klinik Oakhaven, kehilangan sedikit emas, waktu maju 1 hari, namun seluruh tas dan perlengkapan **tetap aman**.
6. **Inventaris, Perlengkapan, & Ekonomi Toko**:
   - 3 Slot Perlengkapan Tubuh: Senjata (*Weapon*), Zirah (*Armor*), dan Aksesori (*Accessory*).
   - Sistem transaksi jual-beli barang dengan diskon/bonus yang dipengaruhi oleh skill *Trading*.
7. **Interaksi NPC & Jurnal Misi (Quests)**:
   - Percakapan bercabang (*Branching Dialogue*) dengan 4 NPC fungsional: Cedric (Penginapan), Barris (Pandai Besi), Elena (Herbalis), dan Kapten Valerie (Penjaga).
   - 3 Misi fungsional dengan pelacakan progres dan reward koin emas, EXP, serta perlengkapan.
8. **Penyimpanan Lokal (Persistence)**:
   - *Auto-Save* otomatis ke `LocalStorage` browser saat terjadi aksi penting.
   - Menu Opsi: Simpan Manual, Ekspor Save JSON (Backup), Impor Save JSON, dan Buat Karakter Baru.

---

## 📁 Struktur Folder dan Arsitektur Kode

Semua file dan folder disusun sangat rapi dengan modularitas tinggi:

```
game-sandbox-rpg/
├── index.html                   # Halaman web utama, struktur shell & modal dialog
├── package.json                 # Konfigurasi dependensi modul & script npm
├── vite.config.js               # Konfigurasi server Vite bundler & vitest
├── README.md                    # Dokumentasi lengkap proyek
├── src/
│   ├── main.js                  # Entry point game: inisialisasi state & koordinator event
│   ├── config.js                # Nilai konfigurasi global & versi save
│   ├── data/                    # Modul Data-Driven (Pemisahan konten dari logika)
│   │   ├── backgrounds.js       # Data latar belakang karakter
│   │   ├── locations.js         # Data wilayah peta & aktivitas lokasi
│   │   ├── items.js             # Data katalog perlengkapan, konsumsi & material
│   │   ├── enemies.js           # Data monster, statistik tempur, AI, & loot table
│   │   ├── npcs.js              # Data NPC, pohon dialog bercabang, & toko barang
│   │   ├── quests.js            # Data misi, objektif, & hadiah reward
│   │   └── explorationEvents.js # Tabel event authored eksplorasi
│   ├── logic/                   # Logika Murni Aturan Permainan
│   │   ├── formulas.js          # Sentralisasi rumus damage, exp curve, dan harga
│   │   ├── character.js         # Objek karakter, atribut efektif, & hybrid skill
│   │   ├── inventory.js         # Tas barang, equip/unequip, & konsumsi item
│   │   ├── timeSystem.js        # Sistem waktu kalender berbasis aktivitas
│   │   ├── combat.js            # Mesin pertarungan turn-based & penalti kekalahan
│   │   ├── exploration.js       # Logika pengacakan event & aktivitas alam
│   │   └── questManager.js      # Pelacak status quest & validasi penyelesaian
│   ├── storage/                 # Sistem Penyimpanan
│   │   └── saveSystem.js        # Manajemen LocalStorage & validasi format save
│   ├── ui/                      # Rendering Antarmuka Pengguna (UI)
│   │   ├── uiManager.js         # Koordinator pergantian layar tampilan & toast
│   │   ├── characterView.js     # Menampilkan bilah status karakter di sidebar
│   │   ├── activityView.js      # Menampilkan aktivitas di lokasi saat ini
│   │   ├── combatView.js        # Menampilkan arena pertarungan turn-based
│   │   ├── dialogueView.js      # Menampilkan percakapan NPC & toko jual-beli
│   │   ├── inventoryView.js     # Menampilkan slot perlengkapan & tas pemain
│   │   ├── questView.js         # Menampilkan jurnal pelacak misi aktif
│   │   ├── creationView.js      # Menampilkan form pembuatan karakter baru
│   │   └── modalView.js         # Menampilkan popup dialog konfirmasi
│   └── styles/                  # Styling CSS Responsif (Mobile & Desktop)
│       ├── variables.css        # Palet warna fantasi & variabel CSS
│       ├── base.css             # Reset styling & tipografi
│       ├── layout.css           # Tata letak grid responsif
│       ├── components.css       # Tombol, bar HP/MP, kartu, badge, & toast
│       └── views.css            # Styling khusus untuk combat, dialog, toko, dsb.
└── tests/                       # Unit Test Otomatis (Vitest)
    ├── formulas.test.js         # Pengujian rumus matematis damage & EXP
    ├── character.test.js        # Pengujian pembuatan karakter & kenaikan level
    ├── inventory.test.js        # Pengujian penambahan tas & equip senjata
    ├── combat.test.js           # Pengujian giliran bertarung & aturan recovery
    ├── exploration.test.js      # Pengujian aktivitas eksplorasi & memanen
    ├── questManager.test.js     # Pengujian pelacakan quest & hadiah
    └── saveSystem.test.js       # Pengujian keandalan save/load di browser
```

---

## 🚀 Cara Menjalankan Game Secara Lokal

### 1. Prasyarat
- **Node.js** (versi 18 ke atas) telah terinstal di komputer Anda.

### 2. Instalasi Dependensi
Jalankan perintah berikut di terminal:

```bash
npm install
```

### 3. Menjalankan Server Pengembangan (Vite)
Jalankan server lokal dengan perintah:

```bash
npm run dev -- --host 0.0.0.0 --port 5173
```

Buka peramban (browser) Anda dan akses alamat:
```
http://localhost:5173
```

### 4. Menjalankan Pengujian Unit Otomatis (Unit Tests)
Semua fungsi inti dilengkapi dengan pengujian unit otomatis menggunakan Vitest:

```bash
npm test
```

### 5. Membuat Build Produksi (Export HTML5)
Untuk mengekspor versi siap rilis ke hosting web atau itch.io:

```bash
npm run build
```
Hasil file rilis mandiri akan tersedia di dalam folder `dist/`.
