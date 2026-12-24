import Image from "next/image";
import Link from "next/link";
import { brandAssets } from "@/config/brand-assets";
import { mainNavigation, policyNavigation } from "@/config/navigation";
import { ContactList } from "@/components/contact-list";
import { CookieChoicesButton } from "@/features/analytics/analytics";
import { getAnalyticsConfig } from "@/features/analytics/server";
import { getBusiness, getSocialLinks } from "@/features/content/queries";
import { CopyrightYear } from "./copyright-year";
import { SocialIcon } from "./social-icons";

const linkStyle = "inline-block py-1.5 underline-offset-4 hover:underline";

export async function SiteFooter() {
  const [business, social] = await Promise.all([getBusiness(), getSocialLinks()]);
  const logo = brandAssets.wordmarkReversed;

  return (
    <footer className="on-forest bg-forest text-cream">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.6fr_1fr_1fr]">
        <div>
          <Image
            src={logo.src}
            width={logo.width}
            height={logo.height}
            alt={logo.alt}
            sizes="240px"
            className="-ml-1 h-auto w-60"
          />
          <p className="mt-4 font-serif text-xl">{business.tagline}</p>
          <p className="mt-1 text-sage">{business.shortDescription}</p>
          <div className="mt-5">
            <ContactList contact={business.contact} />
          </div>
          {social.length > 0 && (
            <ul className="mt-5 flex gap-3">
              {social.map(({ platform, label, url }) => (
                <li key={platform}>
                  <a
                    href={url}
                    data-contact={platform}
                    aria-label={`GINTAURA on ${label}`}
                    className="flex size-12 items-center justify-center rounded-full border border-sage/50 hover:bg-forest-deep"
                  >
                    <SocialIcon platform={platform} />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
        <nav aria-label="Footer">
          <ul>
            {mainNavigation.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className={linkStyle}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Policies">
          <ul>
            {policyNavigation.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className={linkStyle}>
                  {label}
                </Link>
              </li>
            ))}
            {getAnalyticsConfig() && (
              <li>
                <CookieChoicesButton />
              </li>
            )}
          </ul>
        </nav>
      </div>
      <div className="border-t border-sage/20">
        <p className="mx-auto max-w-6xl px-5 py-6 text-sage sm:px-8">
          © <CopyrightYear /> GINTAURA. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
