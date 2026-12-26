import ToolShell from "@/components/ToolShell";
import PageNumbers from "@/components/tools/PageNumbers";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Add Page Numbers to PDF Online Free",
  description:
    "Add page numbers to a PDF online for free: choose position, start number, size and label format. Runs in your browser — no uploads, no sign-up, 100% private.",
  keywords: [
    "add page numbers to pdf",
    "pdf page numbering",
    "stamp page numbers pdf",
    "number pdf pages online free",
  ],
  path: "/tools/page-numbers",
});

const h1 = "Add Page Numbers to PDF Online Free";

const introParagraphs = [
  "Long PDFs are hard to navigate without page numbers. PDFMint's free page-numbering tool stamps sequential numbers onto every page of your PDF — or just the pages you pick — with full control over position, start number, font size and label format.",
  "Numbering happens entirely in your browser, so your document never leaves your device. The stamps are real selectable PDF text (not flattened images), added with a clean Helvetica look that suits reports, theses, contracts and e-books.",
  "You can start numbering from any number — handy when your PDF is one chapter of a larger document — and choose labels like “1”, “Page 1” or “1 / 12”.",
];

const steps = [
  {
    heading: "Upload your PDF",
    text: "Drag and drop your PDF onto the upload area, or click to browse and select it from your device.",
  },
  {
    heading: "Set your options",
    text: "Pick a position (bottom center is the classic spot), a label format, the number to start from, font size and margin.",
  },
  {
    heading: "Stamp and download",
    text: "Click the button and your numbered PDF downloads instantly — the numbers are baked into the file.",
  },
];

const faqs = [
  {
    question: "How do I add page numbers to a PDF?",
    answer:
      "Upload your PDF above, choose where the numbers should appear (bottom center, bottom right, bottom left or top center), set the start number and font size, then click 'Add page numbers'. The numbered PDF downloads immediately.",
  },
  {
    question: "Can I start numbering from a number other than 1?",
    answer:
      "Yes. Set the start number to any value — for example 42 if your PDF continues from a previous chapter. Numbering runs sequentially from there.",
  },
  {
    question: "Can I number only some pages?",
    answer:
      "Yes. Switch to 'Custom range' and enter the pages you want stamped, like 3-10. Pages outside the range are left untouched.",
  },
  {
    question: "Will the page numbers be selectable text?",
    answer:
      "Yes. The stamps are added as real PDF text objects, not images, so they stay sharp at any zoom level and don't blur when printed.",
  },
  {
    question: "Is it free to add page numbers to a PDF?",
    answer:
      "Completely free, with no sign-up and no watermarks. Number as many PDFs as you like.",
  },
  {
    question: "Are my files uploaded to a server?",
    answer:
      "No. The stamping happens locally in your browser using the open-source pdf-lib library. Your PDF never leaves your device.",
  },
];

export default function PageNumbersPage() {
  return (
    <ToolShell
      slug="page-numbers"
      h1={h1}
      introParagraphs={introParagraphs}
      steps={steps}
      schemaDescription="Free online tool to stamp page numbers onto a PDF with custom position, start number, size and label format. Runs entirely in your browser — no uploads, no sign-up."
      faqs={faqs}
    >
      <PageNumbers />
    </ToolShell>
  );
}
