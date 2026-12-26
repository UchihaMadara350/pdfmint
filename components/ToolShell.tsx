"use client";

import { useState } from "react";
import Link from "next/link";
import SmartAd from "@/components/SmartAd";
import { getTool, tools } from "@/lib/tools";
import { site } from "@/lib/site";
import {
  breadcrumbJsonLd,
  faqJsonLd,
  softwareAppJsonLd,
} from "@/lib/seo";

export interface Faq {
  question: string;
  answer: string;
}

export interface HowToStep {
  heading: string;
  text: string;
}

interface ToolShellProps {
  slug: string;
  /** Keyword-targeted H1 (rendered as the page's single h1). */
  h1: string;
  /** 2-4 short keyword-rich intro paragraphs. */
  introParagraphs: string[];
  /** Numbered how-to steps. */
  steps: HowToStep[];
  /** Short description for SoftwareApplication schema. */
  schemaDescription: string;
  children: React.ReactNode;
  faqs: Faq[];
}

export default function ToolShell({
  slug,
  h1,
  introParagraphs,
  steps,
  schemaDescription,
  children,
  faqs,
}: ToolShellProps) {
  const tool = getTool(slug);
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const idx = tools.findIndex((t) => t.slug === slug);
  const related = [1, 2, 3, 4].map((k) => tools[(idx + k) % tools.length]).filter((t) => t.slug !== slug);

  if (!tool) return null;

  const toolUrl = `${site.url}/tools/${slug}`;
  const schemas = [
    faqJsonLd(faqs),
    softwareAppJsonLd({ name: h1, url: toolUrl, description: schemaDescription }),
    breadcrumbJsonLd([
      { name: "Home", url: site.url },
      { name: "Tools", url: `${site.url}/#tools` },
      { name: tool.name },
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
            <Link href="/#tools" className="hover:text-emerald-700 hover:underline">
              Tools
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-medium text-slate-800">
            {tool.name}
          </li>
        </ol>
      </nav>

      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
        {h1}
      </h1>
      <div className="mt-4 space-y-3 text-lg leading-relaxed text-slate-600">
        {introParagraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      <div className="my-8">
        <SmartAd slotId={`${slug}-top`} />
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
        {children}
      </div>

      <section aria-labelledby="howto-heading" className="mt-10">
        <h2 id="howto-heading" className="text-2xl font-bold text-slate-900">
          How to use this tool
        </h2>
        <ol className="mt-4 space-y-4">
          {steps.map((s, i) => (
            <li key={i} className="flex gap-4">
              <span
                aria-hidden="true"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-sm font-bold text-emerald-700"
              >
                {i + 1}
              </span>
              <div>
                <h3 className="font-semibold text-slate-800">{s.heading}</h3>
                <p className="mt-1 leading-relaxed text-slate-600">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <div className="my-8">
        <SmartAd slotId={`${slug}-bottom`} />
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

      <section aria-labelledby="related-heading" className="mt-10">
        <h2 id="related-heading" className="text-2xl font-bold text-slate-900">
          Related tools
        </h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {related.map((t) => (
            <li key={t.slug}>
              <Link
                href={`/tools/${t.slug}`}
                className="block rounded-xl border border-slate-200 bg-white p-4 transition hover:border-emerald-300 hover:shadow-sm"
              >
                <span className="font-semibold text-slate-800">{t.name}</span>
                <span className="mt-1 block text-sm text-slate-500 line-clamp-2">
                  {t.shortDescription}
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
