import ToolShell from "@/components/ToolShell";
import { CropPdf } from "@/components/tools/extra";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Crop PDF Online Free \u2013 Trim PDF Margins",
  description: "Crop PDF pages online for free: trim a percentage from each edge to remove scanner borders and wide margins. Runs in your browser, no uploads.",
  keywords: ["crop pdf online free", "trim pdf margins", "remove white space pdf"],
  path: "/tools/crop-pdf",
});

const h1 = "Crop PDF Online Free \u2013 Trim Margins";
const introParagraphs = [
  "Scans often come with fat white borders and documents with margins wider than you need. Crop a percentage from the top, bottom, left and right of every page.",
  "Cropping changes the visible page area in every reader. It runs entirely in your browser, so your document stays on your device."
];
const steps = [
  {
    "heading": "Upload your PDF",
    "text": "Drag and drop your PDF, or click to browse."
  },
  {
    "heading": "Set the margins",
    "text": "Enter how much to trim from each edge, as a percentage."
  },
  {
    "heading": "Crop and download",
    "text": "Your trimmed PDF downloads immediately."
  }
];
const faqs = [
  {
    "question": "How do I use the Crop PDF Online Free tool?",
    "answer": "Use the tool above: add your file, choose the options, and download the result. No account is needed."
  },
  {
    "question": "Is my file uploaded anywhere?",
    "answer": "No. This tool runs entirely in your browser. Your file never leaves your device."
  },
  {
    "question": "Does cropping delete the hidden content?",
    "answer": "No \u2014 cropping hides content outside the new page area but does not erase it from the file. To permanently hide sensitive content, use Redact PDF instead."
  },
  {
    "question": "Is it really free?",
    "answer": "Yes \u2014 free with no sign-up and no watermark added by us. The site is supported by unobtrusive ads."
  },
  {
    "question": "Does it work on my phone?",
    "answer": "Yes, in any modern mobile browser. Pick the file from your files app and download the result."
  }
];

export default function Page() {
  return (
    <ToolShell slug="crop-pdf" h1={h1} introParagraphs={introParagraphs} steps={steps}
      schemaDescription="Crop PDF pages online for free: trim a percentage from each edge to remove scanner borders and wide margins. Runs in your browser, no uploads." faqs={faqs}>
      <CropPdf />
    </ToolShell>
  );
}
