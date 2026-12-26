/**
 * Real client-side PDF operations for the extended PDFMint tool set.
 * Pure/pdf-lib only (no DOM) so every operation is unit-testable in Node.
 * User files never leave the browser: callers pass bytes read locally.
 */
import { PDFDocument, StandardFonts, degrees, rgb } from "pdf-lib";

export const PAGE_SIZES = {
  A4: { label: "A4 (210 × 297 mm)", width: 595.28, height: 841.89 },
  Letter: { label: "US Letter (8.5 × 11 in)", width: 612, height: 792 },
  A5: { label: "A5 (148 × 210 mm)", width: 419.53, height: 595.28 },
  Legal: { label: "US Legal (8.5 × 14 in)", width: 612, height: 1008 },
} as const;
export type PageSizeName = keyof typeof PAGE_SIZES;

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/** Strip characters the standard Helvetica font cannot encode (WinAnsi-ish). */
export function sanitizeForStandardFont(text: string): string {
  return text.replace(/[^\x20-\x7E\xA0-\xFF]/g, "?");
}

/* ---------------- watermark ---------------- */
export async function addWatermark(
  bytes: Uint8Array,
  opts: { text: string; fontSize?: number; opacity?: number; angle?: number; color?: "gray" | "red" | "blue" }
): Promise<Uint8Array> {
  const text = sanitizeForStandardFont(opts.text.trim());
  if (!text) throw new Error("Enter watermark text first.");
  const doc = await PDFDocument.load(bytes);
  const font = await doc.embedFont(StandardFonts.HelveticaBold);
  const size = clamp(opts.fontSize ?? 48, 8, 200);
  const opacity = clamp(opts.opacity ?? 0.18, 0.03, 1);
  const angle = opts.angle ?? 45;
  const color =
    opts.color === "red" ? rgb(0.85, 0.15, 0.15) : opts.color === "blue" ? rgb(0.1, 0.3, 0.85) : rgb(0.45, 0.45, 0.5);
  for (const page of doc.getPages()) {
    const { width, height } = page.getSize();
    const tw = font.widthOfTextAtSize(text, size);
    // Center the rotated text: offset along the rotation direction by half width.
    const rad = (angle * Math.PI) / 180;
    page.drawText(text, {
      x: width / 2 - (Math.cos(rad) * tw) / 2,
      y: height / 2 - (Math.sin(rad) * tw) / 2,
      size, font, color, opacity, rotate: degrees(angle),
    });
  }
  return doc.save({ useObjectStreams: true });
}

/* ---------------- crop ---------------- */
export interface CropMargins { top: number; right: number; bottom: number; left: number } // percent 0-45
export function cropBoxFor(width: number, height: number, m: CropMargins) {
  const left = (clamp(m.left, 0, 45) / 100) * width;
  const right = (clamp(m.right, 0, 45) / 100) * width;
  const bottom = (clamp(m.bottom, 0, 45) / 100) * height;
  const top = (clamp(m.top, 0, 45) / 100) * height;
  const w = width - left - right;
  const h = height - bottom - top;
  if (w < 36 || h < 36) throw new Error("Those margins would leave almost no page. Reduce them.");
  return { x: left, y: bottom, width: w, height: h };
}
export async function cropPdf(bytes: Uint8Array, margins: CropMargins): Promise<Uint8Array> {
  const doc = await PDFDocument.load(bytes);
  for (const page of doc.getPages()) {
    const { width, height } = page.getSize();
    const box = cropBoxFor(width, height, margins);
    page.setCropBox(box.x, box.y, box.width, box.height);
    page.setMediaBox(box.x, box.y, box.width, box.height);
  }
  return doc.save({ useObjectStreams: true });
}

