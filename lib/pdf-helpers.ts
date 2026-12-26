/** Shared helpers for the client-side PDF tools. */

export async function readFileAsBytes(file: File): Promise<Uint8Array> {
  const buf = await file.arrayBuffer();
  return new Uint8Array(buf);
}

export function downloadBytes(
  bytes: Uint8Array,
  filename: string,
  mime = "application/pdf"
): void {
  // Copy into a fresh ArrayBuffer so the Blob never references a detached buffer.
  const copy = new Uint8Array(bytes.length);
  copy.set(bytes);
  const blob = new Blob([copy.buffer as ArrayBuffer], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}

export function formatBytes(n: number): string {
  if (!Number.isFinite(n) || n < 0) return "—";
  if (n < 1024) return `${n} B`;
  const units = ["KB", "MB", "GB"];
  let v = n / 1024;
  let u = 0;
  while (v >= 1024 && u < units.length - 1) {
    v /= 1024;
    u++;
  }
  return `${v.toFixed(v >= 10 ? 1 : 2)} ${units[u]}`;
}

/**
 * Parse page-range input like "1-3, 5, 8-10" into zero-based page indices,
 * clamped to [0, pageCount). Throws a human-readable error on bad input.
 */
export function parsePageRanges(input: string, pageCount: number): number[] {
  const pages = new Set<number>();
  const parts = input.split(",");
  for (const raw of parts) {
    const t = raw.trim();
    if (!t) continue;
    const range = t.match(/^(\d+)\s*-\s*(\d+)$/);
    if (range) {
      let a = parseInt(range[1], 10);
      let b = parseInt(range[2], 10);
      if (a > b) [a, b] = [b, a];
      for (let p = a; p <= b; p++) {
        if (p >= 1 && p <= pageCount) pages.add(p - 1);
      }
      continue;
    }
    if (/^\d+$/.test(t)) {
      const p = parseInt(t, 10);
      if (p >= 1 && p <= pageCount) pages.add(p - 1);
      continue;
    }
    throw new Error(
      `Couldn't understand "${t}". Use page numbers and ranges like 1-3, 5.`
    );
  }
  if (pages.size === 0) {
    throw new Error(
      `No valid pages in "${input.trim() || "…"}" — this PDF has ${pageCount} page${pageCount === 1 ? "" : "s"}.`
    );
  }
  return [...pages].sort((a, b) => a - b);
}

export function baseName(filename: string): string {
  return filename.replace(/\.[^.]+$/, "") || "document";
}
