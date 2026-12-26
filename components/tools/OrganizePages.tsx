"use client";

import { useState } from "react";
import { PDFDocument } from "pdf-lib";
import FileDropzone from "@/components/FileDropzone";
import {
  readFileAsBytes,
  downloadBytes,
  baseName,
} from "@/lib/pdf-helpers";
import { loadPdfForRendering, type PDFDocumentProxy } from "@/lib/pdfjs";
import { moveItem, planPages } from "@/lib/page-order";

const btnPrimary =
  "w-full rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50";
const btnGhost =
  "rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:border-emerald-400 hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-50";

interface Thumb {
  /** Zero-based source page index. */
  index: number;
  thumbUrl: string;
}

export default function OrganizePages() {
  const [file, setFile] = useState<File | null>(null);
  const [bytes, setBytes] = useState<Uint8Array | null>(null);
  const [pageCount, setPageCount] = useState(0);
  const [order, setOrder] = useState<number[]>([]);
  const [deleted, setDeleted] = useState<Set<number>>(new Set());
  const [thumbs, setThumbs] = useState<Map<number, string>>(new Map());
  const [dragFrom, setDragFrom] = useState<number | null>(null);
  const [dropAt, setDropAt] = useState<number | null>(null);
  const [working, setWorking] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const renderThumb = async (
    pdf: PDFDocumentProxy,
    pageNumber: number
  ): Promise<string> => {
    const page = await pdf.getPage(pageNumber);
    const viewport = page.getViewport({ scale: 0.35 });
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(viewport.width);
    canvas.height = Math.round(viewport.height);
    await page.render({ canvas, viewport }).promise;
    page.cleanup();
    return canvas.toDataURL("image/png");
  };

  const onFile = async (incoming: File[]) => {
    const f = incoming[0];
    setError(null);
    setDone(false);
    setFile(f);
    setBytes(null);
    setOrder([]);
    setDeleted(new Set());
    setThumbs(new Map());
    setPageCount(0);
    try {
      const raw = await readFileAsBytes(f);
      const doc = await PDFDocument.load(raw);
      const n = doc.getPageCount();
      setBytes(raw);
      setPageCount(n);
      setOrder(Array.from({ length: n }, (_, i) => i));
      const pdf = await loadPdfForRendering(raw);
      const map = new Map<number, string>();
      for (let i = 1; i <= n; i++) {
        map.set(i - 1, await renderThumb(pdf, i));
      }
      await pdf.cleanup();
      setThumbs(map);
    } catch {
      setError(
        "That file doesn't look like a valid PDF. Encrypted or corrupted PDFs can't be reorganized."
      );
      setFile(null);
    }
  };

  const toggleDelete = (index: number) => {
    setDeleted((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  const move = (fromPos: number, dir: -1 | 1) => {
    const toPos = fromPos + dir;
    if (toPos < 0 || toPos >= order.length) return;
    setOrder((o) => moveItem(o, fromPos, toPos));
  };

  const reset = () => {
    setOrder(Array.from({ length: pageCount }, (_, i) => i));
    setDeleted(new Set());
  };

  const onDrop = (toPos: number) => {
    if (dragFrom === null || dragFrom === toPos) {
      setDragFrom(null);
      setDropAt(null);
      return;
    }
    setOrder((o) => moveItem(o, dragFrom, toPos));
    setDragFrom(null);
    setDropAt(null);
  };

  const apply = async () => {
    if (!file || !bytes || working) return;
    setWorking(true);
    setError(null);
    setDone(false);
    try {
      const plan = planPages(pageCount, order, deleted);
      if (plan.keptCount === 0) {
        throw new Error("You've deleted every page — keep at least one page.");
      }
      const src = await PDFDocument.load(bytes);
      const out = await PDFDocument.create();
      const pages = await out.copyPages(src, plan.outputIndices);
      pages.forEach((p) => out.addPage(p));
      const result = await out.save();
      downloadBytes(result, `${baseName(file.name)}-organized.pdf`);
      setDone(true);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong while organizing.");
    } finally {
      setWorking(false);
    }
  };

  const kept = order.filter((i) => !deleted.has(i)).length;

  return (
    <div className="space-y-5">
      <FileDropzone
        accept="application/pdf,.pdf"
        onFiles={onFile}
        hint="One PDF file — reorder and delete its pages"
      />

      {file && pageCount > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
          <span>
            <span className="font-semibold text-slate-900">{file.name}</span> —{" "}
            {pageCount} page{pageCount === 1 ? "" : "s"}
          </span>
          <span className="font-medium text-slate-600">
            {kept} kept · {deleted.size} deleted
          </span>
        </div>
      )}

      {order.length > 0 && (
        <>
          <p className="text-sm text-slate-600">
            Drag thumbnails to reorder. Click the bin button on a page to mark it
            for deletion (click again to restore).
          </p>
          <ol className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {order.map((pageIndex, pos) => {
              const isDeleted = deleted.has(pageIndex);
              const isDropTarget = dropAt === pos && dragFrom !== null && dragFrom !== pos;
              return (
                <li
                  key={pageIndex}
                  draggable
                  onDragStart={(e) => {
                    setDragFrom(pos);
                    e.dataTransfer.effectAllowed = "move";
                  }}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDropAt(pos);
                  }}
                  onDragLeave={() => setDropAt((d) => (d === pos ? null : d))}
                  onDrop={(e) => {
                    e.preventDefault();
                    onDrop(pos);
                  }}
                  onDragEnd={() => {
                    setDragFrom(null);
                    setDropAt(null);
                  }}
                  className={`relative overflow-hidden rounded-xl border-2 bg-white transition ${
                    isDropTarget
                      ? "border-emerald-500 shadow-md"
                      : "border-slate-200"
                  } ${dragFrom === pos ? "opacity-40" : ""}`}
                >
                  <span
                    aria-hidden="true"
                    className="absolute left-2 top-2 z-10 rounded-md bg-slate-900/70 px-1.5 py-0.5 text-xs font-bold text-white"
                  >
                    {pos + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleDelete(pageIndex)}
                    aria-pressed={isDeleted}
                    aria-label={isDeleted ? `Restore page ${pageIndex + 1}` : `Delete page ${pageIndex + 1}`}
                    className={`absolute right-2 top-2 z-10 rounded-md px-1.5 py-0.5 text-xs font-bold transition ${
                      isDeleted
                        ? "bg-emerald-600 text-white hover:bg-emerald-700"
                        : "bg-slate-900/70 text-white hover:bg-red-600"
                    }`}
                  >
                    {isDeleted ? "Restore" : "Delete"}
                  </button>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={thumbs.get(pageIndex)}
                    alt={`Page ${pageIndex + 1} thumbnail`}
                    draggable={false}
                    className={`aspect-[3/4] w-full cursor-grab bg-slate-100 object-contain active:cursor-grabbing ${
                      isDeleted ? "opacity-25 grayscale" : ""
                    }`}
                  />
                  {isDeleted && (
                    <span className="absolute inset-x-0 top-1/2 -translate-y-1/2 text-center text-sm font-bold uppercase tracking-widest text-red-600">
                      Deleted
                    </span>
                  )}
                  <div className="flex items-center justify-between border-t border-slate-100 px-2 py-1.5">
                    <span className="text-xs text-slate-500">
                      Original p.{pageIndex + 1}
                    </span>
                    <span className="flex gap-1">
                      <button
                        type="button"
                        onClick={() => move(pos, -1)}
                        disabled={pos === 0}
                        aria-label={`Move page ${pageIndex + 1} earlier`}
                        className={btnGhost}
                      >
                        ←
                      </button>
                      <button
                        type="button"
                        onClick={() => move(pos, 1)}
                        disabled={pos === order.length - 1}
                        aria-label={`Move page ${pageIndex + 1} later`}
                        className={btnGhost}
                      >
                        →
                      </button>
                    </span>
                  </div>
                </li>
              );
            })}
          </ol>

          <div className="flex gap-3">
            <button type="button" onClick={reset} className={`${btnGhost} flex-1 !py-3 !text-sm`}>
              Reset order
            </button>
          </div>
        </>
      )}

      {error && (
        <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      )}
      {done && (
        <p role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          Organized PDF downloaded. Check your downloads folder.
        </p>
      )}

      {order.length > 0 && (
        <button
          type="button"
          onClick={apply}
          disabled={working}
          className={btnPrimary}
        >
          {working ? "Saving…" : `Save organized PDF (${kept} pages)`}
        </button>
      )}
    </div>
  );
}