/* ---------------- delete / reverse / blank ---------------- */
export async function deletePages(bytes: Uint8Array, remove: number[]): Promise<Uint8Array> {
  const src = await PDFDocument.load(bytes);
  const total = src.getPageCount();
  const drop = new Set(remove.filter((i) => i >= 0 && i < total));
  if (drop.size === 0) throw new Error("Choose at least one page to delete.");
  if (drop.size >= total) throw new Error("You can't delete every page — keep at least one.");
  const keep = src.getPageIndices().filter((i) => !drop.has(i));
  const out = await PDFDocument.create();
  for (const p of await out.copyPages(src, keep)) out.addPage(p);
  return out.save({ useObjectStreams: true });
}

export async function reversePages(bytes: Uint8Array): Promise<Uint8Array> {
  const src = await PDFDocument.load(bytes);
  if (src.getPageCount() < 2) throw new Error("This PDF has only one page — nothing to reverse.");
  const out = await PDFDocument.create();
  const idx = src.getPageIndices().reverse();
  for (const p of await out.copyPages(src, idx)) out.addPage(p);
  return out.save({ useObjectStreams: true });
}

/** position: 0 = before first page, pageCount = after last, n = after page n. */
export async function addBlankPages(
  bytes: Uint8Array,
  opts: { count: number; position: number; size: PageSizeName | "match" }
): Promise<Uint8Array> {
  const count = clamp(Math.round(opts.count), 1, 100);
  const src = await PDFDocument.load(bytes);
  const total = src.getPageCount();
  const pos = clamp(Math.round(opts.position), 0, total);
  const out = await PDFDocument.create();
  const copied = await out.copyPages(src, src.getPageIndices());
  const ref = src.getPage(Math.min(pos, total - 1)).getSize();
  const dims = opts.size === "match" ? ref : PAGE_SIZES[opts.size];
  const insertBlank = () => out.addPage([dims.width, dims.height]);
  copied.forEach((page, i) => {
    if (i === pos) for (let k = 0; k < count; k++) insertBlank();
    out.addPage(page);
  });
  if (pos === total) for (let k = 0; k < count; k++) insertBlank();
  return out.save({ useObjectStreams: true });
}

/* ---------------- metadata ---------------- */
export interface PdfMetadata {
  title: string; author: string; subject: string; keywords: string;
  creator: string; producer: string; pageCount: number;
}
export async function readMetadata(bytes: Uint8Array): Promise<PdfMetadata> {
  const doc = await PDFDocument.load(bytes, { updateMetadata: false });
  return {
    title: doc.getTitle() ?? "", author: doc.getAuthor() ?? "",
    subject: doc.getSubject() ?? "", keywords: doc.getKeywords() ?? "",
    creator: doc.getCreator() ?? "", producer: doc.getProducer() ?? "",
    pageCount: doc.getPageCount(),
  };
}
export async function writeMetadata(
  bytes: Uint8Array,
  meta: Pick<PdfMetadata, "title" | "author" | "subject" | "keywords">
): Promise<Uint8Array> {
  const doc = await PDFDocument.load(bytes, { updateMetadata: false });
  doc.setTitle(meta.title);
  doc.setAuthor(meta.author);
  doc.setSubject(meta.subject);
  doc.setKeywords(meta.keywords.split(",").map((k) => k.trim()).filter(Boolean));
  doc.setModificationDate(new Date());
  return doc.save({ useObjectStreams: true });
}

/* ---------------- flatten form ---------------- */
export async function flattenPdf(bytes: Uint8Array): Promise<{ bytes: Uint8Array; fieldCount: number }> {
  const doc = await PDFDocument.load(bytes);
  const form = doc.getForm();
  const fieldCount = form.getFields().length;
  if (fieldCount > 0) form.flatten();
  return { bytes: await doc.save({ useObjectStreams: true }), fieldCount };
}

