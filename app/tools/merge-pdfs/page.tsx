import ToolShell from "@/components/ToolShell";
import MergePdfs from "@/components/tools/MergePdfs";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Merge PDF Online Free – Combine PDF Files",
  description:
    "Merge PDF files online for free. Combine multiple PDFs into one document in your browser — reorder files first, no sign-up, no uploads. Fast and private.",
  keywords: [
    "merge pdf online free",
    "combine pdf files",
    "merge pdfs",
    "join pdf files",
    "pdf combiner",
  ],
  path: "/tools/merge-pdfs",
});

const h1 = "Merge PDF Online Free – Combine Multiple PDFs";

const introParagraphs = [
  "Need to merge PDF files into a single document? PDFMint's free PDF merger combines multiple PDFs online in seconds — just add your files, arrange them in the order you want, and download one merged PDF.",
  "Unlike most PDF combiners, everything happens right in your browser tab. Your documents are never uploaded to a server, so it's safe to merge sensitive files like contracts, bank statements, visa applications and ID proofs.",
  "Merging is lossless: pages are copied exactly as they are, so text stays selectable and images keep their original quality. There are no watermarks, no sign-up forms and no daily limits.",
];

const steps = [
  {
    heading: "Add your PDF files",
    text: "Drag and drop your PDFs onto the upload area, or click to browse and select them from your device.",
  },
  {
    heading: "Arrange them in order",
    text: "Use the up and down arrows next to each file to set the exact order. The merged PDF follows your list from top to bottom.",
  },
  {
    heading: "Merge and download",
    text: "Hit the merge button and your combined PDF downloads instantly — ready to email, print or upload anywhere.",
  },
];

const faqs = [
  {
    question: "How do I merge PDF files online for free?",
    answer:
      "Add two or more PDF files to the merger above, arrange them in the order you want, then click merge. The combined PDF downloads to your device immediately — no account, no email address, no payment needed.",
  },
  {
    question: "Can I change the order of the PDFs before merging?",
    answer:
      "Yes. Use the up and down arrows next to each file to arrange them in exactly the order you want. The merged PDF follows your list from top to bottom.",
  },
  {
    question: "Is there a limit on how many PDFs I can merge?",
    answer:
      "There's no hard limit — add as many PDFs as you like. Very large files (hundreds of megabytes) may be slow on older phones, so merge big documents on a desktop if you can.",
  },
  {
    question: "Are my PDFs uploaded to a server when I merge them?",
    answer:
      "No. Merging happens entirely in your browser using the open-source pdf-lib library. Your files never leave your device, which makes this safe for contracts, bank statements and other sensitive documents.",
  },
  {
    question: "Will merging PDFs reduce their quality?",
    answer:
      "No. Pages are copied exactly as they are — text stays selectable and images keep their original quality. The merged file is simply the pages of each PDF placed back to back.",
  },
  {
    question: "Can I merge PDF files on my phone?",
    answer:
      "Yes. The merger works in any modern mobile browser — Chrome on Android or Safari on iPhone. Pick the PDFs from your files app, arrange them, and download the merged result.",
  },
];

export default function MergePdfsPage() {
  return (
    <ToolShell
      slug="merge-pdfs"
      h1={h1}
      introParagraphs={introParagraphs}
      steps={steps}
      schemaDescription="Free online tool to merge multiple PDF files into one document. Runs entirely in your browser — no uploads, no sign-up."
      faqs={faqs}
    >
      <MergePdfs />
    </ToolShell>
  );
}
