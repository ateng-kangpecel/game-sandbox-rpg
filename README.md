# Grand Sandbox Text RPG

![Version](https://img.shields.io/badge/Version-1.0.0--Expansion-8C6D3F?style=flat-square)
![Platform](https://img.shields.io/badge/Platform-HTML5%20%7C%20Desktop%20%26%20Mobile%20Web-1B212A?style=flat-square)
![Tech](https://img.shields.io/badge/Stack-Vanilla%20JS%20(ES2022)%20%7C%20Vite%20%7C%20Vitest-2E6DA4?style=flat-square)
![Mode](https://img.shields.io/badge/Mode-Single--Player%20Offline--First-3E8E5A?style=flat-square)

Sebuah **Systemic Fantasy Sandbox RPG** berbasis peramban (*browser-based*) di mana pemain bebas menentukan jalan hidup, karier, dan cara bertahan hidup di dalam dunia yang terus berjalan secara independen tanpa berpihak pada pemain.

> **Filosofi Inti: *The World Does Not Revolve Around The Player.***  
> Kamu bukanlah pahlawan terpilih pembawa ramalan penyelamat dunia. Kamu adalah individu biasa yang memulai hidup dari nol di tengah dunia dengan hukum ekonomi, siklus waktu, bahaya wilayah, dan konsekuensi tindakan yang konsisten bagi semua penghuninya.

---

## Daftar Isi
- [Grand Sandbox Text RPG](#grand-sandbox-text-rpg)
  - [Daftar Isi](#daftar-isi)
  - [Visi \& Pilar Desain](#visi--pilar-desain)
  - [Fitur Utama (Cakupan Ekspansi v1.0)](#fitur-utama-cakupan-ekspansi-v10)
    - [1. Pembuatan Karakter \& Sistem Identitas (`races`, `backgrounds`, `traits`)](#1-pembuatan-karakter--sistem-identitas-races-backgrounds-traits)
    - [2. Sistem Progresi Hibrida (`character`, `formulas`)](#2-sistem-progresi-hibrida-character-formulas)
    - [3. Siklus Waktu \& Simulasi Dunia (`timeSystem`)](#3-siklus-waktu--simulasi-dunia-timesystem)
    - [4. Pertempuran Bergilir Taktis (`combat`)](#4-pertempuran-bergilir-taktis-combat)
    - [5. Dunia, Pekerjaan, Ekonomi Dinamis \& Crafting (`locations`, `jobs`, `exploration`, `inventory`)](#5-dunia-pekerjaan-ekonomi-dinamis--crafting-locations-jobs-exploration-inventory)
    - [6. Penyimpanan Lokal Berversi (`saveSystem`)](#6-penyimpanan-lokal-berversi-savesystem)
  - [Arah Desain UI/UX: Tactical Dark Fantasy Command HUD](#arah-desain-uiux-tactical-dark-fantasy-command-hud)
  - [Arsitektur \& Struktur Repositori](#arsitektur--struktur-repositori)
  - [Kontrak Data \& Standar Penamaan (Anti-Bug Guardrails)](#kontrak-data--standar-penamaan-anti-bug-guardrails)
  - [Panduan Instalasi \& Pengembangan Lokal](#panduan-instalasi--pengembangan-lokal)
    - [Prasyarat](#prasyarat)
    - [Langkah Menjalankan Proyek](#langkah-menjalankan-proyek)
  - [Pengujian Otomatis \& Build Produksi](#pengujian-otomatis--build-produksi)
  - [Indeks Dokumentasi Proyek](#indeks-dokumentasi-proyek)

---

## Visi & Pilar Desain

* **Dunia yang Independen (*Indifferent Living World*):** Tingkat bahaya wilayah tidak menyesuaikan diri (*level-scaling*) untuk melindungi pemain. Memasuki dungeon tingkat tinggi dengan perlengkapan awal akan berujung kekalahan cepat.
* **Kebebasan Tanpa Penguncian Kelas (*Identity Without Hard Locks*):** Kombinasi Ras, Latar Belakang (*Background*), dan *Traits* membentuk keunggulan awal serta dinamika sosial, namun sistem progresi hibrida membebaskan pemain menjadi petarung, pemburu, pedagang, pengrajin, atau kombinasi semuanya.
* **Waktu sebagai Sumber Daya Keras (*Time as Currency*):** Setiap aktivitas—bepergian, bekerja, memanen, meracik barang, hingga beristirahat—mengonsumsi periode waktu yang memicu perubahan bahaya malam hari, jam buka toko, dan siklus stok pedagang.
* **Risiko & Konsekuensi Taktis:** Pertempuran mengandalkan manajemen posisi (*Stance*), pembacaan niat musuh (*Enemy Intent*), dan pengelolaan sumber daya. Kekalahan memberikan penalti koin dan waktu yang adil tanpa menghapus seluruh progres permainan.

---

## Fitur Utama (Cakupan Ekspansi v1.0)

### 1. Pembuatan Karakter & Sistem Identitas (`races`, `backgrounds`, `traits`)
* **Ras (*Playable Races*):** Memberikan modifikasi atribut dasar, bonus pasif bawaan, serta reaksi dialog kultural.
* **Latar Belakang Mekanis (*Mechanical Backgrounds*):** Menentukan modal koin emas awal (`gold`), perlengkapan pemula, peringkat *skill* awal, dan reputasi faksi.
* **Sistem *Point-Buy Traits*:** Pemain memulai dengan poin *Trait* untuk memilih kelebihan (*Positive Traits*) dan dapat mengambil kelemahan (*Negative Flaws*) guna memperoleh poin tambahan dengan konsekuensi gameplay yang nyata.

### 2. Sistem Progresi Hibrida (`character`, `formulas`)
* **Level Karakter (`1–30`):** Meningkat melalui pertempuran, eksplorasi, dan penyelesaian kontrak; memberikan poin atribut manual untuk dialokasikan ke 5 atribut utama (`STR`, `DEF`, `AGI`, `INT`, `VIT`).
* **8 Kemahiran Aktivitas (*Activity Skills*, `Rank 0–10`):**
  * *Keahlian Tempur:* `swordsmanship`, `archery`, `magic`, `defense`
  * *Keahlian Dunia & Ekonomi:* `gathering`, `crafting`, `trading`, `survival`
  * Setiap *skill* berkembang secara organik saat digunakan, meningkatkan efisiensi langsung serta membuka jurus aktif dan resep tingkat lanjut.

### 3. Siklus Waktu & Simulasi Dunia (`timeSystem`)
* **Struktur Kalender:** `1 Hari = 4 Periode` (`morning`, `afternoon`, `evening`, `night`) dan `7 Hari = 1 Minggu`.
* **Dampak Malam Hari (`night`):** Peluang penyergapan monster di alam liar meningkat tajam, akurasi pemain berkurang tanpa alat penerangan (*Torch/Lantern*), dan toko reguler tutup (hanya penginapan, kedai, dan pasar gelap yang beroperasi).

### 4. Pertempuran Bergilir Taktis (`combat`)
* **Sistem Posisi (*Combat Stances*):** Pergantian taktis antara `balanced`, `aggressive` (kerusakan tinggi, pertahanan terbuka), dan `defensive` (mitigasi tinggi, resistensi status).
* **Telegraph Niat Musuh (*Enemy Intent*):** Menampilkan indikator aksi musuh berikutnya sebelum pemain mengambil giliran.
* **Efek Status & Cooldown:** Mendukung efek `bleed`, `poison`, `burn`, `stun`, dan `shielded`, serta manajemen `mp` dan `stamina`.
* **Aturan Pemulihan Kekalahan (*Defeat Recovery*):** Pemain yang tumbang (`hp <= 0`) dievakuasi ke pemukiman aman terdekat, kehilangan `15%` dari koin emas yang dibawa, waktu maju `4 Periode` (`1 Hari`), sementara **100% tas dan perlengkapan tetap utuh**.

### 5. Dunia, Pekerjaan, Ekonomi Dinamis & Crafting (`locations`, `jobs`, `exploration`, `inventory`)
* **Tingkat Bahaya Wilayah (`Tier 0` – `Tier 4`):** Mulai dari kota aman (*Safe Zones*) hingga hutan belantara, reruntuhan kuno, dan dungeon multi-lantai.
* **Ekonomi Regional & Reputasi Faksi:** Harga jual-beli dipengaruhi oleh *skill* `trading`, reputasi faksi lokal, serta suplai/permintaan wilayah dengan siklus *restock* pedagang setiap `7 Hari`.
* **Crafting & Peningkatan Perlengkapan:** Meracik ramuan, ransum, dan perlengkapan dari bahan alam, serta menempa senjata/zirah secara deterministik dari `+1` hingga `+5` di Pandai Besi.

### 6. Penyimpanan Lokal Berversi (`saveSystem`)
* Mendukung *Autosave*, slot penyimpanan manual, validasi integritas data *save*, migrasi otomatis antar-versi skema (`SAVE_VERSION`), serta fitur ekspor/impor cadangan berkas `.json`.

---

## Arah Desain UI/UX: Tactical Dark Fantasy Command HUD

Antarmuka permainan dirancang ulang meninggalkan tampilan formulir web standar menuju **Tactical Dark Fantasy Command HUD** yang padat informasi, tajam, dan responsif:

* **Tata Letak Komando 3-Zona (Desktop) & Adaptif (Mobile):**
  1. **Panel Kiri (*Character Dossier*):** Potret karakter, bilah vital langsung (`hp`, `mp`, `stamina`), 5 atribut utama, *traits* aktif, dan slot perlengkapan (`weapon`, `armor`, `accessory`).
  2. **Panggung Utama (*Tactical Viewport*):** Area kontekstual untuk eksplorasi wilayah, arena pertempuran taktis, dialog & perdagangan NPC, inventaris & crafting, serta jurnal kontrak.
  3. **Panel Kanan (*World & Chronicle Rail*):** Indikator lokasi & tingkat bahaya, jam dunia (`Day` & `Period`), pundi emas, reputasi faksi, serta log kronik yang dapat difilter.
  4. **Layar Mobile (`< 1024px`):** Beradaptasi menjadi bilah status atas yang menempel (*sticky*) dengan navigasi 5 tab bawah (`World`, `Character`, `Bag`, `Quests`, `System`).
* **Kebijakan Nol-Emoji (*Zero-Emoji Policy*):** Seluruh ikon statistik, kategori barang, periode waktu, dan niat musuh menggunakan ikon vektor SVG monokrom yang tajam (gaya RPG taktis) dan ilustrasi/potret 2D.
* **Transparansi Aksi & Komparasi Stat Instan:** Setiap tombol aksi mencantumkan biaya waktu/stamina/emas di muka, dan pemilihan perlengkapan menampilkan selisih statistik (`+` / `-`) secara langsung terhadap barang yang sedang dipakai.
* **Dukungan Pintasan Keyboard & Audio:** Navigasi cepat via keyboard (`1–9`, `I`, `C`, `J`, `Esc`) yang dipadukan dengan efek suara prosedural (`WebAudio SFX`).

---

## Arsitektur & Struktur Repositori

Kode proyek dipisahkan secara ketat antara **Data Katalog**, **Logika Aturan Murni**, **Penyimpanan**, dan **Lapisan Tampilan UI** agar mudah diuji dan bebas dari *bug* lintas modul:

```text
game-sandbox-rpg/
├── AGENTS.md                    # Aturan arsitektur, anti-bug & protokol kerja AI agent
├── PRD.md                       # Product Requirements Document (Target Rilis v1.0)
├── GDD.md                       # Game Design Document (Mekanik, Rumus & Spesifikasi UI/UX)
├── README.md                    # Dokumentasi utama proyek & panduan pengembangan
├── index.html                   # Kerangka dokumen HTML utama & kontainer modal
├── package.json                 # Konfigurasi dependensi & skrip npm
├── vite.config.js               # Konfigurasi bundler Vite & test runner Vitest
├── src/
│   ├── main.js                  # Entry point aplikasi & koordinator state-ke-UI
│   ├── config.js                # Konstanta global, batas keseimbangan & SAVE_VERSION
│   ├── data/                    # Katalog konten berbasis data (Objek serializable murni)
│   │   ├── races.js             # Data ras & modifikasi atribut bawaan
│   │   ├── backgrounds.js       # Data latar belakang karakter & modal awal
│   │   ├── traits.js            # Data trait positif & kelemahan negatif (point-buy)
│   │   ├── jobs.js              # Data pekerjaan kota, syarat & upah
│   │   ├── locations.js         # Data wilayah peta, rute perjalanan & fasilitas
│   │   ├── items.js             # Katalog senjata, zirah, aksesori, konsumsi & material
│   │   ├── enemies.js           # Data musuh, arketipe AI, jurus & tabel loot
│   │   ├── npcs.js              # Data NPC fungsional, pohon dialog & stok toko
│   │   ├── quests.js            # Data misi utama dunia, kontrak & hadiah
│   │   └── explorationEvents.js # Tabel event eksplorasi terstruktur
│   ├── logic/                   # Mesin aturan permainan murni (Zero DOM / Browser API)
│   │   ├── formulas.js          # Pusat seluruh rumus: damage, mitigasi, EXP, harga & waktu
│   │   ├── character.js         # Pembuatan karakter, kalkulasi stat & progresi skill
│   │   ├── inventory.js         # Manajemen tas, slot perlengkapan & konsumsi item
│   │   ├── timeSystem.js        # Kalender periode/hari, cek malam & siklus restock
│   │   ├── combat.js            # Mesin pertempuran turn-based, stance & defeat recovery
│   │   ├── exploration.js       # Resolusi eksplorasi wilayah & aktivitas memanen
│   │   └── questManager.js      # Pelacakan objektif misi, tenggat waktu & hadiah
│   ├── storage/
│   │   └── saveSystem.js        # Persistensi LocalStorage, migrasi skema & backup JSON
│   ├── ui/                      # Modul rendering antarmuka (Stateless DOM renderers)
│   │   ├── uiManager.js         # Pengatur perpindahan tampilan & notifikasi toast
│   │   ├── creationView.js      # Layar pembuatan karakter & pratinjau stat
│   │   ├── characterView.js     # Panel status karakter, atribut, trait & skill
│   │   ├── activityView.js      # Tampilan aktivitas lokasi, pekerjaan & perjalanan
│   │   ├── combatView.js        # Arena pertempuran taktis & log pertarungan
│   │   ├── dialogueView.js      # Tampilan dialog NPC, perdagangan & crafting
│   │   ├── inventoryView.js     # Manajemen slot perlengkapan, tas & tooltip stat-diff
│   │   ├── questView.js         # Jurnal pelacak misi & kontrak aktif
│   │   └── modalView.js         # Dialog konfirmasi, ringkasan kekalahan & manajemen save
│   ├── styles/                  # Sistem desain CSS Tactical Dark Fantasy
│   │   ├── variables.css        # Token palet warna, tipografi & jarak
│   │   ├── base.css             # Reset CSS & aturan tipografi dasar
│   │   ├── layout.css           # Tata letak grid 3-zona desktop & responsif mobile
│   │   ├── components.css       # Komponen bilah vital, kartu tajam, badge & tooltip
│   │   └── views.css            # Styling spesifik tiap layar aktivitas & tempur
│   └── utils/
│       └── audioSystem.js       # Pengendali efek suara prosedural WebAudio
└── tests/                       # Rangkaian pengujian otomatis Vitest
    ├── dataSchema.test.js       # Validasi skema seluruh katalog di src/data/*
    ├── formulas.test.js         # Pengujian batas matematis & pencegahan NaN
    ├── character.test.js        # Pengujian pembuatan karakter, stat & kenaikan level
    ├── inventory.test.js        # Pengujian kapasitas tas, equip/unequip & konsumsi
    ├── combat.test.js           # Pengujian giliran, stance, efek status & kekalahan
    ├── exploration.test.js      # Pengujian tabel event eksplorasi & hasil panen
    ├── questManager.test.js     # Pengujian transisi status misi & distribusi hadiah
    ├── saveSystem.test.js       # Pengujian save/load, validasi korupsi & migrasi
    ├── mainController.test.js   # Pengujian integrasi alur aksi utama
    └── phase4Sync.test.js       # Pengujian sinkronisasi kontrak antar-modul
```

---

## Kontrak Data & Standar Penamaan (Anti-Bug Guardrails)

Untuk mencegah ketidaksinkronan antar-modul (*key drift*) maupun *bug* perhitungan saat pengembangan berkelanjutan, seluruh kode **wajib** mematuhi standar kunci kanonik berikut:

* **Atribut Utama (Huruf Kapital):** `STR`, `DEF`, `AGI`, `INT`, `VIT`
* **Statistik Vital (CamelCase):** `hp`, `maxHp`, `mp`, `maxMp`, `stamina`, `maxStamina`
* **Mata Uang:** `gold` (dilarang menggunakan `coins` atau `money`)
* **8 Kemahiran Skill (Huruf Kecil):** `swordsmanship`, `archery`, `magic`, `defense`, `gathering`, `crafting`, `trading`, `survival`
* **Periode Waktu:** `morning`, `afternoon`, `evening`, `night`
* **Pemisahan Lapisan:** Modul di dalam `src/logic/*` dan `src/data/*` dilarang keras mengakses `document`, `window`, `localStorage`, atau `AudioContext`.

---

## Panduan Instalasi & Pengembangan Lokal

### Prasyarat
* **Node.js** versi `18.0` atau lebih baru
* **npm** (terinstal otomatis bersama Node.js)

### Langkah Menjalankan Proyek
```bash
# 1. Masuk ke direktori proyek
cd game-sandbox-rpg

# 2. Instal seluruh dependensi
npm install

# 3. Jalankan server pengembangan lokal (Vite)
npm run dev
```

Setelah server aktif, buka peramban dan akses alamat lokal:
```text
http://localhost:5173
```
*(Jika port `5173` sedang digunakan, jalankan `npm run dev -- --port 3000` untuk menggunakan port alternatif).*

---

## Pengujian Otomatis & Build Produksi

Setiap perubahan pada logika permainan, skema data, atau antarmuka wajib diverifikasi menggunakan perintah berikut sebelum dianggap selesai:

```bash
# Menjalankan seluruh unit & integration test (Vitest)
npm test

# Menjalankan pengujian dalam mode watch saat pengembangan
npx vitest

# Membangun bundel produksi siap rilis (output di folder dist/)
npm run build
```

---

## Indeks Dokumentasi Proyek

| Dokumen | Peran & Cakupan |
| :--- | :--- |
| **`README.md`** | Gambaran umum proyek, struktur repositori, standar penamaan, dan panduan menjalankan aplikasi. |
| **`PRD.md`** | *Product Requirements Document* — Visi produk, perbandingan ekspansi v1.0, spesifikasi UI/UX, dan kriteria rilis (*Definition of Done*). |
| **`GDD.md`** | *Game Design Document* — Spesifikasi detail mekanik gameplay, rumus matematika, sistem tempur, ekonomi, dan tata letak HUD. |
| **`AGENTS.md`** | Panduan kerja, batasan arsitektur, pagar anti-bug, dan protokol verifikasi wajib bagi AI coding agent. |