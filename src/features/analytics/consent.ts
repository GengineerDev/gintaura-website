"use client";

import { useSyncExternalStore } from "react";

export type Consent = "granted" | "denied";

const KEY = "gintaura-consent";
const listeners = new Set<() => void>();
/** Used when the browser blocks storage; lasts until the page is closed. */
let fallback: Consent | null = null;

export function readConsent(): Consent | null {
  try {
    const value = localStorage.getItem(KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return fallback;
  }
}

export function saveConsent(value: Consent | null) {
  fallback = value;
  try {
    if (value) localStorage.setItem(KEY, value);
    else localStorage.removeItem(KEY);
  } catch {
    // Storage is blocked. The in-memory value above still applies.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

/** undefined while rendering on the server, null when no choice was made. */
export function useConsent(): Consent | null | undefined {
  return useSyncExternalStore(subscribe, readConsent, () => undefined);
}
