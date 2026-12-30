import { useMemo, useState } from 'react';
import { ChevronDown, Heart, Package, Search } from 'lucide-react';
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
import { translateCategory } from '../../utils/i18n';
import { useI18n } from '../../context/I18nContext';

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
  const { locale, t } = useI18n();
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
            {t.buyer.catalog.title}
          </h1>
          <p className="mt-1 text-sm text-slate-600">{t.buyer.catalog.subtitle}</p>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-500 tabular-nums">
          <span>{t.catalog.showingCount(displayed.length, commodities.length)}</span>
        </div>
      </div>

      {/* Filter & Search */}
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1 lg:max-w-sm">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <label htmlFor="buyer-catalog-search" className="sr-only">
            {t.buyer.catalog.searchAria}
          </label>
          <input
            id="buyer-catalog-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.buyer.catalog.searchPlaceholder}
            className="min-h-[40px] w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indo-red focus:outline-none focus:ring-2 focus:ring-indo-red/20"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label={t.buyer.catalog.categoryFilterAria}
            className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1"
          >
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
                {translateCategory(cat, locale)}
              </button>
            ))}
          </div>

          <label htmlFor="buyer-catalog-sort" className="sr-only">
            {t.buyer.catalog.sortAria}
          </label>
          <div className="relative">
            <select
              id="buyer-catalog-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="min-h-[40px] appearance-none rounded-lg border border-slate-300 bg-white py-2 pl-3 pr-8 text-xs font-semibold text-slate-700 focus:border-indo-red focus:outline-none focus:ring-2 focus:ring-indo-red/20"
            >
              <option value="recommended">{t.buyer.catalog.sortRecommended}</option>
              <option value="price-asc">{t.buyer.catalog.sortPriceAsc}</option>
              <option value="price-desc">{t.buyer.catalog.sortPriceDesc}</option>
              <option value="stock-desc">{t.buyer.catalog.sortStockDesc}</option>
              <option value="score-desc">{t.buyer.catalog.sortScoreDesc}</option>
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      {/* Product Grid */}
      {displayed.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
          <Package className="mx-auto h-8 w-8 text-slate-400" aria-hidden="true" />
          <h2 className="mt-3 font-display text-base font-bold text-slate-900">
            {t.buyer.catalog.emptyTitle}
          </h2>
          <p className="mt-1 text-sm text-slate-500">{t.buyer.catalog.emptyDesc}</p>
          <button
            type="button"
            onClick={() => {
              setCategory('Semua');
              setSearchQuery('');
              setSortBy('recommended');
            }}
            className="mt-4 min-h-[38px] cursor-pointer rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:border-indo-red hover:text-indo-red"
          >
            {t.buyer.catalog.resetBtn}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {displayed.map((item) => {
            const stock = getCommodityAvailableStock(item);
            const isOutOfStock = stock === 0;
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
                        ? t.buyer.catalog.favoriteRemoveAria(item.name)
                        : t.buyer.catalog.favoriteAddAria(item.name)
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
                      {translateCategory(item.category, locale)} · HS {item.hsCode}
                    </span>
                    <span className="font-mono text-emerald-700 tabular-nums">
                      {t.detailModal.scoreLabel} {item.trustScore}
                    </span>
                  </div>

                  <h2 className="mt-1.5 font-display text-base font-bold text-slate-900">
                    {item.name}
                  </h2>

                  <p className="mt-1 text-xs text-slate-500">{item.certs.join(' · ')}</p>

                  <div className="mt-4 flex items-baseline justify-between border-t border-slate-100 pt-3">
                    <div>
                      <span className="font-mono text-lg font-bold text-indo-red tabular-nums">
                        {formatUsd(item.priceFobPerTon)}
                      </span>
                      <span className="ml-1 text-xs text-slate-500">
                        {t.buyer.catalog.perTonFob}
                      </span>
                    </div>
                    <span className="font-mono text-xs font-medium text-slate-700 tabular-nums">
                      {t.buyer.catalog.stockLabel} {stock} T · MOQ {item.moq} T
                    </span>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => onViewDetail(item)}
                      className="min-h-[40px] cursor-pointer whitespace-nowrap rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50"
                    >
                      {t.buyer.catalog.detailBtn}
                    </button>
                    <button
                      type="button"
                      disabled={isOutOfStock}
                      onClick={() => onStartRfq(item.id)}
                      className={`min-h-[40px] whitespace-nowrap rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${
                        isOutOfStock
                          ? 'cursor-not-allowed bg-slate-100 text-slate-400'
                          : 'cursor-pointer bg-slate-900 text-white hover:bg-indo-red'
                      }`}
                    >
                      {isOutOfStock ? t.buyer.catalog.outOfStockBtn : t.buyer.catalog.requestRfqBtn}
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
