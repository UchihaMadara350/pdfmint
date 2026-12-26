"use client";

import { useState } from "react";
import { PDFDocument } from "pdf-lib";
import FileDropzone from "@/components/FileDropzone";
import { readFileAsBytes, downloadBytes, formatBytes, baseName } from "@/lib/pdf-helpers";

const btnPrimary =
  "w-full rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50";

export default function CompressPdf() {
  const [file, setFile] = useState<File | null>(null);
  const [originalBytes, setOriginalBytes] = useState<Uint8Array | null>(null);
  const [compressedBytes, setCompressedBytes] = useState<Uint8Array | null>(null);
  const [working, setWorking] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const onFile = async (incoming: File[]) => {
    const f = incoming[0];
    setError(null);
    setDone(false);
    setFile(f);
    setOriginalBytes(null);
    setCompressedBytes(null);
    try {
      const bytes = await readFileAsBytes(f);
      // Validate it's a real PDF before doing anything else.
      await PDFDocument.load(bytes);
      setOriginalBytes(bytes);
    } catch {
      setError(
        "That file doesn't look like a valid PDF. Encrypted or corrupted PDFs can't be compressed."
      );
      setFile(null);
    }
  };

  const compress = async () => {
    if (!originalBytes) return;
    setWorking(true);
    setError(null);
    setDone(false);
    try {
      const doc = await PDFDocument.load(originalBytes);
      const out = await doc.save({ useObjectStreams: true });
      setCompressedBytes(out);
    } catch {
      setError("Something went wrong while compressing the PDF.");
    } finally {
      setWorking(false);
    }
  };

  const download = () => {
    if (!file || !originalBytes || !compressedBytes) return;
    const smaller =
      compressedBytes.length <= originalBytes.length ? compressedBytes : originalBytes;
    downloadBytes(smaller, `${baseName(file.name)}-compressed.pdf`);
    setDone(true);
  };

  const savedPct =
    originalBytes && compressedBytes && originalBytes.length > 0
      ? Math.round((1 - compressedBytes.length / originalBytes.length) * 100)
      : 0;

  return (
    <div className="space-y-5">
      <FileDropzone
        accept="application/pdf,.pdf"
        onFiles={onFile}
        hint="One PDF file"
      />

      <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-800">
        <strong className="font-semibold">An honest note:</strong> this re-saves your PDF
        with tighter internal storage. It usually saves 0–10% — if your PDF is mostly
        photos or scans, don&apos;t expect a big drop. We show you the exact
        before/after sizes so you can judge for yourself.
      </div>

      {file && originalBytes && (
        <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
          <span className="font-semibold text-slate-900">{file.name}</span> — original
          size: <span className="font-semibold">{formatBytes(originalBytes.length)}</span>
        </div>
      )}

      {compressedBytes && originalBytes && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Before</p>
              <p className="mt-1 text-xl font-extrabold text-slate-900">
                {formatBytes(originalBytes.length)}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">After</p>
              <p className="mt-1 text-xl font-extrabold text-emerald-600">
                {formatBytes(compressedBytes.length)}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Saved</p>
              <p className="mt-1 text-xl font-extrabold text-slate-900">
                {savedPct > 0 ? `${savedPct}%` : "—"}
              </p>
            </div>
          </div>
          {savedPct <= 0 && (
            <p className="mt-4 text-center text-sm text-slate-500">
              This PDF was already stored efficiently — there was nothing meaningful left
              to squeeze out. Downloading will just give you back an equivalent file.
            </p>
          )}
        </div>
      )}

      {error && (
        <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      )}
      {done && (
        <p role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          Compressed PDF downloaded. Check your downloads folder.
        </p>
      )}

      {!compressedBytes ? (
        <button
          type="button"
          onClick={compress}
          disabled={!originalBytes || working}
          className={btnPrimary}
        >
          {working ? "Compressing…" : "Compress PDF"}
        </button>
      ) : (
        <button type="button" onClick={download} className={btnPrimary}>
          Download result ({formatBytes(Math.min(compressedBytes.length, originalBytes?.length ?? Infinity))})
        </button>
      )}
    </div>
  );
}
