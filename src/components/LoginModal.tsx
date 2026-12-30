import { useEffect, useState, type FormEvent } from 'react';
import { ChevronDown, Lock, ShieldCheck, ShoppingBag, X } from 'lucide-react';
import type { PartnerRole } from '../data/commodities';
import {
  BUYER_ROLE,
  validateLoginInput,
  validateSignUpInput,
  type RegisteredAccount,
} from '../utils/auth';
import { translateRole } from '../utils/i18n';
import { useI18n } from '../context/I18nContext';

export type LoginMode = 'buyer' | 'partner';
export type AuthTab = 'login' | 'signup';

interface LoginModalProps {
  mode: LoginMode | null;
  initialTab?: AuthTab;
  contextMessage?: string | null;
  accounts: RegisteredAccount[];
  onClose: () => void;
  onSwitchMode: (mode: LoginMode) => void;
  onGoogleSignIn?: (role: PartnerRole) => Promise<string | null>;
  onLogin: (payload: { role: PartnerRole; email: string; companyName?: string }) => void;
  onSignUp: (payload: { role: PartnerRole; email: string; companyName: string; password: string }) => void;
}

const PARTNER_ROLES: PartnerRole[] = [
  'Pemasok / Produsen Nasional',
  'Auditor / Regulator',
];

