import { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  ShieldAlert,
  ShieldCheck,
  Upload,
} from 'lucide-react';
import { KYB_STEPS, type PartnerRole } from '../../data/commodities';
import type { KybDocStatus, KybDocumentRecord } from '../../utils/partnerConsole';
import { translateKybDocStatus } from '../../utils/i18n';
import { useI18n } from '../../context/I18nContext';

interface PartnerKybViewProps {
  partnerRole: PartnerRole;
  avgTrustScore: number;
  kybDocs: KybDocumentRecord[];
  onUploadDoc: (docId: string) => void;
  onVerifyDoc: (docId: string) => void;
}

const STATUS_META: Record<KybDocStatus, { color: string; icon: typeof CheckCircle2 }> = {
  verified: { color: 'text-emerald-700', icon: CheckCircle2 },
  pending: { color: 'text-sky-700', icon: Clock },
  needs_update: { color: 'text-amber-700', icon: ShieldAlert },
};

export function PartnerKybView({
  partnerRole,
  avgTrustScore,
  kybDocs,
  onUploadDoc,
  onVerifyDoc,
}: PartnerKybViewProps) {
  const { locale, t } = useI18n();
  const [activeStepNum, setActiveStepNum] = useState<1 | 2 | 3>(1);
  const activeStep = KYB_STEPS.find((s) => s.step === activeStepNum) ?? KYB_STEPS[0];
  const activeStepText = t.kyb.steps[activeStep.step - 1];
  const isAuditor = partnerRole === 'Auditor / Regulator';
  const verifiedCount = kybDocs.filter((d) => d.status === 'verified').length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-2xl font-extrabold tracking-tight text-slate-900">
            {t.partner.kyb.title}
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            {isAuditor ? t.partner.kyb.subtitleAuditor : t.partner.kyb.subtitleSupplier}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-left sm:text-right">
          <p className="text-[11px] font-medium text-slate-500">{t.partner.kyb.trustScoreLabel}</p>
          <p className="font-display text-xl font-extrabold text-slate-900 tabular-nums">
            {avgTrustScore}
            <span className="text-xs font-medium text-slate-500">
              /100 · {t.partner.kyb.tierLabel}
            </span>
          </p>
        </div>
      </div>

      {/* 3 Weighted Pillars Selector */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <div
          role="tablist"
          aria-label={t.kyb.groupAria}
          className="grid grid-cols-1 gap-3 md:grid-cols-3"
        >
          {KYB_STEPS.map((step) => {
            const isSelected = step.step === activeStepNum;
            const stepText = t.kyb.steps[step.step - 1];
            return (
              <button
                key={step.step}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveStepNum(step.step)}
                className={`cursor-pointer rounded-xl border p-4 text-left transition-colors ${
                  isSelected
                    ? 'border-slate-900 bg-slate-900 text-white'
                    : 'border-slate-200 bg-white text-slate-900 hover:border-slate-400'
                }`}
              >
                <p
                  className={`text-xs font-medium ${
                    isSelected ? 'text-rose-300' : 'text-indo-red'
                  }`}
                >
                  {stepText.weightLabel}
                </p>
                <p className="mt-1 font-display text-sm font-bold">{stepText.cardTitle}</p>
                <p
                  className={`mt-1 text-xs leading-relaxed ${
                    isSelected ? 'text-slate-300' : 'text-slate-500'
                  }`}
                >
                  {stepText.scoreLabel}: {step.scoreValue}/{step.scoreMax}
                </p>
              </button>
            );
          })}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 border-t border-slate-100 pt-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-base font-bold text-slate-900">
              {activeStepText.title}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              {activeStepText.description}
            </p>
          </div>
          <div className="space-y-3.5 lg:col-span-5">
            {activeStep.metrics.map((metric, idx) => (
              <div key={metric.label} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-700">
                    {activeStepText.metrics[idx] ?? metric.label}
                  </span>
                  <span className="font-mono font-bold text-slate-900 tabular-nums">
                    {metric.value}%
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-indo-red transition-all duration-300"
                    style={{ width: `${metric.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Document Checklist */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-6 py-4">
          <div>
            <h2 className="font-display text-base font-bold text-slate-900">
              {t.partner.kyb.docsSummary(verifiedCount, kybDocs.length)}
            </h2>
            {isAuditor && (
              <p className="text-xs text-slate-500">{t.partner.kyb.auditorNotice}</p>
            )}
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>{t.partner.kyb.tierLabel}</span>
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold text-slate-500">
                <th className="px-6 py-3">{t.buyer.documents.colDoc}</th>
                <th className="px-4 py-3">{t.partner.kyb.expiryLabel}</th>
                <th className="px-4 py-3">{t.buyer.documents.colStatus}</th>
                <th className="px-6 py-3 text-right">{t.buyer.documents.colAction}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {kybDocs.map((doc) => {
                const meta = STATUS_META[doc.status];
                const StatusIcon = meta.icon;
                return (
                  <tr key={doc.id} className="hover:bg-slate-50/60">
                    <td className="px-6 py-3.5">
                      <p className="font-semibold text-slate-900">{doc.name}</p>
                      <p className="text-[11px] text-slate-500 tabular-nums">
                        {doc.category} · {t.partner.kyb.updatedLabel} {doc.updatedAt}
                      </p>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-slate-600">{doc.expiryLabel}</td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`inline-flex items-center gap-1.5 text-xs font-semibold ${meta.color}`}
                      >
                        <StatusIcon className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{translateKybDocStatus(doc.status, locale)}</span>
                      </span>
                    </td>
                    <td className="px-6 py-3.5 text-right">
                      {isAuditor && doc.status !== 'verified' ? (
                        <button
                          type="button"
                          onClick={() => onVerifyDoc(doc.id)}
                          className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg bg-slate-900 px-3 text-xs font-semibold text-white transition-colors hover:bg-emerald-700"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{t.partner.kyb.approveBtn}</span>
                        </button>
                      ) : doc.status !== 'verified' ? (
                        <button
                          type="button"
                          onClick={() => onUploadDoc(doc.id)}
                          className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors hover:border-indo-red hover:text-indo-red"
                        >
                          <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{t.partner.kyb.uploadBtn}</span>
                        </button>
                      ) : (
                        <span className="text-xs font-medium text-slate-400">
                          {t.partner.kyb.verifiedBadge}
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
