import type { MetadataRoute } from "next";
import { mainNavigation, policyNavigation } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { getProducts } from "@/features/catalog/queries";
import { isPublished } from "@/features/catalog/rules";
import { getPolicy } from "@/features/content/queries";
import type { PolicySlug } from "@/features/content/types";

/** Lists finished pages only. Coming Soon products and draft policies wait. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = (await getProducts()).filter(isPublished);
  const policies = await Promise.all(
    policyNavigation.map(async ({ href }) => {
      const policy = await getPolicy(href.slice(1) as PolicySlug);
      return policy?.status === "published" ? [href] : [];
    }),
  );
  return [
    "/",
    ...mainNavigation.map(({ href }) => href),
    ...products.map(({ slug }) => `/products/${slug}`),
    ...policies.flat(),
  ].map((path) => ({ url: `${siteConfig.url}${path === "/" ? "" : path}` }));
}
