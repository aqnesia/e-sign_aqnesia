import Image from "next/image";
import Link from "next/link";

export function BrandHeader() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-3 transition-opacity hover:opacity-90"
        >
          <Image
            src="/logo.png"
            alt="Logo AQNESIA Multi Usaha"
            width={160}
            height={70}
            priority
            className="h-11 w-auto object-contain sm:h-12"
          />
        </Link>
        <div className="text-right">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#C42026]">
            Verifikasi Dokumen
          </p>
          <p className="text-xs text-slate-500">esign.aqnesia.com</p>
        </div>
      </div>
    </header>
  );
}
