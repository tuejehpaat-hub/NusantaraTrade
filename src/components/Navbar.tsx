import { useState } from 'react';
import { Menu, ShieldCheck, ShoppingBag, X } from 'lucide-react';
import type { PartnerRole } from '../data/commodities';
import { useI18n } from '../context/I18nContext';
import { LanguageSwitcher } from './LanguageSwitcher';

interface NavbarProps {
  activeSession: { role: PartnerRole; email: string } | null;
  onOpenBuyerLogin: () => void;
  onOpenPartnerLogin: () => void;
  onOpenBuyerConsole?: () => void;
  onOpenPartnerConsole?: () => void;
  onLogout: () => void;
}

export function Navbar({
  activeSession,
  onOpenBuyerLogin,
  onOpenPartnerLogin,
  onOpenBuyerConsole,
  onOpenPartnerConsole,
  onLogout,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t } = useI18n();

  const navLinks = [
    { href: '#beranda', label: t.nav.home },
    { href: '#katalog', label: t.nav.products },
    { href: '#verifikasi', label: t.nav.kyb },
    { href: '#rfq', label: t.nav.rfq },
  ];

  return (
    <div className="sticky top-0 z-50 w-full">
      {/* Pita Merah Putih */}
      <div className="h-1 w-full bg-indo-red" aria-hidden="true" />
      <div className="h-1 w-full border-b border-slate-200/80 bg-white" aria-hidden="true" />

      <header className="w-full border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-6 lg:px-8">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#beranda"
            className="shrink-0 whitespace-nowrap font-display text-xl font-extrabold tracking-tight text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indo-red/40 focus-visible:rounded"
          >
            Nusantara<span className="text-indo-red">Trade</span>
          </a>

          {/* Zone 2: Navigation Links */}
          <nav
            aria-label={t.nav.ariaLabel}
            className="hidden items-center gap-5 text-sm font-medium text-slate-600 lg:flex xl:gap-7"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="shrink-0 whitespace-nowrap border-b-2 border-transparent py-1 transition-colors hover:border-indo-red hover:text-indo-red focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indo-red/40 focus-visible:rounded"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Language Switcher + Buyer & Mitra Login Actions + Mobile Trigger */}
          <div className="flex shrink-0 items-center gap-2">
            <LanguageSwitcher compact id="navbar-lang" className="hidden sm:inline-flex" />

            {activeSession ? (
              activeSession.role === 'Pembeli Internasional (Buyer)' && onOpenBuyerConsole ? (
                <button
                  type="button"
                  onClick={onOpenBuyerConsole}
                  className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-indo-red px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-indo-red-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indo-red/40"
                >
                  <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                  <span>{t.nav.buyerConsole}</span>
                </button>
              ) : onOpenPartnerConsole ? (
                <button
                  type="button"
                  onClick={onOpenPartnerConsole}
                  className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indo-red/40"
                >
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <span>{t.nav.partnerConsole}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onLogout}
                  className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-indo-red focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indo-red/40"
                  title={`${activeSession.email} (${activeSession.role})`}
                >
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <span className="max-w-[140px] truncate">{activeSession.email.split('@')[0]}</span>
                  <span className="text-slate-300">· {t.nav.logout}</span>
                </button>
              )
            ) : (
              <>
                <button
                  type="button"
                  onClick={onOpenPartnerLogin}
                  className="hidden min-h-[40px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-900 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indo-red/40 sm:inline-flex xl:px-3.5"
                >
                  <ShieldCheck className="h-4 w-4 text-slate-600" aria-hidden="true" />
                  <span>{t.nav.partnerLogin}</span>
                </button>
                <button
                  type="button"
                  onClick={onOpenBuyerLogin}
                  className="inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg bg-indo-red px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-indo-red-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indo-red/40 sm:min-h-[40px] sm:px-4 sm:text-sm"
                >
                  <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t.nav.buyerLogin}</span>
                </button>
              </>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-menu"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indo-red/40 lg:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <nav
            id="mobile-nav-menu"
            aria-label={t.nav.mobileAriaLabel}
            className="space-y-2 border-t border-slate-100 bg-white px-4 py-3 lg:hidden"
          >
            <div className="space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-indo-red-light hover:text-indo-red"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="border-t border-slate-100 pt-3">
              <LanguageSwitcher compact={false} id="mobile-navbar-lang" className="w-full" />
            </div>

            {!activeSession && (
              <div className="grid grid-cols-2 gap-2 border-t border-slate-100 pt-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenPartnerLogin();
                  }}
                  className="inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-800 hover:border-slate-900"
                >
                  <ShieldCheck className="h-4 w-4 text-slate-600" aria-hidden="true" />
                  <span>{t.nav.partnerLogin}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenBuyerLogin();
                  }}
                  className="inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-indo-red px-3 text-xs font-semibold text-white hover:bg-indo-red-dark"
                >
                  <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                  <span>{t.nav.buyerLogin}</span>
                </button>
              </div>
            )}
          </nav>
        )}
      </header>
    </div>
  );
}
