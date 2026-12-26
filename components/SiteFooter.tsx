import Link from "next/link";
import { site } from "@/lib/site";
import { tools } from "@/lib/tools";
import { guides } from "@/lib/guides";

export default function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto grid max-w-5xl gap-10 px-4 py-12 sm:grid-cols-4 sm:px-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500 text-base font-black text-white">
              P
            </span>
            <span className="text-lg font-extrabold text-slate-900">{site.name}</span>
          </div>
          <p className="mt-3 text-sm text-slate-600">{site.tagline}.</p>
          <p className="mt-2 text-sm text-slate-600">
            Free forever. Your files never leave your device — everything runs in your
            browser.
          </p>
        </div>
        <nav aria-label="Popular tools">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">
            Popular tools
          </h2>
          <ul className="mt-3 space-y-2">
            {tools.slice(0, 6).map((t) => (
              <li key={t.slug}>
                <Link
                  href={`/tools/${t.slug}`}
                  className="text-sm text-slate-600 transition hover:text-emerald-700"
                >
                  {t.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Guides">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">
            Guides
          </h2>
          <ul className="mt-3 space-y-2">
            <li>
              <Link
                href="/guides"
                className="text-sm text-slate-600 transition hover:text-emerald-700"
              >
                All guides
              </Link>
            </li>
            {guides.map((g) => (
              <li key={g.slug}>
                <Link
                  href={`/guides/${g.slug}`}
                  className="text-sm text-slate-600 transition hover:text-emerald-700"
                >
                  {g.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Legal and contact">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">
            Company
          </h2>
          <ul className="mt-3 space-y-2">
            <li>
              <Link href="/about" className="text-sm text-slate-600 transition hover:text-emerald-700">
                About us
              </Link>
            </li>
            <li>
              <Link href="/contact" className="text-sm text-slate-600 transition hover:text-emerald-700">
                Contact
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="text-sm text-slate-600 transition hover:text-emerald-700">
                Privacy policy
              </Link>
            </li>
            <li>
              <a href="https://github.com/UchihaMadara350/pdfmint" target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-slate-600 transition hover:text-emerald-700">
                ⭐ Star on GitHub
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-slate-200">
        <p className="mx-auto max-w-5xl px-4 py-5 text-center text-xs text-slate-500 sm:px-6">
          © {new Date().getFullYear()} {site.name}. All tools are free for personal use.
        </p>
      </div>
    </footer>
  );
}
