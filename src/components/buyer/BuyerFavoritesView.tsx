import { Heart, Package } from 'lucide-react';
import type { Commodity } from '../../data/commodities';
import { formatUsd, getCommodityAvailableStock } from '../../utils/matching';
import { translateCategory } from '../../utils/i18n';
import { useI18n } from '../../context/I18nContext';

interface BuyerFavoritesViewProps {
  commodities: Commodity[];
  favoriteIds: string[];
  onToggleFavorite: (commodityId: string) => void;
  onStartRfq: (commodityId: string) => void;
  onBrowseCatalog: () => void;
}

export function BuyerFavoritesView({
  commodities,
  favoriteIds,
  onToggleFavorite,
  onStartRfq,
  onBrowseCatalog,
}: BuyerFavoritesViewProps) {
  const { locale, t } = useI18n();
  const favorites = commodities.filter((item) => favoriteIds.includes(item.id));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold tracking-tight text-slate-900">
          {t.buyer.favorites.title}
        </h1>
        <p className="mt-1 text-sm text-slate-600">{t.buyer.favorites.subtitle}</p>
      </div>

      {favorites.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
          <Heart className="h-9 w-9 text-slate-300" aria-hidden="true" />
          <h2 className="mt-3 font-display text-base font-bold text-slate-900">
            {t.buyer.favorites.emptyTitle}
          </h2>
          <p className="mt-1 max-w-md text-sm text-slate-500">{t.buyer.favorites.emptyDesc}</p>
          <button
            type="button"
            onClick={onBrowseCatalog}
            className="mt-5 min-h-[40px] cursor-pointer rounded-lg bg-indo-red px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-indo-red-dark"
          >
            {t.buyer.favorites.browseBtn}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {favorites.map((item) => {
            const stock = getCommodityAvailableStock(item);
            return (
              <div
                key={item.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white sm:flex-row"
              >
                <div className="aspect-[4/3] w-full shrink-0 bg-slate-100 sm:aspect-auto sm:w-44">
                  {item.imageUrl ? (
                    <img
                      src={item.imageUrl}
                      alt={item.imageAlt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-slate-400">
                      <Package className="h-7 w-7" aria-hidden="true" />
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[11px] font-medium text-slate-500">
                          {translateCategory(item.category, locale)} · HS {item.hsCode}
                        </p>
                        <h2 className="mt-0.5 font-display text-base font-bold text-slate-900">
                          {item.name}
                        </h2>
                      </div>
                      <button
                        type="button"
                        onClick={() => onToggleFavorite(item.id)}
                        aria-label={t.buyer.catalog.favoriteRemoveAria(item.name)}
                        className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-indo-red hover:bg-indo-red-light"
                      >
                        <Heart className="h-4 w-4 fill-current" aria-hidden="true" />
                      </button>
                    </div>

                    <p className="mt-2 font-mono text-sm font-bold text-indo-red tabular-nums">
                      {formatUsd(item.priceFobPerTon)}{' '}
                      <span className="font-sans text-xs font-normal text-slate-500">
                        {t.buyer.favorites.perTonFob}
                      </span>
                    </p>
                    <p className="mt-1 text-xs text-slate-500 tabular-nums">
                      {t.buyer.favorites.stockLabel} {stock} {t.hero.tonUnit} ·{' '}
                      {t.catalog.activeWarehouses(item.suppliers.length)} ·{' '}
                      {t.detailModal.scoreLabel} {item.trustScore}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onStartRfq(item.id)}
                      className="min-h-[38px] flex-1 cursor-pointer whitespace-nowrap rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-indo-red"
                    >
                      {t.buyer.favorites.requestRfqBtn}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
