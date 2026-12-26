import ToolShell from "@/components/ToolShell";
import { HeaderFooterPdf } from "@/components/tools/extra";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Add Header & Footer to PDF Online Free",
  description: "Add header and footer text to every PDF page online for free, with {page}, {total} and {date} placeholders. Runs in your browser, no uploads.",
  keywords: ["add header footer to pdf online", "pdf header footer free"],
  path: "/tools/header-footer",
});

const h1 = "Add Header & Footer to PDF Online Free";
const introParagraphs = [
  "Stamp a document title at the top of every page and a footer like Page 3 of 12 at the bottom. Placeholders {page}, {total} and {date} fill themselves in.",
  "Choose left, centre or right alignment and text size. Everything is drawn locally in your browser."
];
const steps = [
  {
    "heading": "Upload your PDF",
    "text": "Drag and drop your PDF, or click to browse."
  },
  {
    "heading": "Write header and footer",
    "text": "Use {page}, {total} and {date} placeholders."
  },
  {
    "heading": "Download",
    "text": "The stamped PDF downloads instantly."
  }
];
const faqs = [
  {
    "question": "How do I use the Add Header & Footer to PDF Online Free tool?",
    "answer": "Use the tool above: add your file, choose the options, and download the result. No account is needed."
  },
  {
    "question": "Is my file uploaded anywhere?",
    "answer": "No. This tool runs entirely in your browser. Your file never leaves your device."
  },
  {
    "question": "Can I add only a footer?",
    "answer": "Yes \u2014 leave the header empty (or vice versa) and only the other is stamped."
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
    <ToolShell slug="header-footer" h1={h1} introParagraphs={introParagraphs} steps={steps}
      schemaDescription="Add header and footer text to every PDF page online for free, with {page}, {total} and {date} placeholders. Runs in your browser, no uploads." faqs={faqs}>
      <HeaderFooterPdf />
    </ToolShell>
  );
}
