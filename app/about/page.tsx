import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `About — ${site.name}`,
  description: `About ${site.name}: free PDF tools that run entirely in your browser, so your files never leave your device.`,
  alternates: { canonical: `${site.url}/about` },
};

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
        About {site.name}
      </h1>

      <div className="mt-6 space-y-4 leading-relaxed text-slate-600">
        <p>
          {site.name} is a collection of free PDF tools — merge, split, convert images
          to PDF, rotate pages, extract pages and compress files. Every tool runs
          entirely in your web browser: there is no server processing your documents,
          no upload queue, and no account to create.
        </p>
        <p>
          We built {site.name} because the usual way of handling PDFs online felt
          wrong: uploading a private contract or an ID scan to a stranger&apos;s
          server just to rotate a page. With {site.name}, your files never leave your
          device — the processing happens on your computer or phone, using the
          open-source pdf-lib library, and nothing is ever sent anywhere.
        </p>
        <p>
          The site is free forever. A small number of unobtrusive ads (served by
          Google AdSense) cover hosting costs — see our{" "}
          <a href="/privacy" className="font-medium text-emerald-700 hover:underline">
            privacy policy
          </a>{" "}
          for details on how advertising works here.
        </p>
        <p>
          Found a bug or want a new PDF tool?{" "}
          <a href="/contact" className="font-medium text-emerald-700 hover:underline">
            Get in touch
          </a>{" "}
          — we read every message.
        </p>
      </div>
    </div>
  );
}
