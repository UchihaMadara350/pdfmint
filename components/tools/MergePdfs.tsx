"use client";

import { useState } from "react";
import { PDFDocument } from "pdf-lib";
import FileDropzone from "@/components/FileDropzone";
import { readFileAsBytes, downloadBytes, formatBytes } from "@/lib/pdf-helpers";

const btnPrimary =
  "w-full rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50";

export default function MergePdfs() {
  const [files, setFiles] = useState<File[]>([]);
  const [working, setWorking] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const addFiles = (incoming: File[]) => {
    setError(null);
    setDone(false);
    const pdfs = incoming.filter(
      (f) => f.type === "application/pdf" || f.name.toLowerCase().endsWith(".pdf")
    );
    if (pdfs.length < incoming.length) {
      setError("Only PDF files were added — other file types were skipped.");
    }
    setFiles((prev) => [...prev, ...pdfs]);
  };

  const move = (index: number, dir: -1 | 1) => {
    setFiles((prev) => {
      const next = [...prev];
      const j = index + dir;
      if (j < 0 || j >= next.length) return prev;
      [next[index], next[j]] = [next[j], next[index]];
      return next;
    });
  };

  const removeAt = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const merge = async () => {
    setWorking(true);
    setError(null);
    setDone(false);
    try {
      const merged = await PDFDocument.create();
      for (const f of files) {
        const src = await PDFDocument.load(await readFileAsBytes(f));
        const pages = await merged.copyPages(src, src.getPageIndices());
        pages.forEach((p) => merged.addPage(p));
      }
      const bytes = await merged.save();
      downloadBytes(bytes, "merged.pdf");
      setDone(true);
    } catch {
      setError(
        "One of the files couldn't be read as a PDF. Encrypted or corrupted PDFs can't be merged."
      );
    } finally {
      setWorking(false);
    }
  };

  const totalSize = files.reduce((n, f) => n + f.size, 0);

  return (
    <div className="space-y-5">
      <FileDropzone
        accept="application/pdf,.pdf"
        multiple
        onFiles={addFiles}
        hint="PDF files only — add as many as you like"
      />

      {files.length > 0 && (
        <div>
          <p className="mb-2 text-sm font-semibold text-slate-700">
            {files.length} file{files.length === 1 ? "" : "s"} ({formatBytes(totalSize)})
            — use the arrows to set the merge order
          </p>
          <ol className="space-y-2">
            {files.map((f, i) => (
              <li
                key={`${f.name}-${f.size}-${i}`}
                className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-sm font-bold text-emerald-700">
                  {i + 1}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium text-slate-800">
                    {f.name}
                  </span>
                  <span className="block text-xs text-slate-500">{formatBytes(f.size)}</span>
                </span>
                <button
                  type="button"
                  onClick={() => move(i, -1)}
                  disabled={i === 0}
                  aria-label={`Move ${f.name} up`}
                  className="rounded-lg px-2 py-1 text-slate-500 transition hover:bg-slate-200 disabled:opacity-30"
                >
                  ↑
                </button>
                <button
                  type="button"
                  onClick={() => move(i, 1)}
                  disabled={i === files.length - 1}
                  aria-label={`Move ${f.name} down`}
                  className="rounded-lg px-2 py-1 text-slate-500 transition hover:bg-slate-200 disabled:opacity-30"
                >
                  ↓
                </button>
                <button
                  type="button"
                  onClick={() => removeAt(i)}
                  aria-label={`Remove ${f.name}`}
                  className="rounded-lg px-2 py-1 text-red-500 transition hover:bg-red-50"
                >
                  ✕
                </button>
              </li>
            ))}
          </ol>
        </div>
      )}

      {error && (
        <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      )}
      {done && (
        <p role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          Merged PDF downloaded. Check your downloads folder.
        </p>
      )}

      <button
        type="button"
        onClick={merge}
        disabled={files.length < 2 || working}
        className={btnPrimary}
      >
        {working ? "Merging…" : `Merge ${files.length} PDF${files.length === 1 ? "" : "s"}`}
      </button>
      {files.length === 1 && (
        <p className="text-center text-xs text-slate-400">
          Add at least one more PDF to merge.
        </p>
      )}
    </div>
  );
}
