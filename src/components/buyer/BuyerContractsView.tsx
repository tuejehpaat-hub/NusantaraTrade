import { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Download,
  FileText,
  Package,
  RotateCcw,
  Search,
} from 'lucide-react';
import type { ContractStage, LockedAllocation } from '../../data/commodities';
import { formatUsd } from '../../utils/matching';
import {
  CONTRACT_STAGES,
  buildContractSummaryText,
  filterBuyerContracts,
  getContractStage,
  getStageIndex,
} from '../../utils/buyerConsole';
import {
  formatLocalizedDate,
  getLocalizedStage,
  translateCategory,
  translateTimelineOption,
} from '../../utils/i18n';
import { useI18n } from '../../context/I18nContext';

interface BuyerContractsViewProps {
  contracts: LockedAllocation[];
  selectedContractId: string | null;
  onSelectContract: (id: string | null) => void;
  onAdvanceStage: (contractId: string) => void;
  onLoadSampleContracts: () => void;
  onResetSimulations: () => void;
  onCreateRfq: () => void;
  onOpenDocuments: (contractId: string) => void;
}

function downloadContractText(contract: LockedAllocation) {
  const content = buildContractSummaryText(contract);
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${contract.contractCode}-proforma-simulasi.txt`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

const STAGE_KEYS: Array<'all' | ContractStage> = [
  'all',
  'draft',
  'escrow',
  'inspection',
  'shipping',
  'completed',
];

export function BuyerContractsView({
  contracts,
  selectedContractId,
  onSelectContract,
  onAdvanceStage,
  onLoadSampleContracts,
  onResetSimulations,
  onCreateRfq,
  onOpenDocuments,
}: BuyerContractsViewProps) {
  const { locale, t } = useI18n();
  const [stageFilter, setStageFilter] = useState<'all' | ContractStage>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredContracts = useMemo(
    () => filterBuyerContracts(contracts, stageFilter, searchQuery),
    [contracts, stageFilter, searchQuery],
  );

  const activeContract = useMemo(() => {
    if (selectedContractId) {
      const exact = filteredContracts.find((c) => c.id === selectedContractId);
      if (exact) return exact;
      const globalMatch = contracts.find((c) => c.id === selectedContractId);
      if (globalMatch && stageFilter === 'all') return globalMatch;
    }
    return filteredContracts[0] ?? null;
  }, [contracts, filteredContracts, selectedContractId, stageFilter]);

  const activeStage = activeContract ? getContractStage(activeContract) : 'draft';
  const activeStageDef = getLocalizedStage(activeStage, locale);
  const activeStageIdx = getStageIndex(activeStage);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-2xl font-extrabold tracking-tight text-slate-900">
            {t.buyer.contracts.title}
          </h1>
          <p className="mt-1 text-sm text-slate-600">{t.buyer.contracts.subtitle}</p>
        </div>

        {contracts.length > 0 && (
          <button
            type="button"
            onClick={onResetSimulations}
            className="inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-indo-red hover:text-indo-red"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.buyer.contracts.resetBtn}</span>
          </button>
        )}
      </div>

      {contracts.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
          <Package className="h-9 w-9 text-slate-300" aria-hidden="true" />
          <h2 className="mt-3 font-display text-base font-bold text-slate-900">
            {t.buyer.contracts.emptyTitle}
          </h2>
          <p className="mt-1 max-w-md text-sm text-slate-500">{t.buyer.contracts.emptyDesc}</p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={onCreateRfq}
              className="min-h-[40px] cursor-pointer rounded-lg bg-indo-red px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-indo-red-dark"
            >
              {t.buyer.contracts.newRfqBtn}
            </button>
            <button
              type="button"
              onClick={onLoadSampleContracts}
              className="min-h-[40px] cursor-pointer rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-indo-red hover:text-indo-red"
            >
              {t.buyer.contracts.loadSamplesBtn}
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1">
              {STAGE_KEYS.map((key) => (
                <button
                  key={key}
                  type="button"
                  aria-pressed={stageFilter === key}
                  onClick={() => setStageFilter(key)}
                  className={`min-h-[34px] cursor-pointer whitespace-nowrap rounded-md px-3 text-xs font-semibold transition-colors ${
                    stageFilter === key
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {key === 'all'
                    ? translateCategory('Semua', locale)
                    : getLocalizedStage(key, locale).shortLabel}
                </button>
              ))}
            </div>

            <div className="relative lg:w-72">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <label htmlFor="buyer-contracts-search" className="sr-only">
                {t.buyer.catalog.searchAria}
              </label>
              <input
                id="buyer-contracts-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.buyer.catalog.searchPlaceholder}
                className="min-h-[40px] w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indo-red focus:outline-none focus:ring-2 focus:ring-indo-red/20"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-12">
            {/* Contract List */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white xl:col-span-5">
              {filteredContracts.length === 0 ? (
                <div className="p-8 text-center text-sm text-slate-500">
                  {t.buyer.contracts.emptyTitle}
                </div>
              ) : (
                <ul className="divide-y divide-slate-100">
                  {filteredContracts.map((contract) => {
                    const st = getContractStage(contract);
                    const def = getLocalizedStage(st, locale);
                    const isSelected = activeContract?.id === contract.id;
                    return (
                      <li key={contract.id}>
                        <button
                          type="button"
                          onClick={() => onSelectContract(contract.id)}
                          aria-pressed={isSelected}
                          className={`flex w-full cursor-pointer items-start justify-between gap-3 px-5 py-4 text-left ${
                            isSelected ? 'bg-indo-red-light/60' : 'hover:bg-slate-50'
                          }`}
                        >
                          <div className="min-w-0 flex-1">
                            <p className="font-mono text-xs font-bold text-indo-red tabular-nums">
                              {contract.contractCode}
                              {contract.isSample ? (
                                <span className="ml-1.5 font-sans font-normal text-slate-500">
                                  · {t.buyer.contracts.sampleTag}
                                </span>
                              ) : null}
                            </p>
                            <p className="mt-0.5 truncate font-display text-sm font-bold text-slate-900">
                              {contract.commodityName}
                            </p>
                            <p className="mt-1 text-xs text-slate-500 tabular-nums">
                              {contract.port} · {contract.allocatedVolume} {t.hero.tonUnit}
                            </p>
                          </div>
                          <div className="shrink-0 text-right">
                            <p className="font-mono text-xs font-bold text-slate-900 tabular-nums">
                              {formatUsd(contract.totalUsd)}
                            </p>
                            <p
                              className={`mt-1 text-[11px] font-semibold ${
                                st === 'completed'
                                  ? 'text-emerald-700'
                                  : st === 'draft'
                                    ? 'text-amber-700'
                                    : 'text-slate-700'
                              }`}
                            >
                              {def.shortLabel}
                            </p>
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {/* Selected Contract Detail */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 xl:col-span-7">
              {!activeContract ? (
                <div className="py-12 text-center text-sm text-slate-500">
                  {t.buyer.contracts.emptyDesc}
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
                    <div>
                      <p className="font-mono text-xs font-bold text-indo-red tabular-nums">
                        {activeContract.contractCode}
                        {activeContract.isSample ? ` · ${t.buyer.contracts.sampleTag}` : ''}
                      </p>
                      <h2 className="mt-1 font-display text-xl font-extrabold text-slate-900">
                        {activeContract.commodityName}
                      </h2>
                      <p className="mt-1 text-xs text-slate-500 tabular-nums">
                        {formatLocalizedDate(activeContract.createdAt, locale)} ·{' '}
                        {activeContract.port} ·{' '}
                        {translateTimelineOption(activeContract.timeline, locale)}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => downloadContractText(activeContract)}
                        className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-400 hover:bg-slate-50"
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Proforma</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenDocuments(activeContract.id)}
                        className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-indo-red hover:text-indo-red"
                      >
                        <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t.buyer.contracts.openDocsBtn}</span>
                      </button>
                    </div>
                  </div>

                  {/* 5-Stage Stepper */}
                  <div>
                    <p className="mb-3 text-xs font-semibold text-slate-700">
                      {t.buyer.contracts.stageLabel}
                    </p>
                    <ol className="grid grid-cols-5 gap-2">
                      {CONTRACT_STAGES.map((step, index) => {
                        const done = index < activeStageIdx;
                        const current = index === activeStageIdx;
                        const localized = getLocalizedStage(step.key, locale);
                        return (
                          <li key={step.key} className="space-y-1.5">
                            <div
                              className={`h-2 w-full rounded-full ${
                                done || current ? 'bg-indo-red' : 'bg-slate-100'
                              }`}
                            />
                            <p
                              className={`text-[11px] font-semibold leading-tight ${
                                current
                                  ? 'text-indo-red'
                                  : done
                                    ? 'text-slate-900'
                                    : 'text-slate-400'
                              }`}
                            >
                              {index + 1}. {localized.shortLabel}
                            </p>
                          </li>
                        );
                      })}
                    </ol>

                    <div className="mt-4 flex flex-col justify-between gap-4 rounded-xl bg-slate-50 p-4 sm:flex-row sm:items-center">
                      <div>
                        <p className="text-sm font-bold text-slate-900">{activeStageDef.label}</p>
                        <p className="mt-0.5 text-xs text-slate-600">{activeStageDef.description}</p>
                      </div>
                      {activeStageDef.nextActionLabel ? (
                        <button
                          type="button"
                          onClick={() => onAdvanceStage(activeContract.id)}
                          className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-indo-red px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-indo-red-dark"
                        >
                          <span>{activeStageDef.nextActionLabel}</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      ) : (
                        <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-emerald-700">
                          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                          <span>{activeStageDef.label}</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Summary Numbers */}
                  <div className="grid grid-cols-3 gap-4 border-y border-slate-100 py-4">
                    <div>
                      <p className="text-xs text-slate-500">{t.buyer.contracts.totalVolumeLabel}</p>
                      <p className="mt-1 font-display text-lg font-extrabold text-slate-900 tabular-nums">
                        {activeContract.allocatedVolume} {t.hero.tonUnit}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">{t.buyer.contracts.avgFobLabel}</p>
                      <p className="mt-1 font-display text-lg font-extrabold text-slate-900 tabular-nums">
                        {formatUsd(activeContract.weightedAvgFobPerTon)}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-slate-500">{t.buyer.contracts.estValueLabel}</p>
                      <p className="mt-1 font-display text-lg font-extrabold text-indo-red tabular-nums">
                        {formatUsd(activeContract.totalUsd)}
                      </p>
                    </div>
                  </div>

                  {/* Allocation Breakdown */}
                  <div>
                    <h3 className="mb-2 text-xs font-semibold text-slate-700">
                      {t.buyer.contracts.allocationHeading(activeContract.allocations.length)}
                    </h3>
                    <div className="overflow-x-auto">
                      <table className="w-full min-w-[420px] border-collapse text-left text-sm">
                        <thead>
                          <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                            <th className="py-2 pr-3">{t.buyer.contracts.colSupplier}</th>
                            <th className="py-2 pr-3">{t.buyer.contracts.colRegion}</th>
                            <th className="py-2 pr-3 text-right">{t.buyer.contracts.colVolume}</th>
                            <th className="py-2 text-right">{t.buyer.contracts.colSubtotal}</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {activeContract.allocations.map((line) => (
                            <tr key={line.id}>
                              <td className="py-2.5 pr-3">
                                <p className="font-medium text-slate-900">{line.code}</p>
                                <p className="text-xs text-slate-500 tabular-nums">
                                  {t.buyer.contracts.colScore} {line.score} ·{' '}
                                  {formatUsd(line.pricePerTon)}/{t.hero.tonUnit}
                                </p>
                              </td>
                              <td className="py-2.5 pr-3 text-xs text-slate-600">{line.region}</td>
                              <td className="py-2.5 pr-3 text-right font-mono text-xs font-semibold text-slate-900 tabular-nums">
                                {line.allocated} {t.hero.tonUnit}
                              </td>
                              <td className="py-2.5 text-right font-mono text-xs font-semibold text-slate-900 tabular-nums">
                                {formatUsd(line.subtotalUsd)}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
