import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

type PageMetadata = {
  /** The brand is added at the end, unless the title already names it. */
  title: string;
  description: string;
  path: string;
  /** Set to false for unfinished or transactional pages. */
  index?: boolean;
};

export function pageMetadata({
  title,
  description,
  path,
  index = true,
}: PageMetadata): Metadata {
  const allowed = index && siteConfig.indexable;
  const fullTitle = title.includes(siteConfig.name) ? title : `${title} | ${siteConfig.name}`;
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    robots: { index: allowed, follow: siteConfig.indexable },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: siteConfig.name,
      locale: "en_PH",
      type: "website",
      images: [
        {
          url: "/images/social/gintaura-social-share.png",
          width: 1200,
          height: 630,
          alt: "GINTAURA. Nature’s Value, Everyday. Filipino Natural Products.",
        },
      ],
    },
    twitter: { card: "summary_large_image" },
  };
}
