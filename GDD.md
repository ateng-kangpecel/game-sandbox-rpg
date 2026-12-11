# Grand Sandbox Text RPG
## Unified Product Requirements Document & Game Design Document

**Versi Dokumen:** 1.0 — Unified Edition  
**Status:** Dokumen induk / living design document  
**Dokumen sumber:**
- `GDD.md` — Product Requirements Document (PRD), Version 0.2
- `game_design_document_gdd.md` — Game Design Document, Version 2.0 (Expanded Web Release Blueprint)

**Genre:** Fantasy Sandbox RPG / Text-Based RPG / Systemic Tactical Survival RPG  
**Platform awal:** Desktop dan mobile browser  
**Distribusi awal:** itch.io (HTML5)  
**Teknologi prototype:** HTML5, CSS3, Vanilla JavaScript ES Modules, Vite  
**Model rilis awal:** Single-player dengan local save  
**Filosofi inti:** *The World Does Not Revolve Around The Player.*

---

## Panduan Membaca Dokumen

Dokumen ini menggabungkan dua lapisan kebutuhan yang saling melengkapi:

1. **Product Requirements (PRD):** menjelaskan visi produk, target pemain, strategi pengembangan, ruang lingkup prototype/MVP, kebutuhan teknis, kriteria penerimaan, serta fitur yang belum boleh dibangun pada fase awal.
2. **Game Design (GDD):** menjelaskan aturan dunia dan mekanik permainan secara lebih rinci, terutama rancangan untuk versi single-player yang telah diperluas.

Agar kedua konteks tidak saling menghapus, fitur dibaca berdasarkan fase berikut:

- **Phase 1 — Playable Prototype:** implementasi minimum untuk membuktikan core gameplay loop. Gunakan versi mekanik yang sederhana, mudah diuji, dan mudah diseimbangkan.
- **Phase 2 — Expanded Single-Player MVP:** perluasan sistem dan konten setelah prototype diuji. Spesifikasi mekanik terperinci dalam dokumen ini menjadi arah desain utama fase ini.
- **Phase 3 — Optional Online Services:** layanan online yang hanya dipertimbangkan setelah pengalaman single-player stabil.

Ketika suatu bagian menyebut **Prototype**, itu merupakan batas implementasi Phase 1. Ketika menyebut **Expanded Game**, itu merupakan rancangan jangka panjang atau Phase 2 ke atas. Fitur yang belum ditentukan secara final ditandai sebagai **Open Decision**. Jangan menganggap nilai sementara sebagai aturan final.

---

# BAGIAN I — VISI PRODUK & STRATEGI PENGEMBANGAN

## 1. Product Overview

### 1.1 Visi Produk

**Grand Sandbox Text RPG** adalah fantasy sandbox RPG di mana pemain menentukan bagaimana mereka hidup, bekerja, menjelajah, bertahan, dan berkembang di dalam dunia yang tetap berjalan secara independen dari keberadaan pemain.

Pemain bukan *chosen one*, pahlawan penyelamat dunia, atau pusat dari seluruh kejadian. Pemain adalah individu biasa di dunia yang memiliki geografi, sejarah, penduduk, ekonomi, budaya, dan aturan sendiri.

> **The World Does Not Revolve Around The Player.**

Game menyediakan konsep **Structured Freedom**: pemain bebas menentukan aktivitas dan tujuan jangka panjang, tetapi kebebasan tersebut tetap dibatasi oleh aturan dunia yang konsisten. Setiap tindakan memiliki konsekuensi yang dapat dipahami.

### 1.2 Pilar Desain

1. **Player Freedom:** pemain menentukan aktivitas, profesi, cara bermain, dan tujuan jangka panjangnya sendiri.
2. **Living World:** dunia berubah melalui sistem yang sederhana, terbaca, dan saling berhubungan.
3. **Character Development:** karakter berkembang melalui progresi umum dan praktik aktivitas yang dilakukan berulang kali.
4. **Meaningful Consequences:** pilihan dan tindakan memiliki dampak nyata, termasuk risiko gagal, kehilangan sumber daya, atau perubahan hubungan dengan pihak lain.
5. **World Consistency:** aturan dunia tidak berubah hanya untuk melindungi atau menguntungkan pemain.

### 1.3 Pengalaman Pemain

Pemain dapat memilih untuk menjadi petualang, pedagang, pengumpul sumber daya, pemburu, pengrajin, penjelajah, pekerja, atau menggabungkan beberapa jalur aktivitas tersebut. Tidak ada kewajiban mengikuti cerita utama.

Target pengalaman jangka panjang adalah **ratusan jam permainan**. Target ini merupakan visi Expanded Game, bukan janji konten untuk prototype pertama.

### 1.4 Prinsip Dunia yang Tidak Berpihak kepada Pemain

1. **Tanpa Plot Armor Protagonis:** tingkat bahaya suatu wilayah bersifat tetap (`Tier 0` hingga `Tier 4`). Monster tidak menyesuaikan levelnya demi melindungi pemain. Memasuki zona dalam tanpa persiapan logistik dan perlengkapan yang memadai dapat berujung pada penyergapan dan kekalahan cepat.
2. **Dunia Memiliki Waktunya Sendiri:** dalam rancangan Expanded Game, waktu terus bergerak secara realtime dan memengaruhi siklus siang/malam, durasi debuff, jam operasional toko, serta tenggat kontrak.
3. **Stamina sebagai Sumber Daya Aktivitas:** dalam rancangan Expanded Game, hampir setiap tindakan fisik—berjalan, berlari, menambang, memanen, bekerja, menyerang, dan menggunakan jurus—mengonsumsi `stamina`.
4. **Opportunity Cost:** bekerja di kota memberikan penghasilan lebih stabil dengan risiko rendah. Memasuki **Step Mode** di luar kota mempertaruhkan nyawa, stamina, dan logistik demi material langka, perlengkapan, serta EXP yang lebih besar.

---

## 2. Product Strategy, Roadmap, dan Scope

Pengembangan mengikuti pendekatan **prototype-first**. Jangan membangun seluruh visi jangka panjang sebelum core gameplay loop terbukti dapat dimainkan, dipahami, dan dinikmati.

### 2.1 Phase 1 — Playable Prototype

Prototype pertama harus membuktikan alur permainan dasar berikut:

1. Membuat karakter dan memilih background.
2. Memasuki satu pemukiman awal.
3. Melihat status karakter dan inventory.
4. Melakukan perjalanan ke area wilderness terdekat.
5. Menjelajah, mengumpulkan sumber daya, atau bertemu musuh.
6. Menyelesaikan satu encounter turn-based combat.
7. Mendapatkan hadiah dan meningkatkan karakter.
8. Menyelesaikan quest sederhana atau kembali ke kota.
9. Menyimpan dan memuat kembali progress secara lokal.

**Target konten prototype** (panduan, bukan persyaratan kaku):

| Konten | Target Prototype |
|---|---:|
| Kota/pemukiman | 1 |
| Area wilderness | 1 |
| Dungeon kecil atau area encounter | 1, bila memungkinkan |
| Character creation flow | 1 |
| Tipe musuh | 3 |
| Item | Sekitar 10 |
| Quest sederhana | 2 |
| NPC fungsional | 3–4 |
| Aktivitas gathering/crafting | Sejumlah kecil yang dapat dimainkan |

Scope boleh diperkecil apabila pengurangan tersebut membuat hasil lebih cepat menjadi playable dan testable.

### 2.2 Phase 2 — Expanded Single-Player MVP

Setelah prototype melalui playtesting, konten dan sistem dapat diperluas menuju target berikut:

