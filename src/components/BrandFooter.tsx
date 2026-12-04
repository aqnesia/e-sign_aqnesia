export function BrandFooter() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6">
        <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-xs leading-relaxed text-slate-600">
          <span className="font-semibold text-slate-700">Catatan: </span>
          Halaman ini hanya memverifikasi pencatatan dokumen pada sistem
          registrasi elektronik AQNESIA dan bukan merupakan tanda tangan
          elektronik tersertifikasi.
        </div>
        <div className="mt-4 flex flex-col items-center justify-between gap-2 text-xs text-slate-500 sm:flex-row">
          <p className="font-medium text-slate-700">
            PT Aqnesia Multi Usaha &mdash; Sistem Registrasi Dokumen Elektronik
          </p>
          <p>&copy; 2026 AQNESIA. Seluruh hak cipta dilindungi.</p>
        </div>
      </div>
    </footer>
  );
}
