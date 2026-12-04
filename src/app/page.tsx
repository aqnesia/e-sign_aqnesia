import Image from "next/image";
import { QrCode, ShieldCheck } from "lucide-react";
import { UuidSearchForm } from "@/components/UuidSearchForm";

export default function HomePage() {
  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="inline-flex items-center gap-2 rounded-full bg-[#C42026]/10 px-3 py-1 text-xs font-semibold text-[#C42026]">
          <ShieldCheck className="h-4 w-4" aria-hidden="true" />
          <span>Sistem Registrasi Dokumen Elektronik</span>
        </div>

        <h1 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Verifikasi Dokumen AQNESIA
        </h1>

        <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
          Portal ini digunakan untuk memeriksa status pencatatan surat dan
          dokumen elektronik yang diterbitkan oleh{" "}
          <strong className="font-semibold text-slate-800">
            PT Aqnesia Multi Usaha
          </strong>
          . Masukkan kode UUID yang tertera pada dokumen untuk melakukan
          pengecekan.
        </p>

        <UuidSearchForm />
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-700">
            <QrCode className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2 className="mt-3 text-sm font-bold text-slate-900">
            Pindai QR Code
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            Setiap dokumen resmi dilengkapi QR Code yang mengarah langsung ke
            halaman verifikasi tanpa perlu login akun Google.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-white p-1">
            <Image
              src="/issuer-icon.png"
              alt="Ikon Penerbit Resmi"
              width={32}
              height={32}
              className="h-full w-full object-contain"
            />
          </div>
          <h2 className="mt-3 text-sm font-bold text-slate-900">
            Penerbit Resmi
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            PT Aqnesia Multi Usaha &mdash; Indonesia Licensed Migrant Worker
            Placement Company.
          </p>
        </div>
      </section>
    </div>
  );
}
