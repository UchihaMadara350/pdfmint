/** Real-output tests for the extended tools: build PDFs, run ops, re-open and verify. */
import { PDFDocument, StandardFonts } from "pdf-lib";
import {
  addWatermark, cropPdf, cropBoxFor, deletePages, reversePages, addBlankPages,
  readMetadata, writeMetadata, flattenPdf, addHeaderFooter, expandPlaceholders,
  addBatesNumbering, batesLabel, nUpPdf, bookletPdf, bookletOrder, resizePdf,
  textToPdf, wrapText, signPdf, signPlacement, validateRedactBox, diffLines,
} from "../lib/pdf-ops";

let passed = 0, failed = 0;
function ok(name: string, cond: boolean, detail?: string) {
  if (cond) passed++;
  else { failed++; console.error(`FAIL: ${name}${detail ? ` — ${detail}` : ""}`); }
}

async function makePdf(pages: number, w = 595.28, h = 841.89): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  const font = await doc.embedFont(StandardFonts.Helvetica);
  for (let i = 0; i < pages; i++) {
    const p = doc.addPage([w, h]);
    p.drawText(`Page ${i + 1}`, { x: 56, y: h - 80, size: 20, font });
  }
  doc.setTitle("Original Title");
  doc.setAuthor("Original Author");
  return doc.save();
}
const count = async (b: Uint8Array) => (await PDFDocument.load(b)).getPageCount();

