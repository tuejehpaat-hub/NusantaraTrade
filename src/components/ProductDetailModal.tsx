import { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Package,
  ShieldCheck,
  X,
} from 'lucide-react';
import type { Commodity } from '../data/commodities';
import { formatUsd, getCommodityAvailableStock } from '../utils/matching';
import { translateCategory } from '../utils/i18n';
import { useI18n } from '../context/I18nContext';

interface ProductDetailModalProps {
  commodity: Commodity | null;
  onClose: () => void;
  onRequestRfq: (commodityId: string) => void;
}

export function ProductDetailModal({
  commodity,
  onClose,
  onRequestRfq,
}: ProductDetailModalProps) {
  const [imageError, setImageError] = useState(false);
  const { locale, t } = useI18n();

  useEffect(() => {
    setImageError(false);
  }, [commodity?.id]);

  useEffect(() => {
    if (!commodity) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [commodity, onClose]);

  if (!commodity) return null;

  const availableStock = getCommodityAvailableStock(commodity);
  const isOutOfStock = availableStock === 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/65 p-4 backdrop-blur-sm"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-detail-title"
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={t.detailModal.closeAria}
          className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white/95 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left Visual & Certifications */}
          <div className="bg-indo-surface p-6 md:col-span-5">
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              {imageError ? (
                <div className="flex aspect-[4/3] w-full flex-col items-center justify-center bg-slate-100 text-slate-400">
                  <Package className="mb-2 h-10 w-10" aria-hidden="true" />
                  <span className="text-xs font-medium text-slate-600">{commodity.name}</span>
                </div>
              ) : (
                <img
                  src={commodity.imageUrl}
                  alt={commodity.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="aspect-[4/3] w-full object-cover"
                />
              )}
            </div>

            <div className="mt-5 space-y-3 text-xs">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
                <span className="text-slate-500">{t.detailModal.hsCode}</span>
                <span className="font-mono font-semibold text-slate-900 tabular-nums">
                  {commodity.hsCode}
                </span>
              </div>
              <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
                <span className="text-slate-500">{t.detailModal.coaValid}</span>
                <span className="font-semibold text-slate-900">{commodity.coaValidUntil}</span>
              </div>
              <div className="pt-1">
                <p className="mb-2 font-semibold text-slate-700">{t.detailModal.certifications}</p>
                <ul className="space-y-1.5 text-slate-600">
                  {commodity.certs.map((cert) => (
                    <li key={cert} className="flex items-center gap-2">
                      <CheckCircle2
                        className="h-3.5 w-3.5 shrink-0 text-emerald-600"
                        aria-hidden="true"
                      />
                      <span>{cert}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right Specifications & Supplier Breakdown */}
          <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-7">
            <div>
              <p className="text-xs font-semibold text-indo-red">
                {translateCategory(commodity.category, locale)} · {commodity.tier} (
                {t.detailModal.scoreLabel} {commodity.trustScore}/100)
              </p>
              <h2
                id="product-detail-title"
                className="mt-1 pr-8 font-display text-2xl font-extrabold text-slate-900"
              >
                {commodity.name}
              </h2>

              <div className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-slate-100 pb-4">
                <span className="font-mono text-2xl font-semibold text-slate-900 tabular-nums">
                  {formatUsd(commodity.priceFobPerTon)}
                  <span className="ml-1.5 font-sans text-sm font-normal text-slate-500">
                    {t.catalog.perTonFob}
                  </span>
                </span>
                <span className="text-xs font-medium text-slate-600 tabular-nums">
                  MOQ {commodity.moq} {t.hero.tonUnit} · {t.catalog.stockLabel} {availableStock}{' '}
                  {t.hero.tonUnit}
                </span>
              </div>

              <dl className="mt-4 grid grid-cols-1 gap-x-6 gap-y-3 text-xs sm:grid-cols-2">
                <div>
                  <dt className="text-slate-500">{t.detailModal.gradeLabel}</dt>
                  <dd className="mt-0.5 font-semibold text-slate-900">{commodity.grade}</dd>
                </div>
                <div>
                  <dt className="text-slate-500">{t.detailModal.moistureLabel}</dt>
                  <dd className="mt-0.5 font-semibold text-slate-900">{commodity.moisture}</dd>
                </div>
                <div>
                  <dt className="text-slate-500">{t.detailModal.packagingLabel}</dt>
                  <dd className="mt-0.5 font-semibold text-slate-900">{commodity.packaging}</dd>
                </div>
                <div>
                  <dt className="text-slate-500">{t.detailModal.leadTimeLabel}</dt>
                  <dd className="mt-0.5 font-semibold text-slate-900">{commodity.leadTimeDays}</dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-slate-500">{t.detailModal.loadingPortLabel}</dt>
                  <dd className="mt-0.5 font-semibold text-slate-900">{commodity.loadingPort}</dd>
                </div>
              </dl>

              {/* Verified Supplier Capacities */}
              <div className="mt-6">
                <h3 className="mb-2 flex items-center gap-1.5 text-xs font-bold text-slate-900">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                  <span>{t.detailModal.warehousesHeading}</span>
                </h3>
                <div className="overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full border-collapse text-left text-xs">
                    <thead className="bg-slate-50 text-slate-500">
                      <tr>
                        <th className="px-3 py-2 font-semibold">{t.detailModal.colSupplier}</th>
                        <th className="px-3 py-2 font-semibold">{t.detailModal.colRegion}</th>
                        <th className="px-3 py-2 text-right font-semibold">{t.detailModal.colStock}</th>
                        <th className="px-3 py-2 text-right font-semibold">{t.detailModal.colFob}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {commodity.suppliers.map((sup) => (
                        <tr key={sup.id}>
                          <td className="px-3 py-2 font-mono font-medium text-slate-900 tabular-nums">
                            #{sup.id} ·{' '}
                            <span className="font-sans text-emerald-700">
                              {t.detailModal.scoreLabel} {sup.score}
                            </span>
                          </td>
                          <td className="px-3 py-2 text-slate-600">{sup.region}</td>
                          <td className="px-3 py-2 text-right font-mono font-semibold text-slate-900 tabular-nums">
                            {sup.maxCap} T
                          </td>
                          <td className="px-3 py-2 text-right font-mono font-semibold text-slate-900 tabular-nums">
                            {formatUsd(sup.pricePerTon)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-2.5 border-t border-slate-100 pt-5 sm:flex-row">
              <button
                type="button"
                disabled={isOutOfStock}
                onClick={() => onRequestRfq(commodity.id)}
                className={`inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg px-5 py-2.5 text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indo-red/40 ${
                  isOutOfStock
                    ? 'cursor-not-allowed bg-slate-100 text-slate-400'
                    : 'cursor-pointer bg-indo-red text-white hover:bg-indo-red-dark'
                }`}
              >
                <span>
                  {isOutOfStock ? t.detailModal.outOfStockBtn : t.detailModal.matchRfqBtn}
                </span>
                {!isOutOfStock && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="min-h-[44px] cursor-pointer rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
              >
                {t.detailModal.closeBtn}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
