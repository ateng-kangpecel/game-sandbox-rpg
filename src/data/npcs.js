/**
 * ============================================================================
 * DATA TOKOH NON-PEMAIN (NPCS DATA)
 * ============================================================================
 * Sesuai PRD Section 8.1 & 8.2:
 * - NPC berfungsi sebagai penyedia layanan fungsional (Toko, Penginapan, Quest, Informasi).
 * - Menggunakan dialog bercabang manual (Branching Dialogue).
 * - Toko NPC menjual barang tertentu dan membeli barang dari pemain.
 */

export const NPCS = {
  innkeeper_cedric: {
    id: 'innkeeper_cedric',
    name: 'Cedric si Pemilik Penginapan (Innkeeper Cedric)',
    title: 'Pengelola Penginapan "The Sturdy Oak"',
    locationId: 'town_oakhaven',
    role: 'innkeeper',
    description: 'Pria paruh baya berjanggut cokelat tebal yang ramah, selalu membersihkan gelas kayu di balik meja bar kedai.',
    dialogueTree: {
      initialNode: 'greeting',
      nodes: {
        greeting: {
          text: 'Selamat datang di Penginapan Oak Kokoh, Kawan! Silakan menghangatkan diri di dekat perapian. Ada yang bisa kubantu hari ini?',
          options: [
            {
              text: 'Aku ingin mendengar kabar burung terbaru di sekitar kota.',
              nextNode: 'rumors'
            },
            {
              text: 'Siapa saja tokoh penting yang bisa kutemui di Oakhaven?',
              nextNode: 'town_people'
            },
            {
              text: 'Hanya ingin menyapa. Sampai jumpa nanti, Cedric.',
              nextNode: 'farewell'
            }
          ]
        },
        rumors: {
          text: 'Dua hari lalu ada pemburu yang mendengar suara erangan aneh dari Makam Purba di lereng bukit. Kabarnya aura makam itu kembali terusik. Sebaiknya kau bersiap dengan senjata yang memadai jika ingin menjelajah ke sana!',
          options: [
            {
              text: 'Terima kasih atas peringatannya, Cedric.',
              nextNode: 'greeting'
            }
          ]
        },
        town_people: {
          text: 'Di seberang jalan ada Barris sang pandai besi, dia bisa menyediakan senjata kokoh. Di dekat kebun herbal ada Nona Elena yang ahli meracik obat penawar dan penyembuh luka. Dan jika kau mencari pekerjaan yang membayar upah, bicaralah pada Kapten Valerie di pos penjaga.',
          options: [
            {
              text: 'Informasi yang sangat berguna.',
              nextNode: 'greeting'
            }
          ]
        },
        farewell: {
          text: 'Hati-hati di jalan, Pengelana! Pintu kedai kami selalu terbuka untuk mereka yang lelah.',
          options: []
        }
      }
    },
    shopInventory: [
      { itemId: 'dried_meat', stock: 15, price: 6 },
      { itemId: 'herb_green', stock: 10, price: 4 }
    ]
  },

  smith_barris: {
    id: 'smith_barris',
    name: 'Barris sang Pandai Besi (Blacksmith Barris)',
    title: 'Ahli Tempa Besi & Logam Oakhaven',
    locationId: 'town_oakhaven',
    role: 'blacksmith',
    description: 'Pria berbadan kekar dengan apron kulit kusam yang sedang menempa lempengan baja membara di atas landasan paron.',
    questIds: ['quest_blacksmith_ore'],
    dialogueTree: {
      initialNode: 'greeting',
      nodes: {
        greeting: {
          text: 'Dentang paluku tak pernah berhenti! Sedang mencari bilah pedang tajam atau pelindung tubuh yang kokoh, Pengelana?',
          options: [
            {
              text: 'Bolehkah aku melihat barang dagangan senjatamu?',
              action: 'open_shop'
            },
            {
              text: 'Apakah ada pekerjaan yang bisa kubantu?',
              action: 'check_quest'
            },
            {
              text: 'Hanya mampir melihat bengkel tempamu. Permisi.',
              nextNode: 'farewell'
            }
          ]
        },
        farewell: {
          text: 'Baja yang baik butuh kesabaran dan pukulan mantap. Jaga senjatamu tetap tajam di luar sana!',
          options: []
        }
      }
    },
    shopInventory: [
      { itemId: 'iron_sword', stock: 3, price: 40 },
      { itemId: 'smith_hammer', stock: 2, price: 35 },
      { itemId: 'bronze_dagger', stock: 5, price: 15 },
      { itemId: 'leather_armor', stock: 3, price: 35 },
      { itemId: 'chainmail_vest', stock: 1, price: 85 }
    ]
  },

  herbalist_elena: {
    id: 'herbalist_elena',
    name: 'Elena sang Herbalis (Herbalist Elena)',
    title: 'Peracik Jamu & Tabib Herbal Oakhaven',
    locationId: 'town_oakhaven',
    role: 'herbalist',
    description: 'Seorang wanita cerdas berkacamata yang dikelilingi aroma harum daun lavender, toples ramuan warna-warni, dan lesung penumbuk akar.',
    questIds: ['quest_herbalist_herbs'],
    dialogueTree: {
      initialNode: 'greeting',
      nodes: {
        greeting: {
          text: 'Selamat datang di rumah herbal. Alam menyediakan penyembuh untuk setiap luka, asalkan kita tahu cara menghormatinya. Kau butuh ramuan pemulih?',
          options: [
            {
              text: 'Tunjukkan persediaan ramuan yang kau miliki.',
              action: 'open_shop'
            },
            {
              text: 'Apakah ada tanaman khusus yang sedang kau cari?',
              action: 'check_quest'
            },
            {
              text: 'Terima kasih, aku hanya lewat.',
              nextNode: 'farewell'
            }
          ]
        },
        farewell: {
          text: 'Semoga wangi angin hutan selalu melindungimu dalam perjalanan.',
          options: []
        }
      }
    },
    shopInventory: [
      { itemId: 'potion_health', stock: 10, price: 15 },
      { itemId: 'potion_mana', stock: 8, price: 18 },
      { itemId: 'herb_green', stock: 12, price: 4 }
    ]
  },

  captain_valerie: {
    id: 'captain_valerie',
    name: 'Kapten Valerie (Captain Valerie)',
    title: 'Komandan Garnisun Penjaga Oakhaven',
    locationId: 'town_oakhaven',
    role: 'guard_captain',
    description: 'Perwira wanita berzirah lempeng baja mengkilap yang mengawasi gerbang kota sambil memegang gulungan peta wilayah.',
    questIds: ['quest_bounty_bandit'],
    dialogueTree: {
      initialNode: 'greeting',
      nodes: {
        greeting: {
          text: 'Tegakkan pandanganmu, Warga! Oakhaven berdiri berkat kewaspadaan para penjaga gerbang. Ada urusan mendesak yang ingin kau laporkan?',
          options: [
            {
              text: 'Apakah ada buronan atau ancaman di luar gerbang yang membutuhkan bantuan?',
              action: 'check_quest'
            },
            {
              text: 'Bagaimana situasi keamanan jalur jalan setapak saat ini?',
              nextNode: 'security_brief'
            },
            {
              text: 'Siap, Kapten! Hanya melapor salam hormat.',
              nextNode: 'farewell'
            }
          ]
        },
        security_brief: {
          text: 'Jalur menuju Hutan Bisikan semakin rawan karena pergerakan kawanan serigala dan pengintai bandit penyamun. Jangan keluar gerbang tanpa perbekalan ramuan dan senjata yang siap!',
          options: [
            {
              text: 'Saya mengerti, Kapten.',
              nextNode: 'greeting'
            }
          ]
        },
        farewell: {
          text: 'Tetap waspada. Dunia di luar gerbang ini tidak kenal ampun kepada orang yang lengah!',
          options: []
        }
      }
    },
    shopInventory: [] // Kapten bukan pedagang
  }
};

