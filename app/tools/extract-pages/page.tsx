import ToolShell from "@/components/ToolShell";
import ExtractPages from "@/components/tools/ExtractPages";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Extract Pages from PDF – Free Online PDF Tool",
  description:
    "Extract pages from a PDF online for free. Select the pages you need and save them as a new PDF — runs in your browser, no uploads, no sign-up required.",
  keywords: [
    "extract pages from pdf",
    "save pdf pages",
    "pdf page extractor",
    "pull pages from pdf",
    "copy pages from pdf",
  ],
  path: "/tools/extract-pages",
});

const h1 = "Extract Pages from PDF Online Free";

const introParagraphs = [
  "Need just a few pages out of a long PDF? PDFMint's free page extractor lets you pull individual pages from any PDF and save them as a brand-new file — pick pages visually from a grid, no typing page numbers required.",
  "Unlike the split tool (which takes typed page ranges), extraction is built for scattered pages: tap page 3, page 17 and page 42, and they land in one new PDF in proper page order. Everything runs in your browser, so your document never leaves your device.",
  "The new PDF keeps the original quality, formatting and selectable text of every page you picked. Your original file is never modified — you simply get a second, smaller PDF with exactly the pages you wanted.",
];

const steps = [
  {
    heading: "Upload your PDF",
    text: "Drag and drop your PDF onto the upload area, or click to browse and select it from your device.",
  },
  {
    heading: "Tap the pages you want",
    text: "Click the page thumbnails in the visual grid to select them. The extracted PDF keeps pages in their original order.",
  },
  {
    heading: "Extract and download",
    text: "Click extract and your new PDF — containing only the selected pages — downloads instantly.",
  },
];

const faqs = [
  {
    question: "How do I extract pages from a PDF online?",
    answer:
      "Upload your PDF above, tap the page thumbnails you want in the visual grid, and click extract. A brand-new PDF containing only those pages downloads to your device — no account needed.",
  },
  {
    question: "How is this different from Split PDF?",
    answer:
      "Split PDF takes page ranges you type (like 1-3, 5). Extract Pages lets you tap individual page numbers in a visual grid — better when the pages you want are scattered through the document.",
  },
  {
    question: "What order do the extracted pages appear in?",
    answer:
      "Page order, always — the new PDF contains your selected pages sorted from first to last, regardless of the order you tapped them in.",
  },
  {
    question: "Is my PDF uploaded anywhere?",
    answer:
      "No. Extraction happens entirely in your browser. Your document never leaves your device, which makes this safe for confidential files.",
  },
  {
    question: "Does the original PDF get changed?",
    answer:
      "No — your original file is never modified. You get a brand-new PDF containing only the pages you selected.",
  },
  {
    question: "Do the extracted pages keep their quality?",
    answer:
      "Yes. Pages are copied exactly as they are — fonts, images, layout and selectable text are all preserved.",
  },
];

export default function ExtractPagesPage() {
  return (
    <ToolShell
      slug="extract-pages"
      h1={h1}
      introParagraphs={introParagraphs}
      steps={steps}
      schemaDescription="Free online tool to extract individual pages from a PDF and save them as a new PDF. Runs entirely in your browser — no uploads, no sign-up."
      faqs={faqs}
    >
      <ExtractPages />
    </ToolShell>
  );
}
