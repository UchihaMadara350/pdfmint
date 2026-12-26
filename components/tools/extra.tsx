"use client";

/**
 * Extended PDFMint tools. Every operation runs locally in the browser
 * (pdf-lib / pdf.js) — files are never uploaded.
 */
import { useEffect, useRef, useState } from "react";
import { PDFDocument } from "pdf-lib";
import FileDropzone from "@/components/FileDropzone";
import { readFileAsBytes, downloadBytes, parsePageRanges, baseName } from "@/lib/pdf-helpers";
import { loadPdfForRendering } from "@/lib/pdfjs";
import { extractPdfText } from "@/lib/pdf-text";
import {
  addWatermark, cropPdf, deletePages, reversePages, addBlankPages,
  readMetadata, writeMetadata, flattenPdf, addHeaderFooter, addBatesNumbering,
  nUpPdf, bookletPdf, resizePdf, textToPdf, signPdf, diffLines,
  validateRedactBox, PAGE_SIZES,
  type PageSizeName, type SignPosition, type RedactBox, type DiffLine,
} from "@/lib/pdf-ops";

const btn =
  "w-full rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50";
const input =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200";
const label = "mb-1.5 block text-sm font-semibold text-slate-700";
const note = "rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-800";

function usePdf() {
  const [file, setFile] = useState<File | null>(null);
  const [bytes, setBytes] = useState<Uint8Array | null>(null);
  const [pageCount, setPageCount] = useState<number | null>(null);
  const [working, setWorking] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<string | null>(null);

  const onFile = async (incoming: File[]) => {
    const f = incoming[0];
    setError(null); setDone(null); setFile(f); setBytes(null); setPageCount(null);
    try {
      const b = await readFileAsBytes(f);
      const doc = await PDFDocument.load(b);
      setBytes(b); setPageCount(doc.getPageCount());
    } catch {
      setError("That file doesn't look like a valid PDF. Encrypted or corrupted PDFs can't be processed here.");
      setFile(null);
    }
  };

  const run = async (fn: (b: Uint8Array) => Promise<{ out: Uint8Array; name: string; msg: string }>) => {
    if (!file || !bytes || working) return;
    setWorking(true); setError(null); setDone(null);
    try {
      const r = await fn(bytes);
      downloadBytes(r.out, r.name);
      setDone(r.msg);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
    } finally { setWorking(false); }
  };

  const header = (
    <>
      <FileDropzone accept="application/pdf,.pdf" onFiles={onFile} hint="One PDF file — processed on your device" />
      {file && pageCount !== null && (
        <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
          <span className="font-semibold text-slate-900">{file.name}</span> — {pageCount} page{pageCount === 1 ? "" : "s"}
        </div>
      )}
    </>
  );
  const footer = (
    <>
      {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
      {done && <p role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">{done}</p>}
    </>
  );
  const ready = !!file && !!bytes && pageCount !== null;
  return { file, bytes, pageCount, working, error, setError, done, setDone, onFile, run, header, footer, ready, setWorking };
}

function Choice<T extends string>({ value, set, options, aria }: {
  value: T; set: (v: T) => void; options: { value: T; label: string }[]; aria: string;
}) {
  return (
    <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={aria}>
      {options.map((o) => (
        <button key={o.value} type="button" role="radio" aria-checked={value === o.value}
          onClick={() => set(o.value)}
          className={`rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${value === o.value ? "border-emerald-500 bg-emerald-50 text-emerald-700" : "border-slate-300 bg-white text-slate-600 hover:border-slate-400"}`}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function WatermarkPdf() {
  const t = usePdf();
  const [text, setText] = useState("CONFIDENTIAL");
  const [size, setSize] = useState(48);
  const [opacity, setOpacity] = useState(18);
  const [color, setColor] = useState<"gray" | "red" | "blue">("gray");
  return (
    <div className="space-y-5">{t.header}
      <div><label className={label} htmlFor="wm-text">Watermark text</label>
        <input id="wm-text" className={input} value={text} onChange={(e) => setText(e.target.value)} maxLength={60} /></div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label className={label} htmlFor="wm-size">Text size ({size}pt)</label>
          <input id="wm-size" type="range" min={16} max={110} value={size} onChange={(e) => setSize(+e.target.value)} className="w-full" /></div>
        <div><label className={label} htmlFor="wm-op">Opacity ({opacity}%)</label>
          <input id="wm-op" type="range" min={5} max={80} value={opacity} onChange={(e) => setOpacity(+e.target.value)} className="w-full" /></div>
      </div>
      <div><span className={label}>Colour</span>
        <Choice aria="Watermark colour" value={color} set={setColor}
          options={[{ value: "gray", label: "Gray" }, { value: "red", label: "Red" }, { value: "blue", label: "Blue" }]} /></div>
      {t.footer}
      <button type="button" disabled={!t.ready || t.working || !text.trim()} className={btn}
        onClick={() => t.run(async (b) => ({ out: await addWatermark(b, { text, fontSize: size, opacity: opacity / 100, color }), name: `${baseName(t.file!.name)}-watermarked.pdf`, msg: "Watermarked PDF downloaded." }))}>
        {t.working ? "Adding watermark…" : "Add watermark to every page"}</button>
    </div>
  );
}

export function CropPdf() {
  const t = usePdf();
  const [m, setM] = useState({ top: 5, right: 5, bottom: 5, left: 5 });
  const set = (k: keyof typeof m) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setM((p) => ({ ...p, [k]: Math.max(0, Math.min(45, +e.target.value || 0)) }));
  return (
    <div className="space-y-5">{t.header}
      <p className={note}>Crop trims a percentage from each edge of every page — handy for removing scanner borders and wide margins. Content outside the crop is hidden, not deleted from the file.</p>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {(["top", "right", "bottom", "left"] as const).map((k) => (
          <div key={k}><label className={label} htmlFor={`crop-${k}`}>{k[0].toUpperCase() + k.slice(1)} %</label>
            <input id={`crop-${k}`} type="number" min={0} max={45} className={input} value={m[k]} onChange={set(k)} /></div>
        ))}
      </div>
      {t.footer}
      <button type="button" disabled={!t.ready || t.working} className={btn}
        onClick={() => t.run(async (b) => ({ out: await cropPdf(b, m), name: `${baseName(t.file!.name)}-cropped.pdf`, msg: "Cropped PDF downloaded." }))}>
        {t.working ? "Cropping…" : "Crop every page"}</button>
    </div>
  );
}

export function DeletePages() {
  const t = usePdf();
  const [ranges, setRanges] = useState("");
  return (
    <div className="space-y-5">{t.header}
      <div><label className={label} htmlFor="del-ranges">Pages to delete</label>
        <input id="del-ranges" className={input} value={ranges} onChange={(e) => setRanges(e.target.value)} placeholder="e.g. 2, 5-7, 10" />
        <p className="mt-1.5 text-xs text-slate-500">Page numbers start at 1. Everything else is kept, in order.</p></div>
      {t.footer}
      <button type="button" disabled={!t.ready || t.working || !ranges.trim()} className={btn}
        onClick={() => t.run(async (b) => ({ out: await deletePages(b, parsePageRanges(ranges, t.pageCount!)), name: `${baseName(t.file!.name)}-pages-deleted.pdf`, msg: "PDF with those pages deleted downloaded." }))}>
        {t.working ? "Deleting…" : "Delete those pages"}</button>
    </div>
  );
}

export function ReversePages() {
  const t = usePdf();
  return (
    <div className="space-y-5">{t.header}
      <p className="text-sm leading-relaxed text-slate-600">Reverses the page order — last page first. Useful for scans that came out back-to-front.</p>
      {t.footer}
      <button type="button" disabled={!t.ready || t.working} className={btn}
        onClick={() => t.run(async (b) => ({ out: await reversePages(b), name: `${baseName(t.file!.name)}-reversed.pdf`, msg: "Reversed PDF downloaded." }))}>
        {t.working ? "Reversing…" : "Reverse page order"}</button>
    </div>
  );
}

export function BlankPages() {
  const t = usePdf();
  const [count, setCount] = useState(1);
  const [where, setWhere] = useState<"start" | "end" | "after">("end");
  const [afterPage, setAfterPage] = useState(1);
  const [size, setSize] = useState<PageSizeName | "match">("match");
  const pos = where === "start" ? 0 : where === "end" ? (t.pageCount ?? 0) : afterPage;
  return (
    <div className="space-y-5">{t.header}
      <div className="grid gap-4 sm:grid-cols-3">
        <div><label className={label} htmlFor="blank-count">Blank pages</label>
          <input id="blank-count" type="number" min={1} max={100} className={input} value={count} onChange={(e) => setCount(+e.target.value || 1)} /></div>
        <div><label className={label} htmlFor="blank-after">After page (if chosen)</label>
          <input id="blank-after" type="number" min={0} className={input} value={afterPage} onChange={(e) => setAfterPage(+e.target.value || 0)} /></div>
        <div><label className={label} htmlFor="blank-size">Page size</label>
          <select id="blank-size" className={input} value={size} onChange={(e) => setSize(e.target.value as PageSizeName | "match")}>
            <option value="match">Match document</option>
            {Object.entries(PAGE_SIZES).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
          </select></div>
      </div>
      <div><span className={label}>Insert</span>
        <Choice aria="Insert position" value={where} set={setWhere}
          options={[{ value: "start", label: "At start" }, { value: "after", label: "After a page" }, { value: "end", label: "At end" }]} /></div>
      {t.footer}
      <button type="button" disabled={!t.ready || t.working} className={btn}
        onClick={() => t.run(async (b) => ({ out: await addBlankPages(b, { count, position: pos, size }), name: `${baseName(t.file!.name)}-blank-pages.pdf`, msg: "PDF with blank pages added downloaded." }))}>
        {t.working ? "Adding…" : "Add blank pages"}</button>
    </div>
  );
}

export function MetadataPdf() {
  const t = usePdf();
  const [meta, setMeta] = useState({ title: "", author: "", subject: "", keywords: "" });
  const [loadedFor, setLoadedFor] = useState<string | null>(null);
  useEffect(() => {
    if (t.bytes && t.file && loadedFor !== t.file.name + t.file.size) {
      readMetadata(t.bytes).then((m) => { setMeta(m); setLoadedFor(t.file!.name + t.file!.size); }).catch(() => {});
    }
  }, [t.bytes, t.file, loadedFor]);
  const field = (k: keyof typeof meta, lbl: string, ph: string) => (
    <div><label className={label} htmlFor={`meta-${k}`}>{lbl}</label>
      <input id={`meta-${k}`} className={input} value={meta[k]} placeholder={ph}
        onChange={(e) => setMeta((p) => ({ ...p, [k]: e.target.value }))} /></div>
  );
  return (
    <div className="space-y-5">{t.header}
      <p className="text-sm leading-relaxed text-slate-600">View and edit the document properties stored inside the PDF. Clear a field to remove that property.</p>
      <div className="grid gap-4 sm:grid-cols-2">
        {field("title", "Title", "Document title")}{field("author", "Author", "Author name")}
        {field("subject", "Subject", "What it is about")}{field("keywords", "Keywords (comma-separated)", "invoice, 2026, tax")}
      </div>
      {t.footer}
      <button type="button" disabled={!t.ready || t.working} className={btn}
        onClick={() => t.run(async (b) => ({ out: await writeMetadata(b, meta), name: `${baseName(t.file!.name)}-metadata.pdf`, msg: "PDF with updated metadata downloaded." }))}>
        {t.working ? "Saving…" : "Save metadata"}</button>
    </div>
  );
}

export function FlattenPdf() {
  const t = usePdf();
  return (
    <div className="space-y-5">{t.header}
      <p className={note}>Flattening bakes filled form fields into the page so they can no longer be edited. If the PDF has no form fields, you simply get a re-saved copy and we tell you so.</p>
      {t.footer}
      <button type="button" disabled={!t.ready || t.working} className={btn}
        onClick={() => t.run(async (b) => {
          const r = await flattenPdf(b);
          return { out: r.bytes, name: `${baseName(t.file!.name)}-flattened.pdf`,
            msg: r.fieldCount > 0 ? `Flattened ${r.fieldCount} form field${r.fieldCount === 1 ? "" : "s"} — PDF downloaded.` : "This PDF has no form fields to flatten — a re-saved copy was downloaded." };
        })}>
        {t.working ? "Flattening…" : "Flatten form fields"}</button>
    </div>
  );
}

export function HeaderFooterPdf() {
  const t = usePdf();
  const [header, setHeader] = useState("");
  const [footer, setFooter] = useState("Page {page} of {total}");
  const [align, setAlign] = useState<"left" | "center" | "right">("center");
  const [size, setSize] = useState(10);
  return (
    <div className="space-y-5">{t.header}
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label className={label} htmlFor="hf-header">Header text</label>
          <input id="hf-header" className={input} value={header} onChange={(e) => setHeader(e.target.value)} placeholder="e.g. Quarterly Report" /></div>
        <div><label className={label} htmlFor="hf-footer">Footer text</label>
          <input id="hf-footer" className={input} value={footer} onChange={(e) => setFooter(e.target.value)} placeholder="Page {page} of {total}" /></div>
      </div>
      <p className="text-xs text-slate-500">Placeholders: {"{page}"} current page, {"{total}"} page count, {"{date}"} today&apos;s date.</p>
      <div className="grid gap-4 sm:grid-cols-2">
        <div><span className={label}>Alignment</span>
          <Choice aria="Alignment" value={align} set={setAlign}
            options={[{ value: "left", label: "Left" }, { value: "center", label: "Center" }, { value: "right", label: "Right" }]} /></div>
        <div><label className={label} htmlFor="hf-size">Text size ({size}pt)</label>
          <input id="hf-size" type="range" min={7} max={20} value={size} onChange={(e) => setSize(+e.target.value)} className="w-full" /></div>
      </div>
      {t.footer}
      <button type="button" disabled={!t.ready || t.working} className={btn}
        onClick={() => t.run(async (b) => ({ out: await addHeaderFooter(b, { header, footer, align, fontSize: size }), name: `${baseName(t.file!.name)}-header-footer.pdf`, msg: "PDF with header/footer downloaded." }))}>
        {t.working ? "Stamping…" : "Add header & footer"}</button>
    </div>
  );
}

export function BatesPdf() {
  const t = usePdf();
  const [prefix, setPrefix] = useState("DOC-");
  const [start, setStart] = useState(1);
  const [digits, setDigits] = useState(6);
  const [position, setPosition] = useState<"bottom-right" | "bottom-left" | "top-right" | "top-left">("bottom-right");
  return (
    <div className="space-y-5">{t.header}
      <div className="grid gap-4 sm:grid-cols-3">
        <div><label className={label} htmlFor="bates-prefix">Prefix</label>
          <input id="bates-prefix" className={input} value={prefix} onChange={(e) => setPrefix(e.target.value)} maxLength={20} /></div>
        <div><label className={label} htmlFor="bates-start">Start number</label>
          <input id="bates-start" type="number" min={0} className={input} value={start} onChange={(e) => setStart(+e.target.value || 0)} /></div>
        <div><label className={label} htmlFor="bates-digits">Digits</label>
          <input id="bates-digits" type="number" min={1} max={12} className={input} value={digits} onChange={(e) => setDigits(+e.target.value || 6)} /></div>
      </div>
      <p className="text-xs text-slate-500">First page will be stamped “{prefix}{String(start).padStart(Math.max(1, Math.min(12, digits)), "0")}”.</p>
      <div><span className={label}>Position</span>
        <Choice aria="Bates position" value={position} set={setPosition}
          options={[{ value: "bottom-right", label: "Bottom right" }, { value: "bottom-left", label: "Bottom left" }, { value: "top-right", label: "Top right" }, { value: "top-left", label: "Top left" }]} /></div>
      {t.footer}
      <button type="button" disabled={!t.ready || t.working} className={btn}
        onClick={() => t.run(async (b) => ({ out: await addBatesNumbering(b, { prefix, start, digits, position }), name: `${baseName(t.file!.name)}-bates.pdf`, msg: "Bates-numbered PDF downloaded." }))}>
        {t.working ? "Stamping…" : "Add Bates numbers"}</button>
    </div>
  );
}

export function NUpPdf() {
  const t = usePdf();
  const [per, setPer] = useState<"2" | "4">("2");
  const [orient, setOrient] = useState<"landscape" | "portrait">("landscape");
  return (
    <div className="space-y-5">{t.header}
      <p className="text-sm leading-relaxed text-slate-600">Places 2 or 4 pages on each A4 sheet — great for handouts and saving paper. Pages are scaled to fit, never cropped.</p>
      <div className="grid gap-4 sm:grid-cols-2">
        <div><span className={label}>Pages per sheet</span>
          <Choice aria="Pages per sheet" value={per} set={setPer} options={[{ value: "2", label: "2-up" }, { value: "4", label: "4-up" }]} /></div>
        <div><span className={label}>Sheet orientation</span>
          <Choice aria="Orientation" value={orient} set={setOrient} options={[{ value: "landscape", label: "Landscape" }, { value: "portrait", label: "Portrait" }]} /></div>
      </div>
      {t.footer}
      <button type="button" disabled={!t.ready || t.working} className={btn}
        onClick={() => t.run(async (b) => ({ out: await nUpPdf(b, per === "2" ? 2 : 4, orient === "landscape"), name: `${baseName(t.file!.name)}-${per}up.pdf`, msg: `${per}-up PDF downloaded.` }))}>
        {t.working ? "Laying out…" : `Create ${per}-up PDF`}</button>
    </div>
  );
}

export function BookletPdf() {
  const t = usePdf();
  return (
    <div className="space-y-5">{t.header}
      <p className={note}>Imposes pages in saddle-stitch booklet order (last, first, second, second-last…) on A4 landscape sheets. Print double-sided, flip on the short edge, fold in half and staple. Page count is padded with blanks to a multiple of 4.</p>
      {t.footer}
      <button type="button" disabled={!t.ready || t.working} className={btn}
        onClick={() => t.run(async (b) => ({ out: await bookletPdf(b), name: `${baseName(t.file!.name)}-booklet.pdf`, msg: "Booklet PDF downloaded — print double-sided, flip on short edge, fold and staple." }))}>
        {t.working ? "Imposing…" : "Create booklet PDF"}</button>
    </div>
  );
}

export function ResizePdf() {
  const t = usePdf();
  const [size, setSize] = useState<PageSizeName>("A4");
  const [orient, setOrient] = useState<"portrait" | "landscape">("portrait");
  return (
    <div className="space-y-5">{t.header}
      <p className="text-sm leading-relaxed text-slate-600">Scales every page to fit the chosen paper size, centred with white margins if the shape differs. Nothing is cropped.</p>
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label className={label} htmlFor="resize-size">New page size</label>
          <select id="resize-size" className={input} value={size} onChange={(e) => setSize(e.target.value as PageSizeName)}>
            {Object.entries(PAGE_SIZES).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
          </select></div>
        <div><span className={label}>Orientation</span>
          <Choice aria="Orientation" value={orient} set={setOrient} options={[{ value: "portrait", label: "Portrait" }, { value: "landscape", label: "Landscape" }]} /></div>
      </div>
      {t.footer}
      <button type="button" disabled={!t.ready || t.working} className={btn}
        onClick={() => t.run(async (b) => ({ out: await resizePdf(b, size, orient === "landscape"), name: `${baseName(t.file!.name)}-${size.toLowerCase()}.pdf`, msg: `Resized to ${size} — PDF downloaded.` }))}>
        {t.working ? "Resizing…" : `Resize to ${size}`}</button>
    </div>
  );
}

export function ExtractText() {
  const t = usePdf();
  const [text, setText] = useState<string | null>(null);
  const extract = async () => {
    if (!t.bytes || t.working) return;
    t.setWorking(true); t.setError(null); t.setDone(null);
    try {
      const r = await extractPdfText(t.bytes);
      if (r.chars === 0) {
        t.setError("No embedded text found. This looks like a scanned/image PDF — extracting text from scans needs OCR, which PDFMint does not fake. Try a PDF created from a document.");
        setText(null);
      } else setText(r.text);
    } catch { t.setError("Could not read text from that PDF."); }
    finally { t.setWorking(false); }
  };
  return (
    <div className="space-y-5">{t.header}
      <p className="text-sm leading-relaxed text-slate-600">Pulls the embedded text out of a PDF so you can copy it or save it as a .txt file. Scanned PDFs have no embedded text — we say so instead of guessing.</p>
      {t.footer}
      <button type="button" disabled={!t.ready || t.working} className={btn} onClick={extract}>
        {t.working ? "Extracting…" : "Extract text"}</button>
      {text !== null && (
        <div className="space-y-3">
          <textarea readOnly value={text} rows={14} aria-label="Extracted text"
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 font-mono text-sm text-slate-800" />
          <div className="grid gap-3 sm:grid-cols-2">
            <button type="button" className={btn}
              onClick={() => downloadBytes(new TextEncoder().encode(text), `${baseName(t.file!.name)}.txt`, "text/plain")}>
              Download .txt</button>
            <button type="button" className="w-full rounded-xl border border-slate-300 bg-white px-5 py-3 font-semibold text-slate-700 transition hover:border-emerald-400"
              onClick={() => { navigator.clipboard?.writeText(text); t.setDone("Text copied to clipboard."); }}>
              Copy all text</button>
          </div>
        </div>
      )}
    </div>
  );
}

export function TextToPdf() {
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const make = async () => {
    setError(null); setDone(false);
    try {
      const out = await textToPdf(text, title);
      downloadBytes(out, `${title.trim() ? baseName(title.trim().replace(/\s+/g, "-").toLowerCase()) : "document"}.pdf`);
      setDone(true);
    } catch (e) { setError(e instanceof Error ? e.message : "Something went wrong."); }
  };
  return (
    <div className="space-y-5">
      <div><label className={label} htmlFor="tt-title">Title (optional)</label>
        <input id="tt-title" className={input} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="My document" /></div>
      <div><label className={label} htmlFor="tt-text">Your text</label>
        <textarea id="tt-text" rows={12} className={input} value={text} onChange={(e) => setText(e.target.value)}
          placeholder={"Paste or type your text here.\nBlank lines start new paragraphs."} /></div>
      <p className="text-xs text-slate-500">Plain-text formatting on A4 pages. For styled documents, write in your usual editor and export to PDF there.</p>
      {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
      {done && <p role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">PDF downloaded.</p>}
      <button type="button" disabled={!text.trim()} className={btn} onClick={make}>Create PDF</button>
    </div>
  );
}

/** Render one page to a canvas at the given scale (pdf.js, local only). */
async function renderPage(bytes: Uint8Array, pageNumber: number, scale: number) {
  const pdf = await loadPdfForRendering(bytes);
  const page = await pdf.getPage(pageNumber);
  const viewport = page.getViewport({ scale });
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(viewport.width);
  canvas.height = Math.round(viewport.height);
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, canvas.width, canvas.height);
  await page.render({ canvas, viewport }).promise;
  return { canvas, widthPt: viewport.width / scale, heightPt: viewport.height / scale };
}
const canvasPng = (canvas: HTMLCanvasElement) =>
  new Promise<Uint8Array>((resolve, reject) =>
    canvas.toBlob(async (blob) => {
      if (!blob) reject(new Error("Could not encode the page image."));
      else resolve(new Uint8Array(await blob.arrayBuffer()));
    }, "image/png"));

export function GrayscalePdf() {
  const t = usePdf();
  const [quality, setQuality] = useState<"standard" | "high">("standard");
  const convert = () => t.run(async (b) => {
    const scale = quality === "high" ? 2.5 : 1.8;
    const out = await PDFDocument.create();
    for (let p = 1; p <= t.pageCount!; p++) {
      const { canvas, widthPt, heightPt } = await renderPage(b, p, scale);
      const ctx = canvas.getContext("2d")!;
      const img = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const d = img.data;
      for (let i = 0; i < d.length; i += 4) {
        const g = Math.round(0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]);
        d[i] = d[i + 1] = d[i + 2] = g;
      }
      ctx.putImageData(img, 0, 0);
      const embedded = await out.embedPng(await canvasPng(canvas));
      const page = out.addPage([widthPt, heightPt]);
      page.drawImage(embedded, { x: 0, y: 0, width: widthPt, height: heightPt });
    }
    return { out: await out.save({ useObjectStreams: true }), name: `${baseName(t.file!.name)}-grayscale.pdf`, msg: "Grayscale PDF downloaded." };
  });
  return (
    <div className="space-y-5">{t.header}
      <p className={note}>Pages are re-rendered in black &amp; white. Honest trade-off: text becomes part of the page image (no longer selectable) and file size can grow. Good for cheaper printing.</p>
      <div><span className={label}>Quality</span>
        <Choice aria="Quality" value={quality} set={setQuality}
          options={[{ value: "standard", label: "Standard (faster)" }, { value: "high", label: "High (sharper, bigger)" }]} /></div>
      {t.footer}
      <button type="button" disabled={!t.ready || t.working} className={btn} onClick={convert}>
        {t.working ? "Converting…" : "Convert to grayscale"}</button>
    </div>
  );
}

export function RedactPdf() {
  const t = usePdf();
  const [boxes, setBoxes] = useState<RedactBox[]>([]);
  const [draft, setDraft] = useState<RedactBox>({ page: 1, xPct: 10, yPct: 10, wPct: 40, hPct: 6 });
  const addBox = () => {
    const err = validateRedactBox(draft, t.pageCount ?? 1);
    if (err) { t.setError(err); return; }
    t.setError(null); setBoxes((p) => [...p, draft]);
  };
  const redact = () => t.run(async (b) => {
    if (boxes.length === 0) throw new Error("Add at least one redaction box.");
    const src = await PDFDocument.load(b);
    const out = await PDFDocument.create();
    const redactedPages = new Set(boxes.map((x) => x.page));
    for (let p = 1; p <= t.pageCount!; p++) {
      if (!redactedPages.has(p)) {
        const [copied] = await out.copyPages(src, [p - 1]);
        out.addPage(copied);
      } else {
        // Re-render the page as an image with black boxes burned in, so the
        // covered text is genuinely gone — not just hidden under a rectangle.
        const { canvas, widthPt, heightPt } = await renderPage(b, p, 2.5);
        const ctx = canvas.getContext("2d")!;
        ctx.fillStyle = "#000000";
        for (const box of boxes.filter((x) => x.page === p)) {
          ctx.fillRect((box.xPct / 100) * canvas.width, (box.yPct / 100) * canvas.height,
            (box.wPct / 100) * canvas.width, (box.hPct / 100) * canvas.height);
        }
        const embedded = await out.embedPng(await canvasPng(canvas));
        const page = out.addPage([widthPt, heightPt]);
        page.drawImage(embedded, { x: 0, y: 0, width: widthPt, height: heightPt });
      }
    }
    return { out: await out.save({ useObjectStreams: true }), name: `${baseName(t.file!.name)}-redacted.pdf`,
      msg: "Redacted PDF downloaded. Covered pages were rebuilt as images, so the hidden text is removed, not just covered." };
  });
  const num = (k: keyof RedactBox, lbl: string) => (
    <div><label className={label} htmlFor={`red-${k}`}>{lbl}</label>
      <input id={`red-${k}`} type="number" className={input} value={draft[k]}
        onChange={(e) => setDraft((p) => ({ ...p, [k]: +e.target.value || 0 }))} /></div>
  );
  return (
    <div className="space-y-5">{t.header}
      <p className={note}>Add black boxes by page and position (% from the top-left of the page). Pages with boxes are rebuilt as images with the boxes burned in, so covered text cannot be copied out. Text on those pages becomes non-selectable.</p>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
        {num("page", "Page")}{num("xPct", "From left %")}{num("yPct", "From top %")}{num("wPct", "Width %")}{num("hPct", "Height %")}
      </div>
      <button type="button" disabled={!t.ready} onClick={addBox}
        className="w-full rounded-xl border border-slate-300 bg-white px-5 py-2.5 font-semibold text-slate-700 transition hover:border-emerald-400 disabled:opacity-50">
        Add redaction box</button>
      {boxes.length > 0 && (
        <ul className="space-y-2">
          {boxes.map((b, i) => (
            <li key={i} className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-700">
              <span className="flex-1">Page {b.page}: {b.wPct}% × {b.hPct}% box at ({b.xPct}%, {b.yPct}%)</span>
              <button type="button" aria-label={`Remove box ${i + 1}`} className="text-red-500 hover:text-red-700"
                onClick={() => setBoxes((p) => p.filter((_, j) => j !== i))}>✕</button>
            </li>
          ))}
        </ul>
      )}
      {t.footer}
      <button type="button" disabled={!t.ready || t.working || boxes.length === 0} className={btn} onClick={redact}>
        {t.working ? "Redacting…" : `Redact ${boxes.length} box${boxes.length === 1 ? "" : "es"} & download`}</button>
    </div>
  );
}

export function SignPdf() {
  const t = usePdf();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const [hasInk, setHasInk] = useState(false);
  const [page, setPage] = useState(1);
  const [position, setPosition] = useState<SignPosition>("bottom-right");
  const [width, setWidth] = useState(180);

  const pos = (e: React.PointerEvent) => {
    const c = canvasRef.current!;
    const r = c.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * c.width, y: ((e.clientY - r.top) / r.height) * c.height };
  };
  const start = (e: React.PointerEvent) => {
    drawing.current = true;
    const ctx = canvasRef.current!.getContext("2d")!;
    const p = pos(e); ctx.beginPath(); ctx.moveTo(p.x, p.y);
  };
  const move = (e: React.PointerEvent) => {
    if (!drawing.current) return;
    const ctx = canvasRef.current!.getContext("2d")!;
    ctx.strokeStyle = "#1e3a8a"; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.lineJoin = "round";
    const p = pos(e); ctx.lineTo(p.x, p.y); ctx.stroke(); setHasInk(true);
  };
  const clear = () => {
    const c = canvasRef.current!;
    c.getContext("2d")!.clearRect(0, 0, c.width, c.height);
    setHasInk(false);
  };
  const sign = () => t.run(async (b) => {
    const png = await canvasPng(canvasRef.current!);
    return { out: await signPdf(b, png, { pageIndex: page - 1, position, width }),
      name: `${baseName(t.file!.name)}-signed.pdf`, msg: "Signed PDF downloaded. This is a drawn signature image, not a cryptographic digital signature." };
  });
  return (
    <div className="space-y-5">{t.header}
      <div>
        <span className={label}>Draw your signature</span>
        <canvas ref={canvasRef} width={640} height={240} aria-label="Signature drawing area"
          className="w-full touch-none rounded-xl border-2 border-dashed border-slate-300 bg-white"
          onPointerDown={start} onPointerMove={move}
          onPointerUp={() => { drawing.current = false; }} onPointerLeave={() => { drawing.current = false; }} />
        <button type="button" onClick={clear} className="mt-2 text-sm font-semibold text-slate-500 hover:text-red-600">Clear signature</button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label className={label} htmlFor="sign-page">Place on page</label>
          <input id="sign-page" type="number" min={1} className={input} value={page} onChange={(e) => setPage(+e.target.value || 1)} /></div>
        <div><label className={label} htmlFor="sign-width">Signature width ({width}pt)</label>
          <input id="sign-width" type="range" min={80} max={320} value={width} onChange={(e) => setWidth(+e.target.value)} className="w-full" /></div>
      </div>
      <div><span className={label}>Position</span>
        <Choice aria="Signature position" value={position} set={setPosition}
          options={[{ value: "bottom-right", label: "Bottom right" }, { value: "bottom-left", label: "Bottom left" }, { value: "bottom-center", label: "Bottom center" }, { value: "top-right", label: "Top right" }]} /></div>
      <p className={note}>This stamps a drawn signature image onto the page. It is not a certificate-based digital signature.</p>
      {t.footer}
      <button type="button" disabled={!t.ready || t.working || !hasInk} className={btn} onClick={sign}>
        {t.working ? "Signing…" : "Sign & download"}</button>
    </div>
  );
}

export function ComparePdfs() {
  const [a, setA] = useState<{ name: string; text: string } | null>(null);
  const [b, setB] = useState<{ name: string; text: string } | null>(null);
  const [diff, setDiff] = useState<DiffLine[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [working, setWorking] = useState(false);

  const load = (set: (v: { name: string; text: string }) => void) => async (files: File[]) => {
    setError(null); setDiff(null);
    try {
      const r = await extractPdfText(await readFileAsBytes(files[0]));
      if (r.chars === 0) { setError(`"${files[0].name}" has no embedded text (scanned PDF?) — text comparison needs selectable text.`); return; }
      set({ name: files[0].name, text: r.text });
    } catch { setError("Could not read that PDF."); }
  };
  const compare = () => {
    if (!a || !b) return;
    setWorking(true);
    // Let the button state paint before the (bounded) diff runs.
    setTimeout(() => { setDiff(diffLines(a.text, b.text)); setWorking(false); }, 30);
  };
  const added = diff?.filter((d) => d.type === "added").length ?? 0;
  const removed = diff?.filter((d) => d.type === "removed").length ?? 0;
  const same = diff?.filter((d) => d.type === "same").length ?? 0;
  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <div><span className={label}>Original PDF</span>
          <FileDropzone accept="application/pdf,.pdf" onFiles={load(setA)} hint={a ? a.name : "First PDF"} /></div>
        <div><span className={label}>Revised PDF</span>
          <FileDropzone accept="application/pdf,.pdf" onFiles={load(setB)} hint={b ? b.name : "Second PDF"} /></div>
      </div>
      <p className="text-sm leading-relaxed text-slate-600">Compares the embedded text line by line: lines only in the revised file are green, lines removed from the original are red. Layout-only changes won&apos;t show.</p>
      {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
      <button type="button" disabled={!a || !b || working} className={btn} onClick={compare}>
        {working ? "Comparing…" : "Compare text"}</button>
      {diff && (
        <div className="space-y-3">
          <p className="text-sm font-semibold text-slate-700">
            {added === 0 && removed === 0
              ? "No text differences found — the embedded text is identical."
              : `${added} line${added === 1 ? "" : "s"} added, ${removed} removed, ${same} unchanged.`}
          </p>
          <div className="max-h-96 overflow-auto rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-xs leading-relaxed">
            {diff.map((d, i) => (
              <div key={i} className={d.type === "added" ? "bg-emerald-100 text-emerald-900" : d.type === "removed" ? "bg-red-100 text-red-900" : "text-slate-500"}>
                {d.type === "added" ? "+ " : d.type === "removed" ? "− " : "  "}{d.text}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
