import { type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  Cpu,
  GitMerge,
  Lock,
  RotateCcw,
} from 'lucide-react';
import type { Commodity, LockedAllocation } from '../data/commodities';
import {
  formatUsd,
  getCommodityAvailableStock,
  type MatchingPriority,
  type RfqMatchResult,
} from '../utils/matching';

interface RfqSectionProps {
  commodities: Commodity[];
  selectedCommodityId: string;
  volumeInput: string;
  timeline: string;
  port: string;
  priority: MatchingPriority;
  formError: string | null;
  matchResult: RfqMatchResult | null;
  lockedAllocations: LockedAllocation[];
  isBuyerAuthenticated?: boolean;
  onCommodityChange: (id: string) => void;
  onVolumeChange: (val: string) => void;
  onTimelineChange: (val: string) => void;
  onPortChange: (val: string) => void;
  onPriorityChange: (priority: MatchingPriority) => void;
  onSubmitMatch: () => void;
  onLockAllocation: () => void;
  onResetSimulations: () => void;
}

export function RfqSection({
  commodities,
  selectedCommodityId,
  volumeInput,
  timeline,
  port,
  priority,
  formError,
  matchResult,
  lockedAllocations,
  isBuyerAuthenticated = true,
  onCommodityChange,
  onVolumeChange,
  onTimelineChange,
  onPortChange,
  onPriorityChange,
  onSubmitMatch,
  onLockAllocation,
  onResetSimulations,
}: RfqSectionProps) {
  function handleFormSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    onSubmitMatch();
  }

  return (
    <section id="rfq" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-16 sm:px-6 md:py-20 lg:px-8">
      <div className="relative overflow-hidden rounded-3xl bg-slate-900 p-6 text-white sm:p-10 lg:p-12">
        {/* Garis aksen merah putih tipis di atas */}
        <div
          className="absolute left-0 top-0 h-1.5 w-full bg-gradient-to-r from-indo-red via-indo-red to-white"
          aria-hidden="true"
        />

        <div className="relative z-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* Form RFQ */}
          <div className="space-y-6 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold text-rose-400">Auto-Matching Engine</p>
              <h2 className="mt-1 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
                Ajukan RFQ &amp; Pencocokan Otomatis
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Masukkan kebutuhan komoditas dan volume Anda. Mesin akan mencocokkan stok
                terverifikasi terbaik, serta mengaktifkan skema{' '}
                <strong className="font-semibold text-white">split-order</strong> jika volume
                melebihi kapasitas satu pemasok.
              </p>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-4" noValidate>
              <div>
                <label
                  htmlFor="rfq-commodity"
                  className="mb-1.5 block text-xs font-semibold text-slate-300"
                >
                  Pilih Komoditas
                </label>
                <div className="relative">
                  <select
                    id="rfq-commodity"
                    value={selectedCommodityId}
                    onChange={(e) => onCommodityChange(e.target.value)}
                    className="min-h-[44px] w-full appearance-none rounded-lg border border-slate-700 bg-slate-800 py-2.5 pl-4 pr-10 text-sm text-white transition-colors focus:border-indo-red focus:outline-none focus:ring-2 focus:ring-indo-red/40"
                  >
                    {commodities.map((c) => {
                      const available = getCommodityAvailableStock(c);
                      return (
                        <option key={c.id} value={c.id}>
                          {c.name} (Stok: {available} Ton · MOQ {c.moq}T)
                        </option>
                      );
                    })}
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="rfq-volume"
                    className="mb-1.5 block text-xs font-semibold text-slate-300"
                  >
                    Volume (Ton)
                  </label>
                  <input
                    id="rfq-volume"
                    type="number"
                    min={1}
                    max={500}
                    step={1}
                    value={volumeInput}
                    onChange={(e) => onVolumeChange(e.target.value)}
                    placeholder="Contoh: 45"
                    className="min-h-[44px] w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-2.5 font-mono text-sm text-white tabular-nums transition-colors placeholder:text-slate-500 focus:border-indo-red focus:outline-none focus:ring-2 focus:ring-indo-red/40"
                    required
                  />
                </div>
                <div>
                  <label
                    htmlFor="rfq-timeline"
                    className="mb-1.5 block text-xs font-semibold text-slate-300"
                  >
                    Target Kirim
                  </label>
                  <div className="relative">
                    <select
                      id="rfq-timeline"
                      value={timeline}
                      onChange={(e) => onTimelineChange(e.target.value)}
                      className="min-h-[44px] w-full appearance-none rounded-lg border border-slate-700 bg-slate-800 py-2.5 pl-4 pr-10 text-sm text-white transition-colors focus:border-indo-red focus:outline-none focus:ring-2 focus:ring-indo-red/40"
                    >
                      <option value="14 Hari">Segera (14 Hari)</option>
                      <option value="30 Hari">Standar (30 Hari)</option>
                      <option value="60 Hari">Kontrak (60 Hari)</option>
                    </select>
                    <ChevronDown
                      className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </div>

              <div>
                <span className="mb-1.5 block text-xs font-semibold text-slate-300">
                  Prioritas Pencocokan
                </span>
                <div
                  role="group"
                  aria-label="Prioritas pencocokan pemasok"
                  className="grid grid-cols-2 gap-1 rounded-lg bg-slate-800 p-1"
                >
                  <button
                    type="button"
                    aria-pressed={priority === 'score'}
                    onClick={() => onPriorityChange('score')}
                    className={`min-h-[38px] cursor-pointer whitespace-nowrap rounded-md px-3 text-xs font-semibold transition-colors ${
                      priority === 'score'
                        ? 'bg-indo-red text-white'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Skor Tertinggi
                  </button>
                  <button
                    type="button"
                    aria-pressed={priority === 'price'}
                    onClick={() => onPriorityChange('price')}
                    className={`min-h-[38px] cursor-pointer whitespace-nowrap rounded-md px-3 text-xs font-semibold transition-colors ${
                      priority === 'price'
                        ? 'bg-indo-red text-white'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Harga Termurah
                  </button>
                </div>
              </div>

              <div>
                <label
                  htmlFor="rfq-port"
                  className="mb-1.5 block text-xs font-semibold text-slate-300"
                >
                  Pelabuhan Tujuan (Opsional)
                </label>
                <input
                  id="rfq-port"
                  type="text"
                  value={port}
                  onChange={(e) => onPortChange(e.target.value)}
                  placeholder="Contoh: Rotterdam, Jebel Ali, Shanghai"
                  className="min-h-[44px] w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-2.5 text-sm text-white transition-colors placeholder:text-slate-500 focus:border-indo-red focus:outline-none focus:ring-2 focus:ring-indo-red/40"
                />
              </div>

              {formError && (
                <p
                  role="alert"
                  className="flex items-center gap-2 rounded-lg border border-rose-500/40 bg-rose-500/15 px-3.5 py-2.5 text-xs font-medium text-rose-200"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{formError}</span>
                </p>
              )}

              {!isBuyerAuthenticated && (
                <p
                  data-testid="rfq-auth-notice"
                  className="flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-800/90 px-3.5 py-2.5 text-xs text-slate-300"
                >
                  <Lock className="h-3.5 w-3.5 shrink-0 text-rose-400" aria-hidden="true" />
                  <span>Masuk atau daftar akun Pembeli untuk mengajukan &amp; mengunci RFQ.</span>
                </p>
              )}

              <button
                type="submit"
                className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-indo-red px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-indo-red-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              >
                {isBuyerAuthenticated ? (
                  <>
                    <Cpu className="h-4 w-4" aria-hidden="true" />
                    <span>Cari Kecocokan Otomatis</span>
                  </>
                ) : (
                  <>
                    <Lock className="h-4 w-4" aria-hidden="true" />
                    <span>Masuk / Daftar &amp; Ajukan RFQ</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Hasil Pencocokan Otomatis */}
          <div className="lg:col-span-7">
            <div
              data-testid="rfq-result-panel"
              className="flex min-h-[360px] flex-col justify-center rounded-2xl border border-slate-700 bg-slate-800/75 p-6"
            >
              {!matchResult ? (
                <div className="py-10 text-center">
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-slate-700/70">
                    <GitMerge className="h-6 w-6 text-rose-400" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-white">
                    Siap Melakukan Pencocokan
                  </h3>
                  <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-300">
                    Atur komoditas dan volume di sebelah kiri (coba masukkan{' '}
                    <strong className="text-white">45 Ton</strong> pada Pala Biji Kering untuk
                    melihat skema <em>split-order</em> otomatis).
                  </p>
                </div>
              ) : (
                <div className="space-y-5">
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-700 pb-4">
                    <div>
                      <h3 className="font-display text-lg font-bold text-white">
                        Hasil Pencocokan: {matchResult.commodityName}
                      </h3>
                      <p className="mt-1 text-xs text-slate-300 tabular-nums">
                        Permintaan {matchResult.requestedVolume} Ton · Target{' '}
                        {matchResult.timeline} · Tujuan {matchResult.port}
                      </p>
                    </div>
                    <span
                      className={`text-xs font-semibold ${
                        matchResult.allocatedVolume === 0
                          ? 'text-rose-300'
                          : matchResult.isSplitOrder
                            ? 'text-amber-300'
                            : 'text-emerald-300'
                      }`}
                    >
                      {matchResult.allocatedVolume === 0
                        ? 'Stok Kosong'
                        : matchResult.isSplitOrder
                          ? 'Split-Order Aktif'
                          : 'Pemasok Tunggal Cocok'}
                    </span>
                  </div>

                  {matchResult.moqWarning && (
                    <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/35 bg-amber-500/10 p-3.5 text-xs text-amber-100">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
                      <span>{matchResult.moqWarning}</span>
                    </div>
                  )}

                  {matchResult.allocations.length > 0 && (
                    <div className="divide-y divide-slate-700/80 rounded-xl border border-slate-700 bg-slate-900/75">
                      {matchResult.allocations.map((line, index) => (
                        <div
                          key={line.id}
                          className="flex flex-col justify-between gap-2 p-4 sm:flex-row sm:items-center"
                        >
                          <div>
                            <p className="text-sm font-semibold text-white">
                              <span className="mr-2 font-mono text-rose-400">#{index + 1}</span>
                              {line.code}
                            </p>
                            <p className="mt-1 text-xs text-slate-300 tabular-nums">
                              {line.region} · Skor {line.score} · FOB{' '}
                              {formatUsd(line.pricePerTon)}/Ton
                            </p>
                          </div>
                          <div className="text-left sm:text-right">
                            <p className="font-mono text-base font-semibold text-white tabular-nums">
                              {line.allocated} Ton
                            </p>
                            <p className="font-mono text-xs text-slate-300 tabular-nums">
                              {formatUsd(line.subtotalUsd)}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Ringkasan Harga Tertimbang & Total Estimasi */}
                  {matchResult.allocatedVolume > 0 && (
                    <div className="grid grid-cols-2 gap-4 rounded-xl border border-slate-700/90 bg-slate-900/50 p-4">
                      <div>
                        <p className="text-xs text-slate-400">Rata-rata FOB Gabungan</p>
                        <p className="mt-1 font-mono text-lg font-semibold text-white tabular-nums">
                          {formatUsd(matchResult.weightedAvgFobPerTon)} / Ton
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-slate-400">Estimasi Nilai Kontrak</p>
                        <p className="mt-1 font-mono text-lg font-semibold text-emerald-300 tabular-nums">
                          {formatUsd(matchResult.totalUsd)}
                        </p>
                      </div>
                    </div>
                  )}

                  {matchResult.remainingVolume > 0 ? (
                    <div className="flex items-start gap-2.5 rounded-xl border border-rose-500/35 bg-rose-500/10 p-3.5 text-xs text-rose-100">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" aria-hidden="true" />
                      <span>
                        Kekurangan <strong>{matchResult.remainingVolume} Ton</strong> dari stok
                        gudang saat ini. Alokasi yang tersedia tetap dapat dikunci sementara
                        sisanya dibuka untuk pra-pesan (<em>pre-order</em>) pemasok Tier A.
                      </span>
                    </div>
                  ) : (
                    <div className="flex items-start gap-2.5 rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-3.5 text-xs text-emerald-100">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
                      <span>
                        100% volume ({matchResult.requestedVolume} Ton) terpenuhi dari stok
                        gudang terverifikasi. Siap dikunci dengan skema{' '}
                        <strong>Escrow</strong>.
                      </span>
                    </div>
                  )}

                  <button
                    type="button"
                    disabled={matchResult.allocatedVolume === 0}
                    onClick={onLockAllocation}
                    className={`inline-flex min-h-[42px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg px-4 py-2.5 text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 sm:text-sm ${
                      matchResult.allocatedVolume === 0
                        ? 'cursor-not-allowed bg-slate-700 text-slate-400'
                        : 'cursor-pointer bg-white text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    <Lock className="h-4 w-4" aria-hidden="true" />
                    <span>Kunci Alokasi &amp; Buat Kontrak Digital</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Daftar Draf Kontrak Terkunci (muncul saat ada alokasi nyata) */}
      {lockedAllocations.length > 0 && (
        <div
          data-testid="locked-contracts-list"
          className="mt-8 rounded-2xl border border-slate-200 bg-white p-6"
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-lg font-bold text-slate-900">
                Draf Kontrak Digital Terkunci ({lockedAllocations.length})
              </h3>
              <p className="text-xs text-slate-500">
                Stok katalog telah dikurangi sesuai alokasi tersimpan di perangkat ini.
              </p>
            </div>
            <button
              type="button"
              onClick={onResetSimulations}
              className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-indo-red hover:text-indo-red"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset Stok Simulasi</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                  <th className="py-2.5 pr-4">No. Draf</th>
                  <th className="py-2.5 pr-4">Komoditas</th>
                  <th className="py-2.5 pr-4">Skema</th>
                  <th className="py-2.5 pr-4">Tujuan &amp; Target</th>
                  <th className="py-2.5 pr-4 text-right">Volume</th>
                  <th className="py-2.5 text-right">Estimasi FOB</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {lockedAllocations.map((contract) => (
                  <tr key={contract.id} className="hover:bg-slate-50/70">
                    <td className="py-3 pr-4 font-mono text-xs font-semibold text-slate-900 tabular-nums">
                      {contract.contractCode}
                    </td>
                    <td className="py-3 pr-4 font-medium text-slate-900">
                      {contract.commodityName}
                    </td>
                    <td className="py-3 pr-4 text-xs text-slate-600">
                      {contract.isSplitOrder
                        ? `Split-Order (${contract.allocations.length} pemasok)`
                        : 'Pemasok Tunggal'}
                    </td>
                    <td className="py-3 pr-4 text-xs text-slate-600">
                      {contract.port} · {contract.timeline}
                    </td>
                    <td className="py-3 pr-4 text-right font-mono text-xs font-semibold text-slate-900 tabular-nums">
                      {contract.allocatedVolume} Ton
                    </td>
                    <td className="py-3 text-right font-mono text-xs font-semibold text-emerald-700 tabular-nums">
                      {formatUsd(contract.totalUsd)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
}
