import { useState } from 'react';
import {
  ArrowUpDown,
  ChevronDown,
  FileText,
  Package,
  PackageX,
  X,
} from 'lucide-react';
import {
  CATEGORIES,
  type Commodity,
  type CommodityCategory,
} from '../data/commodities';
import {
  formatUsd,
  getCommodityAvailableStock,
  type SearchMode,
  type SortOption,
} from '../utils/matching';

interface CatalogSectionProps {
  commodities: Commodity[];
  totalCount: number;
  activeCategory: CommodityCategory;
  searchQuery: string;
  searchMode: SearchMode;
  sortBy: SortOption;
  onCategoryChange: (category: CommodityCategory) => void;
  onSortChange: (sort: SortOption) => void;
  onViewDetail: (commodity: Commodity) => void;
  onQuickRfq: (commodityId: string) => void;
  onResetFilters: () => void;
}

function CommodityImage({ commodity }: { commodity: Commodity }) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="flex aspect-[4/3] w-full flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 px-4 text-center text-slate-500">
        <Package className="mb-2 h-8 w-8 text-slate-400" aria-hidden="true" />
        <span className="text-xs font-medium text-slate-600">{commodity.name}</span>
      </div>
    );
  }

  return (
    <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
      <img
        src={commodity.imageUrl}
        alt={commodity.imageAlt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
      />
    </div>
  );
}

