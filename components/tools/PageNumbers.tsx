"use client";

import { useState } from "react";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import FileDropzone from "@/components/FileDropzone";
import {
  readFileAsBytes,
  downloadBytes,
  parsePageRanges,
  baseName,
} from "@/lib/pdf-helpers";
import {
  formatPageNumber,
  estimateTextWidth,
  stampPosition,
  stampRangePreview,
  type NumberPosition,
  type NumberFormat,
} from "@/lib/page-numbering";

const btnPrimary =
  "w-full rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50";
const inputClass =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200";
const labelClass = "mb-1.5 block text-sm font-semibold text-slate-700";

const POSITIONS: { value: NumberPosition; label: string }[] = [
  { value: "bottom-center", label: "Bottom center" },
  { value: "bottom-right", label: "Bottom right" },
  { value: "bottom-left", label: "Bottom left" },
  { value: "top-center", label: "Top center" },
];

const FORMATS: { value: NumberFormat; label: string }[] = [
  { value: "plain", label: "Number only (1, 2, 3)" },
  { value: "page-n", label: "“Page 1”, “Page 2”… " },
  { value: "n-of-total", label: "“1 / 12”, “2 / 12”… " },
];

export default function PageNumbers() {
  const [file, setFile] = useState<File | null>(null);
  const [pageCount, setPageCount] = useState<number | null>(null);
  const [position, setPosition] = useState<NumberPosition>("bottom-center");
  const [format, setFormat] = useState<NumberFormat>("plain");
  const [start, setStart] = useState(1);
  const [fontSize, setFontSize] = useState(12);
  const [margin, setMargin] = useState(36);
  const [rangeMode, setRangeMode] = useState<"all" | "custom">("all");
  const [rangeInput, setRangeInput] = useState("1-3");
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
        "That file doesn't look like a valid PDF. Encrypted or corrupted PDFs can't be numbered."
      );
      setFile(null);
    }
  };

  const targetIndices = (): number[] => {
    if (pageCount === null) return [];
    if (rangeMode === "all") return Array.from({ length: pageCount }, (_, i) => i);
    return parsePageRanges(rangeInput, pageCount);
  };

  const stamp = async () => {
    if (!file || pageCount === null || working) return;
    setWorking(true);
    setError(null);
    setDone(false);
    try {
      const indices = targetIndices();
      const src = await PDFDocument.load(await readFileAsBytes(file));
      const font = await src.embedFont(StandardFonts.Helvetica);
      indices.forEach((pageIndex, k) => {
        const page = src.getPage(pageIndex);
        const { width, height } = page.getSize();
        const displayNumber = start + k;
        const text = formatPageNumber(displayNumber, pageCount, format);
        const tw = estimateTextWidth(text, fontSize);
        const { x, y } = stampPosition(position, width, height, margin, fontSize, tw);
        page.drawText(text, { x, y, size: fontSize, font, color: rgb(0.25, 0.25, 0.3) });
      });
      const bytes = await src.save();
      downloadBytes(bytes, `${baseName(file.name)}-numbered.pdf`);
      setDone(true);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong while numbering.");
    } finally {
      setWorking(false);
    }
  };

  const previewCount = pageCount === null ? 0 : rangeMode === "all" ? pageCount : 0;
  const preview =
    pageCount === null
      ? null
      : rangeMode === "all"
        ? `Will stamp pages 1–${pageCount} as “${stampRangePreview(start, pageCount)}”.`
        : "Enter a range above, then stamp.";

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

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="pn-position" className={labelClass}>
            Position
          </label>
          <select
            id="pn-position"
            value={position}
            onChange={(e) => setPosition(e.target.value as NumberPosition)}
            className={inputClass}
          >
            {POSITIONS.map((p) => (
              <option key={p.value} value={p.value}>
                {p.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="pn-format" className={labelClass}>
            Label format
          </label>
          <select
            id="pn-format"
            value={format}
            onChange={(e) => setFormat(e.target.value as NumberFormat)}
            className={inputClass}
          >
            {FORMATS.map((f) => (
              <option key={f.value} value={f.value}>
                {f.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="pn-start" className={labelClass}>
            Start number
          </label>
          <input
            id="pn-start"
            type="number"
            min={1}
            value={start}
            onChange={(e) => setStart(Math.max(1, Number(e.target.value) || 1))}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="pn-size" className={labelClass}>
            Font size (pt)
          </label>
          <input
            id="pn-size"
            type="number"
            min={6}
            max={72}
            value={fontSize}
            onChange={(e) =>
              setFontSize(Math.min(72, Math.max(6, Number(e.target.value) || 12)))
            }
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="pn-margin" className={labelClass}>
            Margin from edge (pt)
          </label>
          <input
            id="pn-margin"
            type="number"
            min={0}
            max={200}
            value={margin}
            onChange={(e) =>
              setMargin(Math.min(200, Math.max(0, Number(e.target.value) || 0)))
            }
            className={inputClass}
          />
          <p className="mt-1 text-xs text-slate-500">72 pt = 1 inch.</p>
        </div>
        <div>
          <span className={labelClass} id="pn-pages-label">
            Pages to stamp
          </span>
          <div className="flex gap-2" role="radiogroup" aria-labelledby="pn-pages-label">
            {(["all", "custom"] as const).map((m) => (
              <button
                key={m}
                type="button"
                role="radio"
                aria-checked={rangeMode === m}
                onClick={() => setRangeMode(m)}
                className={`flex-1 rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
                  rangeMode === m
                    ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                    : "border-slate-300 bg-white text-slate-600 hover:border-slate-400"
                }`}
              >
                {m === "all" ? "All pages" : "Custom range"}
              </button>
            ))}
          </div>
        </div>
      </div>

      {rangeMode === "custom" && (
        <div>
          <label htmlFor="pn-range" className={labelClass}>
            Page range
          </label>
          <input
            id="pn-range"
            type="text"
            value={rangeInput}
            onChange={(e) => setRangeInput(e.target.value)}
            placeholder="e.g. 1-3, 5, 8-10"
            className={inputClass}
          />
        </div>
      )}

      {preview && (
        <p className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
          {preview}
          {rangeMode === "custom" && previewCount === 0 && pageCount !== null
            ? ` This PDF has ${pageCount} pages.`
            : ""}
        </p>
      )}

      {error && (
        <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      )}
      {done && (
        <p role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          Numbered PDF downloaded. Check your downloads folder.
        </p>
      )}

      <button
        type="button"
        onClick={stamp}
        disabled={!file || pageCount === null || working}
        className={btnPrimary}
      >
        {working ? "Stamping…" : "Add page numbers"}
      </button>
    </div>
  );
}
