import { type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  GitMerge,
  Lock,
  ShieldCheck,
} from 'lucide-react';
import type { Commodity } from '../../data/commodities';
import {
  formatUsd,
  getCommodityAvailableStock,
  type MatchingPriority,
  type RfqMatchResult,
} from '../../utils/matching';
import { translateTimelineOption } from '../../utils/i18n';
import { useI18n } from '../../context/I18nContext';

interface BuyerRfqViewProps {
  commodities: Commodity[];
  selectedCommodityId: string;
  volumeInput: string;
  timeline: string;
  port: string;
  priority: MatchingPriority;
  formError: string | null;
  matchResult: RfqMatchResult | null;
  onCommodityChange: (id: string) => void;
  onVolumeChange: (val: string) => void;
  onTimelineChange: (val: string) => void;
  onPortChange: (val: string) => void;
  onPriorityChange: (priority: MatchingPriority) => void;
  onSubmitMatch: () => void;
  onLockAllocationAndTrack: () => void;
}

export function BuyerRfqView({
  commodities,
  selectedCommodityId,
  volumeInput,
  timeline,
  port,
  priority,
  formError,
  matchResult,
  onCommodityChange,
  onVolumeChange,
  onTimelineChange,
  onPortChange,
  onPriorityChange,
  onSubmitMatch,
  onLockAllocationAndTrack,
}: BuyerRfqViewProps) {
  const { locale, t } = useI18n();
  const selectedCommodity = commodities.find((c) => c.id === selectedCommodityId);
  const availableStock = selectedCommodity ? getCommodityAvailableStock(selectedCommodity) : 0;

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    onSubmitMatch();
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold tracking-tight text-slate-900">
          {t.buyer.rfq.title}
        </h1>
        <p className="mt-1 text-sm text-slate-600">{t.buyer.rfq.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5"
        >
          <div>
            <label
              htmlFor="buyer-rfq-commodity"
              className="mb-1.5 block text-xs font-semibold text-slate-700"
            >
              1. {t.buyer.rfq.commodityLabel}
            </label>
            <div className="relative">
              <select
                id="buyer-rfq-commodity"
                value={selectedCommodityId}
                onChange={(e) => onCommodityChange(e.target.value)}
                className="min-h-[42px] w-full appearance-none rounded-lg border border-slate-300 bg-white py-2 pl-3.5 pr-10 text-sm text-slate-900 focus:border-indo-red focus:outline-none focus:ring-2 focus:ring-indo-red/20"
              >
                {commodities.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} ({t.buyer.rfq.stockInline(getCommodityAvailableStock(c), c.moq)})
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
            </div>
            {selectedCommodity && (
              <p className="mt-1.5 text-xs text-slate-500 tabular-nums">
                {t.buyer.catalog.stockLabel}:{' '}
                <strong className="text-slate-800">
                  {availableStock} {t.hero.tonUnit}
                </strong>{' '}
                · FOB {formatUsd(selectedCommodity.priceFobPerTon)}/{t.hero.tonUnit} ·{' '}
                {selectedCommodity.leadTimeDays}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="buyer-rfq-volume"
                className="mb-1.5 block text-xs font-semibold text-slate-700"
              >
                2. {t.buyer.rfq.volumeLabel}
              </label>
              <input
                id="buyer-rfq-volume"
                type="number"
                min={1}
                max={500}
                step={1}
                value={volumeInput}
                onChange={(e) => onVolumeChange(e.target.value)}
                placeholder={t.rfq.volumePlaceholder}
                className="min-h-[42px] w-full rounded-lg border border-slate-300 px-3.5 py-2 font-mono text-sm text-slate-900 tabular-nums focus:border-indo-red focus:outline-none focus:ring-2 focus:ring-indo-red/20"
                required
              />
            </div>

            <div>
              <label
                htmlFor="buyer-rfq-timeline"
                className="mb-1.5 block text-xs font-semibold text-slate-700"
              >
                3. {t.buyer.rfq.timelineLabel}
              </label>
              <div className="relative">
                <select
                  id="buyer-rfq-timeline"
                  value={timeline}
                  onChange={(e) => onTimelineChange(e.target.value)}
                  className="min-h-[42px] w-full appearance-none rounded-lg border border-slate-300 bg-white py-2 pl-3.5 pr-10 text-sm text-slate-900 focus:border-indo-red focus:outline-none focus:ring-2 focus:ring-indo-red/20"
                >
                  <option value="14 Hari">{translateTimelineOption('14 Hari', locale)}</option>
                  <option value="30 Hari">{translateTimelineOption('30 Hari', locale)}</option>
                  <option value="60 Hari">{translateTimelineOption('60 Hari', locale)}</option>
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>

          <div>
            <span className="mb-1.5 block text-xs font-semibold text-slate-700">
              4. {t.buyer.rfq.priorityLabel}
            </span>
            <div
              role="group"
              aria-label={t.buyer.rfq.priorityLabel}
              className="grid grid-cols-2 gap-1 rounded-lg bg-slate-100 p-1"
            >
              <button
                type="button"
                aria-pressed={priority === 'score'}
                onClick={() => onPriorityChange('score')}
                className={`min-h-[38px] cursor-pointer whitespace-nowrap rounded-md px-3 text-xs font-semibold transition-colors ${
                  priority === 'score'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {t.buyer.rfq.priorityScore}
              </button>
              <button
                type="button"
                aria-pressed={priority === 'price'}
                onClick={() => onPriorityChange('price')}
                className={`min-h-[38px] cursor-pointer whitespace-nowrap rounded-md px-3 text-xs font-semibold transition-colors ${
                  priority === 'price'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {t.buyer.rfq.priorityPrice}
              </button>
            </div>
          </div>

          <div>
            <label
              htmlFor="buyer-rfq-port"
              className="mb-1.5 block text-xs font-semibold text-slate-700"
            >
              5. {t.buyer.rfq.portLabel}
            </label>
            <input
              id="buyer-rfq-port"
              type="text"
              value={port}
              onChange={(e) => onPortChange(e.target.value)}
              placeholder={t.buyer.rfq.portPlaceholder}
              className="min-h-[42px] w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indo-red focus:outline-none focus:ring-2 focus:ring-indo-red/20"
            />
          </div>

          {formError && (
            <p
              role="alert"
              className="flex items-center gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700"
            >
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{formError}</span>
            </p>
          )}

          <button
            type="submit"
            className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-indo-red px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-indo-red-dark"
          >
            <GitMerge className="h-4 w-4" aria-hidden="true" />
            <span>{t.buyer.rfq.submitBtn}</span>
          </button>
        </form>

        {/* Match Result Panel */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7">
          {!matchResult ? (
            <div className="flex min-h-[380px] flex-col items-center justify-center px-4 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indo-red-light text-indo-red">
                <ShieldCheck className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-slate-900">
                {t.buyer.rfq.readyTitle}
              </h2>
              <p className="mt-1.5 max-w-md text-sm text-slate-600">{t.buyer.rfq.readyDesc}</p>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <h2 className="font-display text-lg font-bold text-slate-900">
                    {t.buyer.rfq.resultHeading(matchResult.commodityName)}
                  </h2>
                  <p className="mt-1 text-xs text-slate-500 tabular-nums">
                    {t.buyer.rfq.resultMeta(
                      matchResult.requestedVolume,
                      translateTimelineOption(matchResult.timeline, locale),
                      matchResult.port,
                    )}
                  </p>
                </div>
                <span
                  className={`text-xs font-semibold ${
                    matchResult.allocatedVolume === 0
                      ? 'text-rose-700'
                      : matchResult.isSplitOrder
                        ? 'text-amber-700'
                        : 'text-emerald-700'
                  }`}
                >
                  {matchResult.allocatedVolume === 0
                    ? t.buyer.rfq.statusEmpty
                    : matchResult.isSplitOrder
                      ? `${t.buyer.rfq.statusSplit} · ${matchResult.allocations.length}`
                      : t.buyer.rfq.statusSingle}
                </span>
              </div>

              {matchResult.moqWarning && (
                <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-800">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{matchResult.moqWarning}</span>
                </div>
              )}

              {matchResult.allocatedVolume > 0 && (
                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-slate-500 tabular-nums">
                    <span>
                      {matchResult.allocatedVolume} / {matchResult.requestedVolume} {t.hero.tonUnit}
                    </span>
                  </div>
                  <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                    {matchResult.allocations.map((line, i) => {
                      const widthPct = Math.round(
                        (line.allocated / Math.max(1, matchResult.requestedVolume)) * 100,
                      );
                      const shade =
                        i === 0 ? 'bg-indo-red' : i === 1 ? 'bg-slate-800' : 'bg-slate-500';
                      return (
                        <div
                          key={line.id}
                          style={{ width: `${widthPct}%` }}
                          className={`${shade} h-full border-r border-white last:border-r-0`}
                          title={`${line.code}: ${line.allocated} ${t.hero.tonUnit}`}
                        />
                      );
                    })}
                  </div>
                </div>
              )}

              {matchResult.allocations.length > 0 && (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[440px] border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                        <th className="py-2 pr-3">{t.buyer.contracts.colSupplier}</th>
                        <th className="py-2 pr-3">{t.buyer.contracts.colRegion}</th>
                        <th className="py-2 pr-3 text-right">{t.buyer.contracts.colVolume}</th>
                        <th className="py-2 text-right">{t.buyer.contracts.colSubtotal}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {matchResult.allocations.map((line) => (
                        <tr key={line.id}>
                          <td className="py-3 pr-3">
                            <p className="font-medium text-slate-900">{line.code}</p>
                            <p className="text-xs text-slate-500 tabular-nums">
                              {t.buyer.rfq.scoreLabel} {line.score} · {formatUsd(line.pricePerTon)}/
                              {t.hero.tonUnit}
                            </p>
                          </td>
                          <td className="py-3 pr-3 text-xs text-slate-600">{line.region}</td>
                          <td className="py-3 pr-3 text-right font-mono text-xs font-semibold text-slate-900 tabular-nums">
                            {line.allocated} {t.hero.tonUnit}
                          </td>
                          <td className="py-3 text-right font-mono text-xs font-semibold text-slate-900 tabular-nums">
                            {formatUsd(line.subtotalUsd)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {matchResult.allocatedVolume > 0 && (
                <div className="grid grid-cols-2 gap-4 rounded-xl bg-slate-50 p-4">
                  <div>
                    <p className="text-xs text-slate-500">{t.buyer.rfq.avgFobLabel}</p>
                    <p className="mt-1 font-display text-xl font-extrabold text-slate-900 tabular-nums">
                      {formatUsd(matchResult.weightedAvgFobPerTon)}{' '}
                      <span className="text-xs font-medium text-slate-500">
                        / {t.hero.tonUnit}
                      </span>
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-slate-500">{t.buyer.rfq.estValueLabel}</p>
                    <p className="mt-1 font-display text-xl font-extrabold text-indo-red tabular-nums">
                      {formatUsd(matchResult.totalUsd)}
                    </p>
                  </div>
                </div>
              )}

              {matchResult.remainingVolume > 0 ? (
                <div className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-xs text-rose-800">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t.buyer.rfq.shortageText(matchResult.remainingVolume)}</span>
                </div>
              ) : (
                <div className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs text-emerald-800">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t.buyer.rfq.fulfilledText(matchResult.requestedVolume)}</span>
                </div>
              )}

              <button
                type="button"
                disabled={matchResult.allocatedVolume === 0}
                onClick={onLockAllocationAndTrack}
                className={`inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-bold transition-colors ${
                  matchResult.allocatedVolume === 0
                    ? 'cursor-not-allowed bg-slate-200 text-slate-500'
                    : 'cursor-pointer bg-slate-900 text-white hover:bg-indo-red'
                }`}
              >
                <Lock className="h-4 w-4" aria-hidden="true" />
                <span>{t.buyer.rfq.lockBtn}</span>
              </button>
              <p className="text-center text-[11px] text-slate-400">{t.buyer.rfq.cancelNote}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
