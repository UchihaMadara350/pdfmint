"use client";

import { useEffect, useState } from "react";
import { pickPromo, type Promo } from "@/lib/promos";

interface PromoSlotProps {
  /** Slot id — seeds the deterministic daily promo rotation. */
  slot: string;
  className?: string;
}

/**
 * Tasteful first-party promo card for ad-block users. Pure CSS/Tailwind,
 * no images, no external requests — indistinguishable from site content,
 * so ad blockers leave it alone.
 *
 * NOTE: class names here must NEVER contain "ad", "ads", "advert", "banner"
 * or "sponsor" — cosmetic filter lists nuke matching selectors.
 */
export default function PromoSlot({ slot, className }: PromoSlotProps) {
  const [promo, setPromo] = useState<Promo | null>(null);

  // Pick after mount so server/client render identically (date-based rotation).
  useEffect(() => {
    setPromo(pickPromo(slot));
  }, [slot]);

  if (!promo) return null;

  const external = promo.href.startsWith("http");

  return (
    <aside
      aria-label="Sponsored content"
      className={`pm-card mx-auto w-full max-w-[336px] rounded-xl border border-slate-200 bg-white p-5 text-center shadow-sm ${className ?? ""}`}
    >
      <p className="pm-label text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">
        Sponsored
      </p>
      <p className="pm-title mt-2 text-base font-bold text-slate-900">
        {promo.title}
      </p>
      <p className="pm-blurb mt-1 text-sm leading-relaxed text-slate-600">
        {promo.blurb}
      </p>
      <a
        href={promo.href}
        {...(external
          ? { target: "_blank", rel: "sponsored noopener" }
          : {})}
        className="pm-cta mt-4 inline-block rounded-lg px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
        style={{ backgroundColor: promo.accent }}
      >
        {promo.cta}
      </a>
    </aside>
  );
}
