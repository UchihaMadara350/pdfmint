import type { Metadata } from "next";
import { site } from "./site";

export const OG_IMAGE = `${site.url}/og-image.png`;

/** Keyword-targeted metadata for a content page (tool or guide). */
export function pageMetadata(opts: {
  title: string;
  description: string;
  keywords: string[];
  path: string;
}): Metadata {
  const url = `${site.url}${opts.path}`;
  const fullTitle = `${opts.title} | ${site.name}`;
  return {
    title: opts.title,
    description: opts.description,
    keywords: opts.keywords,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      siteName: site.name,
      title: fullTitle,
      description: opts.description,
      images: [
        {
          url: OG_IMAGE,
          width: 1200,
          height: 630,
          alt: `${opts.title} — ${site.name}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: opts.description,
      images: [OG_IMAGE],
    },
  };
}

/** Site-wide Organization + WebSite JSON-LD for <head>. */
export function organizationJsonLd() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: site.name,
      url: site.url,
      logo: OG_IMAGE,
      contactPoint: {
        "@type": "ContactPoint",
        email: site.contactEmail,
        contactType: "customer support",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: site.name,
      url: site.url,
      description: site.tagline,
      inLanguage: "en-IN",
    },
  ];
}

/** Per-tool SoftwareApplication JSON-LD. */
export function softwareAppJsonLd(opts: {
  name: string;
  url: string;
  description: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: opts.name,
    url: opts.url,
    description: opts.description,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Web",
    inLanguage: "en-IN",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "INR",
    },
    author: {
      "@type": "Organization",
      name: site.name,
      url: site.url,
    },
  };
}

/** BreadcrumbList JSON-LD for tool / guide pages. */
export function breadcrumbJsonLd(crumbs: { name: string; url?: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      ...(c.url ? { item: c.url } : {}),
    })),
  };
}

/** FAQPage JSON-LD from a question/answer list. */
export function faqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

/** Article JSON-LD for guide pages. */
export function articleJsonLd(opts: {
  headline: string;
  url: string;
  description: string;
  datePublished: string;
  dateModified: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: opts.headline,
    description: opts.description,
    url: opts.url,
    image: OG_IMAGE,
    datePublished: opts.datePublished,
    dateModified: opts.dateModified,
    inLanguage: "en-IN",
    author: {
      "@type": "Organization",
      name: site.name,
      url: site.url,
    },
    publisher: {
      "@type": "Organization",
      name: site.name,
      url: site.url,
      logo: { "@type": "ImageObject", url: OG_IMAGE },
    },
  };
}
