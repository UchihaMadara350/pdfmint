import ToolShell from "@/components/ToolShell";
import { BatesPdf } from "@/components/tools/extra";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Bates Numbering PDF Online Free",
  description: "Add Bates numbers to a PDF online for free: sequential stamps like DOC-000001 on every page, with your prefix and start number. No uploads.",
  keywords: ["bates numbering pdf online free", "bates stamp pdf", "legal document numbering"],
  path: "/tools/bates-numbering",
});

const h1 = "Bates Numbering for PDF Online Free";
const introParagraphs = [
  "Legal and discovery workflows identify every page with a unique sequential stamp. Set your prefix, starting number and digit count \u2014 DOC-000001, DOC-000002, and so on.",
  "Choose any corner of the page for the stamp. Numbering runs locally; confidential documents never leave your device."
];
const steps = [
  {
    "heading": "Upload your PDF",
    "text": "Drag and drop your PDF, or click to browse."
  },
  {
    "heading": "Set prefix and start",
    "text": "e.g. prefix DOC-, start 1, six digits."
  },
  {
    "heading": "Download",
    "text": "The Bates-numbered PDF downloads instantly."
  }
];
const faqs = [
  {
    "question": "How do I use the Bates Numbering for PDF Online Free tool?",
    "answer": "Use the tool above: add your file, choose the options, and download the result. No account is needed."
  },
  {
    "question": "Is my file uploaded anywhere?",
    "answer": "No. This tool runs entirely in your browser. Your file never leaves your device."
  },
  {
    "question": "Can numbering continue across documents?",
    "answer": "Yes \u2014 set the start number to wherever the previous document ended and the sequence continues."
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
    <ToolShell slug="bates-numbering" h1={h1} introParagraphs={introParagraphs} steps={steps}
      schemaDescription="Add Bates numbers to a PDF online for free: sequential stamps like DOC-000001 on every page, with your prefix and start number. No uploads." faqs={faqs}>
      <BatesPdf />
    </ToolShell>
  );
}
