"use client";

import { usePathname } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";
import { THEME_KEY } from "./theme";

const listeners = new Set<() => void>();
const isDark = () => document.documentElement.dataset.theme === "dark";

function apply(dark: boolean) {
  if (dark) document.documentElement.dataset.theme = "dark";
  else delete document.documentElement.dataset.theme;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  // Keeps other open tabs in step.
  const onStorage = (event: StorageEvent) => {
    if (event.key === THEME_KEY) apply(event.newValue === "dark");
  };
  listeners.add(listener);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function toggle() {
  const dark = !isDark();
  apply(dark);
  try {
    localStorage.setItem(THEME_KEY, dark ? "dark" : "light");
  } catch {
    // Storage is blocked, so the choice lasts until the page is closed.
  }
}

/** The icons are switched by CSS, so the right one shows before React loads. */
export function ThemeToggle({ className, showLabel }: { className: string; showLabel?: boolean }) {
  const dark = useSyncExternalStore(subscribe, isDark, () => false);
  return (
    <button type="button" aria-pressed={dark} onClick={toggle} className={className}>
      <svg
        viewBox="0 0 24 24"
        className="size-6 shrink-0"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path className="dark:hidden" d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
        <g className="hidden dark:inline">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
        </g>
      </svg>
      <span className={showLabel ? undefined : "sr-only"}>Dark mode</span>
    </button>
  );
}

/** Matches the phone browser's bar to the theme. Next.js writes it again on each page. */
export function ThemeBrowserBar() {
  const dark = useSyncExternalStore(subscribe, isDark, () => false);
  const pathname = usePathname();
  useEffect(() => {
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", dark ? "#10211B" : "#F5EFE3");
  }, [dark, pathname]);
  return null;
}
