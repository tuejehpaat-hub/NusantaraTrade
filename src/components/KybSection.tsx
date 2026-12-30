import { useState } from 'react';
import { BadgeCheck, FileScan, TrendingUp, Warehouse } from 'lucide-react';
import { KYB_STEPS } from '../data/commodities';
import { useI18n } from '../context/I18nContext';

const STEP_ICONS = {
  1: FileScan,
  2: Warehouse,
  3: TrendingUp,
} as const;

export function KybSection() {
  const [selectedStep, setSelectedStep] = useState<1 | 2 | 3>(1);
  const { t } = useI18n();
  const currentBase = KYB_STEPS.find((s) => s.step === selectedStep) ?? KYB_STEPS[0];
  const currentText = t.kyb.steps[currentBase.step - 1];

  return (
    <section id="verifikasi" className="scroll-mt-20 border-y border-slate-200 bg-white py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="text-xs font-semibold text-indo-red">{t.kyb.eyebrow}</p>
          <h2 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            {t.kyb.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            {t.kyb.subtitle}
          </p>
        </div>

        {/* 3 Step Cards */}
        <div
          role="group"
          aria-label={t.kyb.groupAria}
          className="mb-10 grid grid-cols-1 gap-5 md:grid-cols-3"
        >
          {KYB_STEPS.map((item) => {
            const Icon = STEP_ICONS[item.step];
            const isActive = item.step === selectedStep;
            const stepText = t.kyb.steps[item.step - 1];
            return (
              <button
                key={item.step}
                type="button"
                aria-pressed={isActive}
                onClick={() => setSelectedStep(item.step)}
                className={`cursor-pointer rounded-2xl border p-6 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indo-red/40 ${
                  isActive
                    ? 'border-indo-red bg-indo-red-light/45'
                    : 'border-slate-200 bg-white hover:border-indo-red/50'
                }`}
              >
                <div className="mb-4 flex items-center justify-between gap-2">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl transition-colors ${
                      isActive ? 'bg-indo-red text-white' : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span
                    className={`text-xs font-semibold tabular-nums ${
                      isActive ? 'text-indo-red' : 'text-slate-500'
                    }`}
                  >
                    {stepText.weightLabel}
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-slate-900">
                  {stepText.cardTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {stepText.cardDescription}
                </p>
              </button>
            );
          })}
        </div>

        {/* Selected Step Breakdown */}
        <div className="rounded-2xl border border-slate-200 bg-indo-surface p-6 sm:p-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <p className="text-xs font-semibold text-indo-red">{currentText.badge}</p>
              <h3 className="font-display text-xl font-bold text-slate-900">{currentText.title}</h3>
              <p className="text-sm leading-relaxed text-slate-600">{currentText.description}</p>

              <div className="space-y-4 pt-3">
                {currentBase.metrics.map((metric, idx) => (
                  <div key={metric.label}>
                    <div className="mb-1.5 flex items-baseline justify-between gap-2 text-xs font-semibold text-slate-700">
                      <span>{currentText.metrics[idx] ?? metric.label}</span>
                      <span className="font-mono text-indo-red tabular-nums">{metric.value}%</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
                      <div
                        className="h-full rounded-full bg-indo-red transition-[width] duration-300"
                        style={{ width: `${metric.value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-slate-200 pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <div className="text-center">
                <p className="text-xs font-semibold text-slate-500">
                  {t.kyb.exampleScoreTitle}
                </p>
                <div className="mt-3 flex items-baseline justify-center gap-1 font-mono tabular-nums">
                  <span className="text-5xl font-semibold text-slate-900">96</span>
                  <span className="text-lg font-medium text-slate-400">/100</span>
                </div>
                <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                  <BadgeCheck className="h-4 w-4" aria-hidden="true" />
                  <span>{t.kyb.tierBadge}</span>
                </p>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3 border-t border-slate-200 pt-5 text-center">
                {KYB_STEPS.map((step) => {
                  const isHighlighted = step.step === selectedStep;
                  const stepText = t.kyb.steps[step.step - 1];
                  return (
                    <div key={step.step} className="space-y-0.5">
                      <p
                        className={`text-xs ${
                          isHighlighted ? 'font-bold text-indo-red' : 'text-slate-500'
                        }`}
                      >
                        {stepText.scoreLabel}
                      </p>
                      <p
                        className={`font-mono text-sm font-semibold tabular-nums ${
                          isHighlighted ? 'text-indo-red' : 'text-slate-900'
                        }`}
                      >
                        {step.scoreValue}/{step.scoreMax}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
