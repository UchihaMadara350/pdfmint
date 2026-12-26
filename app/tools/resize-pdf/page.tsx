import ToolShell from "@/components/ToolShell";
import { ResizePdf } from "@/components/tools/extra";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Resize PDF Pages Online Free \u2013 A4, Letter, A5",
  description: "Resize PDF pages online for free: scale every page to A4, US Letter, A5 or Legal, portrait or landscape, without cropping. In your browser, no uploads.",
  keywords: ["resize pdf pages online", "change pdf page size free", "convert pdf to a4 size"],
  path: "/tools/resize-pdf",
});

const h1 = "Resize PDF Pages Online Free";
const introParagraphs = [
  "A PDF made for US Letter printing on A4 (or the reverse) can clip edges or waste space. Resize every page to A4, Letter, A5 or Legal in one go.",
  "Content scales to fit and centres on the new page \u2014 nothing is cropped. Processing is entirely local."
];
const steps = [
  {
    "heading": "Upload your PDF",
    "text": "Drag and drop your PDF, or click to browse."
  },
  {
    "heading": "Pick the new size",
    "text": "A4, Letter, A5 or Legal; portrait or landscape."
  },
  {
    "heading": "Download",
    "text": "The resized PDF downloads instantly."
  }
];
const faqs = [
  {
    "question": "How do I use the Resize PDF Pages Online Free tool?",
    "answer": "Use the tool above: add your file, choose the options, and download the result. No account is needed."
  },
  {
    "question": "Is my file uploaded anywhere?",
    "answer": "No. This tool runs entirely in your browser. Your file never leaves your device."
  },
  {
    "question": "Will resizing crop my content?",
    "answer": "No. Pages scale to fit inside the new size, with white margins if the proportions differ."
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
    <ToolShell slug="resize-pdf" h1={h1} introParagraphs={introParagraphs} steps={steps}
      schemaDescription="Resize PDF pages online for free: scale every page to A4, US Letter, A5 or Legal, portrait or landscape, without cropping. In your browser, no uploads." faqs={faqs}>
      <ResizePdf />
    </ToolShell>
  );
}
