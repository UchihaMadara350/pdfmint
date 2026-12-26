"use client";

import AdSlot from "@/components/AdSlot";
import PromoSlot from "@/components/PromoSlot";
import { useAdBlock } from "@/lib/useAdBlock";

interface SmartAdProps {
  /** AdSense ad-unit slot id (also seeds the promo rotation). */
  slotId: string;
  label?: string;
  className?: string;
}

/**
 * Adblock-aware ad wrapper. Visitors WITHOUT an ad blocker see AdSense
 * (maximum revenue); visitors WITH one see a tasteful first-party promo
 * card served from our own domain instead of a blank hole.
 * Same placements, no popups, no interstitials, no sticky bars.
 */
export default function SmartAd({ slotId, label, className }: SmartAdProps) {
  const blocked = useAdBlock();

  if (blocked) {
    return <PromoSlot slot={slotId} className={className} />;
  }

  // While detecting (null) or with no ad blocker: AdSense as usual.
  return <AdSlot slotId={slotId} label={label} />;
}
