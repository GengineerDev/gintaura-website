"use client";

import type { AnalyticsConfig } from "./config";

/**
 * Only events that can really happen today. Add AddToCart, InitiateCheckout
 * and Purchase together with the commerce features that cause them.
 */
type EventName = "PageView" | "ViewContent" | "Contact" | "Lead";

const googleNames: Record<EventName, string> = {
  PageView: "page_view",
  ViewContent: "view_item",
  Contact: "contact",
  Lead: "generate_lead",
};

type Pixel = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[];
  push: unknown;
  loaded: boolean;
  version: string;
  disablePushState: boolean;
};

declare global {
  interface Window {
    fbq?: Pixel;
    _fbq?: Pixel;
    dataLayer?: unknown[];
  }
}

// Google's library only accepts the `arguments` object, not an array.
const gtag: (...args: unknown[]) => void = function () {
  // eslint-disable-next-line prefer-rest-params
  (window.dataLayer ??= []).push(arguments);
};

function loadScript(src: string) {
  const script = document.createElement("script");
  script.async = true;
  script.src = src;
  document.head.append(script);
}

let active: AnalyticsConfig | null = null;

/** Loads the tracking scripts. Call only after consent. Safe to repeat. */
export function startTracking(config: AnalyticsConfig) {
  if (active) return;
  active = config;

  if (config.metaPixelId) {
    const pixel = function (...args: unknown[]) {
      if (pixel.callMethod) pixel.callMethod(...args);
      else pixel.queue.push(args);
    } as Pixel;
    pixel.queue = [];
    pixel.push = pixel;
    pixel.loaded = true;
    pixel.version = "2.0";
    // Page views are sent once per page by this site, not by the library.
    pixel.disablePushState = true;
    window.fbq = window._fbq = pixel;
    // Stops Meta from collecting button text and form details by itself.
    pixel("set", "autoConfig", false, config.metaPixelId);
    pixel("init", config.metaPixelId);
    loadScript("https://connect.facebook.net/en_US/fbevents.js");
  }

  if (config.gaId) {
    gtag("js", new Date());
    gtag("config", config.gaId, { send_page_view: false });
    loadScript(`https://www.googletagmanager.com/gtag/js?id=${config.gaId}`);
  }
}

/** Does nothing until tracking has started, so it never runs without consent. */
export function track(
  name: EventName,
  details: { productId?: string; productName?: string; method?: string } = {},
) {
  if (!active) return;
  const { productId, productName, method } = details;
  if (active.metaPixelId) {
    window.fbq?.("track", name, {
      ...(productId && { content_ids: [productId], content_type: "product" }),
      ...(productName && { content_name: productName }),
      ...(method && { content_category: method }),
    });
  }
  if (active.gaId) {
    gtag("event", googleNames[name], {
      ...(productId && { items: [{ item_id: productId, item_name: productName }] }),
      ...(method && { method }),
      ...(name === "PageView" && { page_location: window.location.href }),
    });
  }
}

/** Removes the cookies set by the tracking scripts. */
export function clearTrackingCookies() {
  const host = window.location.hostname.replace(/^www\./, "");
  for (const cookie of document.cookie.split("; ")) {
    const name = cookie.split("=")[0];
    if (!/^(_fbp|_fbc|_ga)/.test(name)) continue;
    for (const domain of ["", `; domain=${host}`, `; domain=.${host}`]) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain}`;
    }
  }
}
