"use client";

import { useState } from "react";
import { PDFDocument } from "pdf-lib";
import FileDropzone from "@/components/FileDropzone";
import { readFileAsBytes, downloadBytes, baseName } from "@/lib/pdf-helpers";

const btnPrimary =
  "w-full rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50";

export default function ExtractPages() {
  const [file, setFile] = useState<File | null>(null);
  const [pageCount, setPageCount] = useState<number | null>(null);
  const [selected, setSelected] = useState<number[]>([]);
  const [working, setWorking] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const onFile = async (incoming: File[]) => {
    const f = incoming[0];
    setError(null);
    setDone(false);
    setFile(f);
    setPageCount(null);
    setSelected([]);
    try {
      const doc = await PDFDocument.load(await readFileAsBytes(f));
      setPageCount(doc.getPageCount());
    } catch {
      setError(
        "That file doesn't look like a valid PDF. Encrypted or corrupted PDFs can't be processed."
      );
      setFile(null);
    }
  };

  const toggle = (index: number) => {
    setSelected((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const extract = async () => {
    if (!file || selected.length === 0) return;
    setWorking(true);
    setError(null);
    setDone(false);
    try {
      const indices = [...selected].sort((a, b) => a - b);
      const src = await PDFDocument.load(await readFileAsBytes(file));
      const out = await PDFDocument.create();
      const pages = await out.copyPages(src, indices);
      pages.forEach((p) => out.addPage(p));
      const bytes = await out.save();
      downloadBytes(bytes, `${baseName(file.name)}-extracted.pdf`);
      setDone(true);
    } catch {
      setError("Something went wrong while extracting the pages.");
    } finally {
      setWorking(false);
    }
  };

  return (
    <div className="space-y-5">
      <FileDropzone
        accept="application/pdf,.pdf"
        onFiles={onFile}
        hint="One PDF file"
      />

      {file && pageCount !== null && (
        <div>
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-700">
              {file.name} — {pageCount} page{pageCount === 1 ? "" : "s"}
            </p>
            <div className="flex gap-2 text-xs">
              <button
                type="button"
                onClick={() => setSelected(Array.from({ length: pageCount }, (_, i) => i))}
                className="font-medium text-emerald-700 hover:underline"
              >
                Select all
              </button>
              <span className="text-slate-300">|</span>
              <button
                type="button"
                onClick={() => setSelected([])}
                className="font-medium text-emerald-700 hover:underline"
              >
                Clear
              </button>
            </div>
          </div>
          <div className="mt-3 grid grid-cols-5 gap-2 sm:grid-cols-8" role="group" aria-label="Choose pages">
            {Array.from({ length: pageCount }, (_, i) => {
              const active = selected.includes(i);
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => toggle(i)}
                  aria-pressed={active}
                  title={`Page ${i + 1}`}
                  className={`rounded-lg border px-2 py-2.5 text-sm font-semibold transition ${
                    active
                      ? "border-emerald-500 bg-emerald-500 text-white"
                      : "border-slate-300 bg-white text-slate-600 hover:border-emerald-400"
                  }`}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>
          <p className="mt-2 text-xs text-slate-500">
            {selected.length === 0
              ? "Tap page numbers to select them."
              : `${selected.length} page${selected.length === 1 ? "" : "s"} selected — they'll appear in page order in the new PDF.`}
          </p>
        </div>
      )}

      {error && (
        <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      )}
      {done && (
        <p role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          New PDF downloaded. Check your downloads folder.
        </p>
      )}

      <button
        type="button"
        onClick={extract}
        disabled={!file || selected.length === 0 || working}
        className={btnPrimary}
      >
        {working
          ? "Extracting…"
          : selected.length > 0
            ? `Extract ${selected.length} page${selected.length === 1 ? "" : "s"}`
            : "Extract pages"}
      </button>
    </div>
  );
}
