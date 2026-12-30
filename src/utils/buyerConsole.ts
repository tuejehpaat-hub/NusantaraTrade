import type { ContractStage, LockedAllocation } from '../data/commodities';
import { formatUsd } from './matching';

export interface StageDefinition {
  key: ContractStage;
  label: string;
  shortLabel: string;
  description: string;
  nextActionLabel: string | null;
}

export const CONTRACT_STAGES: StageDefinition[] = [
  {
    key: 'draft',
    label: 'Draf Kontrak',
    shortLabel: 'Draf',
    description: 'Alokasi stok gudang telah dikunci. Menunggu deposit Escrow dari pembeli.',
    nextActionLabel: 'Setor Escrow (Simulasi)',
  },
  {
    key: 'escrow',
    label: 'Deposit Escrow',
    shortLabel: 'Escrow',
    description: 'Dana terlindungi di rekening bersama. Pemasok menyiapkan lot & sampel QC.',
    nextActionLabel: 'Konfirmasi Inspeksi & QC',
  },
  {
    key: 'inspection',
    label: 'Inspeksi & QC',
    shortLabel: 'Inspeksi',
    description: 'Pemeriksaan mutu laboratorium & penerbitan dokumen ekspor (PEB/COO).',
    nextActionLabel: 'Konfirmasi Pengapalan',
  },
  {
    key: 'shipping',
    label: 'Pengiriman & B/L',
    shortLabel: 'Kirim',
    description: 'Kontainer sedang dalam perjalanan menuju pelabuhan tujuan.',
    nextActionLabel: 'Konfirmasi Terima Barang',
  },
  {
    key: 'completed',
    label: 'Selesai',
    shortLabel: 'Selesai',
    description: 'Barang diterima sesuai spesifikasi dan dana diteruskan ke pemasok.',
    nextActionLabel: null,
  },
];

export function getContractStage(contract: LockedAllocation): ContractStage {
  return contract.stage ?? 'draft';
}

export function getStageDefinition(stage: ContractStage): StageDefinition {
  return CONTRACT_STAGES.find((s) => s.key === stage) ?? CONTRACT_STAGES[0];
}

export function getStageIndex(stage: ContractStage): number {
  const idx = CONTRACT_STAGES.findIndex((s) => s.key === stage);
  return idx >= 0 ? idx : 0;
}

export function getNextContractStage(stage: ContractStage): ContractStage | null {
  const idx = getStageIndex(stage);
  if (idx >= CONTRACT_STAGES.length - 1) return null;
  return CONTRACT_STAGES[idx + 1].key;
}

export function getContractProgressPercent(stage: ContractStage): number {
  return (getStageIndex(stage) + 1) * 20;
}

export interface BuyerSummary {
  totalContracts: number;
  activeContracts: number;
  completedContracts: number;
  awaitingEscrowCount: number;
  totalVolumeTon: number;
  totalCommitmentUsd: number;
  escrowProtectedUsd: number;
  stageCounts: Record<ContractStage, number>;
}

export function computeBuyerSummary(contracts: LockedAllocation[]): BuyerSummary {
  const stageCounts: Record<ContractStage, number> = {
    draft: 0,
    escrow: 0,
    inspection: 0,
    shipping: 0,
    completed: 0,
  };

  let totalVolumeTon = 0;
  let totalCommitmentUsd = 0;
  let escrowProtectedUsd = 0;

  for (const contract of contracts) {
    const stage = getContractStage(contract);
    stageCounts[stage] += 1;
    totalVolumeTon += contract.allocatedVolume;
    totalCommitmentUsd += contract.totalUsd;
    if (stage === 'escrow' || stage === 'inspection' || stage === 'shipping') {
      escrowProtectedUsd += contract.totalUsd;
    }
  }

  const completedContracts = stageCounts.completed;
  const activeContracts = contracts.length - completedContracts;

  return {
    totalContracts: contracts.length,
    activeContracts,
    completedContracts,
    awaitingEscrowCount: stageCounts.draft,
    totalVolumeTon,
    totalCommitmentUsd,
    escrowProtectedUsd,
    stageCounts,
  };
}

export function filterBuyerContracts(
  contracts: LockedAllocation[],
  stageFilter: 'all' | ContractStage,
  searchQuery: string,
): LockedAllocation[] {
  const query = searchQuery.trim().toLowerCase();
  return contracts.filter((contract) => {
    const stage = getContractStage(contract);
    if (stageFilter !== 'all' && stage !== stageFilter) return false;
    if (!query) return true;

    return (
      contract.contractCode.toLowerCase().includes(query) ||
      contract.commodityName.toLowerCase().includes(query) ||
      contract.port.toLowerCase().includes(query) ||
      contract.allocations.some(
        (line) =>
          line.code.toLowerCase().includes(query) ||
          line.id.toLowerCase().includes(query) ||
          line.region.toLowerCase().includes(query),
      )
    );
  });
}

export type DocumentStatus = 'Tersedia' | 'Dalam Proses' | 'Menunggu Tahap';

export interface ExportDocument {
  id: string;
  contractId: string;
  contractCode: string;
  commodityName: string;
  docType: string;
  issuer: string;
  status: DocumentStatus;
  stageLabel: string;
  referenceCode: string;
}

