export type CommodityCategory = 'Semua' | 'Rempah' | 'Produk Kelapa' | 'Hasil Bumi';

export type PartnerRole =
  | 'Pemasok / Produsen Nasional'
  | 'Pembeli Internasional (Buyer)'
  | 'Auditor / Regulator';

export interface Supplier {
  id: string;
  code: string;
  region: string;
  maxCap: number;
  score: number;
  pricePerTon: number;
}

export interface Commodity {
  id: string;
  name: string;
  category: Exclude<CommodityCategory, 'Semua'>;
  imageUrl: string;
  imageAlt: string;
  hsCode: string;
  grade: string;
  packaging: string;
  loadingPort: string;
  leadTimeDays: string;
  coaValidUntil: string;
  moisture: string;
  certs: string[];
  priceFobPerTon: number;
  moq: number;
  trustScore: number;
  tier: string;
  suppliers: Supplier[];
}

export interface KybMetric {
  label: string;
  value: number;
}

export interface KybStep {
  step: 1 | 2 | 3;
  weightLabel: string;
  cardTitle: string;
  cardDescription: string;
  badge: string;
  title: string;
  description: string;
  metrics: KybMetric[];
  scoreLabel: string;
  scoreValue: number;
  scoreMax: number;
}

export type ContractStage =
  | 'draft'
  | 'escrow'
  | 'inspection'
  | 'shipping'
  | 'completed';

export interface LockedAllocation {
  id: string;
  contractCode: string;
  commodityId: string;
  commodityName: string;
  requestedVolume: number;
  allocatedVolume: number;
  remainingVolume: number;
  weightedAvgFobPerTon: number;
  totalUsd: number;
  timeline: string;
  port: string;
  isSplitOrder: boolean;
  allocations: Array<Supplier & { allocated: number; subtotalUsd: number }>;
  createdAt: string;
  stage?: ContractStage;
  updatedAt?: string;
  isSample?: boolean;
}

export const CATEGORIES: CommodityCategory[] = [
  'Semua',
  'Rempah',
  'Produk Kelapa',
  'Hasil Bumi',
];

export const QUICK_SEARCH_TERMS = [
  'Pala ABCD',
  'VCO',
  'Briket',
  'Lada Hitam',
  'Halal',
];

