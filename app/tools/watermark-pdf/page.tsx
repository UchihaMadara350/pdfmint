import ToolShell from "@/components/ToolShell";
import { WatermarkPdf } from "@/components/tools/extra";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Watermark PDF Online Free \u2013 Add Text Watermark",
  description: "Add a diagonal text watermark to every PDF page for free: CONFIDENTIAL, DRAFT or your own words. Control size, opacity and colour \u2014 in your browser, no uploads.",
  keywords: ["watermark pdf online free", "add watermark to pdf", "confidential pdf stamp"],
  path: "/tools/watermark-pdf",
});

const h1 = "Watermark PDF Online Free";
const introParagraphs = [
  "Mark a document as CONFIDENTIAL, DRAFT or DO NOT COPY with a diagonal text watermark stamped across every page. Choose the words, size, opacity and colour.",
  "The watermark is drawn into the PDF itself, so it shows in every reader and when printed. Everything runs in your browser \u2014 the file is never uploaded."
];
const steps = [
  {
    "heading": "Upload your PDF",
    "text": "Drag and drop your PDF, or click to browse."
  },
  {
    "heading": "Set the watermark",
    "text": "Type your text and adjust size, opacity and colour."
  },
  {
    "heading": "Download",
    "text": "Click add watermark and the stamped PDF downloads instantly."
  }
];
const faqs = [
  {
    "question": "How do I use the Watermark PDF Online Free tool?",
    "answer": "Use the tool above: add your file, choose the options, and download the result. No account is needed."
  },
  {
    "question": "Is my file uploaded anywhere?",
    "answer": "No. This tool runs entirely in your browser. Your file never leaves your device."
  },
  {
    "question": "Can a watermark be removed?",
    "answer": "A determined editor can remove almost any watermark from a PDF. Treat it as a clear visual label, not as security \u2014 use Protect PDF for password encryption."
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
    <ToolShell slug="watermark-pdf" h1={h1} introParagraphs={introParagraphs} steps={steps}
      schemaDescription="Add a diagonal text watermark to every PDF page for free: CONFIDENTIAL, DRAFT or your own words. Control size, opacity and colour \u2014 in your browser, no uploads." faqs={faqs}>
      <WatermarkPdf />
    </ToolShell>
  );
}
