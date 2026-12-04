import { JWT } from "google-auth-library";
import { normalizeUuid } from "./uuid";

export type KnownStatus =
  | "TERCATAT"
  | "REVOKED"
  | "SUPERSEDED"
  | "PENDING"
  | "FAILED";

export interface DocumentRecord {
  uuid: string;
  nomorSurat: string;
  tanggalSurat: string;
  jenisSurat: string;
  status: string;
  createdAt: string;
}

export type VerificationResult =
  | { kind: "found"; document: DocumentRecord }
  | { kind: "not_found"; uuid: string }
  | { kind: "system_error"; errorCode: string };

const DEFAULT_SPREADSHEET_ID = "11BgC43cdav-SHz1h92iekRgz8W4q4-DjQLDpKuiYxoA";
const DEFAULT_SHEET_NAME = "DOKUMEN";
const SHEETS_READONLY_SCOPE =
  "https://www.googleapis.com/auth/spreadsheets.readonly";

interface SheetApiResponse {
  values?: string[][];
}

function getServiceAccountConfig() {
  const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL?.trim();
  // Support escaped newlines (\n) commonly used in Vercel environment variables
  const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n").trim();
  const spreadsheetId =
    process.env.GOOGLE_SPREADSHEET_ID?.trim() || DEFAULT_SPREADSHEET_ID;
  const sheetName = process.env.GOOGLE_SHEET_NAME?.trim() || DEFAULT_SHEET_NAME;

  if (!clientEmail || !privateKey) {
    return null;
  }

  return { clientEmail, privateKey, spreadsheetId, sheetName };
}

/**
 * Queries the SURAT REGISTRY Google Sheet (read-only) for a document matching the given UUID.
 * Column mapping in sheet DOKUMEN:
 * A(0): UUID | B(1): NOMOR SURAT | C(2): TANGGAL SURAT | D(3): JENIS SURAT
 * E(4): STATUS | F(5): PDF ID (never exposed) | G(6): VERIFICATION URL | H(7): CREATED AT
 */
export async function findDocumentByUuid(
  rawUuid: string
): Promise<VerificationResult> {
  const targetUuid = normalizeUuid(rawUuid);
  const config = getServiceAccountConfig();

  if (!config) {
    console.error(
      "[sheets] Missing GOOGLE_SERVICE_ACCOUNT_EMAIL or GOOGLE_PRIVATE_KEY"
    );
    return { kind: "system_error", errorCode: "MISSING_CREDENTIALS" };
  }

  try {
    const auth = new JWT({
      email: config.clientEmail,
      key: config.privateKey,
      scopes: [SHEETS_READONLY_SCOPE],
    });

    const tokenResponse = await auth.getAccessToken();
    const accessToken = tokenResponse.token;

    if (!accessToken) {
      console.error("[sheets] Failed to obtain Google access token");
      return { kind: "system_error", errorCode: "AUTH_TOKEN_FAILED" };
    }

    const range = encodeURIComponent(`${config.sheetName}!A:H`);
    const url = `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(
      config.spreadsheetId
    )}/values/${range}?majorDimension=ROWS`;

    const response = await fetch(url, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => "");
      console.error(
        `[sheets] Google Sheets API error: ${response.status} ${response.statusText}`,
        errorText
      );
      return { kind: "system_error", errorCode: `SHEETS_HTTP_${response.status}` };
    }

    const data = (await response.json()) as SheetApiResponse;
    const rows = data.values ?? [];

    // Skip header row (index 0) and search column A for matching UUID
    for (let i = 1; i < rows.length; i++) {
      const row = rows[i];
      const rowUuid = row[0]?.trim().toLowerCase();

      if (rowUuid === targetUuid) {
        return {
          kind: "found",
          document: {
            uuid: row[0]?.trim() || targetUuid,
            nomorSurat: row[1]?.trim() || "-",
            tanggalSurat: row[2]?.trim() || "-",
            jenisSurat: row[3]?.trim() || "-",
            status: (row[4]?.trim() || "UNKNOWN").toUpperCase(),
            createdAt: row[7]?.trim() || "-",
          },
        };
      }
    }

    return { kind: "not_found", uuid: targetUuid };
  } catch (error) {
    console.error("[sheets] Unexpected error querying spreadsheet:", error);
    return { kind: "system_error", errorCode: "CONNECTION_FAILED" };
  }
}
