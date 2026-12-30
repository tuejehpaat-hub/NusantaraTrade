import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Download,
  FilePlus2,
  Package,
  Search,
} from 'lucide-react';
import type { ContractStage, LockedAllocation } from '../../data/commodities';
import { formatUsd } from '../../utils/matching';
import {
  CONTRACT_STAGES,
  filterBuyerContracts,
  formatShortDate,
  getContractStage,
  getNextContractStage,
  getStageDefinition,
  getStageIndex,
} from '../../utils/buyerConsole';
import { buildAllocationManifestText } from '../../utils/partnerConsole';

interface PartnerOrdersViewProps {
  contracts: LockedAllocation[];
  selectedOrderId: string | null;
  onSelectOrder: (contractId: string) => void;
  onAdvanceStage: (contractId: string) => void;
  onLoadSampleOrders: () => void;
}

const FILTER_TABS: Array<{ value: 'all' | ContractStage; label: string }> = [
  { value: 'all', label: 'Semua' },
  { value: 'draft', label: 'Draf' },
  { value: 'escrow', label: 'Escrow' },
  { value: 'inspection', label: 'Inspeksi' },
  { value: 'shipping', label: 'Pengapalan' },
  { value: 'completed', label: 'Selesai' },
];

const NEXT_ACTION_LABELS: Partial<Record<ContractStage, string>> = {
  draft: 'Simulasi Escrow Masuk',
  escrow: 'Konfirmasi Siap Inspeksi',
  inspection: 'Konfirmasi Pengapalan & B/L',
  shipping: 'Selesaikan Pengiriman',
};

