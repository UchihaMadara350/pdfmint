import ToolShell from "@/components/ToolShell";
import ImagesToPdf from "@/components/tools/ImagesToPdf";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "JPG to PDF Online Free – Convert Images to PDF",
  description:
    "Convert JPG, PNG and other images to PDF online for free. Combine photos and scans into one PDF in your browser — no uploads, no watermark, no sign-up.",
  keywords: [
    "jpg to pdf online free",
    "images to pdf",
    "png to pdf",
    "photo to pdf",
    "convert image to pdf",
  ],
  path: "/tools/images-to-pdf",
});

const h1 = "JPG to PDF Online Free – Convert Images to PDF";

const introParagraphs = [
  "Turn JPG, PNG and other images into a single PDF online — free, with no watermark. Perfect for phone scans, photos of documents, certificates, receipts and ID proofs that need to be shared as one tidy file.",
  "Each image becomes one full page in the PDF, in whatever order you arrange them. Everything is converted right in your browser, so your photos are never uploaded to a server — safe for personal and sensitive images.",
  "The result is a clean, shareable PDF that opens on any phone or computer and prints well on standard printers. No sign-up, no email address, no limits on how many times you use it.",
];

const steps = [
  {
    heading: "Add your images",
    text: "Drag and drop JPG or PNG files onto the upload area, or click to browse and select them from your device.",
  },
  {
    heading: "Arrange the page order",
    text: "Use the up and down arrows on each image to set the order. The first image in your list becomes page 1 of the PDF.",
  },
  {
    heading: "Convert and download",
    text: "Click convert and your images are combined into a single PDF that downloads instantly.",
  },
];

const faqs = [
  {
    question: "How do I convert JPG to PDF online for free?",
    answer:
      "Add your JPG images above, arrange them in the order you want the pages to appear, and click convert. All the images are combined into one PDF that downloads to your device — no account or payment needed.",
  },
  {
    question: "Which image formats are supported?",
    answer:
      "JPG/JPEG and PNG — the two formats phones and cameras produce. Each image becomes one full page in the PDF, in the order you arrange them.",
  },
  {
    question: "Can I change the order of the images?",
    answer:
      "Yes. Use the up and down arrows on each image to arrange the page order before converting. Page 1 of the PDF is the first image in your list.",
  },
  {
    question: "Are my photos uploaded to a server?",
    answer:
      "No. Conversion happens entirely in your browser. Your photos never leave your device, so this is safe for ID scans, certificates and personal photos.",
  },
  {
    question: "Will the PDF be high quality enough to print?",
    answer:
      "Yes — images are embedded at their original resolution (very large photos are scaled to a sane page size so the PDF stays manageable). The result prints cleanly on standard printers.",
  },
  {
    question: "Is there a watermark on the converted PDF?",
    answer:
      "No. The PDF contains only your images, exactly as you arranged them — no branding, no watermarks, no footer text added.",
  },
];

export default function ImagesToPdfPage() {
  return (
    <ToolShell
      slug="images-to-pdf"
      h1={h1}
      introParagraphs={introParagraphs}
      steps={steps}
      schemaDescription="Free online tool to convert JPG and PNG images into a single PDF. Runs entirely in your browser — no uploads, no watermark, no sign-up."
      faqs={faqs}
    >
      <ImagesToPdf />
    </ToolShell>
  );
}
