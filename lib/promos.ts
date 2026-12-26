// First-party promo inventory shown to visitors with ad blockers.
// Served from our own domain with no ad-like class names, so ad blockers
// can't distinguish these cards from normal site content.

export interface Promo {
  id: string;
  title: string;
  blurb: string;
  cta: string;
  href: string;
  /** Hex accent color used for the CTA button. */
  accent: string;
}

export const PROMOS: Promo[] = [
  {
    id: "toolmint",
    title: "ToolMint — 16 free online tools",
    blurb: "Calculators, converters & generators. Free forever.",
    cta: "Browse tools",
    href: "https://toolmint-tools.vercel.app",
    accent: "#10b981",
  },
  {
    id: "pixelmint",
    title: "PixelMint — free photo editor",
    blurb: "Crop, filters & adjustments in your browser. A tiny Photoshop, free.",
    cta: "Open editor",
    href: "https://pixelmint-tools.vercel.app",
    accent: "#8b5cf6",
  },
  {
    id: "pdfmint",
    title: "PDFMint — free PDF tools",
    blurb: "Merge, split & compress PDFs right in your browser. No uploads.",
    cta: "All PDF tools",
    href: "https://pdfmint-tools.vercel.app",
    accent: "#0ea5e9",
  },
  {
    id: "advertise",
    title: "Your brand here",
    blurb: "Reach thousands of users every day. One tasteful slot, no popups.",
    cta: "Contact us",
    href: "mailto:rishibapna07@gmail.com",
    accent: "#f59e0b",
  },
  {
    id: "whitelist",
    title: "Support free tools",
    blurb:
      "PDFMint is free forever. Whitelisting us in your adblocker keeps it that way.",
    cta: "Learn more",
    href: "/about",
    accent: "#64748b",
  },
];

function hashString(s: string): number {
  let h = 5381;
  for (let i = 0; i < s.length; i++) {
    h = ((h << 5) + h + s.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

/**
 * Deterministic daily rotation: a given slot shows the same promo for the
 * whole day, then rotates. Returns null when the inventory is empty.
 */
export function pickPromo(slotId: string): Promo | null {
  if (PROMOS.length === 0) return null;
  const today = new Date().toISOString().slice(0, 10); // YYYY-MM-DD (UTC)
  const index = hashString(`${slotId}|${today}`) % PROMOS.length;
  return PROMOS[index];
}
