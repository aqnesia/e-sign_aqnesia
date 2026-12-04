export type StatusTone =
  | "emerald"
  | "red"
  | "amber"
  | "sky"
  | "rose"
  | "slate";

export interface StatusConfig {
  code: string;
  label: string;
  headline: string;
  description: string;
  tone: StatusTone;
  badgeText: string;
}

const DOCUMENT_STATUS_MAP: Record<string, StatusConfig> = {
  TERCATAT: {
    code: "TERCATAT",
    label: "Tercatat",
    headline: "Dokumen Terdaftar",
    description: "Dokumen terdaftar dalam sistem AQNESIA.",
    tone: "emerald",
    badgeText: "TERCATAT",
  },
  REVOKED: {
    code: "REVOKED",
    label: "Dibatalkan",
    headline: "Dokumen Dibatalkan",
    description: "Dokumen telah dibatalkan.",
    tone: "red",
    badgeText: "REVOKED",
  },
  SUPERSEDED: {
    code: "SUPERSEDED",
    label: "Digantikan",
    headline: "Dokumen Digantikan",
    description: "Dokumen telah digantikan oleh dokumen revisi.",
    tone: "amber",
    badgeText: "SUPERSEDED",
  },
  PENDING: {
    code: "PENDING",
    label: "Dalam Proses",
    headline: "Sedang Diproses",
    description: "Dokumen sedang dalam proses penerbitan.",
    tone: "sky",
    badgeText: "PENDING",
  },
  FAILED: {
    code: "FAILED",
    label: "Gagal",
    headline: "Penerbitan Gagal",
    description: "Penerbitan dokumen gagal.",
    tone: "rose",
    badgeText: "FAILED",
  },
};

export function getDocumentStatusConfig(rawStatus: string): StatusConfig {
  const normalized = rawStatus.trim().toUpperCase();
  if (normalized in DOCUMENT_STATUS_MAP) {
    return DOCUMENT_STATUS_MAP[normalized];
  }

  return {
    code: normalized || "UNKNOWN",
    label: normalized || "Tidak Diketahui",
    headline: `Status: ${normalized || "Tidak Diketahui"}`,
    description: "Status dokumen tercatat pada sistem dengan keterangan khusus.",
    tone: "slate",
    badgeText: normalized || "UNKNOWN",
  };
}

export const NON_FOUND_STATES = {
  NOT_FOUND: {
    code: "NOT_FOUND",
    label: "Tidak Terdaftar",
    headline: "Dokumen Tidak Terdaftar",
    description:
      "UUID tidak ditemukan. Dokumen tidak terdaftar dalam sistem AQNESIA.",
    tone: "slate" as StatusTone,
    badgeText: "TIDAK DITEMUKAN",
  },
  INVALID_UUID: {
    code: "INVALID_UUID",
    label: "Format Tidak Valid",
    headline: "Format UUID Tidak Valid",
    description:
      "Tautan atau kode UUID yang dimasukkan tidak sesuai dengan format standar UUID.",
    tone: "amber" as StatusTone,
    badgeText: "FORMAT TIDAK VALID",
  },
  SYSTEM_ERROR: {
    code: "SYSTEM_ERROR",
    label: "Gangguan Sistem",
    headline: "Layanan Sedang Mengalami Gangguan",
    description:
      "Database atau layanan verifikasi sedang tidak dapat diakses. Silakan coba beberapa saat lagi.",
    tone: "red" as StatusTone,
    badgeText: "GANGGUAN SISTEM",
  },
};
