import ToolShell from "@/components/ToolShell";
import { ComparePdfs } from "@/components/tools/extra";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Compare Two PDFs Online Free \u2013 Text Diff",
  description: "Compare two PDFs online for free: see added and removed text lines side by side. Both files are read locally in your browser \u2014 never uploaded.",
  keywords: ["compare pdf files online free", "pdf text comparison", "find differences between two pdfs"],
  path: "/tools/compare-pdfs",
});

const h1 = "Compare Two PDFs Online Free";
const introParagraphs = [
  "Got a revised contract or an updated draft? Compare the embedded text of two PDFs line by line: additions in green, removals in red, unchanged lines greyed.",
  "Both files are read on your device only. Note this compares text \u2014 pure layout or image changes won't show up."
];
const steps = [
  {
    "heading": "Add the original",
    "text": "Drop the first PDF into the left box."
  },
  {
    "heading": "Add the revised version",
    "text": "Drop the second PDF into the right box."
  },
  {
    "heading": "Compare",
    "text": "Click compare text to see every changed line."
  }
];
const faqs = [
  {
    "question": "How do I use the Compare Two PDFs Online Free tool?",
    "answer": "Use the tool above: add your file, choose the options, and download the result. No account is needed."
  },
  {
    "question": "Is my file uploaded anywhere?",
    "answer": "No. This tool runs entirely in your browser. Your file never leaves your device."
  },
  {
    "question": "Why does it say no embedded text?",
    "answer": "Scanned PDFs are page images without selectable text, so there is nothing to diff. Compare PDFs created from documents instead."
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
    <ToolShell slug="compare-pdfs" h1={h1} introParagraphs={introParagraphs} steps={steps}
      schemaDescription="Compare two PDFs online for free: see added and removed text lines side by side. Both files are read locally in your browser \u2014 never uploaded." faqs={faqs}>
      <ComparePdfs />
    </ToolShell>
  );
}