async function main() {
  const src = await makePdf(5);

  console.log("pdf-ops: stamp tools");
  ok("watermark keeps pages", (await count(await addWatermark(src, { text: "DRAFT" }))) === 5);
  ok("watermark grows file", (await addWatermark(src, { text: "DRAFT" })).length > src.length);
  await addWatermark(src, { text: "  " }).then(() => ok("empty watermark rejected", false), () => ok("empty watermark rejected", true));
  ok("header/footer keeps pages", (await count(await addHeaderFooter(src, { header: "Report", footer: "Page {page} of {total}" }))) === 5);
  ok("placeholders expand", expandPlaceholders("Page {page} of {total}", 3, 9) === "Page 3 of 9");
  ok("bates label pads", batesLabel("DOC-", 1, 6, 0) === "DOC-000001" && batesLabel("DOC-", 1, 6, 41) === "DOC-000042");
  ok("bates keeps pages", (await count(await addBatesNumbering(src, { prefix: "X", start: 100, digits: 4 }))) === 5);

  console.log("pdf-ops: page surgery");
  const box = cropBoxFor(600, 800, { top: 10, bottom: 10, left: 25, right: 25 });
  ok("crop math", box.x === 150 && box.y === 80 && box.width === 300 && box.height === 640, JSON.stringify(box));
  const cropped = await PDFDocument.load(await cropPdf(src, { top: 10, bottom: 10, left: 10, right: 10 }));
  ok("crop shrinks page", Math.abs(cropped.getPage(0).getWidth() - 595.28 * 0.8) < 1);
  ok("delete pages", (await count(await deletePages(src, [1, 3]))) === 3);
  await deletePages(src, [0, 1, 2, 3, 4]).then(() => ok("delete-all rejected", false), () => ok("delete-all rejected", true));
  ok("reverse keeps count", (await count(await reversePages(src))) === 5);
  ok("blank pages at end", (await count(await addBlankPages(src, { count: 2, position: 5, size: "match" }))) === 7);
  ok("blank pages at start A5", await (async () => {
    const d = await PDFDocument.load(await addBlankPages(src, { count: 1, position: 0, size: "A5" }));
    return d.getPageCount() === 6 && Math.abs(d.getPage(0).getWidth() - 419.53) < 1;
  })());

  console.log("pdf-ops: metadata + flatten");
  const meta = await readMetadata(src);
  ok("read metadata", meta.title === "Original Title" && meta.author === "Original Author" && meta.pageCount === 5);
  const meta2 = await readMetadata(await writeMetadata(src, { title: "New", author: "", subject: "S", keywords: "a, b" }));
  ok("write metadata", meta2.title === "New" && meta2.author === "" && meta2.subject === "S" && meta2.keywords.includes("a"));

  const formDoc = await PDFDocument.create();
  const fp = formDoc.addPage([595, 842]);
  formDoc.getForm().createTextField("name").addToPage(fp, { x: 56, y: 700, width: 200, height: 24 });
  const flat = await flattenPdf(await formDoc.save());
  ok("flatten reports fields", flat.fieldCount === 1);
  ok("flatten removes fields", (await PDFDocument.load(flat.bytes)).getForm().getFields().length === 0);
  ok("flatten no-field doc", (await flattenPdf(src)).fieldCount === 0);

  console.log("pdf-ops: layout");
  ok("2-up sheets", (await count(await nUpPdf(src, 2))) === 3);
  ok("4-up sheets", (await count(await nUpPdf(src, 4))) === 2);
  ok("booklet order 8", JSON.stringify(bookletOrder(8)) === "[7,0,1,6,5,2,3,4]", JSON.stringify(bookletOrder(8)));
  ok("booklet order pads blanks", JSON.stringify(bookletOrder(5)) === "[7,0,1,6,5,2,3,4]".replace("7", "-1").replace("6", "-1").replace("5", "-1"));
  ok("booklet sheets", (await count(await bookletPdf(src))) === 4); // 5 -> padded 8 -> 4 sides
  const resized = await PDFDocument.load(await resizePdf(src, "Letter"));
  ok("resize to Letter", Math.abs(resized.getPage(0).getWidth() - 612) < 1 && Math.abs(resized.getPage(0).getHeight() - 792) < 1);
  const resizedL = await PDFDocument.load(await resizePdf(src, "A4", true));
  ok("resize landscape", resizedL.getPage(0).getWidth() > resizedL.getPage(0).getHeight());

  console.log("pdf-ops: text + sign + redact + diff");
  ok("wrap text", wrapText("one two three four", 7).join("|") === "one two|three|four");
  const long = Array.from({ length: 120 }, (_, i) => `Line ${i} of the document with some words`).join("\n");
  ok("text-to-pdf paginates", (await count(await textToPdf(long, "Title"))) >= 2);
  const place = signPlacement(600, 800, 180, "bottom-right");
  ok("sign placement", place.x === 600 - 36 - 180 && place.y === 48);
  // 1x1 transparent PNG
  const png = Uint8Array.from(atob("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8Xw8AAwMCAO+ip1sAAAAASUVORK5CYII="), (c) => c.charCodeAt(0));
  ok("sign keeps pages", (await count(await signPdf(src, png, { pageIndex: 4, position: "bottom-right" }))) === 5);
  ok("redact box valid", validateRedactBox({ page: 1, xPct: 10, yPct: 10, wPct: 40, hPct: 6 }, 5) === null);
  ok("redact box overflow rejected", validateRedactBox({ page: 1, xPct: 80, yPct: 10, wPct: 40, hPct: 6 }, 5) !== null);
  ok("redact box bad page rejected", validateRedactBox({ page: 9, xPct: 0, yPct: 0, wPct: 10, hPct: 10 }, 5) !== null);
  const diff = diffLines("alpha\nbeta\ngamma", "alpha\nBETA\ngamma\ndelta");
  ok("diff counts", diff.filter((d) => d.type === "added").length === 2 && diff.filter((d) => d.type === "removed").length === 1 && diff.filter((d) => d.type === "same").length === 2, JSON.stringify(diff));
  ok("diff identical", diffLines("a\nb", "a\nb").every((d) => d.type === "same"));

  console.log(`\npdf-ops: ${passed} passed, ${failed} failed`);
  if (failed > 0) process.exitCode = 1;
}
main().catch((e) => { console.error(e); process.exitCode = 1; });