| Konten | Target Expanded MVP |
|---|---:|
| Capital city | 1 |
| Village | 4 |
| Wilderness area | 4 |
| Dungeon | 3 |
| Monster type | 20 |
| Item type | 50 |
| Quest | 25 |
| NPC fungsional | 15 |
| Crafting recipe | 20 |

Target ini berlaku untuk Expanded MVP, bukan acceptance requirement prototype.

### 2.3 Phase 3 — Optional Online Services

Hanya setelah pengalaman single-player stabil, proyek dapat mempertimbangkan:

- Backend Python/FastAPI.
- PostgreSQL melalui Supabase.
- Account registration dan authentication.
- Cloud save dan sinkronisasi lintas perangkat.
- Payment processing dan kepemilikan kosmetik premium.

Multiplayer **bukan** bagian dari prototype maupun rilis awal single-player. Arsitektur tertentu boleh disiapkan agar tidak menghambat ekspansi di masa depan, tetapi fitur multiplayer tidak boleh dibangun sekarang.

---

## 3. Target Audience, Platform, dan Pendekatan Teknis

### 3.1 Target Audience

Target audiens adalah pemain RPG secara umum, terutama pemain yang tertarik pada:

- Character progression.
- Exploration.
- Sandbox activities.
- Crafting dan trading.
- Resource management.
- Fantasy world-building.
- Long-term play.

### 3.2 Platform dan Distribusi

Game ditujukan untuk berjalan di browser desktop dan mobile modern serta dapat didistribusikan sebagai proyek HTML5 melalui **itch.io**.

### 3.3 Teknologi Prototype

Gunakan pendekatan frontend browser-native:

- **HTML:** struktur dokumen dan elemen antarmuka.
- **CSS:** tampilan visual dan responsive layout.
- **JavaScript:** game logic dan interaksi.
- **Vite:** local development dan build tooling.
- **LocalStorage atau IndexedDB:** penyimpanan lokal. Pilih opsi paling sederhana yang aman untuk struktur save data prototype.

**Jangan menambahkan** Python backend, database, authentication, cloud save, payment system, atau multiplayer ke prototype kecuali pemilik proyek secara eksplisit mengubah scope.

Python/FastAPI tetap menjadi opsi backend masa depan. Jangan memaksakan Python ke prototype browser hanya untuk menggunakan Python.

### 3.4 Prinsip Arsitektur

- Pisahkan game rules dan game calculations dari UI rendering.
- Pisahkan data konten seperti item, enemy, quest, NPC, dan lokasi dari logic yang menggunakannya.
- Pusatkan formula agar mudah diubah dan diuji.
- Hindari hard-coded assumptions yang tersebar di banyak sistem.
- Utamakan implementasi kecil dan mudah dipahami daripada abstraksi spekulatif.

---

# BAGIAN II — DUNIA, WAKTU, DAN EKSPLORASI

## 4. Struktur Dunia dan Simulasi Waktu

### 4.1 Struktur Dunia

Visi jangka panjang adalah **world-scale**, tetapi pengembangan dimulai dari **kingdom-scale**.

Gunakan pendekatan hybrid:

- **Static foundations:** geografi, sejarah, lore, peradaban, dan identitas lokasi.
- **Dynamic activity:** stok pedagang, harga, event, ketersediaan quest, serta kondisi lokasi tertentu.

Tingkat bahaya wilayah tidak mengikuti level pemain. Dunia memiliki zona dengan tingkat ancaman tetap dari `Tier 0` hingga `Tier 4`.

### 4.2 Dua Model Waktu Berdasarkan Fase

Terdapat dua pendekatan waktu dalam dokumen sumber. Keduanya dipertahankan sebagai rancangan untuk fase berbeda, bukan dicampur menjadi satu aturan yang ambigu.

**Phase 1 — Prototype: Activity-Based Time**

Waktu dunia bergerak berdasarkan aktivitas yang dilakukan pemain. Contohnya:

- Travel mengonsumsi waktu.
- Hunting mengonsumsi waktu.
- Crafting mengonsumsi waktu.
- Rest mengonsumsi waktu sekaligus memulihkan resource karakter.

Prototype boleh menggunakan counter waktu sederhana atau representasi hari/periode. Kalender penuh, musim, dan jadwal kompleks belum diperlukan.

**Phase 2 / Expanded Game — Always-Realtime World**

Waktu permainan terus berjalan secara realtime, termasuk saat pertempuran berlangsung. Rasio baku:

\[
\text{1 Jam Dunia Nyata} = \text{6 Jam Waktu In-Game}
\]

| Waktu Dunia Nyata | Waktu In-Game | Keterangan |
|---|---|---|
| `10 detik` | `1 menit` | Tick dasar pembaruan status, regenerasi, dan mana drain. |
| `2,5 menit` (`150 detik`) | `15 menit` | Durasi standar **Field Rest** di perjalanan. |
| `10 menit` | `1 jam` | Satuan standar perubahan cuaca dan jam operasional. |
| `1 jam` | `6 jam` (`1 periode`) | Pergantian periode hari. |
| `2 jam` | `12 jam` (`2 periode`) | Durasi standar debuff **Death Trauma**. |
| `4 jam` | `24 jam` (`1 hari penuh`) | Pergantian hari kalender (`Day +1`). |
| `12 jam` | `3 hari in-game` | Siklus pembaruan Job & Bounty Board. |
| `28 jam` | `7 hari in-game` (`1 minggu`) | Siklus restock inventaris dan gold pedagang serta tagihan sewa. |

Konsekuensi model realtime meliputi siklus siang/malam, durasi status, regenerasi, mana drain, jam buka toko, pembaruan kontrak, restock, serta tenggat kontrak. Tenggat realtime tetap dihitung saat pemain sedang keluar dari game sesuai rancangan Expanded Game.

### 4.3 Empat Periode Harian dan Aturan Night

Pembagian periode:

| Periode | Waktu In-Game |
|---|---|
| `morning` | `06:00–11:59` |
| `afternoon` | `12:00–17:59` |
| `evening` | `18:00–23:59` |
| `night` | `00:00–05:59` |

Aturan khusus `night` pada Expanded Game:

1. **Penutupan toko kota:** pedagang umum, pandai besi, dan alkemis tutup. Penginapan (*Inn*), kedai (*Tavern*), dan pasar gelap (*Black Market*) tetap beroperasi.
2. **Peningkatan bahaya alam liar:** peluang ambush di luar kota meningkat `+25%`; monster nokturnal memperoleh `+10%` akurasi.
3. **Penalti kegelapan:** pemain dan squad menerima penalti akurasi `-10%` serta kewaspadaan `-15%`, kecuali membawa sumber cahaya seperti `Torch` atau `Lantern` pada slot aksesori/logistik.
4. **Istirahat luar kota:** saat berada di alam liar atau dungeon, pemain hanya dapat melakukan `Rest` pada periode `night`. Selama istirahat, pemain tetap berisiko disergap berdasarkan RNG dan tingkat `campSafety`.

### 4.4 Hunger, Exhaustion, dan Logistik

Expanded Game menggunakan dua mekanik survival yang saling melengkapi:

1. **Pemulihan vital:** makanan dan minuman memulihkan `hp` dan `stamina` secara langsung.
2. **Status Hunger dan Exhausted:** perjalanan jauh, berlari, atau bertarung terus-menerus tanpa ransum (*rations*) maupun istirahat dapat memicu status `Hungry` dan `Exhausted`. Status ini memangkas regenerasi `stamina` sebesar `-40%` dan menurunkan kecepatan langkah.

Stamina menjadi sumber daya penting untuk perjalanan, kerja fisik, dan pertempuran. Detail implementasinya pada prototype boleh disederhanakan.

---

