import ToolShell from "@/components/ToolShell";
import CompressPdf from "@/components/tools/CompressPdf";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Compress PDF Online Free – Reduce PDF File Size",
  description:
    "Compress PDF online for free and reduce PDF file size for email and uploads. See honest before/after sizes — processed in your browser, files never uploaded.",
  keywords: [
    "compress pdf online free",
    "reduce pdf size",
    "shrink pdf file size",
    "pdf compressor",
    "make pdf smaller",
  ],
  path: "/tools/compress-pdf",
});

const h1 = "Compress PDF Online Free – Reduce File Size";

const introParagraphs = [
  "Email rejecting your PDF for being too big? PDFMint's free PDF compressor shrinks your file size right in your browser — and unlike most tools, it shows you honest before/after sizes instead of marketing promises.",
  "The tool re-saves your PDF with tighter internal storage, which typically trims 0–10% off bloated files. Because everything happens on your device, your document is never uploaded — safe for resumes, applications and work files.",
  "Compression here is lossless for your content: text and images are never touched, so quality is identical. If your PDF barely shrinks, we'll tell you that too — we'd rather be honest than silently degrade your file.",
];

const steps = [
  {
    heading: "Upload your PDF",
    text: "Drag and drop your PDF onto the upload area, or click to browse and select it from your device.",
  },
  {
    heading: "Compress it",
    text: "Click compress. The tool re-saves your PDF with tighter internal storage — all on your device, in seconds.",
  },
  {
    heading: "Compare and download",
    text: "Check the honest before/after file sizes, then download the smaller PDF — ready for email or upload forms.",
  },
];

const faqs = [
  {
    question: "How do I compress a PDF online for free?",
    answer:
      "Upload your PDF above and click compress. The tool re-saves it with tighter internal storage and shows you the exact before/after sizes. Download the smaller file — no account, no watermark, no payment.",
  },
  {
    question: "How much smaller will my PDF get?",
    answer:
      "Honestly: usually 0–10%. This tool re-saves your PDF with tighter internal storage, which helps with bloated files but can't do much for PDFs that are already well optimized. We show you the exact before/after sizes so you can see for yourself.",
  },
  {
    question: "Why didn't my scanned PDF get smaller?",
    answer:
      "Scanned PDFs are mostly photos, and photos are already compressed as JPEGs inside the file. Real size reduction for image-heavy PDFs requires downsampling the images (lowering their resolution), which this browser tool deliberately doesn't do — we'd rather be honest than silently degrade your scans.",
  },
  {
    question: "Will compression reduce the quality of my PDF?",
    answer:
      "No. This tool only reorganizes how the PDF is stored — it never touches your text or images, so quality is identical. If a tool promises huge savings with 'no quality loss', be skeptical: something has to give.",
  },
  {
    question: "Is my PDF uploaded anywhere?",
    answer:
      "No. Compression happens entirely in your browser. Your document never leaves your device.",
  },
  {
    question: "What's the maximum PDF size I can compress?",
    answer:
      "There's no fixed limit, but very large files (hundreds of megabytes) can be slow on phones. For best results, compress big PDFs on a desktop browser.",
  },
];

export default function CompressPdfPage() {
  return (
    <ToolShell
      slug="compress-pdf"
      h1={h1}
      introParagraphs={introParagraphs}
      steps={steps}
      schemaDescription="Free online tool to compress a PDF and reduce its file size, with honest before/after sizes. Runs entirely in your browser — no uploads, no sign-up."
      faqs={faqs}
    >
      <CompressPdf />
    </ToolShell>
  );
}
