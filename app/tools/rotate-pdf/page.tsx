import ToolShell from "@/components/ToolShell";
import RotatePdf from "@/components/tools/RotatePdf";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Rotate PDF Online Free – Rotate PDF Pages",
  description:
    "Rotate PDF pages online for free: fix sideways or upside-down pages by 90°, 180° or 270°. Rotate all pages or selected ones — in your browser, no uploads.",
  keywords: [
    "rotate pdf online free",
    "rotate pdf pages",
    "fix sideways pdf",
    "rotate pdf 90 degrees",
  ],
  path: "/tools/rotate-pdf",
});

const h1 = "Rotate PDF Online Free – Fix Sideways Pages";

const introParagraphs = [
  "Scanned a document that opens sideways? PDFMint's free PDF rotator lets you rotate PDF pages online by 90°, 180° or 270° — rotate every page at once, or just the ones you pick.",
  "Rotation fixes the page orientation properly, so the corrected PDF opens the right way up in every reader, on every device. It works entirely in your browser, so your document is never uploaded anywhere.",
  "Only the orientation setting changes — your text, images and layout are untouched, which means zero quality loss. No sign-up, no watermark, no limits.",
];

const steps = [
  {
    heading: "Upload your PDF",
    text: "Drag and drop your PDF onto the upload area, or click to browse and select it from your device.",
  },
  {
    heading: "Choose pages and angle",
    text: "Pick 90°, 180° or 270°. Leave the page field empty to rotate every page, or enter specific pages like 2, 5-7.",
  },
  {
    heading: "Rotate and download",
    text: "Click rotate and your corrected PDF downloads instantly — opening the right way up everywhere.",
  },
];

const faqs = [
  {
    question: "How do I rotate a PDF online for free?",
    answer:
      "Upload your PDF above, choose the rotation angle (90°, 180° or 270°) and which pages to rotate, then click rotate. The corrected PDF downloads to your device immediately — no account needed.",
  },
  {
    question: "Can I rotate only some pages instead of all of them?",
    answer:
      "Yes. Enter the page numbers you want (like 2, 5-7) and only those pages rotate. Leave the field empty to rotate every page in the document.",
  },
  {
    question: "Why does my scanned PDF open sideways?",
    answer:
      "Scanners and phone cameras often save pages with the wrong orientation flag, or none at all. Rotating the pages here rewrites the orientation properly so the PDF opens correctly everywhere.",
  },
  {
    question: "Is my PDF uploaded anywhere?",
    answer:
      "No. Rotation happens entirely in your browser. Your document never leaves your device.",
  },
  {
    question: "Does rotating change the quality of my PDF?",
    answer:
      "No. Rotation only changes each page's orientation setting — the content itself is untouched, so text and images keep their original quality.",
  },
  {
    question: "Can I rotate a PDF on my phone?",
    answer:
      "Yes. The rotator works in any modern mobile browser. Upload the PDF from your files app, choose the angle, and download the fixed file.",
  },
];

export default function RotatePdfPage() {
  return (
    <ToolShell
      slug="rotate-pdf"
      h1={h1}
      introParagraphs={introParagraphs}
      steps={steps}
      schemaDescription="Free online tool to rotate PDF pages by 90°, 180° or 270° — all pages or selected ones. Runs entirely in your browser — no uploads, no sign-up."
      faqs={faqs}
    >
      <RotatePdf />
    </ToolShell>
  );
}
