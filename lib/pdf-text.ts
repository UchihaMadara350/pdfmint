/** Extract embedded text with pdf.js (client-side only). Scanned/image PDFs have no embedded text. */
import { loadPdfForRendering } from "./pdfjs";

export async function extractPdfText(bytes: Uint8Array): Promise<{ text: string; pageCount: number; chars: number }> {
  const pdf = await loadPdfForRendering(bytes);
  const pages: string[] = [];
  for (let p = 1; p <= pdf.numPages; p++) {
    const page = await pdf.getPage(p);
    const content = await page.getTextContent();
    let line = "";
    const lines: string[] = [];
    for (const item of content.items) {
      if (!("str" in item)) continue;
      line += item.str;
      if (item.hasEOL) { lines.push(line); line = ""; }
      else if (item.str && !item.str.endsWith(" ")) line += " ";
    }
    if (line.trim()) lines.push(line);
    pages.push(lines.join("\n").replace(/[ \t]+\n/g, "\n").trim());
  }
  const text = pages
    .map((t, i) => (pdf.numPages > 1 ? `--- Page ${i + 1} ---\n${t}` : t))
    .join("\n\n");
  return { text, pageCount: pdf.numPages, chars: text.replace(/\s/g, "").length };
}
