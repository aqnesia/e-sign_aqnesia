import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";
import { VerificationCard } from "@/components/VerificationCard";
import { findDocumentByUuid } from "@/lib/sheets";
import { isValidUuid, normalizeUuid } from "@/lib/uuid";

export const metadata: Metadata = {
  title: "Hasil Verifikasi Dokumen — AQNESIA",
  description:
    "Status pencatatan dokumen elektronik pada sistem registrasi PT Aqnesia Multi Usaha.",
};

function VerificationSkeleton() {
  return (
    <div
      className="animate-pulse overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
      aria-busy="true"
      aria-label="Memeriksa dokumen"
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

async function DocumentVerificationResult({
  paramsPromise,
}: {
  paramsPromise: Promise<{ uuid: string }>;
}) {
  await connection();

  const { uuid } = await paramsPromise;
  const decodedUuid = decodeURIComponent(uuid);

  // Validate UUID format before querying Google Sheets
  if (!isValidUuid(decodedUuid)) {
    return <VerificationCard state="invalid_uuid" rawInput={decodedUuid} />;
  }

  const normalized = normalizeUuid(decodedUuid);
  const result = await findDocumentByUuid(normalized);

  if (result.kind === "found") {
    return <VerificationCard state="found" document={result.document} />;
  }

  if (result.kind === "not_found") {
    return <VerificationCard state="not_found" uuid={result.uuid} />;
  }

  return <VerificationCard state="system_error" uuid={normalized} />;
}

export default function VerifyUuidPage({
  params,
}: {
  params: Promise<{ uuid: string }>;
}) {
  return (
    <Suspense fallback={<VerificationSkeleton />}>
      <DocumentVerificationResult paramsPromise={params} />
    </Suspense>
  );
}
