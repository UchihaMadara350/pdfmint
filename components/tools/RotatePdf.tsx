"use client";

import { useState } from "react";
import { PDFDocument, degrees } from "pdf-lib";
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
const labelClass = "mb-1.5 block text-sm font-semibold text-slate-700";

const ANGLES = [90, 180, 270] as const;

export default function RotatePdf() {
  const [file, setFile] = useState<File | null>(null);
  const [pageCount, setPageCount] = useState<number | null>(null);
  const [ranges, setRanges] = useState("");
  const [angle, setAngle] = useState<(typeof ANGLES)[number]>(90);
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
        "That file doesn't look like a valid PDF. Encrypted or corrupted PDFs can't be rotated."
      );
      setFile(null);
    }
  };

  const rotate = async () => {
    if (!file || pageCount === null) return;
    setWorking(true);
    setError(null);
    setDone(false);
    try {
      const doc = await PDFDocument.load(await readFileAsBytes(file));
      const indices = ranges.trim()
        ? parsePageRanges(ranges, pageCount)
        : doc.getPageIndices();
      for (const i of indices) {
        const page = doc.getPage(i);
        page.setRotation(degrees(page.getRotation().angle + angle));
      }
      const bytes = await doc.save({ useObjectStreams: true });
      downloadBytes(bytes, `${baseName(file.name)}-rotated.pdf`);
      setDone(true);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong while rotating.");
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
        <span className={labelClass}>Rotation</span>
        <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-label="Rotation angle">
          {ANGLES.map((a) => (
            <button
              key={a}
              type="button"
              role="radio"
              aria-checked={angle === a}
              onClick={() => setAngle(a)}
              className={`rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
                angle === a
                  ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                  : "border-slate-300 bg-white text-slate-600 hover:border-slate-400"
              }`}
            >
              {a}°
            </button>
          ))}
        </div>
      </div>

      <div>
        <label htmlFor="rotate-ranges" className={labelClass}>
          Pages to rotate <span className="font-normal text-slate-400">(optional)</span>
        </label>
        <input
          id="rotate-ranges"
          type="text"
          value={ranges}
          onChange={(e) => setRanges(e.target.value)}
          placeholder="Leave empty for all pages, or e.g. 2, 5-7"
          className={inputClass}
        />
        <p className="mt-1.5 text-xs text-slate-500">
          Page numbers start at 1. Leave empty to rotate every page.
        </p>
      </div>

      {error && (
        <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      )}
      {done && (
        <p role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          Rotated PDF downloaded. Check your downloads folder.
        </p>
      )}

      <button
        type="button"
        onClick={rotate}
        disabled={!file || pageCount === null || working}
        className={btnPrimary}
      >
        {working ? "Rotating…" : `Rotate ${angle}°`}
      </button>
    </div>
  );
}
