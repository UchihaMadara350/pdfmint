import ToolShell from "@/components/ToolShell";
import SplitPdf from "@/components/tools/SplitPdf";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Split PDF Online Free – Separate PDF Pages",
  description:
    "Split PDF online for free: extract pages or split a PDF by page ranges into separate files. Runs in your browser — no uploads, no sign-up, 100% private.",
  keywords: [
    "split pdf online free",
    "separate pdf pages",
    "split pdf by pages",
    "pdf splitter",
    "divide pdf",
  ],
  path: "/tools/split-pdf",
});

const h1 = "Split PDF Online Free – Extract Pages into New Files";

const introParagraphs = [
  "Need only a few pages from a long PDF? PDFMint's free PDF splitter lets you split a PDF online by page ranges — for example 1–3, 5, 8–10 — and downloads just the pages you need as a new PDF file.",
  "Splitting happens entirely in your browser, so your document is never uploaded anywhere. That's ideal for pulling a single chapter out of an e-book, separating an invoice from a bundle, or sharing just a few pages of a report.",
  "Page ranges are flexible: enter individual pages, ranges, or a mix of both. The extracted pages keep their original quality, formatting and selectable text — with no watermarks added.",
];

const steps = [
  {
    heading: "Upload your PDF",
    text: "Drag and drop your PDF file onto the upload area, or click to browse and select it from your device.",
  },
  {
    heading: "Choose the pages to keep",
    text: "Enter the pages you want — single pages like 5, ranges like 1-3, or combinations like 1-3, 5, 8-10.",
  },
  {
    heading: "Split and download",
    text: "Click split and your new PDF — containing only the pages you selected — downloads instantly.",
  },
];

const faqs = [
  {
    question: "How do I split a PDF into separate pages online?",
    answer:
      "Upload your PDF above, type the page numbers or ranges you want to keep (for example 1-3, 5), and click split. Only those pages are saved into a brand-new PDF that downloads to your device.",
  },
  {
    question: "How do I specify which pages to keep?",
    answer:
      "Type page numbers and ranges separated by commas, like 1-3, 5, 8-10. Page numbers start at 1. Pages outside your PDF's range are simply ignored, so you can't break anything by typing a number that's too big.",
  },
  {
    question: "Can I split one PDF into several files at once?",
    answer:
      "This tool creates one new PDF per run. To make several files, run it once per range — for example first 1-3, then 4-6. Each download is a separate PDF.",
  },
  {
    question: "Is it free to split a PDF online?",
    answer:
      "Completely free, with no sign-up and no watermarks. You can split as many PDFs as you need — the tool runs in your browser, so there are no server costs to pass on to you.",
  },
  {
    question: "Are my files uploaded to a server when I split them?",
    answer:
      "No. The split happens locally in your browser using the open-source pdf-lib library. Your PDF never leaves your device, which is why the tool is safe for legal papers, medical records and other private files.",
  },
  {
    question: "Will the split PDF keep its original quality?",
    answer:
      "Yes. Pages are copied byte-for-byte from the original — fonts, images, layout and selectable text are all preserved exactly.",
  },
];

export default function SplitPdfPage() {
  return (
    <ToolShell
      slug="split-pdf"
      h1={h1}
      introParagraphs={introParagraphs}
      steps={steps}
      schemaDescription="Free online tool to split a PDF by page ranges and extract selected pages into a new PDF. Runs entirely in your browser — no uploads, no sign-up."
      faqs={faqs}
    >
      <SplitPdf />
    </ToolShell>
  );
}
