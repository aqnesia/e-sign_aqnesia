import Image from "next/image";
import Link from "next/link";
import {
  AlertOctagon,
  Ban,
  Calendar,
  CheckCircle2,
  Clock,
  FileText,
  Hash,
  RefreshCw,
  SearchX,
  ServerCrash,
  ShieldAlert,
} from "lucide-react";
import type { DocumentRecord } from "@/lib/sheets";
import {
  getDocumentStatusConfig,
  NON_FOUND_STATES,
  type StatusConfig,
  type StatusTone,
} from "@/lib/status";

type VerificationCardProps =
  | { state: "found"; document: DocumentRecord }
  | { state: "not_found"; uuid: string }
  | { state: "invalid_uuid"; rawInput: string }
  | { state: "system_error"; uuid?: string };

const TONE_CLASSES: Record<
  StatusTone,
  {
    bannerBg: string;
    bannerBorder: string;
    iconBg: string;
    iconColor: string;
    badgeBg: string;
    badgeText: string;
    headlineColor: string;
  }
> = {
  emerald: {
    bannerBg: "bg-emerald-50/80",
    bannerBorder: "border-emerald-200",
    iconBg: "bg-emerald-100",
    iconColor: "text-emerald-700",
    badgeBg: "bg-emerald-100",
    badgeText: "text-emerald-800",
    headlineColor: "text-emerald-950",
  },
  red: {
    bannerBg: "bg-red-50/80",
    bannerBorder: "border-red-200",
    iconBg: "bg-red-100",
    iconColor: "text-red-700",
    badgeBg: "bg-red-100",
    badgeText: "text-red-800",
    headlineColor: "text-red-950",
  },
  amber: {
    bannerBg: "bg-amber-50/80",
    bannerBorder: "border-amber-200",
    iconBg: "bg-amber-100",
    iconColor: "text-amber-700",
    badgeBg: "bg-amber-100",
    badgeText: "text-amber-800",
    headlineColor: "text-amber-950",
  },
  sky: {
    bannerBg: "bg-sky-50/80",
    bannerBorder: "border-sky-200",
    iconBg: "bg-sky-100",
    iconColor: "text-sky-700",
    badgeBg: "bg-sky-100",
    badgeText: "text-sky-800",
    headlineColor: "text-sky-950",
  },
  rose: {
    bannerBg: "bg-rose-50/80",
    bannerBorder: "border-rose-200",
    iconBg: "bg-rose-100",
    iconColor: "text-rose-700",
    badgeBg: "bg-rose-100",
    badgeText: "text-rose-800",
    headlineColor: "text-rose-950",
  },
  slate: {
    bannerBg: "bg-slate-100/80",
    bannerBorder: "border-slate-300",
    iconBg: "bg-slate-200",
    iconColor: "text-slate-700",
    badgeBg: "bg-slate-200",
    badgeText: "text-slate-800",
    headlineColor: "text-slate-900",
  },
};

function StatusIcon({ code, className }: { code: string; className: string }) {
  switch (code) {
    case "TERCATAT":
      return <CheckCircle2 className={className} aria-hidden="true" />;
    case "REVOKED":
      return <Ban className={className} aria-hidden="true" />;
    case "SUPERSEDED":
      return <RefreshCw className={className} aria-hidden="true" />;
    case "PENDING":
      return <Clock className={className} aria-hidden="true" />;
    case "FAILED":
      return <AlertOctagon className={className} aria-hidden="true" />;
    case "NOT_FOUND":
      return <SearchX className={className} aria-hidden="true" />;
    case "INVALID_UUID":
      return <ShieldAlert className={className} aria-hidden="true" />;
    case "SYSTEM_ERROR":
      return <ServerCrash className={className} aria-hidden="true" />;
    default:
      return <FileText className={className} aria-hidden="true" />;
  }
}

