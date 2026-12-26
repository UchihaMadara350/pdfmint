import ToolShell from "@/components/ToolShell";
import OrganizePages from "@/components/tools/OrganizePages";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Organize PDF Pages Online Free – Reorder & Delete Pages",
  description:
    "Organize PDF pages online for free: drag and drop to reorder pages, delete the ones you don't need. Runs in your browser — no uploads, no sign-up, 100% private.",
  keywords: [
    "organize pdf pages",
    "reorder pdf pages",
    "delete pdf pages",
    "rearrange pdf pages online free",
    "move pdf pages",
  ],
  path: "/tools/organize-pages",
});

const h1 = "Organize PDF Pages Online Free – Reorder & Delete";

const introParagraphs = [
  "Scanned a document in the wrong order, or have duplicate pages cluttering a report? PDFMint's free organize tool shows every page as a thumbnail — drag them into the right order, click to delete the pages you don't need, and download the tidy result.",
  "Everything happens in your browser, so your document never leaves your device. Page order and deletions are applied with the open-source pdf-lib library, which copies your pages byte-for-byte — fonts, images and selectable text are preserved exactly.",
  "Each thumbnail shows its new position and its original page number, so you always know what the final document will look like before you save it.",
];

const steps = [
  {
    heading: "Upload your PDF",
    text: "Drag and drop your PDF onto the upload area, or click to browse and select it from your device.",
  },
  {
    heading: "Reorder and delete",
    text: "Drag thumbnails to rearrange pages, or use the arrow buttons. Click Delete on any page to mark it for removal — click Restore to bring it back.",
  },
  {
    heading: "Save the organized PDF",
    text: "Click the save button and your reorganized PDF — with only the pages you kept, in your order — downloads instantly.",
  },
];

const faqs = [
  {
    question: "How do I reorder pages in a PDF?",
    answer:
      "Upload your PDF above, then drag the page thumbnails into the order you want. You can also use the arrow buttons under each thumbnail to nudge a page earlier or later. Click save and the reordered PDF downloads.",
  },
  {
    question: "How do I delete pages from a PDF?",
    answer:
      "Click the Delete button on any thumbnail to mark that page for removal. Deleted pages are greyed out and labelled; click Restore to bring one back. When you save, only the kept pages are written to the new PDF.",
  },
  {
    question: "Does reorganizing reduce quality?",
    answer:
      "No. Pages are copied byte-for-byte from the original, so fonts, images, layout and selectable text are preserved exactly — nothing is re-rendered.",
  },
  {
    question: "Can I undo a reorder?",
    answer:
      "Yes. The Reset button restores the original page order and clears all deletions before you save. Once the new PDF is downloaded, the original file on your device is untouched.",
  },
  {
    question: "Is it free to organize PDF pages?",
    answer:
      "Completely free, with no sign-up, no watermarks and no page limits.",
  },
  {
    question: "Are my files uploaded to a server?",
    answer:
      "No. Reordering and deletion happen locally in your browser using the open-source pdf-lib library. Your PDF never leaves your device.",
  },
];

export default function OrganizePagesPage() {
  return (
    <ToolShell
      slug="organize-pages"
      h1={h1}
      introParagraphs={introParagraphs}
      steps={steps}
      schemaDescription="Free online tool to reorder PDF pages by drag and drop and delete unwanted pages. Runs entirely in your browser — no uploads, no sign-up."
      faqs={faqs}
    >
      <OrganizePages />
    </ToolShell>
  );
}
