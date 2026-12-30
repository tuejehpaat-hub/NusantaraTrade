import { useEffect, useState, type FormEvent } from 'react';
import { ChevronDown, ShieldCheck, ShoppingBag, X } from 'lucide-react';
import type { PartnerRole } from '../data/commodities';

export type LoginMode = 'buyer' | 'partner';

interface LoginModalProps {
  mode: LoginMode | null;
  onClose: () => void;
  onSwitchMode: (mode: LoginMode) => void;
  onLogin: (payload: { role: PartnerRole; email: string }) => void;
}

const PARTNER_ROLES: PartnerRole[] = [
  'Pemasok / Produsen Nasional',
  'Auditor / Regulator',
];

export function LoginModal({ mode, onClose, onSwitchMode, onLogin }: LoginModalProps) {
  const [partnerRole, setPartnerRole] = useState<PartnerRole>('Pemasok / Produsen Nasional');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!mode) return;
    setError(null);
    setEmail('');
    setPassword('');
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mode, onClose]);

  if (!mode) return null;

  const isBuyer = mode === 'buyer';
  const resolvedRole: PartnerRole = isBuyer
    ? 'Pembeli Internasional (Buyer)'
    : partnerRole;

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      setError('Masukkan alamat email korporat yang valid.');
      return;
    }
    if (password.trim().length < 4) {
      setError('Kata sandi minimal 4 karakter.');
      return;
    }
    setError(null);
    onLogin({ role: resolvedRole, email: trimmedEmail });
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
        className="relative w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup modal masuk"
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
          {isBuyer ? 'Masuk Buyer Console' : 'Portal Mitra & Auditor'}
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          {isBuyer
            ? 'Kelola permintaan RFQ, kontrak escrow, dan dokumen ekspor Anda.'
            : 'Masuk untuk operasional pemasok nasional atau verifikasi audit KYB.'}
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
          {!isBuyer && (
            <div>
              <label
                htmlFor="login-role"
                className="mb-1 block text-xs font-bold text-slate-700"
              >
                Peran Akun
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
                      {r}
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

          <div>
            <label
              htmlFor="login-email"
              className="mb-1 block text-xs font-bold text-slate-700"
            >
              {isBuyer ? 'Email Perusahaan Pembeli' : 'Email Korporat Mitra'}
            </label>
            <input
              id="login-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={isBuyer ? 'buyer@perusahaan.com' : 'nama@perusahaan.co.id'}
              required
              className="min-h-[42px] w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-indo-red focus:outline-none focus:ring-2 focus:ring-indo-red/20"
            />
          </div>

          <div>
            <label
              htmlFor="login-password"
              className="mb-1 block text-xs font-bold text-slate-700"
            >
              Kata Sandi
            </label>
            <input
              id="login-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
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
            {isBuyer ? 'Masuk ke Buyer Console' : 'Masuk ke Portal Mitra'}
          </button>

          <div className="space-y-3 border-t border-slate-100 pt-3">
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
              {isBuyer ? 'Isi Cepat Akun Demo Pembeli' : 'Isi Cepat Akun Demo Pemasok'}
            </button>

            <p className="text-center text-xs text-slate-500">
              {isBuyer ? 'Anda pemasok atau auditor?' : 'Ingin membeli komoditas?'}{' '}
              <button
                type="button"
                onClick={() => onSwitchMode(isBuyer ? 'partner' : 'buyer')}
                className="cursor-pointer font-semibold text-indo-red hover:underline"
              >
                {isBuyer ? 'Masuk sebagai Mitra' : 'Masuk sebagai Buyer'}
              </button>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
