"use client";

import { useState } from "react";
import { PDFDocument } from "pdf-lib";
import FileDropzone from "@/components/FileDropzone";
import { readFileAsBytes, downloadBytes, formatBytes } from "@/lib/pdf-helpers";

const btnPrimary =
  "w-full rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50";

export default function ImagesToPdf() {
  const [images, setImages] = useState<File[]>([]);
  const [working, setWorking] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const addFiles = (incoming: File[]) => {
    setError(null);
    setDone(false);
    const ok = incoming.filter(
      (f) => f.type === "image/jpeg" || f.type === "image/png"
    );
    if (ok.length < incoming.length) {
      setError("Only JPG and PNG images were added — other file types were skipped.");
    }
    setImages((prev) => [...prev, ...ok]);
  };

  const move = (index: number, dir: -1 | 1) => {
    setImages((prev) => {
      const next = [...prev];
      const j = index + dir;
      if (j < 0 || j >= next.length) return prev;
      [next[index], next[j]] = [next[j], next[index]];
      return next;
    });
  };

  const removeAt = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const convert = async () => {
    setWorking(true);
    setError(null);
    setDone(false);
    try {
      const doc = await PDFDocument.create();
      for (const img of images) {
        const bytes = await readFileAsBytes(img);
        const embedded =
          img.type === "image/png" ? await doc.embedPng(bytes) : await doc.embedJpg(bytes);
        // Keep very large photos at a sane page size (max 1000pt on the long edge).
        const scale = Math.min(1, 1000 / Math.max(embedded.width, embedded.height));
        const w = embedded.width * scale;
        const h = embedded.height * scale;
        const page = doc.addPage([w, h]);
        page.drawImage(embedded, { x: 0, y: 0, width: w, height: h });
      }
      const pdfBytes = await doc.save();
      downloadBytes(pdfBytes, "images.pdf");
      setDone(true);
    } catch {
      setError(
        "One of the images couldn't be read. Try re-saving it as a JPG or PNG and upload again."
      );
    } finally {
      setWorking(false);
    }
  };

  return (
    <div className="space-y-5">
      <FileDropzone
        accept="image/jpeg,image/png,.jpg,.jpeg,.png"
        multiple
        onFiles={addFiles}
        hint="JPG and PNG images only — each becomes one PDF page"
      />

      {images.length > 0 && (
        <div>
          <p className="mb-2 text-sm font-semibold text-slate-700">
            {images.length} image{images.length === 1 ? "" : "s"} — use the arrows to
            set the page order
          </p>
          <ol className="space-y-2">
            {images.map((img, i) => (
              <li
                key={`${img.name}-${img.size}-${i}`}
                className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-sm font-bold text-emerald-700">
                  {i + 1}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium text-slate-800">
                    {img.name}
                  </span>
                  <span className="block text-xs text-slate-500">{formatBytes(img.size)}</span>
                </span>
                <button
                  type="button"
                  onClick={() => move(i, -1)}
                  disabled={i === 0}
                  aria-label={`Move ${img.name} up`}
                  className="rounded-lg px-2 py-1 text-slate-500 transition hover:bg-slate-200 disabled:opacity-30"
                >
                  ↑
                </button>
                <button
                  type="button"
                  onClick={() => move(i, 1)}
                  disabled={i === images.length - 1}
                  aria-label={`Move ${img.name} down`}
                  className="rounded-lg px-2 py-1 text-slate-500 transition hover:bg-slate-200 disabled:opacity-30"
                >
                  ↓
                </button>
                <button
                  type="button"
                  onClick={() => removeAt(i)}
                  aria-label={`Remove ${img.name}`}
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
          PDF downloaded. Check your downloads folder.
        </p>
      )}

      <button
        type="button"
        onClick={convert}
        disabled={images.length === 0 || working}
        className={btnPrimary}
      >
        {working ? "Converting…" : `Convert ${images.length} image${images.length === 1 ? "" : "s"} to PDF`}
      </button>
      <p className="text-center text-xs text-slate-400">
        Tip: perfect for turning phone scans and photos into a single shareable PDF.
      </p>
    </div>
  );
}
