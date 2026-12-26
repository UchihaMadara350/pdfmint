/**
 * Client-side pdf.js (pdfjs-dist) setup shared by the image-rendering tools.
 * Imported only from "use client" components — never on the server.
 */
import * as pdfjsLib from "pdfjs-dist";
import type { PDFDocumentProxy } from "pdfjs-dist";

let configured = false;

function ensureConfigured(): void {
  if (configured) return;
  // Bundled worker via asset URL — works with both webpack and Turbopack.
  pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
    "pdfjs-dist/build/pdf.worker.min.mjs",
    import.meta.url
  ).toString();
  configured = true;
}

/** Load a PDF from raw bytes for rendering (not for pdf-lib edits). */
export async function loadPdfForRendering(bytes: Uint8Array): Promise<PDFDocumentProxy> {
  ensureConfigured();
  // Copy bytes so pdf.js owns a transferable buffer.
  const copy = new Uint8Array(bytes.length);
  copy.set(bytes);
  const task = pdfjsLib.getDocument({ data: copy });
  return task.promise;
}

export type { PDFDocumentProxy };
