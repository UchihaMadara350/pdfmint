import ToolShell from "@/components/ToolShell";
import { FlattenPdf } from "@/components/tools/extra";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Flatten PDF Online Free \u2013 Flatten Form Fields",
  description: "Flatten a PDF form online for free: bake filled form fields into the page so they can't be edited. Runs in your browser, no uploads.",
  keywords: ["flatten pdf online free", "flatten pdf form fields", "lock filled pdf form"],
  path: "/tools/flatten-pdf",
});

const h1 = "Flatten PDF Online Free";
const introParagraphs = [
  "Filled in a PDF form and want to lock your answers in? Flattening bakes the field values into the page content so they can no longer be changed.",
  "If your PDF has no form fields, we tell you and hand back a re-saved copy \u2014 no pretending. Everything runs locally in your browser."
];
const steps = [
  {
    "heading": "Upload your PDF",
    "text": "Drag and drop the filled form."
  },
  {
    "heading": "Flatten",
    "text": "Click flatten form fields."
  },
  {
    "heading": "Download",
    "text": "The flattened PDF downloads, with a note on how many fields were baked in."
  }
];
const faqs = [
  {
    "question": "How do I use the Flatten PDF Online Free tool?",
    "answer": "Use the tool above: add your file, choose the options, and download the result. No account is needed."
  },
  {
    "question": "Is my file uploaded anywhere?",
    "answer": "No. This tool runs entirely in your browser. Your file never leaves your device."
  },
  {
    "question": "Can flattening be undone?",
    "answer": "Not from the flattened copy \u2014 keep your original if you might need to edit the fields again."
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
    <ToolShell slug="flatten-pdf" h1={h1} introParagraphs={introParagraphs} steps={steps}
      schemaDescription="Flatten a PDF form online for free: bake filled form fields into the page so they can't be edited. Runs in your browser, no uploads." faqs={faqs}>
      <FlattenPdf />
    </ToolShell>
  );
}
