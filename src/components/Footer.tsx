import { ShieldCheck } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white pb-8 pt-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-slate-100 pb-12 md:grid-cols-12">
          <div className="space-y-4 md:col-span-5">
            <span className="font-display text-lg font-extrabold text-slate-900">
              Nusantara<span className="text-indo-red">Trade</span> B2B
            </span>
            <p className="max-w-sm text-sm leading-relaxed text-slate-600">
              Platform aggregator ekspor B2B nasional yang mendukung transparansi rantai pasok,
              kepatuhan perpajakan, dan standarisasi mutu komoditas Indonesia di pasar
              internasional.
            </p>
            <p className="text-xs font-medium text-slate-500">
              ISO 22000 · Halal · HACCP · Phytosanitary Ready
            </p>
          </div>

          <div className="space-y-3 md:col-span-3">
            <h3 className="text-sm font-bold text-slate-900">Navigasi Platform</h3>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <a href="#beranda" className="transition-colors hover:text-indo-red">
                  Beranda
                </a>
              </li>
              <li>
                <a href="#katalog" className="transition-colors hover:text-indo-red">
                  Katalog &amp; Stok Real-Time
                </a>
              </li>
              <li>
                <a href="#verifikasi" className="transition-colors hover:text-indo-red">
                  Verifikasi &amp; Trust Score
                </a>
              </li>
              <li>
                <a href="#rfq" className="transition-colors hover:text-indo-red">
                  Mesin Pencocokan RFQ
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3 md:col-span-4">
            <h3 className="text-sm font-bold text-slate-900">Kepatuhan &amp; Regulasi</h3>
            <p className="text-sm leading-relaxed text-slate-600">
              Seluruh transaksi dirancang untuk terhubung dengan pencatatan faktur ekspor
              digital, validasi Bea Cukai, serta perlindungan pembayaran escrow teraudit.
            </p>
            <p className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-700">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>Standar Ekspor Nasional Terverifikasi</span>
            </p>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>&copy; 2026 NusantaraTrade B2B Indonesia. Hak cipta dilindungi.</p>
          <div className="flex items-center gap-2">
            <span className="inline-block h-2 w-3 rounded-[1px] bg-indo-red" aria-hidden="true" />
            <span
              className="inline-block h-2 w-3 rounded-[1px] border border-slate-300 bg-white"
              aria-hidden="true"
            />
            <span className="font-medium text-slate-600">
              Membangun Ekosistem Ekspor Transparan
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