export function deriveContractDocuments(contract: LockedAllocation): ExportDocument[] {
  const stage = getContractStage(contract);
  const idx = getStageIndex(stage);

  const specs: Array<{
    key: string;
    docType: string;
    issuer: string;
    availableAtIndex: number;
    processingAtIndex: number;
  }> = [
    {
      key: 'PI',
      docType: 'Proforma Invoice (PI)',
      issuer: 'NusantaraTrade B2B',
      availableAtIndex: 0,
      processingAtIndex: 0,
    },
    {
      key: 'COA',
      docType: 'Certificate of Analysis (COA)',
      issuer: 'Laboratorium Terakreditasi',
      availableAtIndex: 0,
      processingAtIndex: 0,
    },
    {
      key: 'ESC',
      docType: 'Bukti Kunci Escrow',
      issuer: 'Bank Rekening Bersama',
      availableAtIndex: 1,
      processingAtIndex: 0,
    },
    {
      key: 'PEB',
      docType: 'Pemberitahuan Ekspor Barang (PEB)',
      issuer: 'Bea Cukai RI',
      availableAtIndex: 2,
      processingAtIndex: 1,
    },
    {
      key: 'COO',
      docType: 'Certificate of Origin (SKA/COO)',
      issuer: 'Kementerian Perdagangan',
      availableAtIndex: 2,
      processingAtIndex: 1,
    },
    {
      key: 'BL',
      docType: 'Bill of Lading (B/L)',
      issuer: 'Perusahaan Pelayaran',
      availableAtIndex: 3,
      processingAtIndex: 2,
    },
  ];

  return specs.map((spec) => {
    let status: DocumentStatus = 'Menunggu Tahap';
    if (idx >= spec.availableAtIndex) {
      status = 'Tersedia';
    } else if (idx === spec.processingAtIndex) {
      status = 'Dalam Proses';
    }

    return {
      id: `${contract.id}-${spec.key}`,
      contractId: contract.id,
      contractCode: contract.contractCode,
      commodityName: contract.commodityName,
      docType: spec.docType,
      issuer: spec.issuer,
      status,
      stageLabel: getStageDefinition(CONTRACT_STAGES[spec.availableAtIndex].key).shortLabel,
      referenceCode: `${spec.key}-${contract.contractCode}`,
    };
  });
}

export function createSampleBuyerContracts(): LockedAllocation[] {
  const now = Date.now();
  return [
    {
      id: `NT-DEMO-101-${now}`,
      contractCode: 'NT-DEMO-101',
      commodityId: 'vco',
      commodityName: 'Virgin Coconut Oil (VCO)',
      requestedVolume: 20,
      allocatedVolume: 20,
      remainingVolume: 0,
      weightedAvgFobPerTon: 3900,
      totalUsd: 78000,
      timeline: '30 Hari',
      port: 'Hamburg',
      isSplitOrder: false,
      allocations: [
        {
          id: 'ID-0118',
          code: 'Pemasok Terverifikasi #ID-0118',
          region: 'Sentra Barat',
          maxCap: 40,
          score: 98,
          pricePerTon: 3900,
          allocated: 20,
          subtotalUsd: 78000,
        },
      ],
      createdAt: new Date(now - 6 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(now - 1 * 24 * 60 * 60 * 1000).toISOString(),
      stage: 'shipping',
      isSample: true,
    },
    {
      id: `NT-DEMO-102-${now}`,
      contractCode: 'NT-DEMO-102',
      commodityId: 'cengkeh-lalpari',
      commodityName: 'Cengkeh Lalpari Kering',
      requestedVolume: 30,
      allocatedVolume: 30,
      remainingVolume: 0,
      weightedAvgFobPerTon: 7258,
      totalUsd: 217750,
      timeline: '30 Hari',
      port: 'Rotterdam',
      isSplitOrder: true,
      allocations: [
        {
          id: 'ID-0205',
          code: 'Pemasok Terverifikasi #ID-0205',
          region: 'Sentra Timur',
          maxCap: 25,
          score: 95,
          pricePerTon: 7250,
          allocated: 25,
          subtotalUsd: 181250,
        },
        {
          id: 'ID-0564',
          code: 'Pemasok Terverifikasi #ID-0564',
          region: 'Sentra Selatan',
          maxCap: 23,
          score: 92,
          pricePerTon: 7300,
          allocated: 5,
          subtotalUsd: 36500,
        },
      ],
      createdAt: new Date(now - 2 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(now - 10 * 60 * 60 * 1000).toISOString(),
      stage: 'escrow',
      isSample: true,
    },
  ];
}

export function formatShortDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }).format(new Date(iso));
  } catch {
    return '-';
  }
}

export function buildContractSummaryText(contract: LockedAllocation): string {
  const stage = getStageDefinition(getContractStage(contract));
  const supplierLines = contract.allocations
    .map(
      (line, index) =>
        `  ${index + 1}. ${line.code} (${line.region}) | ${line.allocated} Ton x ${formatUsd(line.pricePerTon)} = ${formatUsd(line.subtotalUsd)}`,
    )
    .join('\n');

  return [
    'NUSANTARATRADE B2B — RINGKASAN KONTRAK & PROFORMA INVOICE (SIMULASI)',
    '====================================================================',
    `Nomor Kontrak : ${contract.contractCode}`,
    `Tanggal Dibuat: ${formatShortDate(contract.createdAt)}`,
    `Status Tahap  : ${stage.label}`,
    `Komoditas     : ${contract.commodityName}`,
    `Volume Alokasi: ${contract.allocatedVolume} Ton (Permintaan: ${contract.requestedVolume} Ton)`,
    `Skema Suplai  : ${contract.isSplitOrder ? `Split-Order (${contract.allocations.length} pemasok)` : 'Pemasok Tunggal'}`,
    `Pelabuhan     : ${contract.port}`,
    `Target Kirim  : ${contract.timeline}`,
    `Rata-rata FOB : ${formatUsd(contract.weightedAvgFobPerTon)} / Ton`,
    `Estimasi Total: ${formatUsd(contract.totalUsd)}`,
    '',
    'Rincian Pemasok Terverifikasi:',
    supplierLines,
    '',
    'Catatan: Dokumen ini adalah ringkasan simulasi lokal pada perangkat Anda.',
  ].join('\n');
}