/* ---------------- header/footer + bates ---------------- */
export function expandPlaceholders(template: string, page: number, total: number, date = new Date()): string {
  return template
    .replaceAll("{page}", String(page))
    .replaceAll("{total}", String(total))
    .replaceAll("{date}", date.toISOString().slice(0, 10));
}
export async function addHeaderFooter(
  bytes: Uint8Array,
  opts: { header: string; footer: string; fontSize?: number; align?: "left" | "center" | "right" }
): Promise<Uint8Array> {
  if (!opts.header.trim() && !opts.footer.trim()) throw new Error("Enter a header, a footer, or both.");
  const doc = await PDFDocument.load(bytes);
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const size = clamp(opts.fontSize ?? 10, 6, 36);
  const total = doc.getPageCount();
  doc.getPages().forEach((page, i) => {
    const { width, height } = page.getSize();
    const draw = (raw: string, y: number) => {
      const text = sanitizeForStandardFont(expandPlaceholders(raw.trim(), i + 1, total));
      if (!text) return;
      const tw = font.widthOfTextAtSize(text, size);
      const x = opts.align === "left" ? 36 : opts.align === "right" ? width - 36 - tw : width / 2 - tw / 2;
      page.drawText(text, { x, y, size, font, color: rgb(0.3, 0.3, 0.35) });
    };
    draw(opts.header, height - 30);
    draw(opts.footer, 24);
  });
  return doc.save({ useObjectStreams: true });
}

export function batesLabel(prefix: string, start: number, digits: number, index: number): string {
  return `${prefix}${String(start + index).padStart(clamp(digits, 1, 12), "0")}`;
}
export async function addBatesNumbering(
  bytes: Uint8Array,
  opts: { prefix: string; start: number; digits: number; position?: "bottom-right" | "bottom-left" | "top-right" | "top-left" }
): Promise<Uint8Array> {
  const doc = await PDFDocument.load(bytes);
  const font = await doc.embedFont(StandardFonts.HelveticaBold);
  const size = 10;
  doc.getPages().forEach((page, i) => {
    const { width, height } = page.getSize();
    const text = sanitizeForStandardFont(batesLabel(opts.prefix, opts.start, opts.digits, i));
    const tw = font.widthOfTextAtSize(text, size);
    const right = (opts.position ?? "bottom-right").endsWith("right");
    const top = (opts.position ?? "bottom-right").startsWith("top");
    page.drawText(text, {
      x: right ? width - 36 - tw : 36,
      y: top ? height - 30 : 24,
      size, font, color: rgb(0.15, 0.15, 0.2),
    });
  });
  return doc.save({ useObjectStreams: true });
}

/* ---------------- N-up / booklet / resize (embed + scale) ---------------- */
export function nUpLayout(perSheet: 2 | 4) {
  return perSheet === 2 ? { cols: 2, rows: 1 } : { cols: 2, rows: 2 };
}
export async function nUpPdf(bytes: Uint8Array, perSheet: 2 | 4, landscape = true): Promise<Uint8Array> {
  const src = await PDFDocument.load(bytes);
  const total = src.getPageCount();
  const out = await PDFDocument.create();
  const embedded = await out.embedPdf(bytes, src.getPageIndices());
  const { cols, rows } = nUpLayout(perSheet);
  const sheetW = landscape ? PAGE_SIZES.A4.height : PAGE_SIZES.A4.width;
  const sheetH = landscape ? PAGE_SIZES.A4.width : PAGE_SIZES.A4.height;
  const margin = 24, gap = 12;
  const cellW = (sheetW - margin * 2 - gap * (cols - 1)) / cols;
  const cellH = (sheetH - margin * 2 - gap * (rows - 1)) / rows;
  for (let s = 0; s < total; s += perSheet) {
    const sheet = out.addPage([sheetW, sheetH]);
    for (let k = 0; k < perSheet && s + k < total; k++) {
      const ep = embedded[s + k];
      const scale = Math.min(cellW / ep.width, cellH / ep.height);
      const w = ep.width * scale, h = ep.height * scale;
      const col = k % cols, row = Math.floor(k / cols);
      sheet.drawPage(ep, {
        x: margin + col * (cellW + gap) + (cellW - w) / 2,
        y: sheetH - margin - (row + 1) * cellH - row * gap + (cellH - h) / 2,
        width: w, height: h,
      });
    }
  }
  return out.save({ useObjectStreams: true });
}