## 5. Exploration dan Step Mode

### 5.1 Model Eksplorasi Prototype

Prototype menggunakan **hybrid exploration**:

1. Pemain memilih lokasi atau area melalui map/menu sederhana.
2. Pemain memilih aksi eksplorasi.
3. Sistem menyelesaikan authored event atau memilih hasil dari event table kecil yang telah ditentukan.

Hasil eksplorasi yang mungkin:

- Enemy encounter.
- Resource discovery.
- NPC encounter.
- Hidden location.
- Environmental event.
- Special encounter.

Gunakan aturan yang transparan dan mudah diuji. Jangan membangun procedural world generator yang kompleks untuk prototype.

### 5.2 Expanded Game — Mekanik Dasar Step Mode

Setiap perpindahan tempat, baik antar-distrik di dalam kota maupun rute antarwilayah menuju kota lain atau safepoint, memasuki **Step Mode**.

Setiap rute memiliki jarak tempuh tertentu, misalnya `100 Steps` untuk jalan raya antarkota hingga `300+ Steps` untuk dungeon yang dalam.

Formula kecepatan langkah:

\[
\text{StepSpeed} = \text{BaseSpeed} \times (1 + \text{AgiSpeedBonus}) \times \text{MountMultiplier} \times \text{RunMultiplier}
\]

Modifikator:

- **Statistik karakter:** memberikan multiplier kecepatan kecil; contoh rancangan `+0.2%` per poin `AGI`.
- **Mount:** multiplier signifikan sekitar `1.35x` hingga `2.0x`, sekaligus menambah kapasitas angkut.
- **Walk vs Run:** pemain dapat mengaktifkan `Run` kapan saja selama perjalanan untuk memperoleh `1.5x` kecepatan, tetapi konsumsi stamina per langkah menjadi `2.2x`.

### 5.3 Aksi Lapangan dalam Step Mode

Ketika berada di luar kota, pemain memiliki tiga aksi lapangan utama:

1. **`Hunt` — Berburu:** mencari jejak monster secara aktif pada kedalaman saat ini untuk memicu pertarungan dan memperoleh daging, kulit, serta bagian tubuh monster.
2. **`Gather` — Memanen:** memindai dan mengumpulkan sumber daya di sekitar titik langkah, seperti bijih tambang, tanaman herbal, dan kayu, sesuai Life Skill terkait.
3. **`Rest` — Beristirahat:** pada Expanded Game, hanya tersedia di periode `night` saat berada di luar kota. Aksi ini memulai hitung mundur `15 menit` waktu in-game (`2,5 menit` waktu nyata) sebelum perjalanan dapat dilanjutkan. Selama waktu istirahat, pemain dapat memasak makanan, meracik ramuan sederhana, atau tidur untuk memulihkan `hp` dan `stamina`. RNG tetap dapat memicu serangan musuh selama tidur.

### 5.4 Region Depth

Wilayah luar kota dibagi menjadi tiga lapisan kedalaman berdasarkan persentase jarak tempuh:

| Kedalaman | Persentase Jarak | Karakteristik |
|---|---:|---|
| `Edge` | `0%–33%` | Pinggiran wilayah dekat jalan raya; bahaya rendah dan material umum. |
| `Mid` | `34%–70%` | Pedalaman hutan/reruntuhan; bahaya menengah dan peluang bertemu kafilah atau petualang lain. |
| `Deep` | `71%–100%` | Inti sarang monster/lantai terdalam dungeon; bahaya tinggi, peluang Elite/Boss, dan material langka. |

### 5.5 Event Step Mode

Event ini hanya aktif di luar kota atau pada rute menuju safepoint:

- **Mob Ambush:** pertempuran mendadak sesuai kedalaman wilayah dan periode waktu.
- **Pedagang disergap bandit:** pemain dapat menolong pedagang untuk memperoleh gold, item, dan reputasi faksi, atau mengabaikannya.
- **Konflik petualang/mercenary rival:** dapat berujung pada perdagangan lapangan, adu gertak, atau pertempuran squad.
- **Loot dan reruntuhan:** peti terbengkalai, mayat petualang lama, atau urat bijih langka.
- **Travel Feed:** ketika tidak ada event, sistem menampilkan teks naratif singkat bergaya *SimpleMMO*, seperti petuah dunia, bisikan angin, jejak kaki misterius, perubahan cuaca, atau kejadian sehari-hari, hingga langkah berikutnya memicu event atau pemain tiba di tujuan.

---

# BAGIAN III — KARAKTER DAN PROGRESI

## 6. Character Creation dan Identitas Karakter

### 6.1 Character Creation

Pemain membuat karakter dan memilih **Custom Background**. Contoh background:

- Merchant Family.
- Former Soldier.
- Fallen Noble.
- Craftsman.
- Commoner.
- Hunter.

Background pada tahap awal bersifat mekanis. Background dapat memengaruhi atribut awal, skill, modal awal, perlengkapan, atau pengetahuan karakter.

Background tidak boleh mengunci pemain secara permanen pada profesi, kelas, atau jalur aktivitas tertentu.

Prototype tidak memerlukan family tree, riwayat hubungan kompleks, cabang cerita khusus background, atau social simulation.

### 6.2 Ras dan Background

Dalam Expanded Game:

1. **Nama dan Race (`races.js`):** menentukan bonus dasar pada lima Atribut Inti dan tag interaksi sosial.
2. **Mechanical Background (`backgrounds.js`):** menentukan modal `gold` awal, perlengkapan pemula, peringkat awal beberapa Life Skills, dan reputasi awal.

### 6.3 Fate Traits — Expanded Game

Saat pembuatan karakter, pemain menerima kombinasi **3 Traits** yang diundi dari kolam berikut:

- `Positive`.
- `Neutral/Trade-off`.
- `Minor Flaw`.
- `Cursed Flaw`.

**Difficulty scaling:** semakin tinggi tingkat kesulitan (`Normal` → `Hard` → `Nightmare` → `Hell`), bobot probabilitas untuk mendapatkan Trait positif ditekan, sementara peluang mendapatkan Flaw atau kutukan berat meningkat.

**Reroll:** pemain hanya memperoleh satu kesempatan (`1/1`) untuk melakukan reroll seluruh undian Trait awal. Setelah digunakan atau dilewati, susunan Trait menjadi permanen.

Trait dapat memengaruhi seluruh lapisan atribut (`Primary`, `Secondary`, dan `Tertiary`) serta aturan gameplay khusus, misalnya alergi pada ramuan tertentu, diskon pasar gelap, peningkatan peluang ambush, atau pengurangan penalti Death Trauma.

Fate Traits dan difficulty scaling merupakan rancangan Expanded Game. Prototype tetap menggunakan satu difficulty tetap dan seimbang.

---

## 7. Attribute System dan Character Progression

### 7.1 Hybrid Progression

Progresi karakter menggunakan dua jalur:

- **Character Level:** memberikan perkembangan umum karakter.
- **Individual Life Skills:** meningkat melalui praktik aktivitas yang relevan.

Prototype cukup menunjukkan konsep tersebut dengan sejumlah kecil skill. Talent tree dan specialization tree tidak termasuk scope prototype.

### 7.2 Primary Attributes

Daftar dasar dalam PRD prototype bersifat provisional dan mencantumkan empat atribut:

- Strength.
- Defense.
- Agility.
- Intelligence.

Rancangan Expanded Game mengembangkan daftar itu menjadi **lima Atribut Inti**. Setiap kenaikan level memberikan poin yang 100% bebas dialokasikan pemain:

