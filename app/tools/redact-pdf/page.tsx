import ToolShell from "@/components/ToolShell";
import { RedactPdf } from "@/components/tools/extra";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Redact PDF Online Free \u2013 Black Out Text",
  description: "Redact a PDF online for free: black out sensitive areas so the covered text is genuinely removed, not just hidden. In your browser, no uploads.",
  keywords: ["redact pdf online free", "black out pdf text", "remove sensitive information pdf"],
  path: "/tools/redact-pdf",
});

const h1 = "Redact PDF Online Free";
const introParagraphs = [
  "Black out account numbers, names or addresses before sharing a document. Add boxes by page and position, as percentages from the top-left of the page.",
  "Unlike tools that draw a rectangle over live text, pages with boxes are rebuilt as images with the boxes burned in \u2014 covered text cannot be copied back out."
];
const steps = [
  {
    "heading": "Upload your PDF",
    "text": "Drag and drop your PDF, or click to browse."
  },
  {
    "heading": "Add redaction boxes",
    "text": "Set page, position and size for each box."
  },
  {
    "heading": "Redact and download",
    "text": "Covered pages are rebuilt with boxes burned in."
  }
];
const faqs = [
  {
    "question": "How do I use the Redact PDF Online Free tool?",
    "answer": "Use the tool above: add your file, choose the options, and download the result. No account is needed."
  },
  {
    "question": "Is my file uploaded anywhere?",
    "answer": "No. This tool runs entirely in your browser. Your file never leaves your device."
  },
  {
    "question": "Can redacted text be recovered?",
    "answer": "Pages containing boxes are re-rendered as images, so the covered text is not present in the output file at all. Always open the result and check coverage before sharing."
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
    <ToolShell slug="redact-pdf" h1={h1} introParagraphs={introParagraphs} steps={steps}
      schemaDescription="Redact a PDF online for free: black out sensitive areas so the covered text is genuinely removed, not just hidden. In your browser, no uploads." faqs={faqs}>
      <RedactPdf />
    </ToolShell>
  );
}
