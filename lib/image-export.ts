/**
 * Pure logic for the PDF to Images tool: resolution options, pixel math,
 * and output file naming. No DOM or PDF imports — safe to unit-test in Node.
 */

export interface ExportScale {
  label: string;
  /** pdf.js viewport scale (1 = 72 DPI). */
  scale: number;
  dpi: number;
}

export const EXPORT_SCALES: ExportScale[] = [
  { label: "Standard — 1x (72 DPI)", scale: 1, dpi: 72 },
  { label: "High — 2x (144 DPI)", scale: 2, dpi: 144 },
  { label: "Print — 3x (216 DPI)", scale: 3, dpi: 216 },
];

/** Pixel dimensions of a rendered page image. Page size is in PDF points. */
export function exportDimensions(
  pageWidthPt: number,
  pageHeightPt: number,
  scale: number
): { widthPx: number; heightPx: number } {
  return {
    widthPx: Math.round(pageWidthPt * scale),
    heightPx: Math.round(pageHeightPt * scale),
  };
}

/** Output filename for a page image, e.g. "invoice-p3.png". */
export function pageImageName(base: string, pageNumber: number): string {
  return `${base}-p${pageNumber}.png`;
}
