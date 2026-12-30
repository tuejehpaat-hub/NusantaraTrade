import type {
  Commodity,
  CommodityCategory,
  Supplier,
} from '../data/commodities';

export type MatchingPriority = 'score' | 'price';
export type SearchMode = 'products' | 'suppliers';
export type SortOption =
  | 'recommended'
  | 'price-asc'
  | 'price-desc'
  | 'stock-desc'
  | 'score-desc';

export interface AllocationLine extends Supplier {
  allocated: number;
  subtotalUsd: number;
}

export interface RfqMatchResult {
  commodityId: string;
  commodityName: string;
  requestedVolume: number;
  allocatedVolume: number;
  remainingVolume: number;
  isSplitOrder: boolean;
  timeline: string;
  port: string;
  priority: MatchingPriority;
  allocations: AllocationLine[];
  totalUsd: number;
  weightedAvgFobPerTon: number;
  moqWarning: string | null;
}

export function getCommodityAvailableStock(commodity: Commodity): number {
  return commodity.suppliers.reduce((sum, supplier) => sum + Math.max(0, supplier.maxCap), 0);
}

export function filterCommodities(
  commodities: Commodity[],
  category: CommodityCategory,
  searchQuery: string,
  searchMode: SearchMode = 'products',
): Commodity[] {
  const query = searchQuery.toLowerCase().trim();
  return commodities.filter((item) => {
    const matchCategory = category === 'Semua' || item.category === category;
    if (!matchCategory) return false;
    if (!query) return true;

    if (searchMode === 'suppliers') {
      return (
        item.loadingPort.toLowerCase().includes(query) ||
        item.suppliers.some(
          (sup) =>
            sup.code.toLowerCase().includes(query) ||
            sup.id.toLowerCase().includes(query) ||
            sup.region.toLowerCase().includes(query),
        )
      );
    }

    return (
      item.name.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query) ||
      item.hsCode.toLowerCase().includes(query) ||
      item.grade.toLowerCase().includes(query) ||
      item.certs.some((cert) => cert.toLowerCase().includes(query))
    );
  });
}

export function sortCommodities(commodities: Commodity[], sortBy: SortOption): Commodity[] {
  const list = [...commodities];
  switch (sortBy) {
    case 'price-asc':
      return list.sort((a, b) => a.priceFobPerTon - b.priceFobPerTon);
    case 'price-desc':
      return list.sort((a, b) => b.priceFobPerTon - a.priceFobPerTon);
    case 'stock-desc':
      return list.sort((a, b) => getCommodityAvailableStock(b) - getCommodityAvailableStock(a));
    case 'score-desc':
      return list.sort((a, b) => b.trustScore - a.trustScore);
    case 'recommended':
    default:
      return list;
  }
}

export function matchRfq(
  commodity: Commodity,
  requestedVolume: number,
  priority: MatchingPriority,
  timeline: string,
  port: string,
): { result: RfqMatchResult | null; error: string | null } {
  if (!Number.isFinite(requestedVolume) || requestedVolume <= 0) {
    return {
      result: null,
      error: 'Masukkan volume permintaan yang valid (minimal 1 ton).',
    };
  }

  const normalizedVolume = Math.floor(requestedVolume);
  const moqWarning =
    normalizedVolume < commodity.moq
      ? `Volume ${normalizedVolume} Ton berada di bawah MOQ standar komoditas ini (${commodity.moq} Ton).`
      : null;

  const sortedSuppliers = [...commodity.suppliers]
    .filter((s) => s.maxCap > 0)
    .sort((a, b) => {
      if (priority === 'price') {
        if (a.pricePerTon !== b.pricePerTon) return a.pricePerTon - b.pricePerTon;
        return b.score - a.score;
      }
      if (b.score !== a.score) return b.score - a.score;
      return a.pricePerTon - b.pricePerTon;
    });

  let remaining = normalizedVolume;
  const allocations: AllocationLine[] = [];

  for (const supplier of sortedSuppliers) {
    if (remaining <= 0) break;
    const allocated = Math.min(remaining, supplier.maxCap);
    allocations.push({
      ...supplier,
      allocated,
      subtotalUsd: allocated * supplier.pricePerTon,
    });
    remaining -= allocated;
  }

  const allocatedVolume = allocations.reduce((sum, line) => sum + line.allocated, 0);
  const totalUsd = allocations.reduce((sum, line) => sum + line.subtotalUsd, 0);
  const weightedAvgFobPerTon =
    allocatedVolume > 0 ? Math.round(totalUsd / allocatedVolume) : 0;

  return {
    error: null,
    result: {
      commodityId: commodity.id,
      commodityName: commodity.name,
      requestedVolume: normalizedVolume,
      allocatedVolume,
      remainingVolume: Math.max(0, normalizedVolume - allocatedVolume),
      isSplitOrder: allocations.length > 1,
      timeline,
      port: port.trim() || 'Pelabuhan Internasional',
      priority,
      allocations,
      totalUsd,
      weightedAvgFobPerTon,
      moqWarning,
    },
  };
}

export function applyAllocationToCommodities(
  commodities: Commodity[],
  commodityId: string,
  allocations: AllocationLine[],
): Commodity[] {
  const allocatedBySupplier = new Map(allocations.map((a) => [a.id, a.allocated]));

  return commodities.map((commodity) => {
    if (commodity.id !== commodityId) return commodity;
    return {
      ...commodity,
      suppliers: commodity.suppliers.map((supplier) => {
        const deducted = allocatedBySupplier.get(supplier.id) ?? 0;
        return {
          ...supplier,
          maxCap: Math.max(0, supplier.maxCap - deducted),
        };
      }),
    };
  });
}

export function computeContractCode(existingCount: number): string {
  const sequence = String(existingCount + 1).padStart(3, '0');
  return `NT-2026-${sequence}`;
}

export function formatUsd(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}