/** Saddle-stitch booklet order: pairs [last, first, second, second-last, …], padded to ×4. -1 = blank. */
export function bookletOrder(pageCount: number): number[] {
  const padded = Math.ceil(pageCount / 4) * 4;
  const order: number[] = [];
  for (let i = 0; i < padded / 2; i++) {
    const a = i % 2 === 0 ? padded - 1 - i : i;
    const b = i % 2 === 0 ? i : padded - 1 - i;
    order.push(a < pageCount ? a : -1, b < pageCount ? b : -1);
  }
  return order;
}
export async function bookletPdf(bytes: Uint8Array): Promise<Uint8Array> {
  const src = await PDFDocument.load(bytes);
  const total = src.getPageCount();
  if (total < 4) throw new Error("A booklet needs at least 4 pages.");
  const out = await PDFDocument.create();
  const embedded = await out.embedPdf(bytes, src.getPageIndices());
  const order = bookletOrder(total);
  const sheetW = PAGE_SIZES.A4.height, sheetH = PAGE_SIZES.A4.width; // A4 landscape
  const margin = 18, gap = 12;
  const cellW = (sheetW - margin * 2 - gap) / 2;
  const cellH = sheetH - margin * 2;
  for (let s = 0; s < order.length; s += 2) {
    const sheet = out.addPage([sheetW, sheetH]);
    [order[s], order[s + 1]].forEach((pageIndex, col) => {
      if (pageIndex < 0) return;
      const ep = embedded[pageIndex];
      const scale = Math.min(cellW / ep.width, cellH / ep.height);
      const w = ep.width * scale, h = ep.height * scale;
      sheet.drawPage(ep, {
        x: margin + col * (cellW + gap) + (cellW - w) / 2,
        y: margin + (cellH - h) / 2, width: w, height: h,
      });
    });
  }
  return out.save({ useObjectStreams: true });
}

export async function resizePdf(bytes: Uint8Array, sizeName: PageSizeName, landscape = false): Promise<Uint8Array> {
  const src = await PDFDocument.load(bytes);
  const out = await PDFDocument.create();
  const embedded = await out.embedPdf(bytes, src.getPageIndices());
  const base = PAGE_SIZES[sizeName];
  const targetW = landscape ? base.height : base.width;
  const targetH = landscape ? base.width : base.height;
  for (const ep of embedded) {
    const page = out.addPage([targetW, targetH]);
    const scale = Math.min(targetW / ep.width, targetH / ep.height);
    const w = ep.width * scale, h = ep.height * scale;
    page.drawPage(ep, { x: (targetW - w) / 2, y: (targetH - h) / 2, width: w, height: h });
  }
  return out.save({ useObjectStreams: true });
}

