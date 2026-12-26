import ToolShell from "@/components/ToolShell";
import { SignPdf } from "@/components/tools/extra";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Sign PDF Online Free \u2013 Draw Your Signature",
  description: "Sign a PDF online for free: draw your signature with mouse or finger and stamp it on any page. Runs in your browser \u2014 your document is never uploaded.",
  keywords: ["sign pdf online free", "draw signature on pdf", "add signature to pdf free"],
  path: "/tools/sign-pdf",
});

const h1 = "Sign PDF Online Free";
const introParagraphs = [
  "Draw your signature in the box \u2014 mouse, trackpad or finger \u2014 then stamp it onto the page and position you choose: bottom right, left, centre or top right.",
  "This is a drawn signature image, the kind everyday paperwork accepts. It is not a certificate-based digital signature, and we say so up front."
];
const steps = [
  {
    "heading": "Upload your PDF",
    "text": "Drag and drop the document to sign."
  },
  {
    "heading": "Draw your signature",
    "text": "Use mouse or finger in the signature box."
  },
  {
    "heading": "Place and download",
    "text": "Pick page, position and size, then sign."
  }
];
const faqs = [
  {
    "question": "How do I use the Sign PDF Online Free tool?",
    "answer": "Use the tool above: add your file, choose the options, and download the result. No account is needed."
  },
  {
    "question": "Is my file uploaded anywhere?",
    "answer": "No. This tool runs entirely in your browser. Your file never leaves your device."
  },
  {
    "question": "Is this a legal digital signature?",
    "answer": "It is a handwritten-style signature image, suitable for everyday forms. Regulated documents may require a certificate-based digital signature from an approved provider."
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
    <ToolShell slug="sign-pdf" h1={h1} introParagraphs={introParagraphs} steps={steps}
      schemaDescription="Sign a PDF online for free: draw your signature with mouse or finger and stamp it on any page. Runs in your browser \u2014 your document is never uploaded." faqs={faqs}>
      <SignPdf />
    </ToolShell>
  );
}