| Kunci Kanonik | Nama | Peran Utama |
|---|---|---|
| `STR` | **Strength** | Serangan fisik jarak dekat, syarat perlengkapan berat, kapasitas angkut, dan efisiensi kerja fisik. |
| `DEF` | **Defense** | Mitigasi kerusakan fisik, efektivitas posisi bertahan (`Defend`), dan ketahanan perisai. |
| `AGI` | **Agility** | Urutan giliran (`Initiative`), peluang menghindar (`Dodge`), serangan kritis, kecepatan langkah Step Mode, dan peluang kabur. |
| `INT` | **Intelligence** | Serangan sihir, kapasitas `maxMp`, keberhasilan crafting/alchemy, dan multiplier perolehan EXP Life Skills. |
| `VIT` | **Vitality** | Kapasitas `maxHp`, `maxStamina`, ketahanan terhadap status negatif seperti `bleed` dan `poison`, serta ketahanan lelah. |

**Aturan fase:** empat atribut dalam PRD adalah set provisional untuk memulai prototype; lima atribut pada GDD adalah rancangan Expanded Game. `VIT` tidak dihapus dari visi jangka panjang.

### 7.3 Secondary Attributes — Combat & Vitals

Dalam Expanded Game, Secondary Attributes dihitung dari kombinasi lima Primary Attributes, equipment, Traits, Stance, dan Life Skills.

- **Vital dan regenerasi:** `maxHp`, `maxMp`, `maxStamina`, `hpRegen`, `mpRegen`, `staminaRegen`.
- **Serangan dan penetrasi:** `physicalAtk`, `rangedAtk`, `magicAtk`, `armorPen`, `magicPen`, `critChance`, `critDamage`.
- **Pertahanan dan mobilitas:** `physicalMitigation`, `magicResist`, `accuracy`, `dodgeChance`, `blockChance`, `blockPower`, `initiative`, `statusResist`, `healEfficiency`.

### 7.4 Tertiary Attributes — World, Craft & Economy

Memengaruhi interaksi sistem dunia di luar perhitungan damage langsung:

- **Produksi dan tempa:** `craftSuccessRate`, `craftQualityBonus`, `enhanceLuck`, `materialSaveChance`.
- **Eksplorasi dan alam liar:** `gatherYield`, `gatherSpeed`, `stepSpeedBonus`, `ambushDetection`, `campSafety`, `fatigueResist`, `carryCapacity`.
- **Sosial dan ekonomi:** `tradeMargin`, `appraisalAccuracy`, `fleeBonus`, `reputationGainRate`, `mercenaryUpkeepDiscount`.

### 7.5 Character Level dan EXP

Expanded Game menargetkan level karakter `1–500` tanpa batas dini.

Kebutuhan EXP menggunakan kurva polinomial-eksponensial yang membuat level awal terasa responsif, sementara pencapaian level tinggi membutuhkan dedikasi jangka panjang:

\[
\text{RequiredEXP}(\text{level}) = \left\lfloor 120 \times \text{level}^{2.15} + 15 \times 1.028^{\text{level}} \right\rfloor
\]

Kurva dan level cap dapat menggunakan nilai sementara selama prototype, tetapi formula final perlu diuji dan diseimbangkan.

---

## 8. Pure Life Skills — Non-Combat Mastery

Expanded Game menghapus seluruh skill proficiency khusus senjata atau sihir tempur seperti `Swordsmanship` dan `Archery`. Sistem skill berfokus pada **Life Skills**, yaitu keahlian hidup sehari-hari penduduk dunia.

### 8.1 Aturan Peningkatan Skill

Life Skills tidak meningkat hanya karena aktivitas eksplorasi biasa. Setiap skill meningkat melalui praktik langsung pada bidangnya. Contoh: menambang urat bijih untuk menaikkan `mining`, atau menempa di paron untuk menaikkan `smithing`.

### 8.2 Dampak Life Skills

- Life Skills tidak pernah menambahkan poin ke lima Primary Attributes (`STR`, `DEF`, `AGI`, `INT`, `VIT`).
- **Produksi/Crafting:** `smithing`, `alchemy`, `cooking`, dan `tailoring` membuka resep grade lebih tinggi serta meningkatkan `craftSuccessRate`, `craftQualityBonus`, dan `enhanceLuck`.
- **Lapangan/Sosial:** `mining`, `herbalism`, `logging`, `skinning`, `trading`, `survival`, dan `appraisal` meningkatkan Secondary/Tertiary Attributes yang relevan.

Contoh dampak:

- `mining` meningkatkan `gatherYield` bijih dan `staminaRegen` saat kerja fisik.
- `survival` meningkatkan `campSafety`, `statusResist`, dan `fatigueResist`.
- `trading` meningkatkan `tradeMargin` dan `reputationGainRate`.

Pada prototype, gunakan hanya sejumlah kecil skill yang dibutuhkan untuk membuktikan aktivitas gathering/crafting dan konsep peningkatan berbasis praktik.

---

# BAGIAN IV — GAMEPLAY, COMBAT, DAN SQUAD

## 9. Core Gameplay Activities

### 9.1 Open Activity Structure

Pemain memilih aktivitas yang tersedia tanpa dipaksa mengikuti cerita utama. Aktivitas potensial meliputi:

- Exploration.
- Combat.
- Gathering.
- Hunting.
- Trading.
- Crafting.
- Jobs.
- Quests.

### 9.2 Combat Prototype

Prototype menggunakan traditional turn-based combat. Aksi dasar pemain:

- `Attack`.
- `Use Skill`.
- `Use Item`.
- `Defend`.
- `Flee`.

Combat harus mengomunikasikan dengan jelas giliran unit, aksi yang tersedia, damage/healing, perubahan status, hasil victory/defeat, reward, dan konsekuensi.

Semua perhitungan combat ditempatkan di modul game logic tersendiri dan dipisahkan dari UI rendering.

### 9.3 Enemy Archetypes

Contoh archetype musuh:

- Aggressive.
- Defensive.
- Caster.
- Support.
- Debuffer.
- Boss.

Data enemy dapat mencakup:

- HP.
- Damage.
- Defense.
- Level.
- Skills.
- Loot table.
- Simple behavior rules.

Prototype cukup menggunakan beberapa tipe musuh dan tidak memerlukan adaptive AI.

### 9.4 Expanded Game — Skala Pertempuran Multi-Unit

Sistem tempur dirancang untuk pertempuran berbasis squad secara simetris maupun asimetris, seperti `1v1`, `3v10`, hingga `5v5`. Setiap unit memiliki posisi:

- **Vanguard:** baris depan.
- **Rearguard:** baris belakang.

Rancangan ini multiplayer-ready dari sisi struktur urutan giliran, tetapi **tidak berarti multiplayer diimplementasikan** pada prototype atau rilis awal.

### 9.5 Turn Initiative

Formula urutan giliran Expanded Game:

\[
\text{TurnInitiative} = \text{AGI} + \text{Roll}(1..12) + \text{StanceMod} + \text{SkillMod}
\]

Urutan giliran dihitung ulang setiap ronde dan dapat dimanipulasi melalui efek `haste`, `slow`, atau stance.

### 9.6 Pre-Battle Stance

Sebelum ronde pertama, pemain memilih satu dari tiga stance untuk squad. Stance hanya memengaruhi statistik yang berkaitan langsung dengan pertempuran.

| Stance | Serangan Tempur | Mitigasi Pertahanan | Modifikator Initiative | Efek Taktis |
|---|---:|---:|---:|---|
| `balanced` | `100%` | `100%` | `+0` | Regenerasi stamina tempur normal (`+8/ronde`). |
| `aggressive` | `125%` | `80%` | `+4` | `+10%` `critChance`; konsumsi stamina serangan `+15%`. |
| `defensive` | `75%` | `130%` | `-3` | Efektivitas `Defend` berlipat ganda; `+25%` `statusResist`. |

