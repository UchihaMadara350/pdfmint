import ToolShell from "@/components/ToolShell";
import { NUpPdf } from "@/components/tools/extra";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "2 or 4 Pages per Sheet PDF Online Free (N-up)",
  description: "Put 2 or 4 PDF pages on each A4 sheet online for free \u2014 handouts, drafts and paper saving. Pages scale to fit, never cropped. No uploads.",
  keywords: ["2 pages per sheet pdf online", "4 pages per sheet pdf", "n-up pdf free", "multiple pages per sheet"],
  path: "/tools/n-up-pdf",
});

const h1 = "N-up PDF \u2013 2 or 4 Pages per Sheet";
const introParagraphs = [
  "Shrink a long document onto fewer sheets: 2-up for readable handouts, 4-up for drafts and reference copies. Each sheet is A4, portrait or landscape.",
  "Pages are scaled to fit their cell and centred \u2014 nothing is cropped off. It all runs in your browser."
];
const steps = [
  {
    "heading": "Upload your PDF",
    "text": "Drag and drop your PDF, or click to browse."
  },
  {
    "heading": "Choose layout",
    "text": "2-up or 4-up, portrait or landscape sheets."
  },
  {
    "heading": "Download",
    "text": "Your laid-out PDF downloads instantly."
  }
];
const faqs = [
  {
    "question": "How do I use the N-up PDF tool?",
    "answer": "Use the tool above: add your file, choose the options, and download the result. No account is needed."
  },
  {
    "question": "Is my file uploaded anywhere?",
    "answer": "No. This tool runs entirely in your browser. Your file never leaves your device."
  },
  {
    "question": "Will text be readable at 4-up?",
    "answer": "For most documents 4-up suits drafts and reference; choose 2-up when people need to read comfortably."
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
    <ToolShell slug="n-up-pdf" h1={h1} introParagraphs={introParagraphs} steps={steps}
      schemaDescription="Put 2 or 4 PDF pages on each A4 sheet online for free \u2014 handouts, drafts and paper saving. Pages scale to fit, never cropped. No uploads." faqs={faqs}>
      <NUpPdf />
    </ToolShell>
  );
}
