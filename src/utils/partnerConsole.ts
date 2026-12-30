import type {
  Commodity,
  CommodityCategory,
  ContractStage,
  LockedAllocation,
  PartnerRole,
} from '../data/commodities';
import { getContractStage } from './buyerConsole';

export type PartnerTab = 'overview' | 'inventory' | 'orders' | 'kyb' | 'profile';

export interface PartnerSummary {
  totalCommodities: number;
  totalWarehouseSlots: number;
  totalStockTon: number;
  lowStockCount: number;
  activeOrders: number;
  awaitingActionCount: number;
  completedOrders: number;
  totalOrderValueUsd: number;
  avgTrustScore: number;
  stageCounts: Record<ContractStage, number>;
}

export interface SupplierInventoryRow {
  commodityId: string;
  commodityName: string;
  category: Exclude<CommodityCategory, 'Semua'>;
  hsCode: string;
  imageUrl: string;
  imageAlt: string;
  moq: number;
  supplierId: string;
  supplierCode: string;
  region: string;
  maxCap: number;
  score: number;
  pricePerTon: number;
}

export type KybDocStatus = 'verified' | 'pending' | 'needs_update';

export interface KybDocumentRecord {
  id: string;
  name: string;
  category: 'Legalitas' | 'Laboratorium' | 'Ekspor';
  status: KybDocStatus;
  updatedAt: string;
  expiryLabel: string;
}

export interface PartnerProfile {
  companyName: string;
  nib: string;
  mainPort: string;
  region: string;
  bankName: string;
  escrowAccountNumber: string;
  accountHolder: string;
}

export const DEFAULT_KYB_DOCUMENTS: KybDocumentRecord[] = [
  {
    id: 'doc-nib',
    name: 'Nomor Induk Berusaha (NIB)',
    category: 'Legalitas',
    status: 'verified',
    updatedAt: '2026-09-12',
    expiryLabel: 'Berlaku Permanen',
  },
  {
    id: 'doc-npwp',
    name: 'NPWP Badan & Surat Keterangan Pajak',
    category: 'Legalitas',
    status: 'verified',
    updatedAt: '2026-10-04',
    expiryLabel: 'Tahun Pajak 2026',
  },
  {
    id: 'doc-coa',
    name: 'Certificate of Analysis (COA) Lab Independen',
    category: 'Laboratorium',
    status: 'verified',
    updatedAt: '2026-11-18',
    expiryLabel: 'Berlaku s/d Des 2027',
  },
  {
    id: 'doc-halal',
    name: 'Sertifikat Halal & HACCP',
    category: 'Laboratorium',
    status: 'pending',
    updatedAt: '2026-12-10',
    expiryLabel: 'Menunggu Verifikasi Auditor',
  },
  {
    id: 'doc-phyto',
    name: 'Phytosanitary Certificate Ekspor',
    category: 'Ekspor',
    status: 'needs_update',
    updatedAt: '2026-06-22',
    expiryLabel: 'Perlu Pembaruan Batch Baru',
  },
];

export const DEFAULT_PARTNER_PROFILE: PartnerProfile = {
  companyName: 'PT Rempah Nusantara Sejahtera',
  nib: '9120408831742',
  mainPort: 'Pelabuhan Bitung / Tanjung Perak',
  region: 'Sentra Timur',
  bankName: 'Bank Mandiri (Escrow Ekspor)',
  escrowAccountNumber: '124-00-0987654-3',
  accountHolder: 'PT Rempah Nusantara Sejahtera',
};

export const LOW_STOCK_THRESHOLD_TON = 15;

export function getRoleDisplayLabel(role: PartnerRole): string {
  if (role === 'Auditor / Regulator') return 'Auditor & Regulator';
  return 'Pemasok Nasional';
}

