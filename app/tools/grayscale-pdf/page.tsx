import ToolShell from "@/components/ToolShell";
import { GrayscalePdf } from "@/components/tools/extra";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Convert PDF to Grayscale Online Free",
  description: "Convert a colour PDF to grayscale (black and white) online for free \u2014 cheaper printing, smaller colour ink bills. In your browser, no uploads.",
  keywords: ["convert pdf to grayscale online", "pdf to black and white", "grayscale pdf free"],
  path: "/tools/grayscale-pdf",
});

const h1 = "Convert PDF to Grayscale Online Free";
const introParagraphs = [
  "Turn a colour PDF into black and white before printing, so charts and photos don't drain the colour cartridge.",
  "Honest trade-off: pages are re-rendered as grayscale images, so text is no longer selectable and the file can grow. The conversion is fully local."
];
const steps = [
  {
    "heading": "Upload your PDF",
    "text": "Drag and drop your PDF, or click to browse."
  },
  {
    "heading": "Pick quality",
    "text": "Standard is faster; high is sharper for print."
  },
  {
    "heading": "Convert and download",
    "text": "Your grayscale PDF downloads page by page converted."
  }
];
const faqs = [
  {
    "question": "How do I use the Convert PDF to Grayscale Online Free tool?",
    "answer": "Use the tool above: add your file, choose the options, and download the result. No account is needed."
  },
  {
    "question": "Is my file uploaded anywhere?",
    "answer": "No. This tool runs entirely in your browser. Your file never leaves your device."
  },
  {
    "question": "Will the text still be selectable?",
    "answer": "No \u2014 grayscale conversion re-renders each page as an image. Keep the original if you need selectable text."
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
    <ToolShell slug="grayscale-pdf" h1={h1} introParagraphs={introParagraphs} steps={steps}
      schemaDescription="Convert a colour PDF to grayscale (black and white) online for free \u2014 cheaper printing, smaller colour ink bills. In your browser, no uploads." faqs={faqs}>
      <GrayscalePdf />
    </ToolShell>
  );
}