/**
 * Mengambil data NPC berdasarkan ID uniknya.
 * @param {string} npcId - ID unik NPC.
 * @returns {Object|null} Objek NPC atau null jika tidak ditemukan.
 */
export function getNpcById(npcId) {
  return NPCS[npcId] || null;
}

/**
 * Mengambil daftar NPC yang sedang berada di lokasi tertentu.
 * @param {string} locationId - ID lokasi tempat NPC berada.
 * @returns {Array<Object>} Kumpulan data NPC di lokasi tersebut.
 */
export function getNpcsByLocation(locationId) {
  return Object.values(NPCS).filter(npc => npc.locationId === locationId);
}

/**
 * Membuat state awal stok barang seluruh toko NPC berdasarkan data `shopInventory`.
 * Digunakan saat memulai game baru atau memigrasi save lama yang belum memiliki data stok.
 *
 * @returns {Object<string, Object<string, number>>} Peta stok `{ npcId: { itemId: jumlahStok } }`.
 */
export function createInitialNpcShopStock() {
  const stockMap = {};
  for (const npc of Object.values(NPCS)) {
    if (Array.isArray(npc.shopInventory) && npc.shopInventory.length > 0) {
      stockMap[npc.id] = {};
      for (const slot of npc.shopInventory) {
        stockMap[npc.id][slot.itemId] = Math.max(0, Number.isFinite(slot.stock) ? slot.stock : 0);
      }
    }
  }
  return stockMap;
}