export const INITIAL_COMMODITIES: Commodity[] = [
  {
    id: 'pala-biji',
    name: 'Pala Biji Kering (ABCD)',
    category: 'Rempah',
    imageUrl: '/src/assets/images/nutmeg_abcd_studio_1798614156055.jpg',
    imageAlt: 'Foto studio biji pala kering ekspor grade ABCD dengan karung goni',
    hsCode: '0908.11',
    grade: 'ABCD Export Standard',
    packaging: 'Karung Goni Food-Grade 50 kg',
    loadingPort: 'Pelabuhan Bitung / Tanjung Perak',
    leadTimeDays: '14–21 Hari',
    coaValidUntil: 'Desember 2027',
    moisture: '≤ 10%',
    certs: ['ISO 22000', 'Halal', 'HACCP'],
    priceFobPerTon: 8400,
    moq: 5,
    trustScore: 96,
    tier: 'Tier A',
    suppliers: [
      { id: 'ID-0412', code: 'Pemasok Terverifikasi #ID-0412', region: 'Sentra Timur', maxCap: 30, score: 96, pricePerTon: 8400 },
      { id: 'ID-0819', code: 'Pemasok Terverifikasi #ID-0819', region: 'Sentra Utara', maxCap: 22, score: 94, pricePerTon: 8450 },
      { id: 'ID-1092', code: 'Pemasok Terverifikasi #ID-1092', region: 'Sentra Tengah', maxCap: 12, score: 91, pricePerTon: 8500 },
    ],
  },
  {
    id: 'cengkeh-lalpari',
    name: 'Cengkeh Lalpari Kering',
    category: 'Rempah',
    imageUrl: '/src/assets/images/cloves_lalpari_studio_1798614155957.jpg',
    imageAlt: 'Foto studio cengkeh kering Lalpari di piring keramik sampel',
    hsCode: '0907.10',
    grade: 'Lalpari Whole Bud',
    packaging: 'Karung Goni Double-Liner 50 kg',
    loadingPort: 'Pelabuhan Makassar / Bitung',
    leadTimeDays: '14–25 Hari',
    coaValidUntil: 'November 2027',
    moisture: '≤ 12%',
    certs: ['ISO 9001', 'Phytosanitary'],
    priceFobPerTon: 7250,
    moq: 3,
    trustScore: 94,
    tier: 'Tier A',
    suppliers: [
      { id: 'ID-0205', code: 'Pemasok Terverifikasi #ID-0205', region: 'Sentra Timur', maxCap: 25, score: 95, pricePerTon: 7250 },
      { id: 'ID-0564', code: 'Pemasok Terverifikasi #ID-0564', region: 'Sentra Selatan', maxCap: 23, score: 92, pricePerTon: 7300 },
    ],
  },
  {
    id: 'vco',
    name: 'Virgin Coconut Oil (VCO)',
    category: 'Produk Kelapa',
    imageUrl: '/src/assets/images/vco_oil_studio_1798614155929.jpg',
    imageAlt: 'Foto studio Virgin Coconut Oil jernih dalam botol kaca laboratorium',
    hsCode: '1513.19',
    grade: 'Cold-Pressed Organic',
    packaging: 'IBC Tank 1.000 L / Drum 200 L',
    loadingPort: 'Pelabuhan Tanjung Priok / Belawan',
    leadTimeDays: '10–21 Hari',
    coaValidUntil: 'Januari 2028',
    moisture: '≤ 0.1%',
    certs: ['Organik', 'Halal', 'HACCP'],
    priceFobPerTon: 3900,
    moq: 4,
    trustScore: 97,
    tier: 'Tier A',
    suppliers: [
      { id: 'ID-0118', code: 'Pemasok Terverifikasi #ID-0118', region: 'Sentra Barat', maxCap: 40, score: 98, pricePerTon: 3900 },
      { id: 'ID-0731', code: 'Pemasok Terverifikasi #ID-0731', region: 'Sentra Utara', maxCap: 45, score: 95, pricePerTon: 3950 },
    ],
  },
  {
    id: 'desiccated-coconut',
    name: 'Desiccated Coconut (High Fat)',
    category: 'Produk Kelapa',
    imageUrl: '/src/assets/images/desiccated_coconut_studio_1798614155580.jpg',
    imageAlt: 'Foto studio serbuk kelapa kering putih Desiccated Coconut High Fat',
    hsCode: '0801.11',
    grade: 'Fine / Medium Grade (65% Fat)',
    packaging: 'Kraft Paper Bag 25 kg (Inner PE)',
    loadingPort: 'Pelabuhan Belawan / Bitung',
    leadTimeDays: '14–28 Hari',
    coaValidUntil: 'Oktober 2027',
    moisture: '≤ 3.0%',
    certs: ['ISO 22000', 'Halal', 'BRC'],
    priceFobPerTon: 2150,
    moq: 10,
    trustScore: 95,
    tier: 'Tier A',
    suppliers: [
      { id: 'ID-0344', code: 'Pemasok Terverifikasi #ID-0344', region: 'Sentra Barat', maxCap: 60, score: 96, pricePerTon: 2150 },
      { id: 'ID-0612', code: 'Pemasok Terverifikasi #ID-0612', region: 'Sentra Utara', maxCap: 50, score: 93, pricePerTon: 2180 },
    ],
  },
  {
    id: 'arang-briket',
    name: 'Arang Briket Kelapa (Cube)',
    category: 'Produk Kelapa',
    imageUrl: '/src/assets/images/coconut_briquette_studio_1798614155649.jpg',
    imageAlt: 'Foto studio kubus arang briket tempurung kelapa tersusun rapi',
    hsCode: '4402.90',
    grade: 'Cube 25mm · Ash < 2.2%',
    packaging: 'Master Carton Box 10 kg (Inner Plastic)',
    loadingPort: 'Pelabuhan Tanjung Emas / Tanjung Perak',
    leadTimeDays: '14–30 Hari',
    coaValidUntil: 'September 2027',
    moisture: '≤ 5.0%',
    certs: ['MSDS', 'RoHS', 'SHT'],
    priceFobPerTon: 1380,
    moq: 15,
    trustScore: 92,
    tier: 'Tier A',
    suppliers: [
      { id: 'ID-0901', code: 'Pemasok Terverifikasi #ID-0901', region: 'Sentra Tengah', maxCap: 70, score: 93, pricePerTon: 1380 },
      { id: 'ID-1120', code: 'Pemasok Terverifikasi #ID-1120', region: 'Sentra Timur', maxCap: 70, score: 91, pricePerTon: 1400 },
    ],
  },
  {
    id: 'lada-hitam',
    name: 'Lada Hitam Standar Ekspor',
    category: 'Hasil Bumi',
    imageUrl: '/src/assets/images/black_pepper_studio_1798614156388.jpg',
    imageAlt: 'Foto studio lada hitam kering ekspor dengan sendok sampel baja',
    hsCode: '0904.11',
    grade: 'ASTA 550–570 g/L',
    packaging: 'Karung PP Woven 50 kg',
    loadingPort: 'Pelabuhan Panjang / Tanjung Priok',
    leadTimeDays: '14–21 Hari',
    coaValidUntil: 'Desember 2027',
    moisture: '≤ 11.5%',
    certs: ['ISO 22000', 'ASTA', 'Halal'],
    priceFobPerTon: 5600,
    moq: 5,
    trustScore: 93,
    tier: 'Tier A',
    suppliers: [
      { id: 'ID-0488', code: 'Pemasok Terverifikasi #ID-0488', region: 'Sentra Selatan', maxCap: 30, score: 94, pricePerTon: 5600 },
      { id: 'ID-0877', code: 'Pemasok Terverifikasi #ID-0877', region: 'Sentra Barat', maxCap: 22, score: 91, pricePerTon: 5650 },
    ],
  },
];

