import { ShieldCheck } from 'lucide-react';
import { useI18n } from '../context/I18nContext';

export function Footer() {
  const { t } = useI18n();

  return (
    <footer className="border-t border-slate-200 bg-white pb-8 pt-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-slate-100 pb-12 md:grid-cols-12">
          <div className="space-y-4 md:col-span-5">
            <span className="font-display text-lg font-extrabold text-slate-900">
              Nusantara<span className="text-indo-red">Trade</span> B2B
            </span>
            <p className="max-w-sm text-sm leading-relaxed text-slate-600">
              {t.footer.description}
            </p>
            <p className="text-xs font-medium text-slate-500">
              ISO 22000 · Halal · HACCP · Phytosanitary Ready
            </p>
          </div>

          <div className="space-y-3 md:col-span-3">
            <h3 className="text-sm font-bold text-slate-900">{t.footer.navTitle}</h3>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <a href="#beranda" className="transition-colors hover:text-indo-red">
                  {t.footer.navHome}
                </a>
              </li>
              <li>
                <a href="#katalog" className="transition-colors hover:text-indo-red">
                  {t.footer.navCatalog}
                </a>
              </li>
              <li>
                <a href="#verifikasi" className="transition-colors hover:text-indo-red">
                  {t.footer.navKyb}
                </a>
              </li>
              <li>
                <a href="#rfq" className="transition-colors hover:text-indo-red">
                  {t.footer.navRfq}
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3 md:col-span-4">
            <h3 className="text-sm font-bold text-slate-900">{t.footer.complianceTitle}</h3>
            <p className="text-sm leading-relaxed text-slate-600">{t.footer.complianceDesc}</p>
            <p className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-700">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>{t.footer.complianceBadge}</span>
            </p>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>{t.footer.copyright}</p>
          <div className="flex items-center gap-2">
            <span className="inline-block h-2 w-3 rounded-[1px] bg-indo-red" aria-hidden="true" />
            <span
              className="inline-block h-2 w-3 rounded-[1px] border border-slate-300 bg-white"
              aria-hidden="true"
            />
            <span className="font-medium text-slate-600">{t.footer.tagline}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
