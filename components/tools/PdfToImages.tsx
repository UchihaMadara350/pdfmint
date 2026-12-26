"use client";

import { useEffect, useRef, useState } from "react";
import FileDropzone from "@/components/FileDropzone";
import { readFileAsBytes, downloadBytes, baseName, formatBytes } from "@/lib/pdf-helpers";
import { loadPdfForRendering, type PDFDocumentProxy } from "@/lib/pdfjs";
import {
  EXPORT_SCALES,
  exportDimensions,
  pageImageName,
} from "@/lib/image-export";

const btnPrimary =
  "w-full rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50";
const btnGhost =
  "rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-emerald-400 hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-50";
const inputClass =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200";

interface PageInfo {
  pageNumber: number; // 1-based
  widthPt: number;
  heightPt: number;
  thumbUrl: string;
}

export default function PdfToImages() {
  const [file, setFile] = useState<File | null>(null);
  const [bytes, setBytes] = useState<Uint8Array | null>(null);
  const [pages, setPages] = useState<PageInfo[]>([]);
  const [scale, setScale] = useState(2);
  const [working, setWorking] = useState(false);
  const [progress, setProgress] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [doneCount, setDoneCount] = useState(0);
  const cancelled = useRef(false);

  useEffect(() => {
    return () => {
      cancelled.current = true;
    };
  }, []);

  const renderPageToCanvas = async (
    pdf: PDFDocumentProxy,
    pageNumber: number,
    renderScale: number
  ): Promise<HTMLCanvasElement> => {
    const page = await pdf.getPage(pageNumber);
    const viewport = page.getViewport({ scale: renderScale });
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(viewport.width);
    canvas.height = Math.round(viewport.height);
    await page.render({ canvas, viewport }).promise;
    page.cleanup();
    return canvas;
  };

  const onFile = async (incoming: File[]) => {
    const f = incoming[0];
    setError(null);
    setProgress(null);
    setDoneCount(0);
    setFile(f);
    setBytes(null);
    setPages([]);
    try {
      const raw = await readFileAsBytes(f);
      setBytes(raw);
      const pdf = await loadPdfForRendering(raw);
      const infos: PageInfo[] = [];
      for (let n = 1; n <= pdf.numPages; n++) {
        const page = await pdf.getPage(n);
        const vp = page.getViewport({ scale: 1 });
        const thumb = await renderPageToCanvas(pdf, n, 0.35);
        infos.push({
          pageNumber: n,
          widthPt: vp.width,
          heightPt: vp.height,
          thumbUrl: thumb.toDataURL("image/png"),
        });
        page.cleanup();
      }
      await pdf.cleanup();
      setPages(infos);
    } catch {
      setError(
        "That file doesn't look like a valid PDF, or it's password-protected. Try an unprotected PDF."
      );
      setFile(null);
    }
  };

  const downloadPage = async (pageNumber: number): Promise<void> => {
    if (!bytes || !file) return;
    const pdf = await loadPdfForRendering(bytes);
    try {
      const canvas = await renderPageToCanvas(pdf, pageNumber, scale);
      const blob = await new Promise<Blob | null>((res) =>
        canvas.toBlob(res, "image/png")
      );
      if (!blob) throw new Error("Could not encode the PNG image.");
      const buf = new Uint8Array(await blob.arrayBuffer());
      downloadBytes(buf, pageImageName(baseName(file.name), pageNumber), "image/png");
    } finally {
      await pdf.cleanup();
    }
  };

  const downloadAll = async () => {
    if (!bytes || !file || working) return;
    setWorking(true);
    setError(null);
    setProgress(null);
    setDoneCount(0);
    cancelled.current = false;
    try {
      const pdf = await loadPdfForRendering(bytes);
      try {
        for (const p of pages) {
          if (cancelled.current) break;
          setProgress(`Rendering page ${p.pageNumber} of ${pages.length}…`);
          const canvas = await renderPageToCanvas(pdf, p.pageNumber, scale);
          const blob = await new Promise<Blob | null>((res) =>
            canvas.toBlob(res, "image/png")
          );
          if (!blob) throw new Error(`Could not encode page ${p.pageNumber}.`);
          const buf = new Uint8Array(await blob.arrayBuffer());
          downloadBytes(buf, pageImageName(baseName(file.name), p.pageNumber), "image/png");
          setDoneCount((c) => c + 1);
          // Let the browser queue each download before starting the next.
          await new Promise((r) => setTimeout(r, 250));
        }
      } finally {
        await pdf.cleanup();
      }
      if (!cancelled.current) setProgress(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong while exporting.");
    } finally {
      setWorking(false);
    }
  };

  const selectedScale = EXPORT_SCALES.find((s) => s.scale === scale) ?? EXPORT_SCALES[1];
  const first = pages[0];
  const dims = first ? exportDimensions(first.widthPt, first.heightPt, scale) : null;

  return (
    <div className="space-y-5">
      <FileDropzone
        accept="application/pdf,.pdf"
        onFiles={onFile}
        hint="One PDF file — pages export as PNG images"
      />

      {file && pages.length > 0 && (
        <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
          <span className="font-semibold text-slate-900">{file.name}</span> —{" "}
          {formatBytes(file.size)} — {pages.length} page{pages.length === 1 ? "" : "s"}
        </div>
      )}

      {pages.length > 0 && (
        <>
          <div>
            <label htmlFor="img-scale" className="mb-1.5 block text-sm font-semibold text-slate-700">
              Export resolution
            </label>
            <select
              id="img-scale"
              value={scale}
              onChange={(e) => setScale(Number(e.target.value))}
              className={inputClass}
            >
              {EXPORT_SCALES.map((s) => (
                <option key={s.scale} value={s.scale}>
                  {s.label}
                </option>
              ))}
            </select>
            {dims && (
              <p className="mt-1.5 text-xs text-slate-500">
                Page 1 will export at {dims.widthPx} × {dims.heightPx} px ({selectedScale.dpi} DPI).
              </p>
            )}
          </div>

          <button type="button" onClick={downloadAll} disabled={working} className={btnPrimary}>
            {working ? "Exporting…" : `Download all ${pages.length} pages as PNG`}
          </button>
          {working && (
            <div className="space-y-2">
              <div className="h-2 overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-emerald-500 transition-all"
                  style={{ width: `${(doneCount / pages.length) * 100}%` }}
                />
              </div>
              <p role="status" className="text-sm text-slate-600">
                {progress} ({doneCount}/{pages.length} downloaded)
              </p>
            </div>
          )}
          <p className="text-xs text-slate-500">
            Pages download one by one as separate PNG files. If your browser asks to
            allow multiple downloads, accept it to get every page.
          </p>

          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {pages.map((p) => (
              <li
                key={p.pageNumber}
                className="overflow-hidden rounded-xl border border-slate-200 bg-white"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.thumbUrl}
                  alt={`Page ${p.pageNumber} preview`}
                  className="aspect-[3/4] w-full bg-slate-100 object-contain"
                />
                <div className="flex items-center justify-between gap-2 px-3 py-2">
                  <span className="text-xs font-semibold text-slate-600">
                    Page {p.pageNumber}
                  </span>
                  <button
                    type="button"
                    onClick={() => downloadPage(p.pageNumber)}
                    disabled={working}
                    className={btnGhost}
                  >
                    PNG
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}

      {error && (
        <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
