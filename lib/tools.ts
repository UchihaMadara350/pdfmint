export interface ToolDef {
  slug: string;
  name: string;
  shortDescription: string;
  keywords: string[];
}

export const tools: ToolDef[] = [
  {
    slug: "merge-pdfs",
    name: "Merge PDFs",
    shortDescription:
      "Combine multiple PDF files into one — reorder them first, then download the merged document.",
    keywords: ["merge pdf", "combine pdf files", "join pdf online", "pdf merger"],
  },
  {
    slug: "split-pdf",
    name: "Split PDF",
    shortDescription:
      "Split a PDF by page ranges (e.g. 1-3, 5) and download just the pages you need.",
    keywords: ["split pdf", "separate pdf pages", "pdf splitter", "extract pages from pdf"],
  },
  {
    slug: "images-to-pdf",
    name: "Images to PDF",
    shortDescription:
      "Turn JPG and PNG images into a single PDF — reorder pages, then download. Great for scans.",
    keywords: ["images to pdf", "jpg to pdf", "png to pdf", "photos to pdf"],
  },
  {
    slug: "rotate-pdf",
    name: "Rotate PDF",
    shortDescription:
      "Rotate pages of a PDF by 90°, 180° or 270° — all pages or just the ones you pick.",
    keywords: ["rotate pdf", "rotate pdf pages", "fix sideways pdf"],
  },
  {
    slug: "extract-pages",
    name: "Extract Pages",
    shortDescription:
      "Pick individual pages from a PDF and save them as a brand-new PDF file.",
    keywords: ["extract pages from pdf", "save selected pdf pages", "pdf page extractor"],
  },
  {
    slug: "compress-pdf",
    name: "Compress PDF",
    shortDescription:
      "Shrink your PDF's file size with an honest before/after comparison — no quality tricks hidden.",
    keywords: ["compress pdf", "reduce pdf size", "pdf compressor", "shrink pdf"],
  },
  {
    slug: "pdf-to-images",
    name: "PDF to Images",
    shortDescription:
      "Export PDF pages as PNG images at up to 216 DPI — download each page or all at once.",
    keywords: ["pdf to images", "pdf to png", "convert pdf pages to images", "export pdf as png"],
  },
  {
    slug: "page-numbers",
    name: "Page Numbers",
    shortDescription:
      "Stamp page numbers on a PDF — choose position, start number, size and label format.",
    keywords: ["add page numbers to pdf", "pdf page numbering", "stamp page numbers pdf"],
  },
  {
    slug: "protect-pdf",
    name: "Protect PDF",
    shortDescription:
      "Password-protect a PDF with real AES-256 encryption — set user and owner passwords in your browser.",
    keywords: ["protect pdf", "password protect pdf", "encrypt pdf", "pdf password"],
  },
  {
    slug: "organize-pages",
    name: "Organize Pages",
    shortDescription:
      "Reorder pages by drag and drop and delete the ones you don't need — then download the tidy PDF.",
    keywords: ["reorder pdf pages", "delete pdf pages", "organize pdf pages", "rearrange pdf"],
  },
  {
    slug: "watermark-pdf",
    name: "Watermark PDF",
    shortDescription: "Stamp a diagonal text watermark like CONFIDENTIAL or DRAFT on every page.",
    keywords: ["watermark pdf", "add watermark to pdf", "confidential stamp pdf"],
  },
  {
    slug: "crop-pdf",
    name: "Crop PDF",
    shortDescription: "Trim margins from every page — remove scanner borders and excess white space.",
    keywords: ["crop pdf", "trim pdf margins", "remove pdf white space"],
  },
  {
    slug: "delete-pages",
    name: "Delete Pages",
    shortDescription: "Remove specific pages from a PDF by page number or range.",
    keywords: ["delete pdf pages", "remove pages from pdf", "pdf page remover"],
  },
  {
    slug: "extract-text",
    name: "Extract Text",
    shortDescription: "Pull the embedded text out of a PDF to copy it or save it as a .txt file.",
    keywords: ["extract text from pdf", "pdf to text", "copy text from pdf"],
  },
  {
    slug: "edit-metadata",
    name: "Edit Metadata",
    shortDescription: "View and change a PDF's title, author, subject and keywords.",
    keywords: ["edit pdf metadata", "change pdf title author", "pdf properties editor"],
  },
  {
    slug: "flatten-pdf",
    name: "Flatten PDF",
    shortDescription: "Bake filled form fields into the page so they can no longer be edited.",
    keywords: ["flatten pdf", "flatten pdf form", "lock pdf form fields"],
  },
  {
    slug: "grayscale-pdf",
    name: "Grayscale PDF",
    shortDescription: "Convert a colour PDF to black and white for cheaper printing.",
    keywords: ["grayscale pdf", "convert pdf to black and white", "pdf to grayscale"],
  },
  {
    slug: "add-blank-pages",
    name: "Add Blank Pages",
    shortDescription: "Insert blank pages at the start, end, or after any page of a PDF.",
    keywords: ["add blank page to pdf", "insert blank pages pdf"],
  },
  {
    slug: "reverse-pages",
    name: "Reverse Pages",
    shortDescription: "Reverse the page order of a PDF — last page first.",
    keywords: ["reverse pdf pages", "reverse page order pdf"],
  },
  {
    slug: "n-up-pdf",
    name: "N-up PDF (2/4 per sheet)",
    shortDescription: "Place 2 or 4 pages on each A4 sheet for handouts and paper saving.",
    keywords: ["2 pages per sheet pdf", "4 pages per sheet pdf", "n-up pdf", "multiple pages per sheet"],
  },
  {
    slug: "booklet-pdf",
    name: "Booklet PDF",
    shortDescription: "Impose pages in saddle-stitch booklet order — print, fold and staple.",
    keywords: ["booklet pdf", "pdf booklet maker", "saddle stitch imposition"],
  },
  {
    slug: "sign-pdf",
    name: "Sign PDF",
    shortDescription: "Draw your signature and stamp it onto any page of a PDF.",
    keywords: ["sign pdf online", "draw signature on pdf", "add signature to pdf"],
  },
  {
    slug: "redact-pdf",
    name: "Redact PDF",
    shortDescription: "Black out sensitive areas — covered text is genuinely removed, not just hidden.",
    keywords: ["redact pdf", "black out pdf text", "remove sensitive info pdf"],
  },
  {
    slug: "compare-pdfs",
    name: "Compare PDFs",
    shortDescription: "Compare the text of two PDFs line by line and see what changed.",
    keywords: ["compare pdf files", "pdf text diff", "find differences between pdfs"],
  },
  {
    slug: "header-footer",
    name: "Header & Footer",
    shortDescription: "Add header and footer text to every page, with page-number placeholders.",
    keywords: ["add header footer pdf", "pdf header footer online"],
  },
  {
    slug: "bates-numbering",
    name: "Bates Numbering",
    shortDescription: "Stamp sequential Bates numbers (e.g. DOC-000001) on every page.",
    keywords: ["bates numbering pdf", "bates stamp pdf", "legal page numbering"],
  },
  {
    slug: "resize-pdf",
    name: "Resize PDF",
    shortDescription: "Scale every page to A4, Letter, A5 or Legal paper size.",
    keywords: ["resize pdf pages", "change pdf page size", "convert pdf to a4"],
  },
  {
    slug: "text-to-pdf",
    name: "Text to PDF",
    shortDescription: "Turn typed or pasted plain text into a clean A4 PDF.",
    keywords: ["text to pdf", "convert text to pdf online", "txt to pdf"],
  },
];

export function getTool(slug: string): ToolDef | undefined {
  return tools.find((t) => t.slug === slug);
}
