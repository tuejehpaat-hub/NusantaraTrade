import { type FormEvent } from 'react';
import {
  ArrowRight,
  ChevronRight,
  Leaf,
  Package,
  Search,
  ShieldCheck,
  Sparkles,
  Sprout,
} from 'lucide-react';
import {
  CATEGORIES,
  QUICK_SEARCH_TERMS,
  type Commodity,
  type CommodityCategory,
} from '../data/commodities';
import { getCommodityAvailableStock, type SearchMode } from '../utils/matching';

interface HeroSectionProps {
  commodities: Commodity[];
  totalAvailableStock: number;
  lockedContractsCount: number;
  searchQuery: string;
  searchMode: SearchMode;
  activeCategory: CommodityCategory;
  onSearchChange: (query: string) => void;
  onSearchModeChange: (mode: SearchMode) => void;
  onSearchSubmit: () => void;
  onQuickSearch: (term: string) => void;
  onSelectCategory: (category: CommodityCategory) => void;
  onStartRfq: () => void;
}

const CATEGORY_ICONS: Record<CommodityCategory, typeof Package> = {
  Semua: Package,
  Rempah: Sparkles,
  'Produk Kelapa': Leaf,
  'Hasil Bumi': Sprout,
};

export function HeroSection({
  commodities,
  totalAvailableStock,
  lockedContractsCount,
  searchQuery,
  searchMode,
  activeCategory,
  onSearchChange,
  onSearchModeChange,
  onSearchSubmit,
  onQuickSearch,
  onSelectCategory,
  onStartRfq,
}: HeroSectionProps) {
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    onSearchSubmit();
  }

  const featuredImages = commodities.slice(0, 3);

  const metrics = [
    {
      label: 'Pemasok Terverifikasi',
      value: '1.428',
      note: '100% lulus audit KYB',
    },
    {
      label: 'Stok Katalog Aktif',
      value: `${totalAvailableStock} Ton`,
      note: lockedContractsCount > 0 ? `${lockedContractsCount} kontrak dikunci` : 'Tersinkronisasi hari ini',
    },
    {
      label: 'Rata-rata Kepatuhan',
      value: '94,2/100',
      note: 'Standar prioritas Tier A',
    },
    {
      label: 'Nilai Escrow Aman',
      value: 'Rp 2,1T',
      note: '0% sengketa gagal bayar',
    },
  ];

  return (
    <section
      id="beranda"
      className="scroll-mt-20 border-b border-slate-200 bg-indo-surface"
    >
      {/* Band 1: Integrated Alibaba-style Marketplace Search */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <div
              role="group"
              aria-label="Mode pencarian marketplace"
              className="mb-3 flex items-center gap-6 text-sm"
            >
              <button
                type="button"
                aria-pressed={searchMode === 'products'}
                onClick={() => onSearchModeChange('products')}
                className={`cursor-pointer whitespace-nowrap border-b-2 pb-1 font-semibold transition-colors ${
                  searchMode === 'products'
                    ? 'border-indo-red text-slate-900'
                    : 'border-transparent text-slate-500 hover:text-slate-900'
                }`}
              >
                Produk Komoditas
              </button>
              <button
                type="button"
                aria-pressed={searchMode === 'suppliers'}
                onClick={() => onSearchModeChange('suppliers')}
                className={`cursor-pointer whitespace-nowrap border-b-2 pb-1 font-semibold transition-colors ${
                  searchMode === 'suppliers'
                    ? 'border-indo-red text-slate-900'
                    : 'border-transparent text-slate-500 hover:text-slate-900'
                }`}
              >
                Pemasok Terverifikasi
              </button>
            </div>

            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-2 rounded-xl border-2 border-indo-red bg-white p-1.5 sm:flex-row sm:items-center"
            >
              <div className="relative flex-1">
                <label htmlFor="hero-search" className="sr-only">
                  {searchMode === 'products'
                    ? 'Cari komoditas, sertifikasi, atau HS code'
                    : 'Cari sentra wilayah, pelabuhan muat, atau kode pemasok'}
                </label>
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  id="hero-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder={
                    searchMode === 'products'
                      ? 'Cari komoditas, sertifikasi, atau HS code...'
                      : 'Cari wilayah, pelabuhan muat, atau ID pemasok...'
                  }
                  className="min-h-[42px] w-full rounded-lg bg-transparent pl-10 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex min-h-[42px] shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-indo-red px-7 py-2 text-sm font-bold text-white transition-colors hover:bg-indo-red-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indo-red/40"
              >
                <Search className="h-4 w-4" aria-hidden="true" />
                <span>Cari</span>
              </button>
            </form>

            <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
              <span className="font-medium text-slate-600">Pencarian populer:</span>
              {QUICK_SEARCH_TERMS.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => onQuickSearch(term)}
                  className="cursor-pointer whitespace-nowrap transition-colors hover:text-indo-red hover:underline"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Band 2: Asymmetric Marketplace Split (Sidebar Categories + Hero Spotlight) */}
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 md:py-8 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
          {/* Left Category Sidebar */}
          <aside
            aria-label="Kategori komoditas"
            className="order-2 flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 lg:order-1 lg:col-span-3"
          >
            <div>
              <h2 className="px-2.5 pb-2.5 font-display text-sm font-bold text-slate-900">
                Kategori Ekspor
              </h2>
              <ul className="space-y-1">
                {CATEGORIES.map((category) => {
                  const Icon = CATEGORY_ICONS[category];
                  const matchingItems =
                    category === 'Semua'
                      ? commodities
                      : commodities.filter((c) => c.category === category);
                  const categoryStock = matchingItems.reduce(
                    (sum, c) => sum + getCommodityAvailableStock(c),
                    0,
                  );
                  const isActive = activeCategory === category;

                  return (
                    <li key={category}>
                      <button
                        type="button"
                        onClick={() => onSelectCategory(category)}
                        className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indo-red/40 ${
                          isActive
                            ? 'bg-indo-red-light font-semibold text-indo-red'
                            : 'text-slate-700 hover:bg-slate-50 hover:text-indo-red'
                        }`}
                      >
                        <span className="flex min-w-0 items-center gap-2.5">
                          <Icon
                            className={`h-4 w-4 shrink-0 ${
                              isActive ? 'text-indo-red' : 'text-slate-400'
                            }`}
                            aria-hidden="true"
                          />
                          <span className="truncate">{category}</span>
                        </span>
                        <span className="flex shrink-0 items-center gap-1 font-mono text-[11px] text-slate-400 tabular-nums">
                          <span>{categoryStock}T</span>
                          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="mt-4 border-t border-slate-100 px-2.5 pt-3.5 text-xs text-slate-600">
              <p className="flex items-center gap-1.5 font-semibold text-emerald-700">
                <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Perlindungan Escrow Aktif</span>
              </p>
              <p className="mt-1 leading-relaxed text-slate-500">
                Dana dikunci hingga inspeksi mutu, PEB, dan Bill of Lading terverifikasi.
              </p>
            </div>
          </aside>

          {/* Right Spotlight Banner */}
          <div className="order-1 grid grid-cols-1 overflow-hidden rounded-2xl border border-slate-200 bg-white lg:order-2 lg:col-span-9 lg:grid-cols-12">
            <div className="flex flex-col justify-center space-y-5 p-6 sm:p-8 lg:col-span-7 lg:p-10">
              <p className="text-xs font-semibold text-indo-red">
                Agregator Ekspor B2B Nasional Terverifikasi
              </p>
              <h1 className="font-display text-3xl font-extrabold leading-[1.15] tracking-tight text-slate-900 sm:text-4xl">
                Sumber Komoditas Unggulan{' '}
                <span className="text-indo-red">Indonesia</span> Langsung dari Gudang Terverifikasi
              </h1>
              <p className="max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
                Bandingkan harga FOB, cek ketersediaan stok real-time lintas sentra produksi,
                dan gabungkan pasokan otomatis lewat skema <em>split-order</em> dengan jaminan
                pembayaran <em>escrow</em>.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#katalog"
                  className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg bg-indo-red px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-indo-red-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indo-red/40"
                >
                  <span>Jelajahi Katalog Produk</span>
                </a>
                <button
                  type="button"
                  onClick={onStartRfq}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-indo-red hover:text-indo-red focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indo-red/40"
                >
                  <span>Ajukan RFQ Otomatis</span>
                  <ArrowRight className="h-4 w-4 text-indo-red" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Right Visual Collage of Real Studio Commodity Photos */}
            <div className="grid min-w-0 grid-cols-2 gap-px bg-slate-200 lg:col-span-5">
              {featuredImages[0] && (
                <div className="relative col-span-2 min-w-0 aspect-[16/9] overflow-hidden bg-slate-100 lg:aspect-auto lg:h-full">
                  <img
                    src={featuredImages[0].imageUrl}
                    alt={featuredImages[0].imageAlt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/75 via-slate-950/30 to-transparent px-4 pb-3 pt-8">
                    <p className="text-xs font-semibold text-white">{featuredImages[0].name}</p>
                    <p className="font-mono text-[11px] text-slate-200 tabular-nums">
                      HS {featuredImages[0].hsCode} · MOQ {featuredImages[0].moq} Ton
                    </p>
                  </div>
                </div>
              )}
              {featuredImages.slice(1, 3).map((item) => (
                <div key={item.id} className="relative min-w-0 aspect-[4/3] overflow-hidden bg-slate-100 lg:aspect-auto lg:h-full lg:min-h-[140px]">
                  <img
                    src={item.imageUrl}
                    alt={item.imageAlt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/75 via-slate-950/25 to-transparent px-3 pb-2.5 pt-6">
                    <p className="truncate text-[11px] font-semibold text-white">{item.name}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Full-width Trust & Metric Strip */}
        <div className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 sm:grid-cols-4">
          {metrics.map((metric) => (
            <div key={metric.label} className="bg-white px-5 py-4 sm:px-6">
              <p className="text-xs font-medium text-slate-500">{metric.label}</p>
              <p className="mt-1 font-mono text-xl font-semibold tracking-tight text-slate-900 tabular-nums sm:text-2xl">
                {metric.value}
              </p>
              <p className="mt-0.5 text-xs font-medium text-emerald-700">{metric.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
