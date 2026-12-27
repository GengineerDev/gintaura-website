import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { brandAssets } from "@/config/brand-assets";
import { getSocialLinks } from "@/features/content/queries";
import { MobileMenu } from "./mobile-menu";
import { CurrentNavList, NavList } from "./nav-links";
import { SocialAnchor } from "./social-links";
import { ThemeToggle } from "./theme-toggle";

export async function SiteHeader() {
  const social = await getSocialLinks();
  const { horizontal, horizontalReversed, horizontalCompact, wordmarkReversed } = brandAssets;
  return (
    <header className="sticky top-0 z-40 border-b border-forest/10 bg-cream">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8 nav:py-1">
        <Link href="/" aria-label="GINTAURA home" className="shrink-0">
          <Image
            src={horizontalCompact.src}
            width={horizontalCompact.width}
            height={horizontalCompact.height}
            alt=""
            sizes="190px"
            className="h-auto w-[150px] xs:w-[190px] nav:hidden dark:hidden"
          />
          {/* Hidden logos are not downloaded. */}
          <Image
            src={wordmarkReversed.src}
            width={horizontalCompact.width}
            height={horizontalCompact.height}
            alt=""
            sizes="190px"
            className="hidden h-auto w-[150px] xs:w-[190px] dark:block nav:dark:hidden"
          />
          <Image
            src={horizontal.src}
            width={horizontal.width}
            height={horizontal.height}
            alt=""
            sizes="225px"
            className="hidden h-auto w-[225px] nav:block nav:dark:hidden"
          />
          <Image
            src={horizontalReversed.src}
            width={horizontal.width}
            height={horizontal.height}
            alt=""
            sizes="225px"
            className="hidden h-auto w-[225px] nav:dark:block"
          />
        </Link>
        <div className="hidden items-center nav:flex">
          <nav aria-label="Main">
            <Suspense fallback={<NavList />}>
              <CurrentNavList />
            </Suspense>
          </nav>
          {social.map((link) => (
            <SocialAnchor
              key={link.platform}
              link={link}
              iconOnly
              className="flex size-11 items-center justify-center rounded-full text-forest hover:bg-sage"
            />
          ))}
          <ThemeToggle className="flex size-11 cursor-pointer items-center justify-center rounded-full text-forest hover:bg-sage" />
        </div>
        <MobileMenu>
          {social.length > 0 && (
            <div className="flex flex-wrap gap-3 border-t border-forest/15 py-4">
              {social.map((link) => (
                <SocialAnchor
                  key={link.platform}
                  link={link}
                  className="flex min-h-12 items-center gap-3 rounded-full px-4 font-medium text-forest hover:bg-sage"
                />
              ))}
            </div>
          )}
          <div className="border-t border-forest/15 py-4">
            <ThemeToggle
              showLabel
              className="flex min-h-12 cursor-pointer items-center gap-3 rounded-full px-4 font-medium text-forest hover:bg-sage"
            />
          </div>
        </MobileMenu>
      </div>
    </header>
  );
}