### 9.7 Combat Actions

- **`Attack`:** serangan senjata standar; tetap mengonsumsi stamina ringan sesuai bobot senjata.
- **`Skill`:** mengaktifkan teknik tempur atau sihir; mengonsumsi stamina dan/atau MP serta dapat memicu cooldown giliran.
- **`Defend`:** mengambil posisi bertahan hingga giliran berikutnya, mengurangi damage masuk sebesar `50%`, dan memulihkan sebagian stamina.
- **`Item`:** menggunakan ramuan, perban, atau gulungan sihir dari tas.
- **`Flee`:** mencoba mundur dari pertarungan berdasarkan perbandingan rata-rata `AGI` squad dengan musuh.

Penghapusan Combat Life Skills tidak menghapus keberadaan aksi `Skill` dalam pertempuran. Aksi tersebut merupakan kemampuan tempur; cara akuisisi, progresi, dan batasannya perlu ditentukan sebagai bagian dari desain combat, bukan dianggap sebagai Life Skill.

### 9.8 Enemy Intent Sight — Mage Passive

Secara default, niat serangan musuh tersembunyi.

Indikator niat musuh hanya tampil apabila tim pemain memiliki unit **Mage** dengan passive skill pendeteksi niat dan MP yang cukup.

Passive ini otomatis aktif saat pertempuran dimulai dan menguras MP Mage setiap detik waktu nyata. Passive nonaktif ketika MP Mage habis atau Mage tumbang. Passive aktif kembali jika MP Mage diisi ulang di tengah pertempuran.

### 9.9 Status Effects

| Status | Efek |
|---|---|
| `bleed` | Damage fisik berkelanjutan setiap giliran dan mengurangi efektivitas pemulihan HP sebesar `25%`. |
| `poison` | Damage racun setiap giliran serta memangkas `DEF` dan `staminaRegen`. |
| `burn` | Damage api setiap giliran dan memangkas `physicalAtk`. |
| `stun` | Melewatkan `1` giliran aksi penuh. |
| `shielded` | Menyerap sejumlah damage datar sebelum damage mengenai HP. |

### 9.10 Defeat dan Death Trauma

Ketika seluruh unit pada pihak pemain tumbang (`hp <= 0`), pertarungan berakhir dengan kekalahan.

**Recovery Prototype (Phase 1):**

- Karakter kembali ke safe location.
- Pemain kehilangan sebagian Gold.
- Waktu dunia bergerak maju.
- Item dan equipment tidak hilang.
- Persentase Gold dan biaya waktu menggunakan nilai konservatif yang mudah diubah.

**Expanded Game — Aturan Death Trauma:**

1. **Evakuasi:** squad dipindahkan ke pemukiman aman terdekat yang telah ditemukan (`isSafeZone: true`).
2. **Pemotongan Gold:** kehilangan `25%` dari total Gold yang sedang dibawa. Tas, item, dan equipment tetap aman `100%`.
3. **Kemajuan waktu:** waktu dunia maju secara instan sebanyak `4 periode` (`1 hari in-game`).
4. **Death Trauma:** karakter menerima debuff pasif yang memangkas seluruh Secondary Attributes sebesar `50%`, dengan batas bawah `0` dan tidak pernah menjadi negatif, selama `2 jam` waktu dunia nyata (`12 jam` waktu in-game).

Aturan terperinci Death Trauma adalah rancangan Expanded Game. Prototype cukup menerapkan recovery dasar dengan nilai yang configurable.

---

## 10. Mercenary dan Squad Management

Expanded Game memungkinkan pemain merekrut hingga **4 Mercenary/Pendamping**, sehingga squad dapat berisi maksimal `5` unit termasuk pemain.

### 10.1 Peran Spesialis

Contoh peran:

- Vanguard Tank.
- Archer/Scout.
- Battle Mage — penting untuk mengaktifkan passive pendeteksi niat musuh.
- Field Healer.

### 10.2 Biaya dan Loyalitas

Mercenary memerlukan biaya kontrak awal dan upah harian berupa Gold serta jatah `rations` setiap pergantian hari in-game.

Jika pemain gagal membayar upah atau membiarkan mercenary kelaparan, loyalitas menurun. Mercenary dapat meninggalkan squad ketika berada di kota.

Sistem mercenary lengkap merupakan fitur Expanded Game, bukan persyaratan prototype awal.

---

# BAGIAN V — ITEM, CRAFTING, EKONOMI, DAN QUEST

## 11. Inventory, Items, Equipment, dan Loot

### 11.1 Inventory Prototype

Inventory dasar mendukung:

- Melihat item yang dimiliki.
- Menggunakan consumables.
- Membeli dan menjual item ketika merchant tersedia.
- Memasang dan melepas equipment.

### 11.2 Equipment Slots

Slot equipment dasar:

- Weapon.
- Armor.
- Accessory.

Prototype menggunakan statistik equipment tetap dan tier tetap. Jangan implementasikan random equipment statistics, durability, weight limits, atau enhancement pada prototype.

Expanded Game dapat menggunakan kapasitas angkut (`carryCapacity`) sebagai atribut sistem dunia, tetapi sistem batas berat inventory penuh tidak wajib masuk prototype.

### 11.3 Loot

Gunakan pendekatan hybrid:

- Defined monster loot tables.
- Probability-based drops.
- Special dungeon atau encounter rewards.
- Exploration resources.

Randomness dapat menentukan apakah sebuah item yang telah didefinisikan akan jatuh. Randomness tidak mengubah base statistics item.

---

## 12. Crafting, Alchemy, dan Enhancement

### 12.1 Crafting dan Alchemy Berbasis Resep — Expanded Game

Pada awal permainan, pemain hanya dapat membuat barang **Grade Rendah (`Tier 1`)**. Kemampuan membuat barang Grade Menengah hingga Tinggi terbuka seiring naiknya Life Skill terkait, seperti `smithing`, `alchemy`, `cooking`, dan `tailoring`.

Resep tingkat lanjut tidak terbuka otomatis dari kenaikan level. Pemain harus mencari dan membeli gulungan resep dari pedagang, pengrajin, atau pasar gelap di kota.

Prototype hanya memerlukan sejumlah kecil aktivitas crafting yang dapat dimainkan. Sistem resep kompleks dan progression grade dapat ditunda.

### 12.2 Equipment Enhancement `+1` hingga `+10`

Expanded Game memungkinkan senjata dan armor ditempa dari `+1` sampai `+10` untuk meningkatkan atribut dasarnya.

Risiko kegagalan:

- **Tingkat aman (`+1` sampai `+3`):** peluang sukses tinggi. Kegagalan hanya menghanguskan bahan material dan biaya Gold.
- **Tingkat menengah (`+4` sampai `+7`):** kegagalan dapat menghanguskan bahan sekaligus menurunkan tingkat tempa (`-1` level), kecuali menggunakan item katalis penstabil.
- **Tingkat tinggi (`+8` sampai `+10`):** kegagalan dapat menghanguskan bahan, menurunkan tingkat, hingga menghancurkan barang secara permanen jika tidak menggunakan Protection Scroll/Catalyst langka.

Equipment enhancement secara eksplisit berada di luar scope prototype.

---

## 13. NPC, Dialogue, Quests, dan Guild

### 13.1 NPC

NPC prototype adalah penyedia layanan fungsional, misalnya:

- Merchant.
- Blacksmith.
- Quest giver.
- Healer.
- Penyedia layanan dasar lainnya.

Jangan implementasikan jadwal kompleks, hubungan sosial, autonomous routines, atau social simulation untuk NPC prototype.

