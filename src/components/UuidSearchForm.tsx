"use client";

import { useState, useTransition, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function UuidSearchForm() {
  const router = useRouter();
  const [uuidInput, setUuidInput] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function extractUuid(input: string): string {
    const trimmed = input.trim();
    // Allow pasting full verification URLs like https://esign.aqnesia.com/<uuid>
    try {
      if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
        const parsed = new URL(trimmed);
        const lastSegment = parsed.pathname.split("/").filter(Boolean).pop();
        if (lastSegment) {
          return lastSegment.trim();
        }
      }
    } catch {
      // Fall back to raw trimmed value
    }
    return trimmed;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const candidate = extractUuid(uuidInput);

    if (!candidate) {
      setErrorMessage("Silakan masukkan atau tempel kode UUID dokumen.");
      return;
    }

    if (!UUID_REGEX.test(candidate)) {
      setErrorMessage(
        "Format UUID tidak valid. Contoh: ecadf67d-93d1-4317-a972-409ac25f37b6"
      );
      return;
    }

    setErrorMessage(null);
    setUuidInput("");
    startTransition(() => {
      router.push(`/${encodeURIComponent(candidate.toLowerCase())}`);
    });
  }

  return (
    <form onSubmit={handleSubmit} className="mt-5" noValidate>
      <label
        htmlFor="uuid-input"
        className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
      >
        Kode UUID Dokumen
      </label>
      <div className="mt-2 flex flex-col gap-2.5 sm:flex-row">
        <input
          id="uuid-input"
          name="uuid"
          type="text"
          value={uuidInput}
          onChange={(e) => {
            setUuidInput(e.target.value);
            if (errorMessage) setErrorMessage(null);
          }}
          placeholder="Contoh: ecadf67d-93d1-4317-a972-409ac25f37b6"
          autoComplete="off"
          spellCheck={false}
          className="w-full flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3 font-mono text-sm text-slate-900 placeholder:font-sans placeholder:text-slate-400 focus:border-[#C42026] focus:outline-none focus:ring-2 focus:ring-[#C42026]/20"
        />
        <button
          type="submit"
          disabled={isPending}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#C42026] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#a61b20] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Search className="h-4 w-4" aria-hidden="true" />
          <span>{isPending ? "Memeriksa..." : "Verifikasi"}</span>
        </button>
      </div>
      {errorMessage ? (
        <p className="mt-2 text-xs font-medium text-red-600" role="alert">
          {errorMessage}
        </p>
      ) : (
        <p className="mt-2 text-xs text-slate-500">
          Anda juga dapat menempelkan URL verifikasi lengkap atau memindai QR
          Code pada dokumen.
        </p>
      )}
    </form>
  );
}