/* ---------------- text to PDF ---------------- */
export function wrapText(text: string, maxChars: number): string[] {
  const lines: string[] = [];
  for (const para of text.split(/\r?\n/)) {
    if (!para.trim()) { lines.push(""); continue; }
    let line = "";
    for (const word of para.split(/\s+/)) {
      if (line && line.length + 1 + word.length > maxChars) { lines.push(line); line = word; }
      else line = line ? `${line} ${word}` : word;
      while (line.length > maxChars) { lines.push(line.slice(0, maxChars)); line = line.slice(maxChars); }
    }
    if (line) lines.push(line);
  }
  return lines;
}
export async function textToPdf(text: string, title = ""): Promise<Uint8Array> {
  if (!text.trim()) throw new Error("Type or paste some text first.");
  const doc = await PDFDocument.create();
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  const { width, height } = PAGE_SIZES.A4;
  const margin = 56, size = 11, leading = 16;
  const maxChars = Math.floor((width - margin * 2) / (size * 0.52));
  let page = doc.addPage([width, height]);
  let y = height - margin;
  if (title.trim()) {
    page.drawText(sanitizeForStandardFont(title.trim()).slice(0, 90), { x: margin, y, size: 18, font: bold });
    y -= 32;
  }
  for (const line of wrapText(sanitizeForStandardFont(text), maxChars)) {
    if (y < margin) { page = doc.addPage([width, height]); y = height - margin; }
    if (line) page.drawText(line, { x: margin, y, size, font, color: rgb(0.1, 0.1, 0.12) });
    y -= leading;
  }
  if (title.trim()) doc.setTitle(title.trim());
  return doc.save({ useObjectStreams: true });
}

/* ---------------- sign (embed PNG signature) ---------------- */
export type SignPosition = "bottom-right" | "bottom-left" | "bottom-center" | "top-right";
export function signPlacement(pageW: number, pageH: number, sigW: number, position: SignPosition) {
  const w = clamp(sigW, 40, pageW - 72);
  const h = w * 0.38;
  const x = position === "bottom-left" ? 36 : position === "bottom-center" ? pageW / 2 - w / 2 : pageW - 36 - w;
  const y = position === "top-right" ? pageH - 36 - h : 48;
  return { x, y, width: w, height: h };
}
export async function signPdf(
  bytes: Uint8Array, signaturePng: Uint8Array,
  opts: { pageIndex: number; position: SignPosition; width?: number }
): Promise<Uint8Array> {
  const doc = await PDFDocument.load(bytes);
  const idx = clamp(Math.round(opts.pageIndex), 0, doc.getPageCount() - 1);
  const img = await doc.embedPng(signaturePng);
  const page = doc.getPage(idx);
  const { width, height } = page.getSize();
  const p = signPlacement(width, height, opts.width ?? 180, opts.position);
  page.drawImage(img, p);
  return doc.save({ useObjectStreams: true });
}

/* ---------------- redact box math (percent coords, top-left origin) ---------------- */
export interface RedactBox { page: number; xPct: number; yPct: number; wPct: number; hPct: number }
export function validateRedactBox(box: RedactBox, pageCount: number): string | null {
  if (!Number.isInteger(box.page) || box.page < 1 || box.page > pageCount) return `Page must be between 1 and ${pageCount}.`;
  if (box.xPct < 0 || box.yPct < 0 || box.wPct <= 0 || box.hPct <= 0) return "Position and size must be positive.";
  if (box.xPct + box.wPct > 100 || box.yPct + box.hPct > 100) return "The box extends past the page edge.";
  return null;
}

/* ---------------- text diff (compare PDFs) ---------------- */
export interface DiffLine { type: "same" | "added" | "removed"; text: string }
export function diffLines(aText: string, bText: string, maxLines = 4000): DiffLine[] {
  const a = aText.split(/\r?\n/).map((l) => l.trim()).filter(Boolean).slice(0, maxLines);
  const b = bText.split(/\r?\n/).map((l) => l.trim()).filter(Boolean).slice(0, maxLines);
  // LCS dynamic program (bounded above so it stays fast in-browser).
  const dp: number[][] = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--)
    for (let j = b.length - 1; j >= 0; j--)
      dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const out: DiffLine[] = [];
  let i = 0, j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) { out.push({ type: "same", text: a[i] }); i++; j++; }
    else if (dp[i + 1][j] >= dp[i][j + 1]) { out.push({ type: "removed", text: a[i] }); i++; }
    else { out.push({ type: "added", text: b[j] }); j++; }
  }
  while (i < a.length) out.push({ type: "removed", text: a[i++] });
  while (j < b.length) out.push({ type: "added", text: b[j++] });
  return out;
}