export function CatalogSection({
  commodities,
  totalCount,
  activeCategory,
  searchQuery,
  searchMode,
  sortBy,
  onCategoryChange,
  onSortChange,
  onViewDetail,
  onQuickRfq,
  onResetFilters,
}: CatalogSectionProps) {
  const hasActiveFilter = activeCategory !== 'Semua' || searchQuery.trim().length > 0;

  return (
    <section
      id="katalog"
      className="mx-auto max-w-7xl scroll-mt-20 px-4 py-14 sm:px-6 md:py-16 lg:px-8"
    >
      {/* Header Row */}
      <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold text-indo-red">Katalog Agregat Nasional</p>
          <h2 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Komoditas Ekspor Terverifikasi
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 tabular-nums">
            Menampilkan <strong className="text-slate-900">{commodities.length}</strong> dari{' '}
            {totalCount} komoditas dengan stok gudang tersinkronisasi real-time.
          </p>
        </div>

        {/* Sort Select */}
        <div className="flex items-center gap-2.5 self-start md:self-auto">
          <label
            htmlFor="catalog-sort"
            className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-semibold text-slate-600"
          >
            <ArrowUpDown className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            <span>Urutkan</span>
          </label>
          <div className="relative">
            <select
              id="catalog-sort"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              className="min-h-[40px] appearance-none rounded-lg border border-slate-300 bg-white py-2 pl-3.5 pr-9 text-xs font-semibold text-slate-800 transition-colors focus:border-indo-red focus:outline-none focus:ring-2 focus:ring-indo-red/20"
            >
              <option value="recommended">Rekomendasi</option>
              <option value="price-asc">Harga FOB Terendah</option>
              <option value="price-desc">Harga FOB Tertinggi</option>
              <option value="stock-desc">Stok Terbanyak</option>
              <option value="score-desc">Trust Score Tertinggi</option>
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      {/* Category Tabs + Active Query Status */}
      <div className="mb-7 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
        <div
          role="group"
          aria-label="Filter kategori komoditas"
          className="flex flex-wrap items-center gap-2"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => onCategoryChange(category)}
                className={`min-h-[38px] cursor-pointer whitespace-nowrap rounded-lg px-4 py-1.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indo-red/40 ${
                  isActive
                    ? 'bg-indo-red text-white'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-indo-red/50 hover:text-indo-red'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {hasActiveFilter && (
          <div className="flex items-center gap-3 text-xs text-slate-600">
            {searchQuery.trim() && (
              <span>
                Filter {searchMode === 'suppliers' ? 'pemasok' : 'produk'}:{' '}
                <strong className="text-slate-900">“{searchQuery.trim()}”</strong>
              </span>
            )}
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex cursor-pointer items-center gap-1 font-semibold text-indo-red transition-colors hover:text-indo-red-dark"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset Filter</span>
            </button>
          </div>
        )}
      </div>

      {/* Product Grid */}
      {commodities.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center">
          <PackageX className="mx-auto mb-3 h-10 w-10 text-slate-300" aria-hidden="true" />
          <h3 className="text-base font-bold text-slate-900">Komoditas tidak ditemukan</h3>
          <p className="mt-1 text-sm text-slate-500">
            Coba ubah kata kunci pencarian, mode pencarian, atau kategori yang dipilih.
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-5 inline-flex min-h-[40px] cursor-pointer items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:border-indo-red hover:text-indo-red"
          >
            Reset Filter
          </button>
        </div>
      ) : (
        <div
          data-testid="catalog-grid"
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {commodities.map((item) => {
            const availableStock = getCommodityAvailableStock(item);
            const activeSupplierCount = item.suppliers.filter((s) => s.maxCap > 0).length;
            const isOutOfStock = availableStock === 0;

            return (
              <article
                key={item.id}
                data-testid={`commodity-card-${item.id}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-indo-red/40 hover:shadow-lg hover:shadow-slate-200/60"
              >
                {/* Product Photography */}
                <button
                  type="button"
                  onClick={() => onViewDetail(item)}
                  aria-label={`Lihat detail ${item.name}`}
                  className="block w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indo-red/50"
                >
                  <CommodityImage commodity={item} />
                </button>

                {/* Alibaba-Style Commercial Content */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                      <span className="truncate">
                        {item.category} · HS {item.hsCode}
                      </span>
                      <span className="shrink-0 font-semibold text-emerald-700 tabular-nums">
                        {item.tier} · {item.trustScore}
                      </span>
                    </div>

                    <h3 className="mt-1.5 font-display text-base font-bold leading-snug text-slate-900">
                      <button
                        type="button"
                        onClick={() => onViewDetail(item)}
                        className="cursor-pointer text-left transition-colors hover:text-indo-red focus-visible:outline-none focus-visible:underline"
                      >
                        {item.name}
                      </button>
                    </h3>

                    {/* Prominent FOB Pricing */}
                    <div className="mt-3 flex items-baseline gap-1.5">
                      <span className="font-mono text-xl font-semibold tracking-tight text-slate-900 tabular-nums">
                        {formatUsd(item.priceFobPerTon)}
                      </span>
                      <span className="text-xs text-slate-500">/ Ton FOB</span>
                    </div>

                    <p
                      className={`mt-1.5 text-xs tabular-nums ${
                        isOutOfStock ? 'font-semibold text-rose-700' : 'text-slate-600'
                      }`}
                    >
                      MOQ {item.moq} Ton ·{' '}
                      <strong className={isOutOfStock ? 'text-rose-700' : 'text-slate-900'}>
                        Stok {availableStock} Ton
                      </strong>{' '}
                      · {activeSupplierCount} gudang aktif
                    </p>

                    <p className="mt-2 truncate text-xs text-slate-500">
                      {item.certs.join(' · ')} · Air {item.moisture}
                    </p>
                  </div>

                  {/* Dual Aligned Actions */}
                  <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-4">
                    <button
                      type="button"
                      onClick={() => onViewDetail(item)}
                      className="inline-flex min-h-[40px] cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-indo-red hover:text-indo-red focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indo-red/40"
                    >
                      <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Detail &amp; COA</span>
                    </button>
                    <button
                      type="button"
                      disabled={isOutOfStock}
                      onClick={() => onQuickRfq(item.id)}
                      className={`inline-flex min-h-[40px] items-center justify-center whitespace-nowrap rounded-lg px-3 py-2 text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indo-red/40 ${
                        isOutOfStock
                          ? 'cursor-not-allowed bg-slate-100 text-slate-400'
                          : 'cursor-pointer bg-slate-900 text-white hover:bg-indo-red'
                      }`}
                    >
                      {isOutOfStock ? 'Stok Habis' : 'Minta RFQ'}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
