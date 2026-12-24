import { products } from "@/content/products";
import { getCmsContent } from "@/features/cms/client";
import { toPublicProduct } from "./rules";
import type { Product } from "./types";

/**
 * The only way pages read product data. Products come from Sanity when it is
 * configured and has any, and otherwise from `src/content/products.ts`.
 */
export async function getProducts(): Promise<readonly Product[]> {
  const all = (await getCmsContent())?.products ?? products;
  return all.flatMap((product) => toPublicProduct(product) ?? []);
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  return (await getProducts()).find((product) => product.slug === slug) ?? null;
}
