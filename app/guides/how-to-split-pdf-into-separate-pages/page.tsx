import Link from "next/link";
import GuideShell from "@/components/GuideShell";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "How to Split a PDF into Separate Pages",
  description:
    "Learn how to split a PDF by page ranges or pull out individual pages. A step-by-step guide, plus when to split a PDF versus extracting pages.",
  keywords: [
    "how to split pdf",
    "split pdf into separate pages",
    "separate pdf pages",
    "split pdf by page range",
  ],
  path: "/guides/how-to-split-pdf-into-separate-pages",
});

const faqs = [
  {
    question: "How do I split a PDF into separate pages for free?",
    answer:
      "Upload your PDF to PDFMint's free split tool, type the pages you want (like 1-3, 5), and click split. Only those pages are saved into a new PDF that downloads instantly — no account, no watermark, and your file never leaves your browser.",
  },
  {
    question: "Should I split a PDF or extract pages from it?",
    answer:
      "Use split when you know the page ranges you want (1-3, 5, 8-10) — it's fastest. Use extract pages when the pages you need are scattered and you'd rather tap them visually in a grid than type numbers.",
  },
  {
    question: "Can I split a PDF into one file per page?",
    answer:
      "Yes — run the split tool once per page (page 1, then page 2, and so on). Each run downloads a separate single-page PDF. For long documents this takes a few minutes, but each file is independent and emailable.",
  },
  {
    question: "Does splitting a PDF reduce its quality?",
    answer:
      "No. Splitting copies the original pages byte-for-byte into the new file — fonts, images, layout and selectable text are all preserved exactly as they were.",
  },
  {
    question: "Is my PDF uploaded anywhere when I split it?",
    answer:
      "Not with PDFMint. The split runs entirely in your browser tab, so your document never travels over the network. That makes it safe for legal, medical and financial documents.",
  },
];

export default function GuidePage() {
  return (
    <GuideShell
      slug="how-to-split-pdf-into-separate-pages"
      datePublished="2026-09-22"
      dateModified="2026-09-22"
      faqs={faqs}
    >
      <p>
        Splitting a PDF — pulling out just the pages you need — is the fix for a
        surprising number of document problems: the 80-page report where you only
        need chapter 3, the scanned bundle where your invoice hides among someone
        else&apos;s receipts, the upload form that rejects anything over 5 MB. This
        guide shows you how to split a PDF into separate pages online, free, in under
        a minute.
      </p>

      <h2 className="pt-4 text-2xl font-bold text-slate-900">When splitting makes sense</h2>
      <p>
        Split when you need <em>part</em> of a document rather than the whole thing.
        Common cases: extracting your pages from a shared scan, separating one
        chapter to send a colleague, breaking a large PDF into emailable chunks, or
        pulling the signed pages out of a long contract. If instead you want to
        <em>combine</em> documents, see our guide on{" "}
        <Link href="/guides/how-to-merge-pdf-files-online-free" className="font-medium text-emerald-700 hover:underline">
          how to merge PDF files
        </Link>
        .
      </p>

      <h2 className="pt-4 text-2xl font-bold text-slate-900">
        How to split a PDF: step by step
      </h2>
      <ol className="list-decimal space-y-3 pl-6">
        <li>
          <strong className="font-semibold text-slate-900">Open the splitter.</strong>{" "}
          Go to PDFMint&apos;s{" "}
          <Link href="/tools/split-pdf" className="font-medium text-emerald-700 hover:underline">
            free Split PDF tool
          </Link>{" "}
          — no sign-up needed.
        </li>
        <li>
          <strong className="font-semibold text-slate-900">Upload your PDF.</strong>{" "}
          Drag and drop the file or browse to select it from your device. It never
          leaves your browser.
        </li>
        <li>
          <strong className="font-semibold text-slate-900">Enter the pages you want.</strong>{" "}
          Type page numbers and ranges separated by commas — for example{" "}
          <code className="rounded bg-slate-100 px-1.5 py-0.5 text-sm">1-3, 5, 8-10</code>.
          Page numbers start at 1, and numbers beyond your document&apos;s length are
          safely ignored.
        </li>
        <li>
          <strong className="font-semibold text-slate-900">Split and download.</strong>{" "}
          Click split. A new PDF containing only your selected pages downloads
          instantly, in the order you typed them.
        </li>
        <li>
          <strong className="font-semibold text-slate-900">Repeat if needed.</strong>{" "}
          Each run produces one file. To carve a document into several parts, run
          the tool once per range — first 1-3, then 4-6, and so on.
        </li>
      </ol>

      <h2 className="pt-4 text-2xl font-bold text-slate-900">
        Splitting vs extracting pages: which to use?
      </h2>
      <p>
        PDFMint offers two tools that sound similar but suit different situations.
        <strong className="font-semibold text-slate-900"> Split PDF</strong> takes
        page ranges you type — fastest when you already know the numbers, like
        &ldquo;pages 10 to 15.&rdquo;{" "}
        <strong className="font-semibold text-slate-900">Extract Pages</strong>{" "}
        (<Link href="/tools/extract-pages" className="font-medium text-emerald-700 hover:underline">
          try it here
        </Link>
        ) shows a visual grid of thumbnails you tap — better when the pages you want
        are scattered (page 3, page 17, page 42) and you&apos;d rather see than
        count. Both are free, both run in your browser, and both preserve original
        quality.
      </p>

      <h2 className="pt-4 text-2xl font-bold text-slate-900">Tips for clean splits</h2>
      <ul className="list-disc space-y-2 pl-6">
        <li>
          <strong className="font-semibold text-slate-900">Check the page count first.</strong>{" "}
          Open the PDF in your reader and note the total pages, so your ranges land
          where you expect.
        </li>
        <li>
          <strong className="font-semibold text-slate-900">Mind the gaps.</strong>{" "}
          If you split 1-3 and 5-7, page 4 ends up in neither file. That&apos;s
          usually what you want — just be deliberate about it.
        </li>
        <li>
          <strong className="font-semibold text-slate-900">Rename downloads immediately.</strong>{" "}
          Give each split file a meaningful name (<em>contract-signed-pages.pdf</em>)
          before they pile up as generic downloads.
        </li>
        <li>
          <strong className="font-semibold text-slate-900">Splitting to shrink?</strong>{" "}
          Fewer pages means a smaller file — but if a single part is still too big,
          run it through a{" "}
          <Link href="/tools/compress-pdf" className="font-medium text-emerald-700 hover:underline">
            PDF compressor
          </Link>{" "}
          afterwards. Our guide on{" "}
          <Link href="/guides/how-to-reduce-pdf-file-size" className="font-medium text-emerald-700 hover:underline">
            reducing PDF file size
          </Link>{" "}
          explains what to expect.
        </li>
      </ul>
      <p>
        One last reassurance: splitting never modifies your original file. You always
        get a brand-new PDF alongside the untouched source — so experiment freely.
      </p>
    </GuideShell>
  );
}
