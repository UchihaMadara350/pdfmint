import ToolShell from "@/components/ToolShell";
import { ReversePages } from "@/components/tools/extra";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Reverse PDF Page Order Online Free",
  description: "Reverse the page order of a PDF online for free \u2014 last page first. Fix scans that came out back-to-front. In your browser, no uploads.",
  keywords: ["reverse pdf pages online", "reverse page order pdf free"],
  path: "/tools/reverse-pages",
});

const h1 = "Reverse PDF Pages Online Free";
const introParagraphs = [
  "Some scanners and duplex mishaps produce a PDF that reads back-to-front. Reverse the page order in one click so page one comes first again.",
  "Pages themselves are untouched \u2014 only their order flips. Processing is local; your file never leaves your device."
];
const steps = [
  {
    "heading": "Upload your PDF",
    "text": "Drag and drop your PDF, or click to browse."
  },
  {
    "heading": "Reverse",
    "text": "Click reverse page order."
  },
  {
    "heading": "Download",
    "text": "The reordered PDF downloads instantly."
  }
];
const faqs = [
  {
    "question": "How do I use the Reverse PDF Pages Online Free tool?",
    "answer": "Use the tool above: add your file, choose the options, and download the result. No account is needed."
  },
  {
    "question": "Is my file uploaded anywhere?",
    "answer": "No. This tool runs entirely in your browser. Your file never leaves your device."
  },
  {
    "question": "Does reversing change page content?",
    "answer": "No. Each page is identical; only the sequence changes."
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
    <ToolShell slug="reverse-pages" h1={h1} introParagraphs={introParagraphs} steps={steps}
      schemaDescription="Reverse the page order of a PDF online for free \u2014 last page first. Fix scans that came out back-to-front. In your browser, no uploads." faqs={faqs}>
      <ReversePages />
    </ToolShell>
  );
}
