import ToolShell from "@/components/ToolShell";
import { MetadataPdf } from "@/components/tools/extra";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Edit PDF Metadata Online Free \u2013 Title & Author",
  description: "View and edit PDF metadata online for free: change the title, author, subject and keywords stored inside your PDF. In your browser, no uploads.",
  keywords: ["edit pdf metadata online", "change pdf author title", "pdf properties editor free"],
  path: "/tools/edit-metadata",
});

const h1 = "Edit PDF Metadata Online Free";
const introParagraphs = [
  "Every PDF carries hidden properties \u2014 title, author, subject, keywords \u2014 that readers and search engines display. View what's stored in yours and fix it.",
  "Clearing a field removes that property, which is handy before sharing a document that still names its original author. All local, nothing uploaded."
];
const steps = [
  {
    "heading": "Upload your PDF",
    "text": "Current metadata loads into the form automatically."
  },
  {
    "heading": "Edit the fields",
    "text": "Change or clear title, author, subject and keywords."
  },
  {
    "heading": "Save and download",
    "text": "The PDF with updated properties downloads instantly."
  }
];
const faqs = [
  {
    "question": "How do I use the Edit PDF Metadata Online Free tool?",
    "answer": "Use the tool above: add your file, choose the options, and download the result. No account is needed."
  },
  {
    "question": "Is my file uploaded anywhere?",
    "answer": "No. This tool runs entirely in your browser. Your file never leaves your device."
  },
  {
    "question": "Does editing metadata change the pages?",
    "answer": "No. Only the document properties change; page content is untouched."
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
    <ToolShell slug="edit-metadata" h1={h1} introParagraphs={introParagraphs} steps={steps}
      schemaDescription="View and edit PDF metadata online for free: change the title, author, subject and keywords stored inside your PDF. In your browser, no uploads." faqs={faqs}>
      <MetadataPdf />
    </ToolShell>
  );
}
