import { ChevronDown, Globe } from 'lucide-react';
import { SUPPORTED_LOCALES, type AppLocale } from '../utils/i18n';
import { useI18n } from '../context/I18nContext';

interface LanguageSwitcherProps {
  compact?: boolean;
  className?: string;
  id?: string;
}

export function LanguageSwitcher({
  compact = true,
  className = '',
  id = 'language-switcher',
}: LanguageSwitcherProps) {
  const { locale, setLocale, t } = useI18n();

  const displayClass = /\b(hidden|flex|block|inline-block|grid)\b/.test(className)
    ? ''
    : 'inline-flex';

  return (
    <div className={`relative ${displayClass} items-center ${className}`}>
      <Globe
        className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500"
        aria-hidden="true"
      />
      <select
        id={id}
        aria-label={t.nav.languageLabel}
        value={locale}
        onChange={(e) => setLocale(e.target.value as AppLocale)}
        className={`cursor-pointer appearance-none rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-800 transition-colors hover:border-slate-400 focus:border-indo-red focus:outline-none focus:ring-2 focus:ring-indo-red/20 ${
          compact ? 'min-h-[36px] py-1.5 pl-7 pr-6' : 'min-h-[40px] w-full py-2 pl-8 pr-8'
        }`}
      >
        {SUPPORTED_LOCALES.map((opt) => (
          <option key={opt.code} value={opt.code}>
            {compact ? opt.shortLabel : opt.nativeLabel}
          </option>
        ))}
      </select>
      <ChevronDown
        className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
        aria-hidden="true"
      />
    </div>
  );
}