### 13.2 Dialogue

Gunakan branching dialogue yang ditulis secara manual.

Pilihan dialog dapat:

- Membuka quest.
- Memulai transaksi.
- Memberikan informasi.
- Mengubah reputasi sederhana atau quest state.
- Mengarah ke cabang dialog lain.

Jangan menggunakan AI-generated dialogue dalam prototype.

### 13.3 Quests

Quest dibuat secara manual dan memiliki:

- Quest giver.
- Objective.
- Reward.
- Progress.
- Status.
- Optional time limit.

Prototype hanya membutuhkan sejumlah kecil quest sederhana. Procedural quest generation dan mandatory main story berada di luar scope.

### 13.4 Guild

Guild System secara eksplisit berada di luar scope MVP kecuali disetujui secara terpisah.

---

## 14. Regional Economy, Reputation, dan Timed Contracts

### 14.1 Ekonomi Prototype dan Expanded Game

**Prototype:** dapat dimulai dengan harga tetap dan inventory merchant yang kecil. Fluktuasi harga hanya ditambahkan apabila terbukti memperbaiki core gameplay loop.

**Expanded Game:** menggunakan ekonomi regional dinamis.

- Setiap kota memiliki profil harga berbeda untuk tiap kategori barang.
- Menjual barang yang sama berulang kali di kota yang sama menurunkan nilai beli pedagang lokal hingga `0.65x`.
- Menjual hasil hutan/tambang ke kota yang membutuhkan barang tersebut dapat memberikan harga hingga `1.30x`.
- Inventaris toko dan cadangan Gold pedagang di-reset setiap `7 hari in-game` (`28 jam` waktu nyata).

Jangan mensimulasikan global trade, inflasi makroekonomi, produksi populasi, atau pasar antar-kerajaan pada prototype.

### 14.2 Reputation

Expanded Game menggunakan reputasi regional dari `-100` sampai `+100`.

Reputasi meningkat melalui penyelesaian kontrak dan penyelamatan pedagang dalam Step Mode, serta menurun akibat kegagalan kontrak atau tindakan kriminal.

Reputasi tinggi dapat membuka diskon dan akses pembelian resep serta katalis tempa langka.

PRD menyebut kemungkinan global reputation yang memengaruhi respons NPC, harga, dan akses quest tertentu. Untuk prototype, reputation bersifat opsional dan hanya diterapkan jika mendukung skenario pengujian yang konkret.

### 14.3 Job & Bounty Board

Expanded Game memiliki papan kontrak kota yang diperbarui setiap `3 hari in-game` (`12 jam` waktu nyata), berisi:

- Bounty berdasarkan kedalaman wilayah dan periode hari.
- Suplai crafting.
- Pengawalan kafilah.

Kontrak memiliki tenggat realtime dengan rasio `1:6` dan tetap dihitung ketika pemain keluar dari game.

---

## 15. Properti Pribadi — Safehouse

Expanded Game memungkinkan pemain menyewa kamar penginapan jangka panjang hingga membeli rumah pribadi (**Safehouse**) di kota.

Safehouse memiliki tiga fungsi strategis:

1. **Personal Stash:** menyimpan material, perlengkapan, dan resep agar beban tas saat memasuki Step Mode tetap ringan.
2. **Pemulihan aman tanpa biaya:** tempat tidur pribadi memulihkan `hp`, `mp`, dan `stamina`, serta menghilangkan status `Exhausted` tanpa biaya sewa harian dan tanpa risiko sergapan.
3. **Crafting Bench dan Alchemy Pot:** rumah memiliki slot perabotan untuk memasang Meja Crafting (`Tier 1–3`) dan Pot/Kuali Alkimia (`Tier 1–3`).

Penggunaan fasilitas produksi pribadi dapat meningkatkan peluang crafting berhasil, menekan risiko penurunan tingkat/kehancuran saat enhancement, dan memperbesar multiplier perolehan EXP Life Skill.

Safehouse bukan kebutuhan prototype awal.

---

# BAGIAN VI — ENSIKLOPEDIA, PRESENTASI, DAN SISTEM PENDUKUNG

## 16. Bestiary dan Chronicle History

### 16.1 Bestiary Otomatis

Bestiary mendokumentasikan setiap spesies monster yang pernah dilawan, termasuk:

- Tingkat kedalaman habitat.
- Periode kemunculan.
- Kelemahan elemen/status.
- Tabel loot yang pernah dijatuhkan.

### 16.2 Chronicle History

Chronicle History menyimpan arsip kronologis:

- Pencapaian karakter.
- Perjalanan lintas wilayah.
- Rekor enhancement tertinggi.
- Riwayat kekalahan.
- Kontrak yang telah diselesaikan.

Bestiary dan Chronicle History merupakan sistem Expanded Game dan tidak wajib untuk prototype pertama.

---

## 17. Save System dan Persistence

### 17.1 Prototype — Local Save

- Single-player.
- Save lokal di browser.
- Save dan load harus berfungsi setelah page reload pada browser profile yang sama.
- Sistem harus menangani save data invalid atau versi lama secara graceful.
- Sediakan cara yang jelas untuk memulai New Game tanpa tidak sengaja menghancurkan save yang masih ada.

### 17.2 Opsi Masa Depan

Setelah single-player tervalidasi, pertimbangkan:

- Guest mode.
- Registered accounts.
- Cloud saves.
- Multiple devices.
- Secure guest-to-account migration.

Account dan cloud save tidak diwajibkan pada prototype.

---

## 18. Visual Direction, Audio, dan UI/UX

### 18.1 Arah Visual Umum

Target visual Expanded MVP mencakup:

- Ilustrasi lokasi.
- Portrait NPC penting.
- Ikon item.
- Ilustrasi monster.
- UI yang konsisten.

Prototype boleh menggunakan placeholder atau set visual terbatas. Fungsi gameplay tidak boleh tertahan hanya karena final art belum selesai.

### 18.2 Audio

Expanded Game dapat memiliki background music dan sound effect dasar. Audio bukan blocker untuk playable prototype pertama.

### 18.3 Prinsip Interface

Gunakan hybrid interface yang menggabungkan:

- Main narrative/gameplay view.
- Character panel.
- World navigation.
- Inventory.
- Quest journal.
- Dialogue interface.
- Combat interface.
- Activity interface.

Antarmuka harus responsive dan dapat digunakan pada ukuran viewport desktop maupun mobile.

### 18.4 Expanded Game — Tactical Dark Fantasy Command HUD

Antarmuka Expanded Game diarahkan menjadi **Tactical Dark Fantasy Command HUD**, yaitu UI padat informasi, tajam, dan responsif. Arah ini merupakan perombakan dari tampilan formulir teks web.

#### Identitas Visual dan Tipografi

**Palet warna:**

| Elemen | Warna |
|---|---|
| Kanvas obsidian gelap | `#0B0D10` |
| Panel komando slate | `#13171D` |
| Baris interaktif | `#1B212A` |
| Garis batas 1px | `#2A323E` |
| Aksen kuningan antik | `#8C6D3F` |
| Teks perkamen terang | `#E6E2D8` |
| HP | `#B83A3A` |
| MP | `#2E6DA4` |
| Stamina | `#3E8E5A` |
| Gold | `#C99A3E` |

**Geometri dan ikonografi:**

- Sudut kotak tajam dengan bevel maksimal `2px`.
- Hindari tombol pil bulat.
- Ikon atribut, niat musuh, kedalaman wilayah, dan peralatan menggunakan ikon vektor SVG monokrom dengan gaya seperti Game-icons.net.
- Gunakan portrait dan latar 2D.
- UI game tidak menggunakan emoji.

**Tipografi:**

