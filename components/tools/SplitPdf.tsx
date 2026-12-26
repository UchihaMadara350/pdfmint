"use client";

import { useState } from "react";
import { PDFDocument } from "pdf-lib";
import FileDropzone from "@/components/FileDropzone";
import {
  readFileAsBytes,
  downloadBytes,
  parsePageRanges,
  baseName,
} from "@/lib/pdf-helpers";

const btnPrimary =
  "w-full rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50";
const inputClass =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200";

export default function SplitPdf() {
  const [file, setFile] = useState<File | null>(null);
  const [pageCount, setPageCount] = useState<number | null>(null);
  const [ranges, setRanges] = useState("1-3");
  const [working, setWorking] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const onFile = async (incoming: File[]) => {
    const f = incoming[0];
    setError(null);
    setDone(false);
    setFile(f);
    setPageCount(null);
    try {
      const doc = await PDFDocument.load(await readFileAsBytes(f));
      setPageCount(doc.getPageCount());
    } catch {
      setError(
        "That file doesn't look like a valid PDF. Encrypted or corrupted PDFs can't be split."
      );
      setFile(null);
    }
  };

  const split = async () => {
    if (!file || pageCount === null) return;
    setWorking(true);
    setError(null);
    setDone(false);
    try {
      const indices = parsePageRanges(ranges, pageCount);
      const src = await PDFDocument.load(await readFileAsBytes(file));
      const out = await PDFDocument.create();
      const pages = await out.copyPages(src, indices);
      pages.forEach((p) => out.addPage(p));
      const bytes = await out.save();
      downloadBytes(bytes, `${baseName(file.name)}-split.pdf`);
      setDone(true);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong while splitting.");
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
        <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
          <span className="font-semibold text-slate-900">{file.name}</span> —{" "}
          {pageCount} page{pageCount === 1 ? "" : "s"}
        </div>
      )}

      <div>
        <label htmlFor="split-ranges" className="mb-1.5 block text-sm font-semibold text-slate-700">
          Pages to keep
        </label>
        <input
          id="split-ranges"
          type="text"
          value={ranges}
          onChange={(e) => setRanges(e.target.value)}
          placeholder="e.g. 1-3, 5, 8-10"
          className={inputClass}
        />
        <p className="mt-1.5 text-xs text-slate-500">
          Page numbers start at 1. Use commas for separate pages and dashes for ranges,
          e.g. <code className="rounded bg-slate-100 px-1">1-3, 5</code>.
        </p>
      </div>

      {error && (
        <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      )}
      {done && (
        <p role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          Split PDF downloaded. Check your downloads folder.
        </p>
      )}

      <button
        type="button"
        onClick={split}
        disabled={!file || pageCount === null || working}
        className={btnPrimary}
      >
        {working ? "Splitting…" : "Split PDF"}
      </button>
    </div>
  );
}
