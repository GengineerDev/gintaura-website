/** Site-wide facts. Only add details the brand owner has confirmed. */
export const siteConfig = {
  name: "GINTAURA",
  description: "A Filipino natural-products and wellness brand.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "en-PH",
  /** Search engines are kept out until this is explicitly switched on at launch. */
  indexable: process.env.SITE_INDEXABLE === "true",
} as const;
