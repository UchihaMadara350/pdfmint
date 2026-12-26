"use client";

import { useEffect, useState } from "react";

/**
 * Detects ad blockers with a bait element carrying classic ad class names.
 * Returns null while detecting, true when an ad blocker is active,
 * false otherwise.
 */
export function useAdBlock(): boolean | null {
  const [blocked, setBlocked] = useState<boolean | null>(null);

  useEffect(() => {
    const bait = document.createElement("div");
    bait.className = "adsbox ad-placement pub_300x250 textads banner_ad";
    bait.style.position = "absolute";
    bait.style.left = "-9999px";
    bait.style.width = "300px";
    bait.style.height = "250px";
    bait.setAttribute("aria-hidden", "true");
    document.body.appendChild(bait);

    const timer = window.setTimeout(() => {
      const isBlocked =
        !bait || bait.offsetParent === null || bait.offsetHeight === 0;
      setBlocked(isBlocked);
    }, 150);

    return () => {
      window.clearTimeout(timer);
      bait.remove();
    };
  }, []);

  return blocked;
}