- `Cinzel` untuk judul serif klasik.
- `Inter` untuk teks naratif dan deskripsi.
- `JetBrains Mono` untuk angka statistik, countdown realtime, damage, dan harga dengan `font-variant-numeric: tabular-nums`.

#### Tata Letak Desktop — 3 Zona

1. **Panel Kiri — Squad & Character Dossier**
   - Daftar anggota squad (Player + hingga 4 Mercenary).
   - Indikator Mount aktif.
   - Bar `HP / MP / Stamina` realtime.
   - Ringkasan lima Primary Attributes dengan drawer ekspansi Secondary dan Tertiary Attributes.
   - Ikon debuff aktif dengan timer realtime, termasuk Death Trauma.
   - Equipment slots (`+1` hingga `+10`).

2. **Panggung Utama — Dynamic Tactical Viewport**
   - **Step Mode:** bilah progres langkah, lencana kedalaman (`Edge`, `Mid`, `Deep`), toggle `Walk / Run` beserta konsumsi stamina per detik/langkah, tombol `Hunt`, `Gather`, dan `Rest [15m IG]`, serta Travel Chronicle Feed bergaya SimpleMMO yang mengalir realtime.
   - **Squad Combat (`5v5` / `3v10`):** grid formasi Vanguard/Rearguard, bilah urutan giliran (`AGI + Dadu`), indikator Enemy Intent yang menyala saat passive Mage aktif dan MP tersedia (termasuk indikator kurasan MP/detik), pilihan Stance pra-battle, serta hotbar aksi klasik.
   - **Kota, Stasiun Rumah, dan Pasar:** antarmuka merchant dengan indikator tren supply/demand, papan kontrak dengan timer realtime, serta layar Crafting/Alchemy Pot/Enhancement yang menampilkan persentase sukses, risiko gagal/hangus/turun/pecah, dan tooltip perubahan statistik (`+`/`-`) sebelum aksi dieksekusi.

3. **Panel Kanan — World Telemetry & Chronicle Rail**
   - Jam dunia realtime (`Hari X — Periode — HH:MM`) dan peringatan bahaya malam.
   - Status lokasi dan kedalaman.
   - Saldo Gold.
   - Reputasi faksi lokal.
   - Log kronik dengan filter `Semua`, `Step`, `Tempur`, dan `Ekonomi`.

#### Tampilan Mobile (`< 1024px`)

- Bilah vital atas yang sticky.
- Panggung utama layar penuh.
- Navigasi lima tab bawah: `World`, `Squad`, `Bag`, `Quests`, `System`.

Prototype boleh menggunakan layout lebih sederhana selama tetap responsive, jelas, dan usable.

---

## 19. Monetization — Future Consideration

Pemilik proyek tertarik pada sistem top-up dalam game untuk coin dan kosmetik, tetapi model mata uang belum difinalisasi.

Model yang diusulkan:

- **Gold:** diperoleh melalui gameplay dan digunakan dalam ekonomi gameplay.
- **Premium Coins:** dibeli melalui top-up dan digunakan hanya untuk kosmetik.
- Premium Coins tidak dapat ditukar menjadi Gold.
- Kosmetik tidak memberikan keunggulan gameplay atau statistik.
- Kosmetik yang dibeli menjadi milik permanen akun pembeli.

**Open Decision:** pastikan apakah mata uang top-up terpisah dan hanya untuk kosmetik, atau apakah coin yang dibeli dimaksudkan untuk membeli barang gameplay.

Payment dan currency purchase tidak boleh diimplementasikan pada prototype. Sistem pembayaran masa depan harus memvalidasi transaksi melalui trusted backend. Jangan pernah mengekspos secret payment credentials atau database service-role keys di browser code.

---

## 20. Language dan Difficulty

### 20.1 Language

- Bahasa MVP: **English**.
- Pisahkan player-facing text/content dari core game logic agar mendukung localization di masa depan.

### 20.2 Difficulty

- Prototype/MVP awal menggunakan satu difficulty tetap dan seimbang.
- Tidak ada selectable difficulty atau adaptive difficulty pada initial scope.
- Expanded Game dapat mengembangkan pilihan difficulty `Normal`, `Hard`, `Nightmare`, dan `Hell`, terutama untuk mengubah bobot Fate Traits sebagaimana dijelaskan pada Section 6.3.

---

# BAGIAN VII — QUALITY, ACCEPTANCE, DAN PENGENDALIAN SCOPE

## 21. Quality Requirements

Prototype harus memenuhi kebutuhan berikut:

- Dapat dijalankan secara lokal menggunakan command yang terdokumentasi.
- Berjalan di browser modern.
- Tidak memiliki blocking errors pada core gameplay loop.
- Memungkinkan pemain membuat karakter dan menyelesaikan prototype loop.
- Menyimpan progress melalui local save/load.
- Memberikan feedback yang jelas atas tindakan pemain.
- Usable pada viewport desktop dan mobile.
- Memisahkan game rules dari UI rendering.
- Mengorganisasi content data sehingga item, enemy, quest, dan lokasi dapat ditambahkan tanpa menulis ulang sistem yang tidak terkait.

Jangan over-engineer. Utamakan implementasi kecil yang dapat dipahami dibanding abstraksi spekulatif.

## 22. Prototype Acceptance Criteria

Prototype dianggap playable ketika:

1. Pemain baru dapat memulai New Game.
2. Pemain dapat membuat karakter dan memilih background.
3. Pemain dapat melihat atribut karakter dan inventory.
4. Pemain dapat melakukan perjalanan dari pemukiman awal ke setidaknya satu area lain.
5. Pemain dapat melakukan setidaknya satu aktivitas non-combat.
6. Pemain dapat memulai dan menyelesaikan satu encounter turn-based combat.
7. Victory memberikan reward yang sesuai.
8. Defeat diselesaikan menggunakan recovery rule.
9. Pemain dapat berinteraksi dengan setidaknya satu NPC fungsional.
10. Pemain dapat menyelesaikan setidaknya satu quest.
11. Pemain dapat save, reload, dan melanjutkan progress.
12. Game dapat dijalankan secara lokal dengan development command yang terdokumentasi.

Prototype tidak wajib memenuhi target konten Expanded MVP pada Section 2.2.

## 23. Suggested Prototype Milestones

Urutan milestone yang disarankan:

1. **Project Foundation:** Vite project, responsive shell, dan basic navigation.
2. **Character:** character creation, background, attributes, level, EXP, dan skills.
3. **World:** starting town, wilderness, travel, dan activity-based time.
4. **Combat:** turn-based encounter, enemy behavior, rewards, dan defeat.
5. **Items:** inventory, consumables, equipment, dan loot.
6. **NPC and Quest:** dialogue, merchant/service interaction, dan simple quest.
7. **Persistence:** local save/load dan new-game handling.
8. **Playtest Polish:** feedback, bug fixes, balancing, dan responsive checks.

Codex dapat menyesuaikan urutan milestone apabila dependensi teknis membenarkannya, tetapi perubahan signifikan harus dijelaskan.

## 24. Out of Scope — Prototype

Hal-hal berikut tidak termasuk scope prototype:

- Python/FastAPI backend.
- PostgreSQL atau Supabase integration.
- Account registration dan authentication.
- Cloud save.
- Payment processing dan top-ups.
- Multiplayer.
- Guild system.
- Mandatory main story.
- Procedural quest generation.
- AI-generated dialogue.
- Advanced NPC social simulation.
- Complex global economy simulation.
- Talent trees.
- Equipment enhancement.
- Random equipment statistics.
- Advanced world simulation.

Tambahan batasan prototype dari GDD:

