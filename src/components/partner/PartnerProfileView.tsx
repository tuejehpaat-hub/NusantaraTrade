import { useState, type FormEvent } from 'react';
import { CheckCircle2, ChevronDown, ShieldCheck } from 'lucide-react';
import type { PartnerProfile } from '../../utils/partnerConsole';
import { validatePartnerProfile } from '../../utils/partnerConsole';

interface PartnerProfileViewProps {
  profile: PartnerProfile;
  partnerEmail: string;
  onSaveProfile: (next: PartnerProfile) => void;
}

const REGION_OPTIONS = [
  'Sentra Timur',
  'Sentra Barat',
  'Sentra Utara',
  'Sentra Selatan',
  'Sentra Tengah',
];

export function PartnerProfileView({
  profile,
  partnerEmail,
  onSaveProfile,
}: PartnerProfileViewProps) {
  const [form, setForm] = useState<PartnerProfile>(profile);
  const [error, setError] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const validationError = validatePartnerProfile(form);
    if (validationError) {
      setError(validationError);
      setSavedNotice(false);
      return;
    }
    setError(null);
    onSaveProfile({
      companyName: form.companyName.trim(),
      nib: form.nib.trim(),
      mainPort: form.mainPort.trim(),
      region: form.region.trim(),
      bankName: form.bankName.trim(),
      escrowAccountNumber: form.escrowAccountNumber.trim(),
      accountHolder: form.accountHolder.trim() || form.companyName.trim(),
    });
    setSavedNotice(true);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold tracking-tight text-slate-900">
          Profil Usaha &amp; Rekening Escrow
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Data identitas eksportir dan rekening pencairan dana otomatis setelah pengapalan
          terverifikasi.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 gap-6 lg:grid-cols-12"
        noValidate
      >
        <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-8">
          <div className="border-b border-slate-100 pb-3">
            <h2 className="font-display text-base font-bold text-slate-900">
              Identitas Perusahaan Mitra
            </h2>
            <p className="text-xs text-slate-500">Email login aktif: {partnerEmail}</p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label
                htmlFor="partner-company-name"
                className="mb-1 block text-xs font-bold text-slate-700"
              >
                Nama Perusahaan
              </label>
              <input
                id="partner-company-name"
                type="text"
                value={form.companyName}
                onChange={(e) => {
                  setForm((p) => ({ ...p, companyName: e.target.value }));
                  setSavedNotice(false);
                }}
                className="min-h-[42px] w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-indo-red focus:outline-none focus:ring-2 focus:ring-indo-red/20"
              />
            </div>

            <div>
              <label
                htmlFor="partner-nib"
                className="mb-1 block text-xs font-bold text-slate-700"
              >
                Nomor Induk Berusaha (NIB)
              </label>
              <input
                id="partner-nib"
                type="text"
                value={form.nib}
                onChange={(e) => {
                  setForm((p) => ({ ...p, nib: e.target.value }));
                  setSavedNotice(false);
                }}
                className="min-h-[42px] w-full rounded-lg border border-slate-300 px-3.5 py-2 font-mono text-sm text-slate-900 tabular-nums focus:border-indo-red focus:outline-none focus:ring-2 focus:ring-indo-red/20"
              />
            </div>

            <div>
              <label
                htmlFor="partner-region"
                className="mb-1 block text-xs font-bold text-slate-700"
              >
                Wilayah Sentra Utama
              </label>
              <div className="relative">
                <select
                  id="partner-region"
                  value={form.region}
                  onChange={(e) => {
                    setForm((p) => ({ ...p, region: e.target.value }));
                    setSavedNotice(false);
                  }}
                  className="min-h-[42px] w-full appearance-none rounded-lg border border-slate-300 bg-white py-2 pl-3.5 pr-10 text-sm text-slate-900 focus:border-indo-red focus:outline-none focus:ring-2 focus:ring-indo-red/20"
                >
                  {REGION_OPTIONS.map((reg) => (
                    <option key={reg} value={reg}>
                      {reg}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
              </div>
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="partner-port"
                className="mb-1 block text-xs font-bold text-slate-700"
              >
                Pelabuhan Muat Utama
              </label>
              <input
                id="partner-port"
                type="text"
                value={form.mainPort}
                onChange={(e) => {
                  setForm((p) => ({ ...p, mainPort: e.target.value }));
                  setSavedNotice(false);
                }}
                className="min-h-[42px] w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-indo-red focus:outline-none focus:ring-2 focus:ring-indo-red/20"
              />
            </div>
          </div>

          <div className="border-t border-slate-100 pt-5">
            <h2 className="font-display text-base font-bold text-slate-900">
              Rekening Pencairan Escrow
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Hanya dipakai untuk simulasi alur pencairan dana ekspor pada perangkat ini.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="partner-bank"
                className="mb-1 block text-xs font-bold text-slate-700"
              >
                Bank Tujuan
              </label>
              <input
                id="partner-bank"
                type="text"
                value={form.bankName}
                onChange={(e) => {
                  setForm((p) => ({ ...p, bankName: e.target.value }));
                  setSavedNotice(false);
                }}
                className="min-h-[42px] w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-indo-red focus:outline-none focus:ring-2 focus:ring-indo-red/20"
              />
            </div>

            <div>
              <label
                htmlFor="partner-account"
                className="mb-1 block text-xs font-bold text-slate-700"
              >
                Nomor Rekening
              </label>
              <input
                id="partner-account"
                type="text"
                value={form.escrowAccountNumber}
                onChange={(e) => {
                  setForm((p) => ({ ...p, escrowAccountNumber: e.target.value }));
                  setSavedNotice(false);
                }}
                className="min-h-[42px] w-full rounded-lg border border-slate-300 px-3.5 py-2 font-mono text-sm text-slate-900 tabular-nums focus:border-indo-red focus:outline-none focus:ring-2 focus:ring-indo-red/20"
              />
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="partner-holder"
                className="mb-1 block text-xs font-bold text-slate-700"
              >
                Nama Pemilik Rekening
              </label>
              <input
                id="partner-holder"
                type="text"
                value={form.accountHolder}
                onChange={(e) => {
                  setForm((p) => ({ ...p, accountHolder: e.target.value }));
                  setSavedNotice(false);
                }}
                className="min-h-[42px] w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-indo-red focus:outline-none focus:ring-2 focus:ring-indo-red/20"
              />
            </div>
          </div>

          {error && (
            <p role="alert" className="text-xs font-medium text-rose-700">
              {error}
            </p>
          )}

          {savedNotice && (
            <p
              role="status"
              className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700"
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>Profil &amp; rekening escrow berhasil diperbarui.</span>
            </p>
          )}

          <div className="pt-1">
            <button
              type="submit"
              className="inline-flex min-h-[42px] cursor-pointer items-center justify-center rounded-lg bg-indo-red px-5 py-2 text-sm font-bold text-white transition-colors hover:bg-indo-red-dark"
            >
              Simpan Perubahan Profil
            </button>
          </div>
        </div>

        {/* Summary Side Panel */}
        <aside className="space-y-4 lg:col-span-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex items-center gap-2 text-emerald-700">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              <h3 className="font-display text-sm font-bold text-slate-900">
                Keamanan Pencairan Escrow
              </h3>
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
              Dana pembeli ditahan oleh rekening penampungan escrow NusantaraTrade dan baru
              diteruskan otomatis ke rekening terdaftar setelah seluruh dokumen ekspor (PEB, COO,
              dan Bill of Lading) disetujui.
            </p>
            <dl className="mt-4 space-y-2.5 border-t border-slate-100 pt-4 text-xs">
              <div className="flex justify-between gap-2">
                <dt className="text-slate-500">Status Mitra</dt>
                <dd className="font-semibold text-emerald-700">Terverifikasi Tier A</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-slate-500">Siklus Pencairan</dt>
                <dd className="font-semibold text-slate-900">H+2 setelah B/L valid</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-slate-500">Mata Uang</dt>
                <dd className="font-mono font-semibold text-slate-900">USD / IDR</dd>
              </div>
            </dl>
          </div>
        </aside>
      </form>
    </div>
  );
}
