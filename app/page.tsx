import type { Metadata } from "next";
import ToolGrid from "@/components/ToolGrid";
import SponsoredSection from "@/components/SponsoredSection";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  description:
    "Free online PDF tools: merge PDF, split PDF, convert JPG to PDF, rotate pages, extract pages, compress PDF, add page numbers, protect with password, export pages as PNG and reorder pages. No sign-up, no uploads — files never leave your browser.",
  keywords: ["free pdf tools", "merge pdf", "split pdf", "jpg to pdf", "compress pdf", "rotate pdf", "pdf to png", "protect pdf", "add page numbers to pdf", "reorder pdf pages"],
  alternates: { canonical: site.url },
};

export default function HomePage() {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      {/* Hero */}
      <section className="mx-auto max-w-2xl text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          Free PDF tools{" "}
          <span className="text-emerald-600">that run in your browser</span>
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-slate-600">
          {site.tagline}. 28 tools: merge, split, convert, rotate, extract, compress, number,
          protect, watermark, sign, redact, compare and organize PDFs — no sign-up, no downloads, and your files
          never leave your device.
        </p>
      </section>

      {/* Sponsored section below the hero */}
      <div className="mt-10">
        <SponsoredSection slot="homepage-hero" />
      </div>

      {/* Tool grid with search */}
      <section aria-label="All tools" className="mt-12">
        <ToolGrid />
      </section>

      <div className="my-12">
        <SponsoredSection slot="homepage-mid" />
      </div>

      {/* SEO content sections */}
      <section aria-labelledby="private-by-design" className="mx-auto mt-4 max-w-3xl">
        <h2 id="private-by-design" className="text-2xl font-bold text-slate-900">
          Private by design — files never leave your device
        </h2>
        <div className="mt-3 space-y-3 leading-relaxed text-slate-600">
          <p>
            Most online PDF tools make you upload your documents to someone
            else&apos;s server. PDFMint works differently: every tool runs entirely in
            your browser tab using the open-source pdf-lib library. Your PDFs and
            images are processed on your own device and are never uploaded, stored,
            or seen by anyone.
          </p>
          <p>
            That makes PDFMint safe for the documents you&apos;d hesitate to upload
            anywhere else — contracts, bank statements, ID scans, medical records.
            What happens in your browser stays in your browser.
          </p>
        </div>
      </section>

      <section aria-labelledby="how-free" className="mx-auto mt-10 max-w-3xl">
        <h2 id="how-free" className="text-2xl font-bold text-slate-900">
          How we keep it free
        </h2>
        <div className="mt-3 space-y-3 leading-relaxed text-slate-600">
          <p>
            PDFMint is free for everyone, forever. To cover hosting and development
            costs, the site shows a small number of unobtrusive advertisements (served
            by Google AdSense). Ads never block the tools and we never sell your data —
            see our{" "}
            <a href="/privacy" className="font-medium text-emerald-700 hover:underline">
              privacy policy
            </a>{" "}
            for the full details.
          </p>
          <p>
            If a tool saves you time, the best way to support us is to share it with
            someone who&apos;ll find it useful.
          </p>
        </div>
      </section>

      <section aria-labelledby="tools-list" className="mx-auto mt-10 max-w-3xl">
        <h2 id="tools-list" className="text-2xl font-bold text-slate-900">
          What you can do here
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-6 leading-relaxed text-slate-600">
          <li>
            <strong className="font-semibold text-slate-800">Combine &amp; split:</strong>{" "}
            merge multiple PDFs into one, or split a PDF down to just the pages you need.
          </li>
          <li>
            <strong className="font-semibold text-slate-800">From images to PDF:</strong>{" "}
            turn JPG and PNG photos — phone scans, certificates, receipts — into a single
            shareable PDF.
          </li>
          <li>
            <strong className="font-semibold text-slate-800">Fix &amp; tidy:</strong>{" "}
            rotate sideways pages, pull out individual pages, reorder or delete
            pages, stamp page numbers, or shrink bloated files with an honest
            size comparison.
          </li>
          <li>
            <strong className="font-semibold text-slate-800">Convert &amp; protect:</strong>{" "}
            export PDF pages as PNG images, extract text, convert to grayscale, or lock a
            document down with real AES-256 password encryption.
          </li>
          <li>
            <strong className="font-semibold text-slate-800">Stamp &amp; sign:</strong>{" "}
            add watermarks, headers and footers, Bates numbers, or draw your signature
            onto any page.
          </li>
          <li>
            <strong className="font-semibold text-slate-800">Print &amp; share safely:</strong>{" "}
            crop margins, resize to A4 or Letter, lay out 2/4 pages per sheet, make a
            fold-and-staple booklet, redact sensitive areas for real, or compare two
            versions line by line.
          </li>
        </ul>
      </section>

      {/* Sponsored section above the footer */}
      <div className="mt-12">
        <SponsoredSection slot="homepage-footer" />
      </div>
    </div>
  );
}
