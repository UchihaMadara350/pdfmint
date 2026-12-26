import ToolShell from "@/components/ToolShell";
import PdfToImages from "@/components/tools/PdfToImages";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "PDF to Images Online Free – Convert PDF Pages to PNG",
  description:
    "Convert PDF to images online for free: export every page as a high-resolution PNG (72–216 DPI). Runs in your browser — no uploads, no sign-up, 100% private.",
  keywords: [
    "pdf to images",
    "pdf to png",
    "convert pdf pages to images",
    "export pdf as png",
    "pdf to jpg alternative",
  ],
  path: "/tools/pdf-to-images",
});

const h1 = "PDF to Images Online Free – Export Pages as PNG";

const introParagraphs = [
  "Need your PDF pages as images? PDFMint's free PDF to PNG converter exports every page of your PDF as a crisp PNG image — pick Standard, High or Print resolution and download each page individually, or grab them all at once.",
  "Everything renders locally in your browser with the open-source pdf.js engine, so your document is never uploaded anywhere. That makes it safe for contracts, ID scans and other private files.",
  "PNG exports keep transparency and sharp text, which makes them ideal for presentations, design mockups, thumbnails, or sharing a single page on social media.",
];

const steps = [
  {
    heading: "Upload your PDF",
    text: "Drag and drop your PDF onto the upload area, or click to browse and select it from your device.",
  },
  {
    heading: "Choose a resolution",
    text: "Pick Standard (72 DPI), High (144 DPI) or Print (216 DPI). Higher resolutions make larger, sharper images.",
  },
  {
    heading: "Download the images",
    text: "Download each page as a PNG with one click, or use the download-all button to save every page one by one.",
  },
];

const faqs = [
  {
    question: "How do I convert PDF pages to PNG images?",
    answer:
      "Upload your PDF above, choose an export resolution, then click 'Download all pages as PNG' or the PNG button under any single page. Each page saves as its own PNG file named after your document, like invoice-p1.png.",
  },
  {
    question: "What resolution should I pick?",
    answer:
      "Standard (72 DPI) is fine for screen use and thumbnails. Choose High (144 DPI) for presentations and sharp on-screen reading. Print (216 DPI) gives the sharpest results for printing or zooming into details — the files are larger.",
  },
  {
    question: "Is converting PDF to PNG free?",
    answer:
      "Completely free, with no sign-up, no watermarks and no page limits. The conversion runs in your browser, so you can export as many documents as you like.",
  },
  {
    question: "Are my files uploaded to a server?",
    answer:
      "No. Pages are rendered to images locally in your browser using the open-source pdf.js library. Your PDF never leaves your device.",
  },
  {
    question: "Why do the pages download one by one instead of as a ZIP?",
    answer:
      "This site keeps every tool dependency-free and fully client-side, so bulk exports save each PNG as a separate file rather than bundling them into a ZIP archive. If your browser asks permission for multiple downloads, accept it once and every page will save.",
  },
  {
    question: "Will the images keep the original quality?",
    answer:
      "At 2x and 3x resolutions the exports are sharper than your screen can show — text stays crisp. Vector elements like text and shapes re-render cleanly at any resolution; scanned pages are limited by the quality of the original scan.",
  },
];

export default function PdfToImagesPage() {
  return (
    <ToolShell
      slug="pdf-to-images"
      h1={h1}
      introParagraphs={introParagraphs}
      steps={steps}
      schemaDescription="Free online tool to convert PDF pages to PNG images at up to 216 DPI. Renders entirely in your browser — no uploads, no sign-up."
      faqs={faqs}
    >
      <PdfToImages />
    </ToolShell>
  );
}
