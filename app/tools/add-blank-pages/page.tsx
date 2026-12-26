import ToolShell from "@/components/ToolShell";
import { BlankPages } from "@/components/tools/extra";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Add Blank Pages to PDF Online Free",
  description: "Insert blank pages into a PDF online for free \u2014 at the start, at the end, or after any page, matching the document size or standard paper. No uploads.",
  keywords: ["add blank page to pdf online", "insert blank pages pdf free"],
  path: "/tools/add-blank-pages",
});

const h1 = "Add Blank Pages to a PDF Online Free";
const introParagraphs = [
  "Need a blank page for notes, a divider, or to make duplex printing line up? Insert one or many blank pages at the start, end, or after a specific page.",
  "Blank pages can match your document's page size or use A4, Letter, A5 or Legal. Everything happens in your browser."
];
const steps = [
  {
    "heading": "Upload your PDF",
    "text": "Drag and drop your PDF, or click to browse."
  },
  {
    "heading": "Choose count and position",
    "text": "How many blank pages, and where they go."
  },
  {
    "heading": "Download",
    "text": "The updated PDF downloads instantly."
  }
];
const faqs = [
  {
    "question": "How do I use the Add Blank Pages to a PDF Online Free tool?",
    "answer": "Use the tool above: add your file, choose the options, and download the result. No account is needed."
  },
  {
    "question": "Is my file uploaded anywhere?",
    "answer": "No. This tool runs entirely in your browser. Your file never leaves your device."
  },
  {
    "question": "What size are the blank pages?",
    "answer": "By default they match your document's page size. You can also pick A4, US Letter, A5 or Legal."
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
    <ToolShell slug="add-blank-pages" h1={h1} introParagraphs={introParagraphs} steps={steps}
      schemaDescription="Insert blank pages into a PDF online for free \u2014 at the start, at the end, or after any page, matching the document size or standard paper. No uploads." faqs={faqs}>
      <BlankPages />
    </ToolShell>
  );
}
