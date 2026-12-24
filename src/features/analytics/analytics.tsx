"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { forgetCampaign, rememberCampaign } from "./campaign";
import type { AnalyticsConfig } from "./config";
import { type Consent, saveConsent, useConsent } from "./consent";
import { clearTrackingCookies, startTracking, track } from "./tracker";

/** Loads tracking after consent and counts page views and contact clicks. */
export function Analytics({ config }: { config: AnalyticsConfig }) {
  const pathname = usePathname();
  const consent = useConsent();

  useEffect(() => {
    if (consent !== "granted") return;
    startTracking(config);
    rememberCampaign();
    track("PageView");
  }, [consent, config, pathname]);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      const link = (event.target as Element | null)?.closest?.("[data-contact]");
      if (link) track("Contact", { method: link.getAttribute("data-contact") ?? undefined });
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}

const choiceButton =
  "min-h-12 rounded-full border-2 border-forest bg-cream px-6 font-semibold text-forest hover:bg-forest hover:text-cream";

/** Accepting and declining are equally easy, and nothing loads before a choice. */
export function ConsentBanner() {
  const consent = useConsent();
  if (consent !== null) return null;

  const choose = (value: Consent) => () => saveConsent(value);
  return (
    <section
      aria-label="Cookie choices"
      className="sticky bottom-0 z-30 border-t-2 border-gold bg-cream"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-5 sm:px-8 md:flex-row md:items-center md:justify-between">
        <p className="max-w-[60ch]">
          May we use cookies to see how our website and ads are doing? The website works
          the same either way.{" "}
          <Link href="/privacy-policy" className="font-medium text-forest underline underline-offset-4">
            Privacy Policy
          </Link>
        </p>
        <div className="flex shrink-0 gap-3">
          <button type="button" onClick={choose("denied")} className={choiceButton}>
            Decline
          </button>
          <button type="button" onClick={choose("granted")} className={choiceButton}>
            Accept
          </button>
        </div>
      </div>
    </section>
  );
}

/** Footer control for changing the choice later. */
export function CookieChoicesButton() {
  const consent = useConsent();

  function reset() {
    const wasTracking = consent === "granted";
    saveConsent(null);
    if (!wasTracking) return;
    clearTrackingCookies();
    forgetCampaign();
    // Scripts that are already running can only be removed by a reload.
    window.location.reload();
  }

  return (
    <button
      type="button"
      onClick={reset}
      className="inline-block py-1.5 underline-offset-4 hover:underline"
    >
      Cookie choices
    </button>
  );
}