- Full always-realtime world simulation.
- Sistem Step Mode mendalam dengan seluruh event dan depth layer.
- Fate Traits dan difficulty scaling.
- Level cap 500 beserta kurva EXP final.
- Seluruh lapisan Secondary/Tertiary Attributes.
- Pure Life Skills lengkap.
- Squad combat skala besar dan mercenary management penuh.
- Enemy Intent Sight dengan MP drain realtime.
- Death Trauma lengkap.
- Crafting grade dan resep tingkat lanjut.
- Enhancement `+1` sampai `+10`.
- Ekonomi regional penuh, reputasi, serta kontrak realtime.
- Safehouse dan fasilitas produksi rumah.
- Bestiary dan Chronicle History penuh.
- Tactical Dark Fantasy Command HUD final.

Daftar ini membatasi implementasi prototype, bukan menghapus fitur dari visi Expanded Game.

## 25. Open Decisions dan Aturan Penyelarasan

Keputusan berikut dapat diselesaikan saat fitur terkait mulai diimplementasikan. Jangan menunda prototype untuk keputusan yang aman menggunakan default sementara dan terdokumentasi.

### 25.1 Daftar Open Decisions

1. Final attribute list dan formulas.
2. EXP curve dan level cap.
3. Exact skill list dan skill advancement rates.
4. Combat damage, defense, dan turn-order formulas.
5. Gold penalty dan time cost ketika defeat.
6. Exact world calendar dan time units.
7. Merchant price dan stock adjustment formulas.
8. Final premium currency model.
9. Final save-data versioning dan migration approach.
10. Art direction dan final asset pipeline.
11. Mekanisme akuisisi/progresi combat skills yang terpisah dari Pure Life Skills.
12. Batasan dan implementasi offline realtime countdown ketika browser/game tidak aktif.
13. Tahap penerapan penuh lima Primary Attributes dan Stamina pada progresi prototype.
14. Apakah Fate Traits mulai diuji pada prototype atau baru diperkenalkan setelah sistem difficulty tersedia.

### 25.2 Aturan Penyelarasan Dua Dokumen Sumber

Untuk menghindari kontradiksi ketika dokumen ini digunakan oleh developer atau AI coding agent, gunakan aturan berikut:

| Area | Prototype / PRD | Expanded Game / GDD | Cara Membaca |
|---|---|---|---|
| Waktu dunia | Activity-based time; counter sederhana diperbolehkan. | Always-realtime dengan rasio `1:6`. | Model realtime adalah target ekspansi, bukan syarat prototype. |
| Atribut inti | Empat atribut provisional: STR, DEF, AGI, INT. | Lima atribut: STR, DEF, AGI, INT, VIT. | Lima atribut adalah rancangan jangka panjang; jangan menghilangkan VIT dari desain final. |
| Character progression | Hybrid progression dengan sedikit skill. | Level `1–500`, kurva EXP khusus, dan lapisan atribut lengkap. | Validasi loop progresi lebih dulu, kemudian perluas. |
| Skills | Sejumlah kecil skill aktivitas untuk prototype. | Pure Life Skills non-combat; combat skill proficiency khusus senjata tidak digunakan. | Combat action `Skill` tetap ada; sistem akuisisinya perlu dirancang terpisah. |
| Character traits/difficulty | Satu difficulty tetap dan seimbang. | Fate Traits berbobot menurut Normal/Hard/Nightmare/Hell. | Difficulty scaling dan undian Traits merupakan ekspansi. |
| Combat scale | Turn-based combat sederhana dan beberapa enemy. | Squad combat `1v1` sampai `5v5`/`3v10`, formasi dan Stance. | Arsitektur dapat diperluas, tetapi multiplayer tidak dibangun. |
| Stamina | Boleh disederhanakan sesuai kebutuhan loop. | Resource utama untuk travel, kerja fisik, dan combat. | Tambahkan secara bertahap tanpa menyebarkan formula hard-coded. |
| Defeat | Safe recovery, kehilangan sebagian Gold, waktu maju, item aman. | Evakuasi, kehilangan `25%` Gold, waktu maju satu hari, Death Trauma. | Penalti rinci GDD berlaku untuk Expanded Game. |
| Economy | Harga tetap dan stok merchant kecil. | Supply/demand regional, modifier `0.65x–1.30x`, restock. | Ekonomi dinamis dibangun setelah kebutuhan loop terbukti. |
| Equipment | Statistik tetap; tanpa enhancement/random stats/durability. | Enhancement `+1` sampai `+10` dengan risiko. | Enhancement tidak masuk prototype. |
| World simulation | Geography statis dengan event sederhana. | Step Mode, depth, ambush, travel feed, jadwal dunia. | Perluas dari event table kecil ke sistem yang lebih hidup. |
| NPC/quest | NPC fungsional, authored dialogue, quest manual. | Kontrak timed, reputasi, layanan kota yang lebih luas. | Jangan buat social simulation atau procedural quest pada prototype. |
| Online | Single-player, local save. | Optional backend, account, cloud services setelah single-player stabil. | Tidak ada multiplayer atau online services pada rilis awal. |

### 25.3 Prinsip Implementasi

- **PRD mengatur apa yang harus dibangun terlebih dahulu dan apa yang berada di luar scope.**
- **GDD mengatur bagaimana sistem Expanded Game dirancang ketika fitur tersebut masuk ke fase implementasi.**
- Jika fitur GDD belum masuk scope fase aktif, simpan sebagai desain target dan jangan implementasikan lebih awal.
- Jika detail mekanik belum memiliki formula final, gunakan default sementara yang terdokumentasi dan terpusat.
- Jangan menghapus, menyederhanakan secara permanen, atau mengubah tujuan desain jangka panjang hanya karena prototype menggunakan implementasi minimal.
- Jangan mengimplementasikan seluruh visi jangka panjang sekaligus hanya karena detailnya sudah tersedia di GDD.

---

## 26. Development Principle

Bangun game kecil yang dapat dimainkan terlebih dahulu.

Gunakan siklus:

**Implement → Run → Play → Evaluate → Improve.**

PRD adalah arah produk dan alat pengendali scope. GDD adalah rancangan detail sistem yang menjadi tujuan pengembangan bertahap. Keduanya harus digunakan bersama: jangan menjadikan visi besar sebagai alasan untuk menunda prototype, dan jangan menjadikan keterbatasan prototype sebagai alasan untuk kehilangan identitas desain jangka panjang.

**Tujuan pertama adalah menghasilkan playable prototype yang koheren dan menyenangkan. Perluas sistem hanya setelah pengujian menunjukkan bahwa core experience bekerja.**

---

# Lampiran A — Pemetaan Asal Konten

Pemetaan ini menjaga traceability antara dokumen sumber dan dokumen gabungan.

| Bagian Dokumen Gabungan | Konten Sumber Utama |
|---|---|
| Bagian I — Visi Produk & Strategi | PRD Sections 1–3 dan GDD Section 1 |
| Bagian II — Dunia, Waktu, Eksplorasi | GDD Sections 2–3 dan PRD Sections 5, 9 |
| Bagian III — Karakter dan Progresi | GDD Sections 4–6 dan PRD Section 4 |
| Bagian IV — Gameplay, Combat, Squad | GDD Sections 7–8 dan PRD Sections 5–6, 10 |
| Bagian V — Item, Crafting, Ekonomi, Quest | GDD Sections 9–11 dan PRD Sections 7–9 |
| Bagian VI — Ensiklopedia, UI, Sistem Pendukung | GDD Sections 12–13 dan PRD Sections 11–14 |
| Bagian VII — Quality, Acceptance, Scope | PRD Sections 15–20 serta aturan penyelarasan dari kedua dokumen |

