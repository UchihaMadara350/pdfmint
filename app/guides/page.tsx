import Link from "next/link";
import SmartAd from "@/components/SmartAd";
import { guides } from "@/lib/guides";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "PDF Guides – How to Merge, Split & Compress PDFs",
  description:
    "Free step-by-step PDF guides: how to merge PDF files, reduce PDF file size without losing quality, and split a PDF into separate pages. Practical, honest, private.",
  keywords: [
    "pdf guides",
    "how to merge pdf",
    "how to compress pdf",
    "how to split pdf",
    "pdf tutorials",
  ],
  path: "/guides",
});

export default function GuidesIndexPage() {
  const breadcrumb = breadcrumbJsonLd([
    { name: "Home", url: site.url },
    { name: "Guides" },
  ]);

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6">
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate-500">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <Link href="/" className="hover:text-emerald-700 hover:underline">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-medium text-slate-800">
            Guides
          </li>
        </ol>
      </nav>

      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
        PDF guides: practical how-tos
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-slate-600">
        Step-by-step guides for the most common PDF tasks — written plainly, with
        honest advice about what works and what doesn&apos;t. Every technique here
        can be done free with PDFMint&apos;s tools, right in your browser.
      </p>

      <div className="my-8">
        <SmartAd slotId="guides-index-top" />
      </div>

      <ul className="mt-6 space-y-4">
        {guides.map((g) => (
          <li key={g.slug}>
            <Link
              href={`/guides/${g.slug}`}
              className="block rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-emerald-300 hover:shadow-sm"
            >
              <h2 className="text-xl font-bold text-slate-900">{g.title}</h2>
              <p className="mt-2 leading-relaxed text-slate-600">{g.description}</p>
              <span className="mt-3 inline-block text-sm font-semibold text-emerald-700">
                Read the guide →
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="my-8">
        <SmartAd slotId="guides-index-bottom" />
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
    </div>
  );
}
