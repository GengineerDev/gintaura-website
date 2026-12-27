"use client";

import { type ReactNode, Suspense, useEffect, useRef, useState } from "react";
import { CurrentNavList, NavList } from "./nav-links";

/** `children` appear below the page links. */
export function MobileMenu({ children }: { children?: ReactNode }) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="nav:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((value) => !value)}
        className="flex min-h-12 items-center gap-2 rounded-full border-2 border-forest px-4 font-semibold text-forest"
      >
        <svg viewBox="0 0 20 20" className="size-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d={open ? "M4 4l12 12M16 4L4 16" : "M2 5h16M2 10h16M2 15h16"} />
        </svg>
        {open ? "Close" : "Menu"}
      </button>
      <nav
        id="mobile-menu"
        aria-label="Main"
        hidden={!open}
        onClick={(event) => {
          if ((event.target as HTMLElement).closest("a")) setOpen(false);
        }}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-5rem)] overflow-y-auto border-b border-forest/15 bg-cream px-5 py-3 shadow-lg sm:px-8"
      >
        <Suspense fallback={<NavList stacked />}>
          <CurrentNavList stacked />
        </Suspense>
        {children}
      </nav>
    </div>
  );
}
