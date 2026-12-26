/**
 * Pure logic for the Page Numbers tool: label formatting and stamp placement.
 * No DOM or PDF imports — safe to unit-test in Node.
 */

export type NumberPosition =
  | "bottom-center"
  | "bottom-right"
  | "bottom-left"
  | "top-center";

export type NumberFormat = "plain" | "page-n" | "n-of-total";

/** Render the stamped label, e.g. "5", "Page 5" or "5 / 12". */
export function formatPageNumber(
  n: number,
  total: number,
  format: NumberFormat
): string {
  switch (format) {
    case "page-n":
      return `Page ${n}`;
    case "n-of-total":
      return `${n} / ${total}`;
    default:
      return `${n}`;
  }
}

/**
 * Rough text-width estimate for Helvetica-like fonts so the stamp can be
 * centered/right-aligned without measuring on a canvas. Conservative factor
 * (0.55 × size per char) keeps the stamp clear of the page edge.
 */
export function estimateTextWidth(text: string, fontSize: number): number {
  return text.length * fontSize * 0.55;
}

export interface StampPosition {
  x: number;
  y: number;
}

/**
 * Compute the drawText origin for a page number stamp.
 * Coordinates are in PDF points with the origin at the bottom-left.
 * `margin` is the gap from the page edge; `textWidth` the rendered width.
 */
export function stampPosition(
  position: NumberPosition,
  pageWidth: number,
  pageHeight: number,
  margin: number,
  fontSize: number,
  textWidth: number
): StampPosition {
  const centerX = pageWidth / 2 - textWidth / 2;
  const bottomY = margin;
  const topY = pageHeight - margin - fontSize;
  switch (position) {
    case "bottom-right":
      return { x: pageWidth - margin - textWidth, y: bottomY };
    case "bottom-left":
      return { x: margin, y: bottomY };
    case "top-center":
      return { x: centerX, y: topY };
    default:
      return { x: centerX, y: bottomY };
  }
}

/** Human preview of the stamped range, e.g. "5–12". */
export function stampRangePreview(start: number, count: number): string {
  if (count <= 0) return "—";
  if (count === 1) return `${start}`;
  return `${start}–${start + count - 1}`;
}