export function PartnerOrdersView({
  contracts,
  selectedOrderId,
  onSelectOrder,
  onAdvanceStage,
  onLoadSampleOrders,
}: PartnerOrdersViewProps) {
  const [stageFilter, setStageFilter] = useState<'all' | ContractStage>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredOrders = filterBuyerContracts(contracts, stageFilter, searchQuery);
  const activeOrder =
    filteredOrders.find((c) => c.id === selectedOrderId) ??
    filteredOrders[0] ??
    null;

  function handleDownloadManifest(order: LockedAllocation) {
    const content = buildAllocationManifestText(order);
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Manifest-${order.contractCode}.txt`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold tracking-tight text-slate-900">
          Pesanan &amp; Alokasi Split-Order
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Tinjau rincian alokasi per gudang dan perbarui progres pengapalan. Perubahan status
          langsung tampil di Buyer Console pembeli.
        </p>
      </div>

      {contracts.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-white px-6 py-16 text-center">
          <Package className="h-10 w-10 text-slate-300" aria-hidden="true" />
          <h2 className="mt-3 font-display text-lg font-bold text-slate-900">
            Belum ada pesanan kontrak
          </h2>
          <p className="mt-1 max-w-md text-sm text-slate-600">
            Begitu pembeli mengunci alokasi RFQ, rincian pengemasan dan pengiriman per gudang akan
            tampil di sini.
          </p>
          <button
            type="button"
            onClick={onLoadSampleOrders}
            className="mt-5 inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg bg-indo-red px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indo-red-dark"
          >
            <FilePlus2 className="h-4 w-4" aria-hidden="true" />
            <span>Muat 2 Contoh Pesanan</span>
          </button>
        </div>
      ) : (
        <>
          {/* Filters */}
          <div className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 lg:flex-row lg:items-center">
            <div className="relative flex-1 lg:max-w-xs">
              <label htmlFor="partner-orders-search" className="sr-only">
                Cari nomor kontrak, komoditas, atau pelabuhan tujuan
              </label>
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="partner-orders-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari kode kontrak / tujuan..."
                className="min-h-[40px] w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indo-red focus:outline-none focus:ring-2 focus:ring-indo-red/20"
              />
            </div>

            <div
              role="group"
              aria-label="Filter tahap pesanan"
              className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1"
            >
              {FILTER_TABS.map((tab) => {
                const isActive = stageFilter === tab.value;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setStageFilter(tab.value)}
                    className={`min-h-[34px] cursor-pointer whitespace-nowrap rounded-md px-3 text-xs font-semibold transition-colors ${
                      isActive
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
            {/* List */}
            <div className="divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-200 bg-white lg:col-span-5">
              {filteredOrders.length === 0 ? (
                <div className="px-6 py-10 text-center text-sm text-slate-500">
                  Tidak ada pesanan yang cocok dengan filter.
                </div>
              ) : (
                filteredOrders.map((order) => {
                  const stage = getContractStage(order);
                  const def = getStageDefinition(stage);
                  const isSelected = activeOrder?.id === order.id;

                  return (
                    <button
                      key={order.id}
                      type="button"
                      onClick={() => onSelectOrder(order.id)}
                      className={`block w-full cursor-pointer p-4 text-left ${
                        isSelected ? 'bg-slate-900 text-white' : 'bg-white hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`font-mono text-xs font-bold tabular-nums ${
                            isSelected ? 'text-rose-300' : 'text-indo-red'
                          }`}
                        >
                          {order.contractCode}
                        </span>
                        <span
                          className={`text-[11px] font-semibold ${
                            isSelected ? 'text-slate-200' : 'text-slate-600'
                          }`}
                        >
                          {def.shortLabel}
                        </span>
                      </div>
                      <p
                        className={`mt-1 font-display text-sm font-bold ${
                          isSelected ? 'text-white' : 'text-slate-900'
                        }`}
                      >
                        {order.commodityName}
                      </p>
                      <div
                        className={`mt-1.5 flex items-center justify-between text-xs tabular-nums ${
                          isSelected ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        <span>
                          {order.allocatedVolume} T · {order.port}
                        </span>
                        <span className="font-mono font-semibold">
                          {formatUsd(order.totalUsd)}
                        </span>
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            {/* Detail Panel */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7">
              {!activeOrder ? (
                <div className="py-12 text-center text-sm text-slate-500">
                  Pilih pesanan di sebelah kiri untuk melihat rincian alokasi.
                </div>
              ) : (() => {
                const currentStage = getContractStage(activeOrder);
                const currentIdx = getStageIndex(currentStage);
                const nextStage = getNextContractStage(currentStage);
                const actionLabel = NEXT_ACTION_LABELS[currentStage];

                return (
                  <div className="space-y-6">
                    <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
                      <div>
                        <p className="font-mono text-xs font-bold text-indo-red tabular-nums">
                          {activeOrder.contractCode} · {formatShortDate(activeOrder.createdAt)}
                        </p>
                        <h2 className="mt-1 font-display text-xl font-extrabold text-slate-900">
                          {activeOrder.commodityName}
                        </h2>
                        <p className="mt-0.5 text-xs text-slate-500">
                          Tujuan {activeOrder.port} · Target {activeOrder.timeline} ·{' '}
                          {activeOrder.isSplitOrder
                            ? `Split-Order (${activeOrder.allocations.length} gudang)`
                            : 'Gudang Tunggal'}
                        </p>
                      </div>

                      <div className="text-left sm:text-right">
                        <p className="text-xs text-slate-500">Total Nilai FOB</p>
                        <p className="font-display text-2xl font-extrabold text-slate-900 tabular-nums">
                          {formatUsd(activeOrder.totalUsd)}
                        </p>
                        <p className="font-mono text-xs text-slate-500 tabular-nums">
                          {activeOrder.allocatedVolume} Ton @{' '}
                          {formatUsd(activeOrder.weightedAvgFobPerTon)}/T
                        </p>
                      </div>
                    </div>

                    {/* 5-Stage Progress */}
                    <div>
                      <p className="mb-3 text-xs font-bold text-slate-700">
                        Progres Pemenuhan Pesanan
                      </p>
                      <div className="grid grid-cols-5 gap-2">
                        {CONTRACT_STAGES.map((st, idx) => {
                          const done = idx <= currentIdx;
                          return (
                            <div key={st.key} className="space-y-1.5">
                              <div
                                className={`h-1.5 rounded-full ${
                                  done ? 'bg-indo-red' : 'bg-slate-200'
                                }`}
                              />
                              <p
                                className={`text-[11px] font-medium ${
                                  done ? 'text-slate-900' : 'text-slate-400'
                                }`}
                              >
                                {st.shortLabel}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Allocation Breakdown Table */}
                    <div>
                      <h3 className="mb-2.5 text-xs font-bold text-slate-700">
                        Rincian Alokasi Gudang Pemasok
                      </h3>
                      <div className="overflow-x-auto rounded-xl border border-slate-200">
                        <table className="w-full border-collapse text-left text-xs">
                          <thead className="bg-slate-50 text-slate-500">
                            <tr>
                              <th className="px-3.5 py-2.5 font-semibold">ID Gudang</th>
                              <th className="px-3.5 py-2.5 font-semibold">Sentra</th>
                              <th className="px-3.5 py-2.5 text-right font-semibold">Volume</th>
                              <th className="px-3.5 py-2.5 text-right font-semibold">FOB/Ton</th>
                              <th className="px-3.5 py-2.5 text-right font-semibold">Subtotal</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {activeOrder.allocations.map((line) => (
                              <tr key={line.id}>
                                <td className="px-3.5 py-2.5 font-mono font-semibold text-slate-900 tabular-nums">
                                  #{line.id}
                                </td>
                                <td className="px-3.5 py-2.5 text-slate-600">{line.region}</td>
                                <td className="px-3.5 py-2.5 text-right font-mono font-semibold text-slate-900 tabular-nums">
                                  {line.allocated} T
                                </td>
                                <td className="px-3.5 py-2.5 text-right font-mono text-slate-600 tabular-nums">
                                  {formatUsd(line.pricePerTon)}
                                </td>
                                <td className="px-3.5 py-2.5 text-right font-mono font-semibold text-emerald-700 tabular-nums">
                                  {formatUsd(line.subtotalUsd)}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap items-center gap-2.5 border-t border-slate-100 pt-4">
                      {nextStage && actionLabel ? (
                        <button
                          type="button"
                          onClick={() => onAdvanceStage(activeOrder.id)}
                          className="inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-indo-red px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-indo-red-dark"
                        >
                          <span>{actionLabel}</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700">
                          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                          <span>Pesanan Selesai &amp; Escrow Cair</span>
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={() => handleDownloadManifest(activeOrder)}
                        className="inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:border-slate-900 hover:text-slate-900"
                      >
                        <Download className="h-4 w-4" aria-hidden="true" />
                        <span>Unduh Manifest</span>
                      </button>
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