export const KYB_STEPS: KybStep[] = [
  {
    step: 1,
    weightLabel: 'Langkah 1 • 30%',
    cardTitle: 'Digitalisasi Dokumen',
    cardDescription:
      'Validasi otomatis OCR terhadap NIB, NPWP, izin ekspor, serta sertifikat uji laboratorium (COA) aktif.',
    badge: 'Tahap 1 Aktif · Bobot 30%',
    title: 'Rincian Validasi Dokumen & Legalitas',
    description:
      'Sistem memverifikasi keabsahan identitas hukum perusahaan secara real-time dengan pangkalan data regulasi terkait untuk memastikan kepatuhan pajak dan izin ekspor sebelum komoditas dapat ditayangkan.',
    metrics: [
      { label: 'Validasi OCR NIB & NPWP Aktif', value: 100 },
      { label: 'Sertifikat Ekspor & COA Laboratorium', value: 96 },
      { label: 'Riwayat Kepatuhan Pajak', value: 98 },
    ],
    scoreLabel: 'Legalitas',
    scoreValue: 30,
    scoreMax: 30,
  },
  {
    step: 2,
    weightLabel: 'Langkah 2 • 35%',
    cardTitle: 'Audit Fisik & Kapasitas',
    cardDescription:
      'Inspeksi lokasi gudang, kalibrasi sensor timbangan/stok IoT, dan verifikasi kapasitas produksi bulanan.',
    badge: 'Tahap 2 Aktif · Bobot 35%',
    title: 'Rincian Audit Fisik & Sensor Gudang',
    description:
      'Tim auditor independen memverifikasi kapasitas produksi nyata serta memasang/mengkalibrasi integrasi pencatatan stok agar pemasok tidak dapat memanipulasi angka ketersediaan di platform.',
    metrics: [
      { label: 'Akurasi Sensor Stok Gudang (IoT)', value: 95 },
      { label: 'Standar Higienitas & Penyimpanan', value: 92 },
      { label: 'Verifikasi Kapasitas Bulanan', value: 94 },
    ],
    scoreLabel: 'Audit Fisik',
    scoreValue: 33,
    scoreMax: 35,
  },
  {
    step: 3,
    weightLabel: 'Langkah 3 • 35%',
    cardTitle: 'Skor Kepercayaan Dinamis',
    cardDescription:
      'Pembaruan otomatis berdasarkan kecepatan respons, ketepatan waktu kirim, dan ulasan transaksi pembeli global.',
    badge: 'Tahap 3 Aktif · Bobot 35%',
    title: 'Rincian Performa & Skor Kepercayaan Dinamis',
    description:
      'Skor kepercayaan diperbarui otomatis setiap transaksi selesai. Pemasok dengan respons cepat dan pengiriman tepat waktu otomatis mendapat prioritas pada mesin pencocokan RFQ.',
    metrics: [
      { label: 'Ketepatan Waktu Pengiriman (On-Time)', value: 96 },
      { label: 'Kecepatan Respons RFQ (< 4 Jam)', value: 94 },
      { label: 'Kepuasan Kualitas Pembeli Global', value: 97 },
    ],
    scoreLabel: 'Performa',
    scoreValue: 33,
    scoreMax: 35,
  },
];
