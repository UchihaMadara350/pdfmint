export interface GuideDef {
  slug: string;
  title: string;
  description: string;
  toolHref: string;
  toolLabel: string;
}

export const guides: GuideDef[] = [
  {
    slug: "how-to-merge-pdf-files-online-free",
    title: "How to Merge PDF Files Online Free",
    description:
      "Learn how to combine multiple PDF files into one document for free — step-by-step, with tips for clean results and keeping your files private.",
    toolHref: "/tools/merge-pdfs",
    toolLabel: "Merge PDFs",
  },
  {
    slug: "how-to-reduce-pdf-file-size",
    title: "How to Reduce PDF File Size Without Losing Quality",
    description:
      "Learn what actually shrinks a PDF, what compression can and can't do, and how to reduce PDF file size for email and uploads — without wrecking quality.",
    toolHref: "/tools/compress-pdf",
    toolLabel: "Compress PDF",
  },
  {
    slug: "how-to-split-pdf-into-separate-pages",
    title: "How to Split a PDF into Separate Pages",
    description:
      "Learn how to split a PDF by page ranges or pull out individual pages — step-by-step, plus when to split versus extract pages.",
    toolHref: "/tools/split-pdf",
    toolLabel: "Split PDF",
  },
];

export function getGuide(slug: string): GuideDef | undefined {
  return guides.find((g) => g.slug === slug);
}
