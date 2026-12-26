import ContactForm from "@/components/ContactForm";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact Us",
  description:
    "Contact PDFMint: report a bug, request a new free PDF tool, or send feedback. We read every message and reply by email.",
  keywords: ["contact pdfmint", "pdfmint support", "report pdf tool bug"],
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
        Contact us
      </h1>
      <p className="mt-3 leading-relaxed text-slate-600">
        Found a bug, want a new PDF tool, or have feedback? Send us a message — it opens
        your email app with the details filled in.
      </p>
      <ContactForm />
    </div>
  );
}
