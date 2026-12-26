"use client";

import { useState } from "react";
import Link from "next/link";
import SmartAd from "@/components/SmartAd";
import { getGuide, guides } from "@/lib/guides";
import { site } from "@/lib/site";
import {
  articleJsonLd,
  breadcrumbJsonLd,
  faqJsonLd,
} from "@/lib/seo";
import type { Faq } from "@/components/ToolShell";

interface GuideShellProps {
  slug: string;
  /** Full ISO date, e.g. "2026-09-22". */
  datePublished: string;
  dateModified: string;
  children: React.ReactNode;
  faqs: Faq[];
}

export default function GuideShell({
  slug,
  datePublished,
  dateModified,
  children,
  faqs,
}: GuideShellProps) {
  const guide = getGuide(slug);
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const related = guides.filter((g) => g.slug !== slug);

  if (!guide) return null;

  const guideUrl = `${site.url}/guides/${slug}`;
  const schemas = [
    articleJsonLd({
      headline: guide.title,
      url: guideUrl,
      description: guide.description,
      datePublished,
      dateModified,
    }),
    faqJsonLd(faqs),
    breadcrumbJsonLd([
      { name: "Home", url: site.url },
      { name: "Guides", url: `${site.url}/guides` },
      { name: guide.title },
    ]),
  ];

  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6">
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate-500">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <Link href="/" className="hover:text-emerald-700 hover:underline">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/guides" className="hover:text-emerald-700 hover:underline">
              Guides
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-medium text-slate-800">
            Guide
          </li>
        </ol>
      </nav>

      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
        {guide.title}
      </h1>
      <p className="mt-3 text-sm text-slate-500">
        <time dateTime={datePublished}>
          Published{" "}
          {new Date(datePublished + "T00:00:00").toLocaleDateString("en-IN", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </time>
        {" · "}
        {Math.max(4, Math.round(guide.description.split(" ").length / 40))} min read
      </p>

      <div className="mt-6 space-y-4 leading-relaxed text-slate-700">{children}</div>

      <div className="my-8">
        <SmartAd slotId={`guide-${slug}-mid`} />
      </div>

      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center">
        <p className="text-lg font-bold text-slate-900">Try it right now — free</p>
        <p className="mt-1 text-sm text-slate-600">
          No sign-up. Your files never leave your browser.
        </p>
        <Link
          href={guide.toolHref}
          className="mt-4 inline-block rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white transition hover:bg-emerald-700"
        >
          Open the {guide.toolLabel} tool →
        </Link>
      </div>

      <section aria-labelledby="faq-heading" className="mt-10">
        <h2 id="faq-heading" className="text-2xl font-bold text-slate-900">
          Frequently asked questions
        </h2>
        <div className="mt-4 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
          {faqs.map((faq, i) => {
            const open = openIndex === i;
            return (
              <div key={i}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(open ? null : i)}
                  aria-expanded={open}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="font-semibold text-slate-800">{faq.question}</span>
                  <span
                    aria-hidden="true"
                    className={`text-xl text-emerald-600 transition-transform ${open ? "rotate-45" : ""}`}
                  >
                    +
                  </span>
                </button>
                {open && (
                  <p className="px-5 pb-5 leading-relaxed text-slate-600">{faq.answer}</p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="related-guides" className="mt-10">
        <h2 id="related-guides" className="text-2xl font-bold text-slate-900">
          Related guides
        </h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {related.map((g) => (
            <li key={g.slug}>
              <Link
                href={`/guides/${g.slug}`}
                className="block rounded-xl border border-slate-200 bg-white p-4 transition hover:border-emerald-300 hover:shadow-sm"
              >
                <span className="font-semibold text-slate-800">{g.title}</span>
                <span className="mt-1 block text-sm text-slate-500 line-clamp-2">
                  {g.description}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </article>
  );
}
