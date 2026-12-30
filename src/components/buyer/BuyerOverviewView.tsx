import {
  ArrowRight,
  CheckCircle2,
  Clock,
  FilePlus2,
  FileText,
  Package,
  ShieldCheck,
} from 'lucide-react';
import type { Commodity, ContractStage, LockedAllocation } from '../../data/commodities';
import { formatUsd, getCommodityAvailableStock } from '../../utils/matching';
import {
  CONTRACT_STAGES,
  computeBuyerSummary,
  formatShortDate,
  getContractProgressPercent,
  getContractStage,
  getStageDefinition,
} from '../../utils/buyerConsole';

export type BuyerTab =
  | 'overview'
  | 'catalog'
  | 'rfq'
  | 'contracts'
  | 'documents'
  | 'favorites';

interface BuyerOverviewViewProps {
  buyerEmail: string;
  commodities: Commodity[];
  contracts: LockedAllocation[];
  favoriteIds: string[];
  onNavigateTab: (tab: BuyerTab) => void;
  onStartRfq: (commodityId: string) => void;
  onSelectContract: (contractId: string) => void;
  onLoadSampleContracts: () => void;
}

export function BuyerOverviewView({
  buyerEmail,
  commodities,
  contracts,
  favoriteIds,
  onNavigateTab,
  onStartRfq,
  onSelectContract,
  onLoadSampleContracts,
}: BuyerOverviewViewProps) {
  const summary = computeBuyerSummary(contracts);
  const displayName = buyerEmail.split('@')[0] || 'Pembeli';
  const spotlightCommodities = commodities.slice(0, 3);
  const recentContracts = contracts.slice(0, 5);

  const stageColorText: Record<ContractStage, string> = {
    draft: 'text-amber-700',
    escrow: 'text-sky-700',
    inspection: 'text-indigo-700',
    shipping: 'text-emerald-700',
    completed: 'text-slate-600',
  };

  return (
    <div className="space-y-6">
      {/* Header sambutan sederhana */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-medium text-slate-500">
            Workspace Pembeli Internasional · Akun Simulasi
          </p>
          <h1 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-slate-900">
            Selamat datang, {displayName}
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Kelola pengadaan komoditas ekspor, pantau alokasi split-order, dan verifikasi dokumen
            dalam satu layar.
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => onNavigateTab('catalog')}
            className="inline-flex min-h-[40px] cursor-pointer items-center justify-center whitespace-nowrap rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50"
          >
            Lihat Katalog
          </button>
          <button
            type="button"
            onClick={() => onNavigateTab('rfq')}
            className="inline-flex min-h-[40px] cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-indo-red px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-indo-red-dark"
          >
            <span>Buat RFQ Baru</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* 4-column KPI strip with hairline dividers */}
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 lg:grid-cols-4">
        <div className="bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Kontrak Aktif</p>
          <p className="mt-2 font-display text-2xl font-extrabold tracking-tight text-slate-900 tabular-nums">
            {summary.activeContracts}
          </p>
          <p className="mt-1 text-xs text-slate-500 tabular-nums">
            {summary.awaitingEscrowCount} menunggu escrow
          </p>
        </div>
        <div className="bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Dana Terlindungi Escrow</p>
          <p className="mt-2 font-display text-2xl font-extrabold tracking-tight text-slate-900 tabular-nums">
            {formatUsd(summary.escrowProtectedUsd)}
          </p>
          <p className="mt-1 text-xs text-emerald-700">Escrow · Inspeksi · Kirim</p>
        </div>
        <div className="bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Total Volume Terkontrak</p>
          <p className="mt-2 font-display text-2xl font-extrabold tracking-tight text-slate-900 tabular-nums">
            {summary.totalVolumeTon} Ton
          </p>
          <p className="mt-1 text-xs text-slate-500 tabular-nums">
            {summary.totalContracts} total transaksi
          </p>
        </div>
        <div className="bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Komoditas Favorit</p>
          <p className="mt-2 font-display text-2xl font-extrabold tracking-tight text-slate-900 tabular-nums">
            {favoriteIds.length}
          </p>
          <button
            type="button"
            onClick={() => onNavigateTab('favorites')}
            className="mt-1 cursor-pointer text-xs font-medium text-indo-red hover:underline"
          >
            Buka daftar simpan
          </button>
        </div>
      </div>

      {/* Ringkasan Alur / Pipeline Tahapan */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
          <div>
            <h2 className="font-display text-base font-bold text-slate-900">
              Alur Pengadaan Ekspor Anda
            </h2>
            <p className="text-xs text-slate-500">
              Distribusi kontrak berdasarkan tahap transaksi saat ini.
            </p>
          </div>
          {contracts.length > 0 && (
            <button
              type="button"
              onClick={() => onNavigateTab('contracts')}
              className="cursor-pointer whitespace-nowrap text-xs font-semibold text-indo-red hover:underline"
            >
              Kelola Semua Kontrak →
            </button>
          )}
        </div>

        <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-5">
          {CONTRACT_STAGES.map((stage, idx) => {
            const count = summary.stageCounts[stage.key];
            return (
              <div key={stage.key} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="font-medium text-slate-700">
                    {idx + 1}. {stage.shortLabel}
                  </span>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    {count}
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      count > 0 ? 'bg-indo-red' : 'bg-transparent'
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

      {/* Konten Utama: Kontrak Terbaru + Perlu Tindakan */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-8">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="font-display text-base font-bold text-slate-900">
              Transaksi &amp; Kontrak Terbaru
            </h2>
            {contracts.length > 0 && (
              <span className="text-xs text-slate-500 tabular-nums">
                {recentContracts.length} dari {contracts.length}
              </span>
            )}
          </div>

          {contracts.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50/70 px-6 py-10 text-center">
              <Package className="h-8 w-8 text-slate-400" aria-hidden="true" />
              <h3 className="mt-3 font-display text-base font-bold text-slate-900">
                Belum ada kontrak aktif
              </h3>
              <p className="mt-1 max-w-md text-sm text-slate-600">
                Ajukan permintaan RFQ pertama Anda untuk mengunci stok gudang terverifikasi, atau
                muat 2 contoh kontrak untuk melihat alur pelacakan.
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onNavigateTab('rfq')}
                  className="inline-flex min-h-[40px] cursor-pointer items-center justify-center rounded-lg bg-indo-red px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-indo-red-dark"
                >
                  Buat RFQ Pertama
                </button>
                <button
                  type="button"
                  onClick={onLoadSampleContracts}
                  className="inline-flex min-h-[40px] cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-indo-red hover:text-indo-red"
                >
                  <FilePlus2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Muat 2 Contoh Kontrak</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                    <th className="py-2.5 pr-4">Kontrak</th>
                    <th className="py-2.5 pr-4">Komoditas</th>
                    <th className="py-2.5 pr-4">Tahap</th>
                    <th className="py-2.5 pr-4 text-right">Volume</th>
                    <th className="py-2.5 text-right">Nilai FOB</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {recentContracts.map((contract) => {
                    const stage = getContractStage(contract);
                    const def = getStageDefinition(stage);
                    const pct = getContractProgressPercent(stage);
                    return (
                      <tr
                        key={contract.id}
                        className="transition-colors hover:bg-slate-50/80"
                      >
                        <td className="py-3 pr-4">
                          <button
                            type="button"
                            onClick={() => onSelectContract(contract.id)}
                            className="cursor-pointer text-left font-mono text-xs font-semibold text-indo-red hover:underline tabular-nums"
                          >
                            {contract.contractCode}
                          </button>
                          <p className="text-[11px] text-slate-500">
                            {formatShortDate(contract.createdAt)}
                            {contract.isSample ? ' · Contoh' : ''}
                          </p>
                        </td>
                        <td className="py-3 pr-4">
                          <p className="font-medium text-slate-900">{contract.commodityName}</p>
                          <p className="text-xs text-slate-500">{contract.port}</p>
                        </td>
                        <td className="py-3 pr-4">
                          <span className={`text-xs font-semibold ${stageColorText[stage]}`}>
                            {def.shortLabel}
                          </span>
                          <p className="text-[11px] text-slate-500 tabular-nums">{pct}% selesai</p>
                        </td>
                        <td className="py-3 pr-4 text-right font-mono text-xs font-semibold text-slate-900 tabular-nums">
                          {contract.allocatedVolume} T
                        </td>
                        <td className="py-3 text-right font-mono text-xs font-semibold text-slate-900 tabular-nums">
                          {formatUsd(contract.totalUsd)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Checklist Tindakan Cepat */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-4">
          <h2 className="font-display text-base font-bold text-slate-900">
            Fokus Tindakan
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Prioritas ringkas agar pengiriman berjalan tepat waktu.
          </p>

          <ul className="mt-4 divide-y divide-slate-100 text-sm">
            <li className="flex items-start gap-3 py-3">
              <Clock
                className={`mt-0.5 h-4 w-4 shrink-0 ${
                  summary.awaitingEscrowCount > 0 ? 'text-amber-600' : 'text-slate-400'
                }`}
                aria-hidden="true"
              />
              <div className="min-w-0 flex-1">
                <p className="font-medium text-slate-900">
                  {summary.awaitingEscrowCount > 0
                    ? `${summary.awaitingEscrowCount} draf menunggu deposit Escrow`
                    : 'Tidak ada draf tertunda'}
                </p>
                <p className="mt-0.5 text-xs text-slate-500">
                  Setor escrow simulasi untuk memicu inspeksi mutu pemasok.
                </p>
              </div>
            </li>

            <li className="flex items-start gap-3 py-3">
              <FileText className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
              <div className="min-w-0 flex-1">
                <p className="font-medium text-slate-900">Brankas Dokumen Ekspor</p>
                <p className="mt-0.5 text-xs text-slate-500">
                  Proforma Invoice, COA, PEB, COO, dan B/L otomatis terbuka per tahap.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigateTab('documents')}
                  className="mt-1.5 cursor-pointer text-xs font-semibold text-indo-red hover:underline"
                >
                  Cek Dokumen →
                </button>
              </div>
            </li>

            <li className="flex items-start gap-3 py-3">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
              <div className="min-w-0 flex-1">
                <p className="font-medium text-slate-900">Jaminan Pemasok Tier A</p>
                <p className="mt-0.5 text-xs text-slate-500">
                  Seluruh harga dan stok di katalog berasal dari pemasok lolos audit KYB.
                </p>
              </div>
            </li>

            {summary.completedContracts > 0 && (
              <li className="flex items-start gap-3 py-3">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-slate-900 tabular-nums">
                    {summary.completedContracts} pengapalan selesai
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Seluruh dana diteruskan dan arsip dokumen tersedia.
                  </p>
                </div>
              </li>
            )}
          </ul>
        </div>
      </div>

      {/* Pilihan Cepat Komoditas Ekspor */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-base font-bold text-slate-900">
              Pemesanan Cepat Komoditas Unggulan
            </h2>
            <p className="text-xs text-slate-500">
              Pilih langsung untuk menghitung alokasi RFQ dan estimasi FOB.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab('catalog')}
            className="cursor-pointer whitespace-nowrap text-xs font-semibold text-indo-red hover:underline"
          >
            Semua Komoditas ({commodities.length}) →
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {spotlightCommodities.map((item) => {
            const stock = getCommodityAvailableStock(item);
            return (
              <div
                key={item.id}
                className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-colors hover:border-slate-300"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
                  <img
                    src={item.imageUrl}
                    alt={item.imageAlt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <p className="text-[11px] font-medium text-slate-500">
                    {item.category} · HS {item.hsCode}
                  </p>
                  <h3 className="mt-1 font-display text-sm font-bold text-slate-900">
                    {item.name}
                  </h3>
                  <div className="mt-2 flex items-baseline justify-between gap-2">
                    <span className="font-mono text-sm font-bold text-indo-red tabular-nums">
                      {formatUsd(item.priceFobPerTon)}
                      <span className="font-sans text-xs font-normal text-slate-500"> / Ton</span>
                    </span>
                    <span className="font-mono text-xs text-slate-600 tabular-nums">
                      Stok {stock} T
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onStartRfq(item.id)}
                    className="mt-4 min-h-[38px] w-full cursor-pointer whitespace-nowrap rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-indo-red"
                  >
                    Ajukan RFQ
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