function StatusBanner({ config }: { config: StatusConfig }) {
  const classes = TONE_CLASSES[config.tone];

  return (
    <div
      className={`rounded-t-2xl border-b px-5 py-6 sm:px-7 ${classes.bannerBg} ${classes.bannerBorder}`}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-4">
          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${classes.iconBg}`}
          >
            <StatusIcon
              code={config.code}
              className={`h-6 w-6 ${classes.iconColor}`}
            />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold tracking-wide ${classes.badgeBg} ${classes.badgeText}`}
              >
                {config.badgeText}
              </span>
            </div>
            <h1
              className={`mt-2 text-xl font-bold tracking-tight sm:text-2xl ${classes.headlineColor}`}
            >
              {config.headline}
            </h1>
            <p className="mt-1 text-sm leading-relaxed text-slate-700">
              {config.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function DetailRow({
  icon,
  label,
  value,
  mono = false,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
      <dt className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-slate-500 sm:text-sm sm:normal-case sm:tracking-normal">
        <span className="text-slate-400">{icon}</span>
        {label}
      </dt>
      <dd
        className={`text-sm font-semibold text-slate-900 sm:text-right ${
          mono ? "break-all font-mono text-xs sm:text-sm" : ""
        }`}
      >
        {value}
      </dd>
    </div>
  );
}

export function VerificationCard(props: VerificationCardProps) {
  if (props.state === "found") {
    const { document } = props;
    const statusConfig = getDocumentStatusConfig(document.status);

    return (
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <StatusBanner config={statusConfig} />

        <div className="px-5 py-5 sm:px-7 sm:py-6">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Informasi Dokumen
          </h2>

          <dl className="mt-2 divide-y divide-slate-100">
            <DetailRow
              icon={<FileText className="h-4 w-4" />}
              label="Jenis Dokumen"
              value={document.jenisSurat}
            />
            <DetailRow
              icon={<Hash className="h-4 w-4" />}
              label="Nomor Surat"
              value={document.nomorSurat}
            />
            <DetailRow
              icon={<Calendar className="h-4 w-4" />}
              label="Tanggal Surat"
              value={document.tanggalSurat}
            />
            <DetailRow
              icon={<Clock className="h-4 w-4" />}
              label="Waktu Penerbitan"
              value={document.createdAt}
            />
            <DetailRow
              icon={<Hash className="h-4 w-4" />}
              label="UUID Dokumen"
              value={document.uuid}
              mono
            />
          </dl>

          <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-white p-1">
                <Image
                  src="/issuer-icon.png"
                  alt="Ikon Penerbit Dokumen"
                  width={32}
                  height={32}
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                  Penerbit Dokumen
                </p>
                <p className="mt-0.5 text-sm font-bold text-slate-900">
                  PT Aqnesia Multi Usaha
                </p>
                <p className="text-xs text-slate-600">
                  Indonesia Licensed Migrant Worker Placement Company
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
            <p className="text-xs text-slate-500">
              Data ditampilkan langsung dari registri dokumen AQNESIA.
            </p>
            <Link
              href="/"
              className="text-xs font-semibold text-[#C42026] hover:underline"
            >
              Verifikasi dokumen lain &rarr;
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const stateConfig =
    props.state === "not_found"
      ? NON_FOUND_STATES.NOT_FOUND
      : props.state === "invalid_uuid"
      ? NON_FOUND_STATES.INVALID_UUID
      : NON_FOUND_STATES.SYSTEM_ERROR;

  const queriedValue =
    props.state === "not_found"
      ? props.uuid
      : props.state === "invalid_uuid"
      ? props.rawInput
      : props.uuid;

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <StatusBanner config={stateConfig} />

      <div className="px-5 py-5 sm:px-7 sm:py-6">
        {queriedValue ? (
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Kode UUID yang Diperiksa
            </p>
            <p className="mt-1 break-all font-mono text-sm font-semibold text-slate-800">
              {queriedValue}
            </p>
          </div>
        ) : null}

        <div className="mt-4 space-y-2 text-sm text-slate-600">
          {props.state === "not_found" && (
            <p>
              Pastikan kode UUID atau tautan QR Code pada dokumen sudah benar
              dan diterbitkan secara resmi oleh AQNESIA.
            </p>
          )}
          {props.state === "invalid_uuid" && (
            <p>
              Format UUID yang benar terdiri dari 36 karakter alfanumerik yang
              dipisahkan tanda hubung, contoh:{" "}
              <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-slate-800">
                ecadf67d-93d1-4317-a972-409ac25f37b6
              </code>
            </p>
          )}
          {props.state === "system_error" && (
            <p>
              Terjadi kendala saat menghubungkan ke layanan basis data. Status
              ini bukan berarti dokumen tidak terdaftar; silakan muat ulang
              halaman beberapa saat lagi.
            </p>
          )}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-4">
          {props.state === "system_error" && queriedValue ? (
            <Link
              href={`/${encodeURIComponent(queriedValue)}`}
              className="inline-flex items-center justify-center rounded-lg bg-[#C42026] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#a61b20]"
            >
              Coba Lagi
            </Link>
          ) : null}
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
          >
            Kembali ke Pencarian UUID
          </Link>
        </div>
      </div>
    </section>
  );
}