/**
 * Menormalkan data stok toko NPC dari save data agar kompatibel dengan save lama
 * maupun perubahan katalog toko terbaru.
 *
 * @param {Object|null|undefined} savedStock - Data stok mentah dari LocalStorage.
 * @returns {Object<string, Object<string, number>>} State stok toko yang valid dan lengkap.
 */
export function normalizeNpcShopStock(savedStock) {
  const defaults = createInitialNpcShopStock();
  if (!savedStock || typeof savedStock !== 'object') {
    return defaults;
  }

  for (const [npcId, defaultItems] of Object.entries(defaults)) {
    const savedNpcStock = savedStock[npcId];
    if (!savedNpcStock || typeof savedNpcStock !== 'object') continue;

    for (const itemId of Object.keys(defaultItems)) {
      const val = savedNpcStock[itemId];
      if (typeof val === 'number' && Number.isFinite(val)) {
        defaults[npcId][itemId] = Math.max(0, Math.floor(val));
      }
    }
  }

  return defaults;
}

/**
 * Mengambil sisa stok item tertentu di toko NPC.
 *
 * @param {Object|null|undefined} shopStockState - State stok toko aktif.
 * @param {string} npcId - ID unik NPC pedagang.
 * @param {string} itemId - ID item yang dicek stoknya.
 * @returns {number} Jumlah sisa stok tersedia (0 jika habis atau tidak dijual).
 */
export function getNpcItemStock(shopStockState, npcId, itemId) {
  if (shopStockState && shopStockState[npcId] && typeof shopStockState[npcId][itemId] === 'number') {
    return Math.max(0, shopStockState[npcId][itemId]);
  }

  const npc = getNpcById(npcId);
  const slot = npc?.shopInventory?.find(entry => entry.itemId === itemId);
  return slot ? Math.max(0, slot.stock) : 0;
}

/**
 * Mengurangi stok item di toko NPC saat pemain membeli barang.
 *
 * @param {Object} shopStockState - State stok toko aktif yang akan dimutasi.
 * @param {string} npcId - ID unik NPC pedagang.
 * @param {string} itemId - ID item yang dibeli.
 * @param {number} [quantity=1] - Jumlah item yang dibeli.
 * @returns {{ success: boolean, remainingStock: number }} Status pengurangan dan sisa stok.
 */
export function decrementNpcItemStock(shopStockState, npcId, itemId, quantity = 1) {
  const amount = Math.max(1, Math.floor(quantity));
  const currentStock = getNpcItemStock(shopStockState, npcId, itemId);

  if (currentStock < amount) {
    return { success: false, remainingStock: currentStock };
  }

  if (shopStockState && typeof shopStockState === 'object') {
    if (!shopStockState[npcId]) {
      shopStockState[npcId] = {};
    }
    shopStockState[npcId][itemId] = currentStock - amount;
    return { success: true, remainingStock: shopStockState[npcId][itemId] };
  }

  return { success: true, remainingStock: currentStock - amount };
}
