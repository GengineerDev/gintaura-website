import { siteConfig } from "@/config/site";

/** Structured data for search engines. Pass only confirmed facts. */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

type Crumb = { name: string; path: string };

/** Tells search engines where a page sits. Home is added automatically. */
export function BreadcrumbData({ trail }: { trail: Crumb[] }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [{ name: "Home", path: "" }, ...trail].map(({ name, path }, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name,
          item: `${siteConfig.url}${path}`,
        })),
      }}
    />
  );
}