export function flattenSupplierInventory(commodities: Commodity[]): SupplierInventoryRow[] {
  return commodities.flatMap((commodity) =>
    commodity.suppliers.map((sup) => ({
      commodityId: commodity.id,
      commodityName: commodity.name,
      category: commodity.category,
      hsCode: commodity.hsCode,
      imageUrl: commodity.imageUrl,
      imageAlt: commodity.imageAlt,
      moq: commodity.moq,
      supplierId: sup.id,
      supplierCode: sup.code,
      region: sup.region,
      maxCap: sup.maxCap,
      score: sup.score,
      pricePerTon: sup.pricePerTon,
    })),
  );
}

export function filterSupplierInventory(
  rows: SupplierInventoryRow[],
  category: CommodityCategory,
  searchQuery: string,
): SupplierInventoryRow[] {
  const q = searchQuery.trim().toLowerCase();
  return rows.filter((row) => {
    const matchCategory = category === 'Semua' || row.category === category;
    if (!matchCategory) return false;
    if (!q) return true;
    return (
      row.commodityName.toLowerCase().includes(q) ||
      row.hsCode.toLowerCase().includes(q) ||
      row.supplierId.toLowerCase().includes(q) ||
      row.region.toLowerCase().includes(q)
    );
  });
}

export function computePartnerSummary(
  commodities: Commodity[],
  contracts: LockedAllocation[],
): PartnerSummary {
  const rows = flattenSupplierInventory(commodities);
  const totalStockTon = rows.reduce((sum, r) => sum + r.maxCap, 0);
  const lowStockCount = rows.filter((r) => r.maxCap <= LOW_STOCK_THRESHOLD_TON).length;
  const avgTrustScore =
    rows.length > 0
      ? Math.round((rows.reduce((sum, r) => sum + r.score, 0) / rows.length) * 10) / 10
      : 0;

  const stageCounts: Record<ContractStage, number> = {
    draft: 0,
    escrow: 0,
    inspection: 0,
    shipping: 0,
    completed: 0,
  };

  let totalOrderValueUsd = 0;
  let activeOrders = 0;
  let awaitingActionCount = 0;

  for (const contract of contracts) {
    const stage = getContractStage(contract);
    stageCounts[stage] += 1;
    totalOrderValueUsd += contract.totalUsd;
    if (stage !== 'completed') {
      activeOrders += 1;
    }
    if (stage === 'escrow' || stage === 'inspection') {
      awaitingActionCount += 1;
    }
  }

  return {
    totalCommodities: commodities.length,
    totalWarehouseSlots: rows.length,
    totalStockTon,
    lowStockCount,
    activeOrders,
    awaitingActionCount,
    completedOrders: stageCounts.completed,
    totalOrderValueUsd,
    avgTrustScore,
    stageCounts,
  };
}

export function updateSupplierSlot(
  commodities: Commodity[],
  commodityId: string,
  supplierId: string,
  updates: { maxCap: number; pricePerTon: number },
): { commodities: Commodity[]; error: string | null } {
  if (!Number.isFinite(updates.maxCap) || updates.maxCap < 0 || updates.maxCap > 5000) {
    return { commodities, error: 'Stok gudang harus antara 0 hingga 5.000 Ton.' };
  }
  if (!Number.isFinite(updates.pricePerTon) || updates.pricePerTon <= 0 || updates.pricePerTon > 250000) {
    return { commodities, error: 'Harga FOB harus lebih besar dari $0/Ton.' };
  }

  const cleanCap = Math.round(updates.maxCap);
  const cleanPrice = Math.round(updates.pricePerTon);

  let found = false;
  const next = commodities.map((commodity) => {
    if (commodity.id !== commodityId) return commodity;
    const suppliers = commodity.suppliers.map((sup) => {
      if (sup.id !== supplierId) return sup;
      found = true;
      return { ...sup, maxCap: cleanCap, pricePerTon: cleanPrice };
    });
    const lowestPrice =
      suppliers.length > 0
        ? Math.min(...suppliers.map((s) => s.pricePerTon))
        : commodity.priceFobPerTon;
    return { ...commodity, suppliers, priceFobPerTon: lowestPrice };
  });

  if (!found) {
    return { commodities, error: 'Slot gudang pemasok tidak ditemukan.' };
  }

  return { commodities: next, error: null };
}

