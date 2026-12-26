import Link from "next/link";
import GuideShell from "@/components/GuideShell";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "How to Reduce PDF File Size Without Losing Quality",
  description:
    "Learn what actually shrinks a PDF and what compression can and can't do. A practical guide to reducing PDF file size for email and uploads — without wrecking quality.",
  keywords: [
    "how to reduce pdf file size",
    "compress pdf without losing quality",
    "make pdf smaller",
    "reduce pdf size for email",
  ],
  path: "/guides/how-to-reduce-pdf-file-size",
});

const faqs = [
  {
    question: "How can I reduce PDF file size without losing quality?",
    answer:
      "Use a compressor that re-saves the PDF with tighter internal storage instead of downsampling images — that's what PDFMint's tool does. Your text and images are untouched, so quality is identical; you typically save 0–10% on bloated files. Anything promising 90% savings with 'no quality loss' is misleading you.",
  },
  {
    question: "Why is my PDF so large?",
    answer:
      "Usually images. A single phone photo can add 3–5 MB, and scanned documents are essentially stacks of photos. Embedded fonts and unoptimized saves from design software add bulk too. Text-only PDFs are almost always small.",
  },
  {
    question: "Will compressing a PDF make the text blurry?",
    answer:
      "Not with lossless re-saving — text stays razor sharp because it's never re-rendered. Blurriness only appears when a tool downsamples (lowers the resolution of) the images inside the PDF. That's why honest tools tell you what they're doing.",
  },
  {
    question: "My scanned PDF won't get smaller. Why?",
    answer:
      "Scans are already JPEG-compressed photos, so there's almost nothing left to squeeze. Real savings need lower scan resolution — rescan at 150 DPI instead of 300–600 DPI — or a tool that deliberately downsamples images, at the cost of quality.",
  },
  {
    question: "What's the best PDF size for email?",
    answer:
      "Aim for under 10 MB to be safe — most providers cap attachments at 20–25 MB, but corporate inboxes are often stricter. If you can't get below the limit with compression, split the PDF into parts instead.",
  },
];

export default function GuidePage() {
  return (
    <GuideShell
      slug="how-to-reduce-pdf-file-size"
      datePublished="2026-09-22"
      dateModified="2026-09-22"
      faqs={faqs}
    >
      <p>
        Few things are more annoying than a PDF that&apos;s too big to email or
        upload. Job portals cap resumes at 2 MB, email attachments bounce past 25 MB,
        and government upload forms are notoriously strict. The good news: most
        oversized PDFs can be shrunk in seconds. The bad news: many &ldquo;compress
        PDF&rdquo; tools overpromise. This guide explains what actually reduces PDF
        file size — and how to do it without wrecking your document&apos;s quality.
      </p>

      <h2 className="pt-4 text-2xl font-bold text-slate-900">Why are some PDFs so huge?</h2>
      <p>
        A PDF&apos;s size comes almost entirely from its images. A single photo taken
        on a modern phone can add 3–5 MB, so a ten-page scanned document easily hits
        40 MB. Design software can also bloat files by embedding entire font families
        or saving with unoptimized settings. Pure-text PDFs — like an exported Word
        document — are usually a few hundred kilobytes and rarely the problem.
      </p>
      <p>
        Knowing this tells you what to expect: a text-heavy PDF that&apos;s somehow
        15 MB almost certainly has bloated internal storage and will compress nicely.
        A 40 MB scan of photos, on the other hand, is already efficiently packed —
        squeezing it further means lowering image quality, full stop.
      </p>

      <h2 className="pt-4 text-2xl font-bold text-slate-900">
        How to reduce PDF file size: step by step
      </h2>
      <ol className="list-decimal space-y-3 pl-6">
        <li>
          <strong className="font-semibold text-slate-900">Open the compressor.</strong>{" "}
          Go to PDFMint&apos;s{" "}
          <Link href="/tools/compress-pdf" className="font-medium text-emerald-700 hover:underline">
            free Compress PDF tool
          </Link>{" "}
          — no sign-up, and your file never leaves your browser.
        </li>
        <li>
          <strong className="font-semibold text-slate-900">Upload your PDF.</strong>{" "}
          Drag and drop the file or browse to select it from your device.
        </li>
        <li>
          <strong className="font-semibold text-slate-900">Compress and compare.</strong>{" "}
          Click compress. The tool re-saves your PDF with tighter internal storage
          and shows you the exact before/after sizes — no vague &ldquo;optimized!&rdquo;
          claims.
        </li>
        <li>
          <strong className="font-semibold text-slate-900">Download if it helped.</strong>{" "}
          If the new size fits your email or upload limit, download it. If it barely
          moved, read on — the sections below explain why, and what to try next.
        </li>
      </ol>

      <h2 className="pt-4 text-2xl font-bold text-slate-900">
        What actually shrinks a PDF (and what&apos;s marketing)
      </h2>
      <p>
        Honest compression does one thing: it reorganizes how the PDF is stored —
        removing duplicate objects, tightening metadata, packing streams more
        efficiently. Your text and images are never touched, so quality is identical.
        Typical savings: 0–10%. It sounds modest because it is — but it&apos;s real,
        and it&apos;s free.
      </p>
      <p>
        Big advertised savings (70–90%) come from a different technique: downsampling
        images, i.e. permanently lowering their resolution. A 300-DPI photo becomes a
        72-DPI one; the file shrinks dramatically and fine detail turns to mush.
        Some tools do this silently while claiming &ldquo;no quality loss.&rdquo;
        There&apos;s no free lunch in compression — if a tool promises huge savings
        with zero quality change, something has to give, and it&apos;s your images.
      </p>

      <h2 className="pt-4 text-2xl font-bold text-slate-900">
        When compression won&apos;t help much
      </h2>
      <p>
        If your PDF is mostly scanned pages or phone photos, re-saving won&apos;t
        move the needle — those JPEGs are already compressed about as far as they go
        without visible damage. In that case you have three real options: rescan at a
        lower resolution (150 DPI is plenty for on-screen reading), accept slightly
        softer images with a downsampling tool, or{" "}
        <Link href="/tools/split-pdf" className="font-medium text-emerald-700 hover:underline">
          split the PDF
        </Link>{" "}
        into smaller parts that each fit the upload limit.
      </p>

      <h2 className="pt-4 text-2xl font-bold text-slate-900">
        Other ways to make a PDF smaller
      </h2>
      <ul className="list-disc space-y-2 pl-6">
        <li>
          <strong className="font-semibold text-slate-900">Drop unneeded pages.</strong>{" "}
          That 40-page report where you only need 5 pages?{" "}
          <Link href="/guides/how-to-split-pdf-into-separate-pages" className="font-medium text-emerald-700 hover:underline">
            Split out just the pages you need
          </Link>{" "}
          — fewer pages, smaller file.
        </li>
        <li>
          <strong className="font-semibold text-slate-900">Print to PDF.</strong>{" "}
          Opening a bloated PDF and printing it to a new PDF (via your
          system&apos;s print dialog) often produces a leaner file — though it can
          flatten interactive elements, so check the result.
        </li>
        <li>
          <strong className="font-semibold text-slate-900">Scan smarter.</strong>{" "}
          Scan documents at 150–200 DPI in black-and-white or grayscale instead of
          600-DPI color. For text documents the difference on screen is negligible
          and files shrink by 5–10×.
        </li>
      </ul>
      <p>
        And remember the privacy angle: whatever method you choose, prefer tools
        that process your file locally. A resume or financial statement shouldn&apos;t
        need to visit a stranger&apos;s server just to get smaller.
      </p>
    </GuideShell>
  );
}
