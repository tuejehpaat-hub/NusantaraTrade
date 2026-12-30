import { useMemo, useState } from 'react';
import { ChevronDown, Download, FileCheck2, FileText } from 'lucide-react';
import type { LockedAllocation } from '../../data/commodities';
import {
  buildContractSummaryText,
  deriveContractDocuments,
  type DocumentStatus,
} from '../../utils/buyerConsole';
import { translateCategory, translateDocStatus } from '../../utils/i18n';
import { useI18n } from '../../context/I18nContext';

interface BuyerDocumentsViewProps {
  contracts: LockedAllocation[];
  initialContractId: string | null;
  onCreateRfq: () => void;
  onLoadSampleContracts: () => void;
}

function downloadDocPlaceholder(docType: string, referenceCode: string, contract: LockedAllocation) {
  const body = [
    `EXPORT DOCUMENT (SIMULATION): ${docType}`,
    `Reference: ${referenceCode}`,
    '------------------------------------------------------------',
    '',
    buildContractSummaryText(contract),
  ].join('\n');
  const blob = new Blob([body], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${referenceCode}.txt`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

const STATUS_FILTERS: Array<'all' | DocumentStatus> = [
  'all',
  'Tersedia',
  'Dalam Proses',
  'Menunggu Tahap',
];

export function BuyerDocumentsView({
  contracts,
  initialContractId,
  onCreateRfq,
  onLoadSampleContracts,
}: BuyerDocumentsViewProps) {
  const { locale, t } = useI18n();
  const [selectedContractId, setSelectedContractId] = useState<string>(
    initialContractId ?? 'all',
  );
  const [statusFilter, setStatusFilter] = useState<'all' | DocumentStatus>('all');

  const allDocuments = useMemo(() => {
    const source =
      selectedContractId === 'all'
        ? contracts
        : contracts.filter((c) => c.id === selectedContractId);
    const derived = source.flatMap((contract) =>
      deriveContractDocuments(contract).map((doc) => ({ ...doc, contract })),
    );
    if (statusFilter === 'all') return derived;
    return derived.filter((doc) => doc.status === statusFilter);
  }, [contracts, selectedContractId, statusFilter]);

  const statusColor = (status: DocumentStatus) => {
    if (status === 'Tersedia') return 'text-emerald-700';
    if (status === 'Dalam Proses') return 'text-amber-700';
    return 'text-slate-500';
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold tracking-tight text-slate-900">
          {t.buyer.documents.title}
        </h1>
        <p className="mt-1 text-sm text-slate-600">{t.buyer.documents.subtitle}</p>
      </div>

      {contracts.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
          <FileText className="h-9 w-9 text-slate-300" aria-hidden="true" />
          <h2 className="mt-3 font-display text-base font-bold text-slate-900">
            {t.buyer.documents.emptyTitle}
          </h2>
          <p className="mt-1 max-w-md text-sm text-slate-500">{t.buyer.documents.emptyDesc}</p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={onCreateRfq}
              className="min-h-[40px] cursor-pointer rounded-lg bg-indo-red px-4 py-2 text-xs font-semibold text-white hover:bg-indo-red-dark"
            >
              {t.buyer.documents.createRfqBtn}
            </button>
            <button
              type="button"
              onClick={onLoadSampleContracts}
              className="min-h-[40px] cursor-pointer rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:border-indo-red hover:text-indo-red"
            >
              {t.buyer.documents.loadSamplesBtn}
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1">
              {STATUS_FILTERS.map((st) => (
                <button
                  key={st}
                  type="button"
                  aria-pressed={statusFilter === st}
                  onClick={() => setStatusFilter(st)}
                  className={`min-h-[34px] cursor-pointer whitespace-nowrap rounded-md px-3 text-xs font-semibold transition-colors ${
                    statusFilter === st
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {st === 'all' ? translateCategory('Semua', locale) : translateDocStatus(st, locale)}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="doc-contract-select" className="text-xs font-semibold text-slate-600">
                {t.buyer.documents.contractLabel}:
              </label>
              <div className="relative">
                <select
                  id="doc-contract-select"
                  value={selectedContractId}
                  onChange={(e) => setSelectedContractId(e.target.value)}
                  className="min-h-[40px] appearance-none rounded-lg border border-slate-300 bg-white py-2 pl-3 pr-8 text-xs font-semibold text-slate-800 focus:border-indo-red focus:outline-none focus:ring-2 focus:ring-indo-red/20"
                >
                  <option value="all">
                    {translateCategory('Semua', locale)} ({contracts.length})
                  </option>
                  {contracts.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.contractCode} — {c.commodityName}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
            {allDocuments.length === 0 ? (
              <div className="p-10 text-center text-sm text-slate-500">
                {t.buyer.documents.emptyTitle}
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold text-slate-500">
                      <th className="px-5 py-3">{t.buyer.documents.colDoc}</th>
                      <th className="px-4 py-3">{t.buyer.documents.colNumber}</th>
                      <th className="px-4 py-3">{t.buyer.documents.colStage}</th>
                      <th className="px-4 py-3">{t.buyer.documents.colStatus}</th>
                      <th className="px-5 py-3 text-right">{t.buyer.documents.colAction}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {allDocuments.map((doc) => (
                      <tr key={doc.id} className="hover:bg-slate-50/60">
                        <td className="px-5 py-3.5">
                          <div className="flex items-start gap-2.5">
                            <FileCheck2
                              className={`mt-0.5 h-4 w-4 shrink-0 ${
                                doc.status === 'Tersedia' ? 'text-emerald-600' : 'text-slate-300'
                              }`}
                              aria-hidden="true"
                            />
                            <div>
                              <p className="font-semibold text-slate-900">{doc.docType}</p>
                              <p className="text-[11px] text-slate-500">{doc.issuer}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3.5">
                          <p className="font-mono text-xs font-semibold text-slate-800 tabular-nums">
                            {doc.referenceCode}
                          </p>
                          <p className="text-xs text-slate-500">
                            {doc.contractCode} · {doc.commodityName}
                          </p>
                        </td>
                        <td className="px-4 py-3.5 text-xs text-slate-600">{doc.stageLabel}</td>
                        <td className="px-4 py-3.5">
                          <span className={`text-xs font-semibold ${statusColor(doc.status)}`}>
                            {translateDocStatus(doc.status, locale)}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          {doc.status === 'Tersedia' ? (
                            <button
                              type="button"
                              onClick={() =>
                                downloadDocPlaceholder(doc.docType, doc.referenceCode, doc.contract)
                              }
                              className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-indo-red hover:text-indo-red"
                            >
                              <Download className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>{t.buyer.documents.downloadBtn}</span>
                            </button>
                          ) : (
                            <span className="text-xs text-slate-400">—</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
