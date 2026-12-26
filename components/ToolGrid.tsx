"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { tools } from "@/lib/tools";

const icons: Record<string, string> = {
  "merge-pdfs": "📑",
  "split-pdf": "✂️",
  "images-to-pdf": "🖼️",
  "rotate-pdf": "🔄",
  "extract-pages": "📄",
  "compress-pdf": "🗜️",
};

/** Text badges for newer tools — no emojis, per site convention. */
const textBadges: Record<string, string> = {
  "pdf-to-images": "PNG",
  "page-numbers": "123",
  "protect-pdf": "KEY",
  "organize-pages": "A–Z",
  "watermark-pdf": "WM",
  "crop-pdf": "CROP",
  "delete-pages": "DEL",
  "extract-text": "TXT",
  "edit-metadata": "META",
  "flatten-pdf": "FLAT",
  "grayscale-pdf": "B/W",
  "add-blank-pages": "+PG",
  "reverse-pages": "REV",
  "n-up-pdf": "2/4",
  "booklet-pdf": "BKLT",
  "sign-pdf": "SIGN",
  "redact-pdf": "████",
  "compare-pdfs": "DIFF",
  "header-footer": "H/F",
  "bates-numbering": "BATES",
  "resize-pdf": "A4",
  "text-to-pdf": "→PDF",
};

export default function ToolGrid() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return tools;
    return tools.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.shortDescription.toLowerCase().includes(q) ||
        t.keywords.some((k) => k.toLowerCase().includes(q))
    );
  }, [query]);

  return (
    <div id="tools" className="scroll-mt-20">
      <div className="mx-auto mb-8 max-w-xl">
        <label htmlFor="tool-search" className="sr-only">
          Search tools
        </label>
        <input
          id="tool-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search tools… e.g. merge, split, compress"
          className="w-full rounded-2xl border border-slate-300 bg-white px-5 py-3.5 text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
        />
      </div>

      {filtered.length === 0 ? (
        <p className="py-10 text-center text-slate-500">
          No tools match “{query}”. Try another search.
        </p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((t) => (
            <li key={t.slug}>
              <Link
                href={`/tools/${t.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md"
              >
                {textBadges[t.slug] ? (
                  <span
                    aria-hidden="true"
                    className="inline-flex h-9 w-auto items-center self-start rounded-lg bg-emerald-100 px-2.5 text-sm font-extrabold tracking-wide text-emerald-700"
                  >
                    {textBadges[t.slug]}
                  </span>
                ) : (
                  <span className="text-3xl" aria-hidden="true">
                    {icons[t.slug] ?? "🛠️"}
                  </span>
                )}
                <span className="mt-3 text-lg font-bold text-slate-900 group-hover:text-emerald-700">
                  {t.name}
                </span>
                <span className="mt-1.5 flex-1 text-sm leading-relaxed text-slate-600">
                  {t.shortDescription}
                </span>
                <span className="mt-4 text-sm font-semibold text-emerald-600">
                  Use it free →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
