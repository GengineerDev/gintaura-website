"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { mainNavigation } from "@/config/navigation";

type NavListProps = { currentPath?: string; stacked?: boolean };

export function NavList({ currentPath, stacked = false }: NavListProps) {
  return (
    <ul className={stacked ? "divide-y divide-forest/15" : "flex items-center gap-1"}>
      {mainNavigation.map(({ href, label }) => (
        <li key={href}>
          <Link
            href={href}
            aria-current={currentPath === href ? "page" : undefined}
            className={`block font-medium text-forest underline-offset-8 decoration-gold decoration-2 hover:underline aria-[current=page]:underline ${
              stacked ? "py-4 text-lg" : "whitespace-nowrap px-2 py-3 xl:px-3"
            }`}
          >
            {label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Marks the current page. Needs a Suspense boundary on dynamic routes. */
export function CurrentNavList(props: Omit<NavListProps, "currentPath">) {
  return <NavList {...props} currentPath={usePathname()} />;
}
