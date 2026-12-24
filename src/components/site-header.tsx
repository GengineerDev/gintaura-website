import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { brandAssets } from "@/config/brand-assets";
import { MobileMenu } from "./mobile-menu";
import { CurrentNavList, NavList } from "./nav-links";

export function SiteHeader() {
  const { horizontal, horizontalCompact } = brandAssets;
  return (
    <header className="sticky top-0 z-40 border-b border-forest/10 bg-cream">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8 lg:py-1">
        <Link href="/" aria-label="GINTAURA home" className="shrink-0">
          <Image
            src={horizontalCompact.src}
            width={horizontalCompact.width}
            height={horizontalCompact.height}
            alt=""
            sizes="190px"
            className="h-auto w-[150px] xs:w-[190px] lg:hidden"
          />
          <Image
            src={horizontal.src}
            width={horizontal.width}
            height={horizontal.height}
            alt=""
            sizes="225px"
            className="hidden h-auto w-[225px] lg:block"
          />
        </Link>
        <nav aria-label="Main" className="hidden lg:block">
          <Suspense fallback={<NavList />}>
            <CurrentNavList />
          </Suspense>
        </nav>
        <MobileMenu />
      </div>
    </header>
  );
}
