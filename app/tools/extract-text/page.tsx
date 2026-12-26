import ToolShell from "@/components/ToolShell";
import { ExtractText } from "@/components/tools/extra";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Extract Text from PDF Online Free \u2013 PDF to Text",
  description: "Extract text from a PDF online for free: copy the embedded text or download it as a .txt file. Runs in your browser \u2014 your PDF is never uploaded.",
  keywords: ["extract text from pdf online", "pdf to text converter free", "copy text from pdf"],
  path: "/tools/extract-text",
});

const h1 = "Extract Text from PDF Online Free";
const introParagraphs = [
  "Pull the text out of a PDF so you can paste it into an email, a document or a spreadsheet \u2014 or download it as a plain .txt file, page by page.",
  "This reads the text embedded in the PDF. If your PDF is a scan with no embedded text, we tell you plainly instead of guessing \u2014 that needs OCR."
];
const steps = [
  {
    "heading": "Upload your PDF",
    "text": "Drag and drop your PDF, or click to browse."
  },
  {
    "heading": "Extract",
    "text": "Click extract text and the text appears below."
  },
  {
    "heading": "Copy or download",
    "text": "Copy it all, or save it as a .txt file."
  }
];
const faqs = [
  {
    "question": "How do I use the Extract Text from PDF Online Free tool?",
    "answer": "Use the tool above: add your file, choose the options, and download the result. No account is needed."
  },
  {
    "question": "Is my file uploaded anywhere?",
    "answer": "No. This tool runs entirely in your browser. Your file never leaves your device."
  },
  {
    "question": "Why did I get no text?",
    "answer": "Scanned or photographed PDFs are pictures of pages, with no embedded text to extract. Reading those needs OCR (optical character recognition), which PDFMint does not fake."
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
    <ToolShell slug="extract-text" h1={h1} introParagraphs={introParagraphs} steps={steps}
      schemaDescription="Extract text from a PDF online for free: copy the embedded text or download it as a .txt file. Runs in your browser \u2014 your PDF is never uploaded." faqs={faqs}>
      <ExtractText />
    </ToolShell>
  );
}