export function LoginModal({
  mode,
  initialTab = 'login',
  contextMessage = null,
  accounts,
  onClose,
  onSwitchMode,
  onGoogleSignIn,
  onLogin,
  onSignUp,
}: LoginModalProps) {
  const { locale, t } = useI18n();
  const [authTab, setAuthTab] = useState<AuthTab>(initialTab);
  const [partnerRole, setPartnerRole] = useState<PartnerRole>('Pemasok / Produsen Nasional');
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [googleBusy, setGoogleBusy] = useState(false);

  useEffect(() => {
    if (!mode) return;
    setAuthTab(initialTab);
    setError(null);
    setCompanyName('');
    setEmail('');
    setPassword('');
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mode, initialTab, onClose]);

  if (!mode) return null;

  const isBuyer = mode === 'buyer';
  const isSignUp = authTab === 'signup';
  const resolvedRole: PartnerRole = isBuyer ? BUYER_ROLE : partnerRole;

  function translateAuthError(raw: string | null): string {
    if (!raw) return t.toasts.requestFailed;
    if (raw.includes('email')) return raw.includes('terdaftar') ? t.login.errEmailExists : t.login.errInvalidEmail;
    if (raw.includes('sandi')) return raw.includes('sesuai') ? t.login.errWrongPassword : t.login.errShortPassword;
    if (raw.includes('perusahaan')) return t.login.errShortCompany;
    return raw;
  }

  function handleTabChange(nextTab: AuthTab) {
    setAuthTab(nextTab);
    setError(null);
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (isSignUp) {
      const validation = validateSignUpInput({
        companyName,
        email,
        password,
        existingAccounts: accounts,
      });
      if (!validation.valid) {
        setError(translateAuthError(validation.error));
        return;
      }
      setError(null);
      onSignUp({
        role: resolvedRole,
        companyName: companyName.trim(),
        email: email.trim(),
        password,
      });
      setCompanyName('');
      setEmail('');
      setPassword('');
      return;
    }

    const validation = validateLoginInput(email, password, accounts);
    if (!validation.valid) {
      setError(translateAuthError(validation.error));
      return;
    }

    setError(null);
    onLogin({
      role: validation.account ? validation.account.role : resolvedRole,
      email: email.trim(),
      companyName: validation.account?.companyName,
    });
    setCompanyName('');
    setEmail('');
    setPassword('');
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="login-modal-title"
        className="relative max-h-[92vh] w-full max-w-md overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={t.login.closeAria}
          className="absolute right-4 top-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div
          className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${
            isBuyer ? 'bg-indo-red-light text-indo-red' : 'bg-slate-100 text-slate-800'
          }`}
        >
          {isBuyer ? (
            <ShoppingBag className="h-6 w-6" aria-hidden="true" />
          ) : (
            <ShieldCheck className="h-6 w-6" aria-hidden="true" />
          )}
        </div>

        <h2 id="login-modal-title" className="font-display text-xl font-extrabold text-slate-900">
          {isBuyer
            ? isSignUp
              ? t.login.buyerSignupTitle
              : t.login.buyerLoginTitle
            : isSignUp
              ? t.login.partnerSignupTitle
              : t.login.partnerLoginTitle}
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          {isBuyer ? t.login.buyerSubtitle : t.login.partnerSubtitle}
        </p>

        {contextMessage && (
          <div
            role="status"
            data-testid="auth-context-banner"
            className="mt-4 flex items-start gap-2.5 rounded-xl border border-indo-red/25 bg-indo-red-light px-3.5 py-2.5 text-xs font-medium leading-relaxed text-slate-800"
          >
            <Lock className="mt-0.5 h-4 w-4 shrink-0 text-indo-red" aria-hidden="true" />
            <span>{contextMessage}</span>
          </div>
        )}

        {onGoogleSignIn && (
          <div className="mt-5 space-y-4">
            <button
              type="button"
              disabled={googleBusy}
              onClick={async () => {
                setError(null);
                setGoogleBusy(true);
                try {
                  const errMsg = await onGoogleSignIn(resolvedRole);
                  if (errMsg) setError(errMsg);
                } catch {
                  setError(t.login.googleFailed);
                } finally {
                  setGoogleBusy(false);
                }
              }}
              className="flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              <span>{googleBusy ? t.login.googleLoading : t.login.googleBtn}</span>
            </button>

            <div className="relative flex items-center py-0.5">
              <div className="flex-grow border-t border-slate-200" />
              <span className="mx-3 shrink-0 text-[11px] font-medium text-slate-400">
                {t.login.orDivider}
              </span>
              <div className="flex-grow border-t border-slate-200" />
            </div>
          </div>
        )}

        {/* Segmented Tabs: Masuk / Daftar Akun */}
        <div
          role="tablist"
          aria-label={t.login.tabAria}
          className={`${onGoogleSignIn ? 'mt-3' : 'mt-5'} grid grid-cols-2 gap-1 rounded-lg bg-slate-100 p-1`}
        >
          <button
            type="button"
            role="tab"
            aria-selected={!isSignUp}
            onClick={() => handleTabChange('login')}
            className={`min-h-[38px] cursor-pointer rounded-md text-xs font-bold transition-colors ${
              !isSignUp
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t.login.tabLogin}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={isSignUp}
            onClick={() => handleTabChange('signup')}
            className={`min-h-[38px] cursor-pointer rounded-md text-xs font-bold transition-colors ${
              isSignUp
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t.login.tabSignup}
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
          {!isBuyer && (
            <div>
              <label
                htmlFor="login-role"
                className="mb-1 block text-xs font-bold text-slate-700"
              >
                {t.login.roleLabel}
              </label>
              <div className="relative">
                <select
                  id="login-role"
                  value={partnerRole}
                  onChange={(e) => setPartnerRole(e.target.value as PartnerRole)}
                  className="min-h-[42px] w-full appearance-none rounded-lg border border-slate-300 bg-white py-2 pl-3.5 pr-10 text-sm text-slate-900 focus:border-indo-red focus:outline-none focus:ring-2 focus:ring-indo-red/20"
                >
                  {PARTNER_ROLES.map((r) => (
                    <option key={r} value={r}>
                      {translateRole(r, locale)}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
              </div>
            </div>
          )}

          {isSignUp && (
            <div>
              <label
                htmlFor="signup-company"
                className="mb-1 block text-xs font-bold text-slate-700"
              >
                {t.login.companyLabel}
              </label>
              <input
                id="signup-company"
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder={
                  isBuyer ? t.login.companyPlaceholderBuyer : t.login.companyPlaceholderPartner
                }
                required
                className="min-h-[42px] w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-indo-red focus:outline-none focus:ring-2 focus:ring-indo-red/20"
              />
            </div>
          )}

          <div>
            <label
              htmlFor="login-email"
              className="mb-1 block text-xs font-bold text-slate-700"
            >
              {isBuyer ? t.login.emailLabelBuyer : t.login.emailLabelPartner}
            </label>
            <input
              id="login-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={isBuyer ? t.login.emailPlaceholderBuyer : t.login.emailPlaceholderPartner}
              required
              className="min-h-[42px] w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-indo-red focus:outline-none focus:ring-2 focus:ring-indo-red/20"
            />
          </div>

          <div>
            <label
              htmlFor="login-password"
              className="mb-1 block text-xs font-bold text-slate-700"
            >
              {t.login.passwordLabel}
            </label>
            <input
              id="login-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={isSignUp ? t.login.passwordPlaceholderSignup : '••••••••'}
              required
              className="min-h-[42px] w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-indo-red focus:outline-none focus:ring-2 focus:ring-indo-red/20"
            />
          </div>

          {error && (
            <p role="alert" className="text-xs font-medium text-rose-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            className={`min-h-[44px] w-full cursor-pointer rounded-lg py-2.5 text-sm font-bold text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indo-red/40 ${
              isBuyer
                ? 'bg-indo-red hover:bg-indo-red-dark'
                : 'bg-slate-900 hover:bg-slate-800'
            }`}
          >
            {isSignUp
              ? isBuyer
                ? contextMessage
                  ? t.login.submitBuyerSignupRfq
                  : t.login.submitBuyerSignup
                : t.login.submitPartnerSignup
              : isBuyer
                ? contextMessage
                  ? t.login.submitBuyerLoginRfq
                  : t.login.submitBuyerLogin
                : t.login.submitPartnerLogin}
          </button>

          <div className="space-y-3 border-t border-slate-100 pt-3">
            {!isSignUp && (
              <button
                type="button"
                onClick={() => {
                  if (isBuyer) {
                    setEmail('buyer@globaltrade.com');
                    setPassword('demo1234');
                  } else {
                    setPartnerRole('Pemasok / Produsen Nasional');
                    setEmail('pemasok@rempahnusantara.co.id');
                    setPassword('demo1234');
                  }
                  setError(null);
                }}
                className="min-h-[38px] w-full cursor-pointer rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-indo-red hover:bg-indo-red-light hover:text-indo-red"
              >
                {isBuyer ? t.login.demoBuyerBtn : t.login.demoPartnerBtn}
              </button>
            )}

            <p className="text-center text-xs text-slate-500">
              {isBuyer ? t.login.switchToPartnerPrompt : t.login.switchToBuyerPrompt}{' '}
              <button
                type="button"
                onClick={() => onSwitchMode(isBuyer ? 'partner' : 'buyer')}
                className="cursor-pointer font-semibold text-indo-red hover:underline"
              >
                {isBuyer ? t.login.switchToPartnerBtn : t.login.switchToBuyerBtn}
              </button>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
