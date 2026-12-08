import type { Product } from '../types/product';

export const AGE_GROUP_LABELS: Record<Product['ageGroup'], string> = {
  '0-12-bulan': '0 – 12 Bulan',
  '1-3-tahun': '1 – 3 Tahun',
  '4-6-tahun': '4 – 6 Tahun',
  '7-12-tahun': '7 – 12 Tahun',
};

export const CATEGORY_LABELS: Record<Product['category'], string> = {
  atasan: 'Atasan',
  bawahan: 'Bawahan',
  setelan: 'Setelan',
  luaran: 'Luaran',
};

export const PRODUCTS: Product[] = [
  {
    id: 'kdw-001',
    slug: 'jumper-bayi-katun-bambu-awan',
    name: 'Jumper Bayi Katun Bambu Motif Awan',
    price: 75000,
    ageGroup: '0-12-bulan',
    category: 'setelan',
    description:
      'Jumper lengan pendek berbahan katun bambu lembut dengan kancing jepret bebas nikel di bagian bawah untuk memudahkan penggantian popok.',
    material: '70% Serat Bambu, 30% Katun Organik',
    careInstructions: [
      'Cuci dengan tangan atau mesin putaran lembut (maks. 30°C)',
      'Gunakan deterjen khusus bayi tanpa pemutih',
      'Jemur di tempat teduh dan setrika suhu rendah',
    ],
    images: [
      'https://images.unsplash.com/photo-1652501099310-35cc40f22868?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      'https://images.unsplash.com/photo-1652501099310-35cc40f22868?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    ],
    isFeatured: true,
    variants: [
      { id: 'kdw-001-mint-nb', colorName: 'Mint', colorHex: '#4DB6AC', size: 'NB (0-3B)', inStock: true },
      { id: 'kdw-001-mint-6b', colorName: 'Mint', colorHex: '#4DB6AC', size: '6B', inStock: true },
      { id: 'kdw-001-mint-12b', colorName: 'Mint', colorHex: '#4DB6AC', size: '12B', inStock: false },
      { id: 'kdw-001-krem-nb', colorName: 'Krem', colorHex: '#EFE6D5', size: 'NB (0-3B)', inStock: true },
      { id: 'kdw-001-krem-6b', colorName: 'Krem', colorHex: '#EFE6D5', size: '6B', inStock: true },
      { id: 'kdw-001-krem-12b', colorName: 'Krem', colorHex: '#EFE6D5', size: '12B', inStock: true },
    ],
  },
  {
    id: 'kdw-002',
    slug: 'kardigan-rajut-bayi-kancing-kayu',
    name: 'Kardigan Rajut Bayi Kancing Kayu',
    price: 115000,
    ageGroup: '0-12-bulan',
    category: 'luaran',
    description:
      'Luaran rajut ringan yang hangat namun tetap memiliki sirkulasi udara baik, cocok untuk ruangan ber-AC atau perjalanan sore hari.',
    material: '100% Benang Katun Rajut Halus',
    careInstructions: [
      'Cuci manual dengan air dingin tanpa diperas keras',
      'Keringkan secara mendatar agar bentuk rajutan tidak melar',
      'Hindari menggantung dengan hanger saat basah',
    ],
    images: [
      'https://images.unsplash.com/photo-1652501060301-a271a3492d95?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      'https://images.unsplash.com/photo-1652501060301-a271a3492d95?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    ],
    isFeatured: false,
    variants: [
      { id: 'kdw-002-koral-6b', colorName: 'Koral', colorHex: '#F26B5B', size: '6B', inStock: true },
      { id: 'kdw-002-koral-12b', colorName: 'Koral', colorHex: '#F26B5B', size: '12B', inStock: true },
      { id: 'kdw-002-krem-6b', colorName: 'Krem', colorHex: '#EFE6D5', size: '6B', inStock: false },
      { id: 'kdw-002-krem-12b', colorName: 'Krem', colorHex: '#EFE6D5', size: '12B', inStock: true },
    ],
  },
  {
    id: 'kdw-003',
    slug: 'celana-legging-bayi-ribbed',
    name: 'Celana Legging Bayi Ribbed Elastis',
    price: 59000,
    ageGroup: '0-12-bulan',
    category: 'bawahan',
    description:
      'Celana panjang dengan ban pinggang karet lebar yang tidak menekan perut bayi serta potongan longgar di area popok.',
    material: '95% Katun Combed, 5% Spandeks',
    careInstructions: [
      'Cuci mesin mode lembut dengan warna senada',
      'Jangan gunakan pengering suhu tinggi',
      'Setrika suhu sedang dari bagian dalam',
    ],
    images: [
      'https://images.unsplash.com/photo-1618232468971-54188a224417?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    ],
    isFeatured: false,
    variants: [
      { id: 'kdw-003-sage-nb', colorName: 'Sage', colorHex: '#8FA998', size: 'NB (0-3B)', inStock: true },
      { id: 'kdw-003-sage-6b', colorName: 'Sage', colorHex: '#8FA998', size: '6B', inStock: true },
      { id: 'kdw-003-terakota-6b', colorName: 'Terakota', colorHex: '#D97B59', size: '6B', inStock: true },
      { id: 'kdw-003-terakota-12b', colorName: 'Terakota', colorHex: '#D97B59', size: '12B', inStock: true },
    ],
  },
  {
    id: 'kdw-004',
    slug: 'setelan-piyama-tencel-dino',
    name: 'Setelan Piyama Tencel Motif Dino Kecil',
    price: 129000,
    ageGroup: '1-3-tahun',
    category: 'setelan',
    description:
      'Setelan baju tidur lengan panjang dan celana panjang berbahan Tencel sejuk yang menyerap keringat balita aktif sepanjang malam.',
    material: '100% Tencel Modal',
    careInstructions: [
      'Gunakan kantong cuci (laundry net) bila memakai mesin cuci',
      'Cuci dengan air dingin di bawah 30°C',
      'Hindari pemutih klorin',
    ],
    images: [
      'https://images.unsplash.com/photo-1652501077431-fd86441c07f5?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      'https://images.unsplash.com/photo-1652501400422-947c737ec616?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    ],
    isFeatured: true,
    variants: [
      { id: 'kdw-004-mint-1t', colorName: 'Mint', colorHex: '#4DB6AC', size: '1T', inStock: true },
      { id: 'kdw-004-mint-2t', colorName: 'Mint', colorHex: '#4DB6AC', size: '2T', inStock: true },
      { id: 'kdw-004-biru-1t', colorName: 'Biru Langit', colorHex: '#7FB3D5', size: '1T', inStock: false },
      { id: 'kdw-004-biru-2t', colorName: 'Biru Langit', colorHex: '#7FB3D5', size: '2T', inStock: true },
    ],
  },
  {
    id: 'kdw-005',
    slug: 'kaos-saku-garis-balita',
    name: 'Kaos Saku Garis Katun Harian',
    price: 69000,
    ageGroup: '1-3-tahun',
    category: 'atasan',
    description:
      'Kaos harian dengan kancing bahu pada ukuran 1T dan saku dada aksen kontras yang nyaman dipakai bermain di dalam maupun luar rumah.',
    material: '100% Katun Combed 24s',
    careInstructions: [
      'Balik pakaian sebelum dicuci untuk menjaga warna garis',
      'Jemur di tempat teduh',
      'Setrika suhu sedang',
    ],
    images: [
      'https://images.unsplash.com/photo-1652501046533-1b232088aafe?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    ],
    isFeatured: true,
    variants: [
      { id: 'kdw-005-koral-1t', colorName: 'Koral', colorHex: '#F26B5B', size: '1T', inStock: true },
      { id: 'kdw-005-koral-2t', colorName: 'Koral', colorHex: '#F26B5B', size: '2T', inStock: true },
      { id: 'kdw-005-kuning-1t', colorName: 'Kuning Lemon', colorHex: '#F4D03F', size: '1T', inStock: true },
      { id: 'kdw-005-kuning-2t', colorName: 'Kuning Lemon', colorHex: '#F4D03F', size: '2T', inStock: false },
    ],
  },
  {
    id: 'kdw-006',
    slug: 'celana-pendek-chino-balita',
    name: 'Celana Pendek Chino Katun Twill',
    price: 85000,
    ageGroup: '1-3-tahun',
    category: 'bawahan',
    description:
      'Celana pendek santai dengan tali serut aktif di pinggang dan dua saku samping fungsional untuk menyimpan mainan kecil.',
    material: '98% Katun Twill Ringan, 2% Elastane',
    careInstructions: [
      'Cuci dengan air dingin',
      'Ikat tali pinggang sebelum masuk mesin cuci',
      'Setrika suhu sedang',
    ],
    images: [
      'https://images.unsplash.com/photo-1652501069751-9b122147de17?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D0',
    ],
    isFeatured: false,
    variants: [
      { id: 'kdw-006-krem-1t', colorName: 'Krem', colorHex: '#EFE6D5', size: '1T', inStock: true },
      { id: 'kdw-006-krem-2t', colorName: 'Krem', colorHex: '#EFE6D5', size: '2T', inStock: true },
      { id: 'kdw-006-sage-1t', colorName: 'Sage', colorHex: '#8FA998', size: '1T', inStock: true },
      { id: 'kdw-006-sage-2t', colorName: 'Sage', colorHex: '#8FA998', size: '2T', inStock: true },
    ],
  },
  {
    id: 'kdw-007',
    slug: 'kemeja-linen-kerah-bulat',
    name: 'Kemeja Linen Kerah Bulat Kasual',
    price: 119000,
    ageGroup: '4-6-tahun',
    category: 'atasan',
    description:
      'Kemeja berlengan pendek dengan kerah mandarin bulat yang rapi untuk acara keluarga namun tetap ringan dan tidak kaku.',
    material: '55% Linen, 45% Katun',
    careInstructions: [
      'Cuci tangan atau mesin mode lembut',
      'Setrika saat kain masih sedikit lembap untuk hasil rapi',
      'Jangan gunakan pemutih',
    ],
    images: [
      'https://images.unsplash.com/photo-1684244160171-97f5dac39204?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      'https://images.unsplash.com/photo-1684244160171-97f5dac39204?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    ],
    isFeatured: true,
    variants: [
      { id: 'kdw-007-krem-4t', colorName: 'Krem', colorHex: '#EFE6D5', size: '4T', inStock: true },
      { id: 'kdw-007-krem-6t', colorName: 'Krem', colorHex: '#EFE6D5', size: '6T', inStock: true },
      { id: 'kdw-007-biru-4t', colorName: 'Biru Langit', colorHex: '#7FB3D5', size: '4T', inStock: true },
      { id: 'kdw-007-biru-6t', colorName: 'Biru Langit', colorHex: '#7FB3D5', size: '6T', inStock: false },
    ],
  },
  {
    id: 'kdw-008',
    slug: 'setelan-kulot-rayon-bunga',
    name: 'Setelan Tunik & Kulot Rayon Motif Bunga',
    price: 139000,
    ageGroup: '4-6-tahun',
    category: 'setelan',
    description:
      'Setelan atasan tanpa lengan dengan potongan A-line dan celana kulot jatuh yang sejuk untuk aktivitas luar ruang.',
    material: '100% Rayon Twill Premium',
    careInstructions: [
      'Cuci manual dengan air dingin agar serat rayon awet',
      'Hindari memeras terlalu kuat',
      'Setrika suhu rendah di bagian dalam',
    ],
    images: [
      'https://plus.unsplash.com/premium_photo-1675183690442-b5de4b8a3571?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    ],
    isFeatured: true,
    variants: [
      { id: 'kdw-008-koral-4t', colorName: 'Koral', colorHex: '#F26B5B', size: '4T', inStock: true },
      { id: 'kdw-008-koral-6t', colorName: 'Koral', colorHex: '#F26B5B', size: '6T', inStock: true },
      { id: 'kdw-008-kuning-4t', colorName: 'Kuning Lemon', colorHex: '#F4D03F', size: '4T', inStock: true },
      { id: 'kdw-008-kuning-6t', colorName: 'Kuning Lemon', colorHex: '#F4D03F', size: '6T', inStock: true },
    ],
  },
  {
    id: 'kdw-009',
    slug: 'jaket-hoodie-zip-terry',
    name: 'Jaket Hoodie Ritsleting Baby Terry',
    price: 149000,
    ageGroup: '4-6-tahun',
    category: 'luaran',
    description:
      'Jaket bertudung dengan pelindung dagu di ujung ritsleting agar kulit anak aman dari gesekan saat membuka atau menutup jaket.',
    material: '100% Katun Baby Terry',
    careInstructions: [
      'Tutup ritsleting penuh sebelum dimasukkan ke mesin cuci',
      'Cuci dengan air dingin',
      'Jemur terbalik agar warna tetap cerah',
    ],
    images: [
      'https://images.unsplash.com/photo-1652501110379-791d8adc753f?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    ],
    isFeatured: false,
    variants: [
      { id: 'kdw-009-mint-4t', colorName: 'Mint', colorHex: '#4DB6AC', size: '4T', inStock: true },
      { id: 'kdw-009-mint-6t', colorName: 'Mint', colorHex: '#4DB6AC', size: '6T', inStock: true },
      { id: 'kdw-009-terakota-4t', colorName: 'Terakota', colorHex: '#D97B59', size: '4T', inStock: false },
      { id: 'kdw-009-terakota-6t', colorName: 'Terakota', colorHex: '#D97B59', size: '6T', inStock: true },
    ],
  },
  {
    id: 'kdw-010',
    slug: 'kaos-raglan-lengan-tiga-perempat',
    name: 'Kaos Raglan Lengan 3/4 Kontras',
    price: 89000,
    ageGroup: '7-12-tahun',
    category: 'atasan',
    description:
      'Kaos model lengan raglan sporty dengan jahitan rantai rapi di bagian bahu yang tahan tarikan saat anak berolahraga atau bermain.',
    material: '100% Katun Combed 20s',
    careInstructions: [
      'Cuci mesin dengan air dingin',
      'Jangan setrika langsung di atas sablon grafis',
      'Hindari penggunaan pemutih',
    ],
    images: [
      'https://images.unsplash.com/photo-1652501099310-35cc40f22868?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    ],
    isFeatured: true,
    variants: [
      { id: 'kdw-010-koral-8t', colorName: 'Koral', colorHex: '#F26B5B', size: '8T', inStock: true },
      { id: 'kdw-010-koral-10t', colorName: 'Koral', colorHex: '#F26B5B', size: '10T', inStock: true },
      { id: 'kdw-010-koral-12t', colorName: 'Koral', colorHex: '#F26B5B', size: '12T', inStock: false },
      { id: 'kdw-010-biru-8t', colorName: 'Biru Langit', colorHex: '#7FB3D5', size: '8T', inStock: true },
      { id: 'kdw-010-biru-10t', colorName: 'Biru Langit', colorHex: '#7FB3D5', size: '10T', inStock: true },
      { id: 'kdw-010-biru-12t', colorName: 'Biru Langit', colorHex: '#7FB3D5', size: '12T', inStock: true },
    ],
  },
  {
    id: 'kdw-011',
    slug: 'celana-kargo-jogger-katun',
    name: 'Celana Kargo Jogger Katun Stretch',
    price: 155000,
    ageGroup: '7-12-tahun',
    category: 'bawahan',
    description:
      'Celana panjang model jogger dengan empat saku praktis dan karet pergelangan kaki lembut yang menunjang gerak bebas anak usia sekolah.',
    material: '97% Katun Twill, 3% Spandeks',
    careInstructions: [
      'Cuci mesin dengan warna serupa',
      'Keringkan dengan cara digantung',
      'Setrika suhu sedang',
    ],
    images: [
      'https://images.unsplash.com/photo-1652501400422-947c737ec616?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    ],
    isFeatured: false,
    variants: [
      { id: 'kdw-011-sage-8t', colorName: 'Sage', colorHex: '#8FA998', size: '8T', inStock: true },
      { id: 'kdw-011-sage-10t', colorName: 'Sage', colorHex: '#8FA998', size: '10T', inStock: true },
      { id: 'kdw-011-sage-12t', colorName: 'Sage', colorHex: '#8FA998', size: '12T', inStock: true },
      { id: 'kdw-011-krem-8t', colorName: 'Krem', colorHex: '#EFE6D5', size: '8T', inStock: false },
      { id: 'kdw-011-krem-10t', colorName: 'Krem', colorHex: '#EFE6D5', size: '10T', inStock: true },
      { id: 'kdw-011-krem-12t', colorName: 'Krem', colorHex: '#EFE6D5', size: '12T', inStock: true },
    ],
  },
  {
    id: 'kdw-012',
    slug: 'jaket-windbreaker-ringan-anak',
    name: 'Jaket Windbreaker Ringan Anti Gerah',
    price: 179000,
    ageGroup: '7-12-tahun',
    category: 'luaran',
    description:
      'Jaket penahan angin ringan dengan lapisan dalam jaring katun lembut yang mudah dilipat masuk ke dalam tas sekolah.',
    material: '100% Poliester Mikro (Lapisan Dalam Katun Mesh)',
    careInstructions: [
      'Cukup lap dengan kain lembap untuk noda ringan',
      'Cuci tangan dengan air dingin bila perlu',
      'Jangan disetrika dan jangan masuk mesin pengering',
    ],
    images: [
      'https://images.unsplash.com/photo-1652501025921-01c65e754b68?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      'https://images.unsplash.com/photo-1652501025921-01c65e754b68?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    ],
    isFeatured: false,
    variants: [
      { id: 'kdw-012-mint-8t', colorName: 'Mint', colorHex: '#4DB6AC', size: '8T', inStock: true },
      { id: 'kdw-012-mint-10t', colorName: 'Mint', colorHex: '#4DB6AC', size: '10T', inStock: true },
      { id: 'kdw-012-mint-12t', colorName: 'Mint', colorHex: '#4DB6AC', size: '12T', inStock: true },
      { id: 'kdw-012-kuning-8t', colorName: 'Kuning Lemon', colorHex: '#F4D03F', size: '8T', inStock: true },
      { id: 'kdw-012-kuning-10t', colorName: 'Kuning Lemon', colorHex: '#F4D03F', size: '10T', inStock: false },
      { id: 'kdw-012-kuning-12t', colorName: 'Kuning Lemon', colorHex: '#F4D03F', size: '12T', inStock: true },
    ],
  },
];