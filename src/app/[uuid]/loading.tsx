export default function Loading() {
  return (
    <div
      className="animate-pulse overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
      aria-busy="true"
      aria-label="Memuat halaman verifikasi"
    >
      <div className="border-b border-slate-200 bg-slate-100 px-5 py-6 sm:px-7">
        <div className="flex items-start gap-4">
          <div className="h-12 w-12 rounded-xl bg-slate-200" />
          <div className="flex-1 space-y-2.5">
            <div className="h-5 w-28 rounded-full bg-slate-200" />
            <div className="h-7 w-56 rounded bg-slate-200" />
            <div className="h-4 w-72 rounded bg-slate-200" />
          </div>
        </div>
      </div>
      <div className="space-y-4 px-5 py-6 sm:px-7">
        <div className="h-4 w-36 rounded bg-slate-200" />
        <div className="h-10 w-full rounded bg-slate-100" />
        <div className="h-10 w-full rounded bg-slate-100" />
        <div className="h-10 w-full rounded bg-slate-100" />
      </div>
    </div>
  );
}
