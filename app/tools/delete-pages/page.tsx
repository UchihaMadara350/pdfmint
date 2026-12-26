import ToolShell from "@/components/ToolShell";
import { DeletePages } from "@/components/tools/extra";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Delete PDF Pages Online Free \u2013 Remove Pages",
  description: "Delete pages from a PDF online for free: enter page numbers or ranges like 2, 5-7 and download the PDF without them. In your browser, no uploads.",
  keywords: ["delete pdf pages online", "remove pages from pdf free", "pdf page remover"],
  path: "/tools/delete-pages",
});

const h1 = "Delete Pages from a PDF Online Free";
const introParagraphs = [
  "Remove the cover sheet, blank pages or an appendix you don't want to share. Enter the page numbers to delete \u2014 single pages and ranges like 2, 5-7 both work.",
  "The remaining pages keep their order and quality. Processing happens in your browser; nothing is uploaded."
];
const steps = [
  {
    "heading": "Upload your PDF",
    "text": "Drag and drop your PDF, or click to browse."
  },
  {
    "heading": "Enter pages to delete",
    "text": "Type page numbers or ranges, e.g. 2, 5-7."
  },
  {
    "heading": "Download",
    "text": "The PDF without those pages downloads instantly."
  }
];
const faqs = [
  {
    "question": "How do I use the Delete Pages from a PDF Online Free tool?",
    "answer": "Use the tool above: add your file, choose the options, and download the result. No account is needed."
  },
  {
    "question": "Is my file uploaded anywhere?",
    "answer": "No. This tool runs entirely in your browser. Your file never leaves your device."
  },
  {
    "question": "Can I delete every page?",
    "answer": "No \u2014 at least one page must remain, and the tool will tell you if your selection covers the whole document."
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
    <ToolShell slug="delete-pages" h1={h1} introParagraphs={introParagraphs} steps={steps}
      schemaDescription="Delete pages from a PDF online for free: enter page numbers or ranges like 2, 5-7 and download the PDF without them. In your browser, no uploads." faqs={faqs}>
      <DeletePages />
    </ToolShell>
  );
}
