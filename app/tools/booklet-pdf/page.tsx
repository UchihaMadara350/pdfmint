import ToolShell from "@/components/ToolShell";
import { BookletPdf } from "@/components/tools/extra";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Booklet PDF Maker Online Free \u2013 Saddle Stitch",
  description: "Make a saddle-stitch booklet PDF online for free: pages imposed in booklet order on A4 landscape sheets. Print double-sided, fold, staple. No uploads.",
  keywords: ["booklet pdf maker online", "pdf booklet imposition free", "saddle stitch booklet pdf"],
  path: "/tools/booklet-pdf",
});

const h1 = "Booklet PDF Maker Online Free";
const introParagraphs = [
  "Turn a document into a fold-and-staple booklet. Pages are imposed in saddle-stitch order \u2014 last, first, second, second-last \u2014 two per A4 landscape sheet.",
  "Print double-sided flipping on the short edge, fold the stack in half, and staple the spine. Page count pads to a multiple of four with blanks."
];
const steps = [
  {
    "heading": "Upload your PDF",
    "text": "At least 4 pages; drag and drop to start."
  },
  {
    "heading": "Create the booklet",
    "text": "Pages are reordered and paired automatically."
  },
  {
    "heading": "Print and fold",
    "text": "Double-sided, flip on short edge, fold, staple."
  }
];
const faqs = [
  {
    "question": "How do I use the Booklet PDF Maker Online Free tool?",
    "answer": "Use the tool above: add your file, choose the options, and download the result. No account is needed."
  },
  {
    "question": "Is my file uploaded anywhere?",
    "answer": "No. This tool runs entirely in your browser. Your file never leaves your device."
  },
  {
    "question": "Why are there blank pages at the end?",
    "answer": "Booklets need a page count divisible by four, so blanks are added to complete the final sheet."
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
    <ToolShell slug="booklet-pdf" h1={h1} introParagraphs={introParagraphs} steps={steps}
      schemaDescription="Make a saddle-stitch booklet PDF online for free: pages imposed in booklet order on A4 landscape sheets. Print double-sided, fold, staple. No uploads." faqs={faqs}>
      <BookletPdf />
    </ToolShell>
  );
}