export function addSupplierSlot(
  commodities: Commodity[],
  commodityId: string,
  slot: { region: string; maxCap: number; pricePerTon: number; score?: number },
): { commodities: Commodity[]; createdSupplierId: string | null; error: string | null } {
  const region = slot.region.trim();
  if (region.length < 3) {
    return { commodities, createdSupplierId: null, error: 'Pilih atau masukkan wilayah sentra yang valid.' };
  }
  if (!Number.isFinite(slot.maxCap) || slot.maxCap <= 0 || slot.maxCap > 5000) {
    return { commodities, createdSupplierId: null, error: 'Kapasitas stok baru harus antara 1 hingga 5.000 Ton.' };
  }
  if (!Number.isFinite(slot.pricePerTon) || slot.pricePerTon <= 0 || slot.pricePerTon > 250000) {
    return { commodities, createdSupplierId: null, error: 'Harga FOB harus lebih besar dari $0/Ton.' };
  }

  const target = commodities.find((c) => c.id === commodityId);
  if (!target) {
    return { commodities, createdSupplierId: null, error: 'Komoditas tujuan tidak ditemukan.' };
  }

  const existingIds = new Set(flattenSupplierInventory(commodities).map((r) => r.supplierId));
  let numeric = 1200 + existingIds.size * 7;
  let newId = `ID-${numeric}`;
  while (existingIds.has(newId)) {
    numeric += 1;
    newId = `ID-${numeric}`;
  }

  const newSupplier = {
    id: newId,
    code: `Pemasok Terverifikasi #${newId}`,
    region,
    maxCap: Math.round(slot.maxCap),
    pricePerTon: Math.round(slot.pricePerTon),
    score: slot.score ?? 92,
  };

  const next = commodities.map((commodity) => {
    if (commodity.id !== commodityId) return commodity;
    const suppliers = [...commodity.suppliers, newSupplier];
    const lowestPrice = Math.min(...suppliers.map((s) => s.pricePerTon));
    return { ...commodity, suppliers, priceFobPerTon: lowestPrice };
  });

  return { commodities: next, createdSupplierId: newId, error: null };
}

export function validatePartnerProfile(profile: PartnerProfile): string | null {
  if (profile.companyName.trim().length < 3) return 'Nama perusahaan minimal 3 karakter.';
  if (profile.nib.trim().length < 8) return 'Nomor NIB minimal 8 digit.';
  if (profile.mainPort.trim().length < 3) return 'Pelabuhan muat utama wajib diisi.';
  if (profile.bankName.trim().length < 3) return 'Nama bank escrow wajib diisi.';
  if (profile.escrowAccountNumber.trim().length < 6) return 'Nomor rekening escrow tidak valid.';
  return null;
}

export function buildAllocationManifestText(contract: LockedAllocation): string {
  const lines = [
    'NUSANTARATRADE B2B — MANIFEST ALOKASI & PENGEMASAN PEMASOK',
    '==========================================================',
    `Nomor Kontrak : ${contract.contractCode}`,
    `Komoditas     : ${contract.commodityName}`,
    `Tujuan        : ${contract.port}`,
    `Target Kirim  : ${contract.timeline}`,
    `Volume Total  : ${contract.allocatedVolume} Ton`,
    `Rata-rata FOB : $${contract.weightedAvgFobPerTon.toLocaleString('en-US')} / Ton`,
    `Total Nilai   : $${contract.totalUsd.toLocaleString('en-US')}`,
    '',
    'RINCIAN ALOKASI GUDANG:',
    ...contract.allocations.map(
      (line, idx) =>
        `${idx + 1}. #${line.id} (${line.region}) — ${line.allocated} Ton @ $${line.pricePerTon.toLocaleString('en-US')}/Ton = $${line.subtotalUsd.toLocaleString('en-US')}`,
    ),
    '',
    'Catatan: Dokumen ini adalah ringkasan simulasi operasional untuk Console Mitra.',
  ];
  return lines.join('\n');
}
