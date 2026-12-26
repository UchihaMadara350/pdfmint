import ToolShell from "@/components/ToolShell";
import { TextToPdf } from "@/components/tools/extra";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Text to PDF Online Free \u2013 Convert Text to PDF",
  description: "Convert plain text to a clean A4 PDF online for free: paste your text, add a title, download. Runs in your browser \u2014 nothing is uploaded.",
  keywords: ["text to pdf online free", "convert text to pdf", "txt to pdf converter"],
  path: "/tools/text-to-pdf",
});

const h1 = "Text to PDF Converter Online Free";
const introParagraphs = [
  "Paste notes, a letter or plain text from anywhere and get a tidy A4 PDF with wrapped lines and page breaks handled for you. Add an optional title.",
  "This is plain-text formatting by design \u2014 for styled documents, export from your usual editor. Your text never leaves your browser."
];
const steps = [
  {
    "heading": "Add a title",
    "text": "Optional, shown at the top of page one."
  },
  {
    "heading": "Paste your text",
    "text": "Blank lines start new paragraphs."
  },
  {
    "heading": "Create and download",
    "text": "Your A4 PDF downloads instantly."
  }
];
const faqs = [
  {
    "question": "How do I use the Text to PDF Converter Online Free tool?",
    "answer": "Use the tool above: add your file, choose the options, and download the result. No account is needed."
  },
  {
    "question": "Is my file uploaded anywhere?",
    "answer": "No. This tool runs entirely in your browser. Your file never leaves your device."
  },
  {
    "question": "Can I use bold or headings in the text?",
    "answer": "Only the optional title is styled. For rich formatting, write in a document editor and export to PDF there."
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
    <ToolShell slug="text-to-pdf" h1={h1} introParagraphs={introParagraphs} steps={steps}
      schemaDescription="Convert plain text to a clean A4 PDF online for free: paste your text, add a title, download. Runs in your browser \u2014 nothing is uploaded." faqs={faqs}>
      <TextToPdf />
    </ToolShell>
  );
}
