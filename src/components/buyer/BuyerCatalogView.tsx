import { useMemo, useState } from 'react';
import { Heart, Package, Search } from 'lucide-react';
import {
  CATEGORIES,
  type Commodity,
  type CommodityCategory,
} from '../../data/commodities';
import {
  filterCommodities,
  formatUsd,
  getCommodityAvailableStock,
  sortCommodities,
  type SortOption,
} from '../../utils/matching';

interface BuyerCatalogViewProps {
  commodities: Commodity[];
  favoriteIds: string[];
  onToggleFavorite: (commodityId: string) => void;
  onViewDetail: (commodity: Commodity) => void;
  onStartRfq: (commodityId: string) => void;
}

export function BuyerCatalogView({
  commodities,
  favoriteIds,
  onToggleFavorite,
  onViewDetail,
  onStartRfq,
}: BuyerCatalogViewProps) {
  const [category, setCategory] = useState<CommodityCategory>('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('recommended');
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const displayed = useMemo(() => {
    const filtered = filterCommodities(commodities, category, searchQuery, 'products');
    return sortCommodities(filtered, sortBy);
  }, [commodities, category, searchQuery, sortBy]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-2xl font-extrabold tracking-tight text-slate-900">
            Katalog &amp; Beli Cepat
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Simpan komoditas favorit Anda atau langsung ajukan RFQ dengan stok terverifikasi.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-500 tabular-nums">
          <span>Menampilkan {displayed.length} komoditas</span>
        </div>
      </div>

      {/* Filter & Pencarian */}
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1 lg:max-w-sm">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <label htmlFor="buyer-catalog-search" className="sr-only">
            Cari komoditas, kode HS, atau sertifikasi
          </label>
          <input
            id="buyer-catalog-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari komoditas, HS Code, sertifikat..."
            className="min-h-[40px] w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indo-red focus:outline-none focus:ring-2 focus:ring-indo-red/20"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={category === cat}
                onClick={() => setCategory(cat)}
                className={`min-h-[34px] cursor-pointer whitespace-nowrap rounded-md px-3 text-xs font-semibold transition-colors ${
                  category === cat
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <label htmlFor="buyer-catalog-sort" className="sr-only">
            Urutkan katalog
          </label>
          <select
            id="buyer-catalog-sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="min-h-[40px] rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 focus:border-indo-red focus:outline-none focus:ring-2 focus:ring-indo-red/20"
          >
            <option value="recommended">Rekomendasi</option>
            <option value="price-asc">FOB Terendah</option>
            <option value="price-desc">FOB Tertinggi</option>
            <option value="stock-desc">Stok Terbesar</option>
            <option value="score-desc">Skor KYB Tertinggi</option>
          </select>
        </div>
      </div>

      {/* Grid Produk */}
      {displayed.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
          <Package className="mx-auto h-8 w-8 text-slate-400" aria-hidden="true" />
          <h2 className="mt-3 font-display text-base font-bold text-slate-900">
            Komoditas tidak ditemukan
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Ubah kata kunci pencarian atau reset filter kategori.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory('Semua');
              setSearchQuery('');
              setSortBy('recommended');
            }}
            className="mt-4 min-h-[38px] cursor-pointer rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:border-indo-red hover:text-indo-red"
          >
            Reset Filter
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {displayed.map((item) => {
            const stock = getCommodityAvailableStock(item);
            const isFavorite = favoriteIds.includes(item.id);
            const hasBrokenImg = brokenImages[item.id];

            return (
              <article
                key={item.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-colors hover:border-slate-300"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                  {hasBrokenImg ? (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 text-slate-500">
                      <Package className="h-8 w-8" aria-hidden="true" />
                      <span className="mt-2 text-xs font-medium">{item.name}</span>
                    </div>
                  ) : (
                    <img
                      src={item.imageUrl}
                      alt={item.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setBrokenImages((prev) => ({ ...prev, [item.id]: true }))
                      }
                      className="h-full w-full object-cover"
                    />
                  )}
                  <button
                    type="button"
                    aria-label={
                      isFavorite
                        ? `Hapus ${item.name} dari favorit`
                        : `Simpan ${item.name} ke favorit`
                    }
                    aria-pressed={isFavorite}
                    onClick={() => onToggleFavorite(item.id)}
                    className={`absolute right-3 top-3 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border backdrop-blur-sm transition-colors ${
                      isFavorite
                        ? 'border-indo-red bg-indo-red text-white'
                        : 'border-white/70 bg-white/90 text-slate-700 hover:text-indo-red'
                    }`}
                  >
                    <Heart
                      className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-slate-500">
                    <span>
                      {item.category} · HS {item.hsCode}
                    </span>
                    <span className="font-mono text-emerald-700 tabular-nums">
                      Skor {item.trustScore}
                    </span>
                  </div>

                  <h2 className="mt-1.5 font-display text-base font-bold text-slate-900">
                    {item.name}
                  </h2>

                  <p className="mt-1 text-xs text-slate-500">
                    {item.certs.join(' · ')}
                  </p>

                  <div className="mt-4 flex items-baseline justify-between border-t border-slate-100 pt-3">
                    <div>
                      <span className="font-mono text-lg font-bold text-indo-red tabular-nums">
                        {formatUsd(item.priceFobPerTon)}
                      </span>
                      <span className="ml-1 text-xs text-slate-500">/ Ton FOB</span>
                    </div>
                    <span className="font-mono text-xs font-medium text-slate-700 tabular-nums">
                      Stok {stock} T · MOQ {item.moq} T
                    </span>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => onViewDetail(item)}
                      className="min-h-[40px] cursor-pointer whitespace-nowrap rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50"
                    >
                      Detail &amp; COA
                    </button>
                    <button
                      type="button"
                      onClick={() => onStartRfq(item.id)}
                      className="min-h-[40px] cursor-pointer whitespace-nowrap rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-indo-red"
                    >
                      Ajukan RFQ
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
