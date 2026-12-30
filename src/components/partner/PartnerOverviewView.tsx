import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  FilePlus2,
  Package,
  ShieldCheck,
} from 'lucide-react';
import type {
  Commodity,
  ContractStage,
  LockedAllocation,
  PartnerRole,
} from '../../data/commodities';
import { formatUsd, getCommodityAvailableStock } from '../../utils/matching';
import {
  CONTRACT_STAGES,
  getContractStage,
} from '../../utils/buyerConsole';
import {
  computePartnerSummary,
  type KybDocumentRecord,
  type PartnerTab,
} from '../../utils/partnerConsole';
import {
  formatLocalizedDate,
  getLocalizedStage,
  translateCategory,
  translateRoleShort,
} from '../../utils/i18n';
import { useI18n } from '../../context/I18nContext';

interface PartnerOverviewViewProps {
  partnerEmail: string;
  partnerRole: PartnerRole;
  companyName?: string;
  commodities: Commodity[];
  contracts: LockedAllocation[];
  kybDocs: KybDocumentRecord[];
  onNavigateTab: (tab: PartnerTab) => void;
  onSelectOrder: (contractId: string) => void;
  onLoadSampleOrders: () => void;
}

export function PartnerOverviewView({
  partnerEmail,
  partnerRole,
  companyName,
  commodities,
  contracts,
  kybDocs,
  onNavigateTab,
  onSelectOrder,
  onLoadSampleOrders,
}: PartnerOverviewViewProps) {
  const { locale, t } = useI18n();
  const summary = computePartnerSummary(commodities, contracts);
  const displayName = companyName || partnerEmail.split('@')[0] || 'Mitra';
  const roleLabel = translateRoleShort(partnerRole, locale);
  const isAuditor = partnerRole === 'Auditor / Regulator';
  const recentOrders = contracts.slice(0, 5);
  const spotlightCommodities = commodities.slice(0, 3);
  const verifiedDocsCount = kybDocs.filter((d) => d.status === 'verified').length;
  const pendingDocsCount = kybDocs.filter((d) => d.status !== 'verified').length;

  const stageColorText: Record<ContractStage, string> = {
    draft: 'text-amber-700',
    escrow: 'text-sky-700',
    inspection: 'text-indigo-700',
    shipping: 'text-emerald-700',
    completed: 'text-slate-600',
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-medium text-slate-500">
            {t.partner.overview.eyebrow(roleLabel)}
          </p>
          <h1 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-slate-900">
            {t.partner.overview.title(displayName)}
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            {isAuditor
              ? t.partner.overview.subtitleAuditor
              : t.partner.overview.subtitleSupplier}
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => onNavigateTab('kyb')}
            className="inline-flex min-h-[40px] cursor-pointer items-center justify-center whitespace-nowrap rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50"
          >
            {t.partner.overview.verifyKybBtn}
          </button>
          <button
            type="button"
            onClick={() => onNavigateTab(isAuditor ? 'orders' : 'inventory')}
            className="inline-flex min-h-[40px] cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-indo-red px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-indo-red-dark"
          >
            <span>
              {isAuditor ? t.partner.overview.viewOrdersBtn : t.partner.overview.manageStockBtn}
            </span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* 4-column hairline KPI strip */}
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 lg:grid-cols-4">
        <div className="bg-white p-5">
          <p className="text-xs font-medium text-slate-500">
            {t.partner.overview.totalStockLabel}
          </p>
          <p className="mt-2 font-display text-2xl font-extrabold tracking-tight text-slate-900 tabular-nums">
            {summary.totalStockTon} {t.hero.tonUnit}
          </p>
          <p className="mt-1 text-xs text-slate-500 tabular-nums">
            {t.partner.overview.warehouseSlotsNote(summary.totalWarehouseSlots)}
          </p>
        </div>

        <div className="bg-white p-5">
          <p className="text-xs font-medium text-slate-500">
            {t.partner.overview.activeOrdersLabel}
          </p>
          <p className="mt-2 font-display text-2xl font-extrabold tracking-tight text-slate-900 tabular-nums">
            {summary.activeOrders}
          </p>
          <p className="mt-1 text-xs text-amber-700 tabular-nums">
            {t.partner.overview.incomingOrdersNote(contracts.length)}
          </p>
        </div>

        <div className="bg-white p-5">
          <p className="text-xs font-medium text-slate-500">
            {t.partner.overview.grossValueLabel}
          </p>
          <p className="mt-2 font-display text-2xl font-extrabold tracking-tight text-slate-900 tabular-nums">
            {formatUsd(summary.totalOrderValueUsd)}
          </p>
          <p className="mt-1 text-xs text-emerald-700">{t.partner.overview.splitOrdersNote}</p>
        </div>

        <div className="bg-white p-5">
          <p className="text-xs font-medium text-slate-500">
            {t.partner.overview.trustScoreLabel}
          </p>
          <p className="mt-2 font-display text-2xl font-extrabold tracking-tight text-slate-900 tabular-nums">
            {summary.avgTrustScore}/100
          </p>
          <p className="mt-1 text-xs text-slate-500 tabular-nums">
            {t.partner.overview.kybVerifiedNote(verifiedDocsCount, kybDocs.length)}
          </p>
        </div>
      </div>

      {/* Pipeline */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
          <div>
            <h2 className="font-display text-base font-bold text-slate-900">
              {t.partner.overview.pipelineTitle}
            </h2>
            <p className="text-xs text-slate-500">{t.partner.overview.pipelineSubtitle}</p>
          </div>
          {contracts.length > 0 && (
            <button
              type="button"
              onClick={() => onNavigateTab('orders')}
              className="cursor-pointer whitespace-nowrap text-xs font-semibold text-indo-red hover:underline"
            >
              {t.partner.overview.allOrdersBtn}
            </button>
          )}
        </div>

        <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-5">
          {CONTRACT_STAGES.map((stage, idx) => {
            const count = summary.stageCounts[stage.key];
            const localized = getLocalizedStage(stage.key, locale);
            return (
              <div key={stage.key} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="font-medium text-slate-700">
                    {idx + 1}. {localized.shortLabel}
                  </span>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    {count}
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      count > 0 ? 'bg-slate-900' : 'bg-transparent'
                    }`}
                    style={{
                      width:
                        contracts.length > 0
                          ? `${Math.max(count > 0 ? 18 : 0, Math.round((count / contracts.length) * 100))}%`
                          : '0%',
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Split */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-8">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="font-display text-base font-bold text-slate-900">
              {t.partner.overview.recentTitle}
            </h2>
            {contracts.length > 0 && (
              <span className="text-xs text-slate-500 tabular-nums">
                {recentOrders.length} / {contracts.length}
              </span>
            )}
          </div>

          {contracts.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50/70 px-6 py-10 text-center">
              <Package className="h-8 w-8 text-slate-400" aria-hidden="true" />
              <h3 className="mt-3 font-display text-base font-bold text-slate-900">
                {t.partner.overview.emptyTitle}
              </h3>
              <p className="mt-1 max-w-md text-sm text-slate-600">
                {t.partner.overview.emptyDesc}
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                <button
                  type="button"
                  onClick={onLoadSampleOrders}
                  className="inline-flex min-h-[40px] cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-indo-red px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-indo-red-dark"
                >
                  <FilePlus2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.partner.overview.loadSamplesBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateTab('inventory')}
                  className="inline-flex min-h-[40px] cursor-pointer items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-400"
                >
                  {t.partner.overview.manageStockBtn}
                </button>
              </div>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                    <th className="py-2.5 pr-4">{t.partner.overview.colContract}</th>
                    <th className="py-2.5 pr-4">{t.partner.overview.colCommodity}</th>
                    <th className="py-2.5 pr-4">{t.partner.overview.colStage}</th>
                    <th className="py-2.5 pr-4 text-right">{t.partner.overview.colVolume}</th>
                    <th className="py-2.5 text-right">{t.partner.overview.colValue}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {recentOrders.map((order) => {
                    const stage = getContractStage(order);
                    const def = getLocalizedStage(stage, locale);
                    return (
                      <tr key={order.id} className="transition-colors hover:bg-slate-50/80">
                        <td className="py-3 pr-4">
                          <button
                            type="button"
                            onClick={() => onSelectOrder(order.id)}
                            className="cursor-pointer text-left font-mono text-xs font-semibold text-indo-red hover:underline tabular-nums"
                          >
                            {order.contractCode}
                          </button>
                          <p className="text-[11px] text-slate-500">
                            {formatLocalizedDate(order.createdAt, locale)}
                            {order.isSample ? ` · ${t.partner.overview.sampleTag}` : ''}
                          </p>
                        </td>
                        <td className="py-3 pr-4">
                          <p className="font-medium text-slate-900">{order.commodityName}</p>
                          <p className="text-xs text-slate-500">
                            {order.isSplitOrder
                              ? t.partner.orders.splitTag(order.allocations.length)
                              : t.partner.orders.singleTag}{' '}
                            · {order.port}
                          </p>
                        </td>
                        <td className="py-3 pr-4">
                          <span className={`text-xs font-semibold ${stageColorText[stage]}`}>
                            {def.shortLabel}
                          </span>
                        </td>
                        <td className="py-3 pr-4 text-right font-mono text-xs font-semibold text-slate-900 tabular-nums">
                          {order.allocatedVolume} T
                        </td>
                        <td className="py-3 text-right font-mono text-xs font-semibold text-slate-900 tabular-nums">
                          {formatUsd(order.totalUsd)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Readiness Checklist */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-4">
          <h2 className="font-display text-base font-bold text-slate-900">
            {t.partner.overview.readinessTitle}
          </h2>
          <p className="mt-1 text-xs text-slate-500">{t.partner.overview.readinessSubtitle}</p>

          <ul className="mt-4 divide-y divide-slate-100 text-sm">
            <li className="flex items-start gap-3 py-3">
              <AlertTriangle
                className={`mt-0.5 h-4 w-4 shrink-0 ${
                  summary.lowStockCount > 0 ? 'text-amber-600' : 'text-slate-400'
                }`}
                aria-hidden="true"
              />
              <div className="min-w-0 flex-1">
                <p className="font-medium text-slate-900 tabular-nums">
                  {summary.lowStockCount > 0
                    ? t.partner.overview.stockLowWarning(summary.lowStockCount)
                    : t.partner.overview.stockHealthy(summary.totalWarehouseSlots)}
                </p>
                <p className="mt-0.5 text-xs text-slate-500">{t.partner.overview.stockLowDesc}</p>
                <button
                  type="button"
                  onClick={() => onNavigateTab('inventory')}
                  className="mt-1.5 cursor-pointer text-xs font-semibold text-indo-red hover:underline"
                >
                  {t.partner.overview.checkStockBtn}
                </button>
              </div>
            </li>

            <li className="flex items-start gap-3 py-3">
              <ClipboardCheck
                className={`mt-0.5 h-4 w-4 shrink-0 ${
                  pendingDocsCount > 0 ? 'text-sky-600' : 'text-emerald-600'
                }`}
                aria-hidden="true"
              />
              <div className="min-w-0 flex-1">
                <p className="font-medium text-slate-900 tabular-nums">
                  {pendingDocsCount > 0
                    ? t.partner.overview.kybPendingNote(pendingDocsCount)
                    : t.partner.overview.kybAllVerified}
                </p>
                <p className="mt-0.5 text-xs text-slate-500">
                  {t.partner.overview.kybVerifiedNote(verifiedDocsCount, kybDocs.length)}
                </p>
                <button
                  type="button"
                  onClick={() => onNavigateTab('kyb')}
                  className="mt-1.5 cursor-pointer text-xs font-semibold text-indo-red hover:underline"
                >
                  {t.partner.overview.openKybBtn}
                </button>
              </div>
            </li>

            <li className="flex items-start gap-3 py-3">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
              <div className="min-w-0 flex-1">
                <p className="font-medium text-slate-900">{t.partner.overview.escrowTitle}</p>
                <p className="mt-0.5 text-xs text-slate-500">{t.partner.overview.escrowDesc}</p>
              </div>
            </li>

            {summary.completedOrders > 0 && (
              <li className="flex items-start gap-3 py-3">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-slate-900 tabular-nums">
                    {t.partner.orders.escrowReleased}: {summary.completedOrders}
                  </p>
                </div>
              </li>
            )}
          </ul>
        </div>
      </div>

      {/* Commodity Spotlight */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-base font-bold text-slate-900">
              {t.partner.inventory.title}
            </h2>
            <p className="text-xs text-slate-500">{t.partner.inventory.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab('inventory')}
            className="cursor-pointer whitespace-nowrap text-xs font-semibold text-indo-red hover:underline"
          >
            {t.partner.overview.manageStockBtn} ({summary.totalWarehouseSlots}) →
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {spotlightCommodities.map((item) => {
            const stock = getCommodityAvailableStock(item);
            return (
              <div
                key={item.id}
                className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <img
                    src={item.imageUrl}
                    alt={item.imageAlt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <p className="text-[11px] font-medium text-slate-500">
                    {translateCategory(item.category, locale)} · HS {item.hsCode} ·{' '}
                    {t.partner.inventory.warehouseCount(item.suppliers.length)}
                  </p>
                  <h3 className="mt-1 font-display text-sm font-bold text-slate-900">
                    {item.name}
                  </h3>
                  <div className="mt-2 flex items-baseline justify-between gap-2">
                    <span className="font-mono text-sm font-bold text-slate-900 tabular-nums">
                      {formatUsd(item.priceFobPerTon)}
                      <span className="font-sans text-xs font-normal text-slate-500">
                        {' '}
                        {t.catalog.perTonFob}
                      </span>
                    </span>
                    <span className="font-mono text-xs font-semibold text-emerald-700 tabular-nums">
                      {stock} T
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigateTab('inventory')}
                    className="mt-4 min-h-[38px] w-full cursor-pointer whitespace-nowrap rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-slate-900 hover:bg-slate-900 hover:text-white"
                  >
                    {t.partner.overview.manageStockBtn}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
